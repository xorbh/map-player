// Writing maps on the server (README, "Maps on the server"). Anyone who signs in (Cloudflare Access)
// writes a draft, checks it, and sends it in; the owner approves or turns it down in admin.html.
// A draft is a row of map_versions, so every version of a map, live or not, is in one place:
//
//   draft      being written: only its author sees it
//   submitted  sent in for review (it had no errors)
//   rejected   turned down, with a note; the author can change it and send it again
//   live       approved: on the site      retired  was live once
//
// Routes for someone signed in (or the test key on this computer):
//   GET    /drafts                       my maps: drafts, sent in, turned down and approved
//   POST   /drafts                       { map, places, note } → a new draft, checked
//   GET    /drafts/:map/:version         one of mine (the owner may read any)
//   PUT    /drafts/:map/:version         { map, places, note } → change it (it becomes a draft again)
//   POST   /drafts/:map/:version/submit  send it in (only with no errors)
//   DELETE /drafts/:map/:version         throw away a draft that isn't live
//   POST   /drafts/check                 { map, places } → what the check finds, without saving
//   POST   /drafts/:map/start            a new draft that starts as the live map (or my open draft of it)
//   POST   /drafts/:map/:version/text    { edits: [ … ] } → change words only (titles, captions, picture titles)
//   POST   /drafts/:map/:version/share   → a link anyone can open for 7 days: ?draft=map/version&share=…
//   GET    /drafts/:map/:version?share=… that draft, for anyone with the link (no sign-in)
// A map belongs to its maker and co-authors (src/creators.js): only they write versions of it, and
// any of them may change, send in or throw away a draft of it. The owner may change any map.
// Routes for the owner:
//   GET    /admin/maps/review            what was sent in, with the live map each would replace
//   POST   /admin/maps/:map/:version     { action: 'approve' | 'reject', note }
//   PUT    /admin/maps/:map/card         a JPEG (1200×630, under 250 KB) made from the map's cover in admin.html

import { checkDraft, ID_PATTERN, MAX_MAP_BYTES, pictureIds } from './map-check.js';
import { signPictures, PIC_FILE } from './pictures.js';
import { splitMap, splitPlaces, cardKey, serverCard } from './maps.js';
import { yearRange } from './years.js';
import {
  mayWrite, isAuthor, claimMap, releaseMap, authorsOf, contributorFor, notify, emailOwner, makeShare, shareOk, LICENCE_OF_MAPS,
} from './creators.js';
import { prepare } from '../../tools/lib/names.mjs';
import NAMES from './names-data.json';

const names = prepare(NAMES);   // npm run build-names

const MAX_BODY = 400_000;
const MAX_OPEN_DRAFTS = 40;      // per person, not yet approved: stops a mistake filling the database
const MAX_FILE_LOOKUPS = 30;     // asks to the site per check, for pictures no live map uses yet
const MAX_PARAMS = 100;          // D1's limit of values in one statement
const OPEN = "('draft', 'submitted', 'rejected')";

