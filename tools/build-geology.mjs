// Builds data/geology.js: what kind of rock the ground of South Asia is made of, in children's words.
//
//   fire      igneous: cooled from melted rock (the Deccan and Rajmahal lavas, big granites)
//   water     sedimentary: laid down as layers of sand, mud and shells, then turned to stone
//   squeezed  metamorphic: old rock changed by heat and squeezing (gneiss, schist, the old "basement")
//   mud       young loose ground that rivers and wind spread out: the Indo-Gangetic plain, deltas, Thar sand
//
// Source: Chorlton, L.B. (compiler), 2007, Generalized Geology of the World: Bedrock Domains and Major
// Faults in GIS Format. Geological Survey of Canada, Open File 5529. doi:10.4095/223767
// Licence: Open Government Licence – Canada (https://open.canada.ca/en/open-government-licence-canada).
// See data/GEOLOGY.md for the details, the unit → kind table and the limits.
//
// To rebuild:
//   1. Download of_5529.zip (577 MB) from https://doi.org/10.4095/223767
//      (NRCan Open S&T Repository; direct file: https://ostr-backend-prod.azure.cloud.nrcan-rncan.gc.ca/
//       server/api/core/bitstreams/a2141be1-5afb-41c7-9588-a135734c0f8a/content)
//   2. Unzip only the era-level theme and the table of intrusive rock classes:
//        unzip of_5529.zip 'data/ArcMap9_ArcReader9/AllThemesMerged/gen.*' data/DBase_Files/rudbf/intrusdt.dbf
//   3. node tools/build-geology.mjs <path>/data/ArcMap9_ArcReader9/AllThemesMerged/gen.shp
//      (intrusdt.dbf is found from there, at ../../DBase_Files/rudbf/intrusdt.dbf)
//
// The source is a bedrock map: it has no separate class for loose young deposits. It does mark the
// young (Cenozoic) sediments, and the loose ones are the low plains among them. So a Cenozoic
// sediment polygon becomes "mud" where the land is lower than LOW_M metres (heights from
// data/relief.js, which npm run build-relief makes) and "water" (sedimentary rock) higher up,
// e.g. the Siwalik hills and the ranges of Balochistan.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mapshaper from 'mapshaper';
import jpeg from 'jpeg-js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TMP = path.join(ROOT, '.cache', 'out');
const OUT = path.join(ROOT, 'data', 'geology.js');

const BBOX = [60, 5, 100, 38]; // west, south, east, north: Afghanistan → Myanmar, Sri Lanka → the Kunlun
const LOW_M = 350; // young sediments below this height count as loose plains ("mud")
const CELL_PX = 2; // lowland mask cell, in relief pixels (relief.js has 50 a degree, so 0.04°)
const SIMPLIFY_INTERVAL_M = 3000;

const src = process.argv[2];
if (!src || !fs.existsSync(src)) {
  console.error('Usage: node tools/build-geology.mjs <path to gen.shp from GSC Open File 5529>\nSee the top of this file for where to get it.');
  process.exit(1);
}
const intrusions = path.resolve(path.dirname(src), '..', '..', 'DBase_Files', 'rudbf', 'intrusdt.dbf');
if (!fs.existsSync(intrusions)) {
  console.error(`Missing ${intrusions}: unzip data/DBase_Files/rudbf/intrusdt.dbf from of_5529.zip too.`);
  process.exit(1);
}
fs.mkdirSync(TMP, { recursive: true });

// --- The source's rock-type and age label → kind.
// RXTYP is the general rock type, AGERXTP the age plus rock type (the label kept as "unit"),
// INTCLASS the kind of intrusion (from the full attribute tables).
function kindOf({ RXTYP: type, AGERXTP: unit, INTCLASS: intrusion }) {
  // Charnockite: the old "intrusive" rock of the Nilgiris, Palani hills and Eastern Ghats, recrystallised
  // deep in the crust; Indian textbooks group it with the gneisses, so it counts as squeezed.
  if (intrusion === 'CHARNOCKITE SUITE') return 'squeezed';
  if (type === 'sedimentary and volcanic rocks') {
    // Old belts of mixed lavas and sediments (Dharwar, Aravalli, Singhbhum) have been squeezed and
    // heated into schists; younger ones are mostly still layered rock.
    return /^(Archean|Paleoproterozoic|Precambrian)/.test(unit) ? 'squeezed' : 'water';
  }
  if (/volcanic|intrusive/.test(type)) return 'fire';
  if (/metamorphic|tectonic/.test(type)) return 'squeezed'; // tectonic: crushed rock along the Indus–Tsangpo suture
  if (type === 'sedimentary rocks' && /^Cenozoic/.test(unit)) return 'young';
  return 'water'; // other sedimentary rocks, and the few "undivided" ones
}

