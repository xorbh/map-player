// Map makers (README, "Map makers"): what someone who makes maps has on the site besides the maps.
//
//   GET    /me/profile                 name, animal, photo and a few words about them
//   PUT    /me/profile                 { name, avatar, about }
//   POST   /me/photo                   a form with  photo : their own picture (shown at once, no approval for now)
//   DELETE /me/photo                   back to the animal
//   GET    /me/news                    what happened to their maps (approved, sent back, added as co-author)
//   POST   /me/news/read               mark it all read
//   GET    /me/maps                    their drafts and their maps on the site, with co-authors and how often each is opened
//   POST   /me/maps/:map/authors       { email }: add a co-author (the maker, or the owner)
//   DELETE /me/maps/:map/authors/:email   take one off (the maker, the owner, or the co-author themselves)
//   GET    /me/pictures                the pictures they added
//   POST   /pictures/upload            a form with  file  (a picture they made or took) → a card for a map
//   GET    /makers                     everyone with a map on the site, and their maps (no emails)
//   POST   /seen                       { map, kind: open | end | note }: counted for the map's makers
//
// A map belongs to its maker and the co-authors they add (map_authors): only they can write new
// versions of it, and the owner can change any map. A new map id is claimed by the first draft of it,
// and let go again when every draft of it is thrown away before it was ever approved. The owner's
// own maps have no authors, so only the owner changes them.

import { imageKind, stripDetails, passPath } from './pictures.js';

// The animals a maker can be shown as (Twemoji, in icons/twemoji/ on the site).
export const AVATARS = {
  tiger: '1f405', lion: '1f981', elephant: '1f418', rhino: '1f98f', camel: '1f42a', horse: '1f40e',
  cow: '1f404', buffalo: '1f403', monkey: '1f412', peacock: '1f99a', bird: '1f426', snake: '1f40d',
  crocodile: '1f40a', turtle: '1f422', whale: '1f40b', penguin: '1f427', kangaroo: '1f998',
  giraffe: '1f992', caterpillar: '1f41b', dinosaur: '1f995',
};
const ANIMALS = Object.keys(AVATARS);
export const avatarPath = (a) => `icons/twemoji/${AVATARS[a] || AVATARS.tiger}.svg`;

const MAX_AUTHORS = 12;
const MAX_PHOTO_BYTES = 3_000_000;
const MAX_UPLOAD_BYTES = 5_000_000;
const MAX_SIDE = 4000;
const MAX_PENDING = 150;          // as in pictures.js: pictures per person not yet in an approved map
const SHARE_DAYS = 7;
const EMAIL = /^[^\s@<>"]{1,64}@[^\s@<>"]{1,190}\.[a-z]{2,}$/i;
const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const TYPES = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif' };
export const LICENCE_OF_MAPS = 'CC BY 4.0';

export async function creatorRoutes(path, method, request, env, who) {
  if (path === '/makers' && method === 'GET') return makers(env);
  if (path === '/seen' && method === 'POST') return seen(request, env);
  const mine = path.startsWith('/me/') || path === '/pictures/upload';
  if (!mine) return null;
  if (!who.person && !who.admin) throw httpError(who.anon ? 401 : 403, who.anon ? 'Sign in first.' : 'This needs signing in, not a link.');
  const email = who.person || 'admin';
  if (path === '/me/profile' && method === 'GET') return json(await profileView(env, email));
  if (path === '/me/profile' && method === 'PUT') return saveProfile(request, env, email);
  if (path === '/me/photo' && method === 'POST') return savePhoto(request, env, email);
  if (path === '/me/photo' && method === 'DELETE') {
    await ensureProfile(env, email);
    await env.DB.prepare('UPDATE profiles SET photo = NULL, updated_at = ? WHERE email = ?').bind(Date.now(), email).run();
    return json(await profileView(env, email));
  }
  if (path === '/me/news' && method === 'GET') return news(env, email);
  if (path === '/me/news/read' && method === 'POST') {
    await env.DB.prepare('UPDATE notifications SET read_at = ? WHERE email = ? AND read_at IS NULL').bind(Date.now(), email).run();
    return json({ ok: true });
  }
  if (path === '/me/maps' && method === 'GET') return myMaps(env, email);
  if (path === '/me/pictures' && method === 'GET') return myPictures(env, email);
  if (path === '/pictures/upload' && method === 'POST') return upload(request, env, email);
  let p;
  if ((p = path.match(/^\/me\/maps\/([a-z0-9-]+)\/authors$/)) && method === 'POST') return addAuthor(request, env, who, email, p[1]);
  if ((p = path.match(/^\/me\/maps\/([a-z0-9-]+)\/authors\/([^/]+)$/)) && method === 'DELETE') {
    return removeAuthor(env, who, email, p[1], decodeURIComponent(p[2]).toLowerCase());
  }
  throw httpError(404, 'Not found');
}

