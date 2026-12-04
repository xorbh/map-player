// Finds pictures the maps already have, so a map can reuse one from another map without copying
// the file: write its key with the other map's id,  media: ['mughal-empire/taj'].
//
//   npm run find-media -- taj             pictures whose key, title, caption, credit or file has "taj"
//   npm run find-media -- stone chariot   every word must start a word there (any order; accents and
//                                         case ignored), so "taj" finds the Taj Mahal but not Netaji
//   npm run find-media                    every picture, map by map, with a count
import { loadAtlas } from './lib/scenarios.mjs';

const fold = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const plain = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const words = process.argv.slice(2).flatMap((a) => fold(a).split(/[^a-z0-9]+/)).filter(Boolean);

const atlas = loadAtlas();
const line = (sc, key, m) => `${sc.id}/${key} — ${plain(m.title) || '(no title)'} — ${m.video ? `${m.video} (clip), ` : ''}${m.image || '(no picture)'} — ${plain(m.credit) || '(no credit)'}`;

if (!words.length) {
  let pictures = 0;
  const files = new Set();
  for (const sc of atlas.scenarios) {
    const media = Object.entries(sc.media || {});
    if (!media.length) continue;
    console.log(`\n${sc.title} (${sc.id}): ${media.length}`);
    for (const [key, m] of media) {
      console.log(`  ${line(sc, key, m)}`);
      pictures++;
      for (const f of [m.image, m.video]) if (f) files.add(f);
    }
  }
  console.log(`\n${pictures} pictures in ${atlas.scenarios.filter((s) => s.media).length} maps, ${files.size} distinct files.`);
  process.exit(0);
}

const hits = [];
for (const sc of atlas.scenarios) {
  for (const [key, m] of Object.entries(sc.media || {})) {
    const have = fold([key, m.title, plain(m.caption), m.credit, m.image, m.video].join(' ')).split(/[^a-z0-9]+/);
    if (words.every((w) => have.some((h) => h.startsWith(w)))) hits.push(line(sc, key, m));
  }
}
if (!hits.length) {
  console.log(`No picture matches "${process.argv.slice(2).join(' ')}". Try fewer or shorter words, or  npm run find-media  to list them all.`);
  process.exit(1);
}
console.log(hits.join('\n'));
console.log(`\n${hits.length} match${hits.length > 1 ? 'es' : ''}. Use one in another map as  media: ['${hits[0].split(' — ')[0]}']`);