// --- Lowland mask from the relief overview: rectangles of cells lower than LOW_M, as GeoJSON.
function lowland() {
  const js = fs.readFileSync(path.join(ROOT, 'data', 'relief.js'), 'utf8');
  const relief = JSON.parse(js.slice(js.indexOf('{'), js.lastIndexOf('}') + 1));
  const img = jpeg.decode(Buffer.from(relief.elevation.split(',')[1], 'base64'), { useTArray: true });
  const [W0, , , N0] = relief.bbox;
  const ppd = relief.width / (relief.bbox[2] - relief.bbox[0]);
  const metres = (v) => (v <= 1 ? 0 : 8848 * ((v - 1) / 254) ** 2);
  const GW = Math.floor(img.width / CELL_PX), GH = Math.floor(img.height / CELL_PX);
  let low = new Uint8Array(GW * GH);
  for (let r = 0; r < GH; r++) for (let c = 0; c < GW; c++) {
    let sum = 0;
    for (let j = 0; j < CELL_PX; j++) for (let i = 0; i < CELL_PX; i++)
      sum += metres(img.data[((r * CELL_PX + j) * img.width + c * CELL_PX + i) * 4]);
    low[r * GW + c] = sum / CELL_PX ** 2 < LOW_M ? 1 : 0;
  }
  // Majority filter (5 × 5) so single hills and hollows do not speckle the plains.
  const out = new Uint8Array(GW * GH);
  for (let r = 0; r < GH; r++) for (let c = 0; c < GW; c++) {
    let n = 0, t = 0;
    for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) {
      const rr = r + j, cc = c + i;
      if (rr < 0 || cc < 0 || rr >= GH || cc >= GW) continue;
      n++; t += low[rr * GW + cc];
    }
    out[r * GW + c] = t * 2 > n ? 1 : 0;
  }
  low = out;
  const step = CELL_PX / ppd;
  const features = [];
  for (let r = 0; r < GH; r++) {
    const top = N0 - r * step, bottom = N0 - (r + 1) * step;
    for (let c = 0; c < GW; ) {
      if (!low[r * GW + c]) { c++; continue; }
      const start = c;
      while (c < GW && low[r * GW + c]) c++;
      const west = W0 + start * step, east = W0 + c * step;
      features.push({ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [[[west, bottom], [east, bottom], [east, top], [west, top], [west, bottom]]] } });
    }
  }
  const file = path.join(TMP, 'geology-lowland.json');
  fs.writeFileSync(file, JSON.stringify({ type: 'FeatureCollection', features }));
  return file;
}

// The map's own land (data/base.js), so the rock colours stop at the same coast the player draws.
function land() {
  const js = fs.readFileSync(path.join(ROOT, 'data', 'base.js'), 'utf8');
  const file = path.join(TMP, 'geology-base.json');
  fs.writeFileSync(file, js.slice(js.indexOf('{'), js.lastIndexOf('}') + 1));
  return file;
}

async function ms(cmd) {
  await mapshaper.runCommands(cmd.replace(/\s+/g, ' ').trim());
}

console.log('[geology] rock kinds of South Asia from GSC Open File 5529');
const clipped = path.join(TMP, 'geology-clipped.json');
await ms(`-i ${JSON.stringify(src)} -proj wgs84 -clip bbox=${BBOX.join(',')}
  -join ${JSON.stringify(intrusions)} keys=RUNO_ID2,RUNO_ID2 fields=INTCLASS where='COMPNO==1'
  -filter-fields RXTYP,AGERXTP,INTCLASS -o ${clipped} format=geojson`);

const geo = JSON.parse(fs.readFileSync(clipped, 'utf8'));
for (const f of geo.features) {
  const p = f.properties;
  const unit = p.AGERXTP + (p.INTCLASS === 'CHARNOCKITE SUITE' ? ' (charnockite)' : '');
  f.properties = { kind: kindOf(p), unit };
}
const kinds = path.join(TMP, 'geology-kinds.json');
fs.writeFileSync(kinds, JSON.stringify(geo));

const lowFile = lowland();
const baseFile = land();
const out = path.join(TMP, 'geology.json');
await ms(`
  -i ${kinds} ${lowFile} ${baseFile} combine-files
  -rename-layers rocks,lowland,countries,states,land
  -dissolve target=lowland
  -filter 'kind === "young"' target=rocks + name=young
  -filter 'kind !== "young"' target=rocks + name=older
  -clip lowland target=young + name=mud
  -erase lowland target=young + name=youngrock
  -each 'kind = "mud"' target=mud
  -each 'kind = "water"' target=youngrock
  -merge-layers target=older,mud,youngrock name=geology force
  -clip land target=geology
  -dissolve fields=kind,unit target=geology
  -simplify interval=${SIMPLIFY_INTERVAL_M} keep-shapes target=geology
  -clean target=geology
  -o ${out} format=topojson target=geology quantization=50000
`);

const topo = JSON.parse(fs.readFileSync(out, 'utf8'));
topo.meta = {
  source: 'Chorlton, L.B. 2007, Generalized Geology of the World: Bedrock Domains and Major Faults in GIS Format, Geological Survey of Canada Open File 5529 (Open Government Licence – Canada). Young sediments below 350 m shown as mud. Generalised for continental scale.',
  kinds: { fire: 'igneous', water: 'sedimentary', squeezed: 'metamorphic', mud: 'young loose river and wind deposits' },
};
const js =
  `// Generated by tools/build-geology.mjs. Do not edit by hand.\n` +
  `Atlas.addData("geology", ${JSON.stringify(topo)});\n`;
fs.writeFileSync(OUT, js);
const n = topo.objects.geology.geometries.length;
console.log(`  wrote data/geology.js (${(js.length / 1024).toFixed(0)} KB, ${n} features)`);