export async function draftRoutes(path, method, request, env, who) {
  if (path !== '/drafts' && !path.startsWith('/drafts/')) return null;
  // A shared preview: anyone with the link may read that one draft.
  const share = method === 'GET' && new URL(request.url).searchParams.get('share');
  if (share) {
    const s = path.match(/^\/drafts\/([a-z0-9-]+)\/(\d+)$/);
    if (!s || !(await shareOk(env, share, s[1], Number(s[2])))) throw httpError(403, 'This preview link has run out or isn\'t right. Ask its maker for a new one.');
    return getDraft(env, { shared: true }, null, s[1], Number(s[2]));
  }
  if (!who.person && !who.admin) {
    throw httpError(who.anon ? 401 : 403, who.anon ? 'Sign in to write maps.' : 'Writing maps needs signing in, not a link.');
  }
  const author = who.person || 'admin';
  if (path === '/drafts' && method === 'GET') return myDrafts(env, author);
  if (path === '/drafts' && method === 'POST') return createDraft(request, env, who, author);
  if (path === '/drafts/check' && method === 'POST') {   // check without saving
    const r = await check(env, await readInput(request));
    return json({ errors: r.errors, warnings: r.warnings });
  }
  const st = path.match(/^\/drafts\/([a-z0-9-]+)\/start$/);
  if (st && method === 'POST') return startFromLive(env, who, author, st[1]);
  const p = path.match(/^\/drafts\/([a-z0-9-]+)\/(\d+)(?:\/(submit|text|share))?$/);
  if (!p) throw httpError(404, 'Not found');
  const [, mapId, v, act] = p;
  const version = Number(v);
  if (act && method !== 'POST') throw httpError(405, 'Not allowed');
  if (act === 'submit') return submitDraft(env, who, author, mapId, version);
  if (act === 'text') return editText(request, env, who, author, mapId, version);
  if (act === 'share') {
    await ownDraft(env, who, author, mapId, version);
    const { token, until } = await makeShare(env, mapId, version);
    return json({ map: mapId, version, share: token, until, link: `/${mapId}?draft=${mapId}/${version}&share=${token}` });
  }
  if (method === 'GET') return getDraft(env, who, author, mapId, version);
  if (method === 'PUT') return updateDraft(request, env, who, author, mapId, version);
  if (method === 'DELETE') return deleteDraft(env, who, author, mapId, version);
  throw httpError(405, 'Not allowed');
}

// Called only for the owner (index.js checks who.admin).
export async function adminMapRoutes(path, method, request, env, who) {
  if (path === '/admin/maps/review' && method === 'GET') return reviewList(env);
  const p = path.match(/^\/admin\/maps\/([a-z0-9-]+)\/(\d+)$/);
  if (p && method === 'POST') return decide(request, env, who.person || 'admin', p[1], Number(p[2]));
  const c = path.match(/^\/admin\/maps\/([a-z0-9-]+)\/card$/);
  if (c && method === 'PUT') return saveCard(request, env, c[1]);
  return null;
}

// The card picture for a live map (README "Sharing a map"). The server can't shrink pictures on the free
// Workers plan, so admin.html makes it from the map's cover, in the browser, when the map is approved.
const MAX_CARD_BYTES = 250 * 1024;   // WhatsApp leaves out larger pictures (tools/build-cards.mjs)
async function saveCard(request, env, mapId) {
  if (!(await env.DB.prepare("SELECT 1 AS x FROM maps WHERE id = ? AND status = 'live'").bind(mapId).first())) {
    throw httpError(404, `No live map "${mapId}".`);
  }
  const bytes = new Uint8Array(await request.arrayBuffer());
  if (bytes.length > MAX_CARD_BYTES) throw httpError(413, 'The card picture should be under 250 KB.');
  if (!(bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff)) throw httpError(415, 'The card picture should be a JPEG.');
  await env.AUDIO.put(cardKey(mapId), bytes, { httpMetadata: { contentType: 'image/jpeg' } });
  return json({ card: await serverCard(env, mapId) });
}

// ---------------------------------------------------------------------------
// Checking, with what the site has

