// my.html: a map maker's own page. Everything comes from the map server (the site's own /api, on
// walkthemap.app and on npm run dev-site) with the sign-in pass the map player keeps (js/voices.js).
// On this computer the test key saved on admin.html works too.
(() => {
  'use strict';

  const SERVER = '/api';
  const KEY_TOKEN = 'map-voices:token';
  const KEY_ADMIN = 'map-voices:admin';
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const el = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  // Coming back from signing in: keep the pass, and take it out of the address.
  const params = new URLSearchParams(location.search);
  if (params.get('signin')) {
    localStorage.setItem(KEY_TOKEN, params.get('signin'));
    params.delete('signin');
    const q = params.toString();
    history.replaceState(null, '', location.pathname + (q ? `?${q}` : '') + location.hash);
  }
  const pass = () => {
    const t = localStorage.getItem(KEY_TOKEN) || '';
    if (t.startsWith('s.')) return t;
    return local ? localStorage.getItem(KEY_ADMIN) || '' : '';
  };

  async function api(path, opts = {}) {
    const headers = { Authorization: `Bearer ${pass()}`, ...(opts.json ? { 'Content-Type': 'application/json' } : {}) };
    const res = await fetch(SERVER + path, {
      cache: 'no-store', method: opts.method || 'GET', headers, body: opts.json ? JSON.stringify(opts.json) : opts.body,
    });
    const data = res.status === 204 ? {} : await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.error || `The server answered ${res.status}.`), { status: res.status, data });
    return data;
  }

  let toastTimer = null;
  function toast(text, bad) {
    const t = el('toast');
    t.textContent = text;
    t.className = bad ? 'bad' : '';
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 4000);
  }

  const signIn = () => { location.href = `${SERVER}/signin?back=${encodeURIComponent(location.href.split('#')[0])}`; };
  el('sign-in').onclick = signIn;

  const when = (t) => {
    if (!t) return '';
    const d = Math.round((Date.now() - t) / 60000);
    if (d < 1) return 'just now';
    if (d < 60) return `${d} min ago`;
    if (d < 60 * 24) return `${Math.round(d / 60)} h ago`;
    if (d < 60 * 24 * 14) return `${Math.round(d / 1440)} days ago`;
    return new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  };

  // ---------------------------------------------------------------------------
  // Who you are

  let me = null, profile = null;

  async function start() {
    if (!pass()) return showSignedOut();
    try {
      me = await api('/me');
    } catch (err) {
      if (err.status === 401) { localStorage.removeItem(KEY_TOKEN); return showSignedOut(); }
      el('maps').textContent = err.message;
    }
    if (me && !me.write) return showSignedOut('Your invite link lets you record voice notes. Making maps needs signing in.');
    el('signed-in').hidden = false;
    el('account').innerHTML = '<button class="link" id="sign-out">Sign out</button>';
    el('sign-out').onclick = () => { localStorage.removeItem(KEY_TOKEN); location.reload(); };
    await Promise.all([loadProfile(), loadNews(), loadMaps(), loadPictures()]);
  }

  function showSignedOut(why) {
    el('signed-out').hidden = false;
    if (why) el('signed-out').querySelector('p').textContent = why;
  }

  async function loadProfile() {
    profile = await api('/me/profile');
    el('me-picture').src = profile.picture;
    el('me-name').textContent = profile.name;
    el('me-about').textContent = profile.about || '';
    el('p-photo-off').hidden = !profile.photo;
  }

  let chosenAnimal = null;
  el('edit-me').onclick = () => {
    el('profile').hidden = false;
    el('p-name').value = profile.name || '';
    el('p-about').value = profile.about || '';
    chosenAnimal = profile.avatar;
    el('p-animals').innerHTML = profile.avatars.map((a) => `<button type="button" role="radio" data-a="${a.id}" title="${a.id}" aria-checked="${a.id === chosenAnimal && !profile.photo}"><img src="${a.picture}" alt="${a.id}"></button>`).join('');
    for (const b of el('p-animals').querySelectorAll('button')) {
      b.onclick = () => {
        chosenAnimal = b.dataset.a;
        for (const x of el('p-animals').querySelectorAll('button')) x.setAttribute('aria-checked', String(x === b));
      };
    }
    el('p-said').textContent = '';
    el('profile').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  el('p-cancel').onclick = () => { el('profile').hidden = true; };
  el('p-save').onclick = async () => {
    const said = el('p-said');
    try {
      const body = { name: el('p-name').value, about: el('p-about').value };
      if (chosenAnimal) body.avatar = chosenAnimal;
      let saved = await api('/me/profile', { method: 'PUT', json: body });
      // Choosing an animal while a photo is set means "use the animal".
      if (saved.photo && chosenAnimal && chosenAnimal !== profile.avatar) saved = await api('/me/photo', { method: 'DELETE' });
      await loadProfile();
      el('profile').hidden = true;
      toast('Saved. New maps and voice notes use it.');
    } catch (err) { said.textContent = err.message; }
  };
  el('p-photo').onchange = async () => {
    const file = el('p-photo').files[0];
    if (!file) return;
    el('p-said').textContent = 'Sending…';
    try {
      const blob = await squareJpeg(file, 512);
      const form = new FormData();
      form.append('photo', blob, 'me.jpg');
      await api('/me/photo', { method: 'POST', body: form });
      await loadProfile();
      el('p-said').textContent = 'Your picture is on.';
      for (const x of el('p-animals').querySelectorAll('button')) x.setAttribute('aria-checked', 'false');
      chosenAnimal = null;
    } catch (err) { el('p-said').textContent = err.message; }
    el('p-photo').value = '';
  };
  el('p-photo-off').onclick = async () => {
    await api('/me/photo', { method: 'DELETE' });
    await loadProfile();
    el('edit-me').click();
  };

  // A picture made smaller in the browser before it is sent: no photo details go with it, and big phone
  // photos fit. square: cut to the middle square (for a profile picture).
  async function loadImage(file) {
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      return img;
    } catch { throw new Error('That file isn\'t a picture this browser can open.'); }
    finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
  }
  async function squareJpeg(file, size) {
    const img = await loadImage(file);
    const side = Math.min(img.naturalWidth, img.naturalHeight);
    const c = document.createElement('canvas');
    c.width = c.height = Math.min(size, side);
    const g = c.getContext('2d');
    g.fillStyle = '#fff';
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, c.width, c.height);
    return new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.88));
  }
  async function smallerJpeg(file, max) {
    const img = await loadImage(file);
    const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * k);
    c.height = Math.round(img.naturalHeight * k);
    const g = c.getContext('2d');
    g.fillStyle = '#fff';
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(img, 0, 0, c.width, c.height);
    return new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.88));
  }

  // ---------------------------------------------------------------------------
  // News

  async function loadNews() {
    const { news, unread } = await api('/me/news');
    el('news-box').hidden = !news.length;
    el('news').innerHTML = news.slice(0, 12).map((n) => `<li class="${n.read ? '' : 'unread'} ${esc(n.kind)}">
      <span>${esc(n.text)}</span> <small class="muted">${when(n.at)}${n.map ? ` · <a href="./#${esc(n.map)}">open the map</a>` : ''}</small></li>`).join('');
    if (unread) setTimeout(() => api('/me/news/read', { method: 'POST' }).catch(() => {}), 2500);
  }

  // ---------------------------------------------------------------------------
  // Maps and drafts

  const STATUS = {
    draft: ['Draft', 'amber'], submitted: ['Sent in', 'blue'], rejected: ['Came back', 'red'], live: ['On the site', 'green'],
  };

  async function loadMaps() {
    let data;
    try { data = await api('/me/maps'); } catch (err) { el('maps').textContent = err.message; el('drafts').textContent = ''; return; }
    const meEmail = profile && profile.email;
    el('maps').innerHTML = data.maps.length ? data.maps.map((m) => {
      const isMaker = m.role === 'maker' || (me && me.admin);
      const s = m.stats;
      return `<div class="map-row" data-map="${esc(m.map)}">
        <div class="title"><a href="./#${esc(m.map)}"><b>${esc(m.title || m.map)}</b></a> <span class="chip ${m.role === 'maker' ? 'green' : 'blue'}">${m.role === 'maker' ? 'You made it' : 'Co-author'}</span>${m.hidden ? ' <span class="chip">hidden</span>' : ''}</div>
        <div class="stats muted small">Opened <b>${s.opens}</b> time${s.opens === 1 ? '' : 's'}${s.week ? ` (${s.week} this week)` : ''} · followed to the end <b>${s.ends}</b> · voice notes played <b>${s.notes}</b></div>
        <div class="authors small">${m.authors.map((a) => `<span class="person"><img src="${esc(a.picture)}" alt="">${esc(a.name)}${a.role === 'maker' ? ' (maker)' : ''}${(isMaker && a.role !== 'maker') || (a.email === meEmail && a.role !== 'maker') ? ` <button class="x" data-remove="${esc(a.email)}" title="Take ${esc(a.name)} off this map">×</button>` : ''}</span>`).join('')}
          ${isMaker ? `<form class="add-author"><input type="email" placeholder="A co-author's email" required><button class="outline secondary small">Add co-author</button></form>` : ''}</div>
        <div class="acts"><button class="small" data-start="${esc(m.map)}">Change the words</button> <a class="small" href="./#${esc(m.map)}">Open it</a></div>
      </div>`;
    }).join('') : '<p class="muted">None yet. <a href="make.html">How to make a map</a>.</p>';

    el('drafts').innerHTML = data.drafts.filter((d) => d.status !== 'live').length ? data.drafts.filter((d) => d.status !== 'live').map((d) => {
      const [label, colour] = STATUS[d.status] || [d.status, ''];
      const preview = `./?draft=${encodeURIComponent(d.map)}/${d.version}#${encodeURIComponent(d.map)}`;
      const behind = d.base_version && d.live_version && d.base_version !== d.live_version;
      return `<div class="draft-row" data-map="${esc(d.map)}" data-version="${d.version}">
        <div class="title"><b>${esc(d.title || d.map)}</b> <span class="chip ${colour}">${label}</span>
          <small class="muted">version ${d.version}${d.base_version ? ', a change to the map on the site' : ', a new map'} · ${when(d.updated)}${d.mine ? '' : ` · by ${esc(d.by)}`}</small></div>
        ${d.status === 'rejected' && d.review_note ? `<p class="owner-note"><b>The owner says:</b> ${esc(d.review_note)}</p>` : ''}
        ${d.status === 'submitted' ? '<p class="muted small">Waiting for the owner to look at it.</p>' : ''}
        ${d.errors.length ? `<p class="problems small">${d.errors.length} problem${d.errors.length > 1 ? 's' : ''} to fix before it can be sent in: ${esc(d.errors[0])}${d.errors.length > 1 ? ' …' : ''}</p>` : ''}
        ${behind ? '<p class="muted small">The map on the site changed since this draft started: ask Claude to bring it up to date.</p>' : ''}
        <div class="acts">
          <a role="button" class="small" href="${preview}">Preview</a>
          <a role="button" class="small outline secondary" href="${preview}&edit=1">Change the words</a>
          ${(d.status === 'draft' || d.status === 'rejected') && !d.errors.length ? `<button class="small" data-submit>${d.status === 'rejected' ? 'Send it again' : 'Send it in'}</button>` : ''}
          <button class="small outline secondary" data-share>Share a preview</button>
          <button class="small outline secondary danger" data-delete>Throw away</button>
        </div>
        <p class="share-out small" hidden></p>
      </div>`;
    }).join('') : '<p class="muted">No drafts.</p>';
    wireMaps();
  }

  function wireMaps() {
    for (const row of document.querySelectorAll('.map-row')) {
      const map = row.dataset.map;
      const form = row.querySelector('.add-author');
      if (form) {
        form.onsubmit = async (ev) => {
          ev.preventDefault();
          try {
            const r = await api(`/me/maps/${map}/authors`, { method: 'POST', json: { email: form.querySelector('input').value } });
            toast(r.already ? 'They are an author already.' : 'Added. They\'ll see it on their My maps page.');
            loadMaps();
          } catch (err) { toast(err.message, true); }
        };
      }
      for (const b of row.querySelectorAll('[data-remove]')) {
        b.onclick = async () => {
          if (!confirm(`Take ${b.dataset.remove} off this map?`)) return;
          try { await api(`/me/maps/${map}/authors/${encodeURIComponent(b.dataset.remove)}`, { method: 'DELETE' }); loadMaps(); } catch (err) { toast(err.message, true); }
        };
      }
      row.querySelector('[data-start]').onclick = async () => {
        try {
          const r = await api(`/drafts/${map}/start`, { method: 'POST' });
          location.href = `./?draft=${map}/${r.version}&edit=1#${map}`;
        } catch (err) { toast(err.message, true); }
      };
    }
    for (const row of document.querySelectorAll('.draft-row')) {
      const { map, version } = row.dataset;
      const on = (sel, fn) => { const b = row.querySelector(sel); if (b) b.onclick = fn; };
      on('[data-submit]', async () => {
        try {
          const r = await api(`/drafts/${map}/${version}/submit`, { method: 'POST' });
          toast(r.status === 'submitted' ? 'Sent in. You\'ll see the owner\'s answer here.' : 'It has problems to fix first.');
        } catch (err) { toast(err.message, true); }
        loadMaps();
      });
      on('[data-share]', async () => {
        try {
          const r = await api(`/drafts/${map}/${version}/share`, { method: 'POST' });
          const link = new URL(r.link, location.href).href;
          const out = row.querySelector('.share-out');
          out.hidden = false;
          out.innerHTML = `Anyone with this link can look at the draft until ${new Date(r.until).toLocaleDateString(undefined, { day: 'numeric', month: 'long' })}: <input readonly value="${esc(link)}"> <button class="small outline secondary">Copy</button>`;
          out.querySelector('input').select();
          out.querySelector('button').onclick = () => navigator.clipboard.writeText(link).then(() => toast('Copied.'));
        } catch (err) { toast(err.message, true); }
      });
      on('[data-delete]', async () => {
        if (!confirm('Throw this draft away? It can\'t be brought back.')) return;
        try { await api(`/drafts/${map}/${version}`, { method: 'DELETE' }); toast('Thrown away.'); loadMaps(); } catch (err) { toast(err.message, true); }
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Pictures

  async function loadPictures() {
    const { pictures } = await api('/me/pictures');
    el('pictures').innerHTML = pictures.map((p) => `<figure>
      <img src="${esc(p.view)}" alt="${esc(p.card.title || '')}" loading="lazy">
      <figcaption><b>${esc(p.card.title || 'No title')}</b><small class="muted">${esc(p.card.credit || '')}</small>
        <small>${p.status === 'live' ? '<span class="chip green">on the site</span>' : '<span class="chip amber">in a draft</span>'}
        <button class="link" data-copy='${esc(JSON.stringify(p.card))}' title="Copy the picture's card to give Claude">Copy for Claude</button></small></figcaption>
    </figure>`).join('');
    for (const b of el('pictures').querySelectorAll('[data-copy]')) {
      b.onclick = () => navigator.clipboard.writeText(`Put this picture in my map: ${b.dataset.copy}`).then(() => toast('Copied: paste it to Claude.'));
    }
  }

  const kind = () => el('up-form').querySelector('input[name=kind]:checked').value;
  for (const r of el('up-form').querySelectorAll('input[name=kind]')) {
    r.onchange = () => { el('up-other').hidden = kind() !== 'other'; el('up-licence').hidden = kind() === 'other'; };
  }
  el('up-file').onchange = () => { el('up-chosen').textContent = el('up-file').files[0] ? el('up-file').files[0].name : ''; };
  el('up-form').onsubmit = async (ev) => {
    ev.preventDefault();
    const file = el('up-file').files[0];
    const said = el('up-said');
    if (!file) { said.textContent = 'Choose a picture first.'; return; }
    const button = el('up-form').querySelector('button[type=submit]');
    button.disabled = true;
    said.textContent = 'Sending…';
    try {
      const form = new FormData();
      form.append('file', await smallerJpeg(file, 1600), 'picture.jpg');
      form.append('title', el('up-title').value);
      form.append('kind', kind() === 'photo' ? 'photo' : 'drawing');
      if (kind() === 'other') { form.append('credit', el('up-credit').value); form.append('link', el('up-link').value); }
      const r = await api('/pictures/upload', { method: 'POST', body: form });
      said.textContent = r.already ? 'You added this picture before.' : 'Added. Ask Claude to use it in your map (“use my picture of …”).';
      el('up-form').reset();
      el('up-chosen').textContent = '';
      el('up-other').hidden = true;
      el('up-licence').hidden = false;
      loadPictures();
    } catch (err) { said.textContent = err.message; }
    button.disabled = false;
  };

  start();
})();
