// Gives every step that has no  id  one made from its title, and writes it into the map file.
//   npm run add-ids             add the missing ids
//   npm run add-ids -- --dry    only show what it would add
//   npm run add-ids -- scenarios/beer.js   only this map file
// Ids that already exist are never changed, so links to them keep working. Check the new ones
// read well (shorten them by hand if you like) before you link to them.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, scenarioFiles, loadAtlas, idFromTitle, stepOpenings } from './lib/scenarios.mjs';

const args = process.argv.slice(2);
const dry = args.includes('--dry');
const only = args.filter((a) => a.endsWith('.js')).map((a) => a.replace(/^\.\//, ''));
let added = 0;

for (const file of only.length ? only : scenarioFiles()) {
  const atlas = loadAtlas([file]);
  const sc = atlas.scenarios[0];
  if (!sc) continue; // links.js and other files without a map
  const missing = sc.steps.map((s, i) => (s.id ? null : i)).filter((i) => i != null);
  if (!missing.length) continue;

  const src = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const openings = stepOpenings(src);
  if (!openings || openings.length !== sc.steps.length) {
    console.error(`${file}: found ${openings ? openings.length : 0} step openings for ${sc.steps.length} steps; add the ids by hand.`);
    process.exitCode = 1;
    continue;
  }

  const used = new Set(sc.steps.map((s) => s.id).filter(Boolean));
  const inserts = [];
  for (const i of missing) {
    const step = sc.steps[i];
    let base = idFromTitle(step.title) || idFromTitle(step.year) || `step-${i + 1}`;
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    const at = openings[i];
    const nl = src.slice(at).match(/^[ \t]*\n([ \t]*)/);
    inserts.push({ at, text: nl ? `\n${nl[1]}id: '${id}',` : ` id: '${id}',` });
    console.log(`${sc.id}/${id}`.padEnd(48) + (step.title || ''));
  }
  added += inserts.length;
  if (dry) continue;
  let out = src;
  for (const { at, text } of inserts.sort((a, b) => b.at - a.at)) out = out.slice(0, at) + text + out.slice(at);
  fs.writeFileSync(path.join(ROOT, file), out);
}

console.log(added ? `${dry ? 'Would add' : 'Added'} ${added} step ids.` : 'Every step already has an id.');