async function check(env, input) {
  // One batch for the whole check: the pictures of every live map, the files they use, and the places they add.
  let media = null, files = null, places = null, lookups = 0;
  const load = async () => {
    if (media) return;
    const [keys, used, placeRows] = (await env.DB.batch([
      env.DB.prepare("SELECT m.id AS map_id, p.key FROM maps m LEFT JOIN map_media p ON p.map_id = m.id WHERE m.status = 'live'"),
      env.DB.prepare('SELECT image AS path FROM map_media WHERE image IS NOT NULL UNION SELECT cover FROM maps WHERE cover IS NOT NULL'),
      env.DB.prepare("SELECT p.name, p.lon, p.lat FROM map_places p JOIN maps m ON m.id = p.map_id WHERE m.status = 'live'"),
    ])).map((r) => r.results);
    places = Object.fromEntries(placeRows.map((p) => [p.name, [p.lon, p.lat]]));
    media = new Map();
    for (const r of keys) {
      if (!media.has(r.map_id)) media.set(r.map_id, new Set());
      if (r.key != null) media.get(r.map_id).add(r.key);
    }
    files = new Set(used.map((r) => r.path));
  };
  return checkDraft(input, {
    mediaOf: async (id) => { await load(); return media.get(id) || null; },
    names,
    livePlaces: async () => { await load(); return places; },
    fileOnSite: async (path) => {
      await load();
      if (files.has(path)) return true;
      const pic = path.match(PIC_FILE);
      if (pic) {   // added by web address: in R2, with a row in pictures
        if (++lookups > MAX_FILE_LOOKUPS * 3) return false;
        const row = await env.DB.prepare('SELECT ext FROM pictures WHERE id = ?').bind(pic[1]).first();
        return !!row && row.ext === pic[2];
      }
      if (++lookups > MAX_FILE_LOOKUPS) return false;
      const res = await fetch(new URL(path, env.SITE_URL || 'https://walkthemap.app/'), { method: 'HEAD' });
      return res.ok;
    },
  });
}

async function readInput(request) {
  if (Number(request.headers.get('Content-Length') || 0) > MAX_BODY) throw tooBig();
  const text = await request.text();
  if (text.length > MAX_BODY) throw tooBig();
  let body;
  try { body = JSON.parse(text); } catch { body = null; }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw httpError(400, 'Send JSON: { "map": { "id", "title", "steps": [ … ] }, "places": { "Name": [lon, lat] }, "note": "what changed" }.');
  }
  return { map: body.map, places: body.places ?? {}, note: note(body.note) };
}
const tooBig = () => httpError(413, `That is too big: a map can be about ${MAX_MAP_BYTES / 1000} KB.`);
const note = (s) => (typeof s === 'string' && s.trim() ? s.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 500) : null);
const problems = (r) => JSON.stringify({ errors: r.errors, warnings: r.warnings });

// ---------------------------------------------------------------------------
// Drafts

async function myDrafts(env, author) {
  const { results } = await env.DB.prepare(
    `SELECT v.map_id, v.version, v.status, json_extract(v.content, '$.title') AS title, v.note, v.problems,
            v.base_version, v.created_at, v.updated_at, v.reviewed_at, v.review_note, m.version AS live_version
     FROM map_versions v LEFT JOIN maps m ON m.id = v.map_id
     WHERE v.author = ? ORDER BY COALESCE(v.updated_at, v.created_at) DESC LIMIT 200`).bind(author).all();
  return json({ drafts: results.map((r) => ({ ...summary(r), live_version: r.live_version })) });
}

function summary(r) {
  const pr = JSON.parse(r.problems || '{"errors":[],"warnings":[]}');
  return {
    map: r.map_id, version: r.version, status: r.status, title: r.title, note: r.note,
    errors: pr.errors, warnings: pr.warnings, base_version: r.base_version,
    created: r.created_at, updated: r.updated_at || r.created_at, reviewed: r.reviewed_at, review_note: r.review_note,
  };
}

