// Voice recordings: short spoken notes that invited people record on the site itself.
//
// The recordings are not in this repository. They live on the voice server (server/, a
// Cloudflare Worker), and the player asks it which approved recordings a map has.
// Without a network, or before the server is set up, maps simply play without voices.
//
// A recording is about one thing on a map:
//   step:3          the third step (or step:<id> if the step has an  id )
//   marker:Mocha    a place marker: its  at  name (or its  voice  key, or its label)
//   card:mocha      a picture card: its id in the media list (or its image path)
//
// Listening: 🔊 buttons appear in the caption and under a picture, a 🔊 marks places
// with a recording (click the place), and A plays the step's recording.
// Recording: open an invite link (…/map-player/?invite=…) once; a 🎙 button then appears
// in the bar on the maps the invite names. New recordings wait until approved on admin.html.
(() => {
  'use strict';

  const A = window.Atlas;
  const KEY_TOKEN = 'map-voices:token';    // an invite's secret, kept on this browser
  const KEY_ADMIN = 'map-voices:admin';    // the admin key, if you saved it on admin.html
  const KEY_SERVER = 'map-voices:server';  // for testing against a local server
  const KEY_CONSENT = 'map-voices:consent';
  const MAX_SECONDS = 300;

  const server = (localStorage.getItem(KEY_SERVER) || A.voiceServer || '').replace(/\/+$/, '');

  // An invite link puts its secret in the address once; keep it and take it out of the address.
  const params = new URLSearchParams(location.search);
  if (params.get('invite')) {
    localStorage.setItem(KEY_TOKEN, params.get('invite'));
    params.delete('invite');
    const q = params.toString();
    history.replaceState(null, '', location.pathname + (q ? `?${q}` : '') + location.hash);
  }

  const token = () => localStorage.getItem(KEY_ADMIN) || localStorage.getItem(KEY_TOKEN) || '';
  const authHeaders = () => (token() ? { Authorization: `Bearer ${token()}` } : {});

  let who = null;               // { name, maps, record, family, admin } once the server knows the link
  let scenario = null, stepIndex = 0, state = null, card = null;
  const clipsByMap = new Map(); // map id -> Promise of the approved clips

  const el = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const fmt = (sec) => (sec == null ? '' : `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, '0')}`);

  async function api(path, opts = {}) {
    // Signed-in answers can differ from the public ones, so they don't use the browser's cache.
    const res = await fetch(server + path, {
      ...(token() ? { cache: 'no-store' } : {}), ...opts, headers: { ...authHeaders(), ...(opts.headers || {}) },
    });
    const body = res.headers.get('Content-Type')?.includes('json') ? await res.json() : null;
    if (!res.ok) throw Object.assign(new Error((body && body.error) || `The voice server said ${res.status}`), { status: res.status });
    return body;
  }

  function toast(msg, ok) {
    const t = document.createElement('div');
    t.className = `toast${ok ? ' ok' : ''}`;
    t.textContent = msg;
    el('toasts').appendChild(t);
    setTimeout(() => t.remove(), 6000);
  }

  // ---------------------------------------------------------------------------
  // What a recording is about

  const stepKey = (sc, i) => `step:${(sc.steps[i] && sc.steps[i].id) || i + 1}`;
  const markerKey = (m) => `marker:${m.voice || (typeof m.at === 'string' ? m.at : m.label || m.at.join(','))}`;
  const cardKey = (c) => `card:${c.id || c.image || c.video}`;

  // ---------------------------------------------------------------------------
  // Listening

  function loadClips(map) {
    if (!server) return Promise.resolve([]);
    if (!clipsByMap.has(map)) {
      const get = () => api(`/clips?map=${encodeURIComponent(map)}`).then((r) => r.clips);
      clipsByMap.set(map, get().catch((err) => {
        // A link that was switched off shouldn't stop anyone hearing the public recordings:
        // forgetting it loads the public list again.
        if (err.status === 401 && localStorage.getItem(KEY_TOKEN) && !localStorage.getItem(KEY_ADMIN)) forgetLink(err.message);
        return [];
      }));
    }
    return clipsByMap.get(map);
  }

  let mapClips = [];   // approved clips of the map on screen
  const clipsFor = (target) => mapClips.filter((c) => c.target === target);

  const audio = new Audio();
  audio.preload = 'auto';
  let playingId = null;
  const blobUrls = new Map();

  // Public recordings stream straight from the server; family-only and pending ones need the
  // link's secret, so they are fetched first.
  async function srcFor(clip) {
    if (!clip.family && clip.status !== 'pending') return `${server}/audio/${clip.id}`;
    if (!blobUrls.has(clip.id)) {
      const res = await fetch(`${server}/audio/${clip.id}`, { headers: authHeaders() });
      if (!res.ok) throw new Error('Could not load that recording.');
      blobUrls.set(clip.id, URL.createObjectURL(await res.blob()));
    }
    return blobUrls.get(clip.id);
  }

  let playingClip = null;
  async function play(clip, what) {
    playingClip = { ...clip, what: what || clip.what || '' };
    if (playingId === clip.id) {
      if (audio.paused) audio.play().catch(() => {}); else audio.pause();
      return;
    }
    audio.pause();
    playingId = clip.id;
    refreshChips();
    try {
      audio.src = await srcFor(clip);
      if (playingId !== clip.id) return;
      await audio.play();
    } catch (err) {
      if (playingId === clip.id) { playingId = null; refreshChips(); }
      if (err.name !== 'AbortError') toast(err.message && !/play\(\)/.test(err.message) ? err.message : 'That recording could not be played.');
    }
  }

  function stop() {
    audio.pause();
    playingId = null;
    refreshChips();
  }

  audio.addEventListener('ended', () => { playingId = null; refreshChips(); });
  audio.addEventListener('pause', refreshChips);
  audio.addEventListener('play', refreshChips);
  audio.addEventListener('timeupdate', () => {
    if (!audio.duration || !isFinite(audio.duration)) return;
    const p = `${(audio.currentTime / audio.duration) * 100}%`;
    for (const b of document.querySelectorAll(`.voice[data-id="${playingId}"], #voice-now`)) b.style.setProperty('--p', p);
  });
  el('voice-now').querySelector('b').onclick = () => { if (playingClip) play(playingClip); };
  el('voice-now').querySelector('span').onclick = () => { if (playingClip) play(playingClip); };
  el('voice-now').querySelector('button').onclick = (ev) => { ev.currentTarget.blur(); stop(); };

  // 🔊 buttons for the clips about one thing.
  function chips(box, list) {
    if (!box) return;
    box.innerHTML = list.map((c) => `<button class="voice" data-id="${esc(c.id)}" title="Play (A plays the step's first)">` +
      `<b>🔊</b><span>${esc(c.by)}${c.lang ? ` · ${esc(c.lang)}` : ''}${c.family ? ' · family' : ''}</span>` +
      `<i>${fmt(c.duration)}</i></button>`).join('');
    box.hidden = !list.length;
    for (const b of box.querySelectorAll('.voice')) {
      const clip = list.find((c) => c.id === b.dataset.id);
      b.onclick = (ev) => { ev.stopPropagation(); b.blur(); play(clip, box.id === 'card-voices' ? (card && card.title) || 'picture' : 'this step'); };
    }
    refreshChips();
  }

  function refreshChips() {
    // The bar above the controls says what is playing, wherever it was started from.
    const now = el('voice-now');
    if (playingId && playingClip) {
      now.hidden = false;
      now.querySelector('b').textContent = audio.paused ? '▶' : '⏸';
      now.querySelector('span').textContent = `${playingClip.by || 'You'}${playingClip.what ? ` · ${playingClip.what}` : ''}`;
    } else now.hidden = true;
    for (const b of document.querySelectorAll('.voice')) {
      const on = b.dataset.id === playingId;
      b.classList.toggle('playing', on && !audio.paused);
      b.classList.toggle('current', on);
      b.querySelector('b').textContent = on && !audio.paused ? '⏸' : '🔊';
      if (!on) b.style.removeProperty('--p');
    }
  }

  function renderListening() {
    if (!scenario) return;
    const step = clipsFor(stepKey(scenario, stepIndex));
    chips(el('cap-voices'), step);
    chips(el('p-voices'), step);
    chips(el('card-voices'), card ? clipsFor(cardKey(card)) : []);
    // Warm the cache for this step's first public recording, so A starts at once.
    if (step[0] && !step[0].family) fetch(`${server}/audio/${step[0].id}`, { priority: 'low' }).catch(() => {});
  }

  // ---------------------------------------------------------------------------
  // Hooks the player calls

  async function onStep(sc, i, s) {
    const mapChanged = !scenario || scenario.id !== sc.id;
    const stepChanged = mapChanged || i !== stepIndex;
    scenario = sc; stepIndex = i; state = s;
    if (stepChanged && playingId && !audio.paused) stop();
    if (mapChanged) {
      mapClips = [];
      const id = sc.id;
      const pending = loadClips(id);
      const list = await pending;
      // Ignore an answer that a newer one replaced (another map, or the link was just checked).
      if (!scenario || scenario.id !== id || clipsByMap.get(id) !== pending) return;
      mapClips = list;
      if (window.MapPlayer) window.MapPlayer.refreshMarkers();
    }
    renderListening();
    renderRecorder();
  }

  function onCard(c) {
    card = c;
    chips(el('card-voices'), c ? clipsFor(cardKey(c)) : []);
    renderTargets();
  }

  // A marker plays its recordings in turn, one per click.
  const markerTurn = new Map();
  function playMarker(m) {
    const list = clipsFor(markerKey(m));
    if (!list.length) return;
    const key = markerKey(m);
    const playingHere = list.findIndex((c) => c.id === playingId);
    if (playingHere >= 0 && !audio.paused) { stop(); markerTurn.set(key, playingHere + 1); return; }
    const n = (markerTurn.get(key) || 0) % list.length;
    markerTurn.set(key, n);
    play(list[n], m.label || (typeof m.at === 'string' ? m.at : ''));
  }

  function toggleStep() {
    if (!scenario) return;
    const list = clipsFor(stepKey(scenario, stepIndex));
    if (!list.length) return;
    const here = list.find((c) => c.id === playingId);
    if (here) play(here); else play(list[0], 'this step');
  }

  A.voices = {
    onStep, onCard, playMarker, toggleStep,
    hasMarker: (m) => mapClips.some((c) => c.target === markerKey(m)),
    status: () => ({ id: playingId, paused: audio.paused, time: audio.currentTime, src: audio.src }),
    keys: { stepKey, markerKey, cardKey },
  };

  // ---------------------------------------------------------------------------
  // Recording

  function forgetLink(reason) {
    if (!localStorage.getItem(KEY_TOKEN) && !who) return;
    localStorage.removeItem(KEY_TOKEN);
    who = null;
    el('rec-btn').hidden = true;
    el('recorder').hidden = true;
    if (reason) toast(`${reason} Ask for a new invite link.`);
    reloadMap();
  }

  // Ask again for the map's recordings (after a link was checked or forgotten).
  async function reloadMap() {
    clipsByMap.clear();
    if (!scenario) return;
    const id = scenario.id;
    const pending = loadClips(id);
    const list = await pending;
    if (!scenario || scenario.id !== id || clipsByMap.get(id) !== pending) return;
    mapClips = list;
    if (window.MapPlayer) window.MapPlayer.refreshMarkers();
    renderListening();
  }

  async function checkLink() {
    if (!server || !token()) return;
    try {
      who = await api('/me');
    } catch (err) {
      if (err.status === 401 && !localStorage.getItem(KEY_ADMIN)) forgetLink(err.message);
      return;
    }
    el('rec-btn').hidden = !who.record;
    if (who.family) reloadMap();      // a family link hears more than the public list
    renderRecorder();
  }

  const mayRecordHere = () => who && who.record && scenario && (who.maps.includes('*') || who.maps.includes(scenario.id));
  const mapTitle = (id) => (A.scenarios.find((s) => s.id === id) || { title: id }).title;

  // What can be recorded about, on the step on screen.
  function targets() {
    if (!scenario) return [];
    const step = scenario.steps[stepIndex] || {};
    const list = [{ key: stepKey(scenario, stepIndex), label: `This step: ${step.title || `step ${stepIndex + 1}`}` }];
    if (card) list.push({ key: cardKey(card), label: `This picture: ${card.title || card.id || 'picture'}` });
    const seen = new Set();
    for (const m of (state && state.markers) || []) {
      const key = markerKey(m);
      if (seen.has(key)) continue;
      seen.add(key);
      list.push({ key, label: `Place: ${m.label || (typeof m.at === 'string' ? m.at : 'a marker')}` });
    }
    return list;
  }

  const rec = { recorder: null, stream: null, chunks: [], blob: null, url: null, seconds: 0, timer: null, target: null, meter: null };

  function renderTargets() {
    const sel = el('rec-target');
    if (!sel || rec.recorder) return;   // keep what is being recorded about while recording
    const keep = sel.value;
    const list = targets();
    sel.innerHTML = list.map((t) => `<option value="${esc(t.key)}">${esc(t.label)}</option>`).join('');
    if (list.some((t) => t.key === keep)) sel.value = keep;
  }

  function renderRecorder() {
    if (!who || el('recorder').hidden) return;
    el('rec-who').textContent = who.admin ? 'Recording with the admin key' : `Recording as ${who.name}`;
    const here = mayRecordHere();
    el('rec-here').hidden = !here;
    el('rec-elsewhere').hidden = here;
    if (!here) {
      const maps = who.maps.includes('*') ? 'any map' : who.maps.map(mapTitle).join(', ');
      el('rec-elsewhere').innerHTML = `Your link lets you record on: <b>${esc(maps)}</b>. Choose one of those with ☰.`;
      return;
    }
    renderTargets();
    el('rec-consent-row').hidden = localStorage.getItem(KEY_CONSENT) === 'yes';
    renderMine();
  }

  function setRecState(mode) {
    // idle → recording → recorded (listen / again / send) → sending
    const r = el('recorder');
    r.dataset.mode = mode;
    el('rec-go').textContent = mode === 'recording' ? '■ Stop' : '● Record';
    el('rec-go').classList.toggle('on', mode === 'recording');
    el('rec-go').hidden = mode === 'recorded' || mode === 'sending';
    el('rec-after').hidden = !(mode === 'recorded' || mode === 'sending');
    el('rec-send').disabled = mode === 'sending';
    el('rec-target').disabled = mode !== 'idle' && mode !== 'recorded';
  }

  function pickMime() {
    const types = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus'];
    return types.find((t) => window.MediaRecorder && MediaRecorder.isTypeSupported(t)) || '';
  }

  async function startRecording() {
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      toast('This browser cannot record. Try Chrome, Edge or Safari, on the live site (https).');
      return;
    }
    try {
      rec.stream = await navigator.mediaDevices.getUserMedia({
        audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
    } catch {
      toast('The microphone is blocked. Allow it for this site in the browser, then try again.');
      return;
    }
    discard();
    rec.target = el('rec-target').value;
    rec.targetLabel = el('rec-target').selectedOptions[0]?.textContent || '';
    const mimeType = pickMime();
    rec.recorder = new MediaRecorder(rec.stream, { ...(mimeType ? { mimeType } : {}), audioBitsPerSecond: 64000 });
    rec.chunks = [];
    rec.recorder.ondataavailable = (e) => { if (e.data.size) rec.chunks.push(e.data); };
    rec.recorder.onstop = () => {
      rec.blob = new Blob(rec.chunks, { type: rec.recorder.mimeType || mimeType || 'audio/webm' });
      rec.url = URL.createObjectURL(rec.blob);
      el('rec-preview').src = rec.url;
      rec.recorder = null;
      endStream();
      setRecState('recorded');
    };
    rec.recorder.start(1000);
    rec.seconds = 0;
    rec.started = performance.now();
    el('rec-time').textContent = '0:00';
    rec.timer = setInterval(() => {
      rec.seconds = Math.round((performance.now() - rec.started) / 1000);
      el('rec-time').textContent = fmt(rec.seconds);
      if (rec.seconds >= MAX_SECONDS) stopRecording();
    }, 1000);
    startMeter(rec.stream);
    stop();
    setRecState('recording');
  }

  function stopRecording() {
    clearInterval(rec.timer);
    rec.length = (performance.now() - rec.started) / 1000;
    if (rec.recorder && rec.recorder.state !== 'inactive') rec.recorder.stop();
  }

  function endStream() {
    if (rec.meter) { cancelAnimationFrame(rec.meter.raf); rec.meter.ctx.close().catch(() => {}); rec.meter = null; }
    el('rec-level').style.setProperty('--level', '0');
    if (rec.stream) rec.stream.getTracks().forEach((t) => t.stop());
    rec.stream = null;
  }

  // A bar that moves with the voice, so people can see the microphone is hearing them.
  function startMeter(stream) {
    try {
      const ctx = new AudioContext();
      const an = ctx.createAnalyser();
      an.fftSize = 512;
      ctx.createMediaStreamSource(stream).connect(an);
      const data = new Uint8Array(an.fftSize);
      const loop = () => {
        an.getByteTimeDomainData(data);
        let peak = 0;
        for (const v of data) peak = Math.max(peak, Math.abs(v - 128));
        el('rec-level').style.setProperty('--level', Math.min(1, peak / 70).toFixed(2));
        rec.meter.raf = requestAnimationFrame(loop);
      };
      rec.meter = { ctx, raf: requestAnimationFrame(loop) };
    } catch { /* no meter: recording still works */ }
  }

  function discard() {
    if (rec.url) URL.revokeObjectURL(rec.url);
    rec.blob = null; rec.url = null;
    el('rec-preview').removeAttribute('src');
  }

  async function send() {
    if (!rec.blob) return;
    if (localStorage.getItem(KEY_CONSENT) !== 'yes') {
      if (!el('rec-consent').checked) { toast('Please tick the box to say the recording may be played on this site.'); return; }
      localStorage.setItem(KEY_CONSENT, 'yes');
    }
    setRecState('sending');
    const ext = rec.blob.type.includes('mp4') ? 'm4a' : rec.blob.type.includes('ogg') ? 'ogg' : 'webm';
    const form = new FormData();
    form.append('audio', rec.blob, `voice.${ext}`);
    form.append('map', scenario.id);
    form.append('target', rec.target);
    form.append('label', rec.targetLabel);
    form.append('duration', String(Math.round(rec.length * 10) / 10));
    if (el('rec-lang').value.trim()) form.append('lang', el('rec-lang').value.trim());
    if (el('rec-note').value.trim()) form.append('note', el('rec-note').value.trim());
    try {
      await api('/clips', { method: 'POST', body: form });
      toast(who.admin ? 'Sent. Approve it on the admin page to play it.' : 'Thank you! It will play here once it has been approved.', true);
      discard();
      el('rec-note').value = '';
      setRecState('idle');
      renderMine();
    } catch (err) {
      toast(`Not sent: ${err.message}`);
      setRecState('recorded');
    }
  }

  // The person's own recordings on this map, so they can see what is waiting.
  async function renderMine() {
    const box = el('rec-mine');
    if (!who || who.admin || !scenario) { box.innerHTML = ''; return; }
    let list = [];
    try { list = (await api(`/mine?map=${encodeURIComponent(scenario.id)}`)).clips; } catch { /* offline */ }
    box.innerHTML = list.length
      ? `<h5>Your recordings on this map</h5>${list.map((c) => `<div class="mine" data-id="${esc(c.id)}">` +
        `<span>${esc(c.target_label || c.target)}</span><em>${c.status === 'approved' ? 'playing on the map' : 'waiting for approval'}</em>` +
        `<button class="listen" title="Listen">▶</button>${c.status === 'pending' ? '<button class="take" title="Take it back">✕</button>' : ''}</div>`).join('')}`
      : '';
    for (const row of box.querySelectorAll('.mine')) {
      const c = list.find((x) => x.id === row.dataset.id);
      row.querySelector('.listen').onclick = () => play({ ...c, family: true, by: who.name }, c.target_label || '');  // fetched with the link's secret
      const take = row.querySelector('.take');
      if (take) take.onclick = async () => {
        try { await api(`/clips/${c.id}`, { method: 'DELETE' }); renderMine(); } catch (err) { toast(err.message); }
      };
    }
  }

  function openRecorder(open) {
    el('recorder').hidden = !open;
    el('rec-btn').classList.toggle('on', open);
    if (open) renderRecorder();
    else if (rec.recorder) stopRecording();
  }

  el('rec-btn').onclick = () => openRecorder(el('recorder').hidden);
  el('rec-close').onclick = () => openRecorder(false);
  el('rec-go').onclick = () => (rec.recorder ? stopRecording() : startRecording());
  el('rec-again').onclick = () => { discard(); setRecState('idle'); };
  el('rec-send').onclick = send;
  el('rec-forget').onclick = () => { if (localStorage.getItem(KEY_TOKEN)) forgetLink(); };
  setRecState('idle');

  checkLink();
})();
