// Finds a place's [longitude, latitude], ready to paste into a map's  Atlas.addPlaces({ ... }).
//
//   npm run find-place -- Bhedaghat        places the maps already know (js/places.js and every map's
//                                          Atlas.addPlaces), then, if none match, towns and cities of
//                                          the world from GeoNames
//   npm run find-place -- Shillong --world search GeoNames too, even when a map already knows the place
//   npm run find-place -- Salem --country IN   only GeoNames places in that country (ISO code)
//
// Case and accents are ignored, and a name matches from its start or inside it ("ellora" finds
// "Ellora caves"). A place a map already has is best reused as it is: write its name in  at: '…'.
//
// GeoNames: cities15000 (every town of 15,000 people or more, about 33,000 places), CC BY 4.0,
// https://www.geonames.org. It is downloaded once (about 3 MB) into tools/cache/, which git ignores.
// Coordinates from it may be published with attribution: a comment next to the place is enough,
//   'Shillong': [91.88, 25.57], // GeoNames (CC BY 4.0)
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { ROOT, scenarioScripts, loadAtlas } from './lib/scenarios.mjs';

const args = process.argv.slice(2);
const flag = (name) => { const i = args.indexOf(name); if (i < 0) return false; args.splice(i, 1); return true; };
const option = (name) => { const i = args.indexOf(name); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
const world = flag('--world');
const country = (option('--country') || '').toUpperCase() || null;
const query = args.join(' ').trim();
if (!query) {
  console.log('Usage: npm run find-place -- <name> [--world] [--country IN]');
  process.exit(1);
}

const fold = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’']/g, "'").trim();
const q = fold(query);
// 0: the same name, 1: a name that starts with it, 2: a word in the name starts with it, 3: inside it
function rank(name) {
  const n = fold(name);
  if (n === q) return 0;
  if (n.startsWith(q)) return 1;
  if (n.split(/[^a-z0-9']+/).some((w) => w.startsWith(q)) || n.includes(` ${q}`)) return 2;
  if (n.includes(q)) return 3;
  return null;
}
const round = (x) => Math.round(x * 100) / 100;
const snippet = (name, [lon, lat]) => `'${name.replace(/'/g, "\\'")}': [${round(lon).toFixed(2)}, ${round(lat).toFixed(2)}],`;

// ---------------------------------------------------------------------------
// Places the maps already know, and which file each comes from.

function localPlaces() {
  const from = new Map(); // name → { at, files }
  const add = (places, file) => {
    for (const [name, at] of Object.entries(places)) {
      const p = from.get(name);
      if (p) { if (!p.files.includes(file)) p.files.push(file); } else from.set(name, { at, files: [file] });
    }
  };
  const base = loadAtlas([]).places;
  add(base, 'js/places.js');
  for (const f of scenarioScripts()) {
    let places;
    try { places = loadAtlas([f]).places; } catch { continue; }
    // a map's own places: new names, or names it moves somewhere else
    add(Object.fromEntries(Object.entries(places).filter(([n, at]) => JSON.stringify(base[n]) !== JSON.stringify(at))), f);
  }
  return from;
}

const local = [];
for (const [name, p] of localPlaces()) {
  const r = rank(name);
  if (r != null) local.push({ name, ...p, r });
}
local.sort((a, b) => a.r - b.r || a.name.localeCompare(b.name));
if (local.length) {
  console.log(`Places the maps already know (write  at: '${local[0].name}'  to use one as it is):`);
  for (const p of local.slice(0, 20)) console.log(`  ${snippet(p.name, p.at).padEnd(40)} // ${p.files.join(', ')}`);
  if (local.length > 20) console.log(`  …and ${local.length - 20} more: type more of the name.`);
}
if (local.length && !world && !country) {
  console.log('\n(npm run find-place -- "' + query + '" --world  also searches the towns and cities of the world.)');
  process.exit(0);
}

// ---------------------------------------------------------------------------
// GeoNames

const CACHE = path.join(ROOT, 'tools/cache');
const CITIES = path.join(CACHE, 'cities15000.txt');
const ADMIN1 = path.join(CACHE, 'admin1CodesASCII.txt');
const HEADERS = { 'User-Agent': 'map-player-find-place/1.0 (offline school map tool)' };

async function download(url) {
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`${url}: ${res.status} ${res.statusText}`);
  return Buffer.from(await res.arrayBuffer());
}

// The one file inside a .zip (GeoNames zips hold a single text file).
function unzipOne(buf, want) {
  const eocd = buf.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (eocd < 0) throw new Error('not a zip file');
  let at = buf.readUInt32LE(eocd + 16); // central directory
  const count = buf.readUInt16LE(eocd + 10);
  for (let n = 0; n < count; n++) {
    const method = buf.readUInt16LE(at + 10);
    const size = buf.readUInt32LE(at + 20);
    const nameLen = buf.readUInt16LE(at + 28);
    const extraLen = buf.readUInt16LE(at + 30);
    const commentLen = buf.readUInt16LE(at + 32);
    const local = buf.readUInt32LE(at + 42);
    const name = buf.toString('utf8', at + 46, at + 46 + nameLen);
    if (name === want) {
      const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
      const data = buf.subarray(start, start + size);
      return method === 0 ? data : zlib.inflateRawSync(data);
    }
    at += 46 + nameLen + extraLen + commentLen;
  }
  throw new Error(`${want} not found in the zip`);
}

async function ensureGeoNames() {
  if (fs.existsSync(CITIES) && fs.existsSync(ADMIN1)) return;
  fs.mkdirSync(CACHE, { recursive: true });
  console.log('\nDownloading GeoNames cities15000 (about 3 MB, once) into tools/cache/ …');
  if (!fs.existsSync(CITIES)) {
    const zip = await download('https://download.geonames.org/export/dump/cities15000.zip');
    fs.writeFileSync(CITIES, unzipOne(zip, 'cities15000.txt'));
  }
  if (!fs.existsSync(ADMIN1)) {
    fs.writeFileSync(ADMIN1, await download('https://download.geonames.org/export/dump/admin1CodesASCII.txt'));
  }
}

try {
  await ensureGeoNames();
} catch (e) {
  console.log(`\nCould not download GeoNames (${e.message}). ${local.length ? '' : 'No place found.'}`);
  process.exit(local.length ? 0 : 1);
}

const admin1 = new Map();
for (const row of fs.readFileSync(ADMIN1, 'utf8').split('\n')) {
  const [code, name] = row.split('\t');
  if (code) admin1.set(code, name);
}

const hits = [];
for (const row of fs.readFileSync(CITIES, 'utf8').split('\n')) {
  if (!row) continue;
  const c = row.split('\t');
  const [, name, ascii, alternates, lat, lon] = c;
  const cc = c[8];
  if (country && cc !== country) continue;
  let best = Math.min(...[name, ascii].map(rank).map((r) => (r == null ? 9 : r)));
  let alias = null;
  if (best > 1) {
    for (const a of (alternates || '').split(',')) {
      const r = rank(a);
      // An alternate name counts only when it is the name itself or starts with it ('Bombay').
      if (r != null && r <= 1 && r + 1 < best) { best = r + 1; alias = a; }
    }
  }
  if (best === 9) continue;
  hits.push({ name, alias, cc, region: admin1.get(`${cc}.${c[10]}`) || c[10], pop: +c[14] || 0, at: [+lon, +lat], r: best });
}
hits.sort((a, b) => a.r - b.r || b.pop - a.pop);

if (!hits.length) {
  console.log(`\nNo town of 15,000 people or more in GeoNames matches "${query}"${country ? ` in ${country}` : ''}.` +
    ' For a village, a fort or a mountain, look it up on a map (OpenStreetMap, Wikipedia) and copy [longitude, latitude].');
  process.exit(local.length ? 0 : 1);
}
console.log(`\nFrom GeoNames (towns of 15,000+ people; CC BY 4.0, add  // GeoNames (CC BY 4.0)  if you publish them):`);
for (const h of hits.slice(0, 12)) {
  const where = `${h.cc}, ${h.region}, pop. ${h.pop.toLocaleString('en')}${h.alias ? `, also called ${h.alias}` : ''}`;
  console.log(`  ${snippet(h.name, h.at).padEnd(40)} // ${where}`);
}
if (hits.length > 12) console.log(`  …and ${hits.length - 12} more: type more of the name, or add --country IN.`);