async function createDraft(request, env, who, author) {
  const input = await readInput(request);
  const r = await check(env, input);
  if (!r.map || typeof r.map.id !== 'string' || !ID_PATTERN.test(r.map.id)) {
    return json({ saved: false, errors: r.errors, warnings: r.warnings }, 422);
  }
  const id = r.map.id;
  if (!(await mayWrite(env, who, id))) throw notYours(id);
  const [open, live] = (await env.DB.batch([
    env.DB.prepare(`SELECT COUNT(*) AS n FROM map_versions WHERE author = ? AND status IN ${OPEN}`).bind(author),
    env.DB.prepare('SELECT version, title, status FROM maps WHERE id = ?').bind(id),
  ])).map((x) => x.results[0]);
  if (open.n >= MAX_OPEN_DRAFTS) throw httpError(429, `You have ${open.n} maps not yet approved: throw some away first (DELETE /drafts/:map/:version).`);

  const now = Date.now();
  const row = await env.DB.prepare(
    `INSERT INTO map_versions (map_id, version, status, content, places, author, note, created_at, updated_at, base_version, problems)
     VALUES (?1, (SELECT COALESCE(MAX(version), 0) + 1 FROM map_versions WHERE map_id = ?1), 'draft', ?2, ?3, ?4, ?5, ?6, ?6, ?7, ?8)
     RETURNING version`)
    .bind(id, JSON.stringify(r.map), JSON.stringify(r.places), author, input.note, now, live ? live.version : null, problems(r)).first();
  await claimMap(env, author, id);
  return json({
    saved: true, map: id, version: row.version, status: 'draft', errors: r.errors, warnings: r.warnings,
    replaces: live ? { title: live.title, version: live.version, status: live.status } : null,
    next: r.errors.length ? `Fix the errors, then PUT /drafts/${id}/${row.version}.` : `Send it in: POST /drafts/${id}/${row.version}/submit.`,
  }, 201);
}

const notYours = (id) => httpError(403,
  `The map "${id}" belongs to its maker and their co-authors: ask its maker to add you as a co-author, or write your map under a new id.`);

// A draft its writer, or another author of the map, may change.
async function ownDraft(env, who, author, mapId, version) {
  const row = await env.DB.prepare('SELECT * FROM map_versions WHERE map_id = ? AND version = ?').bind(mapId, version).first();
  if (!row) throw httpError(404, `There is no version ${version} of "${mapId}".`);
  if (row.author !== author && !(who.person && (await isAuthor(env, who.person, mapId)))) throw httpError(403, 'Someone else wrote this one.');
  return row;
}

// A new draft that starts as the live map, to change it (My maps, "Change the words"). If they
// already have a draft of it open, that one.
async function startFromLive(env, who, author, mapId) {
  if (!(await mayWrite(env, who, mapId))) throw notYours(mapId);
  const open = await env.DB.prepare(`SELECT version, status FROM map_versions WHERE map_id = ? AND author = ? AND status IN ${OPEN} ORDER BY version DESC LIMIT 1`)
    .bind(mapId, author).first();
  if (open) return json({ map: mapId, version: open.version, status: open.status, existing: true });
  const live = await env.DB.prepare("SELECT version, content, places FROM map_versions WHERE map_id = ? AND status = 'live'").bind(mapId).first();
  if (!live) throw httpError(404, `"${mapId}" isn't on the site.`);
  const now = Date.now();
  const row = await env.DB.prepare(
    `INSERT INTO map_versions (map_id, version, status, content, places, author, note, created_at, updated_at, base_version, problems)
     VALUES (?1, (SELECT COALESCE(MAX(version), 0) + 1 FROM map_versions WHERE map_id = ?1), 'draft', ?2, ?3, ?4, NULL, ?5, ?5, ?6, '{"errors":[],"warnings":[]}')
     RETURNING version`).bind(mapId, live.content, live.places, author, now, live.version).first();
  return json({ map: mapId, version: row.version, status: 'draft', existing: false }, 201);
}

