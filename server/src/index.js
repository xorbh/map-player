// The voice server for the map player (a Cloudflare Worker).
//
// Who can do what:
//  - Anyone: list a map's approved recordings and play them, and see the sources
//    (a podcast, say) that recordings are credited to, with their icons.
//  - An invited person (a link with a secret, made on the admin page): record on the maps
//    the invite names. Their recordings wait as "pending" until you approve them.
//    A "family" invite may also hear recordings you approved as family-only.
//  - Someone signed in through Cloudflare Access (see "Signing in" below): record on any map
//    and hear family-only recordings. Their recordings wait for approval too.
//  - You, signed in with an email listed in ADMIN_EMAILS: everything, including approving and
//    making invites. ADMIN_KEY is for testing on this computer only (server/.dev.vars): the live
//    server has no such secret, so no key opens it.
//
// Recordings are kept in R2; what they are about is kept in D1 (see schema.sql).
//
// The same Worker also serves the maps themselves, kept in D1 too (src/maps.js; README, "Maps on
// the server"): anyone may read the live ones.

import { mapRoutes } from './maps.js';
import { draftRoutes, adminMapRoutes } from './map-drafts.js';
import { pictureRoutes } from './pictures.js';
import { accessRequestRoutes } from './access-requests.js';
import { peopleRoutes, noteSeen } from './people.js';
import { creatorRoutes, personCard, unreadCount, allStats, emailOwner, nameFromEmail, avatarPath } from './creators.js';

const MAX_BYTES = 6 * 1024 * 1024;   // about 10 minutes of voice; a step needs one or two
const MAX_SECONDS = 300;
const MAX_PENDING_PER_INVITE = 150;   // stops a leaked link filling the bucket
const ID_RE = /^[a-z0-9][a-z0-9-]{0,63}$/i;
const TARGET_RE = /^(step|marker|card):.{1,120}$/;
const MAX_ICON_BYTES = 400 * 1024;
const SESSION_DAYS = 7;               // how long a sign-in lasts on a browser before it asks Access again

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

  if (path === '/' && m === 'GET') return json({ ok: true, service: 'map-voices', signin: canSignIn(env) });
  if (path === '/signin' && m === 'GET') return signIn(request, url, env);
  if (path === '/me' && m === 'GET') return me(who, env);
  if (path === '/clips' && m === 'GET') return listClips(url, env, who);
  if (path === '/clips' && m === 'POST') return upload(request, env, who);
  if (path === '/mine' && m === 'GET') return mine(url, env, who);
  if (path === '/sources' && m === 'GET') return listSources(env, who);
  if (path === '/feed' && m === 'GET') return feed(env, who);
  const maps = await mapRoutes(path, m, request, env);  // the maps themselves (src/maps.js)
  if (maps) return maps;
  const drafts = await draftRoutes(path, m, request, env, who);  // writing maps (src/map-drafts.js)
  if (drafts) return drafts;
  const made = await creatorRoutes(path, m, request, env, who);  // map makers: profile, news, my maps, uploads (src/creators.js)
  if (made) return made;
  const pics = await pictureRoutes(path, m, request, env, who);  // pictures added by web address (src/pictures.js)
  if (pics) return pics;
  if (path === '/access-requests') {   // asking to make maps (src/access-requests.js); the owner's side is under /admin
    const asked = await accessRequestRoutes(path, m, request, env, who);
    if (asked) return asked;
  }

  let p;
  if ((p = path.match(/^\/audio\/([a-z0-9-]+)$/i)) && m === 'GET') return audio(p[1], request, env, who);
  if ((p = path.match(/^\/clips\/([a-z0-9-]+)$/i)) && m === 'DELETE') return removeClip(p[1], env, who);
  if ((p = path.match(/^\/sources\/([a-z0-9-]+)\/icon$/i)) && m === 'GET') return sourceIcon(p[1], env);

  if (path.startsWith('/admin/')) {
    if (!who.admin) {
      if (who.person) throw httpError(403, 'You are signed in, but only the owner of these maps can do this.');
      throw httpError(401, 'Sign in first.');
    }
    if (path === '/admin/clips' && m === 'GET') return adminClips(url, env);
    if ((p = path.match(/^\/admin\/clips\/([a-z0-9-]+)$/i)) && m === 'POST') return review(p[1], request, env);
    if (path === '/admin/sources' && m === 'POST') return saveSource(request, env);
    if (path === '/admin/invites' && m === 'GET') return listInvites(env);
    if (path === '/admin/invites' && m === 'POST') return createInvite(request, env);
    if ((p = path.match(/^\/admin\/invites\/([a-z0-9-]+)$/i)) && m === 'POST') return updateInvite(p[1], request, env);
    if (path === '/admin/stats' && m === 'GET') return allStats(env);
    if (path === '/admin/email-test' && m === 'POST') {   // How it works: is email to the owner working?
      const sent = await emailOwner(env, 'A test email from Walk the Map', 'Emails to you from walkthemap.app work: you will get one when a map is sent in or someone asks to join.\n');
      return json({ sent, set_up: !!(env.MAIL && env.MAIL_FROM && env.OWNER_MAIL_TO) });
    }
    const mapReview = await adminMapRoutes(path, m, request, env, who);
    if (mapReview) return mapReview;
    const asks = await accessRequestRoutes(path, m, request, env, who);
    if (asks) return asks;
    const people = await peopleRoutes(path, m, request, env, who);   // who can make maps (src/people.js)
    if (people) return people;
  }
  throw httpError(404, 'Not found');
}

