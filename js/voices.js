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
// Listening: "Hear …" buttons appear in the caption and under a picture, a speaker badge
// marks places with a recording (click the place), and A plays the step's recording.
// A step's recording also starts by itself when the step opens, after a soft ting-tong
// (Shift+A or the speaker button in the bar switches that off or on; the choice is kept on
// this browser, and the admin page can switch it off for one note).
// A note can come from a source (a podcast, say) set up on the admin page: its button then
// shows the source's icon, the playing bar links to its website, and the list of maps can be
// narrowed to the maps that have its recordings.
// The list of maps opens with a row of faces, one for each person or source with notes, ringed
// when there is one this browser has not played. Pressing a face plays that person's notes in
// turn, each saying which map and step it is about, with a way to open the map there.
// A note is played tidily: the quiet before and after the speaking is skipped and the volume
// is evened out, from measurements made when it was recorded (js/voice-measure.js).
// Recording: open an invite link (https://walkthemap.app/?invite=…) once; a 🎙 button then appears
// in the bar on the maps the invite names. New recordings wait until approved on admin.html.
// Signing in: people on the Cloudflare Access list use "Sign in" on the ? page instead of a
// link. The server sends them back with a pass (…/?signin=…) that is kept like an invite's secret.
(() => {
  'use strict';

  const A = window.Atlas;
  const KEY_TOKEN = 'map-voices:token';    // an invite's secret or a sign-in pass, kept on this browser
  const KEY_ADMIN = 'map-voices:admin';    // the test key saved on admin.html, on this computer only
  const KEY_SERVER = 'map-voices:server';  // for testing against a local server
  const KEY_CONSENT = 'map-voices:consent';
  const KEY_AUTO = 'map-voices:autoplay';  // 'off' when someone switched playing-by-itself off
  const KEY_HEARD = 'map-voices:heard';    // the notes this browser has played from the row of faces
  const MAX_SECONDS = 300;

  const server = (localStorage.getItem(KEY_SERVER) || A.voiceServer || '').replace(/\/+$/, '');
  if (!A.mapsLocal) localStorage.removeItem(KEY_ADMIN);   // the live server takes no key

  // An invite link, or coming back from signing in, puts a secret in the address once;
  // keep it and take it out of the address.
  const params = new URLSearchParams(location.search);
  const given = params.get('signin') || params.get('invite');
  if (given) {
    localStorage.setItem(KEY_TOKEN, given);
    params.delete('invite');
    params.delete('signin');
    const q = params.toString();
    history.replaceState(null, '', location.pathname + (q ? `?${q}` : '') + location.hash);
  }

  // An invite link or a sign-in comes first: opening one says who you are recording as. The admin
  // key saved on admin.html is used only when there is neither, so a link made for one map can be
  // tried on the browser that made it.
  const token = () => localStorage.getItem(KEY_TOKEN) || localStorage.getItem(KEY_ADMIN) || '';
  const authHeaders = () => (token() ? { Authorization: `Bearer ${token()}` } : {});
  const signedIn = () => (localStorage.getItem(KEY_TOKEN) || '').startsWith('s.');   // a sign-in pass, not an invite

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
        if (err.status === 401 && localStorage.getItem(KEY_TOKEN)) forgetLink(err.message);
        return [];
      }));
    }
    return clipsByMap.get(map);
  }

  let mapClips = [];   // approved clips of the map on screen

  // Sources, from the voice server: [{ id, name, link, icon, maps: { 'indus-valley': 9 } }]
  let sources = [];
  const sourceOf = (c) => (c && c.source ? sources.find((s) => s.id === c.source) : null) || null;
  const sourceIcon = (s) => (s && s.icon ? `${server}/sources/${encodeURIComponent(s.id)}/icon` : '');
  async function loadSources() {
    if (!server) return;
    try { sources = (await api('/sources')).sources || []; } catch { return; }
    renderListening();
    renderFaces();
    if (window.MapPlayer && window.MapPlayer.refreshMenu) window.MapPlayer.refreshMenu();
  }
  // What a note's button shows when it isn't playing: its source's icon, or a speaker.
  const idleIcon = (c) => {
    const icon = sourceIcon(sourceOf(c));
    return icon ? `<img class="from" src="${esc(icon)}" alt="">` : ICON_SPEAKER;
  };
  const clipsFor = (target) => mapClips.filter((c) => c.target === target);

  const audio = new Audio();
  audio.preload = 'auto';
  audio.crossOrigin = 'anonymous';   // lets the volume be evened out for recordings fetched from the voice server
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

  const ICON_SPEAKER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/><path class="wave" d="M15.5 8.5a5 5 0 0 1 0 7M18 5.5a9 9 0 0 1 0 13"/></svg>';
  const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>';
  const ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>';

  // Where a note's speaking starts and ends, in seconds into the file.
  const startOf = (c) => (c && c.start > 0 ? c.start : 0);
  const endOf = (c) => (c && c.end > startOf(c) ? c.end : null);
  const lengthOf = (c) => (c.duration == null ? null : Math.max(1, (endOf(c) || c.duration) - startOf(c)));

  // Evening out the volume: the player's sound goes through a volume control and a gentle
  // compressor (which softens sudden loud moments). Set up the first time a note needs it.
  let sound = null;   // { ctx, gain }
  function setLevel(gain) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!sound && (gain === 1 || !Ctx)) { audio.volume = Math.min(1, gain); return; }
    try {
      if (!sound) {
        const ctx = chimeCtx = chimeCtx || new Ctx();
        const vol = ctx.createGain();
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -20; comp.knee.value = 12; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.25;
        ctx.createMediaElementSource(audio).connect(vol).connect(comp).connect(ctx.destination);
        sound = { ctx, gain: vol.gain };
      }
      if (sound.ctx.state === 'suspended') sound.ctx.resume().catch(() => {});
      sound.gain.value = gain;
    } catch { audio.volume = Math.min(1, gain); }
  }

  // Ting-tong: two soft bell notes, made here so there is no sound file to fetch.
  // Returns how many milliseconds to wait before the voice starts (0 if it can't sound).
  let chimeCtx = null;
  function chime() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return 0;
    try {
      chimeCtx = chimeCtx || new Ctx();
      if (chimeCtx.state === 'suspended') chimeCtx.resume().catch(() => {});
      const t0 = chimeCtx.currentTime + 0.03;
      for (const [hz, at] of [[659.25, 0], [523.25, 0.4]]) {       // E then C: ting, tong
        for (const [mult, loud] of [[1, 0.2], [2, 0.05]]) {         // the note and a quiet octave above it
          const osc = chimeCtx.createOscillator();
          const gain = chimeCtx.createGain();
          osc.type = 'sine';
          osc.frequency.value = hz * mult;
          gain.gain.setValueAtTime(0.0001, t0 + at);
          gain.gain.exponentialRampToValueAtTime(loud, t0 + at + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, t0 + at + 1.1);
          osc.connect(gain).connect(chimeCtx.destination);
          osc.start(t0 + at);
          osc.stop(t0 + at + 1.15);
        }
      }
      return 1050;
    } catch { return 0; }
  }

  // Playing by itself: when a step opens and has a recording, ting-tong, then the recording.
  // Browsers only let a page make sound after someone has pressed a key or clicked, so the
  // very first step of a visit stays quiet until then.
  let autoTimer = null;
  const autoOn = () => localStorage.getItem(KEY_AUTO) !== 'off';
  function cancelAuto() { clearTimeout(autoTimer); autoTimer = null; }
  function autoPlayStep() {
    cancelAuto();
    if (!autoOn() || !scenario || rec.recorder || !el('recorder').hidden) return;   // not over someone recording
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
    const clip = clipsFor(stepKey(scenario, stepIndex)).find((c) => c.auto !== false);   // the admin page can keep a note for asking only
    if (!clip || playingId === clip.id) return;
    const wait = chime();
    autoTimer = setTimeout(() => { autoTimer = null; play(clip, 'this step', true); }, wait);
  }
  function toggleAuto() {
    const on = !autoOn();
    if (on) localStorage.removeItem(KEY_AUTO); else localStorage.setItem(KEY_AUTO, 'off');
    if (!on) { cancelAuto(); stop(); }
    toast(on ? 'Voice notes play by themselves when a step opens.' : 'Voice notes wait until you press A or the Hear button.', true);
    showAuto();
    if (on) autoPlayStep();
  }
  // The speaker button in the bar: there when this map has notes on its steps.
  function showAuto() {
    const b = el('auto-btn');
    const on = autoOn();
    b.hidden = !mapClips.some((c) => c.target.startsWith('step:'));
    b.classList.toggle('off', !on);
    b.title = on ? 'Voice notes play by themselves: on. Click to switch off (Shift+A)' : 'Voice notes play by themselves: off. Click to switch on (Shift+A)';
    b.setAttribute('aria-pressed', String(on));
  }

  let playingClip = null;
  async function play(clip, what, quiet) {
    cancelAuto();
    playingClip = { ...clip, what: what || clip.what || '' };
    if (playingId === clip.id) {
      if (audio.paused) { if (sound && sound.ctx.state === 'suspended') sound.ctx.resume().catch(() => {}); audio.play().catch(() => {}); } else audio.pause();
      return;
    }
    audio.pause();
    playingId = clip.id;
    refreshChips();
    try {
      audio.src = await srcFor(clip);
      if (playingId !== clip.id) return;
      setLevel(clip.gain > 0 ? clip.gain : 1);
      // Skip the quiet before the speaking starts (as soon as the file knows how long it is).
      const from = startOf(clip);
      if (from) {
        const seek = () => { if (playingId === clip.id && audio.currentTime < from) audio.currentTime = from; };
        if (audio.readyState >= 1) seek(); else audio.addEventListener('loadedmetadata', seek, { once: true });
      }
      await audio.play();
      count(clip.map || (scenario && scenario.id), 'note');
    } catch (err) {
      if (playingId === clip.id) { playingId = null; refreshChips(); }
      if (err.name !== 'AbortError' && !quiet) toast(err.message && !/play\(\)/.test(err.message) ? err.message : 'That recording could not be played.');
    }
  }

  function stop() {
    cancelAuto();
    audio.pause();
    playingId = null;
    refreshChips();
  }

  audio.addEventListener('ended', () => { const id = playingId; playingId = null; refreshChips(); storyEnded(id); });
  audio.addEventListener('pause', refreshChips);
  audio.addEventListener('play', refreshChips);
  audio.addEventListener('timeupdate', () => {
    if (!audio.duration || !isFinite(audio.duration)) return;
    // The note is over where the speaking ends, not where the file does.
    const from = startOf(playingClip), to = endOf(playingClip) || audio.duration;
    if (playingId && audio.currentTime >= to && to < audio.duration) { const id = playingId; stop(); storyEnded(id); return; }
    const p = `${Math.min(100, Math.max(0, ((audio.currentTime - from) / Math.max(0.1, to - from)) * 100))}%`;
    for (const b of document.querySelectorAll(`.voice[data-id="${playingId}"], #voice-now, .story-bars s[data-id="${playingId}"]`)) b.style.setProperty('--p', p);
  });
  el('voice-now').querySelector('b').onclick = () => { if (playingClip) play(playingClip); };
  el('voice-now').querySelector('span').onclick = () => { if (playingClip) play(playingClip); };
  el('voice-now').querySelector('button').onclick = (ev) => { ev.currentTarget.blur(); stop(); };

  // 🔊 buttons for the clips about one thing.
  function chips(box, list) {
    if (!box) return;
    box.innerHTML = list.map((c) => `<button class="voice" data-id="${esc(c.id)}" title="Play or pause (A plays the step's first)">` +
      `<b>${idleIcon(c)}</b><span>Hear ${esc(c.by)}${c.lang ? ` · ${esc(c.lang)}` : ''}${c.family ? ' · family' : ''}</span>` +
      `<i>${fmt(lengthOf(c))}</i></button>`).join('');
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
      // A note from a source links to it: the credit, and where to hear the rest.
      const from = sourceOf(playingClip);
      const link = now.querySelector('a');
      link.hidden = !(from && from.link);
      if (from && from.link) {
        link.href = from.link;
        link.textContent = `${from.link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '')} ↗`;
        link.title = `From ${from.name}: open their website`;
      }
    } else now.hidden = true;
    for (const b of document.querySelectorAll('.voice')) {
      const on = b.dataset.id === playingId;
      b.classList.toggle('playing', on && !audio.paused);
      b.classList.toggle('current', on);
      const icon = on && !audio.paused ? ICON_PAUSE : idleIcon(mapClips.find((c) => c.id === b.dataset.id));
      const holder = b.querySelector('b');
      if (holder.dataset.icon !== icon) { holder.dataset.icon = icon; holder.innerHTML = icon; }
      if (!on) b.style.removeProperty('--p');
    }
    refreshStory();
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
  // The row of faces on the list of maps

  // The newest notes of every map, newest first: [{ id, map, target, label, by, source, at, … }],
  // and who can be heard on each map: [{ map, source, by, n }]. An older voice server has no
  // /feed: the list of maps then shows no faces.
  let feedClips = [], feedVoices = [];
  let feedAsked = 0;
  async function loadFeed() {
    if (!server) return;
    const asked = ++feedAsked;
    let r = null;
    try { r = await api('/feed'); } catch { /* no faces */ }
    if (A.loadMaps) await A.loadMaps();  // the maps may still be coming from the map server
    if (asked !== feedAsked) return;
    const known = (x) => A.scenarios.some((s) => s.id === x.map);
    feedClips = ((r && r.clips) || []).filter(known);
    feedVoices = ((r && r.voices) || []).filter(known);
    if (story && !faces().some((f) => f.key === story.key)) closeStory();
    renderFaces();
    if (window.MapPlayer && window.MapPlayer.refreshMenu) window.MapPlayer.refreshMenu();
  }

  let heard = new Set();
  try { heard = new Set(JSON.parse(localStorage.getItem(KEY_HEARD) || '[]')); } catch { /* start again */ }
  function markHeard(id) {
    if (heard.has(id)) return;
    heard.add(id);
    try { localStorage.setItem(KEY_HEARD, JSON.stringify([...heard].slice(-600))); } catch { /* private window */ }
  }

  // A person is known by name, a source by its id. A face is the source's icon, the person's picture
  // from their profile (the server adds it to notes they recorded signed in), or the name's first
  // letter on a colour that stays the same for that name.
  const FACE_COLORS = ['#c8412f', '#2f7fc4', '#7a5aa6', '#2e8b6f', '#b9770e', '#b5477a', '#4a6fa5', '#5c8a2e'];
  const whoKey = (c) => (c.source && sourceOf(c) ? `s:${c.source}` : `p:${String(c.by || '').trim().toLowerCase()}`);
  const whoName = (c) => (sourceOf(c) ? sourceOf(c).name : c.by || 'Someone');
  function faceHtml(c) {
    const icon = sourceIcon(sourceOf(c));
    if (icon) return `<span class="face"><img src="${esc(icon)}" alt=""></span>`;
    if (c.picture) return `<span class="face"><img src="${esc(c.picture)}" alt=""></span>`;
    const name = whoName(c);
    let h = 0;
    for (const ch of name.toLowerCase()) h = (h * 31 + ch.codePointAt(0)) % 9973;
    return `<span class="face" style="background:${FACE_COLORS[h % FACE_COLORS.length]}">${esc([...name.trim()][0] || '?').toUpperCase()}</span>`;
  }

  // One entry per person or source: their newest notes, oldest first, the way they are played.
  const STORY_MAX = 12;
  function faces() {
    const by = new Map();
    for (const c of feedClips) {
      const key = whoKey(c);
      if (!by.has(key)) by.set(key, { key, name: whoName(c), sample: c, notes: [], newest: c.at || 0 });
      const f = by.get(key);
      if (f.notes.length < STORY_MAX) f.notes.unshift(c);
      if (!f.sample.picture && c.picture) f.sample = c;
    }
    const list = [...by.values()];
    for (const f of list) f.fresh = f.notes.filter((c) => !heard.has(c.id)).length;
    // Someone with a note not yet played comes first, then whoever spoke most recently.
    return list.sort((a, b) => (b.fresh > 0) - (a.fresh > 0) || b.newest - a.newest);
  }

  // Which step a note belongs to, and what to call the thing it is about.
  function whereIs(c) {
    const sc = A.scenarios.find((s) => s.id === c.map);
    if (!sc) return null;
    const cut = c.target.indexOf(':');
    const kind = c.target.slice(0, cut), key = c.target.slice(cut + 1);
    const safe = (fn) => { try { return fn(); } catch { return false; } };
    let i = -1;
    if (kind === 'step') {
      i = sc.steps.findIndex((st) => st.id === key);
      if (i < 0 && /^\d+$/.test(key)) i = Number(key) - 1;
    } else if (kind === 'marker') {
      i = sc.steps.findIndex((st) => (st.markers || []).some((m) => safe(() => markerKey(m) === c.target)));
    } else {
      i = sc.steps.findIndex((st) => [].concat(st.media || [], (st.markers || []).map((m) => m.media)).flat()
        .some((x) => x && (typeof x === 'string' ? `card:${x}` : safe(() => cardKey(x))) === c.target));
    }
    const found = i >= 0 && i < sc.steps.length;
    const said = String(c.label || '').replace(/^(This step|This picture|Place):\s*/, '');
    const stepTitle = found ? sc.steps[i].title || `Step ${i + 1}` : '';
    return { sc, index: found ? i : 0, found, title: (kind === 'step' ? stepTitle || said : said || stepTitle) || sc.title };
  }

  function ago(at) {
    if (!at) return '';
    const days = Math.floor((Date.now() - at) / 86400000);
    if (days < 1) { const h = Math.floor((Date.now() - at) / 3600000); return h < 1 ? 'Just now' : h === 1 ? 'An hour ago' : `${h} hours ago`; }
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    if (days < 14) return 'Last week';
    if (days < 60) return `${Math.floor(days / 7)} weeks ago`;
    return new Date(at).toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  }

  let story = null;   // the face that is open: { key, i }
  function renderFaces() {
    const box = el('menu-faces');
    if (!box) return;
    const list = faces();
    box.hidden = !list.length;
    box.innerHTML = list.map((f) => `<button class="story-face${f.fresh ? ' fresh' : ''}${story && story.key === f.key ? ' open' : ''}" data-key="${esc(f.key)}" ` +
      `title="Hear ${esc(f.name)}" aria-pressed="${!!(story && story.key === f.key)}">${faceHtml(f.sample)}<b>${esc(f.name)}</b>` +
      `<i>${f.fresh ? `${f.fresh} new` : `${f.notes.length} ${f.notes.length === 1 ? 'note' : 'notes'}`}</i></button>`).join('');
    for (const b of box.querySelectorAll('.story-face')) {
      b.onclick = () => { b.blur(); if (story && story.key === b.dataset.key) closeStory(); else openStory(b.dataset.key); };
    }
  }

  // Pressing a face starts at the first note not yet played here, or at the first one.
  function openStory(key) {
    const f = faces().find((x) => x.key === key);
    if (!f) return;
    const at = f.notes.findIndex((c) => !heard.has(c.id));
    story = { key, i: Math.max(0, at) };
    showNote(true);
  }

  function closeStory() {
    if (!story) return;
    const mine = faces().find((x) => x.key === story.key);
    if (mine && mine.notes.some((c) => c.id === playingId)) stop();
    story = null;
    const box = el('menu-story');
    if (box) { box.hidden = true; box.innerHTML = ''; }
    renderFaces();
  }

  function showNote(start) {
    const box = el('menu-story');
    const f = story && faces().find((x) => x.key === story.key);
    if (!box || !f) { story = null; return; }
    story.i = Math.max(0, Math.min(f.notes.length - 1, story.i));
    const c = f.notes[story.i], at = whereIs(c), n = f.notes.length;
    const from = sourceOf(c);
    const tags = `${c.lang ? `<em>${esc(c.lang)}</em>` : ''}${c.family ? '<em>family</em>' : ''}`;
    box.hidden = false;
    box.innerHTML =
      `<div class="story-bars">${f.notes.map((x, i) => `<s class="${i < story.i ? 'done' : i === story.i ? 'now' : ''}"${i === story.i ? ` data-id="${esc(x.id)}"` : ''}><i></i></s>`).join('')}</div>` +
      `<header>${faceHtml(c)}<div><b>${esc(f.name)}${tags}</b><span>${esc(ago(c.at))}${n > 1 ? ` · ${story.i + 1} of ${n}` : ''}` +
      `${from && from.link ? ` · <a href="${esc(from.link)}" target="_blank" rel="noopener">${esc(from.link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, ''))} ↗</a>` : ''}</span></div>` +
      '<button class="story-close" title="Close">✕</button></header>' +
      `<button class="story-about" title="Open the map here"><div><b>${esc(at.title)}</b><span>${esc(at.sc.title)}${at.found ? ` · step ${at.index + 1}` : ''}</span></div><u>See it on the map →</u></button>` +
      `<div class="story-row"><button class="story-step" data-go="-1" title="The note before"${story.i ? '' : ' disabled'}>‹</button>` +
      `<button class="story-play" title="Play or pause"></button>` +
      `<button class="story-step" data-go="1" title="The next note"${story.i < n - 1 ? '' : ' disabled'}>›</button><time>${fmt(lengthOf(c))}</time></div>`;
    box.querySelector('.story-close').onclick = closeStory;
    box.querySelector('.story-about').onclick = () => {
      const { sc, index } = at;
      story = null; box.hidden = true; box.innerHTML = '';
      renderFaces();
      if (window.MapPlayer && window.MapPlayer.openMap) window.MapPlayer.openMap(sc.id, index);
    };
    box.querySelector('.story-play').onclick = (ev) => { ev.currentTarget.blur(); playNote(c, at); };
    for (const b of box.querySelectorAll('.story-step')) b.onclick = () => { story.i += Number(b.dataset.go); showNote(true); };
    if (start && playingId !== c.id) playNote(c, at);
    renderFaces();
    refreshStory();
  }

  function playNote(c, at) {
    markHeard(c.id);
    play(c, at.title);
    renderFaces();
  }

  // The open face's play button and bars follow what is playing.
  function refreshStory() {
    const box = el('menu-story');
    const b = box && box.querySelector('.story-play');
    if (!b) return;
    const now = box.querySelector('.story-bars s.now');
    const on = !!now && now.dataset.id === playingId;
    const icon = on && !audio.paused ? ICON_PAUSE : ICON_PLAY;
    if (b.dataset.icon !== icon) { b.dataset.icon = icon; b.innerHTML = icon; }
    if (now && !on) now.style.removeProperty('--p');
  }

  // A note that reached its end moves on to the person's next one.
  function storyEnded(id) {
    const f = story && faces().find((x) => x.key === story.key);
    if (!f || !f.notes[story.i] || f.notes[story.i].id !== id) return;
    if (story.i < f.notes.length - 1) { story.i += 1; showNote(true); } else refreshStory();
  }

  // For a map's card in the list: the faces of those who talk on it.
  function mapLine(mapId) {
    const by = new Map();
    for (const v of feedVoices) {
      if (v.map !== mapId) continue;
      const key = whoKey(v);
      if (!by.has(key)) by.set(key, { sample: v, name: whoName(v), n: 0 });
      if (!by.get(key).sample.picture && v.picture) by.get(key).sample = v;
      by.get(key).n += v.n;
    }
    const list = [...by.values()].sort((a, b) => b.n - a.n);
    if (!list.length) return '';
    const text = list.length === 1 ? `${esc(list[0].name)} talks here` : `${list.length} voices here`;
    return `<em class="talks"><span>${list.slice(0, 4).map((x) => faceHtml(x.sample)).join('')}</span>${text}</em>`;
  }

  // ---------------------------------------------------------------------------
  // How often each map is opened and followed to its last step, for its makers (My maps). Nothing
  // about who is counted is sent; drafts aren't counted.
  let counted = { map: null, end: false };
  function count(map, kind) {
    if (!server || !map || (A.draft && A.draft.map === map)) return;
    fetch(`${server}/seen`, {
      method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ map, kind }),
    }).catch(() => {});
  }

  // Hooks the player calls

  async function onStep(sc, i, s) {
    const mapChanged = !scenario || scenario.id !== sc.id;
    const stepChanged = mapChanged || i !== stepIndex;
    scenario = sc; stepIndex = i; state = s;
    if (counted.map !== sc.id) { counted = { map: sc.id, end: false }; count(sc.id, 'open'); }
    if (!counted.end && sc.steps.length > 1 && i === sc.steps.length - 1) { counted.end = true; count(sc.id, 'end'); }
    if (stepChanged) cancelAuto();
    if (stepChanged && playingId) stop();   // a note belongs to its step, playing or paused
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
    showAuto();
    if (stepChanged) autoPlayStep();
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
    onStep, onCard, playMarker, toggleStep, toggleAuto,
    // For the list of maps: the sources that have recordings on at least one map.
    sources: () => sources.filter((s) => Object.keys(s.maps || {}).length).map((s) => ({ ...s, iconUrl: sourceIcon(s) })),
    // A recording is playing or about to: "play through the steps" waits for it to finish.
    busy: () => !!autoTimer || (!!playingId && !audio.paused && !audio.ended),
    hasMarker: (m) => mapClips.some((c) => c.target === markerKey(m)),
    // For the list of maps: who can be heard on a map (a line for its card), and closing the open face.
    mapLine, closeStory,
    status: () => ({ id: playingId, paused: audio.paused, time: audio.currentTime, src: audio.src, level: sound ? sound.gain.value : audio.volume }),
    keys: { stepKey, markerKey, cardKey },
  };

  // ---------------------------------------------------------------------------
  // Recording

  function forgetLink(reason) {
    if (!localStorage.getItem(KEY_TOKEN) && !who) return;
    const wasSignedIn = signedIn();
    localStorage.removeItem(KEY_TOKEN);
    who = null;
    el('rec-btn').hidden = true;
    el('recorder').hidden = true;
    if (reason) toast(wasSignedIn ? `${reason} Sign in again from the ? page.` : `${reason} Ask for a new invite link.`);
    offerSignIn();
    reloadMap();
    loadFeed();
    if (localStorage.getItem(KEY_ADMIN)) checkLink();   // back to the admin key, if this browser has one
  }

  // "Sign in" on the ? page and in the list of maps: only on the live site (a copy opened from disk
  // can't come back from signing in), when the server has Cloudflare Access set up, and nobody is signed in.
  let canSignIn = false;
  async function offerSignIn() {
    const row = el('signin-row');
    row.hidden = true;
    renderAccount();
    if (!server || token() || !/^https?:$/.test(location.protocol)) return;
    try { canSignIn = !!(await api('/')).signin; } catch { /* no network: no sign-in */ }
    row.hidden = !canSignIn || !!token();
    renderAccount();
  }

  // The person in the bar: the first letter of who is signed in, or Sign in. It opens a small box
  // with who you are, Sign out, and the way to make a map.
  function renderAccount() {
    const btn = el('acct-btn');
    const pop = el('acct-pop');
    if (!btn) return;
    const mine = !!(who && token());
    btn.hidden = !mine && !canSignIn;
    btn.classList.toggle('signed-in', mine);
    btn.classList.toggle('news', !!(mine && who.unread));
    const face = (name, picture) => (picture ? `<img src="${esc(picture)}" alt="">` : esc((name || '?').slice(0, 1).toUpperCase()));
    btn.querySelector('.avatar').innerHTML = mine ? face(who.name, who.picture) : '';
    btn.title = mine ? `${who.name}${signedIn() ? ' (signed in)' : ''}` : 'Sign in';
    const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
    const item = (href, act, d, label) => (href
      ? `<a class="item" href="${href}">${icon(d)}${label}</a>`
      : `<button class="item" data-act="${act}">${icon(d)}${label}</button>`);
    const make = item('make.html', '', ICONS.make, 'Make a map');
    const head = (name, note, picture) => `<div class="who"><span class="avatar">${face(name, picture)}</span><span><b>${esc(name)}</b>${note ? `<small>${note}</small>` : ''}</span></div>`;
    if (mine && signedIn()) {
      const news = who.unread ? ` <span class="dot" title="${who.unread} new">${who.unread}</span>` : '';
      pop.innerHTML = head(who.name, who.admin ? 'owner' : '', who.picture)
        + (who.write ? item('my.html', '', ICONS.maps, `My maps${news}`) : '')
        + (who.admin ? item('admin.html', '', ICONS.admin, 'Admin') : '')
        + make + item('', 'out', ICONS.out, 'Sign out');
    } else if (mine && !localStorage.getItem(KEY_TOKEN)) {   // the test key saved on admin.html, on this computer
      pop.innerHTML = head('Test key', 'this computer only') + make;
    } else if (mine) {
      pop.innerHTML = head(who.name, 'invite link') + make + item('', 'out', ICONS.forget, 'Forget link');
    } else {
      pop.innerHTML = item('', 'in', ICONS.in, 'Sign in') + make + item('make.html#ask', '', ICONS.ask, 'Ask to join');
    }
    const act = (name, fn) => { const b = pop.querySelector(`[data-act="${name}"]`); if (b) b.onclick = fn; };
    act('out', () => { showAccount(false); forgetLink(); });
    act('in', signIn);
  }

  // Line icons for the box (24×24, drawn with the stroke colour).
  const ICONS = {
    in: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/>',
    out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>',
    make: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    ask: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    admin: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13l3.5 7v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/>',
    forget: '<path d="M18 6 6 18M6 6l12 12"/>',
    maps: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  };

  function showAccount(open) {
    const btn = el('acct-btn');
    const pop = el('acct-pop');
    pop.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.classList.toggle('on', open);
    if (!open) return;
    const r = btn.getBoundingClientRect();
    const w = pop.offsetWidth;
    pop.style.left = `${Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2))}px`;
  }
  el('acct-btn').onclick = (ev) => { ev.stopPropagation(); showAccount(el('acct-pop').hidden); };
  document.addEventListener('click', (ev) => { if (!el('acct-pop').hidden && !el('acct-pop').contains(ev.target)) showAccount(false); });
  document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && !el('acct-pop').hidden) showAccount(false); });

  // Cloudflare Access asks who you are on the server's /signin, which sends the browser back here.
  function signIn() {
    location.href = `${server}/signin?back=${encodeURIComponent(location.href)}`;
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
    showAuto();
  }

  async function checkLink() {
    offerSignIn();
    if (!server || !token()) return;
    try {
      who = await api('/me');
    } catch (err) {
      if (err.status === 401 && localStorage.getItem(KEY_TOKEN)) forgetLink(err.message);
      return;
    }
    el('rec-btn').hidden = !who.record;
    if (who.family) { reloadMap(); loadFeed(); }   // a family link hears more than the public list
    renderRecorder();
    renderAccount();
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
      const blob = rec.blob = new Blob(rec.chunks, { type: rec.recorder.mimeType || mimeType || 'audio/webm' });
      rec.url = URL.createObjectURL(rec.blob);
      el('rec-preview').src = rec.url;
      // Find the quiet at each end and how loud the speaking is; the note is played without the
      // quiet and at an even volume. Listening here starts where the speaking does, too.
      rec.tidy = null;
      rec.measuring = Promise.resolve(A.measureVoice ? A.measureVoice(blob) : null).catch(() => null).then((m) => {
        if (rec.blob !== blob) return;
        rec.tidy = m;
        const cut = m ? m.start + (m.end ? Math.max(0, m.length - m.end) : 0) : 0;
        el('rec-tidy').hidden = !m;
        if (m) el('rec-tidy').textContent = cut >= 0.5 ? `The ${cut.toFixed(1)} seconds of quiet at the ${m.start && m.end ? 'start and end' : m.start ? 'start' : 'end'} will be skipped, and the volume evened out.` : 'The volume will be evened out when it plays.';
        const pre = el('rec-preview');
        if (m && m.start && pre.paused && pre.currentTime < m.start) pre.currentTime = m.start;
      });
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
    rec.blob = null; rec.url = null; rec.tidy = null; rec.measuring = null;
    el('rec-tidy').hidden = true;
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
    await rec.measuring;
    if (rec.tidy) {
      if (rec.tidy.start) form.append('trim_start', String(rec.tidy.start));
      if (rec.tidy.end) form.append('trim_end', String(rec.tidy.end));
      form.append('gain', String(rec.tidy.gain));
    }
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
  el('signin-btn').onclick = signIn;
  el('auto-btn').onclick = (ev) => { ev.currentTarget.blur(); toggleAuto(); };
  setRecState('idle');

  checkLink();
  loadSources();
  loadFeed();
})();
