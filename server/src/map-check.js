// Checks a map sent to the server (a draft) and cleans it, before it is saved or goes live. The same
// rules as tools/check.mjs where they apply, and a few more because the map now comes from outside:
//
// Cleaning (done to every map, quietly):
//   - text may use <b>, <i>, <em>, <strong> and <br>; any other tag is taken out, so a caption can't
//     run code on the site (the player shows captions, titles and credits as HTML)
// Errors (a draft with errors is saved, but can't be sent in or approved):
//   - the map and every step have an id (lower-case words joined by dashes), unique within the map
//   - a link (link, href, url) is an https:// address; a picture (image, cover, photo, a file icon)
//     is a file already on the site, such as media/coffee/kaldi.jpg, or one added by web address
//     (src/pictures.js: pics/<id>.jpg); or use one another map has ('coffee/kaldi')
//   - every picture a step or marker names is in the map's media list, or is 'other-map/key' of a
//     live map; every picture has a credit, and a source link unless it is the map maker's own
//   - places are [longitude, latitude]
//   - every place, country, state, river, desert, route and historical region the map names is one
//     the player knows (tools/lib/names.mjs, as tools/check-names.mjs checks the files)
//   - the map fits in the database (about 90 KB)
// Warnings: a credit without a licence; dated steps that go backwards in time.

import { orderRange } from './years.js';
import { checkNames } from '../../tools/lib/names.mjs';

export const ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
// A map's address is walkthemap.app/<map-id>, so no map may take the name of a file or folder at the top
// of the site, or of an address the site's Worker answers (site/worker.js). tools/check.mjs checks that
// every top-level name the site publishes is listed here.
export const RESERVED_IDS = new Set(['admin', 'api', 'apple-touch-icon', 'cards', 'css', 'data', 'favicon', 'icons',
  'index', 'js', 'make', 'makers', 'media', 'my', 'pics', 'share', 'vendor']);
export const MAX_MAP_BYTES = 90_000;

const ALLOWED_TAGS = new Set(['b', 'i', 'em', 'strong', 'br']);
const URL_KEYS = new Set(['link', 'href', 'url', 'website']);
const FILE_KEYS = new Set(['image', 'video', 'cover', 'photo', 'src', 'file']);
const SITE_FILE = /^(media|icons)\/[A-Za-z0-9._\/-]+$/;
const PIC_FILE = /^pics\/([0-9a-f]{24})\.(jpg|png|webp|gif)$/;              // added by web address (src/pictures.js)
const SIGNED_PIC = /^pics\/s\/[A-Za-z0-9_-]+\/([0-9a-f]{24}\.(?:jpg|png|webp|gif))$/;  // the same, with a pass for the preview
const WEB_LINK = /^https?:\/\/[^\s"<>`]+$/;  // no " < > or spaces, which could break out of href="…"
// The same as tools/check.mjs: the map maker's own pictures need no source link or licence.
const OWN_WORK = /\b(drawn|made|photographed|taken|painted) (for|by) (this|the) map|\bown (work|photo|drawing|picture)|\bwith (kind )?permission|\bby permission|\bcourtesy\b/i;
const LICENCE = /\bCC[ -]?(BY|0)\b|\bCC[ -]?PD\b|\bpublic domain\b|\bFAL\b|\bfree art licen[cs]e\b|\bGFDL\b|\bopen government licen[cs]e\b|\bGODL\b/i;

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const short = (s, n = 60) => (String(s).length > n ? `${String(s).slice(0, n - 1)}…` : String(s));

// Text with only the allowed tags left, written plainly (<B class="x"> → <b>).
// One pass, so the tags it keeps are not escaped again: comments go, allowed tags stay, other tags
// go, and a '<' that could still start a tag becomes &lt;.
export function cleanText(s) {
  return s.replace(/<!--[\s\S]*?(?:-->|$)|<\/?([a-zA-Z][a-zA-Z0-9]*)\b[^>]*>|<(?=[a-zA-Z\/!?])/g, (all, tag) => {
    if (all.startsWith('<!--')) return '';
    if (!tag) return '&lt;';
    const t = tag.toLowerCase();
    if (!ALLOWED_TAGS.has(t)) return '';
    return t === 'br' ? '<br>' : all.startsWith('</') ? `</${t}>` : `<${t}>`;
  });
}

// The ids of the pictures added by web address that a (cleaned) map uses.
export function pictureIds(map) {
  return [...new Set(filesOf(map).map(({ path }) => (path.match(PIC_FILE) || [])[1]).filter(Boolean))];
}

// Every picture file the map names, with where: [{ where, path }]
function filesOf(map) {
  const out = [];
  const walk = (v, key, where) => {
    if (typeof v === 'string') {
      const looksLikeFile = FILE_KEYS.has(key) || (key === 'icon' && v.includes('/'));
      if (looksLikeFile) out.push({ where, path: v });
    } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, key, `${where}[${i}]`));
    else if (isObject(v)) for (const [k, x] of Object.entries(v)) walk(x, k, where ? `${where}.${k}` : k);
  };
  walk(map, '', '');
  return out;
}

