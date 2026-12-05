// Maps kept in D1 (schema.sql, "Maps"; README, "Maps on the server").
//
// The first half splits a map into rows and puts rows back together into a map. It runs in the
// Worker and in Node (tools/maps-d1.mjs imports it), so both sides split maps the same way.
// The second half is the public routes that serve the live maps to the player:
//   GET /atlas       every live map, the places they add and the Meanwhile links, in one answer
//   GET /maps        the list of maps (no steps)
//   GET /maps/:id    one live map, with the places it adds
//   GET /cards/:id.jpg  the card picture made for a map when it was approved (from its cover, in
//                    admin.html; PUT /admin/maps/:id/card), shown when a link to it is shared in a chat

// A column holds a field when the value is of the column's kind: 'text' a string, 'value' a string
// or a number, 'json' anything but null. Otherwise the field stays in the row's JSON with the rest,
// so a map always comes back exactly as it went in.
export const MAP_FIELDS = [
  ['title', 'title', 'text'],
  ['group', 'group_name', 'text'],
  ['description', 'description', 'text'],
  ['color', 'color', 'text'],
  ['projection', 'projection', 'text'],
  ['cover', 'cover', 'text'],
  ['contributor', 'contributor', 'json'],
];
export const STEP_FIELDS = [
  ['title', 'title', 'text'],
  ['caption', 'caption', 'text'],
  ['notes', 'notes', 'text'],
  ['year', 'year', 'value'],
];
export const MEDIA_FIELDS = [
  ['image', 'image', 'text'],
  ['title', 'title', 'text'],
  ['caption', 'caption', 'text'],
  ['credit', 'credit', 'text'],
  ['link', 'link', 'text'],
];

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

function fits(v, kind) {
  if (kind === 'text') return typeof v === 'string';
  if (kind === 'value') return typeof v === 'string' || (typeof v === 'number' && Number.isFinite(v));
  return v !== null && v !== undefined;
}

// { row: { column: value or null }, rest: { the fields left over } }
function split(obj, fields, skip = []) {
  const rest = {};
  for (const [k, v] of Object.entries(obj)) if (!skip.includes(k) && v !== undefined) rest[k] = v;
  const row = {};
  for (const [field, col, kind] of fields) {
    row[col] = null;
    if (!(field in rest) || !fits(rest[field], kind)) continue;
    row[col] = kind === 'json' ? JSON.stringify(rest[field]) : rest[field];
    delete rest[field];
  }
  return { row, rest };
}

function join(row, fields, rest) {
  const out = {};
  for (const [field, col, kind] of fields) {
    if (row[col] != null) out[field] = kind === 'json' ? JSON.parse(row[col]) : row[col];
  }
  return Object.assign(out, rest);
}

// A map as Atlas.addScenario takes it → rows for maps, map_steps and map_media.
// yearRange is Atlas.yearRange (js/atlas.js): the years a step is about, as the player matches them.
export function splitMap(map, yearRange) {
  if (!isObject(map) || typeof map.id !== 'string' || !Array.isArray(map.steps)) {
    throw new Error('A map needs an id and a list of steps');
  }
  const hasMedia = isObject(map.media) && Object.keys(map.media).length > 0;
  const { row, rest } = split(map, MAP_FIELDS, ['id', 'steps', ...(hasMedia ? ['media'] : [])]);

  // The year each step shows, carried over from the step before, as the player does (indexYears).
  let text = map.year ?? null;
  const steps = map.steps.map((st, position) => {
    if (!isObject(st) || typeof st.id !== 'string') throw new Error(`Step ${position + 1} of "${map.id}" needs an id`);
    if ('year' in st) text = st.year;
    const range = st.meanwhile === false || !yearRange ? null : yearRange('when' in st ? st.when : text);
    const s = split(st, STEP_FIELDS, ['id']);
    return {
      map_id: map.id, position, id: st.id, ...s.row,
      year_text: text == null ? null : String(text),
      year_from: range ? range[0] : null,
      year_to: range ? range[1] : null,
      body: JSON.stringify(s.rest),
    };
  });

  const media = hasMedia ? Object.entries(map.media).map(([key, m], position) => {
    if (!isObject(m)) throw new Error(`Picture "${key}" of "${map.id}" is not a { … } entry`);
    const s = split(m, MEDIA_FIELDS);
    return { map_id: map.id, key, position, ...s.row, extra: JSON.stringify(s.rest) };
  }) : [];

  return { map: { id: map.id, ...row, settings: JSON.stringify(rest) }, steps, media };
}