// ---------------------------------------------------------------------------
// Profiles

// The name shown for someone: the one they chose, or the start of their email ("asha.k@…" → Asha).
export function nameFromEmail(email) {
  const first = String(email).split('@')[0].split(/[._+-]/)[0] || 'Someone';
  return first[0].toUpperCase() + first.slice(1);
}

export async function ensureProfile(env, email) {
  let row = await env.DB.prepare('SELECT * FROM profiles WHERE email = ?').bind(email).first();
  if (row) return row;
  const avatar = ANIMALS[parseInt((await sha256hex(new TextEncoder().encode(email))).slice(0, 6), 16) % ANIMALS.length];
  await env.DB.prepare('INSERT OR IGNORE INTO profiles (email, handle, name, avatar, updated_at) VALUES (?, ?, ?, ?, ?)')
    .bind(email, randomId(6), email.includes('@') ? nameFromEmail(email) : 'Owner', avatar, Date.now()).run();
  row = await env.DB.prepare('SELECT * FROM profiles WHERE email = ?').bind(email).first();
  return row;
}

// The name and picture of someone (for /me, the account menu and voice notes): no database write.
export async function personCard(env, email) {
  const row = await env.DB.prepare('SELECT name, avatar, photo FROM profiles WHERE email = ?').bind(email).first();
  return {
    name: (row && row.name) || nameFromEmail(email),
    picture: row && row.photo ? row.photo : avatarPath(row && row.avatar),
    avatar: (row && row.avatar) || null,
  };
}

async function profileView(env, email) {
  const p = await ensureProfile(env, email);
  return {
    email: email.includes('@') ? email : null, name: p.name, avatar: p.avatar, photo: p.photo, about: p.about,
    picture: p.photo || avatarPath(p.avatar), handle: p.handle,
    avatars: ANIMALS.map((a) => ({ id: a, picture: avatarPath(a) })),
  };
}

const text = (v, max) => (typeof v === 'string' && v.trim() ? v.replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : null);

async function saveProfile(request, env, email) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') throw httpError(400, 'Send { name, avatar, about }.');
  await ensureProfile(env, email);
  const sets = [];
  const args = [];
  if ('name' in body) {
    const name = text(body.name, 40);
    if (!name) throw httpError(400, 'What name should your maps show?');
    sets.push('name = ?'); args.push(name);
  }
  if ('avatar' in body) {
    if (!ANIMALS.includes(body.avatar)) throw httpError(400, `Choose one of: ${ANIMALS.join(', ')}.`);
    sets.push('avatar = ?'); args.push(body.avatar);
  }
  if ('about' in body) { sets.push('about = ?'); args.push(text(body.about, 200)); }
  if (!sets.length) throw httpError(400, 'Nothing to change.');
  await env.DB.prepare(`UPDATE profiles SET ${sets.join(', ')}, updated_at = ? WHERE email = ?`).bind(...args, Date.now(), email).run();
  return json(await profileView(env, email));
}

