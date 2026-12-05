// The map player. It reads the map packs in Atlas.data and the scenarios in
// Atlas.scenarios, and plays one scenario step by step on a full-screen SVG.
// The scenario format is documented in README.md.
//
// How drawing works:
//  - Geography (land, borders, history, rivers, lines) is projected once into the
//    "geo" group. Zooming only changes that group's transform, so it stays smooth.
//    The geography is projected again only on a resize or a projection change.
//  - Text, arrows and markers live in the "overlay" group in screen pixels, so they
//    keep a fixed size at every zoom. They are repositioned on every animation frame.
(() => {
  'use strict';

  const A = window.Atlas;

  // ---------------------------------------------------------------------------
  // Vocabulary

  // Arrays that add up from step to step (use  clear: true  to start afresh).
  const ACCUM = ['arrows', 'markers', 'labels'];
  // Keys that belong to one step only.
  let relabelTimer = null; // see render(): names are placed again once markers have popped in
  const PER_STEP = ['id', 'title', 'caption', 'notes', 'duration', 'clear', 'media', 'when', 'meanwhile', 'quiz', 'find'];
  // Everything else is inherited from the previous step until a step changes it.
  const DEFAULTS = {
    view: 'world', projection: 'equalEarth', center: 0, frame: null, style: 'atlas',
    borders: true, showStates: true, political: false,
    countries: null, states: null, continents: null, deserts: null,
    countryLabels: false, stateLabels: false, highlightLabels: true, rivers: false, graticule: false,
    lines: [], boxes: [], history: null, ghosts: [], night: null, relief: false, year: null,
    areas: null, geology: null, bars: null, key: null, declutter: 'pictures',
    arrows: [], markers: [], labels: [],
  };
  const KNOWN = new Set([...Object.keys(DEFAULTS), ...PER_STEP]);

  const PALETTE = {
    saffron: '#e8892b', red: '#c8412f', green: '#3f8f4f', blue: '#2f6fb0', purple: '#7a4fa3',
    teal: '#1f8a8a', brown: '#8a5a2b', pink: '#c24f86', gold: '#c9a227', grey: '#7d8790',
    sand: '#e2a94f', india: '#e8892b',
  };
  const POLITICAL = ['#f2c48d', '#a9d39e', '#f4a7a0', '#b9c7ec', '#e9d78a', '#cdb4e0', '#9fd6cf'];
  const paint = (c, fallback) => (c === true || c == null ? fallback : PALETTE[c] || c);

  const SHORT_NAMES = {
    'Dadra and Nagar Haveli and Daman and Diu': 'DNH & DD',
    'Andaman and Nicobar': 'Andaman & Nicobar',
    'Jammu and Kashmir': 'Jammu & Kashmir',
    'United States': 'USA',
    'Democratic Republic of the Congo': 'DR Congo',
    'Central African Rep.': 'C. African Rep.',
  };
  const shortName = (n) => SHORT_NAMES[n] || n;

  // ---------------------------------------------------------------------------
  // Data

  if (!A.data.base) {
    document.body.innerHTML =
      '<p style="font:20px system-ui;padding:2em">The map data is missing: data/base.js did not load. ' +
      'Run <code>npm install</code> and then <code>npm run build-data</code> in the map-player folder.</p>';
    return;
  }

  const base = A.data.base;
  const geo = {
    countries: topojson.feature(base, base.objects.countries).features,
    states: topojson.feature(base, base.objects.states).features,
    land: topojson.feature(base, base.objects.land),
    coast: topojson.mesh(base, base.objects.land),
    countryBorders: topojson.mesh(base, base.objects.countries, (a, b) => a !== b),
    stateBorders: topojson.mesh(base, base.objects.states, (a, b) => a !== b),
    rivers: A.data.rivers ? topojson.feature(A.data.rivers, A.data.rivers.objects.rivers).features : [],
    deserts: A.data.deserts ? topojson.feature(A.data.deserts, A.data.deserts.objects.deserts).features : [],
  };

  // Give neighbouring areas different colours for "political" maps.
  function greedyColours(topology, objectName, features) {
    const neighbours = topojson.neighbors(topology.objects[objectName].geometries);
    features.forEach((f, i) => {
      const used = new Set(neighbours[i].map((j) => features[j]._pc));
      let c = 0;
      while (used.has(c)) c++;
      f._pc = c;
    });
  }
  // A coarse copy of the countries, drawn on its own while the projection morphs
  // (re-projecting the full detail every frame is far too slow).
  function decimate(geometry, tol) {
    const ring = (pts) => {
      const out = [pts[0]];
      for (let i = 1; i < pts.length - 1; i++) {
        const q = out[out.length - 1];
        if (Math.abs(pts[i][0] - q[0]) + Math.abs(pts[i][1] - q[1]) > tol) out.push(pts[i]);
      }
      out.push(pts[pts.length - 1]);
      return out.length >= 4 ? out : null;
    };
    const poly = (rings) => { const r = rings.map(ring); return r[0] ? r.filter(Boolean) : null; };
    if (geometry.type === 'Polygon') { const p = poly(geometry.coordinates); return p && { type: 'Polygon', coordinates: p }; }
    if (geometry.type === 'MultiPolygon') {
      // Drop small islands, but always keep a country's biggest piece.
      const span = (rings) => {
        const xs = rings[0].map((q) => q[0]), ys = rings[0].map((q) => q[1]);
        return Math.max(...xs) - Math.min(...xs) + Math.max(...ys) - Math.min(...ys);
      };
      const spans = geometry.coordinates.map(span);
      const biggest = spans.indexOf(Math.max(...spans));
      const ps = geometry.coordinates
        .filter((c, i) => i === biggest || spans[i] > tol * 4)
        .map(poly).filter(Boolean);
      return ps.length ? { type: 'MultiPolygon', coordinates: ps } : null;
    }
    return geometry;
  }
  geo.lowCountries = geo.countries
    .map((f) => ({ type: 'Feature', properties: f.properties, _src: f, geometry: f.geometry && decimate(f.geometry, 0.6) }))
    .filter((f) => f.geometry);

  greedyColours(base, 'countries', geo.countries);
  greedyColours(base, 'states', geo.states);

  const countryByName = new Map(geo.countries.map((f) => [f.properties.name, f]));
  const stateByName = new Map(geo.states.map((f) => [f.properties.name, f]));
  const continents = new Set(geo.countries.map((f) => f.properties.continent));
  const riverNames = new Set(geo.rivers.map((f) => f.properties.name));

  // Historical layers, cached as GeoJSON per pack and year.
  const historyCache = new Map();
  function historyLayer(spec) {
    if (spec.source === 'cliopatria') return cliopatriaLayer(spec);
    const key = `${spec.pack || ''}|${spec.year}`;
    if (historyCache.has(key)) return historyCache.get(key);
    const objectName = `y${spec.year}`;
    const packName = spec.pack || Object.keys(A.data).find((k) => A.data[k].objects && A.data[k].objects[objectName]);
    const pack = packName && A.data[packName];
    if (!pack || !pack.objects[objectName]) {
      warn(`No historical borders for year ${spec.year}. Available: ${historyYears().join(', ')}`);
      historyCache.set(key, null);
      return null;
    }
    const features = topojson.feature(pack, pack.objects[objectName]).features;
    for (const f of features) f._labelAt = labelPoint(f);
    const layer = { key, pack: packName, year: spec.year, features, source: pack.meta && pack.meta.source };
    historyCache.set(key, layer);
    return layer;
  }
  function historyYears() {
    return Object.values(A.data).flatMap((p) => (p.meta && p.meta.years) || []);
  }

  // Borders for any year from 3400 BCE to 2024 (Cliopatria):  history: { year: 1545, source: 'cliopatria' }.
  // They come in periods, data/cliopatria/<start>.js, each fetched the first time a step needs it; until
  // it arrives the step shows no borders, then they fade in. Keep the periods in step with tools/build-data.mjs.
  const CLIOPATRIA_ERAS = [[-3400, -1001], [-1000, -1], [0, 499], [500, 999], [1000, 1299], [1300, 1499], [1500, 1699], [1700, 1849], [1850, 2024]];
  const yearNumber = (y) => (typeof y === 'string' && /^bc\d+$/i.test(y) ? -Number(y.slice(2)) : Number(y));
  const cliopatriaEra = (y) => CLIOPATRIA_ERAS.find(([a, b]) => yearNumber(y) >= a && yearNumber(y) <= b);
  function cliopatriaLayer(spec) {
    const key = `cliopatria|${spec.year}`;
    if (historyCache.has(key)) return historyCache.get(key);
    const era = cliopatriaEra(spec.year);
    if (!era) {
      warn(`Cliopatria has borders from 3400 BCE to 2024, not for ${spec.year}. Write BCE years as -323 or 'bc323'.`);
      historyCache.set(key, null);
      return null;
    }
    const pack = A.data[`cliopatria-${era[0]}`];
    if (!pack) { loadCliopatria(era); return null; }
    if (!pack._features) {
      pack._features = topojson.feature(pack, pack.objects.polities).features;
      for (const f of pack._features) f.properties.ruler = f.properties.name;
    }
    const n = yearNumber(spec.year);
    const features = pack._features.filter((f) => f.properties.from <= n && n <= f.properties.to);
    for (const f of features) if (f._labelAt === undefined) f._labelAt = labelPoint(f);
    const layer = { key, pack: `cliopatria-${era[0]}`, year: spec.year, features, source: pack.meta && pack.meta.source };
    historyCache.set(key, layer);
    return layer;
  }
  function loadCliopatria(era) {
    return loadScript(`data/cliopatria/${era[0]}.js`)
      .then(() => {
        const h = current && current.history;
        if (h && h.source === 'cliopatria' && cliopatriaEra(h.year) === era) {
          renderHistory(current, true);
          renderLabels(current);
          buildLabelCandidates();
          renderCaption(current);
          placeAutoLabels();
        }
      })
      .catch(() => warn(`data/cliopatria/${era[0]}.js is missing (npm run build-data -- cliopatria makes it).`));
  }
  // Fetch every period a map's steps use as soon as the map opens, so later steps don't wait.
  function preloadCliopatria(sc) {
    for (const st of sc.steps) {
      const era = st.history && st.history.source === 'cliopatria' && cliopatriaEra(st.history.year);
      if (era && !A.data[`cliopatria-${era[0]}`]) loadCliopatria(era);
    }
  }

  // A good label point: the centroid of the biggest piece of a shape.
  function labelPoint(f) {
    const g = f.geometry;
    if (!g) return null;
    if (g.type !== 'MultiPolygon') return d3.geoCentroid(f);
    let best = null, bestArea = -1;
    for (const coords of g.coordinates) {
      const poly = { type: 'Polygon', coordinates: coords };
      const a = d3.geoArea(poly);
      if (a > bestArea) { bestArea = a; best = poly; }
    }
    return d3.geoCentroid(best);
  }

  function largestPart(geometry) {
    if (geometry.type !== 'MultiPolygon') return geometry;
    let best = null, bestArea = -1;
    for (const coords of geometry.coordinates) {
      const poly = { type: 'Polygon', coordinates: coords };
      const a = d3.geoArea(poly);
      if (a > bestArea) { bestArea = a; best = poly; }
    }
    return best;
  }

  // Resolve 'Panipat' or [76.97, 29.39] to [lon, lat].
  function place(p, where) {
    if (Array.isArray(p)) return p;
    if (typeof p === 'string') {
      if (A.places[p]) return A.places[p];
      const c = countryByName.get(p) || stateByName.get(p);
      if (c) return [c.properties.lx, c.properties.ly];
    }
    warn(`Unknown place "${p}"${where ? ' in ' + where : ''}. Add it to js/places.js or use [longitude, latitude].`);
    return null;
  }

  // ---------------------------------------------------------------------------
  // Projection: a raw projection that can blend between two, for morphing.

  const MERCATOR_LIMIT = (85 * Math.PI) / 180;
  const RAW = {
    equalEarth: d3.geoEqualEarthRaw,
    naturalEarth: d3.geoNaturalEarth1Raw,
    equirectangular: d3.geoEquirectangularRaw,
    mercator: (l, p) => d3.geoMercatorRaw(l, Math.max(-MERCATOR_LIMIT, Math.min(MERCATOR_LIMIT, p))),
  };
  const proj = { a: 'equalEarth', b: null, t: 0, center: 0, frame: null };
  function rawBlend(l, p) {
    const a = RAW[proj.a](l, p);
    if (!proj.b) return a;
    const b = RAW[proj.b](l, p);
    return [a[0] + (b[0] - a[0]) * proj.t, a[1] + (b[1] - a[1]) * proj.t];
  }
  // Screen → longitude/latitude (used by the relief). Not available mid-morph.
  rawBlend.invert = (x, y) => (proj.b ? null : (proj.a === 'mercator' ? d3.geoMercatorRaw : RAW[proj.a]).invert(x, y));
  const projection = d3.geoProjection(rawBlend).precision(0);
  const path = d3.geoPath(projection).digits(2);

  let W = window.innerWidth, H = window.innerHeight;

  // Fit the frame (by default the whole world) to the screen.
  function fitProjection() {
    projection.rotate([-proj.center, 0]);
    const f = proj.frame || [-180, -90, 180, 90];
    const west = f[2] - f[0] >= 360 ? proj.center - 179.9 : f[0];
    const east = f[2] - f[0] >= 360 ? proj.center + 179.9 : f[2];
    const pts = [];
    for (let x = west; x <= east; x += 5) for (let y = f[1]; y <= f[3]; y += 5) pts.push([x, y]);
    pts.push([east, f[3]], [east, f[1]]);
    projection.fitExtent([[W * 0.015, H * 0.02], [W * 0.985, H * 0.98]], { type: 'MultiPoint', coordinates: pts });
  }

  // ---------------------------------------------------------------------------
  // SVG layers

  const svg = d3.select('#map');
  const gGeo = svg.append('g').attr('class', 'geo');
  const Lg = {};
  for (const k of ['ocean', 'graticule', 'land', 'relief-tint', 'countries', 'states', 'history', 'deserts', 'areas', 'relief-shade', 'rivers', 'coast',
    'country-borders', 'state-borders', 'morph', 'night', 'ghosts', 'lines', 'boxes']) {
    Lg[k] = gGeo.append('g').attr('class', k);
  }
  const gOver = svg.append('g').attr('class', 'overlay');
  const Lo = {};
  for (const k of ['line-labels', 'auto-labels', 'sun', 'bars', 'arrows', 'find', 'markers', 'labels', 'ghost-labels']) {
    Lo[k] = gOver.append('g').attr('class', k);
  }

  const oceanPath = Lg.ocean.append('path').datum({ type: 'Sphere' });
  const graticulePath = Lg.graticule.append('path');
  const landPath = Lg.land.append('path').datum(geo.land);
  const coastPath = Lg.coast.append('path').datum(geo.coast);
  const countryBorderPath = Lg['country-borders'].append('path').datum(geo.countryBorders);
  const stateBorderPath = Lg['state-borders'].append('path').datum(geo.stateBorders);

  const revealed = new Set(); // names clicked by the user, shown as labels
  let finding = { key: null, guesses: [], shown: false }; // a Find it page's guesses (see renderFind)

  const countryPaths = Lg.countries.selectAll('path').data(geo.countries).join('path')
    .on('click', (ev, f) => toggleReveal(f.properties.name));
  const statePaths = Lg.states.selectAll('path').data(geo.states).join('path')
    .on('click', (ev, f) => toggleReveal(f.properties.name));
  const riverPaths = Lg.rivers.selectAll('path').data(geo.rivers).join('path');
  // Deserts are drawn only once a step asks for one (deserts: {...}), then kept.
  const desertPaths = Lg.deserts.selectAll('path').data(geo.deserts).join('path');
  const desertNames = new Set(geo.deserts.map((f) => f.properties.name));
  let desertDirty = true;

  // Two kinds of quiz page. quiz: true (a pin quiz): the pins with icons are the questions, each clicked to
  // check, and clicks on the map do nothing. quiz: 'names': click a state or country to see its name; the
  // one under the mouse is tinted so it reads as clickable.
  const pinQuiz = () => !!current.quiz && current.quiz !== 'names';
  const nameQuiz = () => current.quiz === 'names';

  function toggleReveal(name) {
    if (current.find && !finding.shown) return; // a Find it page: a click is a guess, not a name
    if (pinQuiz()) return;
    if (revealed.has(name)) revealed.delete(name);
    else revealed.add(name);
    buildLabelCandidates();
    placeOverlay();
  }

  // Project all geography again (after a resize or a projection change).
  function redrawGeo(fast) {
    oceanPath.attr('d', path);
    if (fast) {
      // Mid-morph: only the coarse countries, plus the light overlays.
      Lg.morph.selectAll('path').data(geo.lowCountries).join('path')
        .attr('d', path)
        .style('fill', (f) => countryFill(f._src, current) || null);
      graticulePath.attr('d', current.graticule ? path(graticule(current.graticule)) : null);
      Lg.lines.selectAll('path').attr('d', (d) => path(d._geom));
      Lg.boxes.selectAll('path').attr('d', (d) => path(d._geom));
      drawGhosts();
      drawNight();
      return;
    }
    Lg.morph.selectAll('path').remove();
    landPath.attr('d', path);
    coastPath.attr('d', path);
    countryBorderPath.attr('d', path);
    stateBorderPath.attr('d', path);
    countryPaths.attr('d', path);
    statePaths.attr('d', path);
    projVersion++; // label points and bounds are recomputed lazily, see projected()
    if (current.rivers) riverPaths.attr('d', path);
    else riverDirty = true;
    if (current.deserts) desertPaths.attr('d', path);
    else desertDirty = true;
    graticulePath.attr('d', current.graticule ? path(graticule(current.graticule)) : null);
    Lg.history.selectAll('path').attr('d', path);
    Lg.areas.selectAll('path').attr('d', (d) => path(d.geom));
    geologyClip.selectAll('path').attr('d', path);
    Lg.lines.selectAll('path').attr('d', (d) => path(d._geom));
    Lg.boxes.selectAll('path').attr('d', (d) => path(d._geom));
    drawGhosts();
    drawNight();
    updateRelief();
  }

  // Relief (js/relief.js): built only for steps that ask for it, again only when the
  // projection or the window changes. Zooming just scales the finished pictures.
  const reliefImg = {
    tint: Lg['relief-tint'].append('image').attr('preserveAspectRatio', 'none'),
    shade: Lg['relief-shade'].append('image').attr('preserveAspectRatio', 'none'),
  };
  // Colours for the subcontinent; the land around it gets only the grey shading.
  const reliefTintArea = {
    type: 'FeatureCollection',
    features: ['India', 'Pakistan', 'Nepal', 'Bhutan', 'Bangladesh', 'Sri Lanka'].map((n) => countryByName.get(n)).filter(Boolean),
  };
  // Zoomed in further than the overview can show, a sharper picture of just the part on screen
  // is drawn over it (see updateReliefDetail).
  const reliefDetailImg = {
    tint: Lg['relief-tint'].append('image').attr('preserveAspectRatio', 'none'),
    shade: Lg['relief-shade'].append('image').attr('preserveAspectRatio', 'none'),
  };
  let reliefKey = null, reliefJob = 0, reliefLegend = false, reliefBase = null;
  let reliefDetail = null, reliefDetailJob = 0, reliefDetailTimer = null;
  function showReliefPictures(imgs, r, isCurrent) {
    for (const k of ['tint', 'shade']) {
      r[k].then((url) => {
        if (!isCurrent()) { URL.revokeObjectURL(url); return; }
        const img = imgs[k];
        if (img.attr('href')) URL.revokeObjectURL(img.attr('href'));
        img.attr('x', r.x).attr('y', r.y).attr('width', r.w).attr('height', r.h).attr('href', url);
      });
    }
  }
  function clearReliefPictures(imgs) {
    for (const img of Object.values(imgs)) {
      if (img.attr('href')) URL.revokeObjectURL(img.attr('href'));
      img.attr('href', null);
    }
  }
  function updateRelief() {
    const on = !!current.relief && !!A.relief;
    if (current.relief && !on) warn('relief needs js/relief.js in index.html.');
    document.body.classList.toggle('has-relief', on);
    document.body.classList.toggle('has-tint', on && current.relief !== 'shade');
    if (!on || proj.b) return; // mid-morph: built when the morph ends
    if (!reliefLegend) { A.relief.legend(); reliefLegend = true; }
    const key = `${proj.a}|${proj.center}|${JSON.stringify(proj.frame)}|${W}x${H}`;
    if (key === reliefKey) return;
    reliefKey = key;
    const job = ++reliefJob;
    reliefBase = null;
    clearReliefPictures(reliefImg);
    reliefDetail = null; reliefDetailJob++;
    clearReliefPictures(reliefDetailImg);
    A.relief.make(projection, (bbox) => boundsOf({ bbox }), geo.land, reliefTintArea).then((r) => {
      if (job !== reliefJob) return;
      reliefBase = r;
      showReliefPictures(reliefImg, r, () => job === reliefJob);
      scheduleReliefDetail();
    }).catch((err) => { reliefKey = null; warn(`The relief could not be drawn: ${err.message}`); });
  }

  // The closer look: once the view has stopped moving, if the screen shows the overview enlarged
  // more than it can bear, draw the part on screen (with a margin) from data/relief-detail/.
  function scheduleReliefDetail() {
    clearTimeout(reliefDetailTimer);
    reliefDetailTimer = setTimeout(updateReliefDetail, 250);
  }
  function updateReliefDetail() {
    if (!current.relief || !A.relief || proj.b || !reliefBase || anims.size) return;
    const want = T.k * (window.devicePixelRatio || 1); // screen pixels per map unit
    if (want < reliefBase.s * 2) return; // the overview is sharp enough (enlarged at most twice)
    // The part of the map on screen, in map units, and a margin so a little panning stays sharp.
    const ux0 = (vp.x - T.x) / T.k, ux1 = (vp.x + vp.w - T.x) / T.k, uy0 = -T.y / T.k, uy1 = (H - T.y) / T.k;
    const mx = (ux1 - ux0) * 0.1, my = (uy1 - uy0) * 0.1;
    const area = [ux0 - mx, uy0 - my, ux1 + mx, uy1 + my];
    const have = reliefDetail;
    // Already drawn here, and enlarged at most twice (or as sharp as an area this wide can get)?
    if (have && (want <= have.s * 2 || (have.s >= have.max * 0.95 && ux1 - ux0 >= have.viewW * 0.7)) &&
      have.x <= ux0 && have.y <= uy0 && have.x + have.w >= ux1 && have.y + have.h >= uy1) return;
    // The same area in longitude and latitude, inside the relief's box.
    let w = 180, s = 90, e = -180, n = -90;
    for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) {
      const p = projection.invert([area[0] + ((area[2] - area[0]) * i) / 6, area[1] + ((area[3] - area[1]) * j) / 6]);
      if (!p || !isFinite(p[0])) continue;
      w = Math.min(w, p[0]); e = Math.max(e, p[0]); s = Math.min(s, p[1]); n = Math.max(n, p[1]);
    }
    const [W0, S0, E0, N0] = A.data.relief.bbox;
    w = Math.max(w, W0); s = Math.max(s, S0); e = Math.min(e, E0); n = Math.min(n, N0);
    if (!(e > w && n > s)) return;
    const job = ++reliefDetailJob;
    A.relief.detail(projection, (bbox) => boundsOf({ bbox }), [w, s, e, n], want, geo.land, reliefTintArea).then((r) => {
      if (job !== reliefDetailJob || !r) return;
      reliefDetail = { ...r, viewW: ux1 - ux0 };
      showReliefPictures(reliefDetailImg, r, () => job === reliefDetailJob);
    }).catch((err) => warn(`The closer relief could not be drawn: ${err.message}`));
  }
  let riverDirty = true;
  let projVersion = 0;

  // Projected label point and bounds of a country or state, cached per projection.
  function projected(f) {
    if (f._v !== projVersion) {
      f._v = projVersion;
      f._p = projection([f.properties.lx, f.properties.ly]);
      f._b = null;
    }
    return f;
  }
  function boundsCached(f) {
    projected(f);
    if (!f._b) f._b = path.bounds(f);
    return f._b;
  }

  function graticule(step) {
    const s = step === true ? 15 : +step;
    return d3.geoGraticule().step([s, s]).extent([[-180, -90 + 1e-6], [180, 90 - 1e-6]])();
  }

  // ---------------------------------------------------------------------------
  // View: what part of the projected map fills the screen.
  // Stored as the centre and width in projected pixels; k/x/y is the transform.

  let view = { cx: W / 2, cy: H / 2, w: W };
  let T = { k: 1, x: 0, y: 0 };
  // The part of the screen the map is fitted into: all of it, or the part left of a docked panel.
  let vp = { x: 0, w: W };

  function setView(v) {
    view = { cx: v[0] ?? v.cx, cy: v[1] ?? v.cy, w: v[2] ?? v.w };
    const k = vp.w / view.w;
    T = { k, x: vp.x + vp.w / 2 - view.cx * k, y: H / 2 - view.cy * k };
    gGeo.attr('transform', `translate(${T.x},${T.y}) scale(${T.k})`);
    svg.property('__zoom', d3.zoomIdentity.translate(T.x, T.y).scale(T.k)); // keep mouse zoom in step
  }

  function boundsOf(spec) {
    if (spec.bbox) {
      const [w, s, e, n] = spec.bbox;
      const pts = [];
      for (let x = w; x <= e; x += 1) for (let y = s; y <= n; y += 1) pts.push([x, y]);
      pts.push([e, n], [e, s], [w, n]);
      return path.bounds({ type: 'MultiPoint', coordinates: pts });
    }
    const names = [].concat(spec.countries || spec.country || [], spec.states || spec.state || []);
    const feats = names.map((n) => countryByName.get(n) || stateByName.get(n) || warn(`Unknown name "${n}" in view`)).filter(Boolean);
    if (!feats.length) return null;
    return path.bounds({ type: 'FeatureCollection', features: feats.map((f) => ({ ...f, geometry: spec.largest === false ? f.geometry : largestPart(f.geometry) })) });
  }

  // Change the map's area without moving anything on screen (the next flyTo moves it).
  function setViewport(next) {
    if (next.x === vp.x && next.w === vp.w) return false;
    vp = next;
    setView([(vp.x + vp.w / 2 - T.x) / T.k, (H / 2 - T.y) / T.k, vp.w / T.k]);
    return true;
  }

  function resolveView(spec) {
    if (!spec || spec === 'world') return [W / 2, H / 2, vp.w];
    if (spec.center) {
      const p = projection(place(spec.center, 'view') || [0, 0]);
      return [p[0], p[1], W / (spec.zoom || 2)];
    }
    const b = boundsOf(spec);
    if (!b) return [W / 2, H / 2, vp.w];
    const pad = spec.pad ?? 1.12;
    const bw = b[1][0] - b[0][0], bh = b[1][1] - b[0][1];
    const w = Math.max(bw, (bh * vp.w) / H) * pad;
    return [(b[0][0] + b[1][0]) / 2, (b[0][1] + b[1][1]) / 2, w];
  }

  // ---------------------------------------------------------------------------
  // A tiny animation scheduler: every running animation advances, then the
  // overlay is repositioned once per frame.

  const anims = new Set();
  let timer = null;
  function animate(duration, fn, done) {
    const a = { start: performance.now(), duration: Math.max(1, duration), fn, done };
    anims.add(a);
    if (!timer) timer = d3.timer(tick);
    return a;
  }
  function stop(a) { if (a) anims.delete(a); }
  function tick() {
    const now = performance.now();
    for (const a of [...anims]) {
      const k = Math.min(1, (now - a.start) / a.duration);
      try {
        a.fn(d3.easeCubicInOut(k), k);
        if (k >= 1) { anims.delete(a); if (a.done) a.done(); }
      } catch (err) {
        anims.delete(a); // a broken animation must not repeat its error on every frame
        console.error(err);
      }
    }
    try {
      placeOverlay();
    } catch (err) {
      console.error(err);
    }
    if (!anims.size) { timer.stop(); timer = null; if (current.relief) scheduleReliefDetail(); }
  }

  let viewAnim = null, morphAnim = null;

  function flyTo(spec, instant) {
    stop(viewAnim);
    const target = resolveView(spec);
    if (instant) { setView(target); return; }
    const interp = d3.interpolateZoom([view.cx, view.cy, view.w], target);
    const duration = Math.max(700, Math.min(2600, interp.duration * 0.9));
    viewAnim = animate(duration, (e) => setView(interp(e)));
  }

  // Morph from the current projection to another, keeping the view spec.
  function morphTo(name, viewSpec, instant) {
    stop(morphAnim);
    if (proj.b) { proj.a = proj.b; proj.b = null; proj.t = 0; }
    if (!RAW[name]) { warn(`Unknown projection "${name}". Use: ${Object.keys(RAW).join(', ')}`); return; }
    if (name === proj.a) return;
    if (instant) { proj.a = name; fitProjection(); redrawGeo(); setView(resolveView(viewSpec)); return; }
    stop(viewAnim);
    proj.b = name;
    document.body.classList.add('morphing');
    morphAnim = animate(2400, (e) => {
      proj.t = e;
      fitProjection();
      redrawGeo(true);
      setView(resolveView(viewSpec));
    }, () => {
      proj.a = name; proj.b = null; proj.t = 0;
      fitProjection(); redrawGeo(); setView(resolveView(viewSpec));
      document.body.classList.remove('morphing');
      buildLabelCandidates();
    });
  }

  // ---------------------------------------------------------------------------
  // Scenario state

  let scenario = null;
  let stepIndex = 0;
  let current = { ...DEFAULTS };
  let overrides = {}; // keyboard toggles (labels, rivers, grid, style)

  function computeState(sc, idx) {
    const s = { ...DEFAULTS };
    for (const k of Object.keys(DEFAULTS)) if (k in sc) s[k] = sc[k];
    for (let i = 0; i <= idx; i++) {
      const step = sc.steps[i];
      if (step.clear) for (const k of step.clear === true ? ACCUM : [].concat(step.clear)) s[k] = [];
      for (const k of Object.keys(step)) {
        if (PER_STEP.includes(k)) continue;
        if (ACCUM.includes(k)) {
          s[k] = [...s[k], ...[].concat(step[k]).map((x, j) => ({ ...x, _born: i, _key: `${i}:${k}:${j}` }))];
        } else s[k] = step[k];
      }
    }
    for (const k of ACCUM) s[k] = s[k].map((x) => ({ ...x, _past: x._born < idx }));
    const step = sc.steps[idx];
    for (const k of PER_STEP) s[k] = step[k];
    return s;
  }

  function checkStep(sc, idx) {
    const where = `"${sc.id}" step ${idx + 1}`;
    for (const k of Object.keys(sc.steps[idx])) if (!KNOWN.has(k)) warn(`Unknown key "${k}" in ${where}`);
  }

  // ---------------------------------------------------------------------------
  // Render a step

  function render(animated, forward = animated) {
    const s = { ...computeState(scenario, stepIndex), ...overrides };
    const prev = current;
    current = s;
    checkStep(scenario, stepIndex);
    endPresses = 0;

    // Style
    document.body.className = document.body.className.replace(/\bstyle-\S+/g, '').trim();
    document.body.classList.add(`style-${s.style}`);
    document.body.classList.toggle('has-history', !!s.history);
    document.body.classList.toggle('no-borders', !s.borders);
    document.body.classList.toggle('no-states', !s.showStates);

    // Projection: a centre or frame change re-fits at once; a projection change morphs.
    const centreChanged = s.center !== proj.center || JSON.stringify(s.frame) !== JSON.stringify(proj.frame);
    if (centreChanged) { proj.center = s.center; proj.frame = s.frame; }
    const projChanged = s.projection !== (proj.b || proj.a);
    const morph = projChanged && animated && !centreChanged;
    if (!morph && (projChanged || centreChanged)) {
      stop(morphAnim);
      document.body.classList.remove('morphing');
      proj.a = s.projection; proj.b = null; proj.t = 0;
      if (!RAW[proj.a]) { warn(`Unknown projection "${proj.a}". Use: ${Object.keys(RAW).join(', ')}`); proj.a = 'equalEarth'; }
      fitProjection();
      redrawGeo();
    } else if (prev.graticule !== s.graticule) {
      graticulePath.attr('d', s.graticule ? path(graticule(s.graticule)) : null);
    }

    // Fills
    countryPaths
      .attr('class', (f) => (countryFill(f, s) ? 'hl' : null))
      .style('fill', (f) => countryFill(f, s) || null);
    statePaths
      .attr('class', (f) => (stateFill(f, s) ? 'hl' : null))
      .style('fill', (f) => stateFill(f, s) || null);
    validateNames(s);

    // Rivers
    const riverSet = Array.isArray(s.rivers) ? new Set(s.rivers) : null;
    Lg.rivers.style('display', s.rivers ? null : 'none');
    if (s.rivers && riverDirty) { riverPaths.attr('d', path); riverDirty = false; }
    riverPaths.attr('class', (f) => (riverSet && riverSet.has(f.properties.name) ? 'major' : null));

    // Deserts: true fills them all in sand; { 'Thar Desert': 'sand' } only the ones named.
    if (s.deserts && desertDirty) { desertPaths.attr('d', path); desertDirty = false; }
    desertPaths
      .attr('class', (f) => (desertFill(f, s) ? 'hl' : null))
      .style('fill', (f) => desertFill(f, s));

    renderHistory(s, animated);
    renderAreas(s);
    renderLines(s);
    renderGhosts(s, animated);
    renderNight(s, forward);
    updateRelief();

    // Pictures: open the side panel first, so the view is fitted to the space left.
    openStepMedia(s);

    // View (after a possible morph has been set up)
    if (morph) morphTo(s.projection, s.view, false);
    else flyTo(s.view, !animated || centreChanged || projChanged);

    renderArrows(s, forward);
    renderBars(s);
    const fk = stepKey(scenario, stepIndex);
    if (finding.key !== fk) finding = { key: fk, guesses: [], shown: false };
    renderFind(s);
    renderMarkers(withAnswer(s));
    renderLabels(s);
    renderKey(s);
    buildLabelCandidates();
    renderCaption(s);
    renderTimeline();
    renderMeanwhile();
    placeOverlay();
    if (!timer) timer = d3.timer(tick); // runs at least one frame
    // Markers pop in over half a second; place the region and state names again once they are full size,
    // so a name never lands on a marker that was still tiny when the names were first placed.
    clearTimeout(relabelTimer);
    relabelTimer = setTimeout(() => placeAutoLabels(), 650);
    showAddress();
    if (A.voices) A.voices.onStep(scenario, stepIndex, s);
    schedulePlay();
  }

  function countryFill(f, s) {
    const n = f.properties.name;
    if (s.countries && n in s.countries) return s.countries[n] === false ? null : paint(s.countries[n], PALETTE.saffron);
    if (s.continents && f.properties.continent in s.continents) return paint(s.continents[f.properties.continent], PALETTE.green);
    if (s.political === 'countries' || s.political === 'both') return POLITICAL[f._pc % POLITICAL.length];
    return null;
  }
  function stateFill(f, s) {
    const n = f.properties.name;
    if (s.states && n in s.states) return paint(s.states[n], PALETTE.saffron);
    if (s.political === 'states' || s.political === 'both') return POLITICAL[f._pc % POLITICAL.length];
    return null;
  }
  function desertFill(f, s) {
    if (s.deserts === true) return PALETTE.sand;
    const c = s.deserts && s.deserts[f.properties.name];
    return c ? paint(c, PALETTE.sand) : null;
  }

  function validateNames(s) {
    for (const n of Object.keys(s.countries || {})) if (!countryByName.has(n)) warn(`Unknown country "${n}". Check the spelling in README.md's name list.`);
    for (const n of Object.keys(s.states || {})) if (!stateByName.has(n)) warn(`Unknown state "${n}"`);
    for (const n of Object.keys(s.continents || {})) if (!continents.has(n)) warn(`Unknown continent "${n}". Use: ${[...continents].join(', ')}`);
    if (Array.isArray(s.rivers)) for (const n of s.rivers) if (!riverNames.has(n)) warn(`Unknown river "${n}"`);
    if (s.deserts && s.deserts !== true) for (const n of Object.keys(s.deserts)) {
      if (!desertNames.has(n)) warn(`Unknown desert "${n}". Names: ${[...desertNames].sort().join(', ')}`);
    }
  }

  // --- History: cross-fade from one year's borders to the next.
  let historyKey = null;
  function renderHistory(s, animated) {
    const layer = s.history ? historyLayer(s.history) : null;
    const key = layer ? layer.key : null;
    const colours = (s.history && s.history.colors) || {};
    const others = (s.history && s.history.others) || 'faint';
    const fillOf = (f) => {
      const c = colours[f.properties.name] ?? colours[f.properties.ruler];
      return c ? paint(c, PALETTE.red) : null;
    };
    if (key !== historyKey) {
      const old = Lg.history.selectAll('g.year');
      old.classed('leaving', true).transition().duration(animated ? 900 : 0).style('opacity', 0).remove();
      if (layer) {
        const g = Lg.history.append('g').attr('class', 'year').attr('data-key', key).style('opacity', 0);
        g.selectAll('path').data(layer.features).join('path').attr('d', path)
          .on('click', (ev, f) => toggleReveal(f.properties.name));
        g.transition().duration(animated ? 900 : 0).style('opacity', 1);
      }
      historyKey = key;
    }
    Lg.history.selectAll('g.year:not(.leaving) path')
      .attr('class', (f) => (fillOf(f) ? 'hl' : `other-${others}`))
      .style('fill', (f) => fillOf(f));
    if (layer) for (const n of Object.keys(colours)) {
      if (!layer.features.some((f) => f.properties.name === n || f.properties.ruler === n)) {
        warn(`"${n}" is not in the ${layer.year} borders. Names there: ${[...new Set(layer.features.map((f) => f.properties.name))].join(', ')}`);
      }
    }
  }

  // --- Lines of latitude/longitude and boxes
  function renderLines(s) {
    const lines = (s.lines || []).map((l, i) => {
      const pts = [];
      if (l.lat != null) for (let x = -180; x <= 180; x += 1) pts.push([Math.max(-179.999, Math.min(179.999, x)), l.lat]);
      else for (let y = -89; y <= 89; y += 1) pts.push([l.lon, y]);
      return { ...l, _key: `${i}:${l.lat}:${l.lon}`, _geom: { type: 'LineString', coordinates: pts } };
    });
    Lg.lines.selectAll('path').data(lines, (d) => d._key).join('path')
      .attr('d', (d) => path(d._geom))
      .style('stroke', (d) => paint(d.color, PALETTE.red))
      .style('stroke-dasharray', (d) => (d.dash ? '6 5' : null))
      .style('stroke-width', (d) => d.width || null);

    const boxes = (s.boxes || []).map((b, i) => {
      const [w, so, e, n] = b.bbox;
      const ring = [];
      for (let y = so; y <= n; y += 0.5) ring.push([w, y]);
      for (let x = w; x <= e; x += 0.5) ring.push([x, n]);
      for (let y = n; y >= so; y -= 0.5) ring.push([e, y]);
      for (let x = e; x >= w; x -= 0.5) ring.push([x, so]);
      return { ...b, _key: `${i}:${b.bbox}`, _geom: { type: 'LineString', coordinates: ring } };
    });
    Lg.boxes.selectAll('path').data(boxes, (d) => d._key).join('path')
      .attr('d', (d) => path(d._geom))
      .style('stroke', (d) => paint(d.color, PALETTE.blue));

    Lo['line-labels'].selectAll('text').data([...lines, ...boxes].filter((d) => d.label), (d) => d._key)
      .join('text').attr('class', 'lbl line-label').text((d) => d.label)
      .style('fill', (d) => paint(d.color, d.bbox ? PALETTE.blue : PALETTE.red));
  }

  // --- Ghosts: a country's true shape slid across the globe (like thetruesize.com).
  let ghosts = [];
  function renderGhosts(s, animated) {
    const keep = new Map(ghosts.map((g) => [g._key, g]));
    const next = [];
    for (const spec of s.ghosts || []) {
      const key = `${spec.country}->${spec.to}@${spec.turn || 0}`;
      if (keep.has(key)) { next.push(Object.assign(keep.get(key), spec)); keep.delete(key); continue; }
      const f = countryByName.get(spec.country);
      if (!f) { warn(`Unknown country "${spec.country}" in ghosts`); continue; }
      const geom = spec.part === 'all' ? f.geometry : largestPart(f.geometry);
      const from = d3.geoCentroid(geom);
      const to = place(spec.to, 'ghosts') || from;
      // It slides out from the country's real place, or with  from  (and  fromTurn) from where an
      // earlier step left it.
      const start = (spec.from && place(spec.from, 'ghosts')) || from;
      const g = { ...spec, _key: key, _geom: geom, _from: from, _start: start, _turn0: spec.from ? spec.fromTurn || 0 : 0, _to: to, _t: animated ? 0 : 1 };
      if (animated) {
        const interp = d3.geoInterpolate(start, to);
        g._interp = interp;
        g._anim = animate(spec.duration || 2800, (e) => { g._t = e; drawGhosts(); });
      }
      next.push(g);
    }
    for (const g of keep.values()) stop(g._anim);
    ghosts = next;
    Lg.ghosts.selectAll('path').data(ghosts, (d) => d._key).join('path')
      .style('fill', (d) => paint(d.color, PALETTE.blue))
      .style('fill-opacity', (d) => d.opacity ?? null)
      .style('stroke', (d) => paint(d.color, PALETTE.blue));
    drawGhosts();
  }
  function ghostCentre(g) {
    return g._t >= 1 ? g._to : (g._interp || d3.geoInterpolate(g._start, g._to))(g._t);
  }
  function drawGhosts() {
    Lg.ghosts.selectAll('path').attr('d', (g) => {
      const r1 = d3.geoRotation([-g._from[0], -g._from[1]]);
      const t = Math.min(1, g._t);
      const spin = d3.geoRotation([0, 0, g._turn0 + ((g.turn || 0) - g._turn0) * t]);
      const c = ghostCentre(g);
      const r2 = d3.geoRotation([-c[0], -c[1]]);
      return path(mapCoords(g._geom, (p) => r2.invert(spin(r1(p)))));
    });
  }
  function mapCoords(geometry, fn) {
    const walk = (c) => (typeof c[0] === 'number' ? fn(c) : c.map(walk));
    return { type: geometry.type, coordinates: walk(geometry.coordinates) };
  }

  // --- Day and night: the Earth's shadow for a date and time of day.
  //   night: { date: 'Jun 21', ist: 12 }   time in India, or  utc: 6.5
  //   night: 'now'                          the shadow at this moment
  //   turns: 1  spins a whole extra day on the way;  seconds: 8  sets how long the change takes.
  let sky = null; // what is drawn now: { day, utc, ... }; day counts from 1 January = 0
  let skyAnim = null, skyTimer = null;
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const mod = (x, n) => ((x % n) + n) % n;

  function parseNight(spec) {
    if (!spec) return null;
    const opts = typeof spec === 'object' ? spec : {};
    if (spec === true || spec === 'now' || opts.now) {
      const d = new Date();
      const day = (Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - Date.UTC(d.getUTCFullYear(), 0, 1)) / 864e5;
      return { ...opts, day, utc: d.getUTCHours() + d.getUTCMinutes() / 60, now: true };
    }
    let day = opts.day ?? 79; // 20 March
    if (opts.date) {
      const m = MONTHS.findIndex((n) => new RegExp(n.slice(0, 3), 'i').test(opts.date));
      const n = +(String(opts.date).match(/\d+/) || [1])[0];
      if (m < 0) warn(`Unknown date "${opts.date}" in night. Write it like 'Jun 21'.`);
      else day = MONTH_DAYS.slice(0, m).reduce((a, b) => a + b, 0) + n - 1;
    }
    const utc = opts.utc ?? (opts.ist != null ? opts.ist - 5.5 : 6.5);
    return { ...opts, day, utc: mod(utc, 24) };
  }

  // Where the Sun is straight overhead (with the equation of time, so it is right to a minute or two).
  function subsolar(k) {
    const decl = -23.44 * Math.cos((2 * Math.PI * (k.day + 10)) / 365);
    const B = (2 * Math.PI * (k.day - 81)) / 364;
    const eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
    return [mod(-15 * (k.utc - 12 + eot / 60) + 180, 360) - 180, decl];
  }

  const nightCircle = d3.geoCircle().precision(2);
  function drawNight() {
    let shapes = [];
    if (sky) {
      const [lon, lat] = subsolar(sky);
      const anti = [lon > 0 ? lon - 180 : lon + 180, -lat];
      // Night, then deeper night: twilight fades over the first 18° past the edge.
      shapes = [90, 84, 78, 72].map((r) => nightCircle.center(anti).radius(r)());
    }
    // Resample these few shapes, so where the shadow wraps round the map's edge it follows the curve.
    projection.precision(0.4);
    Lg.night.selectAll('path').data(shapes).join('path').attr('d', path);
    projection.precision(0);
    const text = sky && sky.clock !== false ? clockText(sky) : '';
    el('cap-clock').textContent = text;
    el('p-clock').textContent = text;
  }

  function timeText(h) {
    h = mod(h, 24);
    let hh = Math.floor(h), mm = Math.round((h - hh) * 60);
    if (mm === 60) { hh = (hh + 1) % 24; mm = 0; }
    if (hh === 12 && mm === 0) return '12 noon';
    if (hh === 0 && mm === 0) return '12 midnight';
    return `${hh % 12 || 12}:${String(mm).padStart(2, '0')} ${hh < 12 ? 'am' : 'pm'}`;
  }
  function dateText(day) {
    let d = Math.floor(mod(day, 365)), m = 0;
    while (d >= MONTH_DAYS[m]) d -= MONTH_DAYS[m++];
    return `${d + 1} ${MONTHS[m]}`;
  }
  function clockText(k) {
    const z = k.zone ?? 5.5;
    const local = mod(k.utc + z, 24);
    const day = k.day + (k.utc + z >= 24 ? 1 : 0);
    const where = k.zoneName || (z === 5.5 ? 'in India (IST)' : `at UTC${z >= 0 ? '+' : ''}${z}`);
    const utcText = `${String(Math.floor(k.utc)).padStart(2, '0')}:${String(Math.round((k.utc % 1) * 60) % 60).padStart(2, '0')} UTC`;
    return `☀ ${dateText(day)} · ${timeText(local)} ${where} · ${utcText}`;
  }
  // quiz: true hides the names of markers with an icon until each is clicked. A marker with  ask: 'Hampi'
  // shows that name and a ❓ instead, and its own icon and label only when clicked.
  const quizHidden = (d) => !!(pinQuiz() && d.icon && !revealed.has(`marker:${d._key}`));
  function markerText(d) {
    if (quizHidden(d)) return d.ask ?? '?';
    const name = d.label ?? (typeof d.at === 'string' ? d.at : '');
    return d.clock != null && sky ? `${name} ${timeText(sky.utc + d.clock)}` : name;
  }

  function renderNight(s, animated) {
    const target = parseNight(s.night);
    stop(skyAnim);
    clearInterval(skyTimer);
    document.body.classList.toggle('has-night', !!target);
    if (target && target.now) skyTimer = setInterval(() => { sky = parseNight(current.night); drawNight(); placeOverlay(); }, 30000);
    if (!target || !animated || !sky) { sky = target; drawNight(); return; }
    // Time only runs forward; the date takes the short way round the year.
    const from = sky;
    const dh = mod(target.utc - from.utc, 24) + 24 * (target.turns || 0);
    let dd = mod(target.day - from.day, 365);
    if (dd > 182.5) dd -= 365;
    if (!dh && !dd) { sky = target; drawNight(); return; }
    const seconds = target.seconds ?? Math.min(9, 1.2 + dh / 5 + Math.abs(dd) / 80);
    skyAnim = animate(seconds * 1000, (e, k) => {
      const t = target.turns ? k : e; // a whole-day spin runs at a steady speed
      sky = { ...target, day: from.day + dd * t, utc: mod(from.utc + dh * t, 24) };
      drawNight();
    }, () => { sky = target; drawNight(); });
  }

  // --- Arrows (draw themselves in), markers and free labels
  const arrowProgress = new Map();
  function renderArrows(s, animated) {
    const arrows = s.arrows.map((a) => {
      // route: 'silk-road' takes a named route from data/routes.js; the arrow's own keys win.
      if (a.route) {
        const r = A.routes && A.routes[a.route];
        if (!r) warn(`Unknown route "${a.route}". Routes: ${Object.keys(A.routes || {}).sort().join(', ')}`);
        a = { ...(r || {}), ...a };
      }
      const pts = [a.from, ...(a.via || []), a.to].map((p) => place(p, 'an arrow')).filter(Boolean);
      return { ...a, _pts: pts };
    }).filter((a) => a._pts.length >= 2);
    for (const a of arrows) {
      if (a._born === stepIndex && animated) {
        arrowProgress.set(a._key, 0);
        // seconds / after are the friendly spellings of duration / delay (which are in milliseconds).
        const dur = a.seconds ? a.seconds * 1000 : a.duration || 2200;
        const delay = a.after != null ? a.after * 1000 : a.delay || 0;
        animate(dur + delay, (e, k) => {
          const raw = Math.max(0, (k * (dur + delay) - delay) / dur);
          arrowProgress.set(a._key, d3.easeCubicInOut(Math.min(1, raw)));
        });
      } else arrowProgress.set(a._key, 1);
    }
    const sel = Lo.arrows.selectAll('g.arrow').data(arrows, (d) => d._key).join((enter) => {
      const g = enter.append('g').attr('class', 'arrow');
      g.append('path').attr('class', 'arrow-line');
      g.append('path').attr('class', 'arrow-head');
      g.append('text').attr('class', 'lbl arrow-label');
      g.append('text').attr('class', 'arrow-token');
      return g;
    });
    sel.classed('past', (d) => d._past)
      .classed('flow', (d) => !!d.flow)
      .classed('dashed', (d) => !!d.dash)
      .classed('no-head', (d) => d.head === false)
      .style('--c', (d) => paint(d.color, PALETTE.red));
    sel.select('.arrow-line').style('stroke-width', (d) => (d.width ? `${d.width}px` : null))
      .style('stroke-dasharray', null);
    sel.select('.arrow-label').text((d) => d.label || '');
    sel.select('.arrow-token').text((d) => d.token || '');
  }


  // --- The icon library (data/icons.js): icon: 'rock.fire' names a picture by its meaning.
  const ICON_ID = /^[a-z]+\.[a-z0-9-]+$/;
  function iconFile(icon) {
    if (typeof icon !== 'string' || !ICON_ID.test(icon)) return icon;
    const entry = A.icons && A.icons[icon];
    if (entry) return entry.file;
    warn(`Unknown icon "${icon}". Open icons/index.html to see the library.`);
    return null;
  }
  const iconLabel = (id) => (A.icons && A.icons[id] && A.icons[id].label) || null;

  // --- Scripts that are fetched only when a step needs them (data/geology.js).
  const loading = {};
  function loadScript(src) {
    if (!loading[src]) {
      loading[src] = new Promise((resolve, reject) => {
        const tag = document.createElement('script');
        tag.src = src;
        tag.onload = resolve;
        tag.onerror = () => reject(new Error(`Could not load ${src}`));
        document.head.appendChild(tag);
      });
    }
    return loading[src];
  }

  // --- Areas: shade states, countries, a drawn shape, or what the ground is made of.
  //   areas: [{ states: ['Assam', 'Meghalaya'], color: 'green', label: 'Seven Sisters' },
  //           { countries: ['Nepal', 'Bhutan'], color: 'purple' },
  //           { polygon: [[lon, lat], ...], color: 'sand', label: 'Thar', opacity: 0.4 }]
  //   geology: true  shades the rock under South Asia: fire, water, squeezed and river mud;
  //   geology: { fire: 'red', mud: false }  changes a colour or leaves a kind out;
  //   geology: { within: ['India'] }  shades only inside those countries (the default: South Asia).
  const GEOLOGY_WITHIN = ['India', 'Pakistan', 'Nepal', 'Bhutan', 'Bangladesh', 'Sri Lanka'];
  const GEOLOGY = {
    fire: { color: '#d4593a', label: 'fire rock', icon: 'rock.fire' },
    water: { color: '#4f8fcf', label: 'water rock', icon: 'rock.water' },
    squeezed: { color: '#9a6cc4', label: 'squeezed rock', icon: 'rock.squeezed' },
    mud: { color: '#d8c27e', label: 'river mud and sand', icon: null },
  };
  function geologyColours(spec) {
    const out = {};
    for (const [k, v] of Object.entries(GEOLOGY)) {
      const c = spec && typeof spec === 'object' && k in spec ? spec[k] : v.color;
      if (c !== false) out[k] = paint(c, v.color);
    }
    return out;
  }
  function areaFeatures(s) {
    const items = [];
    if (s.geology) {
      if (!A.data.geology) {
        loadScript('data/geology.js').then(() => { if (current.geology) { renderAreas(current); renderKey(current); } })
          .catch(() => warn('geology needs data/geology.js (node tools/build-geology.mjs makes it).'));
      } else {
        if (!geo.geology) geo.geology = topojson.feature(A.data.geology, A.data.geology.objects.geology).features;
        // Stop at country borders rather than at the data's rectangle.
        const within = (s.geology && s.geology.within) || GEOLOGY_WITHIN;
        geologyClip.selectAll('path').data([].concat(within).map((n) => countryByName.get(n)).filter(Boolean)).join('path').attr('d', path);
        const cols = geologyColours(s.geology);
        geo.geology.forEach((f, i) => {
          const c = cols[f.properties.kind];
          if (c) items.push({ key: `geology:${i}`, geom: f, color: c, opacity: 0.55, cls: 'geology' });
        });
      }
    }
    [].concat(s.areas || []).forEach((a, i) => {
      const geoms = [];
      for (const n of [].concat(a.states || [])) {
        const f = geo.states.find((x) => x.properties.name === n);
        if (f) geoms.push(f); else warn(`Unknown state "${n}" in an area.`);
      }
      for (const n of [].concat(a.countries || [])) {
        const f = countryByName.get(n);
        if (f) geoms.push(f); else warn(`Unknown country "${n}" in an area.`);
      }
      if (a.polygon) {
        // Closed, and wound the way d3 expects (small area = the inside).
        const ring = a.polygon.map((p) => place(p, 'an area')).filter(Boolean);
        if (ring.length > 2) {
          if (ring[0] !== ring[ring.length - 1]) ring.push(ring[0]);
          let poly = { type: 'Feature', geometry: { type: 'Polygon', coordinates: [ring] } };
          if (d3.geoArea(poly) > 2 * Math.PI) poly = { type: 'Feature', geometry: { type: 'Polygon', coordinates: [ring.slice().reverse()] } };
          geoms.push(poly);
        }
      }
      geoms.forEach((g, j) => items.push({ key: `area:${i}:${j}`, geom: g, color: paint(a.color, PALETTE.green), opacity: a.opacity ?? 0.45, cls: a.dashed ? 'dashed' : '' }));
    });
    return items;
  }
  const geologyClip = svg.append('defs').append('clipPath').attr('id', 'geology-clip');
  const gGeology = Lg.areas.append('g').attr('class', 'geology').attr('clip-path', 'url(#geology-clip)');
  const gShapes = Lg.areas.append('g').attr('class', 'shapes');
  function renderAreas(s) {
    const items = areaFeatures(s);
    for (const [g, want] of [[gGeology, true], [gShapes, false]]) {
      g.selectAll('path').data(items.filter((d) => (d.cls === 'geology') === want), (d) => d.key).join('path')
        .attr('class', (d) => d.cls || null)
        .attr('d', (d) => path(d.geom))
        .style('fill', (d) => d.color)
        .style('stroke', (d) => (d.cls === 'geology' ? d.color : null)) // hides hairline seams between pieces
        .style('fill-opacity', (d) => d.opacity)
        .style('stroke-opacity', (d) => (d.cls === 'geology' ? d.opacity : null));
    }
    if (!s.geology) geologyClip.selectAll('path').remove();
  }
  // Area names, placed like free labels in the middle of their shapes.
  function areaLabels(s) {
    return [].concat(s.areas || []).map((a, i) => {
      if (!a.label) return null;
      const fs = [];
      for (const n of [].concat(a.states || [])) { const f = geo.states.find((x) => x.properties.name === n); if (f) fs.push(f); }
      for (const n of [].concat(a.countries || [])) { const f = countryByName.get(n); if (f) fs.push(f); }
      if (a.polygon) fs.push({ type: 'Feature', geometry: { type: 'MultiPoint', coordinates: a.polygon.map((p) => place(p)).filter(Boolean) } });
      if (!fs.length) return null;
      const at = a.labelAt ? place(a.labelAt) : d3.geoCentroid({ type: 'FeatureCollection', features: fs });
      return { at, text: a.label, style: 'region', color: a.labelColor || a.color, size: a.labelSize, _key: `area-label:${i}` };
    }).filter(Boolean);
  }

  // --- The key: key: true lists the step's icons (and the rock colours under geology: true);
  //   key: [{ icon: 'rock.fire', label: 'fire rock' }, { color: 'green', label: 'forest' }] or { title, items }.
  function keyItems(s) {
    if (!s.key) return [];
    if (Array.isArray(s.key) || s.key.items) return [].concat(s.key.items || s.key);
    const items = [];
    const seen = new Set();
    for (const m of s.markers) {
      const id = m.icon;
      if (!id || seen.has(id)) continue;
      const lib = typeof id === 'string' && ICON_ID.test(id);
      if (!lib) continue; // emoji and photos explain themselves
      seen.add(id);
      items.push({ icon: id, label: iconLabel(id) || id });
    }
    if (s.geology && A.data.geology) {
      // The rock colours carry their own icons, so the same icons from the markers aren't listed twice.
      const cols = geologyColours(s.geology);
      const rockIcons = new Set(Object.values(GEOLOGY).map((g) => g.icon));
      for (let i = items.length - 1; i >= 0; i--) if (rockIcons.has(items[i].icon)) items.splice(i, 1);
      for (const [k, c] of Object.entries(cols)) items.push({ color: c, label: GEOLOGY[k].label, icon: GEOLOGY[k].icon });
    }
    for (const a of [].concat(s.areas || [])) if (a.label && a.key !== false) items.push({ color: paint(a.color, PALETTE.green), label: a.label });
    return items;
  }
  function renderKey(s) {
    const box = d3.select('#map-key');
    const items = keyItems(s);
    box.attr('hidden', items.length ? null : '');
    box.select('.key-title').text((s.key && s.key.title) || 'Key');
    const rows = box.select('.key-items').selectAll('li').data(items).join('li').html('');
    rows.each(function (d) {
      const li = d3.select(this);
      if (d.color) li.append('span').attr('class', 'key-swatch').style('background', paint(d.color, d.color));
      const f = d.icon && iconFile(d.icon);
      if (f && /\.(png|svg|jpe?g|webp)$/i.test(f)) li.append('img').attr('class', 'key-icon').attr('src', f).attr('alt', '');
      else if (d.icon && !ICON_ID.test(d.icon)) li.append('span').attr('class', 'key-emoji').text(d.icon);
      li.append('span').attr('class', 'key-label').text(d.label || '');
    });
  }

  // --- Bars on the map: bars: { values: { Punjab: 12, 'West Bengal': 15 }, unit: 'Mt', color: 'gold' }
  function renderBars(s) {
    const b = s.bars;
    const vals = b ? Object.entries(b.values || {}) : [];
    const max = b && (b.max || Math.max(...vals.map(([, v]) => v), 0));
    const data = vals.map(([n, v]) => ({ n, v, _at: place(n, 'bars'), _key: `bar:${n}` })).filter((d) => d._at);
    const tall = U * ((b && b.height) || 6);
    const w = U * 1.1;
    const sel = Lo.bars.selectAll('g.bar').data(data, (d) => d._key).join((enter) => {
      const g = enter.append('g').attr('class', 'bar');
      g.append('rect');
      g.append('text').attr('class', 'lbl bar-value');
      return g;
    });
    sel.select('rect')
      .attr('x', -w / 2).attr('width', w)
      .attr('y', (d) => -(max ? (d.v / max) * tall : 0)).attr('height', (d) => (max ? (d.v / max) * tall : 0))
      .style('fill', paint(b && b.color, PALETTE.gold));
    sel.select('.bar-value')
      .attr('y', (d) => -(max ? (d.v / max) * tall : 0) - U * 0.35)
      .text((d) => `${d.v.toLocaleString('en-IN')}${b && b.unit ? ` ${b.unit}` : ''}`);
  }

  // --- Markers that would overlap are moved apart, with a thin line back to their place.
  //   declutter: 'pictures' (the default) moves picture icons; true moves every icon; false none.
  //   A marker's own  nudge: [right, down]  (in label heights) is used as given.
  function iconBox(d) {
    if (isImageIcon(d.icon)) return U * 2 * (iconHalf(d) + (isPhotoIcon(d.icon) ? 0.18 : 0));
    return d.icon ? U * 1.6 : 0;
  }
  function layoutMarkers() {
    const nodes = [];
    const mode = current.declutter;
    Lo.markers.selectAll('g.marker').each(function (d) {
      const p = toScreen(d._at);
      if (!p) return;
      const box = iconBox(d);
      const auto = !d.nudge && box && (mode === true || (mode === 'pictures' && isImageIcon(d.icon)));
      nodes.push({ d, el: this, x: p[0], y: p[1], ox: d.nudge ? d.nudge[0] * U : 0, oy: d.nudge ? d.nudge[1] * U : 0, box, auto });
    });
    const movable = nodes.filter((n) => n.auto);
    if (movable.length && nodes.length > 1) {
      const gap = U * 0.4;
      for (let iter = 0; iter < 40; iter++) {
        let moved = false;
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const a = nodes[i], b = nodes[j];
            if (!a.box || !b.box || (!a.auto && !b.auto)) continue;
            const ax = a.x + a.ox, ay = a.y + a.oy, bx = b.x + b.ox, by = b.y + b.oy;
            const need = (a.box + b.box) / 2 + gap;
            const dx = bx - ax, dy = by - ay;
            const ovx = need - Math.abs(dx), ovy = need - Math.abs(dy);
            if (ovx <= 0 || ovy <= 0) continue;
            moved = true;
            // Push along the shorter way out, split between the two (all to one if the other is fixed).
            const share = a.auto && b.auto ? 0.5 : 1;
            if (ovx < ovy) {
              const sgn = dx >= 0 ? 1 : -1;
              if (a.auto) a.ox -= sgn * ovx * share;
              if (b.auto) b.ox += sgn * ovx * share;
            } else {
              const sgn = dy >= 0 ? 1 : -1;
              if (a.auto) a.oy -= sgn * ovy * share;
              if (b.auto) b.oy += sgn * ovy * share;
            }
          }
        }
        if (!moved) break;
      }
    }
    for (const n of nodes) {
      const off = Math.hypot(n.ox, n.oy) > 1;
      const g = d3.select(n.el);
      g.select('.body').attr('transform', off ? `translate(${n.ox},${n.oy})` : null);
      g.select('.leader').attr('x2', n.ox).attr('y2', n.oy).attr('display', off ? null : 'none');
      g.select('.leader-dot').attr('r', off ? U * 0.22 : 0);
    }
  }

  const isImageIcon = (icon) => typeof icon === 'string' && /\.(png|svg|jpe?g|webp)$/i.test(icon);
  const isPhotoIcon = (icon) => typeof icon === 'string' && /\.(jpe?g|webp)$/i.test(icon);
  // Half the width of a picture icon, in U. iconSize sets the whole width (default 2.1, a photo 3.6).
  const iconHalf = (d) => (d.iconSize || (isPhotoIcon(d.icon) ? 3.6 : 2.1)) / 2;

  function renderMarkers(s) {
    const markers = s.markers.map((m) => {
      const icon = m.ask != null && quizHidden(m) ? 'idea.question' : m.icon;
      return { ...m, icon: iconFile(icon), _iconId: icon, _at: place(m.at, `marker "${m.label || ''}"`) };
    })
      .filter((m) => m._at);
    const sel = Lo.markers.selectAll('g.marker').data(markers, (d) => d._key).join((enter) => {
      const g = enter.append('g').attr('class', 'marker');
      const inner = g.append('g').attr('class', 'pop');
      inner.append('line').attr('class', 'leader');
      inner.append('circle').attr('class', 'leader-dot');
      const body = inner.append('g').attr('class', 'body');
      body.append('circle').attr('class', 'ring');
      body.append('circle');
      body.append('text').attr('class', 'icon');
      body.append('rect').attr('class', 'icon-frame');
      body.append('image').attr('class', 'icon-img');
      body.append('text').attr('class', 'lbl marker-label');
      const badge = inner.append('g').attr('class', 'voice-badge');
      badge.append('circle');
      const speaker = badge.append('g').attr('class', 'voice-icon');   // drawn in a 24 by 24 box
      speaker.append('path').attr('d', 'M3 9h4l5-4v14l-5-4H3z');
      speaker.append('path').attr('class', 'wave').attr('d', 'M15.5 8.5a5 5 0 0 1 0 7M18 5.5a9 9 0 0 1 0 13');
      return g;
    });
    // after: 2  pops a marker in two seconds after the step opens, so markers can appear one at a time.
    sel.select('.pop').style('animation-delay', (d) => (d.after && !d._past ? `${d.after}s` : null));
    // A marker with a voice recording (js/voices.js) plays it when clicked, and opens its pictures too.
    const voice = (d) => !!(A.voices && A.voices.hasMarker(d));
    sel.classed('past', (d) => d._past)
      .classed('has-media', (d) => !!d.media)
      .classed('has-voice', voice)
      .classed('quiz', (d) => quizHidden(d))
      .on('click', (ev, d) => {
        if (quizHidden(d)) {
          ev.stopPropagation();
          revealed.add(`marker:${d._key}`);
          renderMarkers(withAnswer(current));
          placeOverlay();
          return;
        }
        if (voice(d)) { ev.stopPropagation(); A.voices.playMarker(d); }
        if (d.media) { ev.stopPropagation(); openMarkerMedia(d); }
      });
    // The 🔊 badge sits on the side away from the label.
    sel.select('.voice-badge').attr('transform', (d) => {
      const off = d.icon ? U * 1.35 : U * 1.05;
      return d.side === 'left' ? `translate(${off},${-off * 0.45})` : `translate(${-off},${-off * 0.45})`;
    });
    sel.select('.voice-badge circle').attr('r', U * 0.78);
    sel.select('.voice-badge .voice-icon').attr('transform', `translate(${-U * 0.52},${-U * 0.5}) scale(${(U * 1.0) / 24})`);
    // The ring: a marker with pictures glows to say "click me", and so does a quiz pin until it is answered.
    sel.select('circle.ring').attr('r', (d) => {
      if (!(d.media || quizHidden(d)) || isPhotoIcon(d.icon)) return 0;
      return U * (isImageIcon(d.icon) ? iconHalf(d) + 0.25 : d.icon ? 1.15 : 0.85);
    });
    sel.select('.body > circle:not(.ring)')
      .attr('r', (d) => (d.icon ? 0 : d.kind === 'capital' ? U * 0.42 : U * 0.3))
      .attr('class', (d) => `dot ${d.kind || 'city'}`)
      .style('fill', (d) => paint(d.color, null));
    // An icon is an emoji, or a picture when it names an image file ('media/rocks-and-gems/icon-fire.png').
    // A photo (.jpg) is cut to a square with a white frame, so it reads as a small picture on the map.
    sel.select('.icon').text((d) => (isImageIcon(d.icon) ? '' : d.icon || '')).style('font-size', `${U * 1.5}px`);
    sel.select('.icon-img')
      .attr('href', (d) => (isImageIcon(d.icon) ? d.icon : null))
      .attr('display', (d) => (isImageIcon(d.icon) ? null : 'none'))
      .attr('preserveAspectRatio', (d) => (isPhotoIcon(d.icon) ? 'xMidYMid slice' : null))
      .attr('x', (d) => -U * iconHalf(d)).attr('y', (d) => -U * iconHalf(d))
      .attr('width', (d) => U * 2 * iconHalf(d)).attr('height', (d) => U * 2 * iconHalf(d));
    const frame = 0.18;
    sel.select('.icon-frame')
      .attr('display', (d) => (isPhotoIcon(d.icon) ? null : 'none'))
      .attr('x', (d) => -U * (iconHalf(d) + frame)).attr('y', (d) => -U * (iconHalf(d) + frame))
      .attr('width', (d) => U * 2 * (iconHalf(d) + frame)).attr('height', (d) => U * 2 * (iconHalf(d) + frame))
      .attr('rx', U * 0.35);
    sel.select('.marker-label').text(markerText)
      .style('cursor', (d) => (quizHidden(d) ? 'pointer' : null))
      .attr('text-anchor', (d) => (d.side === 'left' ? 'end' : d.side === 'above' || d.side === 'below' ? 'middle' : 'start'))
      .attr('x', (d) => {
        const off = isImageIcon(d.icon) ? U * (iconHalf(d) + (isPhotoIcon(d.icon) ? frame + 0.3 : 0.15)) : d.icon ? U * 1.0 : U * 0.65;
        return d.side === 'left' ? -off : d.side === 'above' || d.side === 'below' ? 0 : off;
      })
      .attr('y', (d) => {
        if (isImageIcon(d.icon)) {
          const h = iconHalf(d) + (isPhotoIcon(d.icon) ? frame : 0);
          return d.side === 'above' ? -U * (h + 0.3) : d.side === 'below' ? U * (h + 0.9) : U * 0.35;
        }
        return d.side === 'above' ? -U * (d.icon ? 1.1 : 0.7) : d.side === 'below' ? U * (d.icon ? 1.7 : 1.3) : U * 0.35;
      });
  }

  function renderLabels(s) {
    const labels = [...s.labels, ...areaLabels(s)].map((l) => ({ ...l, _at: l.at && Array.isArray(l.at) ? l.at : place(l.at || l.text, 'a label') }))
      .filter((l) => l._at);
    Lo.labels.selectAll('text').data(labels, (d) => d._key).join('text')
      .attr('class', (d) => `lbl free-label ${d.style || ''}`)
      .classed('past', (d) => d._past)
      .text((d) => d.text)
      .style('font-size', (d) => `${U * ({ small: 0.85, big: 1.6, huge: 2.4 }[d.size] || (typeof d.size === 'number' ? d.size : 1.15))}px`)
      .style('fill', (d) => paint(d.color, null));
  }

  // --- Automatic labels for countries, states, history regions and rivers.
  let labelCandidates = [];
  function buildLabelCandidates() {
    const s = current;
    if (!s) return;
    const out = [];
    const want = (setting, name) => setting === true || (Array.isArray(setting) && setting.includes(name));
    const hide = overrides.hideLabels;
    if (!s.history) {
      for (const f of geo.countries) {
        const n = f.properties.name;
        const hl = s.countries && n in s.countries;
        const forced = revealed.has(n) || (hl && s.highlightLabels) || (Array.isArray(s.countryLabels) && s.countryLabels.includes(n));
        if (!forced && !want(s.countryLabels, n)) continue;
        if (hide && !revealed.has(n)) continue;
        out.push({ key: `c:${n}`, text: shortName(n), f, forced, prio: (forced ? 2e9 : 0) + sphereArea(f), cls: 'country-label' });
      }
    }
    if (s.showStates) {
      for (const f of geo.states) {
        const n = f.properties.name;
        const hl = s.states && n in s.states;
        const forced = revealed.has(n) || (hl && s.highlightLabels) || (Array.isArray(s.stateLabels) && s.stateLabels.includes(n));
        if (!forced && !want(s.stateLabels, n)) continue;
        if (hide && !revealed.has(n)) continue;
        out.push({ key: `s:${n}`, text: shortName(n), f, forced, prio: (forced ? 2e9 : 0) + sphereArea(f), cls: 'state-label' });
      }
    }
    const layer = s.history && historyLayer(s.history);
    if (layer) {
      const colours = s.history.colors || {};
      for (const f of layer.features) {
        const n = f.properties.name;
        const hl = (n in colours || f.properties.ruler in colours) && s.highlightLabels;
        const all = s.history.labels === 'all';
        if (!(hl || all || revealed.has(n)) || (hide && !revealed.has(n))) continue;
        if (!f._labelAt) continue;
        const text = (s.history.names && s.history.names[n]) || n;
        out.push({ key: `h:${layer.year}:${n}`, text, at: f._labelAt, forced: hl || revealed.has(n), prio: (hl ? 2e9 : 0) + d3.geoArea(f), cls: hl ? 'history-label hl' : 'history-label' });
      }
    }
    if (Array.isArray(s.rivers) && !hide) {
      for (const f of geo.rivers) {
        if (!s.rivers.includes(f.properties.name)) continue;
        out.push({ key: `r:${f.properties.name}`, text: f.properties.name, at: riverLabelPoint(f), forced: true, prio: 1e9, cls: 'river-label' });
      }
    }
    labelCandidates = out.sort((a, b) => b.prio - a.prio);
  }
  const sphereArea = (f) => (f._area ??= d3.geoArea(f));
  function riverLabelPoint(f) {
    if (f._labelAt) return f._labelAt;
    const g = f.geometry;
    const lines = g.type === 'MultiLineString' ? g.coordinates : [g.coordinates];
    let best = lines[0];
    for (const l of lines) if (d3.geoLength({ type: 'LineString', coordinates: l }) > d3.geoLength({ type: 'LineString', coordinates: best })) best = l;
    f._labelAt = best[Math.floor(best.length * 0.45)];
    return f._labelAt;
  }

  // ---------------------------------------------------------------------------
  // Overlay placement, every frame.

  let U = 18; // the base text size in pixels, set from the screen size
  const toScreen = (lonlat) => {
    const p = projection(lonlat);
    return p ? [p[0] * T.k + T.x, p[1] * T.k + T.y] : null;
  };
  const fromScreen = (p) => (projection.invert ? projection.invert([(p[0] - T.x) / T.k, (p[1] - T.y) / T.k]) : null);
  const fromProjected = (p) => [p[0] * T.k + T.x, p[1] * T.k + T.y];
  const textWidth = (text, size) => text.length * size * 0.56;

  function placeOverlay() {
    // Lines and boxes: labels at the left edge (latitudes) or top (longitudes).
    Lo['line-labels'].selectAll('text').each(function (d) {
      let pos = null;
      if (d.bbox) {
        pos = toScreen([d.bbox[0], d.bbox[3]]);
        if (pos) pos = [pos[0] + 6, pos[1] - 8];
      } else if (d.lat != null) {
        let best = null;
        for (let x = -180; x <= 180; x += 2) {
          const p = toScreen([x, d.lat]);
          if (p && p[0] >= 8 && p[0] < W && (!best || p[0] < best[0])) best = p;
        }
        pos = best && [Math.max(best[0], 8), best[1] - 8];
      } else {
        let best = null;
        for (let y = 88; y >= -88; y -= 1) {
          const p = toScreen([d.lon, y]);
          if (p && p[1] >= U * 2.2 && p[1] < H) { best = p; break; }
        }
        pos = best && [best[0] + 6, best[1] + U];
      }
      d3.select(this).attr('display', pos ? null : 'none').attr('x', pos ? pos[0] : 0).attr('y', pos ? pos[1] : 0);
    });

    // Arrows
    Lo.arrows.selectAll('g.arrow').each(function (d) {
      const pts = d._pts.map(toScreen);
      const g = d3.select(this);
      const line = g.select('.arrow-line');
      let dStr;
      if (pts.length === 2) {
        const [a, b] = pts;
        const dx = b[0] - a[0], dy = b[1] - a[1];
        const curve = d.curve ?? 0.18;
        const c = [(a[0] + b[0]) / 2 - dy * curve, (a[1] + b[1]) / 2 + dx * curve];
        dStr = `M${a}Q${c} ${b}`;
      } else dStr = d3.line().curve(d3.curveCatmullRom.alpha(0.5))(pts);
      line.attr('d', dStr);
      const node = line.node();
      const len = node.getTotalLength();
      const p = arrowProgress.get(d._key) ?? 1;
      line.style('stroke-dasharray', p >= 1 ? null : `${len * p} ${len + 20}`);
      g.classed('drawing', p < 1);
      const at = node.getPointAtLength(len * p);
      const back = node.getPointAtLength(Math.max(0, len * p - 3));
      const ang = (Math.atan2(at.y - back.y, at.x - back.x) * 180) / Math.PI;
      const s = U * 0.55 + (d.width || 4) * 1.2;
      g.select('.arrow-head')
        .attr('d', `M0,0L${-s * 1.5},${-s * 0.75}L${-s * 1.1},0L${-s * 1.5},${s * 0.75}Z`)
        .attr('transform', `translate(${at.x},${at.y}) rotate(${ang})`)
        .attr('display', p > 0.02 ? null : 'none');
      const mid = node.getPointAtLength(len * (d.labelAt ?? 0.5));
      g.select('.arrow-label').attr('x', mid.x).attr('y', mid.y - U * 0.6).attr('opacity', p > (d.labelAt ?? 0.5) ? 1 : 0);
      g.select('.arrow-token').attr('x', at.x).attr('y', at.y - U * 0.5)
        .style('font-size', `${U * 1.7}px`).attr('display', d.token && !d._past ? null : 'none');
    });

    // Markers and free labels
    Lo.markers.selectAll('g.marker').attr('transform', (d) => {
      const p = toScreen(d._at);
      return p ? `translate(${p})` : 'translate(-999,-999)';
    });
    if (sky) Lo.markers.selectAll('g.marker').filter((d) => d.clock != null).select('.marker-label').text(markerText);
    placeFind();
    layoutMarkers();
    Lo.bars.selectAll('g.bar').attr('transform', (d) => {
      const p = toScreen(d._at);
      return p ? `translate(${p})` : 'translate(-999,-999)';
    });
    Lo.labels.selectAll('text').each(function (d) {
      const p = toScreen(d._at);
      d3.select(this).attr('x', p ? p[0] : -999).attr('y', p ? p[1] : -999)
        .attr('transform', p && d.angle ? `rotate(${d.angle},${p[0]},${p[1]})` : null);
    });

    // The Sun, straight overhead
    const sunAt = sky && sky.sun !== false ? toScreen(subsolar(sky)) : null;
    Lo.sun.selectAll('text').data(sunAt ? [sunAt] : []).join('text')
      .attr('class', 'sun-icon').text('☀')
      .attr('x', (d) => d[0]).attr('y', (d) => d[1]).style('font-size', `${U * 2.2}px`);

    // Ghost labels
    const ghostLabels = ghosts.filter((g) => g.label).map((g) => ({ g, p: toScreen(ghostCentre(g)) }));
    Lo['ghost-labels'].selectAll('text').data(ghostLabels, (d) => d.g._key).join('text')
      .attr('class', 'lbl ghost-label').text((d) => d.g.label)
      .attr('x', (d) => d.p[0]).attr('y', (d) => d.p[1])
      .style('fill', (d) => paint(d.g.color, PALETTE.blue));

    placeAutoLabels();
  }

  function placeAutoLabels() {
    // Keep clear of marker, arrow and free labels, which are placed first.
    const placed = [];
    for (const n of document.querySelectorAll('.markers .marker-label, .markers .icon, .markers .icon-img:not([display]), .markers .icon-frame:not([display]), .arrow-label, .free-label')) {
      const r = n.getBoundingClientRect();
      if (r.width && r.height) placed.push([r.left, r.top, r.right, r.bottom]);
    }
    const shown = [];
    for (const c of labelCandidates) {
      const size = c.cls.startsWith('state') ? U * 0.78 : c.cls.startsWith('river') ? U * 0.8 : U * 0.92;
      const p = c.f ? projected(c.f)._p && fromProjected(c.f._p) : toScreen(c.at);
      if (!p || p[0] < 0 || p[0] > W || p[1] < 0 || p[1] > H) continue;
      const tw = textWidth(c.text, size);
      if (!c.forced && c.f) {
        const b = boundsCached(c.f);
        const bw = (b[1][0] - b[0][0]) * T.k;
        const bh = (b[1][1] - b[0][1]) * T.k;
        if (bw < tw * 0.85 || bh < size * 0.9) continue;
      }
      // Labels that must show try a few nearby spots before giving up.
      const offsets = c.forced
        ? [[0, 0], [0, size * 1.1], [0, -size * 1.1], [tw * 0.4, size * 0.6], [-tw * 0.4, size * 0.6],
          [0, size * 2.2], [0, -size * 2.2], [-tw * 0.6, -size * 1.1], [tw * 0.6, -size * 1.1]]
        : [[0, 0]];
      let spot = null;
      for (const [dx, dy] of offsets) {
        const x = p[0] + dx, y = p[1] + dy;
        const box = [x - tw / 2 - 2, y - size * 0.8, x + tw / 2 + 2, y + size * 0.3];
        if (!placed.some((q) => box[0] < q[2] && box[2] > q[0] && box[1] < q[3] && box[3] > q[1])) { spot = { x, y, box }; break; }
      }
      if (!spot) continue;
      placed.push(spot.box);
      shown.push({ ...c, x: spot.x, y: spot.y, size });
    }
    Lo['auto-labels'].selectAll('text').data(shown, (d) => d.key).join('text')
      .attr('class', (d) => `lbl auto ${d.cls}`)
      .text((d) => d.text)
      .attr('x', (d) => d.x).attr('y', (d) => d.y)
      .style('font-size', (d) => `${d.size}px`);
  }


  // ---------------------------------------------------------------------------
  // Find it: a step with  find: { at: 'Hampi' }  asks where a place is. Clicks on the map drop guesses
  // (one colour each, click a guess again to take it back); → shows the real place, a line from each
  // guess and how far it was. No scores: the answer is the point.

  const GUESS_COLOURS = ['blue', 'purple', 'teal', 'pink', 'brown', 'gold'];

  function findAnswer(s) {
    const f = s.find;
    const label = f.label ?? (typeof f.at === 'string' ? f.at : '');
    return { at: f.at, label, icon: f.icon, media: f.media, side: f.side || 'right', _key: 'find:answer', _born: stepIndex };
  }
  const withAnswer = (s) => (s.find && finding.shown ? { ...s, markers: [...s.markers, findAnswer(s)] } : s);

  // Round to a distance a child can picture: 'about 350 km'.
  function aboutKm(a, b) {
    const km = d3.geoDistance(a, b) * 6371;
    if (km < 25) return 'right there';
    const step = km < 100 ? 10 : km < 1000 ? 50 : 100;
    return `about ${(Math.round(km / step) * step).toLocaleString('en')} km`;
  }

  function renderFind(s) {
    const answer = s.find ? place(s.find.at, 'find') : null;
    const guesses = s.find ? finding.guesses : [];
    const gs = Lo.find.selectAll('g.guess').data(guesses, (d) => d.id).join((enter) => {
      const g = enter.append('g').attr('class', 'guess');
      g.append('line').attr('class', 'find-line').attr('pathLength', 1);
      g.append('text').attr('class', 'lbl find-dist');
      const pin = g.append('g').attr('class', 'find-pin').append('g').attr('class', 'find-pop');
      pin.append('circle').attr('class', 'find-dot');
      pin.append('circle').attr('class', 'find-centre');
      return g;
    });
    gs.style('--c', (d) => PALETTE[d.colour]);
    gs.classed('shown', !!(answer && finding.shown));
    gs.select('.find-dist').text((d) => (answer ? aboutKm(d.at, answer) : ''));
    finding.answer = answer;
    document.body.classList.toggle('finding', !!(s.find && !finding.shown));
    document.body.classList.toggle('pin-quiz', pinQuiz());
    document.body.classList.toggle('name-quiz', nameQuiz());
    placeFind();
  }

  function placeFind() {
    const a = finding.shown && finding.answer ? toScreen(finding.answer) : null;
    Lo.find.selectAll('g.guess').each(function (d) {
      const p = toScreen(d.at) || [-999, -999];
      const g = d3.select(this);
      g.select('.find-pin').attr('transform', `translate(${p})`);
      g.select('.find-dot').attr('r', U * 0.55);
      g.select('.find-centre').attr('r', U * 0.14);
      g.select('.find-line').attr('display', a ? null : 'none')
        .attr('x1', p[0]).attr('y1', p[1]).attr('x2', a ? a[0] : p[0]).attr('y2', a ? a[1] : p[1]);
      // The distance sits just under the guess, in the guess's colour, so it is clear whose it is.
      const len = a ? Math.hypot(a[0] - p[0], a[1] - p[1]) : 0;
      g.select('.find-dist').attr('x', p[0]).attr('y', p[1] + U * 1.35).attr('display', a && len > U * 1.5 ? null : 'none');
    });
  }

  function showFind(on) {
    finding.shown = on;
    renderFind(current);
    renderMarkers(withAnswer(current));
    renderCaption(current);
    placeOverlay();
    updateNav();
  }

  svg.on('click.find', (ev) => {
    if (!current.find || finding.shown || ev.defaultPrevented) return;
    if (ev.target.closest && ev.target.closest('.marker.has-media, .marker.quiz')) return;
    const pt = d3.pointer(ev, svg.node());
    // Clicking a guess again takes it back.
    const near = finding.guesses.findIndex((g) => { const q = toScreen(g.at); return q && Math.hypot(q[0] - pt[0], q[1] - pt[1]) < U * 0.9; });
    if (near >= 0) finding.guesses.splice(near, 1);
    else {
      const at = fromScreen(pt);
      if (!at || !isFinite(at[0]) || !isFinite(at[1])) return;
      const used = new Set(finding.guesses.map((g) => g.colour));
      const colour = GUESS_COLOURS.find((c) => !used.has(c));
      if (!colour) return; // six guesses at most
      finding.guesses.push({ id: `${Date.now()}`, at, colour });
    }
    renderFind(current);
  });

  // ---------------------------------------------------------------------------
  // Caption, notes, timeline, menu, help

  const el = (id) => document.getElementById(id);

  function renderCaption(s) {
    el('cap-year').textContent = s.year ?? '';
    el('cap-title').textContent = s.title || '';
    const after = s.find && finding.shown && s.find.reveal ? ` <span class="find-reveal">${s.find.reveal}</span>` : '';
    el('cap-text').innerHTML = (s.caption || '') + after;
    const chips = [];
    if (s.history) {
      const layer = historyLayer(s.history);
      const differs = String(layer && layer.year) !== String(s.year) && yearNumber(layer && layer.year) !== yearNumber(s.year);
      const bce = layer && /^cliopatria/.test(layer.pack) && yearNumber(layer.year) < 0;
      if (layer && differs) chips.push(`Borders shown: ${bce ? `${-yearNumber(layer.year)} BCE` : layer.year}`);
      if (layer) chips.push('Borders are approximate');
    }
    el('cap-chip').textContent = chips.join(' · ');
    el('caption').classList.toggle('empty', !s.title && !s.caption && s.year == null);
    el('p-year').textContent = el('cap-year').textContent;
    el('p-title').textContent = el('cap-title').textContent;
    el('p-text').innerHTML = el('cap-text').innerHTML;
    el('p-chip').textContent = el('cap-chip').textContent;
    el('notes-text').innerHTML = s.notes || '<em>No notes for this step.</em>';
    el('scenario-title').textContent = shortTitle(scenario);
    el('scenario-title').title = scenario.title;
    const who = scenario.contributor, credit = el('credit');
    credit.hidden = !who;
    if (who) {
      // Maps made by others carry the licence they are shared under (the server adds it on approval).
      credit.querySelector('span').textContent = `Map by ${who.name}${who.licence ? ` · ${who.licence}` : ''}`;
      credit.title = who.licence ? `Made by ${who.name}, shared under ${who.licence}: anyone may use it if they say who made it.` : '';
      credit.querySelector('img').hidden = !who.photo;
      if (who.photo) credit.querySelector('img').src = who.photo;
    }
  }

  function renderTimeline() {
    const steps = scenario.steps;
    d3.select('#steps').selectAll('button').data(steps).join('button')
      .attr('class', (d, i) => (i === stepIndex ? 'on' : i < stepIndex ? 'done' : null))
      .attr('title', (d, i) => `${i + 1}. ${d.title || ''}`)
      .text((d, i) => (d.year != null ? d.year : i + 1))
      .on('click', (ev, d) => go(steps.indexOf(d)));
    updateNav();
    centreStep();
  }

  // Slide the step strip so the current step sits in the middle, and fade the edges that hide steps.
  function centreStep() {
    const strip = el('steps');
    const on = strip.children[stepIndex];
    if (on) strip.scrollTo({ left: on.offsetLeft - strip.offsetLeft - (strip.clientWidth - on.offsetWidth) / 2 });
    fadeSteps();
  }
  function fadeSteps() {
    const strip = el('steps');
    // While a smooth scroll runs, judge by where it is heading, not where it is now.
    requestAnimationFrame(() => {
      strip.classList.toggle('more-left', strip.scrollLeft > 2);
      strip.classList.toggle('more-right', strip.scrollLeft + strip.clientWidth < strip.scrollWidth - 2);
    });
  }
  el('steps').addEventListener('scroll', fadeSteps, { passive: true });

  // The menu opens on the starter shelf: the few maps marked  starter: true . Each press of
  // "More maps" adds the next few from the rest of the library, kept together by heading.
  // With no starter maps, the whole library shows at once.
  const MENU_BATCH = 6;
  let menuMore = 0;   // how many batches have been added
  // The search box looks through the whole library, shown or not: a map's title, heading,
  // description and contributor, and the titles of its steps. Every word typed must be found.
  const plain = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/<[^>]*>/g, ' ').toLowerCase();
  function searchMaps(query) {
    const words = plain(query).split(/\s+/).filter(Boolean);
    const has = (text) => words.every((w) => text.includes(w));
    const maps = [], steps = [];
    for (const s of A.scenarios) {
      if (has(plain([s.title, s.group, s.description, s.contributor && s.contributor.name].join(' ')))) { maps.push({ s }); continue; }
      const at = s.steps.findIndex((st) => has(plain(s.title + ' ' + (st.title || ''))));
      if (at >= 0) steps.push({ s, at });
    }
    return maps.concat(steps);
  }
  // "Maps with recordings from Takaro": a button for each source of voice notes (js/voices.js).
  // Pressing one shows only the maps that have its recordings; pressing it again shows all.
  let menuSource = null;
  function buildMenuFilters() {
    const list = A.voices && A.voices.sources ? A.voices.sources() : [];
    if (menuSource && !list.some((s) => s.id === menuSource)) menuSource = null;
    const box = d3.select('#menu-filters').html('');
    el('menu-filters').hidden = !list.length;
    if (!list.length) return null;
    box.append('span').text('With recordings from');
    for (const s of list) {
      const n = Object.keys(s.maps).length;
      box.append('button').attr('class', 'source').classed('on', s.id === menuSource).attr('aria-pressed', s.id === menuSource)
        .html(`${s.iconUrl ? `<img src="${s.iconUrl}" alt="">` : ''}<b></b><i>${n} ${n === 1 ? 'map' : 'maps'}</i>`)
        .on('click', () => { menuSource = s.id === menuSource ? null : s.id; buildMenu(); el('menu').scrollTop = 0; })
        .select('b').text(s.name);
    }
    return list.find((s) => s.id === menuSource) || null;
  }
  function buildMenu() {
    const query = el('menu-search').value.trim();
    const source = buildMenuFilters();
    const starters = A.scenarios.filter((s) => s.starter);
    const rest = starters.length
      ? [...d3.group(A.scenarios.filter((s) => !s.starter), (s) => s.group || 'Other').values()].flat()
      : A.scenarios;
    const shown = starters.length ? rest.slice(0, menuMore * MENU_BATCH) : rest;
    const menu = d3.select('#menu-list').html('');
    const card = (s, at = 0) => {
      // A scenario can credit who made it:  contributor: { name: 'Sam', photo: 'media/…/sam.jpg' }
      const by = s.contributor
        ? `<em class="by">${s.contributor.photo ? `<img src="${s.contributor.photo}" alt="">` : ''}Contributed by ${s.contributor.name}</em>`
        : '';
      // …and show a picture at the top of its card:  cover: 'media/…/cover.jpg'
      // (hidden if it can't be loaded, e.g. a picture kept in media/private on the live site)
      const cover = s.cover ? `<img class="cover" src="${s.cover}" alt="" onerror="this.remove()">` : '';
      // A search that matched one of the map's steps names it, and the card opens at that step.
      const found = at > 0 || (at === 0 && query) ? `<u>Step ${at + 1}: ${s.steps[at].title}</u>` : '';
      // …and say whose recordings it has, when a source is chosen above.
      const heard = source && source.maps[s.id]
        ? `<em class="by">${source.iconUrl ? `<img src="${source.iconUrl}" alt="">` : ''}${source.maps[s.id]} ${source.maps[s.id] === 1 ? 'recording' : 'recordings'} from ${source.name}</em>`
        : '';
      // …or, with no source chosen, the faces of everyone who talks on it (js/voices.js).
      const talks = !heard && A.voices && A.voices.mapLine ? A.voices.mapLine(s.id) : '';
      menu.append('button').attr('class', 'scenario')
        .html(`${cover}<small>${s.group || 'Other'}</small><b>${s.title}</b><span>${s.description || ''}</span>${found}<i>${s.steps.length} steps</i>${heard}${talks}${by}`)
        .on('click', () => { closePanels(); mw.back = []; load(s.id, at); });
    };
    if (query) {
      const hits = searchMaps(query).filter((h) => !source || source.maps[h.s.id]);
      if (!hits.length) menu.append('p').attr('class', 'no-maps').text('No map found. Try another word.');
      hits.forEach((h) => card(h.s, h.at));
      return;
    }
    // A chosen source shows every map that has its recordings, from the whole library.
    if (source) {
      A.scenarios.filter((s) => source.maps[s.id]).forEach((s) => card(s));
      return;
    }
    if (starters.length) {
      menu.append('h3').text('Start here');
      starters.forEach((s) => card(s));
      if (shown.length) menu.append('h3').text('More maps');
    }
    shown.forEach((s) => card(s));
    if (starters.length && rest.length) {
      const left = rest.length - shown.length;
      menu.append('button').attr('class', 'more-maps')
        .text(left ? 'More maps' : 'Show fewer maps')
        .on('click', () => {
          menuMore = left ? menuMore + 1 : 0;
          buildMenu();
          if (!menuMore) el('menu').scrollTop = 0;
        });
    }
  }

  function closePanels() {
    setMenu(false);
    el('help').hidden = true;
  }
  // The menu always opens with an empty search box.
  function setMenu(open) {
    el('menu').hidden = !open;
    if (!open && A.voices && A.voices.closeStory) A.voices.closeStory();   // the face that was open, and its note
    const box = el('menu-search');
    box.blur();
    if (box.value || menuSource) { box.value = ''; menuSource = null; buildMenu(); }
  }
  el('menu-search').addEventListener('input', () => { buildMenu(); el('menu').scrollTop = 0; });


  // ---------------------------------------------------------------------------
  // Meanwhile: steps of other maps from the same time. The hand-written links come from
  // scenarios/links.js; the player adds matches of its own by year ("Also around this time").

  const ID_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  const MAP_COLORS = ['#2f6fb0', '#3f8f4f', '#7a4fa3', '#1f8a8a', '#c24f86', '#e8892b', '#c9a227', '#7d8790'];
  // 'coffee/seven-beans': how links and the address bar name a step (its number if it has no id).
  const stepKey = (sc, i) => `${sc.id}/${sc.steps[i].id || i + 1}`;
  const shortTitle = (sc) => sc.title.split(/[:,]/)[0].trim();
  const mapColor = (sc) => paint(sc.color, MAP_COLORS[A.scenarios.indexOf(sc) % MAP_COLORS.length]);
  // A step by id, or by number for old links like #coffee/5. -1 if there is no such step.
  function findStep(sc, ref) {
    ref = decodeURIComponent(ref || '');
    if (!ref) return 0;
    const i = sc.steps.findIndex((s) => s.id === ref);
    if (i >= 0) return i;
    return /^\d+$/.test(ref) && +ref >= 1 && +ref <= sc.steps.length ? +ref - 1 : -1;
  }

  // Every step's year as shown (a step without  year  keeps the one before) and as a range of years.
  const years = new Map();
  function indexYears() {
    for (const sc of A.scenarios) {
      let text = sc.year ?? null;
      years.set(sc, sc.steps.map((st) => {
        if ('year' in st) text = st.year;
        const range = st.meanwhile === false ? null : A.yearRange('when' in st ? st.when : text);
        return { text, range };
      }));
    }
  }

  // Every map and step needs an id, unique within its map (npm run add-ids writes them).
  function checkIds() {
    const maps = new Set();
    for (const sc of A.scenarios) {
      if (maps.has(sc.id)) warn(`Two maps have the id "${sc.id}".`);
      maps.add(sc.id);
      const seen = new Set();
      const missing = [];
      sc.steps.forEach((st, i) => {
        if (!st.id) { missing.push(i + 1); return; }
        if (!ID_RE.test(st.id)) warn(`Step id "${st.id}" in "${sc.id}": use lower-case words joined by dashes.`);
        if (seen.has(st.id)) warn(`Two steps in "${sc.id}" have the id "${st.id}".`);
        seen.add(st.id);
      });
      if (missing.length) {
        warn(`Map "${sc.id}": step${missing.length > 1 ? 's' : ''} ${missing.join(', ')} ${missing.length > 1 ? 'have' : 'has'} no id. Run  npm run add-ids  to add them.`);
      }
    }
  }

  const links = new Map(); // 'map/step' → [{ sc, i, note }]
  function indexLinks() {
    const resolve = (ref) => {
      const [mapId, stepId] = String(ref || '').split('/');
      const sc = A.scenarios.find((s) => s.id === mapId);
      const i = sc ? sc.steps.findIndex((s) => s.id === stepId) : -1;
      if (i < 0) warn(`Meanwhile link "${ref}": there is no such ${sc ? 'step' : 'map'}. Check scenarios/links.js.`);
      return i < 0 ? null : { sc, i };
    };
    const add = (from, to, note) => {
      const k = stepKey(from.sc, from.i);
      if (!links.has(k)) links.set(k, []);
      links.get(k).push({ ...to, note });
    };
    for (const l of A.links) {
      const a = resolve(l.a), b = resolve(l.b);
      if (!a || !b) continue;
      add(a, b, l.note || '');
      add(b, a, l.noteB || l.note || '');
    }
  }

  // How far apart two steps may be and still count as "around this time".
  const tolerance = (y) => (y >= 1500 ? 25 : y >= 0 ? 50 : 100);

  function meanwhileFor(sc, i) {
    const own = (links.get(stepKey(sc, i)) || []).map((l) => ({ ...l, year: years.get(l.sc)[l.i].text }));
    const here = years.get(sc)[i].range;
    let auto = [];
    if (here) {
      const taken = new Set(own.map((l) => stepKey(l.sc, l.i)));
      for (const other of A.scenarios) {
        if (other === sc) continue;
        const found = [];
        years.get(other).forEach((y, j) => {
          if (!y.range || taken.has(stepKey(other, j))) return;
          const gap = Math.max(0, y.range[0] - here[1], here[0] - y.range[1]);
          if (gap > tolerance(Math.min(here[0], y.range[0]))) return;
          found.push({ sc: other, i: j, year: y.text, gap, dir: Math.sign(y.range[0] - here[0]) });
        });
        auto.push(...found.sort((p, q) => p.gap - q.gap).slice(0, 2)); // at most two per map
      }
      auto = auto.sort((p, q) => p.gap - q.gap).slice(0, 5);
    }
    return { own, auto };
  }

  const mw = { open: false, items: [], sel: 0, back: [] };

  function renderMeanwhile() {
    const { own, auto } = meanwhileFor(scenario, stepIndex);
    const count = own.length + auto.length;
    for (const id of ['cap-mw', 'p-mw']) {
      el(id).hidden = !count;
      el(id).querySelector('b').textContent = count;
    }
    if (mw.open && !count) setMeanwhile(false);
    if (mw.open) fillMeanwhile(own, auto);
    const last = mw.back[mw.back.length - 1];
    el('mw-back').hidden = !last;
    if (last) {
      const y = years.get(last.sc)[last.i].text;
      el('mw-back').querySelector('span').textContent = `Back to ${shortTitle(last.sc)}${y != null ? `, ${y}` : ''}`;
      el('mw-back').style.borderColor = mapColor(last.sc);
    }
  }

  function fillMeanwhile(own, auto) {
    const y = years.get(scenario)[stepIndex].text;
    el('mw-when').textContent = y != null ? `Around ${y}, in other maps` : 'In other maps';
    const list = el('mw-list');
    list.innerHTML = '';
    mw.items = [];
    const heading = (text, sc) => {
      const h = document.createElement('h3');
      if (sc) { const sw = document.createElement('span'); sw.className = 'swatch'; sw.style.background = mapColor(sc); h.append(sw); }
      else h.className = 'mw-auto';
      h.append(text);
      list.append(h);
    };
    const item = (l, small) => {
      const b = document.createElement('button');
      b.className = small ? 'mw-item auto' : 'mw-item';
      const year = document.createElement('span'); year.className = 'mw-year'; year.textContent = l.year ?? '';
      const body = document.createElement('span'); body.className = 'mw-body';
      const title = document.createElement('b'); title.textContent = l.sc.steps[l.i].title || `Step ${l.i + 1}`;
      body.append(title);
      if (small) {
        const sm = document.createElement('small');
        const sw = document.createElement('span'); sw.className = 'swatch'; sw.style.background = mapColor(l.sc);
        const when = l.gap === 0 ? 'same time' : l.gap < 10 ? 'around the same time' : `${l.gap} years ${l.dir < 0 ? 'earlier' : 'later'}`;
        sm.append(sw, `${shortTitle(l.sc)} · ${when}`);
        body.append(sm);
      } else if (l.note) {
        const note = document.createElement('i'); note.textContent = l.note; body.append(note);
      }
      b.append(year, body);
      b.onclick = () => jumpTo(l.sc, l.i);
      b.onmouseenter = () => selectItem(mw.items.indexOf(b));
      mw.items.push(b);
      list.append(b);
    };
    for (const [sc, list2] of d3.group(own, (l) => l.sc)) {
      heading(shortTitle(sc), sc);
      for (const l of list2) item(l, false);
    }
    if (auto.length) {
      heading('Also around this time');
      for (const l of auto) item(l, true);
    }
    selectItem(Math.min(mw.sel, mw.items.length - 1));
  }

  function selectItem(n) {
    mw.sel = Math.max(0, n);
    mw.items.forEach((b, j) => b.classList.toggle('sel', j === mw.sel));
    if (mw.items[mw.sel]) mw.items[mw.sel].scrollIntoView({ block: 'nearest' });
  }

  function setMeanwhile(on) {
    mw.open = on;
    mw.sel = 0;
    el('meanwhile').hidden = !on;
    document.body.classList.toggle('mw-open', on);
    for (const id of ['cap-mw', 'p-mw']) el(id).setAttribute('aria-expanded', on);
    if (on) renderMeanwhile();
    centreStep(); // the bar is narrower while the list is open
  }
  const toggleMeanwhile = () => setMeanwhile(!mw.open && !el('cap-mw').hidden);

  // Jump to a linked step, remembering where we were so B (or the button) can bring us back.
  function jumpTo(sc, i) {
    mw.back.push({ sc: scenario, i: stepIndex });
    setMeanwhile(false);
    if (sc === scenario) go(i);
    else load(sc.id, i);
  }
  function goBack() {
    const last = mw.back.pop();
    if (!last) return;
    setMeanwhile(false);
    if (last.sc === scenario) go(last.i);
    else load(last.sc.id, last.i);
  }

  for (const id of ['cap-mw', 'p-mw']) el(id).onclick = (ev) => { ev.currentTarget.blur(); toggleMeanwhile(); };
  el('mw-close').onclick = () => setMeanwhile(false);
  el('mw-back').onclick = (ev) => { ev.currentTarget.blur(); goBack(); };

  // ---------------------------------------------------------------------------
  // Picture panel. Cards come from a step's  media  or a marker's  media.
  // A card is { image, title, caption, credit, link } or the id of one in the
  // scenario's  media  library.

  const panel = { cards: [], index: 0, from: null, docked: false, hidden: false };

  function resolveCards(spec, where) {
    return [].concat(spec || []).map((c) => {
      if (typeof c !== 'string') return c;
      let card = scenario.media && scenario.media[c];
      // 'mughal-empire/taj' borrows a picture from another map (node tools/find-media.mjs lists them).
      if (!card && c.includes('/')) {
        const [mapId, key] = c.split('/');
        const other = A.scenarios.find((x) => x.id === mapId);
        card = other && other.media && other.media[key];
      }
      if (!card) warn(`Unknown picture "${c}" in ${where}. Add it to the scenario's media list, or name another map's as 'map-id/key'.`);
      return card ? { id: c, ...card } : null;
    }).filter((c) => c && (c.image || c.video || c.caption || c.title));
  }

  function panelWidth() {
    return Math.round(Math.max(320, Math.min(620, W * 0.32)));
  }

  // Docked when the step has pictures and isn't a whole-world view; otherwise the panel floats.
  function layoutPanel(animated) {
    const open = panel.cards.length > 0 && !panel.hidden;
    const world = !current.view || current.view === 'world';
    panel.docked = open && panel.from === 'step' && !world;
    document.body.classList.toggle('panel-open', open);
    document.body.classList.toggle('panel-docked', panel.docked);
    el('panel').hidden = !open;
    el('panel').style.width = `${panelWidth()}px`;
    document.documentElement.style.setProperty('--panel-w', `${panelWidth()}px`);
    const changed = setViewport(panel.docked ? { x: 0, w: W - panelWidth() } : { x: 0, w: W });
    playVideo();
    updateNav();
    if (changed && animated) flyTo(current.view);
    return changed;
  }

  function openStepMedia(s) {
    const cards = resolveCards(s.media, `step ${stepIndex + 1}`);
    if (cards.length) {
      // Coming back with ← opens the step at its last picture, so ← retraces exactly what → showed.
      panel.cards = cards; panel.index = enterAtEnd ? cards.length - 1 : 0; panel.from = 'step'; panel.hidden = false;
    } else {
      panel.cards = []; panel.from = null;
    }
    showCard();
    layoutPanel(false);
    preloadNext();
  }

  function openMarkerMedia(m) {
    const cards = resolveCards(m.media, `marker "${m.label || m.at}"`);
    if (!cards.length) return;
    // If the panel already shows these cards, jump to the first one; otherwise show the marker's cards.
    const at = panel.cards.findIndex((c) => c.image === cards[0].image);
    if (at >= 0 && !panel.hidden) { panel.index = at; showCard(); return; }
    if (!panel.docked) panel.from = 'marker';
    panel.cards = cards; panel.index = 0; panel.hidden = false;
    showCard();
    layoutPanel(true);
    placeOverlay();
  }

  function showCard() {
    const c = panel.cards[panel.index];
    const img = el('p-img');
    const video = el('p-video');
    el('p-card').classList.toggle('no-image', !(c && (c.image || c.video)));
    el('p-card').classList.toggle('has-video', !!(c && c.video));
    // A card with  video  plays a short silent loop; its  image  is the still that shows first and prints.
    if (c && c.video) {
      if (video.getAttribute('src') !== c.video) {
        video.onerror = () => warn(`Video not found: ${c.video}`);
        if (c.image) video.poster = c.image; else video.removeAttribute('poster');
        video.src = c.video;
      }
      video.hidden = false;
      playVideo();
    } else {
      video.pause();
      video.hidden = true;
      video.removeAttribute('src');
      video.load();
    }
    if (A.voices) A.voices.onCard(c || null);
    if (!c) { img.removeAttribute('src'); return; }
    if (c.image && img.getAttribute('src') !== c.image) {
      img.classList.add('loading');
      img.onload = () => img.classList.remove('loading');
      img.onerror = () => { img.classList.remove('loading'); warn(`Picture not found: ${c.image}`); };
      img.src = c.image;
    }
    img.alt = c.title || '';
    el('p-card-title').textContent = c.title || '';
    el('p-card-text').innerHTML = c.caption || '';
    el('p-credit').innerHTML = [c.credit, c.link ? `<a href="${c.link}" target="_blank" rel="noopener">source</a>` : '']
      .filter(Boolean).join(' · ');
    el('p-count').textContent = panel.cards.length > 1 ? `${panel.index + 1} / ${panel.cards.length}` : '';
    // Dots above the picture: which of the step's pictures this is (the header above stays the same).
    el('p-dots').innerHTML = panel.cards.length > 1
      ? panel.cards.map((_, i) => `<i${i === panel.index ? ' class="on"' : ''}></i>`).join('') : '';
    updateNav();
    el('p-prev').hidden = el('p-next').hidden = panel.cards.length < 2;
  }

  // Play the panel's clip only while the panel is on screen.
  function playVideo() {
    const video = el('p-video');
    if (video.hidden || !video.getAttribute('src')) return;
    if (panel.hidden || !panel.cards.length) video.pause();
    else video.play().catch(() => {});
  }

  function stepCard(d) {
    if (panel.cards.length < 2) return;
    panel.index = (panel.index + d + panel.cards.length) % panel.cards.length;
    showCard();
    // Slide the new card in from the side it comes from, so the change is easy to see.
    const card = el('p-card');
    card.classList.remove('enter-next', 'enter-prev');
    void card.offsetWidth;   // restart the animation
    card.classList.add(d > 0 ? 'enter-next' : 'enter-prev');
  }

  function togglePanel() {
    if (!panel.cards.length) return;
    panel.hidden = !panel.hidden;
    layoutPanel(true);
    placeOverlay();
  }

  function closePanel() {
    if (panel.from === 'marker') { panel.cards = []; panel.from = null; }
    else panel.hidden = true;
    layoutPanel(true);
    placeOverlay();
  }

  // Load the next step's pictures in the background, so they appear at once.
  function preloadNext() {
    const nextStep = scenario.steps[stepIndex + 1];
    if (!nextStep) return;
    for (const c of resolveCards(nextStep.media, `step ${stepIndex + 2}`)) if (c.image) new Image().src = c.image;
    // (clips are not preloaded: they load when their card opens)
  }

  // Full-screen look at the picture, to explore its details.
  function openLightbox() {
    const c = panel.cards[panel.index];
    if (!c || !(c.image || c.video)) return;
    const lv = el('lightbox-video'), li = el('lightbox-img');
    lv.hidden = !c.video;
    li.hidden = !!c.video;
    if (c.video) { lv.src = c.video; lv.play().catch(() => {}); } else li.src = c.image;
    el('lightbox-cap').textContent = [c.title, c.credit].filter(Boolean).join(' · ');
    el('lightbox').hidden = false;
  }
  const closeLightbox = () => {
    el('lightbox').hidden = true;
    el('lightbox-video').pause();
    el('lightbox-video').removeAttribute('src');
  };

  function printCard() {
    if (!panel.cards[panel.index]) return;
    document.body.classList.add('print-card');
    const done = () => { document.body.classList.remove('print-card'); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    window.print();
  }

  el('p-prev').onclick = () => stepCard(-1);
  el('p-next').onclick = () => stepCard(1);
  el('p-close').onclick = closePanel;
  el('p-print').onclick = printCard;
  el('p-img').onclick = openLightbox;
  el('p-video').onclick = openLightbox;
  el('lightbox').onclick = closeLightbox;

  // ---------------------------------------------------------------------------
  // Navigation

  function load(id, idx, animated = false) {
    const sc = A.scenarios.find((s) => s.id === id) || A.scenarios[0];
    if (!sc) return;
    if (scenario !== sc) { overrides = {}; revealed.clear(); preloadCliopatria(sc); }
    scenario = sc;
    stepIndex = Math.max(0, Math.min(sc.steps.length - 1, idx || 0));
    render(animated);
  }
  function go(idx) {
    if (!scenario) return;
    idx = Math.max(0, Math.min(scenario.steps.length - 1, idx));
    // Animate a move to the next or previous step; a longer jump flies but skips the drawing-in.
    const delta = idx - stepIndex;
    stepIndex = idx;
    render(delta !== 0, delta === 1);
  }
  // → and ← (and a clicker) first page through the step's pictures in the panel, then move to the
  // next or previous step. Pictures opened from a marker, or a hidden panel, don't hold the step back.
  const stepPictures = () => panel.from === 'step' && !panel.hidden && panel.cards.length > 1;
  let enterAtEnd = false;
  let endPresses = 0; // → presses on the last step
  function next() {
    if (current.find && !finding.shown) { showFind(true); schedulePlay(); return; }
    if (stepPictures() && panel.index < panel.cards.length - 1) { stepCard(1); updateNav(); schedulePlay(); return; }
    // At the end of a map: a second → opens the list of maps (not while a map plays by itself).
    if (scenario && stepIndex >= scenario.steps.length - 1) {
      if (!playing && ++endPresses >= 2) { endPresses = 0; el('help').hidden = true; setMenu(true); }
      return;
    }
    go(stepIndex + 1);
  }
  function prev() {
    if (current.find && finding.shown) { showFind(false); return; }
    if (stepPictures() && panel.index > 0) { stepCard(-1); updateNav(); return; }
    if (stepIndex === 0) return;
    enterAtEnd = true;
    try { go(stepIndex - 1); } finally { enterAtEnd = false; }
  }
  // The ◀ ▶ buttons stay usable while there are pictures left to show.
  function updateNav() {
    if (!scenario) return;
    const last = scenario.steps.length - 1;
    el('prev').disabled = stepIndex === 0 && !(stepPictures() && panel.index > 0);
    el('next').disabled = false; // on the last step, two presses open the list of maps
  }

  let playing = false, playTimer = null;
  function schedulePlay() {
    clearTimeout(playTimer);
    if (!playing) return;
    const morePictures = stepPictures() && panel.index < panel.cards.length - 1;
    if (stepIndex >= scenario.steps.length - 1 && !morePictures) { setPlaying(false); return; }
    // A voice note that is still playing holds the page until it ends.
    const turn = () => {
      if (A.voices && A.voices.busy()) { playTimer = setTimeout(turn, 500); return; }
      next();
    };
    playTimer = setTimeout(turn, (current.duration || 6) * 1000);
  }
  function setPlaying(on) {
    playing = on;
    el('play').textContent = on ? '⏸' : '⏵';
    el('play').classList.toggle('on', on);
    schedulePlay();
  }

  function toggleOverride(key, value) {
    if (key in overrides) delete overrides[key];
    else overrides[key] = value;
    render(false);
  }

  const STYLES = ['atlas', 'night', 'trace'];
  document.addEventListener('keydown', (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    // Typing in a field, or using the recorder's buttons, is not a map command.
    if (ev.target.closest && ev.target.closest('input, textarea, select, #recorder')) return;
    const k = ev.key;
    if (!el('lightbox').hidden) { if (k === 'Escape' || k === ' ' || k === 'Enter') { ev.preventDefault(); closeLightbox(); } return; }
    // While the Meanwhile list is open: ↑ ↓ choose, Enter goes, Esc or T closes.
    if (mw.open) {
      if (k === 'ArrowDown' || k === 'ArrowUp') { ev.preventDefault(); selectItem(Math.min(mw.items.length - 1, mw.sel + (k === 'ArrowDown' ? 1 : -1))); }
      else if (k === 'Enter') { ev.preventDefault(); if (mw.items[mw.sel]) mw.items[mw.sel].click(); }
      else if (k === 'Escape' || k === 't' || k === 'T') setMeanwhile(false);
      else if (k === 'b' || k === 'B') goBack();
      return;
    }
    if (k === 'Escape') {
      if (!el('menu').hidden || !el('help').hidden) closePanels();
      else if (panel.cards.length && !panel.hidden) closePanel();
      return;
    }
    // In the search box letters are letters; Enter opens the first map found.
    if (ev.target === el('menu-search')) {
      if (k === 'Enter') { const first = document.querySelector('#menu-list .scenario'); if (first) first.click(); }
      return;
    }
    if (!el('menu').hidden && k === '/') { ev.preventDefault(); el('menu-search').focus(); return; }
    if (!el('menu').hidden && k !== 'm' && k !== 'M') return;
    if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(k)) { ev.preventDefault(); next(); }
    else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(k)) { ev.preventDefault(); prev(); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(scenario.steps.length - 1);
    else if (k === 'p' || k === 'P') setPlaying(!playing);
    else if (k === 'a' || k === 'A') { if (A.voices) { if (ev.shiftKey) A.voices.toggleAuto(); else A.voices.toggleStep(); } }
    else if (k === 'f' || k === 'F') toggleFullscreen();
    else if (k === 'm' || k === 'M') { el('help').hidden = true; setMenu(el('menu').hidden); }
    else if (k === '?' || k === 'h' || k === 'H') { setMenu(false); el('help').hidden = !el('help').hidden; }
    else if (k === 'n' || k === 'N') document.body.classList.toggle('show-notes');
    else if (k === 't' || k === 'T') toggleMeanwhile();
    else if (k === 'b' || k === 'B') goBack();
    else if (k === 'c' || k === 'C') document.body.classList.toggle('hide-caption');
    else if (k === 'v' || k === 'V') togglePanel();
    else if (k === 'ArrowDown') { ev.preventDefault(); stepCard(1); }
    else if (k === 'ArrowUp') { ev.preventDefault(); stepCard(-1); }
    else if (k === 'z' || k === 'Z') { if (!panel.hidden) openLightbox(); }
    else if (k === 'l' || k === 'L') { overrides.hideLabels = !overrides.hideLabels; if (!overrides.hideLabels) delete overrides.hideLabels; document.body.classList.toggle('no-labels', !!overrides.hideLabels); buildLabelCandidates(); placeOverlay(); }
    else if (k === 'r' || k === 'R') toggleOverride('rivers', !computeState(scenario, stepIndex).rivers);
    else if (k === 'g' || k === 'G') toggleOverride('graticule', computeState(scenario, stepIndex).graticule ? false : 15);
    else if (k === 's' || k === 'S') {
      const cur = overrides.style || computeState(scenario, stepIndex).style;
      overrides.style = STYLES[(STYLES.indexOf(cur) + 1) % STYLES.length];
      render(false);
    } else if (k === '0') {
      revealed.clear(); flyTo(current.view); buildLabelCandidates();
      renderMarkers(withAnswer(current)); placeOverlay();
      if (current.find) { finding.guesses = []; showFind(false); }
    }
  });

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(() => {});
  }

  el('prev').onclick = prev;
  el('next').onclick = next;
  el('play').onclick = () => setPlaying(!playing);
  el('menu-btn').onclick = () => { el('help').hidden = true; setMenu(el('menu').hidden); };
  el('help-btn').onclick = () => { setMenu(false); el('help').hidden = !el('help').hidden; };
  el('full-btn').onclick = toggleFullscreen;
  for (const b of document.querySelectorAll('[data-close]')) b.onclick = closePanels;

  // Mouse: drag to pan, wheel to zoom. The next step flies back to its own view.
  const zoom = d3.zoom().scaleExtent([0.5, 60]).on('zoom', (ev) => {
    if (!ev.sourceEvent) return;
    stop(viewAnim);
    const t = ev.transform;
    setView([(vp.x + vp.w / 2 - t.x) / t.k, (H / 2 - t.y) / t.k, vp.w / t.k]);
    placeOverlay();
    if (current.relief) scheduleReliefDetail();
  });
  svg.call(zoom).on('dblclick.zoom', null);

  // Hide the controls and cursor when the mouse is still.
  let idleTimer = null;
  const wake = () => {
    document.body.classList.remove('idle');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => document.body.classList.add('idle'), 2500);
  };
  document.addEventListener('mousemove', wake);
  wake();

  // Warnings for scenario authors, shown once each.
  const warned = new Set();
  function warn(msg) {
    if (warned.has(msg)) return null;
    warned.add(msg);
    console.warn('[map-player]', msg);
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    el('toasts').appendChild(t);
    setTimeout(() => t.remove(), 9000);
    return null;
  }

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    U = Math.max(13, Math.min(W, H * 1.75) / 85);
    document.documentElement.style.setProperty('--u', `${U}px`);
    svg.attr('viewBox', `0 0 ${W} ${H}`).attr('width', W).attr('height', H);
    fitProjection();
    redrawGeo();
    if (scenario) {
      vp = { x: 0, w: W };
      layoutPanel(false);
      centreStep();
      setView(resolveView(current.view));
      renderMarkers(current);
      renderLabels(current);
      buildLabelCandidates();
      placeOverlay();
    }
  }
  let resizeTimer = null;
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 150); });

  // The address bar names the map and step: /coffee/seven-beans. The site's Worker sends this page for
  // such addresses, with the card a chat shows for the link (site/worker.js; README, "Sharing a map").
  // Older addresses still work and are rewritten: #coffee/seven-beans, #coffee/5, and /coffee#seven-beans
  // (where the old share pages, /share/coffee/#seven-beans, now lead). A page opened from disk keeps #.
  const onDisk = location.protocol === 'file:';
  function addressRef() {
    const [hashId, hashRef] = location.hash.slice(1).split('/');
    if (hashId && A.scenarios.some((s) => s.id === decodeURIComponent(hashId))) return [hashId, hashRef];
    if (onDisk) return [];
    const [id, ref] = location.pathname.split('/').filter(Boolean);
    return [id, ref || (hashId && hashRef === undefined ? hashId : undefined)];
  }
  function showAddress() {
    const key = stepKey(scenario, stepIndex);
    history.replaceState(null, '', onDisk ? `#${key}` : `/${key}${location.search}`);
  }
  function openFromHash() {
    const [id, ref] = addressRef();
    const sc = A.scenarios.find((s) => s.id === decodeURIComponent(id || ''));
    if (!sc) {
      if (id && id !== 'index.html') warn(`There is no map "${decodeURIComponent(id)}"; showing the list of maps.`);
      return false;
    }
    let i = findStep(sc, ref);
    if (i < 0) { warn(`There is no step "${decodeURIComponent(ref)}" in "${sc.id}"; showing its first step.`); i = 0; }
    if (scenario === sc && i === stepIndex) return true;
    load(sc.id, i);
    return true;
  }
  window.addEventListener('hashchange', () => { if (started) openFromHash(); });

  // ---------------------------------------------------------------------------
  // Start, once the map server has sent the maps (js/maps-source.js).

  let started = false;
  function start() {
    started = true;
    if (!A.scenarios.length) {
      warn(A.mapsError || 'There are no maps to show.');
      return;
    }
    indexYears();
    checkIds();
    indexLinks();
    buildMenu();
    resize();
    if (!openFromHash()) {
      load(A.scenarios[0] && A.scenarios[0].id, 0);
      el('menu').hidden = false;
    }
  }
  A.loadMaps().then(start);

  // For debugging in the console.
  window.MapPlayer = { go, load, meanwhileFor: (id, ref) => { const sc = A.scenarios.find((s) => s.id === id); return meanwhileFor(sc, findStep(sc, ref)); }, get state() { return current; }, get scenario() { return scenario; }, get step() { return stepIndex; },
    get card() { return panel.hidden ? null : panel.cards[panel.index] || null; },
    refreshMarkers() { if (scenario) { renderMarkers(current); placeOverlay(); } },
    refreshMenu() { if (started) buildMenu(); },
    openMap(id, at) { closePanels(); mw.back = []; load(id, at); },
    projection, toScreen, debug: { redrawGeo, fitProjection, placeOverlay, proj, geo, drawGhosts, relief: () => ({ base: reliefBase, detail: reliefDetail, T, vp, anims: anims.size }) } };
})();
