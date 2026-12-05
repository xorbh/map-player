// Checks the maps before they are committed. Errors stop the check (and the commit); warnings are
// printed but let it pass.
//
// Errors:
//   - every file in scenarios/ is listed in scenarios/order.txt (and links.js comes after the maps)
//   - every map and every step has an id: lower-case words joined by dashes, unique within its map
//   - every Meanwhile link in scenarios/links.js names a map and step that exist
//   - pictures: every name in a step's or marker's  media  is in the map's  media  list (or is
//     'other-map/key', a picture of another map); every picture and clip file exists; every
//     picture has a credit and a source link (not needed for the map maker's own drawings and
//     photos, or pictures used with permission)
//   - icons: a marker icon that is a file exists; an icon from the library ('rock.fire') is in
//     data/icons.js (skipped while that file does not exist); an arrow's  route  is in data/routes.js
// Warnings:
//   - a credit without a licence (CC BY…, CC0, Public domain…)
//   - dated steps that go backwards in time (step 7 is later than step 8)
//   - a step with  clear: true  that keeps relief, history borders, deserts, night or true-size
//     ghosts from the step before without saying so
//   - a file in media/private/ that is missing (private files are never published, so another
//     copy of the repo won't have them)
//
//   npm run check              checks the files in the folder
//   npm run check -- --staged  checks what is staged for the next commit (the pre-commit hook does
//                              this; warnings are then shown only for the maps being committed)
//
// Steps without ids?  npm run add-ids  writes them, made from the step titles.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, reader, readIfExists, scenarioScripts, scenarioFiles, loadAtlas, ID_PATTERN } from './lib/scenarios.mjs';
import { stepYears, yearRange as toolsOrderRange } from './lib/years.mjs';
import { yearRange as serverYearRange, orderRange as serverOrderRange } from '../server/src/years.js';
import { RESERVED_IDS } from '../server/src/map-check.js';
import { cardPath, SITE_CARD } from '../site/card.js';
import { MAX_BYTES as CARD_BYTES } from './build-cards.mjs';
import { NAMES_FILE, namesJson } from './build-names.mjs';
import { GUIDE_FILE, guideJson } from './build-mcp-guide.mjs';

const staged = process.argv.includes('--staged');
const read = reader(staged);
const errors = [];
const warnings = [];
const fail = (msg) => errors.push(msg);
const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });

// Before a commit, a file "exists" when it is in the commit (tracked or staged), so a picture that
// was never added to git is caught. Otherwise, when it is in the folder.
let indexed = null;
function fileExists(f) {
  if (!staged) return fs.existsSync(path.join(ROOT, f));
  indexed ||= new Set(git('ls-files', '-z').split('\0'));
  return indexed.has(f);
}
const isPrivate = (f) => /^media\/private\//.test(f);

const scripts = scenarioScripts(read);
for (const f of scenarioFiles(staged)) {
  if (!scripts.includes(f)) fail(`${f} is not listed in scenarios/order.txt: add the line  ${f.replace('scenarios/', '')}`);
}
for (const f of scripts) {
  if (readIfExists(read, f) == null) fail(`scenarios/order.txt lists ${f}, which is not there.`);
}
const linksAt = scripts.indexOf('scenarios/links.js');
if (linksAt >= 0 && linksAt !== scripts.length - 1) fail('links.js must come after every map in scenarios/order.txt.');

let atlas;
const maps = new Map(); // id → map
try {
  atlas = loadAtlas(scripts, read);
} catch (e) {
  fail(`A map file could not be read: ${e.message}`);
}

// With --staged, warnings are shown only for the map files in the commit.
const committing = staged ? new Set(git('diff', '--cached', '--name-only').split('\n')) : null;
const warnFor = (sc, msg) => { if (!committing || committing.has(sc._file)) warnings.push(msg); };

const short = (t, n = 40) => { t = String(t || '').replace(/<[^>]+>/g, ''); return t.length > n ? `${t.slice(0, n - 1).trimEnd()}…` : t; };
const stepName = (st, i) => `step ${i + 1}${st.title ? ` '${short(st.title)}'` : st.id ? ` (${st.id})` : ''}`;