// Rows → the map, as Atlas.addScenario takes it.
export function assembleMap(mapRow, stepRows, mediaRows = []) {
  const out = { id: mapRow.id, ...join(mapRow, MAP_FIELDS, JSON.parse(mapRow.settings || '{}')) };
  if (mediaRows.length) {
    out.media = {};
    for (const m of [...mediaRows].sort((a, b) => a.position - b.position)) {
      out.media[m.key] = join(m, MEDIA_FIELDS, JSON.parse(m.extra || '{}'));
    }
  }
  out.steps = [...stepRows].sort((a, b) => a.position - b.position)
    .map((s) => ({ id: s.id, ...join(s, STEP_FIELDS, JSON.parse(s.body || '{}')) }));
  return out;
}

// The places a map adds, { name: [lon, lat] } → map_places rows.
export function splitPlaces(mapId, places) {
  return Object.entries(places || {}).map(([name, p], position) => {
    if (!Array.isArray(p) || p.length !== 2 || !p.every((n) => typeof n === 'number' && Number.isFinite(n))) {
      throw new Error(`Place "${name}" of "${mapId}" is not [longitude, latitude]`);
    }
    return { map_id: mapId, name, position, lon: p[0], lat: p[1] };
  });
}

// A Meanwhile link { a, b, note, noteB } → a map_links row, and back.
export function splitLink(link, position) {
  if (!isObject(link) || typeof link.a !== 'string' || typeof link.b !== 'string') {
    throw new Error(`Meanwhile link ${position + 1} needs  a  and  b  ('map-id/step-id')`);
  }
  const { a, b, note, ...extra } = link;
  return { position, a, b, note: typeof note === 'string' ? note : null, extra: JSON.stringify(note != null && typeof note !== 'string' ? { note, ...extra } : extra) };
}
export function assembleLink(row) {
  return { a: row.a, b: row.b, ...(row.note != null ? { note: row.note } : {}), ...JSON.parse(row.extra || '{}') };
}

// ---------------------------------------------------------------------------
// Public routes. Only live maps are served; anyone may read them, like the approved voice notes.

export async function mapRoutes(path, method, request, env) {
  if (method !== 'GET') return null;
  if (path === '/atlas') return atlas(request, env);
  if (path === '/maps') return listMaps(env);
  const p = path.match(/^\/maps\/([a-z0-9-]+)$/);
  if (p) return oneMap(p[1], env);
  const c = path.match(/^\/cards\/([a-z0-9-]+)\.jpg$/);
  if (c) return cardPicture(c[1], env);
  return null;
}

