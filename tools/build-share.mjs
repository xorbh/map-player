#!/usr/bin/env node
// Writes a share page and a card picture for every map, so a link sent in a chat shows a card:
//
//   npm run build-share                 every map: pages always; pictures only where missing
//   npm run build-share -- coffee beer  only these maps
//   npm run build-share -- --pictures   make the pictures again too
//
// Share  https://xorworks.com/map-player/share/<map-id>/  (add  #<step-id>  to open at a step).
// The card shows the map's title, then "Map by <contributor>" if it has one and the start of its
// description. Its picture is the map's  cover  (cropped to the card's shape), or, when there is no
// cover or it is in media/private/, a screenshot of the map's first step (needs Python Playwright,
// as  npm run preview  does). tools/lib/share.mjs has the page itself and the site's address.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import jpeg from 'jpeg-js';
import { PNG } from 'pngjs';
import { ROOT, loadAtlas } from './lib/scenarios.mjs';
import { SITE, CARD, sharePage, sharePath, cardPath, shareText } from './lib/share.mjs';

const args = process.argv.slice(2);
const redo = args.includes('--pictures');
const only = args.filter((a) => !a.startsWith('--'));

function decode(file) {
  const buf = fs.readFileSync(file);
  if (/\.png$/i.test(file)) return PNG.sync.read(buf);
  if (/\.jpe?g$/i.test(file)) return jpeg.decode(buf, { useTArray: true, maxMemoryUsageInMB: 1024 });
  return null;
}

// Fill the card with the picture: scale it to cover, keep the middle, average the pixels it shrinks.
function toCard(img) {
  const { width: W, height: H } = CARD;
  const scale = Math.max(W / img.width, H / img.height);
  const sw = W / scale, sh = H / scale;           // the part of the picture that is kept
  const x0 = (img.width - sw) / 2, y0 = (img.height - sh) / 2;
  const out = Buffer.alloc(W * H * 4, 255);
  const step = 1 / scale;                         // source pixels per card pixel
  const n = Math.max(1, Math.round(step));        // samples each way
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let r = 0, g = 0, b = 0;
      for (let j = 0; j < n; j++) {
        for (let i = 0; i < n; i++) {
          const sx = Math.min(img.width - 1, Math.floor(x0 + (x + (i + 0.5) / n) * step));
          const sy = Math.min(img.height - 1, Math.floor(y0 + (y + (j + 0.5) / n) * step));
          const p = (sy * img.width + sx) * 4;
          r += img.data[p]; g += img.data[p + 1]; b += img.data[p + 2];
        }
      }
      const q = (y * W + x) * 4, k = n * n;
      out[q] = r / k; out[q + 1] = g / k; out[q + 2] = b / k;
    }
  }
  return jpeg.encode({ data: out, width: W, height: H }, 82).data;
}

function screenshot(id) {
  const png = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'share-')), 'card.png');
  execFileSync('python3', [path.join(ROOT, 'tools/preview.py'), id, '--size', `${CARD.width}x${CARD.height}`, '--out', png],
    { cwd: ROOT, stdio: ['ignore', 'pipe', 'inherit'] });
  return png;
}

const atlas = loadAtlas();
const known = new Set(atlas.scenarios.map((sc) => sc.id));
for (const id of only) if (!known.has(id)) { console.error(`No map "${id}".`); process.exit(1); }

let failed = 0;
for (const sc of atlas.scenarios) {
  if (only.length && !only.includes(sc.id)) continue;
  fs.mkdirSync(path.join(ROOT, 'share', sc.id), { recursive: true });
  fs.writeFileSync(path.join(ROOT, sharePath(sc.id)), sharePage(sc));
  const card = path.join(ROOT, cardPath(sc.id));
  let from = 'kept';
  if (redo || !fs.existsSync(card)) {
    try {
      const cover = sc.cover && !/^media\/private\//.test(sc.cover) && fs.existsSync(path.join(ROOT, sc.cover)) ? sc.cover : null;
      const img = cover && decode(path.join(ROOT, cover));
      from = img ? `cover ${cover}` : 'screenshot of the first step';
      fs.writeFileSync(card, toCard(img || decode(screenshot(sc.id))));
    } catch (e) {
      failed++;
      from = `NO PICTURE (${String(e.message).split('\n')[0]})`;
    }
  }
  console.log(`${SITE}share/${sc.id}/\n    ${sc.title}\n    ${shareText(sc)}\n    picture: ${from}`);
}
// Pages of maps that no longer exist.
if (!only.length && fs.existsSync(path.join(ROOT, 'share'))) {
  for (const d of fs.readdirSync(path.join(ROOT, 'share'))) {
    if (!known.has(d) && fs.existsSync(path.join(ROOT, 'share', d, 'index.html'))) {
      fs.rmSync(path.join(ROOT, 'share', d), { recursive: true });
      console.log(`Removed share/${d}/ (no such map).`);
    }
  }
}
if (failed) { console.error(`${failed} card picture${failed > 1 ? 's' : ''} could not be made.`); process.exit(1); }
