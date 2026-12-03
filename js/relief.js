// Relief: the height of the land, coloured like a school atlas and shaded so the mountains
// look raised. Used by scenarios that set  relief: true  (colours + shading) or
// relief: 'shade'  (shading only, over whatever the map already shows).
//
// It is light on the computer: data/relief.js holds two small grey pictures made by
// tools/build-relief.mjs. When the projection or the window size changes, they are bent into
// the map's projection once (a fraction of a second); after that the map zooms them like
// any other picture. Nothing runs while you zoom, and maps without relief never load them.
(() => {
  'use strict';
  const A = window.Atlas;

  // Height (metres) → colour, as in a school atlas: green plains, yellow and brown uplands, white snow.
  const STOPS = [
    [0, '#5b9a58'], [200, '#9cc57a'], [500, '#dfe0a0'], [1000, '#e8c27e'],
    [2000, '#c98f55'], [3000, '#a5683f'], [4500, '#8c6d60'], [6000, '#f4f1f1'],
  ];

  // data/relief.js is fetched the first time a step needs it, so other maps never pay for it.
  function loadData() {
    if (A.data.relief) return Promise.resolve();
    return new Promise((ok, fail) => {
      const tag = document.createElement('script');
      tag.src = 'data/relief.js';
      tag.onload = ok;
      tag.onerror = () => fail(new Error('data/relief.js is missing (npm run build-relief makes it)'));
      document.head.appendChild(tag);
    });
  }

  let source = null;
  function load() {
    if (source) return source;
    source = loadData().then(readPictures);
    source.catch(() => { source = null; });
    return source;
  }
  function readPictures() {
    const d = A.data.relief;
    const read = (url) => new Promise((ok, fail) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = d.width; c.height = d.height;
        const ctx = c.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0);
        const rgba = ctx.getImageData(0, 0, d.width, d.height).data;
        const grey = new Uint8Array(d.width * d.height);
        for (let i = 0; i < grey.length; i++) grey[i] = rgba[i * 4];
        ok(grey);
      };
      img.onerror = () => fail(new Error('data/relief.js has a broken picture'));
      img.src = url;
    });
    return Promise.all([read(d.elevation), read(d.shade)]).then(([elev, shade]) => ({ elev, shade }));
  }

  // The elevation picture stores 0 for the sea, else 1 + 254·√(metres / 8848).
  const metres = (v) => (v < 1 ? 0 : 8848 * ((v - 1) / 254) ** 2);
  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const TINT = new Uint8Array(256 * 3);
  for (let v = 0; v < 256; v++) {
    const m = metres(v);
    let i = 0;
    while (i < STOPS.length - 2 && m > STOPS[i + 1][0]) i++;
    const [m0, c0] = STOPS[i], [m1, c1] = STOPS[i + 1];
    const t = Math.max(0, Math.min(1, (m - m0) / (m1 - m0)));
    const a = rgb(c0), b = rgb(c1);
    for (let k = 0; k < 3; k++) TINT[v * 3 + k] = Math.round(a[k] + (b[k] - a[k]) * t);
  }

  // Cut a land shape down to the relief's box (plus a margin), once, so redrawing it is quick.
  const cropped = new WeakMap();
  function crop(geo, [w, s, e, n]) {
    if (cropped.has(geo)) return cropped.get(geo);
    const box = [w - 1, s - 1, e + 1, n + 1];
    const edges = [
      [(p) => p[0] >= box[0], (a, b) => cut(a, b, 0, box[0])], [(p) => p[0] <= box[2], (a, b) => cut(a, b, 0, box[2])],
      [(p) => p[1] >= box[1], (a, b) => cut(a, b, 1, box[1])], [(p) => p[1] <= box[3], (a, b) => cut(a, b, 1, box[3])],
    ];
    function cut(a, b, axis, v) {
      const t = (v - a[axis]) / (b[axis] - a[axis]);
      return axis ? [a[0] + (b[0] - a[0]) * t, v] : [v, a[1] + (b[1] - a[1]) * t];
    }
    const clipRing = (ring) => {
      for (const [inside, meet] of edges) { // Sutherland–Hodgman, one edge of the box at a time
        const out = [];
        for (let i = 0; i < ring.length; i++) {
          const a = ring[i], b = ring[(i + 1) % ring.length];
          if (inside(b)) { if (!inside(a)) out.push(meet(a, b)); out.push(b); } else if (inside(a)) out.push(meet(a, b));
        }
        ring = out;
        if (!ring.length) return null;
      }
      ring.push(ring[0]);
      return ring.length >= 4 ? ring : null;
    };
    const polys = [];
    const features = geo.type === 'FeatureCollection' ? geo.features.map((f) => f.geometry) : [geo.geometry || geo];
    for (const g of features) {
      if (!g) continue;
      for (const poly of g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : []) {
        const outer = clipRing(poly[0].slice(0, -1));
        if (outer) polys.push([outer, ...poly.slice(1).map((r) => clipRing(r.slice(0, -1))).filter(Boolean)]);
      }
    }
    const result = { type: 'MultiPolygon', coordinates: polys };
    cropped.set(geo, result);
    return result;
  }

  // Bend the pictures into the current projection.
  //   boundsOf: turns the relief's [west, south, east, north] into projected map units, [[x0, y0], [x1, y1]]
  //   land:   GeoJSON of the land, so the relief stops exactly at the map's coastline
  //   tintArea: GeoJSON of the countries that get colours; other land only gets the grey shading
  // Returns { x, y, w, h } in map units and two promised picture URLs: tint and shade.
  function make(projection, boundsOf, land, tintArea) {
    return load().then((src) => {
      const d = A.data.relief;
      const [W0, S0, E0, N0] = d.bbox;
      const [[bx0, by0], [bx1, by1]] = boundsOf(d.bbox);
      const bw = bx1 - bx0, bh = by1 - by0;
      // About as many pixels as the source has, and never more than 4 million.
      const s = Math.min(d.width / bw, Math.sqrt(4e6 / (bw * bh)));
      const OW = Math.ceil(bw * s), OH = Math.ceil(bh * s);

      // Invert the projection on a coarse grid; pixels in between are interpolated.
      const G = 8, GW = Math.ceil(OW / G) + 2, GH = Math.ceil(OH / G) + 2;
      const glon = new Float32Array(GW * GH), glat = new Float32Array(GW * GH);
      for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
        const p = projection.invert([bx0 + (i * G) / s, by0 + (j * G) / s]);
        glon[j * GW + i] = p ? p[0] : NaN;
        glat[j * GW + i] = p ? p[1] : NaN;
      }

      const tint = new ImageData(OW, OH), shade = new ImageData(OW, OH);
      const T = tint.data, S = shade.data;
      const sw = d.width, sh = d.height, ux = sw / (E0 - W0), vy = sh / (N0 - S0);
      const flat = d.flat * 255;
      for (let y = 0; y < OH; y++) {
        const gy = y / G, j = Math.floor(gy), fy = gy - j;
        for (let x = 0; x < OW; x++) {
          const gx = x / G, i = Math.floor(gx), fx = gx - i;
          const k = j * GW + i;
          const lon = (glon[k] * (1 - fx) + glon[k + 1] * fx) * (1 - fy) + (glon[k + GW] * (1 - fx) + glon[k + GW + 1] * fx) * fy;
          const lat = (glat[k] * (1 - fx) + glat[k + 1] * fx) * (1 - fy) + (glat[k + GW] * (1 - fx) + glat[k + GW + 1] * fx) * fy;
          const u = (lon - W0) * ux - 0.5, v = (N0 - lat) * vy - 0.5;
          if (!(u >= 0 && v >= 0 && u < sw - 1 && v < sh - 1)) continue;
          const ui = u | 0, vi = v | 0, fu = u - ui, fv = v - vi, q = vi * sw + ui;
          const w00 = (1 - fu) * (1 - fv), w10 = fu * (1 - fv), w01 = (1 - fu) * fv, w11 = fu * fv;
          // Fade the shading out over the last 3° of the box, so it never ends in a hard line.
          const edge = Math.min(lon - W0, E0 - lon, lat - S0, N0 - lat) / 3;
          const fade = edge >= 1 ? 1 : edge * edge * (3 - 2 * edge);
          const o = (y * OW + x) * 4;

          const E = src.elev, H = src.shade;
          const ev = Math.round(E[q] * w00 + E[q + 1] * w10 + E[q + sw] * w01 + E[q + sw + 1] * w11);
          T[o] = TINT[ev * 3]; T[o + 1] = TINT[ev * 3 + 1]; T[o + 2] = TINT[ev * 3 + 2];
          T[o + 3] = 255;

          // Slopes facing away from the light get a black veil, slopes facing it a white one.
          const sv = H[q] * w00 + H[q + 1] * w10 + H[q + sw] * w01 + H[q + sw + 1] * w11;
          // Differences of a few levels are JPEG noise on flat land: ignore them, or the plains look blotchy.
          const NOISE = 6;
          if (sv < flat - NOISE) {
            const dark = Math.min(1, ((flat - NOISE - sv) / flat) * 1.5);
            S[o + 3] = 255 * 0.72 * Math.sqrt(dark) * fade;
          } else if (sv > flat + NOISE) {
            S[o] = S[o + 1] = S[o + 2] = 255;
            S[o + 3] = 255 * 0.4 * Math.min(1, (sv - flat - NOISE) / (255 - flat)) * fade;
          }
        }
      }

      const picture = (img, area) => {
        const c = document.createElement('canvas');
        c.width = OW; c.height = OH;
        const ctx = c.getContext('2d');
        ctx.putImageData(img, 0, 0);
        // Keep only the land, cut along the same coastline the map draws.
        ctx.globalCompositeOperation = 'destination-in';
        ctx.setTransform(s, 0, 0, s, -bx0 * s, -by0 * s);
        ctx.beginPath();
        d3.geoPath(projection, ctx)(area);
        ctx.fill();
        return new Promise((ok) => c.toBlob((b) => ok(URL.createObjectURL(b))));
      };
      return { x: bx0, y: by0, w: OW / s, h: OH / s, tint: picture(tint, crop(tintArea || land, d.bbox)), shade: picture(shade, crop(land, d.bbox)) };
    });
  }

  // The colour key, shown with  relief: true.
  function legend() {
    const n = STOPS.length - 1;
    const grad = STOPS.map(([, c], i) => `${c} ${((i / n) * 100).toFixed(1)}%`).join(', ');
    const ticks = STOPS.map(([m], i) => `<span style="bottom:${((i / n) * 100).toFixed(1)}%">${m.toLocaleString('en-IN')}${i === n ? '+' : ''}</span>`).join('');
    const box = document.createElement('div');
    box.id = 'relief-key';
    box.className = 'panel';
    box.innerHTML = `<b>Height</b><small>metres above the sea</small><div class="bar" style="background:linear-gradient(to top, ${grad})">${ticks}</div>`;
    document.body.appendChild(box);
  }

  A.relief = { make, legend, stops: STOPS };
})();
