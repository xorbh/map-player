// The voice server for the map player (a Cloudflare Worker).
//
// Who can do what:
//  - Anyone: list a map's approved recordings and play them.
//  - An invited person (a link with a secret, made on the admin page): record on the maps
//    the invite names. Their recordings wait as "pending" until you approve them.
//    A "family" invite may also hear recordings you approved as family-only.
//  - You, with the admin key: everything, including approving and making invites.
//
// Recordings are kept in R2; what they are about is kept in D1 (see schema.sql).

const MAX_BYTES = 6 * 1024 * 1024;   // about 10 minutes of voice; a step needs one or two
const MAX_SECONDS = 300;
const MAX_PENDING_PER_INVITE = 150;   // stops a leaked link filling the bucket
const ID_RE = /^[a-z0-9][a-z0-9-]{0,63}$/i;
const TARGET_RE = /^(step|marker|card):.{1,120}$/;

export default {
  async fetch(request, env) {
    try {
      if (request.method === 'OPTIONS') return cors(request, env, new Response(null, { status: 204 }));
      const res = await route(request, env);
      return cors(request, env, res);
    } catch (err) {
      const status = err.status || 500;
      if (status === 500) console.error(err);
      return cors(request, env, json({ error: status === 500 ? 'Server error' : err.message }, status));
    }
  },
};

async function route(request, env) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '') || '/';
  const m = request.method;
  const who = await identify(request, env);

  if (path === '/' && m === 'GET') return json({ ok: true, service: 'map-voices' });
  if (path === '/me' && m === 'GET') return me(who);
  if (path === '/clips' && m === 'GET') return listClips(url, env, who);
  if (path === '/clips' && m === 'POST') return upload(request, env, who);
  if (path === '/mine' && m === 'GET') return mine(url, env, who);

  let p;
  if ((p = path.match(/^\/audio\/([a-z0-9-]+)$/i)) && m === 'GET') return audio(p[1], env, who);
  if ((p = path.match(/^\/clips\/([a-z0-9-]+)$/i)) && m === 'DELETE') return removeClip(p[1], env, who);

  if (path.startsWith('/admin/')) {
    if (!who.admin) throw httpError(401, 'The admin key is missing or wrong.');
    if (path === '/admin/clips' && m === 'GET') return adminClips(url, env);
    if ((p = path.match(/^\/admin\/clips\/([a-z0-9-]+)$/i)) && m === 'POST') return review(p[1], request, env);
    if (path === '/admin/invites' && m === 'GET') return listInvites(env);
    if (path === '/admin/invites' && m === 'POST') return createInvite(request, env);
    if ((p = path.match(/^\/admin\/invites\/([a-z0-9-]+)$/i)) && m === 'POST') return updateInvite(p[1], request, env);
  }
  throw httpError(404, 'Not found');
}

// ---------------------------------------------------------------------------
// Who is calling