// Their own photo. It shows at once (the owner asked not to approve these while the makers are
// people they know); the page makes it a small square before sending it.
async function savePhoto(request, env, email) {
  const form = await request.formData().catch(() => null);
  const file = form && form.get('photo');
  if (!file || typeof file === 'string') throw httpError(400, 'Send a form with the picture as  photo .');
  if (file.size > MAX_PHOTO_BYTES) throw httpError(413, 'That picture is too big: under 3 MB, please.');
  const { id, ext } = await storePicture(env, new Uint8Array(await file.arrayBuffer()), {
    source: 'upload:profile', title: 'Profile picture', credit: null, link: null, author: email, status: 'live', maxSide: 2000,
  });
  await ensureProfile(env, email);
  await env.DB.prepare('UPDATE profiles SET photo = ?, updated_at = ? WHERE email = ?').bind(`pics/${id}.${ext}`, Date.now(), email).run();
  return json(await profileView(env, email));
}

// The credit put on a map when it is approved, if it has none: the maker's name and picture, and
// the licence maps made by others are shared under. fromProfile: true makes it follow the maker's
// profile from then on (makerCredits, below): a new name or picture shows on their maps at once.
export async function contributorFor(env, email) {
  const card = await personCard(env, email);
  return { name: card.name, photo: card.picture, licence: LICENCE_OF_MAPS, fromProfile: true };
}

// The maker of each map made on the site, as their profile has them now: Map(mapId → { name, photo }),
// and when a maker's profile last changed (for the cache tag of /atlas).
export async function makerCredits(env) {
  const { results } = await env.DB.prepare(
    `SELECT a.map_id, a.email, p.name, p.avatar, p.photo, p.updated_at FROM map_authors a
     LEFT JOIN profiles p ON p.email = a.email WHERE a.role = 'maker'`).all();
  const credits = new Map();
  let changed = 0;
  for (const r of results) {
    credits.set(r.map_id, { name: r.name || nameFromEmail(r.email), photo: r.photo || avatarPath(r.avatar) });
    changed = Math.max(changed, r.updated_at || 0);
  }
  return { credits, changed };
}

// A map's credit with its maker's name and picture as they are now, when it follows the profile.
export function withMakerCredit(map, credits) {
  const c = map && map.contributor, now = map && credits.get(map.id);
  if (!c || typeof c !== 'object' || !c.fromProfile || !now) return map;
  return { ...map, contributor: { ...c, name: now.name, photo: now.photo } };
}

// ---------------------------------------------------------------------------
// Who owns a map

export async function authorsOf(env, mapId) {
  const { results } = await env.DB.prepare('SELECT email, role FROM map_authors WHERE map_id = ? ORDER BY role DESC, added_at').bind(mapId).all();
  return results;
}

// May this person write versions of the map? Its makers may; anyone may start a map nobody has yet;
// the owner may change any map.
export async function mayWrite(env, who, mapId) {
  if (who.admin) return true;
  const authors = await authorsOf(env, mapId);
  if (authors.length) return authors.some((a) => a.email === who.person);
  return !(await env.DB.prepare('SELECT 1 AS x FROM maps WHERE id = ?').bind(mapId).first());
}

export async function isAuthor(env, email, mapId) {
  return !!(await env.DB.prepare('SELECT 1 AS x FROM map_authors WHERE map_id = ? AND email = ?').bind(mapId, email).first());
}

// The first draft of a new map makes its writer the maker (not for the owner's own maps, which have none).
export async function claimMap(env, email, mapId) {
  if (!email.includes('@')) return;
  const live = await env.DB.prepare('SELECT 1 AS x FROM maps WHERE id = ?').bind(mapId).first();
  if (live) return;
  await env.DB.prepare("INSERT OR IGNORE INTO map_authors (map_id, email, role, added_at, added_by) SELECT ?, ?, 'maker', ?, ? WHERE NOT EXISTS (SELECT 1 FROM map_authors WHERE map_id = ?)")
    .bind(mapId, email, Date.now(), email, mapId).run();
}

// Every draft of a map that never went live was thrown away: the id is free again.
export async function releaseMap(env, mapId) {
  await env.DB.prepare(
    `DELETE FROM map_authors WHERE map_id = ?1 AND NOT EXISTS (SELECT 1 FROM maps WHERE id = ?1)
       AND NOT EXISTS (SELECT 1 FROM map_versions WHERE map_id = ?1)`).bind(mapId).run();
}