// Changing only words: the map's title and description, a step's title, caption and notes, a
// picture's title and caption. The page sends what changed; the rest of the map stays as it is.
//   { edits: [ { step: 'seven-beans', field: 'caption', value: '…' }, { media: 'kaldi', field: 'title', value: '…' },
//              { field: 'title', value: '…' } ], note }
const TEXT_FIELDS = { map: ['title', 'description'], step: ['title', 'caption', 'notes'], media: ['title', 'caption'] };
async function editText(request, env, who, author, mapId, version) {
  const row = await ownDraft(env, who, author, mapId, version);
  if (!['draft', 'submitted', 'rejected'].includes(row.status)) throw httpError(409, `Version ${version} of "${mapId}" is ${row.status}: start a new draft to change it.`);
  const body = await request.json().catch(() => null);
  const edits = body && Array.isArray(body.edits) ? body.edits : null;
  if (!edits || !edits.length || edits.length > 300) throw httpError(400, 'Send { edits: [ { step, field, value } … ] }.');
  const map = JSON.parse(row.content);
  for (const e of edits) {
    const where = e.step != null ? 'step' : e.media != null ? 'media' : 'map';
    if (!TEXT_FIELDS[where].includes(e.field)) throw httpError(400, `Only these words can be changed here: ${JSON.stringify(TEXT_FIELDS)}.`);
    const value = typeof e.value === 'string' ? e.value.replace(/\r\n?/g, '\n').slice(0, 4000) : '';
    let target = map;
    if (where === 'step') {
      target = (map.steps || []).find((s, i) => s.id === e.step || i === e.step);
      if (!target) throw httpError(400, `This map has no step "${e.step}".`);
    } else if (where === 'media') {
      target = map.media && map.media[e.media];
      if (!target || typeof target !== 'object') throw httpError(400, `This map has no picture "${e.media}".`);
    }
    if (value.trim()) target[e.field] = value.trim();
    else if (where === 'map' && e.field === 'title') throw httpError(400, 'A map needs a title.');
    else delete target[e.field];
  }
  const r = await check(env, { map, places: JSON.parse(row.places || '{}') });
  await env.DB.prepare(
    `UPDATE map_versions SET content = ?, problems = ?, note = COALESCE(?, note), status = 'draft', updated_at = ? WHERE map_id = ? AND version = ?`)
    .bind(JSON.stringify(r.map), problems(r), note(body.note), Date.now(), mapId, version).run();
  return json({ saved: true, map: mapId, version, status: 'draft', errors: r.errors, warnings: r.warnings, was: row.status === 'draft' ? undefined : row.status });
}

async function getDraft(env, who, author, mapId, version) {
  const row = await env.DB.prepare(
    'SELECT v.*, m.version AS live_version FROM map_versions v LEFT JOIN maps m ON m.id = v.map_id WHERE v.map_id = ? AND v.version = ?')
    .bind(mapId, version).first();
  const mine = row && (who.shared || row.author === author || who.admin || (who.person && (await isAuthor(env, who.person, mapId))));
  if (!mine) throw httpError(404, `There is no version ${version} of "${mapId}" of yours.`);
  const { content, pending } = await signPictures(env, JSON.parse(row.content));
  if (who.shared) {   // a shared preview shows the map, not the notes between its makers and the owner
    return json({ map: mapId, version, status: row.status, shared: true, content, places: JSON.parse(row.places || '{}') });
  }
  return json({
    ...summary(row), author: who.admin ? row.author : undefined, live_version: row.live_version, mine: row.author === author,
    can_edit: ['draft', 'submitted', 'rejected'].includes(row.status),
    content, places: JSON.parse(row.places || '{}'), new_pictures: pending,
  });
}

async function updateDraft(request, env, who, author, mapId, version) {
  const row = await ownDraft(env, who, author, mapId, version);
  if (!['draft', 'submitted', 'rejected'].includes(row.status)) {
    throw httpError(409, `Version ${version} of "${mapId}" is ${row.status}: start a new draft (POST /drafts) to change it.`);
  }
  const input = await readInput(request);
  if (!input.map || input.map.id !== mapId) {
    throw httpError(400, `This draft is of "${mapId}": keep that id. For a map with another id, start a new draft (POST /drafts).`);
  }
  const r = await check(env, input);
  await env.DB.prepare(
    `UPDATE map_versions SET content = ?, places = ?, note = COALESCE(?, note), problems = ?, status = 'draft', updated_at = ?
     WHERE map_id = ? AND version = ?`)
    .bind(JSON.stringify(r.map), JSON.stringify(r.places), input.note, problems(r), Date.now(), mapId, version).run();
  return json({
    saved: true, map: mapId, version, status: 'draft', errors: r.errors, warnings: r.warnings,
    was: row.status === 'draft' ? undefined : `It was ${row.status}; it is a draft again until you send it in.`,
    next: r.errors.length ? `Fix the errors, then PUT /drafts/${mapId}/${version} again.` : `Send it in: POST /drafts/${mapId}/${version}/submit.`,
  });
}

