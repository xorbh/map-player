// Builds data/relief.js: the height of the land around India, for the relief map.
//
//   npm install            (once)
//   npm run build-relief   (downloads elevation tiles into .cache/raw/terrarium, writes data/relief.js)
//
// The heavy work happens here, once. The browser only gets two small grey pictures:
//   elevation  height of the land (0 = sea), on a square-root scale so the plains keep their detail
//   shade      hillshade lit from the north-west, which makes the mountains look raised
// Both are in plain longitude/latitude (equirectangular). The player bends them into the
// map's projection once, then zooming is as cheap as zooming any picture.
//
// Source: AWS Terrain Tiles (Mapzen "terrarium" encoding), which merge SRTM, GMTED2010 and ETOPO1.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';
import jpeg from 'jpeg-js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const RAW = path.join(ROOT, '.cache', 'raw', 'terrarium');
const OUT = path.join(ROOT, 'data', 'relief.js');

const BBOX = [60, 5, 100, 40]; // west, south, east, north: Afghanistan → Myanmar, Sri Lanka → the Pamirs
const ZOOM = 7; // tile level: about 90 pixels per degree
const WORK = 100; // pixels per degree while computing the hillshade
const OUTRES = 50; // pixels per degree in the pictures the browser gets
const EXAGGERATE = 2.6; // vertical exaggeration of the hillshade
const MAX_M = 8848;
const TILES = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium';

const [W0, S0, E0, N0] = BBOX;
const n = 2 ** ZOOM;
const tx = (lon) => ((lon + 180) / 360) * n;
const ty = (lat) => { const r = (lat * Math.PI) / 180; return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * n; };

// --- 1. Download the tiles and lay them out as one mosaic of heights in metres.
const x0 = Math.floor(tx(W0)), x1 = Math.floor(tx(E0));
const y0 = Math.floor(ty(N0)), y1 = Math.floor(ty(S0));
const MW = (x1 - x0 + 1) * 256, MH = (y1 - y0 + 1) * 256;
const mosaic = new Float32Array(MW * MH);
fs.mkdirSync(RAW, { recursive: true });

const jobs = [];
for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) jobs.push([x, y]);
console.log(`[relief] ${jobs.length} elevation tiles at zoom ${ZOOM}`);
let done = 0;
async function fetchTile([x, y]) {
  const file = path.join(RAW, `${ZOOM}-${x}-${y}.png`);
  if (!fs.existsSync(file)) {
    const res = await fetch(`${TILES}/${ZOOM}/${x}/${y}.png`);
    if (!res.ok) throw new Error(`${res.status} for tile ${ZOOM}/${x}/${y}`);
    fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
  const png = PNG.sync.read(fs.readFileSync(file));
  const ox = (x - x0) * 256, oy = (y - y0) * 256;
  for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) {
    const k = (j * 256 + i) * 4;
    mosaic[(oy + j) * MW + ox + i] = png.data[k] * 256 + png.data[k + 1] + png.data[k + 2] / 256 - 32768;
  }
  if (++done % 50 === 0) console.log(`  ${done} / ${jobs.length}`);
}
for (let i = 0; i < jobs.length; i += 12) await Promise.all(jobs.slice(i, i + 12).map(fetchTile));

// --- 2. Resample into a longitude/latitude grid. The sea floor counts as flat sea level.
const GW = (E0 - W0) * WORK, GH = (N0 - S0) * WORK;
const dem = new Float32Array(GW * GH);
for (let r = 0; r < GH; r++) {
  const lat = N0 - (r + 0.5) / WORK;
  const my = (ty(lat) - y0) * 256 - 0.5;
  const j = Math.floor(my), fy = my - j;
  for (let c = 0; c < GW; c++) {
    const lon = W0 + (c + 0.5) / WORK;
    const mx = (tx(lon) - x0) * 256 - 0.5;
    const i = Math.floor(mx), fx = mx - i;
    const at = (a, b) => mosaic[Math.min(MH - 1, Math.max(0, b)) * MW + Math.min(MW - 1, Math.max(0, a))];
    const e = (at(i, j) * (1 - fx) + at(i + 1, j) * fx) * (1 - fy) + (at(i, j + 1) * (1 - fx) + at(i + 1, j + 1) * fx) * fy;
    dem[r * GW + c] = Math.max(0, e);
  }
}