if (atlas) {
  for (const sc of atlas.scenarios) {
    if (!ID_PATTERN.test(sc.id)) fail(`${sc._file}: map id "${sc.id}" should be lower-case words joined by dashes.`);
    if (RESERVED_IDS.has(sc.id)) fail(`${sc._file}: map id "${sc.id}" is the name of a part of the site (walkthemap.app/${sc.id}): choose another.`);
    if (maps.has(sc.id)) fail(`${sc._file}: map id "${sc.id}" is already used by ${maps.get(sc.id)._file}.`);
    maps.set(sc.id, sc);
    const seen = new Set();
    const missing = [];
    sc.steps.forEach((st, i) => {
      const where = `${sc._file}, step ${i + 1}${st.title ? ` "${st.title}"` : ''}`;
      if (!st.id) return missing.push(i + 1);
      if (!ID_PATTERN.test(st.id)) fail(`${where}: id "${st.id}" should be lower-case words joined by dashes.`);
      if (seen.has(st.id)) fail(`${where}: id "${st.id}" is used twice in this map.`);
      seen.add(st.id);
    });
    if (missing.length) fail(`${sc._file}: step${missing.length > 1 ? 's' : ''} ${missing.join(', ')} ${missing.length > 1 ? 'have' : 'has'} no id. Run  npm run add-ids -- ${sc._file}`);
  }
  for (const [n, l] of (atlas.links || []).entries()) {
    for (const end of ['a', 'b']) {
      const [mapId, stepId] = String(l[end] || '').split('/');
      const sc = maps.get(mapId);
      if (!sc) fail(`scenarios/links.js, link ${n + 1}: no map "${mapId}" (${end}: '${l[end]}').`);
      else if (!sc.steps.some((st) => st.id === stepId)) fail(`scenarios/links.js, link ${n + 1}: map "${mapId}" has no step "${stepId}".`);
    }
  }

}

// ---------------------------------------------------------------------------
// Pictures

// The map maker's own pictures, and pictures used with permission, need no source link or licence.
const OWN_WORK = /\b(drawn|made|photographed|taken|painted) (for|by) (this|the) map|\bown (work|photo|drawing|picture)|\bwith (kind )?permission|\bby permission|\bcourtesy\b/i;
const LICENCE = /\bCC[ -]?(BY|0)\b|\bCC[ -]?PD\b|\bpublic domain\b|\bFAL\b|\bfree art licen[cs]e\b|\bGFDL\b|\bopen government licen[cs]e\b|\bGODL\b/i;

function checkFile(sc, where, f, what = 'file') {
  if (fileExists(f)) return;
  // Added by web address on the map server (server/src/pictures.js): in R2, not in the repo. A map
  // pulled from the server (npm run maps-d1 -- pull) can have these.
  if (/^pics\/[0-9a-f]{24}\.(jpg|png|webp|gif)$/.test(f)) return;
  if (isPrivate(f)) {
    // Kept out of git on purpose: it plays on this computer and the player hides it on the live site.
    // Someone else's copy won't have it, so a missing private file is only a warning.
    if (!fs.existsSync(path.join(ROOT, f))) warnFor(sc, `${sc.id}, ${where}: ${what} not found: ${f} (in media/private, which is not published).`);
    return;
  }
  fail(`${sc.id}, ${where}: ${what} not found${staged && fs.existsSync(path.join(ROOT, f)) ? ' in the commit (git add it)' : ''}: ${f}`);
}

