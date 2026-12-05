// Checks every name a map uses: places (markers, arrows, labels, bars), countries, states,
// continents, rivers, deserts, shaded areas, named routes, true-size ghosts, and historical borders
// (the year, and the regions coloured in it). The player shows the same problems as red messages.
//
// Used by tools/check-names.mjs on the files, and by the map server (server/src/map-check.js) on a
// draft, with the lists from server/src/names-data.json (npm run build-names makes it from data/).
//
//   lists = { places: { name: [lon, lat] }, countries, states, continents, rivers, deserts: [names],
//             history: { 1700: [names and rulers] }, routes: { name: { from, to, via } } }
//   checkNames(map, lists) → ['step 3 (delhi): unknown place "Dilli" (…)', …]
//   lists.cliopatria(year) → Set of names in Cliopatria's borders that year (optional: tools/check-names.mjs
//   gives it; without it, history.source 'cliopatria' checks only that the year is covered)

const set = (v) => (v instanceof Set ? v : new Set(v || []));
// Cliopatria's borders (data/cliopatria) cover these years; 'bc323' is -323, as in js/atlas.js.
export const CLIOPATRIA_YEARS = [-3400, 2024];
export const yearNumber = (y) => (typeof y === 'string' && /^bc\d+$/i.test(y) ? -Number(y.slice(2)) : Number(y));

export function prepare(lists) {
  return {
    places: lists.places || {},
    countries: set(lists.countries),
    states: set(lists.states),
    continents: set(lists.continents),
    rivers: set(lists.rivers),
    deserts: set(lists.deserts),
    history: new Map(Object.entries(lists.history || {}).map(([y, names]) => [String(y), set(names)])),
    routes: lists.routes || {},
    cliopatria: typeof lists.cliopatria === 'function' ? lists.cliopatria : null,
  };
}

export function checkNames(sc, lists) {
  const L = lists.countries instanceof Set ? lists : prepare(lists);
  const { places, countries, states, continents, rivers, deserts, history, routes, cliopatria } = L;
  const years = () => [...history.keys()].join(', ');
  const out = [];
  const p = (where, msg) => out.push(`${where}: ${msg}`);
  const placeOk = (x) => Array.isArray(x) || (typeof x === 'string' && (places[x] || countries.has(x) || states.has(x)));
  const checkPlace = (where, x) => { if (x != null && !placeOk(x)) p(where, `unknown place "${x}" (add it to the map's places, or use [lon, lat])`); };
  const checkBlock = (where, s) => {
    for (const m of [].concat(s.markers || [])) checkPlace(where, m && m.at);
    if (s.find) checkPlace(where, s.find.at);
    for (const l of [].concat(s.labels || [])) checkPlace(where, l && l.at);
    for (let a of [].concat(s.arrows || [])) {
      if (!a) continue;
      if (a.route) {
        if (!routes[a.route]) { p(where, `unknown route "${a.route}" (data/routes.js lists them)`); continue; }
        a = { ...routes[a.route], ...a };
      }
      checkPlace(where, a.from); checkPlace(where, a.to); for (const v of a.via || []) checkPlace(where, v);
    }
    for (const a of [].concat(s.areas || [])) {
      if (!a) continue;
      for (const n of [].concat(a.states || [])) if (!states.has(n)) p(where, `unknown state "${n}" in an area`);
      for (const n of [].concat(a.countries || [])) if (!countries.has(n)) p(where, `unknown country "${n}" in an area`);
      for (const v of a.polygon || []) checkPlace(where, v);
      if (a.labelAt) checkPlace(where, a.labelAt);
    }
    if (s.bars) for (const n of Object.keys(s.bars.values || {})) checkPlace(where, n);
    for (const g of [].concat(s.ghosts || [])) { if (!g) continue; if (g.country && !countries.has(g.country)) p(where, `unknown country "${g.country}" in ghosts`); checkPlace(where, g.to); }
    for (const n of Object.keys(s.countries || {})) if (!countries.has(n)) p(where, `unknown country "${n}"`);
    for (const n of Object.keys(s.states || {})) if (!states.has(n)) p(where, `unknown state "${n}"`);
    for (const n of Object.keys(s.continents || {})) if (!continents.has(n)) p(where, `unknown continent "${n}"`);
    if (Array.isArray(s.rivers)) for (const n of s.rivers) if (!rivers.has(n)) p(where, `unknown river "${n}"`);
    if (s.deserts && s.deserts !== true) for (const n of Object.keys(s.deserts)) if (!deserts.has(n)) p(where, `unknown desert "${n}" (the names list has them)`);
    if (s.view && typeof s.view === 'object') {
      for (const n of [].concat(s.view.countries || [])) if (!countries.has(n) && !states.has(n)) p(where, `unknown country "${n}" in view`);
      if (s.view.center) checkPlace(where, s.view.center);
    }
    if (s.history && s.history.source === 'cliopatria') {
      const n = yearNumber(s.history.year);
      const [from, to] = CLIOPATRIA_YEARS;
      const names = n >= from && n <= to && cliopatria ? cliopatria(s.history.year) : null;
      if (!(n >= from && n <= to)) p(where, `no Cliopatria borders for ${s.history.year} (they cover ${from} to ${to})`);
      else if (names) for (const k of Object.keys(s.history.colors || {})) if (!names.has(k)) p(where, `"${k}" is not in Cliopatria's ${s.history.year} borders (node tools/check-names.mjs --cliopatria ${s.history.year} lists them)`);
    } else if (s.history) {
      const names = history.get(String(s.history.year));
      if (!names) p(where, `no historical borders for ${s.history.year}. Years: ${years()}`);
      else for (const n of Object.keys(s.history.colors || {})) if (!names.has(n)) p(where, `"${n}" is not in the ${s.history.year} borders (the names list has them)`);
    }
  };
  checkBlock('map settings', sc);
  (sc.steps || []).forEach((st, i) => { if (st && typeof st === 'object') checkBlock(`step ${i + 1}${st.id ? ` (${st.id})` : ''}`, st); });
  return out;
}