async function submitDraft(env, who, author, mapId, version) {
  const row = await ownDraft(env, who, author, mapId, version);
  if (row.status === 'submitted') return json({ map: mapId, version, status: 'submitted', errors: [], warnings: [] });
  if (row.status !== 'draft') throw httpError(409, `Version ${version} of "${mapId}" is ${row.status}${row.status === 'rejected' ? ': change it first (PUT), then send it in' : ''}.`);
  // Checked again: a map it borrows pictures from may have changed since it was saved.
  const r = await check(env, { map: JSON.parse(row.content), places: JSON.parse(row.places || '{}') });
  const ok = r.errors.length === 0;
  await env.DB.prepare(`UPDATE map_versions SET problems = ?, status = ?, updated_at = ? WHERE map_id = ? AND version = ?`)
    .bind(problems(r), ok ? 'submitted' : 'draft', Date.now(), mapId, version).run();
  if (!ok) return json({ map: mapId, version, status: 'draft', errors: r.errors, warnings: r.warnings, error: 'Fix the errors first.' }, 422);
  const site = (env.SITE_URL || 'https://walkthemap.app/').replace(/\/?$/, '/');
  await emailOwner(env, `Map sent in: ${r.map.title || mapId}`,
    `${who.name || author} sent in version ${version} of "${r.map.title || mapId}"${row.base_version ? ` (a change to the map on the site)` : ' (a new map)'}.\n`
    + (row.note ? `\nTheir note: ${row.note}\n` : '')
    + `\nPreview: ${site}${mapId}?draft=${mapId}/${version}\nApprove or send it back: ${site}admin#maps\n`);
  return json({ map: mapId, version, status: 'submitted', errors: [], warnings: r.warnings });
}

async function deleteDraft(env, who, author, mapId, version) {
  const row = await ownDraft(env, who, author, mapId, version);
  if (!['draft', 'submitted', 'rejected'].includes(row.status)) throw httpError(409, `Version ${version} of "${mapId}" is ${row.status}, and stays.`);
  await env.DB.prepare('DELETE FROM map_versions WHERE map_id = ? AND version = ?').bind(mapId, version).run();
  await releaseMap(env, mapId);
  return json({ deleted: true, map: mapId, version });
}

// ---------------------------------------------------------------------------
// Review

async function reviewList(env) {
  const { results } = await env.DB.prepare(
    `SELECT v.*, json_extract(v.content, '$.title') AS title FROM map_versions v
     WHERE v.status = 'submitted' ORDER BY v.updated_at`).all();
  const ids = [...new Set(results.map((r) => r.map_id))];
  const live = ids.length ? (await env.DB.prepare(
    `SELECT v.map_id, v.version, v.content, v.places, v.author, v.created_at FROM map_versions v
     WHERE v.status = 'live' AND v.map_id IN (SELECT value FROM json_each(?))`).bind(JSON.stringify(ids)).all()).results : [];
  const liveOf = new Map(live.map((l) => [l.map_id, l]));
  const { results: recent } = await env.DB.prepare(
    `SELECT map_id, version, status, json_extract(content, '$.title') AS title, author, note, review_note, reviewed_by, reviewed_at
     FROM map_versions WHERE reviewed_at IS NOT NULL AND author != 'files' ORDER BY reviewed_at DESC LIMIT 20`).all();
  const signed = await Promise.all(results.map((r) => signPictures(env, JSON.parse(r.content))));
  return json({
    submissions: results.map((r, i) => {
      const l = liveOf.get(r.map_id);
      return {
        ...summary(r), author: r.author, content: signed[i].content, new_pictures: signed[i].pending, places: JSON.parse(r.places || '{}'),
        live: l ? { version: l.version, author: l.author, created: l.created_at, content: JSON.parse(l.content), places: JSON.parse(l.places || '{}') } : null,
      };
    }),
    recent: recent.map((r) => ({
      map: r.map_id, version: r.version, status: r.status, title: r.title, author: r.author, note: r.note,
      review_note: r.review_note, reviewed_by: r.reviewed_by, reviewed: r.reviewed_at,
    })),
  });
}