function checkCard(sc, where, card) {
  for (const k of ['image', 'video']) if (card[k]) checkFile(sc, where, card[k], k === 'image' ? 'picture' : 'clip');
  if (!card.image && !card.video) return; // a card with only words
  const credit = String(card.credit || '').trim();
  const contributor = sc.contributor && sc.contributor.name;
  const own = OWN_WORK.test(credit) || /contributor/i.test(card.image || '') ||
    (contributor && new RegExp(`\\b${contributor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(credit));
  if (!credit) return fail(`${sc.id}, ${where}: no credit. Say who made it and its licence, e.g. 'Photo: Name, 2020 · CC BY-SA 4.0'.`);
  if (own) return;
  if (!card.link) fail(`${sc.id}, ${where}: no link to where the picture came from (credit: '${short(credit, 60)}').`);
  if (!LICENCE.test(credit)) warnFor(sc, `${sc.id}, ${where}: the credit '${short(credit, 60)}' names no licence (CC BY…, CC0, Public domain).`);
}

function checkMedia(sc, maps) {
  for (const [key, card] of Object.entries(sc.media || {})) checkCard(sc, `media '${key}'`, card);
  if (sc.cover) checkFile(sc, 'cover', sc.cover, 'cover picture');
  if (sc.contributor && sc.contributor.photo) checkFile(sc, 'contributor', sc.contributor.photo, 'photo');

  const checkRefs = (where, spec) => {
    for (const ref of [].concat(spec || [])) {
      if (ref && typeof ref === 'object') { checkCard(sc, `${where}, a picture written in the step`, ref); continue; }
      if (typeof ref !== 'string') continue;
      const slash = ref.indexOf('/');
      if (slash < 0) {
        if (!(sc.media && ref in sc.media)) fail(`${sc.id}, ${where}: no picture '${ref}' in this map's media list.`);
        continue;
      }
      const [mapId, key] = [ref.slice(0, slash), ref.slice(slash + 1)];
      const other = maps.get(mapId);
      if (!other) fail(`${sc.id}, ${where}: picture '${ref}' names a map "${mapId}" that does not exist.`);
      else if (!(other.media && key in other.media)) fail(`${sc.id}, ${where}: map "${mapId}" has no picture '${key}' (npm run find-media -- ${key}).`);
    }
  };
  const blocks = [['map settings', sc], ...sc.steps.map((st, i) => [stepName(st, i), st])];
  for (const [where, st] of blocks) {
    checkRefs(where, st.media);
    if (st.find && st.find.media) checkRefs(`${where}, find`, st.find.media);
    for (const m of [].concat(st.markers || [])) if (m && m.media) checkRefs(`${where}, marker ${m.label ? `'${m.label}'` : JSON.stringify(m.at)}`, m.media);
  }
}

// ---------------------------------------------------------------------------
// Icons and routes

const IMAGE_ICON = /\.(png|svg|jpe?g|webp)$/i; // what the player draws as a picture
const LIBRARY_ICON = /^[a-z]+\.[a-z0-9-]+$/;
let skippedIcons = 0;
let skippedRoutes = 0;

function checkIcons(sc) {
  const haveIcons = atlas._support.includes('data/icons.js');
  const haveRoutes = atlas._support.includes('data/routes.js');
  const blocks = [['map settings', sc], ...sc.steps.map((st, i) => [stepName(st, i), st])];
  for (const [where, st] of blocks) {
    for (const m of [].concat(st.markers || [])) {
      const icon = m && m.icon;
      if (typeof icon !== 'string' || !icon) continue;
      const at = `${where}, marker ${m.label ? `'${m.label}'` : JSON.stringify(m.at)}`;
      if (IMAGE_ICON.test(icon) || icon.includes('/')) {
        if (!IMAGE_ICON.test(icon)) warnFor(sc, `${sc.id}, ${at}: icon '${icon}' is not a .png, .svg, .jpg or .webp, so the player shows it as text.`);
        checkFile(sc, at, icon, 'icon');
      } else if (LIBRARY_ICON.test(icon)) {
        if (!haveIcons) { skippedIcons++; continue; }
        const entry = atlas.icons[icon];
        if (!entry) fail(`${sc.id}, ${at}: no icon '${icon}' in data/icons.js.`);
        else if (entry.file) checkFile(sc, `${at}, icon '${icon}'`, entry.file, 'icon picture');
      }
    }
    for (const a of [].concat(st.arrows || [])) {
      if (!a || !a.route) continue;
      if (!haveRoutes) { skippedRoutes++; continue; }
      if (!(a.route in atlas.routes)) fail(`${sc.id}, ${where}: no route '${a.route}' in data/routes.js.`);
    }
  }
}

