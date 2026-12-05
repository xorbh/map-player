// Puts the maps into D1 on the map server, and checks that what the server serves is the same as
// the files (README, "Maps on the server"). The site gets its maps from the server; the files in
// scenarios/ are where maps are written, and this copies them there.
//
//   npm run maps-d1 -- push --local           every map in scenarios/order.txt, the places they add
//                                             and the Meanwhile links, into the local test database,
//                                             to try them on this computer (npm run dev-site)
//   npm run maps-d1 -- push --remote          … onto the live site; only maps that changed get a new version
//   npm run maps-d1 -- push --remote coffee   only these maps (ids or files); the order of the list
//                                             and the links are brought up to date as well
//   npm run maps-d1 -- push --remote --dry-run   write the SQL and say what would change, but don't run it
//   npm run maps-d1 -- verify                 compare the live server's /atlas with the files
//   npm run maps-d1 -- verify --local         … or the site on this computer (npm run dev-site)
//   npm run maps-d1 -- sync                   copy the live maps into the local test database, so it
//                                             starts from what the site has
//
// push runs server/schema.sql first (it only makes tables that are missing), so the first push
// makes the map tables too. It uses wrangler from server/ (cd server && npm install, once).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { ROOT, loadAtlas } from './lib/scenarios.mjs';
import { splitMap, splitPlaces, splitLink } from '../server/src/maps.js';

const SERVER_DIR = path.join(ROOT, 'server');
const DB = 'map-voices';
const MAX_STATEMENT = 95_000;  // D1 takes statements up to 100,000 bytes

const args = process.argv.slice(2);
const cmd = args[0];
const flag = (f) => args.includes(f);
const option = (f) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : null; };
const positional = args.slice(1).filter((a, i, all) => !a.startsWith('--') && all[i - 1] !== '--url');

const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const plain = (v) => JSON.parse(JSON.stringify(v));

// The maps as the files make them, with the places each adds: [{ map, file, places, content, hash }]
function fromFiles() {
  const A = loadAtlas();
  const byFile = A._placesByFile;
  const seen = new Set();
  const maps = A.scenarios.map((s) => {
    const { _file: file, ...map } = s;
    // A file's places belong to the first map in it (each file has one map).
    const places = seen.has(file) ? {} : byFile[file] || {};
    seen.add(file);
    const content = JSON.stringify(map);
    return { map, file, places, content, hash: sha(content + '\n' + JSON.stringify(places)) };
  });
  for (const f of Object.keys(byFile)) {
    if (!seen.has(f)) throw new Error(`${f} adds places but no map: move them into a map's file`);
  }
  return { A, maps, links: plain(A.links) };
}

// ---------------------------------------------------------------------------
// push

// A value as SQL; raw('…') is put in as it is (a sub-query).
const raw = (sql) => ({ raw: sql });
const q = (v) => (v === null || v === undefined ? 'NULL'
  : typeof v === 'object' && 'raw' in v ? v.raw
  : typeof v === 'number' ? String(v)
  : `'${String(v).replace(/'/g, "''")}'`);
const insert = (table, row) => `INSERT INTO ${table} (${Object.keys(row).join(', ')}) VALUES (${Object.values(row).map(q).join(', ')});`;

function where() {
  if (flag('--remote')) return '--remote';
  if (flag('--local')) return '--local';
  throw new Error('Say where: --remote (the live server) or --local (the test database of npm run dev)');
}

