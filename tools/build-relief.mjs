// Builds the height of the land around India, for maps with  relief: true.
//
//   npm install            (once)
//   npm run build-relief   (downloads elevation tiles into .cache/raw/terrarium, writes the files below)
//   npm run build-relief -- --no-detail     only the overview
//
// The heavy work happens here, once. The browser only gets small grey pictures:
//   elevation  height of the land (0 = sea), on a square-root scale so the plains keep their detail
//   shade      hillshade lit from the north-west, which makes the mountains look raised
// They come in three levels:
//   data/relief.js                     the overview: the whole area at 50 pixels a degree
//   data/relief-detail/100/70-15.js    closer: one 5° × 5° square (70–75°E, 15–20°N) at 100 pixels a degree
//   data/relief-detail/200/70-15.js    closest: the same square at 200 pixels a degree
// A square is loaded only when a map is zoomed in on it, and only at the level the screen needs.
// All pictures are in plain longitude/latitude (equirectangular). The player bends them into the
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
const DETAIL_DIR = path.join(ROOT, 'data', 'relief-detail');

const BBOX = [60, 5, 100, 40]; // west, south, east, north: Afghanistan → Myanmar, Sri Lanka → the Pamirs
// zoom: tile level of the source (7 is about 90 pixels a degree, each level doubles it)
// work: pixels a degree while computing the hillshade · out: pixels a degree in the pictures
// blur: radius in work pixels of the smoothing of flat land (about 3 km at both levels)
const OVERVIEW = { zoom: 7, work: 100, out: 50, blur: 2, quality: [88, 85] };
const DETAIL = { zoom: 9, work: 400, levels: [100, 200], blur: 8, quality: [85, 80], cell: 5, margin: 0.1 };
const EXAGGERATE = 2.6; // vertical exaggeration of the hillshade
const MAX_M = 8848;
const TILES = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium';

const tileX = (lon, z) => ((lon + 180) / 360) * 2 ** z;
const tileY = (lat, z) => { const r = (lat * Math.PI) / 180; return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * 2 ** z; };
fs.mkdirSync(RAW, { recursive: true });
let downloaded = 0;

// --- 1. Heights in metres on a longitude/latitude grid of  work  pixels a degree, for a box.
async function heights(zoom, [W0, S0, E0, N0], work) {
  const x0 = Math.floor(tileX(W0, zoom)), x1 = Math.floor(tileX(E0, zoom));
  const y0 = Math.floor(tileY(N0, zoom)), y1 = Math.floor(tileY(S0, zoom));
  const MW = (x1 - x0 + 1) * 256, MH = (y1 - y0 + 1) * 256;
  const mosaic = new Float32Array(MW * MH);
  const jobs = [];
  for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) jobs.push([x, y]);
  async function fetchTile([x, y]) {
    const file = path.join(RAW, `${zoom}-${x}-${y}.png`);
    if (!fs.existsSync(file)) {
      const res = await fetch(`${TILES}/${zoom}/${x}/${y}.png`);
      if (!res.ok) throw new Error(`${res.status} for tile ${zoom}/${x}/${y}`);
      fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
      downloaded++;
    }
    const png = PNG.sync.read(fs.readFileSync(file));
    const ox = (x - x0) * 256, oy = (y - y0) * 256;
    for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) {
      const k = (j * 256 + i) * 4;
      mosaic[(oy + j) * MW + ox + i] = png.data[k] * 256 + png.data[k + 1] + png.data[k + 2] / 256 - 32768;
    }
  }
  for (let i = 0; i < jobs.length; i += 12) await Promise.all(jobs.slice(i, i + 12).map(fetchTile));

  // Resample from the tiles' Web Mercator into longitude/latitude. The sea floor counts as flat sea level.
  const GW = Math.round((E0 - W0) * work), GH = Math.round((N0 - S0) * work);
  const dem = new Float32Array(GW * GH);
  const at = (a, b) => mosaic[Math.min(MH - 1, Math.max(0, b)) * MW + Math.min(MW - 1, Math.max(0, a))];
  for (let r = 0; r < GH; r++) {
    const lat = N0 - (r + 0.5) / work;
    const my = (tileY(lat, zoom) - y0) * 256 - 0.5;
    const j = Math.floor(my), fy = my - j;
    for (let c = 0; c < GW; c++) {
      const lon = W0 + (c + 0.5) / work;
      const mx = (tileX(lon, zoom) - x0) * 256 - 0.5;
      const i = Math.floor(mx), fx = mx - i;
      const e = (at(i, j) * (1 - fx) + at(i + 1, j) * fx) * (1 - fy) + (at(i, j + 1) * (1 - fx) + at(i + 1, j + 1) * fx) * fy;
      dem[r * GW + c] = Math.max(0, e);
    }
  }
  return { dem, GW, GH, N0, work };
}

