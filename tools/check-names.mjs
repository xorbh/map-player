// Checks every name a map uses, without opening a browser: places (markers, arrows, labels, bars),
// countries, states, continents, rivers, deserts, shaded areas, named routes, true-size ghosts, and
// historical borders (the year, and the regions coloured in it). The player shows the same problems as red messages; this lists them
// all at once. The checks themselves are in tools/lib/names.mjs, which the map server uses too.
//
//   node tools/check-names.mjs scenarios/my-map.js [more files]
//   node tools/check-names.mjs --history 1700     the region names in that year's borders
//   node tools/check-names.mjs --cliopatria 1545  the names in Cliopatria's borders for any year (-323 for 323 BCE)
//   node tools/check-names.mjs --deserts          the names of the deserts
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT } from './lib/scenarios.mjs';
import { checkNames, listsFromAtlas, prepare } from './lib/names.mjs';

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
  console.log(listsFromAtlas(A).deserts.join('\n'));
  process.exit(0);
}
if (args[0] === '--history') {
  const { history } = listsFromAtlas(A);
  if (!history[args[1]]) { console.log(`No borders for ${args[1]}. Years: ${Object.keys(history).join(', ')}`); process.exit(1); }
  console.log(history[args[1]].join('\n'));
  process.exit(0);
}

for (const f of args) run(f);
const lists = prepare({ ...listsFromAtlas(A), cliopatria: cliopatriaNames });   // after the maps ran, so the places they add count
let problems = 0;
for (const sc of A.scenarios) {
  const p = (msg) => { problems++; console.log(`${sc.id}, ${msg}`); };
  for (const msg of checkNames(sc, lists)) p(msg);
  for (const [id, c] of Object.entries(sc.media || {})) {
    for (const k of ['image', 'video']) if (c[k] && !fs.existsSync(path.join(ROOT, c[k]))) p(`media "${id}": file not found: ${c[k]}`);
  }
  if (sc.contributor && sc.contributor.photo && !fs.existsSync(path.join(ROOT, sc.contributor.photo))) p(`contributor: photo not found: ${sc.contributor.photo}`);
}
console.log(problems ? `${problems} problem${problems > 1 ? 's' : ''}.` : 'All names found.');
process.exit(problems ? 1 : 0);
