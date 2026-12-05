// Checks every name a map uses, without opening a browser: places (markers, arrows, labels, bars),
// countries, states, continents, rivers, deserts, shaded areas, named routes, true-size ghosts, and
// historical borders (the year, and the regions coloured in it). The player shows the same problems as red messages; this lists them
// all at once.
//
//   node tools/check-names.mjs scenarios/my-map.js [more files]
//   node tools/check-names.mjs --history 1700     the region names in that year's borders
//   node tools/check-names.mjs --cliopatria 1545  the names in Cliopatria's borders for any year (-323 for 323 BCE)
//   node tools/check-names.mjs --deserts          the names of the deserts
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT } from './lib/scenarios.mjs';

const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);
const run = (f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
run('js/atlas.js');
run('js/places.js');
if (fs.existsSync(path.join(ROOT, 'js/templates.js'))) run('js/templates.js'); // Atlas.steps.journey(...) and friends
// Every data pack except the big picture ones (relief, and geology, which has no names to check).
for (const f of fs.readdirSync(path.join(ROOT, 'data'))) if (f.endsWith('.js') && !['relief.js', 'geology.js'].includes(f)) run(`data/${f}`);
const A = ctx.Atlas;

const props = (pack, obj) => A.data[pack].objects[obj].geometries.map((g) => g.properties);
const countries = new Set(props('base', 'countries').map((p) => p.name));
const states = new Set(props('base', 'states').map((p) => p.name));
const continents = new Set(props('base', 'countries').map((p) => p.continent));
const rivers = new Set(props('rivers', 'rivers').map((p) => p.name));
const deserts = new Set(props('deserts', 'deserts').map((p) => p.name));
const historyYears = new Map(); // 'y1700' → Set of names and rulers
for (const pack of Object.values(A.data)) {
  for (const [obj, o] of Object.entries(pack.objects)) {
    if (!/^y/.test(obj) || !o.geometries) continue;
    historyYears.set(obj, new Set(o.geometries.flatMap((g) => [g.properties.name, g.properties.ruler])));
  }
}

// Cliopatria's borders for any year (data/cliopatria/<start>.js, one file a period), read only when asked.
// Keep the periods in step with tools/build-data.mjs and js/player.js.
const CLIOPATRIA_ERAS = [[-3400, -1001], [-1000, -1], [0, 499], [500, 999], [1000, 1299], [1300, 1499], [1500, 1699], [1700, 1849], [1850, 2024]];
const yearNumber = (y) => (typeof y === 'string' && /^bc\d+$/i.test(y) ? -Number(y.slice(2)) : Number(y));
function cliopatriaNames(year) {
  const n = yearNumber(year);
  const era = CLIOPATRIA_ERAS.find(([a, b]) => n >= a && n <= b);
  if (!era) return null;
  if (!A.data[`cliopatria-${era[0]}`]) {
    const f = `data/cliopatria/${era[0]}.js`;
    if (!fs.existsSync(path.join(ROOT, f))) return null;
    run(f);
  }
  const rows = A.data[`cliopatria-${era[0]}`].objects.polities.geometries.map((g) => g.properties);
  return new Set(rows.filter((r) => r.from <= n && n <= r.to).map((r) => r.name));
}

const args = process.argv.slice(2);
if (args[0] === '--cliopatria') {
  const names = cliopatriaNames(args[1]);
  if (!names) { console.log(`No Cliopatria borders for ${args[1]}: they cover -3400 to 2024 (npm run build-data -- cliopatria makes them).`); process.exit(1); }
  console.log([...names].sort().join('\n'));
  process.exit(0);
}
if (args[0] === '--deserts') {
  console.log([...deserts].sort().join('\n'));
  process.exit(0);
}
if (args[0] === '--history') {
  const key = `y${args[1]}`;
  if (!historyYears.has(key)) { console.log(`No borders for ${args[1]}. Years: ${[...historyYears.keys()].map((k) => k.slice(1)).join(', ')}`); process.exit(1); }
  console.log([...historyYears.get(key)].sort().join('\n'));
  process.exit(0);
}

for (const f of args) run(f);
let problems = 0;
for (const sc of A.scenarios) {
  const p = (where, msg) => { problems++; console.log(`${sc.id}, ${where}: ${msg}`); };
  const placeOk = (x) => Array.isArray(x) || (typeof x === 'string' && (A.places[x] || countries.has(x) || states.has(x)));
  const checkPlace = (where, x) => { if (x != null && !placeOk(x)) p(where, `unknown place "${x}" (add it with Atlas.addPlaces or use [lon, lat])`); };
  const checkBlock = (where, s) => {
    for (const m of [].concat(s.markers || [])) checkPlace(where, m.at);
    if (s.find) checkPlace(where, s.find.at);
    for (const l of [].concat(s.labels || [])) checkPlace(where, l.at);
    for (let a of [].concat(s.arrows || [])) {
      if (a.route) {
        if (!(A.routes || {})[a.route]) { p(where, `unknown route "${a.route}" (data/routes.js lists them)`); continue; }
        a = { ...A.routes[a.route], ...a };
      }
      checkPlace(where, a.from); checkPlace(where, a.to); for (const v of a.via || []) checkPlace(where, v);
    }
    for (const a of [].concat(s.areas || [])) {
      for (const n of [].concat(a.states || [])) if (!states.has(n)) p(where, `unknown state "${n}" in an area`);
      for (const n of [].concat(a.countries || [])) if (!countries.has(n)) p(where, `unknown country "${n}" in an area`);
      for (const v of a.polygon || []) checkPlace(where, v);
      if (a.labelAt) checkPlace(where, a.labelAt);
    }
    if (s.bars) for (const n of Object.keys(s.bars.values || {})) checkPlace(where, n);
    for (const g of [].concat(s.ghosts || [])) { if (g.country && !countries.has(g.country)) p(where, `unknown country "${g.country}" in ghosts`); checkPlace(where, g.to); }
    for (const n of Object.keys(s.countries || {})) if (!countries.has(n)) p(where, `unknown country "${n}"`);
    for (const n of Object.keys(s.states || {})) if (!states.has(n)) p(where, `unknown state "${n}"`);
    for (const n of Object.keys(s.continents || {})) if (!continents.has(n)) p(where, `unknown continent "${n}"`);
    if (Array.isArray(s.rivers)) for (const n of s.rivers) if (!rivers.has(n)) p(where, `unknown river "${n}"`);
    if (s.deserts && s.deserts !== true) for (const n of Object.keys(s.deserts)) if (!deserts.has(n)) p(where, `unknown desert "${n}" (node tools/check-names.mjs --deserts lists them)`);
    if (s.view && typeof s.view === 'object') {
      for (const n of [].concat(s.view.countries || [])) if (!countries.has(n) && !states.has(n)) p(where, `unknown country "${n}" in view`);
      if (s.view.center) checkPlace(where, s.view.center);
    }
    if (s.history && s.history.source === 'cliopatria') {
      const names = cliopatriaNames(s.history.year);
      if (!names) p(where, `no Cliopatria borders for ${s.history.year} (they cover -3400 to 2024)`);
      else for (const n of Object.keys(s.history.colors || {})) if (!names.has(n)) p(where, `"${n}" is not in Cliopatria's ${s.history.year} borders (node tools/check-names.mjs --cliopatria ${s.history.year} lists them)`);
    } else if (s.history) {
      const names = historyYears.get(`y${s.history.year}`);
      if (!names) p(where, `no historical borders for ${s.history.year}. Years: ${[...historyYears.keys()].map((k) => k.slice(1)).join(', ')}`);
      else for (const n of Object.keys(s.history.colors || {})) if (!names.has(n)) p(where, `"${n}" is not in the ${s.history.year} borders (node tools/check-names.mjs --history ${s.history.year} lists them)`);
    }
  };
  checkBlock('map settings', sc);
  sc.steps.forEach((st, i) => checkBlock(`step ${i + 1}${st.id ? ` (${st.id})` : ''}`, st));
  for (const [id, c] of Object.entries(sc.media || {})) {
    for (const k of ['image', 'video']) if (c[k] && !fs.existsSync(path.join(ROOT, c[k]))) p(`media "${id}"`, `file not found: ${c[k]}`);
  }
  if (sc.contributor && sc.contributor.photo && !fs.existsSync(path.join(ROOT, sc.contributor.photo))) p('contributor', `photo not found: ${sc.contributor.photo}`);
}
console.log(problems ? `${problems} problem${problems > 1 ? 's' : ''}.` : 'All names found.');
process.exit(problems ? 1 : 0);