// --- 2. The source stores heights in whole metres, so very flat land (the Ganga plains drop about
// 20 cm a kilometre) comes out as terraces that the hillshade turns into blotches. Where the land
// is nearly flat we use a blurred copy (two passes of a box about 3 km across); in the hills,
// where the blur changes the height by more than a few metres, we keep the full detail.
function smoothFlat({ dem, GW, GH }, r) {
  function boxBlur(src) {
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
  const smooth = boxBlur(boxBlur(dem));
  for (let k = 0; k < dem.length; k++) {
    const d = dem[k] - smooth[k];
    dem[k] = smooth[k] + d * Math.min(1, Math.abs(d) / 12);
  }
}

// --- 3. Hillshade: a main light from the north-west, softened by light from the west and north.
function shading({ dem, GW, GH, N0, work }) {
  const out = new Float32Array(GW * GH);
  const lights = [[315, 0.6], [270, 0.2], [0, 0.2]].map(([az, weight]) => {
    // Light direction in (east, north, up); azimuth is clockwise from north.
    const a = (az * Math.PI) / 180, h = (45 * Math.PI) / 180;
    return [Math.sin(a) * Math.cos(h), Math.cos(a) * Math.cos(h), Math.sin(h), weight];
  });
  const dy = (110574 / work) * 2;
  for (let r = 1; r < GH - 1; r++) {
    const lat = N0 - (r + 0.5) / work;
    const dx = ((111320 * Math.cos((lat * Math.PI) / 180)) / work) * 2;
    for (let c = 1; c < GW - 1; c++) {
      const k = r * GW + c;
      const gx = ((dem[k + 1] - dem[k - 1]) / dx) * EXAGGERATE;
      const gy = ((dem[k - GW] - dem[k + GW]) / dy) * EXAGGERATE; // north minus south
      const len = Math.hypot(gx, gy, 1);
      // The surface normal is (-gx, -gy, 1); the light it gets is its dot product with L.
      let s = 0;
      for (const L of lights) s += L[3] * Math.max(0, (-gx * L[0] - gy * L[1] + L[2]) / len);
      out[k] = s;
    }
  }
  return out;
}
const flat = Math.cos((45 * Math.PI) / 180);

// --- 4. Shrink to the output size, leaving out  m  work pixels on every side, and make two grey JPEGs.
function pictures({ dem, GW, GH, work }, shade, out, m, [qe, qs]) {
  const F = work / out, OW = (GW - 2 * m) / F, OH = (GH - 2 * m) / F;
  const elevPx = Buffer.alloc(OW * OH * 4), shadePx = Buffer.alloc(OW * OH * 4);
  for (let r = 0; r < OH; r++) for (let c = 0; c < OW; c++) {
    let e = 0, s = 0;
    for (let j = 0; j < F; j++) for (let i = 0; i < F; i++) {
      const k = (m + r * F + j) * GW + m + c * F + i;
      e += dem[k];
      s += shade[k];
    }
    e /= F * F; s /= F * F;
    const ev = e < 1 ? 0 : 1 + Math.round(254 * Math.sqrt(Math.min(e, MAX_M) / MAX_M));
    const sv = Math.round(Math.min(1, s) * 255);
    const o = (r * OW + c) * 4;
    elevPx[o] = elevPx[o + 1] = elevPx[o + 2] = ev; elevPx[o + 3] = 255;
    shadePx[o] = shadePx[o + 1] = shadePx[o + 2] = sv; shadePx[o + 3] = 255;
  }
  const enc = (px, q) => 'data:image/jpeg;base64,' + jpeg.encode({ data: px, width: OW, height: OH }, q).data.toString('base64');
  return { width: OW, height: OH, elevation: enc(elevPx, qe), shade: enc(shadePx, qs) };
}

const header = '// Generated by tools/build-relief.mjs. Do not edit by hand.\n';
const kb = (s) => `${(s.length / 1024).toFixed(0)} KB`;

// --- The overview.
console.log(`[relief] overview, tiles at zoom ${OVERVIEW.zoom}`);
const base = await heights(OVERVIEW.zoom, BBOX, OVERVIEW.work);
smoothFlat(base, OVERVIEW.blur);
const overview = pictures(base, shading(base), OVERVIEW.out, 0, OVERVIEW.quality);

// --- The closer looks: for each 5° square that has land in it, one file at each level.
const cells = [];
if (!process.argv.includes('--no-detail')) {
  const { cell, margin, work, levels } = DETAIL;
  for (const res of levels) fs.mkdirSync(path.join(DETAIL_DIR, String(res)), { recursive: true });
  const m = Math.round(margin * work);
  const bytes = Object.fromEntries(levels.map((res) => [res, 0]));
  for (let w = BBOX[0]; w < BBOX[2]; w += cell) {
    for (let s = BBOX[1]; s < BBOX[3]; s += cell) {
      // Land in this square? Look at the overview's heights.
      let land = 0;
      for (let r = (BBOX[3] - s - cell) * OVERVIEW.work; r < (BBOX[3] - s) * OVERVIEW.work; r++) {
        for (let c = (w - BBOX[0]) * OVERVIEW.work; c < (w - BBOX[0] + cell) * OVERVIEW.work; c++) if (base.dem[r * base.GW + c] > 0) land++;
      }
      const name = `${w}-${s}`;
      const files = levels.map((res) => path.join(DETAIL_DIR, String(res), `${name}.js`));
      if (land < 50) { for (const f of files) if (fs.existsSync(f)) fs.unlinkSync(f); continue; } // open sea
      const grid = await heights(DETAIL.zoom, [w - margin, s - margin, w + cell + margin, s + cell + margin], work);
      smoothFlat(grid, DETAIL.blur);
      const shade = shading(grid);
      const sizes = levels.map((res, i) => {
        const pic = pictures(grid, shade, res, m, DETAIL.quality);
        const js = header + `Atlas.addData('relief-${res}-${name}', ${JSON.stringify({ bbox: [w, s, w + cell, s + cell], ...pic })});\n`;
        fs.writeFileSync(files[i], js);
        bytes[res] += js.length;
        return `${res}: ${kb(js)}`;
      });
      cells.push(name);
      console.log(`  ${name}  ${sizes.join('  ')}  (${downloaded} tiles downloaded so far)`);
    }
  }
  for (const res of levels) console.log(`[relief] ${cells.length} squares at ${res} pixels a degree: ${(bytes[res] / 1048576).toFixed(1)} MB`);
} else if (fs.existsSync(OUT)) {
  // Keep the list of squares already built.
  const old = fs.readFileSync(OUT, 'utf8').match(/"cells":(\[[^\]]*\])/);
  if (old) cells.push(...JSON.parse(old[1]));
}

const relief = {
  meta: {
    source: 'AWS Terrain Tiles (Mapzen terrarium): SRTM, GMTED2010, ETOPO1',
    elevation: `0 = sea; otherwise metres = ${MAX_M} × ((v − 1) / 254)²`,
    shade: `0–255 = light falling on the slope; flat ground = ${Math.round(flat * 255)}`,
  },
  bbox: BBOX, flat, ...overview,
  detail: cells.length ? { levels: DETAIL.levels, cell: DETAIL.cell, cells } : null,
};
const js = header + `Atlas.addData('relief', ${JSON.stringify(relief)});\n`;
fs.writeFileSync(OUT, js);
console.log(`[relief] wrote data/relief.js (${kb(js)}, ${overview.width}×${overview.height})`);