async function addAuthor(request, env, who, email, mapId) {
  const body = await request.json().catch(() => ({}));
  const add = String((body && body.email) || '').trim().toLowerCase();
  if (!EMAIL.test(add)) throw httpError(400, 'Give the co-author\'s email: the one they sign in with.');
  const authors = await authorsOf(env, mapId);
  const maker = authors.find((a) => a.role === 'maker');
  if (!who.admin && !(maker && maker.email === email)) throw httpError(403, 'Only the map\'s maker can add co-authors.');
  if (!authors.length && !who.admin) throw httpError(404, 'No such map of yours.');
  if (authors.some((a) => a.email === add)) return json({ map: mapId, authors: await authorsView(env, mapId), already: true });
  if (authors.length >= MAX_AUTHORS) throw httpError(409, `A map can have ${MAX_AUTHORS} authors.`);
  await env.DB.prepare('INSERT OR IGNORE INTO map_authors (map_id, email, role, added_at, added_by) VALUES (?, ?, ?, ?, ?)')
    .bind(mapId, add, authors.length ? 'coauthor' : 'maker', Date.now(), email).run();
  const title = await mapTitle(env, mapId);
  const by = (await personCard(env, email)).name;
  await notify(env, [add], { kind: 'coauthor', map: mapId, text: `${by} made you a co-author of “${title}”. You can change it and send it in.` });
  return json({
    map: mapId, authors: await authorsView(env, mapId),
    next: 'They can change the map once they can sign in: if they aren\'t a map maker yet, they ask to join on make.html.',
  }, 201);
}

async function removeAuthor(env, who, email, mapId, gone) {
  const authors = await authorsOf(env, mapId);
  const target = authors.find((a) => a.email === gone);
  if (!target) throw httpError(404, 'They aren\'t an author of this map.');
  const maker = authors.find((a) => a.role === 'maker');
  const allowed = who.admin || gone === email || (maker && maker.email === email && target.role !== 'maker');
  if (!allowed) throw httpError(403, 'Only the map\'s maker can take co-authors off it.');
  await env.DB.prepare('DELETE FROM map_authors WHERE map_id = ? AND email = ?').bind(mapId, gone).run();
  return json({ map: mapId, authors: await authorsView(env, mapId) });
}

async function authorsView(env, mapId) {
  const { results } = await env.DB.prepare(
    'SELECT a.email, a.role, p.name, p.avatar, p.photo FROM map_authors a LEFT JOIN profiles p ON p.email = a.email WHERE a.map_id = ? ORDER BY a.role DESC, a.added_at')
    .bind(mapId).all();
  return results.map((r) => ({ email: r.email, role: r.role, name: r.name || nameFromEmail(r.email), picture: r.photo || avatarPath(r.avatar) }));
}

async function mapTitle(env, mapId) {
  const row = await env.DB.prepare(
    "SELECT COALESCE((SELECT title FROM maps WHERE id = ?1), (SELECT json_extract(content, '$.title') FROM map_versions WHERE map_id = ?1 ORDER BY version DESC LIMIT 1)) AS t")
    .bind(mapId).first();
  return (row && row.t) || mapId;
}

// ---------------------------------------------------------------------------
// News

export async function notify(env, emails, { kind, map = null, version = null, text: say }) {
  const to = [...new Set(emails.filter((e) => e && e.includes('@')))];
  if (!to.length) return;
  const now = Date.now();
  await env.DB.batch(to.map((e) => env.DB.prepare(
    'INSERT INTO notifications (email, kind, map_id, version, text, created_at) VALUES (?, ?, ?, ?, ?, ?)').bind(e, kind, map, version, say, now)));
}

export async function unreadCount(env, email) {
  const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM notifications WHERE email = ? AND read_at IS NULL').bind(email).first();
  return row ? row.n : 0;
}