// Card pictures made on the server, kept in R2 as cards/<map>.jpg. Their address carries when the
// picture was made, so a chat app that keeps pictures by address fetches a new one.
export const cardKey = (id) => `cards/${id}.jpg`;
const cardAddress = (id, uploaded) => `api/cards/${id}.jpg?v=${uploaded.getTime()}`;
async function serverCards(env) {
  const out = new Map();
  let cursor;
  do {
    const page = await env.AUDIO.list({ prefix: 'cards/', cursor });
    for (const o of page.objects) {
      const id = o.key.slice('cards/'.length, -'.jpg'.length);
      out.set(id, cardAddress(id, o.uploaded));
    }
    cursor = page.truncated ? page.cursor : null;
  } while (cursor);
  return out;
}
export async function serverCard(env, id) {
  const head = await env.AUDIO.head(cardKey(id));
  return head ? cardAddress(id, head.uploaded) : null;
}
async function cardPicture(id, env) {
  const obj = await env.AUDIO.get(cardKey(id));
  if (!obj) return jsonOk({ error: `No card picture for "${id}"` }, 404);
  return new Response(obj.body, { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=86400' } });
}

const LIVE = "SELECT id FROM maps WHERE status = 'live'";

// "Map by …" on a map made on the site follows its maker's profile (contributor.fromProfile, set when
// it is approved): creators.js has the profiles. Imported here, not at the top, because Node imports
// this file too (tools/maps-d1.mjs) and needs only the first half.
async function credits(env) {
  const { makerCredits, withMakerCredit } = await import('./creators.js');
  const { credits: byMap, changed } = await makerCredits(env);
  return { credit: (map) => withMakerCredit(map, byMap), changed };
}

async function atlas(request, env) {
  const [maps, steps, media, places, links, meta] = (await env.DB.batch([
    env.DB.prepare("SELECT * FROM maps WHERE status = 'live' ORDER BY position"),
    env.DB.prepare(`SELECT * FROM map_steps WHERE map_id IN (${LIVE}) ORDER BY map_id, position`),
    env.DB.prepare(`SELECT * FROM map_media WHERE map_id IN (${LIVE}) ORDER BY map_id, position`),
    env.DB.prepare(`SELECT p.* FROM map_places p JOIN maps m ON m.id = p.map_id WHERE m.status = 'live' ORDER BY m.position, p.position`),
    env.DB.prepare('SELECT * FROM map_links ORDER BY position'),
    env.DB.prepare("SELECT value FROM site_meta WHERE key = 'links_hash'"),
  ])).map((r) => r.results);
  const { credit, changed } = await credits(env);

  // A tag that changes whenever any map, the links or a maker's name or picture change, so a browser
  // can ask "anything new?"
  const tag = `"${Math.max(changed, maps.reduce((t, m) => Math.max(t, m.updated_at), 0))}-${maps.length}-${String((meta[0] || {}).value || '').slice(0, 12)}"`;
  // Cloudflare marks the tag weak (W/"…") when it compresses the answer; it is still the same tag.
  if ((request.headers.get('If-None-Match') || '').replace(/^W\//, '') === tag) {
    return new Response(null, { status: 304, headers: { ETag: tag, 'Cache-Control': 'public, max-age=60' } });
  }

  const byMap = (rows) => rows.reduce((acc, r) => ((acc[r.map_id] ||= []).push(r), acc), {});
  const stepsOf = byMap(steps), mediaOf = byMap(media);
  const body = {
    version: tag.replace(/"/g, ''),
    scenarios: maps.map((m) => credit(assembleMap(m, stepsOf[m.id] || [], mediaOf[m.id] || []))),
    places: Object.fromEntries(places.map((p) => [p.name, [p.lon, p.lat]])),
    links: links.map(assembleLink),
  };
  return new Response(JSON.stringify(body), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=60', ETag: tag },
  });
}

async function listMaps(env) {
  const { results } = await env.DB.prepare(
    `SELECT m.id, m.title, m.group_name, m.description, m.cover, m.contributor, m.version, m.updated_at,
            (SELECT COUNT(*) FROM map_steps s WHERE s.map_id = m.id) AS steps,
            EXISTS (SELECT 1 FROM map_authors a WHERE a.map_id = m.id) AS made_here
     FROM maps m WHERE m.status = 'live' ORDER BY m.position`).all();
  const { credit } = await credits(env);
  const cards = await serverCards(env);
  return jsonOk({
    maps: results.map((m) => ({
      id: m.id, title: m.title, group: m.group_name, description: m.description, cover: m.cover,
      contributor: credit({ id: m.id, contributor: m.contributor ? JSON.parse(m.contributor) : null }).contributor,
      card: cards.get(m.id) || null, madeHere: !!m.made_here,   // written on the site, not from the files
      steps: m.steps, version: m.version, updated: m.updated_at,
    })),
  });
}

async function oneMap(id, env) {
  const [maps, steps, media, places] = (await env.DB.batch([
    env.DB.prepare("SELECT * FROM maps WHERE id = ? AND status = 'live'").bind(id),
    env.DB.prepare('SELECT * FROM map_steps WHERE map_id = ? ORDER BY position').bind(id),
    env.DB.prepare('SELECT * FROM map_media WHERE map_id = ? ORDER BY position').bind(id),
    env.DB.prepare('SELECT * FROM map_places WHERE map_id = ? ORDER BY position').bind(id),
  ])).map((r) => r.results);
  if (!maps.length) return jsonOk({ error: `No map "${id}"` }, 404);
  const { credit } = await credits(env);
  return jsonOk({
    map: credit(assembleMap(maps[0], steps, media)),
    card: await serverCard(env, id),
    places: Object.fromEntries(places.map((p) => [p.name, [p.lon, p.lat]])),
    version: maps[0].version,
    updated: maps[0].updated_at,
  });
}

function jsonOk(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': status === 200 ? 'public, max-age=60' : 'no-store' },
  });
}