// ---------------------------------------------------------------------------
// Time order: dated steps go from older to newer. A step whose years overlap the step before is in
// order. A step that sets an undated year (year: null, 'Today', 'Ganga') starts a new part of the
// story, so the next dated step is not compared with the ones before it. Leave a step out with
// when: false (it then also stays out of the Meanwhile matching).

function checkTimeOrder(sc) {
  let prev = null;
  sc.steps.forEach((st, i) => {
    const y = stepYears(st);
    if (!y) return; // inherits the year shown before
    if (!y.range) { if (st.when !== false) prev = null; return; }
    if (prev && y.range[1] < prev.range[0]) {
      warnFor(sc, `${sc.id}: ${stepName(prev.st, prev.i)} (${prev.text}) comes before ${stepName(st, i)} (${y.text}) — dated steps should go from oldest to newest.`);
    }
    prev = { st, i, text: y.text, range: y.range };
  });
}

// ---------------------------------------------------------------------------
// A new scene (clear: true) that quietly keeps a layer from the step before. Layers the map sets
// for all its steps (relief: true next to  steps) are meant to stay and are not reported.

const LAYERS = {
  relief: { off: 'relief: false', show: (v) => `relief: ${JSON.stringify(v)}` },
  history: { off: 'history: null', show: (v) => `history (the ${v.year} borders)` },
  deserts: { off: 'deserts: null', show: () => 'deserts' },
  night: { off: 'night: null', show: () => 'night' },
  ghosts: { off: 'ghosts: []', show: () => 'ghosts' },
};
const isOn = (v) => (Array.isArray(v) ? v.length > 0 : !!v);

function checkInheritedLayers(sc) {
  const from = {}; // layer → index of the step that set it, or 'map'
  for (const k of Object.keys(LAYERS)) if (k in sc) from[k] = 'map';
  const value = (k) => (from[k] === 'map' ? sc[k] : sc.steps[from[k]][k]);
  sc.steps.forEach((st, i) => {
    if (i > 0 && st.clear) {
      for (const [k, L] of Object.entries(LAYERS)) {
        if (k in st || from[k] == null || from[k] === 'map') continue;
        const v = value(k);
        if (!isOn(v)) continue;
        const src = from[k] === i - 1 ? 'the step before' : `step ${from[k] + 1}`;
        warnFor(sc, `${sc.id}: ${stepName(st, i)} starts afresh (clear: true) but inherits ${L.show(v)} from ${src}; say ${L.off}, or set ${k} again, to be sure.`);
      }
    }
    for (const k of Object.keys(LAYERS)) if (k in st) from[k] = i;
  });
}

// Card pictures (cards/<map-id>.jpg): the picture on the card a chat shows for a link to the map
// (site/card.js; README, "Sharing a map"). Made by  npm run build-cards.
function checkSharePicture(sc) {
  if (!sc.id) return;
  const f = cardPath(sc.id);
  if (!fileExists(f)) return warnFor(sc, `${sc.id}: no card picture (${f}), so a link to it in a chat shows ${sc.cover && !isPrivate(sc.cover) ? 'its cover' : "the site's own card"}. Run  npm run build-cards -- ${sc.id}`);
  checkCardSize(f, `npm run build-cards -- ${sc.id}`);
}
function checkCardSize(f, fix) {
  const bytes = fs.existsSync(path.join(ROOT, f)) ? fs.statSync(path.join(ROOT, f)).size : 0;
  if (bytes > CARD_BYTES) fail(`${f} is ${Math.round(bytes / 1024)} KB: chats leave out pictures over about 300 KB. Run  ${fix}`);
}

// Every name at the top of the site must be kept from map ids (server/src/map-check.js, RESERVED_IDS),
// since a map's address is walkthemap.app/<map-id>. What .assetsignore keeps off the site doesn't count.
function checkSiteNames() {
  const ignored = (readIfExists(read, '.assetsignore') || '').split('\n').map((l) => l.trim().replace(/\/$/, '')).filter((l) => l && !l.startsWith('#'));
  const skip = (name) => name.startsWith('.') || ignored.some((p) => (p.startsWith('*.') ? name.endsWith(p.slice(1)) : p === name));
  for (const name of fs.readdirSync(ROOT)) {
    const base = name.replace(/\.[^.]+$/, '');
    if (!skip(name) && ID_PATTERN.test(base) && !RESERVED_IDS.has(base)) {
      fail(`The site publishes ${name}, so a map called "${base}" would hide it: add '${base}' to RESERVED_IDS in server/src/map-check.js.`);
    }
  }
  if (!fileExists(SITE_CARD)) fail(`There is no ${SITE_CARD} (the site's own card). Run  npm run build-cards -- --site`);
  else checkCardSize(SITE_CARD, 'npm run build-cards -- --site');
}