// The lists, from Atlas once js/atlas.js, js/places.js and the data packs have run (tools/check-names.mjs).
export function listsFromAtlas(A) {
  const props = (pack, obj) => A.data[pack].objects[obj].geometries.map((g) => g.properties);
  const history = {};
  for (const pack of Object.values(A.data)) {
    for (const [obj, o] of Object.entries(pack.objects)) {
      if (!/^y/.test(obj) || !o.geometries) continue;
      history[obj.slice(1)] = [...new Set(o.geometries.flatMap((g) => [g.properties.name, g.properties.ruler]).filter(Boolean))].sort();
    }
  }
  return {
    places: { ...A.places },
    countries: [...new Set(props('base', 'countries').map((p) => p.name))].sort(),
    states: [...new Set(props('base', 'states').map((p) => p.name))].sort(),
    continents: [...new Set(props('base', 'countries').map((p) => p.continent).filter(Boolean))].sort(),
    rivers: [...new Set(props('rivers', 'rivers').map((p) => p.name))].sort(),
    deserts: [...new Set(props('deserts', 'deserts').map((p) => p.name))].sort(),
    history,
    routes: A.routes || {},
  };
}

// The lists the map server checks drafts against (server/src/names-data.json): the data packs and
// js/places.js. The places live maps add come from the database; a draft's own come with it.
export async function namesData(root) {
  const [{ default: fs }, { default: path }, { default: vm }] = await Promise.all([import('node:fs'), import('node:path'), import('node:vm')]);
  const ctx = { console };
  ctx.window = ctx;
  vm.createContext(ctx);
  const run = (f) => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
  run('js/atlas.js');
  run('js/places.js');
  for (const f of fs.readdirSync(path.join(root, 'data')).sort()) if (f.endsWith('.js') && !['relief.js', 'geology.js', 'icons.js'].includes(f)) run(`data/${f}`);
  return listsFromAtlas(ctx.Atlas);
}