function wrangler(wargs, opts = {}) {
  const bin = path.join(SERVER_DIR, 'node_modules', '.bin', 'wrangler');
  if (!fs.existsSync(bin)) throw new Error('wrangler is missing: run  cd server && npm install  once');
  return execFileSync(bin, wargs, { cwd: SERVER_DIR, encoding: 'utf8', maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', opts.quiet ? 'pipe' : 'inherit'] });
}

function query(at, sql) {
  const out = wrangler(['d1', 'execute', DB, at, '--json', '--command', sql], { quiet: true });
  const parsed = JSON.parse(out.slice(out.indexOf('[')));
  return parsed[0].results;
}

function gitNote(file) {
  try {
    const head = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).trim();
    const dirty = execFileSync('git', ['status', '--porcelain', '--', file], { cwd: ROOT, encoding: 'utf8' }).trim();
    return `${file} at ${head}${dirty ? ' (with changes not yet committed)' : ''}`;
  } catch {
    return file;
  }
}

function push() {
  const at = where();
  const { A, maps, links } = fromFiles();
  const yearRange = A.yearRange.bind(A);
  const wanted = positional.length
    ? new Set(positional.map((p) => (p.endsWith('.js') ? maps.find((m) => m.file === p.replace(/^\.\//, ''))?.map.id || p : p)))
    : null;
  if (wanted) {
    for (const id of wanted) if (!maps.some((m) => m.map.id === id)) throw new Error(`No map "${id}" in the files listed in scenarios/order.txt`);
  }

  // Check every map splits cleanly before touching the database.
  const rows = new Map(maps.map((m) => [m.map.id, { ...splitMap(m.map, yearRange), places: splitPlaces(m.map.id, m.places) }]));
  const linkRows = links.map(splitLink);
  const linksHash = sha(JSON.stringify(links));

  if (!flag('--dry-run')) wrangler(['d1', 'execute', DB, at, '--file', path.join(SERVER_DIR, 'schema.sql')], { quiet: true });
  let inDb = [], dbLinksHash = null;
  try {
    inDb = query(at, 'SELECT id, content_hash, position, status FROM maps');
    dbLinksHash = (query(at, "SELECT value FROM site_meta WHERE key = 'links_hash'")[0] || {}).value || null;
  } catch (err) {
    if (!flag('--dry-run')) throw err;  // a dry run against a database without the tables yet: everything is new
  }
  const dbById = new Map(inDb.map((r) => [r.id, r]));

  const now = Date.now();
  const sql = ['-- Written by tools/maps-d1.mjs'];
  const changed = [];
  maps.forEach((m, position) => {
    const id = m.map.id;
    const old = dbById.get(id);
    if (old && old.position !== position) sql.push(`UPDATE maps SET position = ${position} WHERE id = ${q(id)};`);
    if (wanted && !wanted.has(id)) return;
    if (old && old.content_hash === m.hash && old.status === 'live' && !flag('--force')) return;
    changed.push({ id, isNew: !old });

    const r = rows.get(id);
    const version = `(SELECT COALESCE(MAX(version), 0) FROM map_versions WHERE map_id = ${q(id)})`;
    sql.push(`-- ${id}`);
    sql.push(`UPDATE map_versions SET status = 'retired' WHERE map_id = ${q(id)} AND status = 'live';`);
    const v = insert('map_versions', {
      map_id: id, version: raw(`${version} + 1`), status: 'live', content: m.content, places: JSON.stringify(m.places),
      author: 'files', note: gitNote(m.file), created_at: now, reviewed_at: now,
    });
    if (Buffer.byteLength(v) > MAX_STATEMENT) throw new Error(`"${id}" is too big for one D1 statement (${Buffer.byteLength(v)} bytes): split the map`);
    sql.push(v);
    const mapRow = { ...r.map, position, status: 'live', version: raw(version), content_hash: m.hash, updated_at: now, updated_by: 'files' };
    const cols = Object.keys(mapRow);
    sql.push(insert('maps', mapRow).replace(/;$/, '') +
      ` ON CONFLICT(id) DO UPDATE SET ${cols.filter((c) => c !== 'id').map((c) => `${c} = excluded.${c}`).join(', ')};`);
    sql.push(`DELETE FROM map_steps WHERE map_id = ${q(id)};`, ...r.steps.map((s) => insert('map_steps', s)));
    sql.push(`DELETE FROM map_media WHERE map_id = ${q(id)};`, ...r.media.map((s) => insert('map_media', s)));
    sql.push(`DELETE FROM map_places WHERE map_id = ${q(id)};`, ...r.places.map((s) => insert('map_places', s)));
  });

  const linksChanged = dbLinksHash !== linksHash || flag('--force');
  if (linksChanged) {
    sql.push('-- Meanwhile links', 'DELETE FROM map_links;', ...linkRows.map((l) => insert('map_links', l)));
    sql.push(`INSERT INTO site_meta (key, value) VALUES ('links_hash', ${q(linksHash)}) ON CONFLICT(key) DO UPDATE SET value = excluded.value;`);
  }
  for (const s of sql) {
    if (Buffer.byteLength(s) > MAX_STATEMENT) throw new Error(`A statement is too big for D1 (${Buffer.byteLength(s)} bytes): ${s.slice(0, 80)}…`);
  }

  const onlyInDb = inDb.filter((r) => r.status === 'live' && !maps.some((m) => m.map.id === r.id)).map((r) => r.id);
  const where_ = at === '--remote' ? 'the live server' : 'the local test database';
  if (!changed.length && !linksChanged && sql.length === 1) {
    console.log(`Nothing to do: ${where_} already has every map as the files have it.`);
  } else {
    const file = path.join(os.tmpdir(), `maps-d1-${now}.sql`);
    fs.writeFileSync(file, sql.join('\n') + '\n');
    const say = changed.map((c) => `${c.id}${c.isNew ? ' (new)' : ''}`).join(', ');
    if (flag('--dry-run')) {
      console.log(`Would put into ${where_}: ${say || 'no maps'}${linksChanged ? '; the Meanwhile links' : ''}.\nThe SQL is in ${file}`);
    } else {
      wrangler(['d1', 'execute', DB, at, '--file', file, '--yes'], { quiet: true });
      fs.unlinkSync(file);
      console.log(`Put into ${where_}: ${say || 'no maps'}${linksChanged ? `; ${links.length} Meanwhile links` : ''}.`);
    }
  }
  if (onlyInDb.length) console.log(`On the server but not in the files (left as they are): ${onlyInDb.join(', ')}`);
}

// ---------------------------------------------------------------------------
// sync: the live maps → the local test database

const MAP_TABLES = ['maps', 'map_steps', 'map_media', 'map_places', 'map_links', 'map_versions', 'site_meta'];

function sync() {
  wrangler(['d1', 'execute', DB, '--local', '--file', path.join(SERVER_DIR, 'schema.sql')], { quiet: true });
  const sql = ['-- Written by tools/maps-d1.mjs sync'];
  const counts = {};
  for (const t of MAP_TABLES) {
    const rows = query('--remote', `SELECT * FROM ${t}`);
    counts[t] = rows.length;
    sql.push(`DELETE FROM ${t};`, ...rows.map((r) => insert(t, r)));
  }
  for (const s of sql) {
    if (Buffer.byteLength(s) > MAX_STATEMENT) throw new Error(`A row is too big for one D1 statement: ${s.slice(0, 80)}…`);
  }
  const file = path.join(os.tmpdir(), `maps-d1-sync-${Date.now()}.sql`);
  fs.writeFileSync(file, sql.join('\n') + '\n');
  wrangler(['d1', 'execute', DB, '--local', '--file', file, '--yes'], { quiet: true });
  fs.unlinkSync(file);
  console.log(`The local test database now has the live maps: ${counts.maps} maps, ${counts.map_steps} steps, ${counts.map_versions} versions.`);
}

// ---------------------------------------------------------------------------
// verify

// The first place two plain values differ, as a path ('coffee.steps[3].markers[0].at'), or null.
function firstDifference(a, b, at = '') {
  if (Object.is(a, b)) return null;
  if (typeof a !== typeof b || a === null || b === null || typeof a !== 'object') return `${at || '(top)'}: ${JSON.stringify(a)?.slice(0, 80)} ≠ ${JSON.stringify(b)?.slice(0, 80)}`;
  if (Array.isArray(a) !== Array.isArray(b)) return `${at}: a list on one side only`;
  if (Array.isArray(a)) {
    if (a.length !== b.length) return `${at}: ${a.length} items in the files, ${b.length} on the server`;
    for (let i = 0; i < a.length; i++) { const d = firstDifference(a[i], b[i], `${at}[${i}]`); if (d) return d; }
    return null;
  }
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const k of keys) {
    if (!(k in a)) return `${at}.${k}: only on the server`;
    if (!(k in b)) return `${at}.${k}: only in the files`;
    const d = firstDifference(a[k], b[k], `${at}.${k}`);
    if (d) return d;
  }
  return null;
}

async function verify() {
  let url = option('--url') || (flag('--local') ? 'http://127.0.0.1:8790/api' : null);
  if (!url) {
    const cfg = fs.readFileSync(path.join(ROOT, 'js/voices-config.js'), 'utf8');
    url = (cfg.match(/Atlas\.voiceServer\s*=\s*'([^']*)'/) || [])[1];
  }
  if (!url) throw new Error('No server address: give --url, or set Atlas.voiceServer in js/voices-config.js');
  url = url.replace(/\/+$/, '');
  const res = await fetch(`${url}/atlas`);
  if (!res.ok) throw new Error(`${url}/atlas answered ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const server = await res.json();
  const { maps, links } = fromFiles();

  const problems = [];
  const fileIds = maps.map((m) => m.map.id), serverIds = server.scenarios.map((s) => s.id);
  if (fileIds.join() !== serverIds.join()) {
    const missing = fileIds.filter((id) => !serverIds.includes(id)), extra = serverIds.filter((id) => !fileIds.includes(id));
    problems.push(missing.length || extra.length
      ? `Maps${missing.length ? ` missing on the server: ${missing.join(', ')}` : ''}${extra.length ? ` only on the server: ${extra.join(', ')}` : ''}`
      : 'The maps are in a different order on the server');
  }
  for (const m of maps) {
    const s = server.scenarios.find((x) => x.id === m.map.id);
    if (!s) continue;
    const d = firstDifference(plain(m.map), s, m.map.id);
    if (d) problems.push(d);
  }
  const filePlaces = Object.assign({}, ...maps.map((m) => m.places));
  const dp = firstDifference(filePlaces, server.places, 'places');
  if (dp) problems.push(dp);
  const dl = firstDifference(links, server.links, 'links');
  if (dl) problems.push(dl);

  const n = server.scenarios.length;
  if (problems.length) {
    console.log(`${url} differs from the files:\n  ${problems.join('\n  ')}\nRun  npm run maps-d1 -- push --remote  (or --local) to bring it up to date.`);
    process.exit(1);
  }
  console.log(`${url} serves the same ${n} maps, ${Object.keys(server.places).length} places and ${server.links.length} Meanwhile links as the files (version ${server.version}).`);
}

try {
  if (cmd === 'push') push();
  else if (cmd === 'verify') await verify();
  else if (cmd === 'sync') sync();
  else {
    console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').filter((l) => l.startsWith('//')).map((l) => l.slice(3)).join('\n'));
    process.exit(cmd ? 1 : 0);
  }
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