async function news(env, email) {
  const { results } = await env.DB.prepare(
    'SELECT id, kind, map_id, version, text, created_at, read_at FROM notifications WHERE email = ? ORDER BY created_at DESC LIMIT 60').bind(email).all();
  return json({
    unread: results.filter((r) => !r.read_at).length,
    news: results.map((r) => ({ id: r.id, kind: r.kind, map: r.map_id, version: r.version, text: r.text, at: r.created_at, read: !!r.read_at })),
  });
}

// Email, through Cloudflare Email Service (README, "Map makers"): the MAIL binding in wrangler.toml,
// from MAIL_FROM on walkthemap.app. On the free Workers plan Cloudflare sends only to addresses
// verified under Email Routing (the owner's); the paid plan sends to anyone.
// → { sent: true } or { sent: false, code, error }. It never throws: an email is never worth failing a request for.
export async function sendEmail(env, { to, subject, text }) {
  if (!env.MAIL || !env.MAIL_FROM) return { sent: false, code: 'NOT_SET_UP', error: 'Email isn\'t set up on the server.' };
  try {
    await env.MAIL.send({ to, from: { email: env.MAIL_FROM, name: 'Walk the Map' }, subject: subject.replace(/[\r\n]+/g, ' '), text });
    return { sent: true };
  } catch (err) {
    console.error('email failed:', err && err.code, err && err.message);
    const code = (err && err.code) || null;
    return {
      sent: false, code,
      error: code === 'E_RECIPIENT_PLAN_RESTRICTED' ? 'on the free Workers plan Cloudflare only emails verified addresses' : (err && err.message) || 'Cloudflare didn\'t send it',
    };
  }
}

// To the owner (a map sent in, someone asking to join): the secret OWNER_MAIL_TO, a verified address.
export async function emailOwner(env, subject, body) {
  if (!env.OWNER_MAIL_TO) return false;
  return (await sendEmail(env, { to: env.OWNER_MAIL_TO, subject, text: body })).sent;
}

// The welcome for someone just let in to make maps (Map makers in admin.html).
export function welcomeEmail(env, name) {
  const site = (env.SITE_URL || 'https://walkthemap.app/').replace(/\/?$/, '/');
  return {
    subject: 'You can make maps on Walk the Map',
    text: `Hi${name ? ` ${name}` : ''},\n\nYou're in: you can now make maps for Walk the Map with Claude.\n\n`
      + `How to start: ${site}make\nSign in there with this email address, add Walk the Map to Claude, and ask for the map you'd like to make.\n\n`
      + `Your maps, your drafts and the news about them will be on ${site}my\n\nHappy mapping!\nWalk the Map\n`,
  };
}

// ---------------------------------------------------------------------------
// My maps