async function identify(request, env) {
  const auth = request.headers.get('Authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  if (!token) return { anon: true };
  if (env.ADMIN_KEY && token.length >= 16 && (await sameSecret(token, env.ADMIN_KEY))) {
    return { admin: true, name: 'Admin', maps: ['*'], record: true, family: true };
  }
  const row = await env.DB.prepare('SELECT * FROM invites WHERE token_hash = ?').bind(await sha256(token)).first();
  if (!row) throw httpError(401, 'This link is not valid.');
  if (row.revoked) throw httpError(401, 'This link has been switched off.');
  if (row.expires_at && row.expires_at < Date.now()) throw httpError(401, 'This link has expired.');
  return {
    invite: row.id, name: row.name, maps: JSON.parse(row.maps), record: !!row.can_record,
    family: !!row.family, expires: row.expires_at,
  };
}

const mayRecordOn = (who, map) => who.record && (who.maps.includes('*') || who.maps.includes(map));

function me(who) {
  if (who.anon) throw httpError(401, 'Not signed in.');
  return json({ name: who.name, maps: who.maps, record: who.record, family: who.family, admin: !!who.admin, expires: who.expires || null });
}

// ---------------------------------------------------------------------------
// Listening

// The approved recordings for one map (and family-only ones for family and admin).
async function listClips(url, env, who) {
  const map = url.searchParams.get('map') || '';
  if (!ID_RE.test(map)) throw httpError(400, 'Which map?');
  const family = who.family || who.admin;
  const { results } = await env.DB.prepare(
    `SELECT id, target, by_name, lang, duration, family_only, created_at FROM clips
     WHERE map = ? AND status = 'approved' ${family ? '' : 'AND family_only = 0'} ORDER BY created_at`,
  ).bind(map).all();
  return json({ map, clips: results.map(publicClip) }, 200, family ? 'private, no-store' : 'public, max-age=60');
}

const publicClip = (c) => ({
  id: c.id, target: c.target, by: c.by_name, lang: c.lang || null, duration: c.duration || null,
  family: !!c.family_only,
});

async function audio(id, env, who) {
  const clip = await env.DB.prepare('SELECT * FROM clips WHERE id = ?').bind(id).first();
  if (!clip) throw httpError(404, 'No such recording.');
  const open = clip.status === 'approved' && !clip.family_only;
  const allowed = open || who.admin
    || (clip.status === 'approved' && clip.family_only && who.family)
    || (who.invite && clip.invite_id === who.invite);
  if (!allowed) throw httpError(who.anon ? 401 : 403, 'Not allowed to play this recording.');
  const obj = await env.AUDIO.get(`clips/${id}`);
  if (!obj) throw httpError(404, 'The recording file is missing.');
  return new Response(obj.body, {
    headers: {
      'Content-Type': clip.mime,
      'Content-Length': String(obj.size),
      // Approved public recordings never change, so browsers may keep them.
      'Cache-Control': open ? 'public, max-age=604800, immutable' : 'private, no-store',
    },
  });
}

// ---------------------------------------------------------------------------
// Recording

async function upload(request, env, who) {
  if (who.anon) throw httpError(401, 'You need an invite link to record.');
  const form = await request.formData();
  const file = form.get('audio');
  const map = String(form.get('map') || '');
  const target = String(form.get('target') || '');
  if (!ID_RE.test(map)) throw httpError(400, 'Which map is this for?');
  if (!TARGET_RE.test(target)) throw httpError(400, 'What is this recording about?');
  if (!mayRecordOn(who, map)) throw httpError(403, 'Your link does not let you record on this map.');
  if (!file || typeof file === 'string') throw httpError(400, 'No recording was sent.');
  const mime = (file.type || '').split(';')[0].trim().toLowerCase();
  if (!/^audio\/(webm|mp4|ogg|mpeg|aac|x-m4a|wav)$/.test(mime)) throw httpError(415, 'That is not a recording the player can use.');
  if (file.size < 1000) throw httpError(400, 'The recording is empty.');
  if (file.size > MAX_BYTES) throw httpError(413, 'The recording is too long. Keep it under five minutes.');
  const duration = Math.min(MAX_SECONDS, Math.max(0, Number(form.get('duration')) || 0)) || null;

  if (who.invite) {
    const { n } = await env.DB.prepare("SELECT COUNT(*) AS n FROM clips WHERE invite_id = ? AND status = 'pending'").bind(who.invite).first();
    if (n >= MAX_PENDING_PER_INVITE) throw httpError(429, 'Lots of your recordings are still waiting for approval. Try again later.');
  }

  const id = randomId(10);
  await env.AUDIO.put(`clips/${id}`, file.stream(), { httpMetadata: { contentType: file.type || mime } });
  await env.DB.prepare(
    `INSERT INTO clips (id, map, target, target_label, by_name, invite_id, lang, duration, mime, bytes, status, note, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)`,
  ).bind(
    id, map, target, clean(form.get('label'), 200), who.name, who.invite || null, clean(form.get('lang'), 30),
    duration, file.type || mime, file.size, clean(form.get('note'), 500), Date.now(),
  ).run();
  return json({ id, status: 'pending' }, 201);
}

// The caller's own recordings (on one map, or all), with their status.
async function mine(url, env, who) {
  if (!who.invite) return json({ clips: [] });
  const map = url.searchParams.get('map');
  const { results } = await env.DB.prepare(
    `SELECT id, map, target, target_label, lang, duration, status, created_at FROM clips
     WHERE invite_id = ? ${map ? 'AND map = ?' : ''} ORDER BY created_at DESC LIMIT 200`,
  ).bind(...(map ? [who.invite, map] : [who.invite])).all();
  return json({ clips: results });
}

// Contributors may take back a recording while it waits; you may delete any.
async function removeClip(id, env, who) {
  const clip = await env.DB.prepare('SELECT id, invite_id, status FROM clips WHERE id = ?').bind(id).first();
  if (!clip) throw httpError(404, 'No such recording.');
  const own = who.invite && clip.invite_id === who.invite && clip.status === 'pending';
  if (!who.admin && !own) throw httpError(403, 'Only recordings still waiting for approval can be taken back.');
  await env.AUDIO.delete(`clips/${id}`);
  await env.DB.prepare('DELETE FROM clips WHERE id = ?').bind(id).run();
  return json({ deleted: id });
}

// ---------------------------------------------------------------------------
// Admin

async function adminClips(url, env) {
  const status = url.searchParams.get('status') || 'pending';
  const map = url.searchParams.get('map');
  const where = [];
  const args = [];
  if (status !== 'all') { where.push('status = ?'); args.push(status); }
  if (map) { where.push('map = ?'); args.push(map); }
  const { results } = await env.DB.prepare(
    `SELECT * FROM clips ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY created_at DESC LIMIT 500`,
  ).bind(...args).all();
  return json({ clips: results });
}

// Approve (for everyone, or family only), send back to pending, or fix the credit and target.
async function review(id, request, env) {
  const body = await request.json().catch(() => ({}));
  const clip = await env.DB.prepare('SELECT id FROM clips WHERE id = ?').bind(id).first();
  if (!clip) throw httpError(404, 'No such recording.');
  const sets = [];
  const args = [];
  if (body.status != null) {
    if (!['pending', 'approved'].includes(body.status)) throw httpError(400, 'status is pending or approved');
    sets.push('status = ?', 'reviewed_at = ?'); args.push(body.status, Date.now());
  }
  if (body.family != null) { sets.push('family_only = ?'); args.push(body.family ? 1 : 0); }
  if (body.by != null) { sets.push('by_name = ?'); args.push(clean(body.by, 80) || 'Unknown'); }
  if (body.target != null) {
    if (!TARGET_RE.test(body.target)) throw httpError(400, 'target looks like step:3, marker:Mocha or card:mocha');
    sets.push('target = ?'); args.push(body.target);
  }
  if (body.lang !== undefined) { sets.push('lang = ?'); args.push(clean(body.lang, 30)); }
  if (!sets.length) throw httpError(400, 'Nothing to change.');
  await env.DB.prepare(`UPDATE clips SET ${sets.join(', ')} WHERE id = ?`).bind(...args, id).run();
  return json(await env.DB.prepare('SELECT * FROM clips WHERE id = ?').bind(id).first());
}

async function listInvites(env) {
  const { results } = await env.DB.prepare(
    `SELECT i.id, i.name, i.maps, i.can_record, i.family, i.expires_at, i.revoked, i.created_at,
            (SELECT COUNT(*) FROM clips c WHERE c.invite_id = i.id) AS clips
     FROM invites i ORDER BY i.created_at DESC`,
  ).all();
  return json({ invites: results.map((r) => ({ ...r, maps: JSON.parse(r.maps) })) });
}

// Makes an invite and returns its secret once. Only its hash is stored, so a lost link
// can't be shown again: make a new one and switch the old one off.
async function createInvite(request, env) {
  const body = await request.json().catch(() => ({}));
  const name = clean(body.name, 80);
  if (!name) throw httpError(400, 'Whose invite is it?');
  const maps = [].concat(body.maps || []).map(String);
  if (!maps.length || !maps.every((m) => m === '*' || ID_RE.test(m))) throw httpError(400, 'Choose at least one map.');
  const days = Number(body.days) || 0;
  const token = randomId(32);
  const id = randomId(8);
  await env.DB.prepare(
    `INSERT INTO invites (id, token_hash, name, maps, can_record, family, expires_at, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
  ).bind(
    id, await sha256(token), name, JSON.stringify(maps), body.record === false ? 0 : 1, body.family ? 1 : 0,
    days > 0 ? Date.now() + days * 86400000 : null, Date.now(),
  ).run();
  return json({ id, token }, 201);
}

// Switch an invite off or on, or change its maps.
async function updateInvite(id, request, env) {
  const body = await request.json().catch(() => ({}));
  const sets = [];
  const args = [];
  if (body.revoked != null) { sets.push('revoked = ?'); args.push(body.revoked ? 1 : 0); }
  if (body.maps != null) {
    const maps = [].concat(body.maps).map(String);
    if (!maps.length || !maps.every((m) => m === '*' || ID_RE.test(m))) throw httpError(400, 'Choose at least one map.');
    sets.push('maps = ?'); args.push(JSON.stringify(maps));
  }
  if (!sets.length) throw httpError(400, 'Nothing to change.');
  const r = await env.DB.prepare(`UPDATE invites SET ${sets.join(', ')} WHERE id = ?`).bind(...args, id).run();
  if (!r.meta.changes) throw httpError(404, 'No such invite.');
  return json({ id, ...body });
}

// ---------------------------------------------------------------------------
// Helpers

function cors(request, env, res) {
  const origin = request.headers.get('Origin');
  const allowed = (env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
  const h = new Headers(res.headers);
  // Listening works from anywhere (even a copy opened from disk); recording and admin only from the site.
  const reading = request.method === 'GET' || (request.method === 'OPTIONS' && request.headers.get('Access-Control-Request-Method') === 'GET');
  if (origin && (reading || allowed.includes(origin))) {
    h.set('Access-Control-Allow-Origin', origin);
    h.set('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
    h.set('Access-Control-Allow-Headers', 'Authorization, Content-Type');
    h.set('Access-Control-Max-Age', '86400');
  }
  h.append('Vary', 'Origin, Authorization');  // a family link sees more than the public list
  return new Response(res.body, { status: res.status, headers: h });
}

function json(data, status = 200, cache = 'no-store') {
  return new Response(JSON.stringify(data), {
    status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache },
  });
}

function httpError(status, message) {
  return Object.assign(new Error(message), { status });
}

function clean(v, max) {
  if (v == null) return null;
  const s = String(v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
  return s || null;
}

function randomId(bytes) {
  const b = crypto.getRandomValues(new Uint8Array(bytes));
  return [...b].map((x) => x.toString(36).padStart(2, '0').slice(-2)).join('');
}

async function sha256(text) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

// Compares hashes so the time taken doesn't reveal how much of the key was right.
async function sameSecret(a, b) {
  const [x, y] = await Promise.all([sha256(a), sha256(b)]);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}
