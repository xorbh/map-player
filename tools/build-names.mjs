// Writes server/src/names-data.json: the names a map may use (countries, states, rivers, deserts,
// historical regions, routes, and the places in js/places.js), for the map server's check of drafts.
// Run it after changing data/ or js/places.js; npm run check fails while it is out of date.
//
//   npm run build-names
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib/scenarios.mjs';
import { namesData } from './lib/names.mjs';

export const NAMES_FILE = path.join(ROOT, 'server/src/names-data.json');
export const namesJson = async () => `${JSON.stringify(await namesData(ROOT))}\n`;

if (import.meta.url === `file://${process.argv[1]}`) {
  const text = await namesJson();
  fs.writeFileSync(NAMES_FILE, text);
  console.log(`Wrote ${path.relative(ROOT, NAMES_FILE)} (${Math.round(text.length / 1000)} KB).`);
}