async function myMaps(env, email) {
  const [drafts, maps, stats, notes] = (await env.DB.batch([
    // Their own versions, and the drafts of co-authors on maps they share.
    env.DB.prepare(
      `SELECT v.map_id, v.version, v.status, v.author, json_extract(v.content, '$.title') AS title, v.note, v.problems,
              v.base_version, v.created_at, v.updated_at, v.reviewed_at, v.review_note, m.version AS live_version
       FROM map_versions v LEFT JOIN maps m ON m.id = v.map_id
       WHERE (v.author = ?1 OR (v.status IN ('draft', 'submitted', 'rejected') AND v.map_id IN (SELECT map_id FROM map_authors WHERE email = ?1)))
         AND v.status != 'retired'
       ORDER BY COALESCE(v.updated_at, v.created_at) DESC LIMIT 200`).bind(email),
    env.DB.prepare(
      `SELECT a.map_id, a.role, m.title, m.version, m.cover, m.updated_at, m.status FROM map_authors a
       JOIN maps m ON m.id = a.map_id WHERE a.email = ? ORDER BY m.updated_at DESC`).bind(email),
    env.DB.prepare(
      `SELECT s.map_id, SUM(s.opens) AS opens, SUM(s.ends) AS ends, SUM(s.notes) AS notes,
              SUM(CASE WHEN s.day >= ?2 THEN s.opens ELSE 0 END) AS week
       FROM map_stats s WHERE s.map_id IN (SELECT map_id FROM map_authors WHERE email = ?1) GROUP BY s.map_id`).bind(email, day(-6)),
    env.DB.prepare(
      `SELECT map, status, COUNT(*) AS n FROM clips WHERE invite_id = ? GROUP BY map, status`).bind(`access:${email}`),
  ])).map((r) => r.results);
  const statOf = new Map(stats.map((s) => [s.map_id, s]));
  const authors = new Map();
  for (const id of new Set([...maps.map((m) => m.map_id), ...drafts.map((d) => d.map_id)])) authors.set(id, await authorsView(env, id));
  return json({
    drafts: drafts.map((r) => {
      const pr = JSON.parse(r.problems || '{"errors":[],"warnings":[]}');
      return {
        map: r.map_id, version: r.version, status: r.status, title: r.title, note: r.note, mine: r.author === email,
        by: r.author === email ? null : nameFromEmail(r.author), errors: pr.errors, warnings: pr.warnings,
        base_version: r.base_version, live_version: r.live_version, created: r.created_at, updated: r.updated_at || r.created_at,
        reviewed: r.reviewed_at, review_note: r.review_note, authors: authors.get(r.map_id) || [],
      };
    }),
    maps: maps.map((m) => {
      const s = statOf.get(m.map_id) || {};
      return {
        map: m.map_id, role: m.role, title: m.title, version: m.version, cover: m.cover, updated: m.updated_at, hidden: m.status !== 'live',
        stats: { opens: s.opens || 0, ends: s.ends || 0, notes: s.notes || 0, week: s.week || 0 },
        authors: authors.get(m.map_id) || [],
      };
    }),
    voice_notes: notes.map((n) => ({ map: n.map, status: n.status, n: n.n })),
  });
}

// ---------------------------------------------------------------------------
// Pictures they made

async function myPictures(env, email) {
  const { results } = await env.DB.prepare(
    "SELECT id, ext, width, height, title, credit, link, status, added_at, source FROM pictures WHERE added_by = ? AND source != 'upload:profile' ORDER BY added_at DESC LIMIT 300")
    .bind(email).all();
  return json({
    pictures: await Promise.all(results.map(async (r) => ({
      path: `pics/${r.id}.${r.ext}`, card: tidyCard({ image: `pics/${r.id}.${r.ext}`, title: r.title, credit: r.credit, link: r.link }),
      view: r.status === 'live' ? `pics/${r.id}.${r.ext}` : await passPath(env, r.id, r.ext),
      width: r.width, height: r.height, status: r.status, added: r.added_at, uploaded: r.source.startsWith('upload:'),
    }))),
  });
}

const tidyCard = (c) => Object.fromEntries(Object.entries(c).filter(([, v]) => v));