// Clean every string, and note links that aren't web addresses.
function clean(v, key, where, errors) {
  if (typeof v === 'string') {
    if (URL_KEYS.has(key)) {
      if (!WEB_LINK.test(v)) errors.push(`${where}: "${short(v)}" is not a web address (https://…).`);
      return v;
    }
    const looksLikeFile = FILE_KEYS.has(key) || (key === 'icon' && v.includes('/'));
    if (looksLikeFile) {           // checked against the site's files separately
      const signed = v.match(SIGNED_PIC);   // a map read back from a draft has passes in its pictures' paths
      return signed ? `pics/${signed[1]}` : v;
    }
    return cleanText(v);
  }
  if (Array.isArray(v)) return v.map((x, i) => clean(x, key, `${where}[${i}]`, errors));
  if (isObject(v)) {
    const out = {};
    for (const [k, x] of Object.entries(v)) out[k] = clean(x, k, where ? `${where}.${k}` : k, errors);
    return out;
  }
  return v;
}

// { map, places } → { map, places, errors, warnings }, the map and places cleaned.
//   mediaOf(mapId)  → a Set of the picture keys of a live map, or null if there is no such map
//   fileOnSite(path) → whether the site has that file (media/…, icons/…)
//   names            → the lists of names (names-data.json, prepared), or none to skip that check
//   livePlaces()     → { name: [lon, lat] } the places live maps add, which any map may use
export async function checkDraft(input, { mediaOf, fileOnSite, names, livePlaces }) {
  const errors = [], warnings = [];
  const raw = input && input.map;
  if (!isObject(raw)) return { map: null, places: {}, errors: ['There is no map: send { map: { id, title, steps: [ … ] } }.'], warnings };

  const map = clean(raw, '', '', errors);
  const id = map.id;
  const name = typeof id === 'string' ? id : 'the map';
  if (typeof id !== 'string' || !ID_PATTERN.test(id)) errors.push(`The map's id ${JSON.stringify(id)} should be a few lower-case words joined by dashes, like 'silk-road'.`);
  else if (RESERVED_IDS.has(id)) errors.push(`The map's id '${id}' is the name of a part of the site (walkthemap.app/${id}): choose another.`);
  if (typeof map.title !== 'string' || !map.title.trim()) errors.push(`${name}: the map needs a title.`);
  if (!Array.isArray(map.steps) || !map.steps.length) errors.push(`${name}: the map needs a list of steps.`);

  // Steps: ids
  const steps = Array.isArray(map.steps) ? map.steps : [];
  const seen = new Set();
  steps.forEach((st, i) => {
    const where = `${name}, step ${i + 1}`;
    if (!isObject(st)) return errors.push(`${where} is not a { … } step.`);
    if (typeof st.id !== 'string' || !ID_PATTERN.test(st.id)) errors.push(`${where}${st.title ? ` ('${short(st.title, 40)}')` : ''}: needs an id, a few lower-case words joined by dashes.`);
    else if (seen.has(st.id)) errors.push(`${where}: the id '${st.id}' is used by another step.`);
    else seen.add(st.id);
  });
  const stepName = (st, i) => `step ${i + 1}${st && st.id ? ` (${st.id})` : ''}`;

  // Pictures: credits
  const contributor = isObject(map.contributor) && typeof map.contributor.name === 'string' ? map.contributor.name : null;
  const checkCard = (where, card) => {
    if (!isObject(card) || (!card.image && !card.video)) return;
    const credit = String(card.credit || '').trim();
    const own = OWN_WORK.test(credit) || /contributor/i.test(card.image || '') ||
      (contributor && new RegExp(`\\b${contributor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(credit));
    if (!credit) return errors.push(`${name}, ${where}: no credit. Say who made it and its licence, e.g. 'Photo: Name, 2020 · CC BY-SA 4.0'.`);
    if (own) return;
    if (!card.link) errors.push(`${name}, ${where}: no link to where the picture came from (credit: '${short(credit)}').`);
    if (!LICENCE.test(credit)) warnings.push(`${name}, ${where}: the credit '${short(credit)}' names no licence (CC BY…, CC0, Public domain).`);
  };
  const media = isObject(map.media) ? map.media : {};
  if (map.media != null && !isObject(map.media)) errors.push(`${name}: media should be a list of pictures by name: { kaldi: { image, credit, link } }.`);
  for (const [key, card] of Object.entries(media)) checkCard(`picture '${key}'`, card);

  // Pictures: names used by steps and markers
  const others = new Map();
  const refs = [];
  const collect = (where, spec) => {
    for (const ref of [].concat(spec || [])) {
      if (isObject(ref)) { checkCard(`${where}, a picture written in the step`, ref); continue; }
      if (typeof ref === 'string') refs.push({ where, ref });
    }
  };
  steps.forEach((st, i) => {
    if (!isObject(st)) return;
    const where = stepName(st, i);
    collect(where, st.media);
    if (isObject(st.find) && st.find.media) collect(`${where}, find`, st.find.media);
    for (const m of [].concat(st.markers || [])) if (isObject(m) && m.media) collect(`${where}, marker ${m.label ? `'${short(m.label, 30)}'` : JSON.stringify(m.at)}`, m.media);
  });
  for (const { where, ref } of refs) {
    const slash = ref.indexOf('/');
    if (slash < 0) {
      if (!(ref in media)) errors.push(`${name}, ${where}: no picture '${ref}' in this map's media list.`);
      continue;
    }
    const [mapId, key] = [ref.slice(0, slash), ref.slice(slash + 1)];
    if (!others.has(mapId)) others.set(mapId, await mediaOf(mapId));
    const keys = others.get(mapId);
    if (!keys) errors.push(`${name}, ${where}: picture '${ref}' names a map "${mapId}" that is not on the site.`);
    else if (!keys.has(key)) errors.push(`${name}, ${where}: map "${mapId}" has no picture '${key}'.`);
  }

  // Files: only ones already on the site
  const asked = new Map();
  for (const { where, path } of filesOf(map)) {
    if (!(SITE_FILE.test(path) || PIC_FILE.test(path)) || path.includes('..')) {
      errors.push(`${name}, ${where}: "${short(path)}" is not a file on the site. Add a picture from the web first (POST /pictures, or add_picture), or use one another map has, as 'map-id/key'.`);
      continue;
    }
    if (path.startsWith('media/private/')) { warnings.push(`${name}, ${where}: ${path} is private: the site never shows it.`); continue; }
    if (!asked.has(path)) asked.set(path, await fileOnSite(path));
    if (!asked.get(path)) errors.push(`${name}, ${where}: the site has no file ${path}. Add a picture from the web first (POST /pictures, or add_picture), or use one another map has, as 'map-id/key'.`);
  }

  // The cover: the top of the map's card in the list of maps, and (made into a card picture when the
  // owner approves the map) the picture a chat shows for a link to it. Files maps get theirs from
  // npm run build-cards, so only the server asks for one.
  if (map.cover == null) warnings.push(`${name}: no cover. Ask the person which of the map's pictures should go at the top of its card in the list of maps and in a chat when someone shares a link (a clear, striking picture, not a map), and give its image as cover: 'pics/…'.`);

  // Places
  const places = {};
  if (input.places != null && !isObject(input.places)) errors.push(`${name}: places should be { 'Name': [longitude, latitude] }.`);
  for (const [placeName, p] of Object.entries(isObject(input.places) ? input.places : {})) {
    const ok = Array.isArray(p) && p.length === 2 && p.every((n) => typeof n === 'number' && Number.isFinite(n)) &&
      Math.abs(p[0]) <= 180 && Math.abs(p[1]) <= 90;
    if (!ok) { errors.push(`${name}: place "${short(placeName, 40)}" should be [longitude, latitude], e.g. [77.21, 28.61].`); continue; }
    if (/[<>&"`]/.test(placeName) || !placeName.trim() || placeName.length > 100) { errors.push(`${name}: the place name "${short(placeName, 40)}" has characters a name can't have.`); continue; }
    places[placeName] = p;
  }

  // Names: places, countries, rivers, historical regions …
  if (names && Array.isArray(map.steps)) {
    const known = { ...names, places: { ...names.places, ...(livePlaces ? await livePlaces() : {}), ...places } };
    for (const msg of checkNames(map, known)) errors.push(`${name}, ${msg}`);
  }

  // Years: dated steps go from older to newer, as tools/check.mjs checks it. A step whose years
  // overlap the step before is in order; a step with an undated year starts a new part of the story.
  let prev = null;
  steps.forEach((st, i) => {
    if (!isObject(st)) return;
    let text, range;
    if ('when' in st) { text = st.when === false ? null : 'year' in st ? st.year : st.when; range = orderRange(st.when); }
    else if ('year' in st) { text = st.year; range = orderRange(st.year); }
    else return;  // inherits the year shown before
    if (!range) { if (st.when !== false) prev = null; return; }
    if (prev && range[1] < prev.range[0]) {
      warnings.push(`${name}: ${stepName(prev.st, prev.i)} (${prev.text}) comes before ${stepName(st, i)} (${text}): dated steps should go from oldest to newest.`);
    }
    prev = { st, i, text, range };
  });

  const bytes = new TextEncoder().encode(JSON.stringify(map)).length;
  if (bytes > MAX_MAP_BYTES) errors.push(`${name}: the map is ${Math.round(bytes / 1000)} KB, more than the ${MAX_MAP_BYTES / 1000} KB a map can be. Split it into two maps.`);

  return { map, places, errors, warnings };
}
