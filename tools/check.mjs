// Checks the maps before they are committed:
//   - every file in scenarios/ is listed in index.html (and links.js comes after the maps)
//   - every map and every step has an id: lower-case words joined by dashes, unique within its map
//   - every Meanwhile link in scenarios/links.js names a map and step that exist
//
//   npm run check              checks the files in the folder
//   npm run check -- --staged  checks what is staged for the next commit (the pre-commit hook does this)
//
// Steps without ids?  npm run add-ids  writes them, made from the step titles.
import { reader, scenarioScripts, scenarioFiles, loadAtlas, ID_PATTERN } from './lib/scenarios.mjs';

const staged = process.argv.includes('--staged');
const read = reader(staged);
const errors = [];
const fail = (msg) => errors.push(msg);

const scripts = scenarioScripts(read);
for (const f of scenarioFiles(staged)) {
  if (!scripts.includes(f)) fail(`${f} is not listed in index.html: add  <script src="${f}"></script>`);
}
const linksAt = scripts.indexOf('scenarios/links.js');
if (linksAt >= 0 && linksAt !== scripts.length - 1) fail('scenarios/links.js must come after every map in index.html.');

let atlas;
try {
  atlas = loadAtlas(scripts, read);
} catch (e) {
  fail(`A map file could not be read: ${e.message}`);
}

if (atlas) {
  const maps = new Map();
  for (const sc of atlas.scenarios) {
    if (!ID_PATTERN.test(sc.id)) fail(`${sc._file}: map id "${sc.id}" should be lower-case words joined by dashes.`);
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

if (errors.length) {
  console.error(`Map check failed${staged ? ' (staged files)' : ''}:\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
const steps = atlas.scenarios.reduce((n, s) => n + s.steps.length, 0);
console.log(`Map check passed${staged ? ' (staged files)' : ''}: ${atlas.scenarios.length} maps, ${steps} steps, ${(atlas.links || []).length} links.`);