// A picture they drew or took, sent from the page (which makes it at most 1600 px across first).
// It is credited to them under CC BY 4.0, like the maps, unless they say whose it is and its licence.
async function upload(request, env, email) {
  const form = await request.formData().catch(() => null);
  const file = form && form.get('file');
  if (!file || typeof file === 'string') throw httpError(400, 'Send a form with the picture as  file .');
  if (file.size > MAX_UPLOAD_BYTES) throw httpError(413, `That picture is over ${MAX_UPLOAD_BYTES / 1e6} MB.`);
  const pending = await env.DB.prepare("SELECT COUNT(*) AS n FROM pictures WHERE added_by = ? AND status != 'live'").bind(email).first();
  if (pending.n >= MAX_PENDING) throw httpError(429, `You have ${pending.n} pictures that no approved map uses yet. Send in the maps that use them first.`);
  const title = text(form.get('title'), 120);
  const kind = form.get('kind') === 'photo' ? 'Photo' : 'Drawing';
  const name = (await personCard(env, email)).name;
  let credit = text(form.get('credit'), 200);
  let link = text(form.get('link'), 2000);
  if (!credit) credit = `${kind} by ${name}, made for this map · ${LICENCE_OF_MAPS}`;
  const OWN = /\b(drawn|made|photographed|taken|painted) (for|by) (this|the) map|\bown (work|photo|drawing|picture)|\bwith (kind )?permission|\bby permission|\bcourtesy\b/i;
  const FREE = /\bCC[ -]?(BY|0)\b|\bCC[ -]?PD\b|\bpublic domain\b/i;
  if (!OWN.test(credit) && !FREE.test(credit)) throw httpError(422, 'Say whose picture it is and its licence (CC BY…, CC0, public domain), or leave the credit empty for your own.');
  if (!OWN.test(credit) && !(link && /^https:\/\/[^\s"<>`]+$/.test(link))) throw httpError(422, 'Give the https:// address of the page the picture is from.');
  if (link && !/^https:\/\/[^\s"<>`]+$/.test(link)) link = null;
  const { id, ext, width, height, already, status } = await storePicture(env, new Uint8Array(await file.arrayBuffer()), {
    source: `upload:${kind.toLowerCase()}`, title, credit, link, author: email, status: 'pending', maxSide: MAX_SIDE,
  });
  const path = `pics/${id}.${ext}`;
  return json({
    path, card: tidyCard({ image: path, title, credit, link }), width, height, already, status,
    view: status === 'live' ? path : await passPath(env, id, ext),
    next: 'Put the card in the map\'s media list under a short key, and name the key in a step\'s media. It shows on the site once the owner approves the map.',
  }, already ? 200 : 201);
}

// Keeps a picture in R2 (pics/<id>.<ext>) with a row in pictures, as pictures.js does for web addresses.
async function storePicture(env, bytes, { source, title, credit, link, author, status, maxSide }) {
  const kind = imageKind(bytes);
  if (!kind) throw httpError(415, 'That isn\'t a JPEG, PNG, WebP or GIF picture.');
  if (Math.max(kind.width, kind.height) > maxSide) throw httpError(422, `That picture is ${kind.width}×${kind.height}: make it at most ${maxSide} px across.`);
  if (Math.min(kind.width, kind.height) < 32) throw httpError(422, `That picture is only ${kind.width}×${kind.height}.`);
  const clean = stripDetails(bytes, kind.ext);
  const id = (await sha256hex(clean)).slice(0, 24);
  const known = await env.DB.prepare('SELECT status FROM pictures WHERE id = ?').bind(id).first();
  if (!known) {
    await env.AUDIO.put(`pics/${id}.${kind.ext}`, clean, { httpMetadata: { contentType: TYPES[kind.ext] } });
    await env.DB.prepare(
      `INSERT OR IGNORE INTO pictures (id, ext, bytes, width, height, source, title, credit, link, added_by, added_at, status, live_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .bind(id, kind.ext, clean.length, kind.width, kind.height, source, title, credit, link, author, Date.now(), status, status === 'live' ? Date.now() : null).run();
  } else if (status === 'live' && known.status !== 'live') {
    await env.DB.prepare("UPDATE pictures SET status = 'live', live_at = ? WHERE id = ?").bind(Date.now(), id).run();
  }
  return { id, ext: kind.ext, width: kind.width, height: kind.height, already: !!known, status: known && known.status === 'live' ? 'live' : status };
}

// ---------------------------------------------------------------------------
// The makers page

async function makers(env) {
  const { results } = await env.DB.prepare(
    `SELECT a.email, a.role, a.map_id, m.title, m.cover, m.position, p.handle, p.name, p.avatar, p.photo, p.about
     FROM map_authors a JOIN maps m ON m.id = a.map_id AND m.status = 'live' LEFT JOIN profiles p ON p.email = a.email
     ORDER BY m.position`).all();
  const byEmail = new Map();
  for (const r of results) {
    if (!byEmail.has(r.email)) {
      byEmail.set(r.email, {
        id: r.handle || null, name: r.name || nameFromEmail(r.email), picture: r.photo || avatarPath(r.avatar), about: r.about || null, maps: [],
      });
    }
    byEmail.get(r.email).maps.push({ id: r.map_id, title: r.title, cover: r.cover || null, role: r.role });
  }
  const list = [...byEmail.values()].sort((a, b) => b.maps.length - a.maps.length || a.name.localeCompare(b.name));
  return json({ makers: list, licence: LICENCE_OF_MAPS }, 200, 'public, max-age=60');
}

// ---------------------------------------------------------------------------
// How often a map is opened (only live maps; nobody's name is kept)

const day = (offset = 0) => new Date(Date.now() + offset * 86400000).toISOString().slice(0, 10);

async function seen(request, env) {
  const body = await request.json().catch(() => ({}));
  const map = String((body && body.map) || '');
  const kind = body && body.kind;
  if (!ID.test(map) || map.length > 64 || !['open', 'end', 'note'].includes(kind)) throw httpError(400, 'Send { map, kind: open | end | note }.');
  await env.DB.prepare(
    `INSERT INTO map_stats (map_id, day, opens, ends, notes) SELECT ?1, ?2, ?3, ?4, ?5 WHERE EXISTS (SELECT 1 FROM maps WHERE id = ?1 AND status = 'live')
     ON CONFLICT (map_id, day) DO UPDATE SET opens = opens + excluded.opens, ends = ends + excluded.ends, notes = notes + excluded.notes`)
    .bind(map, day(), kind === 'open' ? 1 : 0, kind === 'end' ? 1 : 0, kind === 'note' ? 1 : 0).run();
  return new Response(null, { status: 204 });
}

// For the owner: every map's numbers over the last 30 days and in all.
export async function allStats(env) {
  const { results } = await env.DB.prepare(
    `SELECT s.map_id, m.title, SUM(s.opens) AS opens, SUM(s.ends) AS ends, SUM(s.notes) AS notes,
            SUM(CASE WHEN s.day >= ? THEN s.opens ELSE 0 END) AS month
     FROM map_stats s LEFT JOIN maps m ON m.id = s.map_id GROUP BY s.map_id ORDER BY month DESC, opens DESC`).bind(day(-29)).all();
  return json({ stats: results.map((r) => ({ map: r.map_id, title: r.title || r.map_id, opens: r.opens, ends: r.ends, notes: r.notes, month: r.month })) });
}

// ---------------------------------------------------------------------------
// Sharing a draft: a link anyone can open for SHARE_DAYS, signed so it can't be changed to another map.

export async function makeShare(env, mapId, version) {
  if (!env.SESSION_SECRET) throw httpError(501, 'Sharing needs SESSION_SECRET on the server.');
  const until = Math.floor(Date.now() / 1000) + SHARE_DAYS * 86400;
  return { token: `${until.toString(36)}-${b64url(await hmac(env, `share:${mapId}:${version}:${until}`))}`, until: until * 1000 };
}

export async function shareOk(env, token, mapId, version) {
  if (!env.SESSION_SECRET || typeof token !== 'string') return false;
  const [t, sig] = token.split(/-(.*)/s);
  const until = parseInt(t, 36);
  if (!sig || !Number.isFinite(until) || until * 1000 < Date.now()) return false;
  let given;
  try { given = fromB64url(sig); } catch { return false; }
  return crypto.subtle.verify('HMAC', await hmacKey(env, 'verify'), given, new TextEncoder().encode(`share:${mapId}:${version}:${until}`));
}

// ---------------------------------------------------------------------------

const hmacKey = (env, use) => crypto.subtle.importKey(
  'raw', new TextEncoder().encode(env.SESSION_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, [use]);
const hmac = async (env, s) => new Uint8Array(await crypto.subtle.sign('HMAC', await hmacKey(env, 'sign'), new TextEncoder().encode(s)));
const b64url = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
function fromB64url(s) {
  const raw = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

async function sha256hex(bytes) {
  const d = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

function randomId(bytes) {
  const b = crypto.getRandomValues(new Uint8Array(bytes));
  return [...b].map((x) => x.toString(36).padStart(2, '0').slice(-2)).join('');
}

function json(data, status = 200, cache = 'no-store') {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache } });
}

function httpError(status, message) {
  return Object.assign(new Error(message), { status });
}