async function decide(request, env, reviewer, mapId, version) {
  const body = await request.json().catch(() => ({}));
  const action = body && body.action;
  const reviewNote = note(body && body.note);
  if (action !== 'approve' && action !== 'reject') throw httpError(400, "Send { action: 'approve' | 'reject', note }.");
  const row = await env.DB.prepare('SELECT * FROM map_versions WHERE map_id = ? AND version = ?').bind(mapId, version).first();
  if (!row) throw httpError(404, `There is no version ${version} of "${mapId}".`);
  if (row.status !== 'submitted') throw httpError(409, `Version ${version} of "${mapId}" is ${row.status}, not waiting for review.`);
  const now = Date.now();

  const title = JSON.parse(row.content).title || mapId;
  const authors = await authorsOf(env, mapId);
  const tell = [row.author, ...authors.map((a) => a.email)];

  if (action === 'reject') {
    await env.DB.prepare(
      `UPDATE map_versions SET status = 'rejected', review_note = ?, reviewed_by = ?, reviewed_at = ? WHERE map_id = ? AND version = ?`)
      .bind(reviewNote, reviewer, now, mapId, version).run();
    await notify(env, tell, { kind: 'rejected', map: mapId, version, text: `“${title}” came back with a note: ${reviewNote || 'have a look and send it again.'}` });
    return json({ map: mapId, version, status: 'rejected' });
  }

  // Only its makers' versions go live (a draft started before the map had makers may not be).
  const byPerson = typeof row.author === 'string' && row.author.includes('@');
  const ownerWrote = !byPerson || adminEmails(env).includes(row.author);
  if (authors.length && !ownerWrote && !authors.some((a) => a.email === row.author)) {
    throw httpError(409, `"${mapId}" belongs to ${authors.map((a) => a.email).join(', ')}; this version is by ${row.author}, who isn't one of its authors. Add them as a co-author first, or turn it down.`);
  }

  // Approve: checked once more, then the map's rows are replaced in one batch (all or nothing).
  const r = await check(env, { map: JSON.parse(row.content), places: JSON.parse(row.places || '{}') });
  if (r.errors.length) {
    await env.DB.prepare('UPDATE map_versions SET problems = ? WHERE map_id = ? AND version = ?').bind(problems(r), mapId, version).run();
    return json({ error: 'It has errors now, so it can\'t go live.', errors: r.errors, warnings: r.warnings }, 409);
  }
  // The maker's credit, from their profile, when the map has none; and the licence maps by others are shared under.
  const liveBefore = await env.DB.prepare('SELECT 1 AS x FROM maps WHERE id = ?').bind(mapId).first();
  const firstMaker = byPerson && !authors.length && !liveBefore ? row.author : null;
  if (byPerson && !ownerWrote) {
    const maker = (authors.find((a) => a.role === 'maker') || {}).email || firstMaker || row.author;
    if (!r.map.contributor || typeof r.map.contributor !== 'object') r.map.contributor = await contributorFor(env, maker);
    else if (!r.map.contributor.licence) r.map.contributor = { ...r.map.contributor, licence: LICENCE_OF_MAPS };
  }
  const content = JSON.stringify(r.map);
  const places = JSON.stringify(r.places);
  const rows = splitMap(r.map, yearRange);
  const placeRows = splitPlaces(mapId, r.places);
  const pos = await env.DB.prepare(
    'SELECT (SELECT position FROM maps WHERE id = ?) AS mine, (SELECT COALESCE(MAX(position), -1) + 1 FROM maps) AS next').bind(mapId).first();
  const mapRow = {
    ...rows.map, position: pos.mine ?? pos.next, status: 'live', version,
    content_hash: await sha256(content + '\n' + places), updated_at: now, updated_by: row.author,
  };
  await env.DB.batch([
    env.DB.prepare("UPDATE map_versions SET status = 'retired' WHERE map_id = ? AND status = 'live'").bind(mapId),
    env.DB.prepare(
      `UPDATE map_versions SET status = 'live', content = ?, places = ?, problems = ?, review_note = ?, reviewed_by = ?, reviewed_at = ?
       WHERE map_id = ? AND version = ?`).bind(content, places, problems(r), reviewNote, reviewer, now, mapId, version),
    ...insertRows(env, 'maps', [mapRow], 'id'),
    env.DB.prepare('DELETE FROM map_steps WHERE map_id = ?').bind(mapId), ...insertRows(env, 'map_steps', rows.steps),
    env.DB.prepare('DELETE FROM map_media WHERE map_id = ?').bind(mapId), ...insertRows(env, 'map_media', rows.media),
    env.DB.prepare('DELETE FROM map_places WHERE map_id = ?').bind(mapId), ...insertRows(env, 'map_places', placeRows),
    // Pictures added by web address that this map uses are open to everyone from now on.
    env.DB.prepare("UPDATE pictures SET status = 'live', live_at = ? WHERE status != 'live' AND id IN (SELECT value FROM json_each(?))")
      .bind(now, JSON.stringify(pictureIds(r.map))),
    ...(firstMaker ? [env.DB.prepare("INSERT OR IGNORE INTO map_authors (map_id, email, role, added_at, added_by) VALUES (?, ?, 'maker', ?, ?)")
      .bind(mapId, firstMaker, now, reviewer)] : []),
  ]);
  await notify(env, tell, {
    kind: 'approved', map: mapId, version,
    text: `“${title}” is on the site${row.base_version ? ' with your changes' : ''}.${reviewNote ? ` ${reviewNote}` : ''}`,
  });
  return json({ map: mapId, version, status: 'live', warnings: r.warnings, replaced: row.base_version });
}