// ---------------------------------------------------------------------------
// The map server reads years with its own copy of the code (server/src/years.js): yearRange files a
// step under the years the player matches it by (js/atlas.js), and orderRange checks the order of
// a draft's steps as this check does (tools/lib/years.mjs). Each must read every year the same way.

function checkServerYears(A) {
  const values = new Set(['66 million years ago', 'c. 10,000 years ago', '3,500–2,500 million years ago', '12,000 BCE',
    '1500s–1600s', 'c. 450 BCE', '1st century', '2nd century BCE', 'Today', '1 June', 'Ganga', 1700, '1990s']);
  const seen = [[1600, 1700]];
  for (const sc of A.scenarios) {
    for (const st of [sc, ...sc.steps]) for (const k of ['year', 'when']) if (st[k] != null && st[k] !== false) values.add(st[k]);
  }
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  for (const v of [...values, ...seen]) {
    if (!same(serverYearRange(v), A.yearRange(v))) {
      fail(`server/src/years.js yearRange reads ${JSON.stringify(v)} as ${JSON.stringify(serverYearRange(v))}, js/atlas.js as ${JSON.stringify(A.yearRange(v))}: make them the same.`);
    }
    if (!same(serverOrderRange(v), toolsOrderRange(v))) {
      fail(`server/src/years.js orderRange reads ${JSON.stringify(v)} as ${JSON.stringify(serverOrderRange(v))}, tools/lib/years.mjs as ${JSON.stringify(toolsOrderRange(v))}: make them the same.`);
    }
  }
}

// ---------------------------------------------------------------------------

if (atlas) {
  for (const sc of atlas.scenarios) {
    checkMedia(sc, maps);
    checkIcons(sc);
    checkTimeOrder(sc);
    checkInheritedLayers(sc);
    checkSharePicture(sc);
  }
  checkServerYears(atlas);
  checkSiteNames();
}

// The names the map server checks drafts against are built from data/ and js/places.js.
if ((readIfExists(read, path.relative(ROOT, NAMES_FILE)) ?? '') !== await namesJson()) {
  fail('server/src/names-data.json is out of date with data/ or js/places.js: run  npm run build-names');
}
// The MCP server's guide is made from README.md.
if ((readIfExists(read, path.relative(ROOT, GUIDE_FILE)) ?? '') !== guideJson()) {
  fail('mcp/src/guide-sections.json is out of date with README.md: run  node tools/build-mcp-guide.mjs');
}

const notes = [];
if (skippedIcons) notes.push(`${skippedIcons} library icon${skippedIcons > 1 ? 's' : ''} not checked: data/icons.js does not exist yet.`);
if (skippedRoutes) notes.push(`${skippedRoutes} arrow route${skippedRoutes > 1 ? 's' : ''} not checked: data/routes.js does not exist yet.`);
if (warnings.length) console.warn(`Warnings${staged ? ' (maps being committed)' : ''}:\n` + warnings.map((w) => `  - ${w}`).join('\n'));
if (notes.length) console.warn(notes.map((n) => `Note: ${n}`).join('\n'));
if (errors.length) {
  console.error(`Map check failed${staged ? ' (staged files)' : ''}:\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
const steps = atlas.scenarios.reduce((n, s) => n + s.steps.length, 0);
console.log(`Map check passed${staged ? ' (staged files)' : ''}: ${atlas.scenarios.length} maps, ${steps} steps, ${(atlas.links || []).length} links` +
  `${warnings.length ? `, ${warnings.length} warning${warnings.length > 1 ? 's' : ''}` : ''}.`);
