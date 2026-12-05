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
// Routes for the owner:
//   GET    /admin/maps/review            what was sent in, with the live map each would replace
//   POST   /admin/maps/:map/:version     { action: 'approve' | 'reject', note }

import { checkDraft, ID_PATTERN, MAX_MAP_BYTES, pictureIds } from './map-check.js';
import { signPictures, PIC_FILE } from './pictures.js';
import { splitMap, splitPlaces } from './maps.js';
import { yearRange } from './years.js';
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
  if (!who.person && !who.admin) {
    throw httpError(who.anon ? 401 : 403, who.anon ? 'Sign in to write maps.' : 'Writing maps needs signing in, not a link.');
  }
  const author = who.person || 'admin';
  if (path === '/drafts' && method === 'GET') return myDrafts(env, author);
  if (path === '/drafts' && method === 'POST') return createDraft(request, env, author);
  if (path === '/drafts/check' && method === 'POST') {   // check without saving
    const r = await check(env, await readInput(request));
    return json({ errors: r.errors, warnings: r.warnings });
  }
  const p = path.match(/^\/drafts\/([a-z0-9-]+)\/(\d+)(\/submit)?$/);
  if (!p) throw httpError(404, 'Not found');
  const [, mapId, v, submit] = p;
  const version = Number(v);
  if (submit && method === 'POST') return submitDraft(env, author, mapId, version);
  if (!submit && method === 'GET') return getDraft(env, who, author, mapId, version);
  if (!submit && method === 'PUT') return updateDraft(request, env, author, mapId, version);
  if (!submit && method === 'DELETE') return deleteDraft(env, author, mapId, version);
  throw httpError(405, 'Not allowed');
}

// Called only for the owner (index.js checks who.admin).
export async function adminMapRoutes(path, method, request, env, who) {
  if (path === '/admin/maps/review' && method === 'GET') return reviewList(env);
  const p = path.match(/^\/admin\/maps\/([a-z0-9-]+)\/(\d+)$/);
  if (p && method === 'POST') return decide(request, env, who.person || 'admin', p[1], Number(p[2]));
  return null;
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

async function createDraft(request, env, author) {
  const input = await readInput(request);
  const r = await check(env, input);
  if (!r.map || typeof r.map.id !== 'string' || !ID_PATTERN.test(r.map.id)) {
    return json({ saved: false, errors: r.errors, warnings: r.warnings }, 422);
  }
  const id = r.map.id;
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
  return json({
    saved: true, map: id, version: row.version, status: 'draft', errors: r.errors, warnings: r.warnings,
    replaces: live ? { title: live.title, version: live.version, status: live.status } : null,
    next: r.errors.length ? `Fix the errors, then PUT /drafts/${id}/${row.version}.` : `Send it in: POST /drafts/${id}/${row.version}/submit.`,
  }, 201);
}

async function ownDraft(env, author, mapId, version) {
  const row = await env.DB.prepare('SELECT * FROM map_versions WHERE map_id = ? AND version = ?').bind(mapId, version).first();
  if (!row) throw httpError(404, `There is no version ${version} of "${mapId}".`);
  if (row.author !== author) throw httpError(403, 'Someone else wrote this one.');
  return row;
}

async function getDraft(env, who, author, mapId, version) {
  const row = await env.DB.prepare(
    'SELECT v.*, m.version AS live_version FROM map_versions v LEFT JOIN maps m ON m.id = v.map_id WHERE v.map_id = ? AND v.version = ?')
    .bind(mapId, version).first();
  if (!row || (row.author !== author && !who.admin)) throw httpError(404, `There is no version ${version} of "${mapId}" of yours.`);
  const { content, pending } = await signPictures(env, JSON.parse(row.content));
  return json({
    ...summary(row), author: who.admin ? row.author : undefined, live_version: row.live_version,
    content, places: JSON.parse(row.places || '{}'), new_pictures: pending,
  });
}

async function updateDraft(request, env, author, mapId, version) {
  const row = await ownDraft(env, author, mapId, version);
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

async function submitDraft(env, author, mapId, version) {
  const row = await ownDraft(env, author, mapId, version);
  if (row.status === 'submitted') return json({ map: mapId, version, status: 'submitted', errors: [], warnings: [] });
  if (row.status !== 'draft') throw httpError(409, `Version ${version} of "${mapId}" is ${row.status}${row.status === 'rejected' ? ': change it first (PUT), then send it in' : ''}.`);
  // Checked again: a map it borrows pictures from may have changed since it was saved.
  const r = await check(env, { map: JSON.parse(row.content), places: JSON.parse(row.places || '{}') });
  const ok = r.errors.length === 0;
  await env.DB.prepare(`UPDATE map_versions SET problems = ?, status = ?, updated_at = ? WHERE map_id = ? AND version = ?`)
    .bind(problems(r), ok ? 'submitted' : 'draft', Date.now(), mapId, version).run();
  if (!ok) return json({ map: mapId, version, status: 'draft', errors: r.errors, warnings: r.warnings, error: 'Fix the errors first.' }, 422);
  return json({ map: mapId, version, status: 'submitted', errors: [], warnings: r.warnings });
}

async function deleteDraft(env, author, mapId, version) {
  const row = await ownDraft(env, author, mapId, version);
  if (!['draft', 'submitted', 'rejected'].includes(row.status)) throw httpError(409, `Version ${version} of "${mapId}" is ${row.status}, and stays.`);
  await env.DB.prepare('DELETE FROM map_versions WHERE map_id = ? AND version = ?').bind(mapId, version).run();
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

  if (action === 'reject') {
    await env.DB.prepare(
      `UPDATE map_versions SET status = 'rejected', review_note = ?, reviewed_by = ?, reviewed_at = ? WHERE map_id = ? AND version = ?`)
      .bind(reviewNote, reviewer, now, mapId, version).run();
    return json({ map: mapId, version, status: 'rejected' });
  }

  // Approve: checked once more, then the map's rows are replaced in one batch (all or nothing).
  const r = await check(env, { map: JSON.parse(row.content), places: JSON.parse(row.places || '{}') });
  if (r.errors.length) {
    await env.DB.prepare('UPDATE map_versions SET problems = ? WHERE map_id = ? AND version = ?').bind(problems(r), mapId, version).run();
    return json({ error: 'It has errors now, so it can\'t go live.', errors: r.errors, warnings: r.warnings }, 409);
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
  ]);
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
