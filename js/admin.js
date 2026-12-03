// The admin page for voice notes (admin.html): approve recordings and make invite links.
// It talks to the voice server with the admin key, which stays in this browser's storage.
(() => {
  'use strict';

  const KEY_ADMIN = 'map-voices:admin';
  const server = (localStorage.getItem('map-voices:server') || Atlas.voiceServer || '').replace(/\/+$/, '');
  const el = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const fmt = (sec) => (sec == null ? '' : `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, '0')}`);
  const day = (ms) => (ms ? new Date(ms).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '');
  const key = () => localStorage.getItem(KEY_ADMIN) || '';

  let maps = [];   // [{ id, title, steps }]
  const mapTitle = (id) => (id === '*' ? 'All maps' : (maps.find((m) => m.id === id) || { title: id }).title);

  function say(text, err) {
    const m = el('msg');
    m.textContent = text;
    m.className = err ? 'err' : '';
    m.hidden = false;
    clearTimeout(say.t);
    say.t = setTimeout(() => { m.hidden = true; }, 4000);
  }

  async function api(path, opts = {}) {
    const headers = { Authorization: `Bearer ${key()}`, ...(opts.body && typeof opts.body === 'string' ? { 'Content-Type': 'application/json' } : {}) };
    const res = await fetch(server + path, { ...opts, headers });
    const body = res.headers.get('Content-Type')?.includes('json') ? await res.json() : null;
    if (!res.ok) throw Object.assign(new Error((body && body.error) || `The voice server said ${res.status}`), { status: res.status });
    return body;
  }
  const post = (path, data) => api(path, { method: 'POST', body: JSON.stringify(data) });

  // The maps come from the same scenario files the player loads, listed in index.html.
  async function loadMaps() {
    try {
      const html = await (await fetch('index.html')).text();
      for (const src of html.match(/scenarios\/[\w.-]+\.js/g) || []) {
        await new Promise((ok) => {
          const s = document.createElement('script');
          s.src = src; s.onload = ok; s.onerror = ok;
          document.head.appendChild(s);
        });
      }
    } catch { /* opened from disk: map ids are shown instead of titles */ }
    maps = Atlas.scenarios.map((s) => ({ id: s.id, title: s.title, steps: s.steps }));
    el('approved-map').innerHTML += maps.map((m) => `<option value="${esc(m.id)}">${esc(m.title)}</option>`).join('');
    el('inv-maps').innerHTML = `<label><input type="checkbox" value="*"> <b>All maps</b>, including new ones</label>` +
      maps.map((m) => `<label><input type="checkbox" value="${esc(m.id)}"> ${esc(m.title)}</label>`).join('');
  }

  // "step:3" -> "Step 3: Coffee reaches Mocha", using the map as it is now.
  function about(c) {
    const [kind, ...rest] = c.target.split(':');
    const what = rest.join(':');
    if (kind === 'step') {
      const m = maps.find((x) => x.id === c.map);
      const step = m && (m.steps.find((s) => s.id === what) || m.steps[+what - 1]);
      return `Step ${esc(what)}${step && step.title ? `: ${esc(step.title)}` : ''}`;
    }
    return `${kind === 'marker' ? 'Place' : 'Picture'}: ${esc(what)}`;
  }

  // ---------------------------------------------------------------------------
  // Recordings

  function clipRow(c, pending) {
    return `<div class="clip" data-id="${esc(c.id)}">
      <div>
        <div class="what">${esc(mapTitle(c.map))} · ${about(c)}</div>
        <div class="meta">by <b>${esc(c.by_name)}</b>${c.lang ? ` · ${esc(c.lang)}` : ''} · ${fmt(c.duration)} · ${day(c.created_at)}
          ${c.family_only ? '<span class="tag family">family only</span>' : pending ? '' : '<span class="tag">everyone</span>'}</div>
        ${pending && c.target_label ? `<div class="meta">Recorded about: ${esc(c.target_label)}</div>` : ''}
        ${c.note ? `<div class="note">${esc(c.note)}</div>` : ''}
      </div>
      <div><button class="listen">▶ Listen</button><audio controls hidden></audio></div>
      <div class="acts row">
        ${pending
    ? `<label>Credit as <input type="text" class="by" value="${esc(c.by_name)}" size="14"></label>
           <button class="primary approve">Approve for everyone</button>
           <button class="approve-family">Approve for family only</button>`
    : `<button class="switch">${c.family_only ? 'Let everyone hear it' : 'Family only'}</button>
           <button class="unapprove">Take off the maps</button>`}
        <button class="danger delete">Delete</button>
      </div>
    </div>`;
  }

  function wire(box, list, reload) {
    for (const row of box.querySelectorAll('.clip')) {
      const c = list.find((x) => x.id === row.dataset.id);
      const q = (s) => row.querySelector(s);
      q('.listen').onclick = async () => {
        try {
          const res = await fetch(`${server}/audio/${c.id}`, { headers: { Authorization: `Bearer ${key()}` } });
          if (!res.ok) throw new Error('Could not load the recording.');
          const a = q('audio');
          a.src = URL.createObjectURL(await res.blob());
          a.hidden = false; q('.listen').hidden = true;
          a.play().catch(() => {});
        } catch (err) { say(err.message, true); }
      };
      const act = (fn, done) => async () => {
        try { await fn(); say(done); reload(); } catch (err) { say(err.message, true); }
      };
      if (q('.approve')) q('.approve').onclick = act(() => post(`/admin/clips/${c.id}`, { status: 'approved', family: false, by: q('.by').value }), 'Approved: it plays on the map now.');
      if (q('.approve-family')) q('.approve-family').onclick = act(() => post(`/admin/clips/${c.id}`, { status: 'approved', family: true, by: q('.by').value }), 'Approved for family links only.');
      if (q('.switch')) q('.switch').onclick = act(() => post(`/admin/clips/${c.id}`, { family: !c.family_only }), 'Changed.');
      if (q('.unapprove')) q('.unapprove').onclick = act(() => post(`/admin/clips/${c.id}`, { status: 'pending' }), 'Moved back to waiting.');
      // Deleting can't be undone, so it takes a second click.
      q('.delete').onclick = (ev) => {
        const b = ev.currentTarget;
        if (!b.classList.contains('sure')) {
          b.classList.add('sure'); b.textContent = 'Delete for good?';
          setTimeout(() => { b.classList.remove('sure'); b.textContent = 'Delete'; }, 4000);
          return;
        }
        act(() => api(`/clips/${c.id}`, { method: 'DELETE' }), 'Deleted.')();
      };
    }
  }

  async function loadPending() {
    const { clips } = await api('/admin/clips?status=pending');
    el('pending-count').textContent = clips.length ? `${clips.length}` : '';
    el('pending').innerHTML = clips.length ? clips.map((c) => clipRow(c, true)).join('') : '<p class="muted">Nothing waiting.</p>';
    wire(el('pending'), clips, refresh);
  }

  async function loadApproved() {
    const map = el('approved-map').value;
    const { clips } = await api(`/admin/clips?status=approved${map ? `&map=${encodeURIComponent(map)}` : ''}`);
    el('approved').innerHTML = clips.length ? clips.map((c) => clipRow(c, false)).join('') : '<p class="muted">None yet.</p>';
    wire(el('approved'), clips, refresh);
  }

  // ---------------------------------------------------------------------------
  // Invite links

  async function loadInvites() {
    const { invites } = await api('/admin/invites');
    el('invites').innerHTML = invites.map((i) => {
      const ended = i.expires_at && i.expires_at < Date.now();
      return `<tr class="${i.revoked || ended ? 'off' : ''}" data-id="${esc(i.id)}">
        <td><b>${esc(i.name)}</b></td>
        <td>${i.maps.map((m) => esc(mapTitle(m))).join(', ')}</td>
        <td>${[i.can_record ? 'record' : '', i.family ? 'hear family notes' : ''].filter(Boolean).join(', ') || 'listen'}</td>
        <td>${i.clips}</td>
        <td>${i.revoked ? 'switched off' : ended ? `ended ${day(i.expires_at)}` : i.expires_at ? day(i.expires_at) : 'never'}</td>
        <td><button class="toggle">${i.revoked ? 'Switch on' : 'Switch off'}</button></td>
      </tr>`;
    }).join('') || '<tr><td colspan="6" class="muted">No invite links yet.</td></tr>';
    for (const tr of el('invites').querySelectorAll('tr[data-id]')) {
      const inv = invites.find((i) => i.id === tr.dataset.id);
      tr.querySelector('.toggle').onclick = async () => {
        try { await post(`/admin/invites/${inv.id}`, { revoked: !inv.revoked }); say(inv.revoked ? 'Switched on.' : 'Switched off: that link no longer works.'); loadInvites(); } catch (err) { say(err.message, true); }
      };
    }
  }

  el('inv-make').onclick = async () => {
    const name = el('inv-name').value.trim();
    const chosen = [...el('inv-maps').querySelectorAll('input:checked')].map((i) => i.value);
    const mapsWanted = chosen.includes('*') ? ['*'] : chosen;
    if (!name) return say('Type the name to credit.', true);
    if (!mapsWanted.length) return say('Tick the maps they may record on.', true);
    try {
      const { token } = await post('/admin/invites', {
        name, maps: mapsWanted, days: +el('inv-days').value || 0,
        record: el('inv-record').checked, family: el('inv-family').checked,
      });
      const site = location.href.replace(/[?#].*$/, '').replace(/admin\.html$/, '');
      el('inv-out-name').textContent = name;
      el('inv-out-link').textContent = `${site}?invite=${token}`;
      el('inv-out').hidden = false;
      el('inv-name').value = '';
      loadInvites();
    } catch (err) { say(err.message, true); }
  };
  el('inv-copy').onclick = () => navigator.clipboard.writeText(el('inv-out-link').textContent).then(() => say('Copied.'));

  // ---------------------------------------------------------------------------
  // Start

  function refresh() { return Promise.all([loadPending(), loadApproved()]); }

  async function open() {
    try {
      await api('/admin/invites');
    } catch (err) {
      el('app').hidden = true;
      el('key-forget').hidden = !key();
      if (key()) say(err.status === 401 ? 'That admin key is not right.' : err.message, true);
      return;
    }
    el('key').value = '';
    el('key').placeholder = 'saved on this browser';
    el('key-forget').hidden = false;
    el('app').hidden = false;
    refresh().catch((err) => say(err.message, true));
    loadInvites().catch((err) => say(err.message, true));
  }

  el('key-save').onclick = () => {
    if (!el('key').value.trim()) return;
    localStorage.setItem(KEY_ADMIN, el('key').value.trim());
    open();
  };
  el('key').onkeydown = (ev) => { if (ev.key === 'Enter') el('key-save').click(); };
  el('key-forget').onclick = () => {
    localStorage.removeItem(KEY_ADMIN);
    el('app').hidden = true; el('key-forget').hidden = true; el('key').placeholder = '';
    say('Forgotten.');
  };
  el('approved-map').onchange = () => loadApproved().catch((err) => say(err.message, true));

  if (!server) { el('no-server').hidden = false; el('key-save').disabled = true; return; }
  loadMaps().then(() => { if (key()) open(); });
})();