// The source stores heights in whole metres, so very flat land (the Ganga plains drop about
// 20 cm a kilometre) comes out as terraces that the hillshade turns into blotches. Where the land
// is nearly flat we use a blurred copy (two passes of a 5 × 5 box, about 3 km); in the hills,
// where the blur changes the height by more than a few metres, we keep the full detail.
function boxBlur(src, r) {
  const tmp = new Float32Array(src.length), out = new Float32Array(src.length);
  for (let y = 0; y < GH; y++) {
    let acc = 0;
    for (let x = -r; x <= r; x++) acc += src[y * GW + Math.min(GW - 1, Math.max(0, x))];
    for (let x = 0; x < GW; x++) {
      tmp[y * GW + x] = acc / (2 * r + 1);
      acc += src[y * GW + Math.min(GW - 1, x + r + 1)] - src[y * GW + Math.max(0, x - r)];
    }
  }
  for (let x = 0; x < GW; x++) {
    let acc = 0;
    for (let y = -r; y <= r; y++) acc += tmp[Math.min(GH - 1, Math.max(0, y)) * GW + x];
    for (let y = 0; y < GH; y++) {
      out[y * GW + x] = acc / (2 * r + 1);
      acc += tmp[Math.min(GH - 1, y + r + 1) * GW + x] - tmp[Math.max(0, y - r) * GW + x];
    }
  }
  return out;
}
{
  const smooth = boxBlur(boxBlur(dem, 2), 2);
  for (let k = 0; k < dem.length; k++) {
    const d = dem[k] - smooth[k];
    dem[k] = smooth[k] + d * Math.min(1, Math.abs(d) / 12);
  }
}

// --- 3. Hillshade: a main light from the north-west, softened by light from the west and north.
function hillshade(az, alt) {
  const out = new Float32Array(GW * GH);
  // Light direction in (east, north, up); azimuth is clockwise from north.
  const a = (az * Math.PI) / 180, h = (alt * Math.PI) / 180;
  const L = [Math.sin(a) * Math.cos(h), Math.cos(a) * Math.cos(h), Math.sin(h)];
  const dy = (110574 / WORK) * 2;
  for (let r = 1; r < GH - 1; r++) {
    const lat = N0 - (r + 0.5) / WORK;
    const dx = ((111320 * Math.cos((lat * Math.PI) / 180)) / WORK) * 2;
    for (let c = 1; c < GW - 1; c++) {
      const k = r * GW + c;
      const gx = ((dem[k + 1] - dem[k - 1]) / dx) * EXAGGERATE;
      const gy = ((dem[k - GW] - dem[k + GW]) / dy) * EXAGGERATE; // north minus south
      // The surface normal is (-gx, -gy, 1); the light it gets is its dot product with L.
      out[k] = Math.max(0, (-gx * L[0] - gy * L[1] + L[2]) / Math.hypot(gx, gy, 1));
    }
  }
  return out;
}
console.log('[relief] hillshade');
const nw = hillshade(315, 45), w = hillshade(270, 45), no = hillshade(0, 45);
const flat = Math.cos((45 * Math.PI) / 180);

// --- 4. Shrink to the output size and write two grey JPEGs.
const OW = (E0 - W0) * OUTRES, OH = (N0 - S0) * OUTRES, F = WORK / OUTRES;
const elevPx = Buffer.alloc(OW * OH * 4), shadePx = Buffer.alloc(OW * OH * 4);
for (let r = 0; r < OH; r++) for (let c = 0; c < OW; c++) {
  let e = 0, s = 0;
  for (let j = 0; j < F; j++) for (let i = 0; i < F; i++) {
    const k = (r * F + j) * GW + c * F + i;
    e += dem[k];
    s += 0.6 * nw[k] + 0.2 * w[k] + 0.2 * no[k];
  }
  e /= F * F; s /= F * F;
  const ev = e < 1 ? 0 : 1 + Math.round(254 * Math.sqrt(Math.min(e, MAX_M) / MAX_M));
  const sv = Math.round(Math.min(1, s) * 255);
  const o = (r * OW + c) * 4;
  elevPx[o] = elevPx[o + 1] = elevPx[o + 2] = ev; elevPx[o + 3] = 255;
  shadePx[o] = shadePx[o + 1] = shadePx[o + 2] = sv; shadePx[o + 3] = 255;
}
const enc = (px, q) => 'data:image/jpeg;base64,' + jpeg.encode({ data: px, width: OW, height: OH }, q).data.toString('base64');
const relief = {
  meta: {
    source: 'AWS Terrain Tiles (Mapzen terrarium): SRTM, GMTED2010, ETOPO1',
    elevation: `0 = sea; otherwise metres = ${MAX_M} × ((v − 1) / 254)²`,
    shade: `0–255 = light falling on the slope; flat ground = ${Math.round(flat * 255)}`,
  },
  bbox: BBOX, width: OW, height: OH, flat,
  elevation: enc(elevPx, 88),
  shade: enc(shadePx, 85),
};
const js = '// Generated by tools/build-relief.mjs. Do not edit by hand.\n' +
  `Atlas.addData('relief', ${JSON.stringify(relief)});\n`;
fs.writeFileSync(OUT, js);
console.log(`[relief] wrote data/relief.js (${(js.length / 1024).toFixed(0)} KB, ${OW}×${OH})`);