// ---------------------------------------------------------------------------
// Who is calling

async function identify(request, env) {
  const auth = request.headers.get('Authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  if (!token) return { anon: true };
  if (token.startsWith('s.')) {
    const email = await readSession(token, env);
    await noteSeen(env, email, 'site');
    return person(email, env, await personCard(env, email));
  }
  // The MCP server (mcp/) passes on the Access sign-in of the person using it: "a.<Access JWT>",
  // made for the MCP's own Access application (ACCESS_MCP_AUD).
  if (token.startsWith('a.')) {
    if (!env.ACCESS_MCP_AUD || !env.ACCESS_TEAM_DOMAIN) throw httpError(401, 'The MCP server is not set up here.');
    const email = await verifyAccess(token.slice(2), env, env.ACCESS_MCP_AUD);
    await noteSeen(env, email, 'mcp');
    return person(email, env, await personCard(env, email));
  }
  // ADMIN_KEY is set only in server/.dev.vars, for testing on this computer.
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

// Someone who signed in through Cloudflare Access. Their recordings are filed under
// "access:<email>" where an invited person's are filed under the invite's id. Their name is the one
// on their profile (src/creators.js), or the start of their email.
function person(email, env, card) {
  const admins = (env.ADMIN_EMAILS || '').toLowerCase().split(',').map((s) => s.trim()).filter(Boolean);
  return {
    person: email, invite: `access:${email}`, name: card.name, picture: card.picture,
    maps: ['*'], record: true, family: true, admin: admins.includes(email),
  };
}

const mayRecordOn = (who, map) => who.record && (who.maps.includes('*') || who.maps.includes(map));

async function me(who, env) {
  if (who.anon) throw httpError(401, 'Not signed in.');
  return json({
    name: who.name, maps: who.maps, record: who.record, family: who.family, admin: !!who.admin,
    expires: who.expires || null, signedIn: !!who.person, write: !!(who.person || who.admin),
    picture: who.picture || null, unread: who.person ? await unreadCount(env, who.person) : 0,
  });
}

// ---------------------------------------------------------------------------
// Signing in with Cloudflare Access
//
// Access guards one address of this server: /signin. The browser goes there, Access asks
// who it is (a code by email, or Google) and lets through only the people on its list,
// adding a signed note of who they are. This server checks that signature, then sends the
// browser back to the map with a pass of its own that lasts SESSION_DAYS. Access leaves
// every other address alone, so the public site keeps working, and each call is checked
// here against that pass.
//
// Settings (README, "Signing in"): ACCESS_TEAM_DOMAIN and ACCESS_AUD in wrangler.toml,
// and the secrets SESSION_SECRET and ADMIN_EMAILS.

const canSignIn = (env) => !!(env.ACCESS_TEAM_DOMAIN && env.ACCESS_AUD && env.SESSION_SECRET);

async function signIn(request, url, env) {
  if (!canSignIn(env)) throw httpError(404, 'Signing in is not set up on this server.');
  // Only send the pass back to the site itself, never to an address someone else made up.
  let back;
  try { back = new URL(url.searchParams.get('back') || ''); } catch { throw httpError(400, 'Where should sign-in go back to?'); }
  const allowed = (env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
  if (!allowed.includes(back.origin)) throw httpError(400, 'Sign-in can only go back to the map site.');

  const email = await accessEmail(request, env);
  await noteSeen(env, email, 'site');
  back.searchParams.set('signin', await makeSession(email, env));
  return new Response(null, { status: 302, headers: { Location: back.toString(), 'Cache-Control': 'no-store' } });
}

// The email Access vouches for. The header alone proves nothing (anyone can send one, and
// would if Access were ever switched off for /signin), so the signature is always checked
// against the team's public keys, with the application it was made for and its expiry.
async function accessEmail(request, env) {
  return verifyAccess(request.headers.get('Cf-Access-Jwt-Assertion') || '', env, env.ACCESS_AUD);
}

// An Access JWT → the email in it, after checking its signature, team, application (aud) and expiry.
async function verifyAccess(jwt, env, aud) {
  const parts = jwt.split('.');
  if (parts.length !== 3) throw httpError(401, 'Cloudflare Access is not guarding this address yet.');
  let head, claims;
  try {
    head = JSON.parse(new TextDecoder().decode(fromB64url(parts[0])));
    claims = JSON.parse(new TextDecoder().decode(fromB64url(parts[1])));
  } catch { throw httpError(401, 'The sign-in could not be read.'); }
  if (head.alg !== 'RS256' || !head.kid) throw httpError(401, 'The sign-in is not one Cloudflare Access makes.');
  const key = await accessKey(env, head.kid);
  let good = false;
  try {
    good = !!key && await crypto.subtle.verify(
      'RSASSA-PKCS1-v1_5', key, fromB64url(parts[2]), new TextEncoder().encode(`${parts[0]}.${parts[1]}`),
    );
  } catch { good = false; }
  if (!good) throw httpError(401, 'The sign-in was not signed by this Cloudflare Access team.');
  const now = Date.now() / 1000;
  if (!(claims.exp > now) || claims.nbf > now + 60) throw httpError(401, 'The sign-in has run out. Try again.');
  if (claims.iss !== accessIssuer(env)) throw httpError(401, 'The sign-in is from another Cloudflare Access team.');
  if (![].concat(claims.aud || []).includes(aud)) throw httpError(401, 'The sign-in was made for another application.');
  const email = String(claims.email || '').trim().toLowerCase();
  if (!email.includes('@')) throw httpError(401, 'The sign-in does not say who you are.');
  return email;
}

// "myteam.cloudflareaccess.com" (a full address also works, which the tests use).
const accessIssuer = (env) => {
  const d = String(env.ACCESS_TEAM_DOMAIN).trim().replace(/\/+$/, '');
  return /^https?:\/\//.test(d) ? d : `https://${d}`;
};

// The team's public keys change every few weeks; keep them for an hour, and ask again
// (at most once a minute) when a sign-in names a key we haven't seen.
let accessKeys = { at: 0, issuer: '', byId: new Map() };
async function accessKey(env, kid) {
  const issuer = accessIssuer(env);
  const age = Date.now() - accessKeys.at;
  const stale = accessKeys.issuer !== issuer || age > 3600000 || (!accessKeys.byId.has(kid) && age > 60000);
  if (stale) {
    const res = await fetch(`${issuer}/cdn-cgi/access/certs`);
    if (!res.ok) throw httpError(502, 'Could not reach Cloudflare Access to check the sign-in.');
    const { keys = [] } = await res.json();
    const byId = new Map();
    for (const k of keys) {
      if (k.kty !== 'RSA' || !k.kid) continue;
      byId.set(k.kid, await crypto.subtle.importKey(
        'jwk', { kty: 'RSA', n: k.n, e: k.e, alg: 'RS256', ext: true }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify'],
      ));
    }
    accessKeys = { at: Date.now(), issuer, byId };
  }
  return accessKeys.byId.get(kid) || null;
}

// This server's own pass: "s.<who and until when>.<signature made with SESSION_SECRET>".
async function makeSession(email, env) {
  const body = toB64url(new TextEncoder().encode(JSON.stringify({ e: email, x: Date.now() + SESSION_DAYS * 86400000 })));
  return `s.${body}.${toB64url(await hmac(env, body))}`;
}

async function readSession(token, env) {
  const out = httpError(401, 'You are not signed in.');
  const [, body, sig] = token.split('.');
  if (!env.SESSION_SECRET || !body || !sig) throw out;
  let given;
  try { given = fromB64url(sig); } catch { throw out; }
  const key = await hmacKey(env, 'verify');
  if (!(await crypto.subtle.verify('HMAC', key, given, new TextEncoder().encode(body)))) throw out;
  const { e, x } = JSON.parse(new TextDecoder().decode(fromB64url(body)));
  if (!(x > Date.now())) throw httpError(401, 'Your sign-in has run out.');
  return e;
}

const hmacKey = (env, use) => crypto.subtle.importKey(
  'raw', new TextEncoder().encode(env.SESSION_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, [use],
);
const hmac = async (env, text) => new Uint8Array(await crypto.subtle.sign('HMAC', await hmacKey(env, 'sign'), new TextEncoder().encode(text)));

function toB64url(bytes) {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromB64url(text) {
  const s = atob(text.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
}

// ---------------------------------------------------------------------------
// Listening

// The approved recordings for one map (and family-only ones for family and admin).
async function listClips(url, env, who) {
  const map = url.searchParams.get('map') || '';
  if (!ID_RE.test(map)) throw httpError(400, 'Which map?');
  const family = who.family || who.admin;
  const { results } = await env.DB.prepare(
    `SELECT id, target, by_name, invite_id, lang, duration, trim_start, trim_end, gain, auto, source, family_only, created_at FROM clips
     WHERE map = ? AND status = 'approved' ${family ? '' : 'AND family_only = 0'} ORDER BY created_at`,
  ).bind(map).all();
  const picture = await speakerPictures(env, results);
  return json({ map, clips: results.map((c) => publicClip(c, picture(c))) }, 200, family ? 'private, no-store' : 'public, max-age=60');
}

// The newest notes from every map, for the row of faces on the list of maps: each says which
// map and what it is about, and when it was recorded. Family-only notes are left
// out unless the caller may hear them, as in the list for one map.
const FEED_SIZE = 120;
async function feed(env, who) {
  const family = who.family || who.admin;
  const open = family ? '' : 'AND family_only = 0';
  const { results } = await env.DB.prepare(
    `SELECT id, map, target, target_label, by_name, invite_id, lang, duration, trim_start, trim_end, gain, auto, source, family_only, created_at FROM clips
     WHERE status = 'approved' ${open} ORDER BY created_at DESC LIMIT ${FEED_SIZE}`,
  ).all();
  // Who can be heard on each map, counted over every note and not only the newest.
  const { results: voices } = await env.DB.prepare(
    `SELECT map, source, by_name, invite_id, COUNT(*) AS n FROM clips WHERE status = 'approved' ${open} GROUP BY map, source, by_name, invite_id`,
  ).all();
  const picture = await speakerPictures(env, [...results, ...voices]);
  return json({
    clips: results.map((c) => ({ ...publicClip(c, picture(c)), map: c.map, label: c.target_label || null, at: c.created_at })),
    voices: voices.map((v) => ({ map: v.map, source: v.source || null, by: v.by_name, picture: picture(v), n: v.n })),
  }, 200, family ? 'private, no-store' : 'public, max-age=60');
}

// The picture of whoever recorded a note, from their profile as it is now (README "Map makers"), for a
// note recorded by someone signed in (invite_id access:<email>) that still carries their name: a note
// the owner credited to someone else, or one from a source (a podcast has its own icon), gets none,
// and neither do invite links. No emails leave the server.
async function speakerPictures(env, rows) {
  const emails = [...new Set(rows.map((r) => r.invite_id).filter((i) => i && i.startsWith('access:')).map((i) => i.slice(7)))];
  if (!emails.length) return () => null;
  const { results } = await env.DB.prepare(`SELECT email, name, avatar, photo FROM profiles WHERE email IN (${emails.map(() => '?').join(', ')})`)
    .bind(...emails).all();
  const byEmail = new Map(results.map((p) => [p.email, p]));
  const same = (a, b) => String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase();
  return (r) => {
    if (r.source || !r.invite_id || !r.invite_id.startsWith('access:')) return null;
    const p = byEmail.get(r.invite_id.slice(7));
    if (!p || !same(r.by_name, p.name || nameFromEmail(p.email))) return null;
    return p.photo || avatarPath(p.avatar);
  };
}

const publicClip = (c, picture = null) => ({
  id: c.id, target: c.target, by: c.by_name, ...(picture ? { picture } : {}), lang: c.lang || null, duration: c.duration || null,
  family: !!c.family_only, source: c.source || null, ...tidy(c),
});

// ---------------------------------------------------------------------------
// Sources: who a recording comes from when that is not one person (a podcast, a museum)

// Every source, with how many of its recordings each map plays. The maps' menu uses the
// counts to offer "maps with recordings from …".
async function listSources(env, who) {
  const family = who.family || who.admin;
  const { results: sources } = await env.DB.prepare('SELECT id, name, link, icon_mime FROM sources ORDER BY name').all();
  const { results: counts } = await env.DB.prepare(
    `SELECT source, map, COUNT(*) AS n FROM clips
     WHERE source IS NOT NULL AND status = 'approved' ${family ? '' : 'AND family_only = 0'} GROUP BY source, map`,
  ).all();
  return json({
    sources: sources.map((s) => ({
      id: s.id, name: s.name, link: s.link || null, icon: !!s.icon_mime,
      maps: Object.fromEntries(counts.filter((c) => c.source === s.id).map((c) => [c.map, c.n])),
    })),
  }, 200, family ? 'private, no-store' : 'public, max-age=60');
}

async function sourceIcon(id, env) {
  const src = await env.DB.prepare('SELECT icon_mime FROM sources WHERE id = ?').bind(id.toLowerCase()).first();
  const obj = src && src.icon_mime ? await env.AUDIO.get(`sources/${id.toLowerCase()}`) : null;
  if (!obj) throw httpError(404, 'No icon.');
  return new Response(obj.body, { headers: { 'Content-Type': src.icon_mime, 'Cache-Control': 'public, max-age=3600' } });
}

// Admin: add a source or change one. A form with  name , and optionally  id ,  link  and an  icon  picture.
async function saveSource(request, env) {
  const form = await request.formData();
  const name = clean(form.get('name'), 60);
  if (!name) throw httpError(400, 'What is it called?');
  const id = String(form.get('id') || name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
  if (!ID_RE.test(id)) throw httpError(400, 'Give it a short name made of letters and numbers.');
  let link = clean(form.get('link'), 300);
  if (link && !/^https?:\/\/[^\s"'<>]+$/i.test(link)) throw httpError(400, 'The website should start with https://');
  const had = await env.DB.prepare('SELECT icon_mime FROM sources WHERE id = ?').bind(id).first();
  let iconMime = had ? had.icon_mime : null;
  const icon = form.get('icon');
  if (icon && typeof icon !== 'string' && icon.size) {
    const mime = (icon.type || '').toLowerCase();
    if (!/^image\/(png|jpeg|webp)$/.test(mime)) throw httpError(415, 'The icon should be a PNG, JPEG or WebP picture.');
    if (icon.size > MAX_ICON_BYTES) throw httpError(413, 'The icon is too big. Keep it under 400 KB (a 256-pixel square is plenty).');
    await env.AUDIO.put(`sources/${id}`, icon.stream(), { httpMetadata: { contentType: mime } });
    iconMime = mime;
  }
  await env.DB.prepare(
    `INSERT INTO sources (id, name, link, icon_mime, created_at) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT (id) DO UPDATE SET name = excluded.name, link = excluded.link, icon_mime = excluded.icon_mime`,
  ).bind(id, name, link, iconMime, Date.now()).run();
  return json({ id, name, link, icon: !!iconMime }, had ? 200 : 201);
}

// The id of a source that exists, or null for none. Anything else is an error, so a typing
// slip can't quietly leave a recording uncredited.
async function knownSource(value, env) {
  if (value == null || value === '') return null;
  const id = String(value).toLowerCase();
  const row = ID_RE.test(id) ? await env.DB.prepare('SELECT id FROM sources WHERE id = ?').bind(id).first() : null;
  if (!row) throw httpError(400, 'No such source. Add it first.');
  return row.id;
}

// How to play a recording tidily: skip the quiet at each end, and even out the volume.
// The file itself is never changed; these were measured in the browser (js/voice-measure.js).
const tidy = (c) => ({ start: c.trim_start || 0, end: c.trim_end || null, gain: c.gain || 1, auto: c.auto !== 0 });

// Reads those measurements from a form or a JSON body. Anything odd is dropped: the note then plays as recorded.
function readTidy(get) {
  const num = (name, min, max) => {
    const raw = get(name);
    if (raw == null || raw === '') return null;
    const v = Number(raw);
    return Number.isFinite(v) && v >= min && v <= max ? Math.round(v * 100) / 100 : null;
  };
  const start = num('trim_start', 0, MAX_SECONDS);
  let end = num('trim_end', 0, MAX_SECONDS + 5);
  if (end != null && end <= (start || 0) + 0.3) end = null;
  return { start: start || null, end, gain: num('gain', 0.25, 4) };
}

async function audio(id, request, env, who) {
  const clip = await env.DB.prepare('SELECT * FROM clips WHERE id = ?').bind(id).first();
  if (!clip) throw httpError(404, 'No such recording.');
  const open = clip.status === 'approved' && !clip.family_only;
  const allowed = open || who.admin
    || (clip.status === 'approved' && clip.family_only && who.family)
    || (who.invite && clip.invite_id === who.invite);
  if (!allowed) throw httpError(who.anon ? 401 : 403, 'Not allowed to play this recording.');
  // Browsers ask for part of the file ("Range") to jump to a point in it, which skipping the
  // quiet at the start needs, and Safari won't play sound from a server that can't do this.
  const wantsPart = request.headers.has('Range');
  let obj;
  try {
    obj = await env.AUDIO.get(`clips/${id}`, wantsPart ? { range: request.headers } : {});
  } catch { throw httpError(416, 'That part of the recording does not exist.'); }
  if (!obj) throw httpError(404, 'The recording file is missing.');
  const part = wantsPart && obj.range && obj.range.length != null ? obj.range : null;
  const from = part ? part.offset || 0 : 0;
  const length = part ? part.length : obj.size;
  return new Response(obj.body, {
    status: part ? 206 : 200,
    headers: {
      'Content-Type': clip.mime,
      'Content-Length': String(length),
      'Accept-Ranges': 'bytes',
      ...(part ? { 'Content-Range': `bytes ${from}-${from + length - 1}/${obj.size}` } : {}),
      // Approved public recordings never change, so browsers may keep them.
      'Cache-Control': open ? 'public, max-age=604800, immutable' : 'private, no-store',
    },
  });
}

// ---------------------------------------------------------------------------
// Recording

async function upload(request, env, who) {
  if (who.anon) throw httpError(401, 'You need to sign in, or an invite link, to record.');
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
  const neat = readTidy((name) => form.get(name));

  if (who.invite) {
    const { n } = await env.DB.prepare("SELECT COUNT(*) AS n FROM clips WHERE invite_id = ? AND status = 'pending'").bind(who.invite).first();
    if (n >= MAX_PENDING_PER_INVITE) throw httpError(429, 'Lots of your recordings are still waiting for approval. Try again later.');
  }

  // The admin can add a recording that came as a file (a clip from a podcast, say): credited
  // to whoever made it, and to the source it comes from.
  const creditTo = who.admin ? clean(form.get('by'), 80) : null;
  const source = who.admin ? await knownSource(form.get('source'), env) : null;

  const id = randomId(10);
  await env.AUDIO.put(`clips/${id}`, file.stream(), { httpMetadata: { contentType: file.type || mime } });
  await env.DB.prepare(
    `INSERT INTO clips (id, map, target, target_label, by_name, invite_id, lang, duration, trim_start, trim_end, gain, mime, bytes, status, note, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)`,
  ).bind(
    id, map, target, clean(form.get('label'), 200), who.name, who.invite || null, clean(form.get('lang'), 30),
    duration, neat.start, neat.end, neat.gain, file.type || mime, file.size, clean(form.get('note'), 500), Date.now(),
  ).run();
  if (creditTo || source) {
    await env.DB.prepare('UPDATE clips SET by_name = COALESCE(?, by_name), source = ? WHERE id = ?').bind(creditTo, source, id).run();
  }
  return json({ id, status: 'pending' }, 201);
}

// The caller's own recordings (on one map, or all), with their status.
async function mine(url, env, who) {
  if (!who.invite) return json({ clips: [] });
  const map = url.searchParams.get('map');
  const { results } = await env.DB.prepare(
    `SELECT id, map, target, target_label, lang, duration, trim_start, trim_end, gain, auto, status, created_at FROM clips
     WHERE invite_id = ? ${map ? 'AND map = ?' : ''} ORDER BY created_at DESC LIMIT 200`,
  ).bind(...(map ? [who.invite, map] : [who.invite])).all();
  return json({ clips: results.map((c) => ({ ...c, ...tidy(c) })) });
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
  if (body.auto != null) { sets.push('auto = ?'); args.push(body.auto ? 1 : 0); }
  if (body.source !== undefined) { sets.push('source = ?'); args.push(await knownSource(body.source, env)); }
  // tidy: { trim_start, trim_end, gain } measured again on the admin page, or null to play the recording as it is.
  if (body.tidy !== undefined) {
    const neat = body.tidy ? readTidy((name) => body.tidy[name]) : { start: null, end: null, gain: null };
    sets.push('trim_start = ?', 'trim_end = ?', 'gain = ?'); args.push(neat.start, neat.end, neat.gain);
  }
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
    h.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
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