// Rows → INSERT statements of as many rows as D1 takes at once. upsertKey: replace the row with that key.
function insertRows(env, table, rows, upsertKey) {
  if (!rows.length) return [];
  const cols = Object.keys(rows[0]);
  const per = Math.max(1, Math.floor(MAX_PARAMS / cols.length));
  const out = [];
  for (let i = 0; i < rows.length; i += per) {
    const chunk = rows.slice(i, i + per);
    let sql = `INSERT INTO ${table} (${cols.join(', ')}) VALUES ${chunk.map(() => `(${cols.map(() => '?').join(', ')})`).join(', ')}`;
    if (upsertKey) sql += ` ON CONFLICT(${upsertKey}) DO UPDATE SET ${cols.filter((c) => c !== upsertKey).map((c) => `${c} = excluded.${c}`).join(', ')}`;
    out.push(env.DB.prepare(sql).bind(...chunk.flatMap((row) => cols.map((c) => row[c] ?? null))));
  }
  return out;
}

// ---------------------------------------------------------------------------

const adminEmails = (env) => (env.ADMIN_EMAILS || '').toLowerCase().split(',').map((s) => s.trim()).filter(Boolean);

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}

function httpError(status, message) {
  return Object.assign(new Error(message), { status });
}

async function sha256(text) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
