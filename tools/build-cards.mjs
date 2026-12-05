#!/usr/bin/env node
// Makes the picture on the card a chat shows for a link to a map (README, "Sharing a map"):
//
//   npm run build-cards                 every map that has no picture yet
//   npm run build-cards -- coffee beer  only these maps (making their pictures again)
//   npm run build-cards -- --pictures   every map, making every picture again
//   npm run build-cards -- --site       the site's own card (cards/walkthemap.jpg): a few maps' cards together
//   npm run build-cards -- mughals-for-kids   a map made on the site (through Claude and the MCP server), not
//                                       in the files: a screenshot of its first step on the live site, so its
//                                       pictures and the maker's own picture are there
//
// The pictures are cards/<map-id>.jpg. The site's Worker writes the rest of the card (title and text)
// into the page for each address from the map itself (site/card.js), so a card never goes out of
// date; a map without a picture here gets its cover, or the site's own card.
// A picture is the map's  cover  (cropped to the card's shape) or, when there is no cover or it is in
// media/private/, a screenshot of the map's first step (needs Python Playwright and the local site, as
// npm run preview  does). It is kept under MAX_BYTES, since WhatsApp leaves out larger pictures.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import jpeg from 'jpeg-js';
import { PNG } from 'pngjs';
import { ROOT, loadAtlas } from './lib/scenarios.mjs';
import { CARD, SITE_CARD, cardPath } from '../site/card.js';

export const MAX_BYTES = 250 * 1024;
const SITE_MAPS = ['humayun', 'coffee', 'rocks-and-gems', 'ashoka', 'deserts', 'indus-valley'];   // on the site's card

function decode(file) {
  const buf = fs.readFileSync(file);
  if (/\.png$/i.test(file)) return PNG.sync.read(buf);
  if (/\.jpe?g$/i.test(file)) return jpeg.decode(buf, { useTArray: true, maxMemoryUsageInMB: 1024 });
  return null;
}

// A JPEG of the pixels, at the best quality that stays under MAX_BYTES.
function encode(data, width, height) {
  let q = 82, out;
  do { out = jpeg.encode({ data, width, height }, q).data; q -= 6; } while (out.length > MAX_BYTES && q >= 40);
  return out;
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
  return encode(out, W, H);
}

// The site's card: the cards of a few maps, three across and two down, each cropped to fit.
function siteCard() {
  const { width: W, height: H } = CARD;
  const cols = 3, rows = 2, cw = Math.round(W / cols), ch = Math.round(H / rows);
  const out = Buffer.alloc(W * H * 4, 255);
  SITE_MAPS.forEach((id, n) => {
    const img = decode(path.join(ROOT, cardPath(id)));
    const scale = Math.max(cw / img.width, ch / img.height);
    const x0 = (img.width - cw / scale) / 2, y0 = (img.height - ch / scale) / 2;
    const ox = (n % cols) * cw, oy = Math.floor(n / cols) * ch;
    for (let y = 0; y < ch && oy + y < H; y++) {
      for (let x = 0; x < cw && ox + x < W; x++) {
        if (x < 2 || y < 2 || x >= cw - 2 || y >= ch - 2) continue;   // a thin white line between them
        const sx = Math.min(img.width - 1, Math.floor(x0 + x / scale)), sy = Math.min(img.height - 1, Math.floor(y0 + y / scale));
        const p = (sy * img.width + sx) * 4, q = ((oy + y) * W + ox + x) * 4;
        out[q] = img.data[p]; out[q + 1] = img.data[p + 1]; out[q + 2] = img.data[p + 2];
      }
    }
  });
  return encode(out, W, H);
}

function screenshot(id, site) {
  const png = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'card-')), 'card.png');
  execFileSync('python3', [path.join(ROOT, 'tools/preview.py'), id, '--size', `${CARD.width}x${CARD.height}`, '--out', png, ...(site ? ['--site', site] : [])],
    { cwd: ROOT, stdio: ['ignore', 'pipe', 'inherit'] });
  return png;
}

// The maps on the live site, for maps made there (their pictures are only on the live site too).
const LIVE_SITE = 'https://walkthemap.app';
async function liveSiteMaps() {
  try {
    const res = await fetch(`${LIVE_SITE}/api/maps`);
    return res.ok ? (await res.json()).maps || [] : [];
  } catch { return []; }
}

async function main() {
  const args = process.argv.slice(2);
  const redo = args.includes('--pictures');
  const only = args.filter((a) => !a.startsWith('--'));
  fs.mkdirSync(path.join(ROOT, 'cards'), { recursive: true });

  if (args.includes('--site')) {
    fs.writeFileSync(path.join(ROOT, SITE_CARD), siteCard());
    console.log(`${SITE_CARD}: the cards of ${SITE_MAPS.join(', ')}`);
    return;
  }

  const atlas = loadAtlas();
  const known = new Set(atlas.scenarios.map((sc) => sc.id));
  const scenarios = [...atlas.scenarios];
  const missing = only.filter((id) => !known.has(id));
  if (missing.length) {
    // Not in the files: a map made on the site, if it is live there.
    const onSite = new Set((await liveSiteMaps()).map((m) => m.id));
    for (const id of missing) {
      if (!onSite.has(id)) { console.error(`No map "${id}" in the files or on ${LIVE_SITE}.`); process.exit(1); }
      scenarios.push({ id, site: LIVE_SITE });
    }
  }

  let failed = 0;
  for (const sc of scenarios) {
    if (only.length && !only.includes(sc.id)) continue;
    const card = path.join(ROOT, cardPath(sc.id));
    if (!redo && !only.length && fs.existsSync(card)) continue;
    let from;
    try {
      const cover = sc.cover && !/^media\/private\//.test(sc.cover) && fs.existsSync(path.join(ROOT, sc.cover)) ? sc.cover : null;
      const img = cover && decode(path.join(ROOT, cover));
      from = img ? `its cover, ${cover}` : 'a screenshot of its first step';
      fs.writeFileSync(card, toCard(img || decode(screenshot(sc.id, sc.site))));
    } catch (e) {
      failed++;
      from = `NO PICTURE (${String(e.message).split('\n')[0]})`;
    }
    console.log(`${cardPath(sc.id)}: ${from}`);
  }
  if (failed) { console.error(`${failed} card picture${failed > 1 ? 's' : ''} could not be made.`); process.exit(1); }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
