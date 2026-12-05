// The owner's page (admin.html): maps sent in, voice notes, audio files, and who can make maps.
// It talks to the map server as you: signed in through Cloudflare Access with an email the
// server lists as an admin (ADMIN_EMAILS). The sign-in pass stays in this browser's storage.
// On this computer (npm run dev-site), where Access can't sign anyone in, a test key opens it
// instead: the ADMIN_KEY in server/.dev.vars. The live server has no key.
(() => {
  'use strict';

  const KEY_ADMIN = 'map-voices:admin';   // the test key, on this computer only
  const localTest = !!Atlas.mapsLocal;
  if (!localTest) localStorage.removeItem(KEY_ADMIN);   // a key saved before keys were switched off
  const KEY_TOKEN = 'map-voices:token';   // the sign-in pass, shared with the maps page (js/voices.js)

  // Coming back from signing in puts the pass in the address once; keep it and take it out.
  const params = new URLSearchParams(location.search);
  if (params.get('signin')) {
    localStorage.setItem(KEY_TOKEN, params.get('signin'));
    params.delete('signin');
    const q = params.toString();
    history.replaceState(null, '', location.pathname + (q ? `?${q}` : '') + location.hash);
  }
  // The site on this computer (npm run dev-site) talks to its own server, with the local test database.
  const server = (localStorage.getItem('map-voices:server') || Atlas.mapServer || Atlas.voiceServer || '').replace(/\/+$/, '');
  const el = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const fmt = (sec) => (sec == null ? '' : `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, '0')}`);
  const day = (ms) => (ms ? new Date(ms).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '');
  // "11:20" today, "Yesterday", else the date: for the Overview's list.
  const when = (ms) => {
    if (!ms) return '';
    const d = new Date(ms), now = new Date();
    if (d.toDateString() === now.toDateString()) return d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
    if (new Date(now - 86400000).toDateString() === d.toDateString()) return 'Yesterday';
    return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
  };
  // "today", "yesterday", "3 days ago"
  const ago = (ms) => { const d = Math.floor((Date.now() - ms) / 86400000); return d < 1 ? 'today' : d === 1 ? 'yesterday' : `${d} days ago`; };
  const pass = () => { const t = localStorage.getItem(KEY_TOKEN) || ''; return t.startsWith('s.') ? t : ''; };
  const key = () => localStorage.getItem(KEY_ADMIN) || pass();
  const count = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;
  const empty = (cols, text) => `<tr><td colspan="${cols}" class="empty">${text}</td></tr>`;

  let maps = [];   // [{ id, title, steps }]
  const mapTitle = (id) => (id === '*' ? 'All maps' : (maps.find((m) => m.id === id) || { title: id }).title);

  // What the Overview is made from, kept as each list loads.
  const seen = { pending: [], subs: [], recent: [], asks: [], added: [] };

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
    if (!res.ok) throw Object.assign(new Error((body && body.error) || `The map server said ${res.status}`), { status: res.status });
    return body;
  }
  const post = (path, data) => api(path, { method: 'POST', body: JSON.stringify(data) });

  // A button that asks once more before it does something that can't be undone.
  function sure(b, ask, fn) {
    if (!b.classList.contains('sure')) {
      const was = b.textContent;
      b.classList.add('sure'); b.textContent = ask;
      setTimeout(() => { b.classList.remove('sure'); b.textContent = was; }, 4000);
      return;
    }
    fn();
  }

  // The "More" menus on rows: one open at a time, closed by a click elsewhere.
  document.addEventListener('click', (ev) => {
    for (const d of document.querySelectorAll('details.more[open]')) if (!d.contains(ev.target)) d.open = false;
  });

  // The maps come from the map server, as the player gets them (js/maps-source.js).
  async function loadMaps() {
    await Atlas.loadMaps();
    maps = Atlas.scenarios.map((s) => ({ id: s.id, title: s.title, steps: s.steps, media: s.media || {} }));
    el('up-map').innerHTML = maps.map((m) => `<option value="${esc(m.id)}">${esc(m.title)}</option>`).join('');
    fillTargets();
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
      const at = m ? (m.steps.findIndex((s) => s.id === what) + 1 || +what || 0) : 0;
      const step = m && m.steps[at - 1];
      return step ? `Step ${at}${step.title ? `: ${esc(step.title)}` : ''}` : `Step ${esc(what)}`;
    }
    return `${kind === 'marker' ? 'Place' : 'Picture'}: ${esc(what)}`;
  }

  // ---------------------------------------------------------------------------
  // Overview: the three things that can wait for you, then what happened lately

  function renderOverview() {
    const oldest = (list, k) => list.reduce((a, x) => (x[k] && (!a || x[k] < a) ? x[k] : a), 0);
    const cards = [
      { n: seen.subs.length, t: seen.subs.length === 1 ? 'Map to review' : 'Maps to review', tab: 'maps',
        s: seen.subs.length ? `Oldest sent ${ago(oldest(seen.subs, 'updated'))}` : 'Nothing waiting' },
      { n: seen.pending.length, t: seen.pending.length === 1 ? 'Voice note to review' : 'Voice notes to review', tab: 'waiting',
        s: seen.pending.length ? `From ${[...new Set(seen.pending.map((c) => c.by_name))].slice(0, 3).join(', ')}` : 'Nothing waiting' },
      { n: seen.asks.length, t: seen.asks.length === 1 ? 'Person asking to join' : 'People asking to join', tab: 'people',
        s: seen.asks.length ? seen.asks.slice(0, 3).map((a) => a.name).join(', ') : 'Nobody waiting' },
    ];
    el('todo').innerHTML = cards.map((c) => `<button data-go="${c.tab}"><div class="n${c.n ? '' : ' zero'}">${c.n}</div><div class="t">${c.t}</div><div class="s">${esc(c.s)}</div></button>`).join('');
    for (const b of el('todo').querySelectorAll('[data-go]')) b.onclick = () => showTab(b.dataset.go);

    const events = [
      ...seen.subs.map((s) => ({ at: s.updated, what: `<b>${esc(s.author)}</b> sent in ${s.live ? 'a change to' : 'a new map,'} <b>${esc(s.title || s.map)}</b>`, kind: 'Map', chip: 'amber' })),
      ...seen.recent.map((r) => ({ at: r.reviewed, what: `${r.status === 'rejected' ? 'Turned down' : 'Approved'} <b>${esc(r.title || r.map)}</b> (version ${r.version}, by ${esc(r.author)})`, kind: 'Map', chip: r.status === 'rejected' ? '' : 'green' })),
      ...seen.pending.map((c) => ({ at: c.created_at, what: `New voice note from <b>${esc(c.by_name)}</b>: ${about(c)} <span class="muted">· ${esc(mapTitle(c.map))}</span>`, kind: 'Voice note', chip: 'amber' })),
      ...seen.asks.map((a) => ({ at: a.created_at, what: `<b>${esc(a.name)}</b> asked to join`, kind: 'People', chip: 'amber' })),
      ...seen.added.map((a) => ({ at: a.decided_at, what: `Let in <b>${esc(a.name)}</b> <span class="muted">${esc(a.email)}</span>`, kind: 'People', chip: '' })),
    ].filter((e) => e.at).sort((a, b) => b.at - a.at).slice(0, 15);
    el('lately').innerHTML = events.length
      ? events.map((e) => `<tr><td class="when" style="width:90px">${when(e.at)}</td><td>${e.what}</td><td class="acts"><span class="chip ${e.chip}">${e.kind}</span></td></tr>`).join('')
      : empty(3, 'Nothing yet.');
  }

  // ---------------------------------------------------------------------------
  // Voice notes

  // "Skips 1.2 s of quiet · volume ×1.6": how the note is played, from the measurements kept with it.
  function tidyText(c) {
    const cut = (c.trim_start || 0) + (c.trim_end && c.duration ? Math.max(0, c.duration - c.trim_end) : 0);
    if (!c.trim_start && !c.trim_end && !c.gain) return 'As recorded';
    return `${cut >= 0.1 ? `Skips ${cut.toFixed(1)} s of quiet` : 'No quiet to skip'}${c.gain && c.gain !== 1 ? ` · volume ×${c.gain}` : ''}`;
  }

  // The step a recording is on, as a link to the map (a note on a place or picture has no step of its own).
  function mapLink(c) {
    const [kind, ...rest] = c.target.split(':');
    return `/${encodeURIComponent(c.map)}${kind === 'step' ? `/${encodeURIComponent(rest.join(':'))}` : ''}`;
  }

  function clipRow(c, pending) {
    const tidied = !!(c.trim_start || c.trim_end || c.gain);
    const length = c.duration == null ? null : Math.max(1, (c.trim_end || c.duration) - (c.trim_start || 0));
    const src = c.source ? (sources.find((s) => s.id === c.source) || { name: c.source }).name : '';
    const cells = `<td style="width:24px"><button class="play" aria-label="Listen" title="Listen">▶</button></td>
      <td><div class="b">${about(c)}</div><div class="sub-line">${esc(mapTitle(c.map))}${c.lang ? ` · ${esc(c.lang)}` : ''}${maps.length && !maps.some((m) => m.id === c.map) ? ' <span class="chip amber" title="Recorded on a draft: it can only play once the map is on the site">on a draft</span>' : ''}</div>
        ${c.note ? `<div class="note">Note from ${esc(c.by_name)}: ${esc(c.note)}</div>` : ''}</td>
      <td>${esc(c.by_name)}${src && src !== c.by_name ? ` <span class="chip">${esc(src)}</span>` : ''}</td>`;
    const tidy = `<button class="measure" title="Find the quiet at the start and end, and how loud the speaking is. The recording itself is not changed.">${tidied ? 'Measure the quiet and volume again' : 'Skip the quiet and even out the volume'}</button>
      ${tidied ? '<button class="untidy">Play as recorded</button>' : ''}`;
    const del = '<button class="danger delete">Delete</button>';
    if (pending) {
      return `<tr class="clip" data-id="${esc(c.id)}">${cells}
        <td>${fmt(length)}</td><td class="when">${day(c.created_at)}</td>
        <td><input type="text" class="by" value="${esc(c.by_name)}" size="12" aria-label="Credit as"></td>
        <td class="acts"><button class="primary approve">Everyone</button><button class="approve-family">Family only</button>
          <details class="more"><summary>More</summary><div class="pop">${tidy}${del}<div class="info">${tidyText(c)}</div></div></details></td>
      </tr>`;
    }
    return `<tr class="clip" data-id="${esc(c.id)}">${cells}
      <td><span class="chip ${c.family_only ? 'blue' : 'green'}">${c.family_only ? 'Family' : 'Everyone'}</span></td>
      <td>${c.target.startsWith('step:') ? `<label title="When the step opens, after a ting-tong. Unticked, it plays only when someone presses the Hear button."><input type="checkbox" class="auto"${c.auto !== 0 ? ' checked' : ''}>${c.auto !== 0 ? 'Yes' : 'No'}</label>` : '<span class="muted">·</span>'}</td>
      <td class="sub-line">${tidyText(c)}</td>
      <td class="acts"><a href="${mapLink(c)}" target="_blank" rel="noopener">See on map</a>
        <details class="more"><summary>More</summary><div class="pop">
          <button class="switch">${c.family_only ? 'Let everyone hear it' : 'Make family only'}</button>
          <button class="unapprove">Take off the maps (back to review)</button>${tidy}${del}</div></details></td>
    </tr>`;
  }

  // One note plays at a time; pressing its button again stops it.
  let playing = null;
  function stopPlaying() {
    if (!playing) return;
    playing.audio.pause();
    URL.revokeObjectURL(playing.url);
    playing.button.classList.remove('on'); playing.button.textContent = '▶';
    playing = null;
  }
  async function play(c, button) {
    const again = playing && playing.button === button;
    stopPlaying();
    if (again) return;
    try {
      const res = await fetch(`${server}/audio/${c.id}`, { headers: { Authorization: `Bearer ${key()}` } });
      if (!res.ok) throw new Error('Could not load the recording.');
      const url = URL.createObjectURL(await res.blob());
      const audio = new Audio(url);
      if (c.trim_start) audio.currentTime = c.trim_start;   // start where the children will hear it start
      audio.onended = stopPlaying;
      playing = { audio, url, button };
      button.classList.add('on'); button.textContent = '❚❚';
      audio.play().catch(() => {});
    } catch (err) { say(err.message, true); }
  }

  function wire(box, list, reload) {
    for (const row of box.querySelectorAll('.clip')) {
      const c = list.find((x) => x.id === row.dataset.id);
      const q = (s) => row.querySelector(s);
      q('.play').onclick = () => play(c, q('.play'));
      const act = (fn, done) => async () => {
        try { await fn(); say(done); reload(); } catch (err) { say(err.message, true); }
      };
      q('.measure').onclick = act(async () => {
        const res = await fetch(`${server}/audio/${c.id}`, { headers: { Authorization: `Bearer ${key()}` } });
        if (!res.ok) throw new Error('Could not load the recording.');
        const m = await Atlas.measureVoice(await res.blob());
        if (!m) throw new Error('Could not measure this recording (this browser may not read its format, or nobody is speaking).');
        await post(`/admin/clips/${c.id}`, { tidy: { trim_start: m.start, trim_end: m.end, gain: m.gain } });
      }, 'Measured.');
      if (q('.untidy')) q('.untidy').onclick = act(() => post(`/admin/clips/${c.id}`, { tidy: null }), 'It plays as recorded now.');
      if (q('.auto')) q('.auto').onchange = act(() => post(`/admin/clips/${c.id}`, { auto: q('.auto').checked }), 'Changed.');
      if (q('.approve')) q('.approve').onclick = act(() => post(`/admin/clips/${c.id}`, { status: 'approved', family: false, by: q('.by').value }), 'Approved: it plays on the map now.');
      if (q('.approve-family')) q('.approve-family').onclick = act(() => post(`/admin/clips/${c.id}`, { status: 'approved', family: true, by: q('.by').value }), 'Approved for family only.');
      if (q('.switch')) q('.switch').onclick = act(() => post(`/admin/clips/${c.id}`, { family: !c.family_only }), 'Changed.');
      if (q('.unapprove')) q('.unapprove').onclick = act(() => post(`/admin/clips/${c.id}`, { status: 'pending' }), 'Moved back to review.');
      q('.delete').onclick = (ev) => { ev.stopPropagation(); sure(q('.delete'), 'Delete for good?', act(() => api(`/clips/${c.id}`, { method: 'DELETE' }), 'Deleted.')); };
    }
  }

  async function loadPending() {
    const { clips } = await api('/admin/clips?status=pending');
    seen.pending = clips;
    el('pending-count').textContent = clips.length || '';
    el('pending').innerHTML = clips.length ? clips.map((c) => clipRow(c, true)).join('') : empty(7, 'Nothing to review. New recordings show here.');
    wire(el('pending'), clips, refresh);
    renderOverview();
  }

  async function loadApproved() {
    const map = el('approved-map').value;
    const { clips } = await api(`/admin/clips?status=approved${map ? `&map=${encodeURIComponent(map)}` : ''}`);
    if (!map) el('approved-count').textContent = clips.length || '';
    el('approved').innerHTML = clips.length ? clips.map((c) => clipRow(c, false)).join('') : empty(7, 'No notes are playing yet.');
    wire(el('approved'), clips, refresh);
  }

  // ---------------------------------------------------------------------------
  // Map makers: the Cloudflare Access policy, read and changed by the server (src/people.js)

  let listOk = false;   // the server can read and change the policy
  async function loadPeople() {
    let data;
    try { data = await api('/admin/people'); } catch (err) { el('people').innerHTML = empty(6, esc(err.message)); return; }
    const { people, policy } = data;
    listOk = policy.ok;
    if (policy.name) el('policy-name').textContent = policy.name;
    const ago = (ms) => {
      if (!ms) return '<span class="muted">Never yet</span>';
      const d = Math.floor((Date.now() - ms) / 86400000);
      return d < 1 ? 'Today' : d === 1 ? 'Yesterday' : d < 30 ? `${d} days ago` : day(ms);
    };
    el('people-note').innerHTML = policy.ok ? '' : `<div class="warn-box">Can't read the list from Cloudflare: ${esc(policy.error)} Until then this shows only who has signed in, and people are let in on the Cloudflare dashboard (Zero Trust → Access → Policies).</div>`;
    el('people').innerHTML = people.length ? people.map((p) => `<tr class="${p.onList ? '' : 'off'}" data-email="${esc(p.email)}">
        <td><b>${esc(p.email)}</b>${p.owner ? ' <span class="chip red">owner</span>' : ''}</td>
        <td>${p.onList ? ago(p.lastSeen) : 'Not on the list any more'}</td>
        <td class="muted">${p.via === 'mcp' ? 'Claude' : p.via === 'site' ? 'Site' : ''}</td>
        <td>${p.live || ''}</td><td>${p.drafts || ''}</td>
        <td class="acts">${listOk && p.onList && !p.owner ? '<button class="remove">Remove</button>' : ''}${listOk && !p.onList ? '<button class="readd">Let in again</button>' : ''}</td>
      </tr>`).join('') : empty(6, 'Nobody yet.');
    el('people-others').textContent = policy.others && policy.others.length ? `The list also lets in: ${policy.others.join(', ')}.` : '';
    el('add-person').hidden = !listOk;
    for (const r of el('people').querySelectorAll('tr[data-email]')) {
      const email = r.dataset.email;
      const rm = r.querySelector('.remove');
      if (rm) rm.onclick = () => sure(rm, 'Remove: sure?', async () => {
        try { await post('/admin/people/remove', { email }); say(`${email} can no longer sign in.`); loadPeople(); } catch (err) { say(err.message, true); }
      });
      const again = r.querySelector('.readd');
      if (again) again.onclick = () => letIn(email);
    }
  }
  el('add-person').onsubmit = (ev) => { ev.preventDefault(); const i = el('add-person').querySelector('input'); letIn(i.value.trim()).then(() => { i.value = ''; }); };

  async function letIn(email, ask) {
    try {
      const r = await post('/admin/people', { email, ask: ask && ask.id });
      say(r.emailed ? `${email} can now sign in and make maps. They've been emailed the way in.`
        : r.email_error ? `${email} can now sign in and make maps. Couldn't email them (${r.email_error}): write to them yourself.`
          : `${email} can now sign in and make maps.`, !!r.email_error);
      await Promise.all([loadPeople(), loadAsks()]);
    } catch (err) { say(err.message, true); }
  }

  // Asking to join (make.html → /access-requests)
  async function loadAsks() {
    const { waiting, added } = await api('/admin/access-requests');
    seen.asks = waiting; seen.added = added;
    el('asks-count').textContent = waiting.length || '';
    const welcome = (a) => `mailto:${encodeURIComponent(a.email)}?subject=${encodeURIComponent('You can make maps on Walk the Map')}&body=${encodeURIComponent(
      `Hi ${a.name},\n\nYou're in: you can now make maps for Walk the Map with Claude.\n\nHow to start: ${location.origin}/make\nSign in there with this email address, add Walk the Map to Claude, and ask for the map you'd like to make.\n\nYour maps, your drafts and the news about them will be on ${location.origin}/my\n\nHappy mapping!\n`)}`;
    const lately = added.length ? `<details><summary class="muted">Let in lately (${added.length})</summary>${added.map((a) => `<div>${esc(a.name)} <span class="muted">${esc(a.email)} · ${day(a.decided_at)}</span></div>`).join('')}</details>` : '';
    el('asks').innerHTML = waiting.length ? `<div class="asks"><div class="title">Asking to join (${waiting.length})</div>
      ${waiting.map((a) => `<div class="ask" data-id="${esc(a.id)}">
        <div class="who"><b>${esc(a.name)}</b> · ${esc(a.email)} <button class="link copy" title="Copy the email">copy</button> <span class="muted">· ${day(a.created_at)}</span>
          ${a.about ? `<div class="about">“${esc(a.about)}”</div>` : ''}</div>
        ${listOk ? '<button class="primary let-in">Let in</button>' : '<button class="added" title="After adding the email in Cloudflare">Added</button>'}
        <a href="${esc(welcome(a))}">Write to them</a> <button class="danger dismiss">Turn down</button>
      </div>`).join('')}${lately}</div>` : (lately ? `<div class="asks" style="background:none;border-color:var(--line)">${lately}</div>` : '');
    for (const row of el('asks').querySelectorAll('.ask')) {
      const a = waiting.find((x) => x.id === row.dataset.id);
      row.querySelector('.copy').onclick = () => navigator.clipboard.writeText(a.email).then(() => say('Copied.'), () => {});
      const decide = async (action) => {
        try { await post(`/admin/access-requests/${a.id}`, { action }); say(action === 'added' ? `Marked ${a.name} as let in.` : 'Turned down: the ask is deleted.'); loadAsks(); } catch (err) { say(err.message, true); }
      };
      if (row.querySelector('.added')) row.querySelector('.added').onclick = () => decide('added');
      if (row.querySelector('.let-in')) row.querySelector('.let-in').onclick = () => letIn(a.email, a);
      const no = row.querySelector('.dismiss');
      no.onclick = () => sure(no, 'Turn down: sure?', () => decide('dismiss'));
    }
    renderOverview();
  }

  // ---------------------------------------------------------------------------
  // Invite links

  async function loadInvites() {
    const { invites } = await api('/admin/invites');
    const working = invites.filter((i) => !i.revoked && !(i.expires_at && i.expires_at < Date.now()));
    el('invites-count').textContent = working.length || '';
    el('invites').innerHTML = invites.map((i) => {
      const ended = i.expires_at && i.expires_at < Date.now();
      return `<tr class="${i.revoked || ended ? 'off' : ''}" data-id="${esc(i.id)}">
        <td class="b">${esc(i.name)}</td>
        <td>${i.maps.map((m) => esc(mapTitle(m))).join(', ')}</td>
        <td>${[i.can_record ? 'record' : '', i.family ? 'hear family notes' : ''].filter(Boolean).join(', ') || 'listen'}</td>
        <td>${i.clips}</td>
        <td class="when">${i.revoked ? 'switched off' : ended ? `ended ${day(i.expires_at)}` : i.expires_at ? day(i.expires_at) : 'never'}</td>
        <td class="acts"><button class="toggle">${i.revoked ? 'Switch on' : 'Switch off'}</button></td>
      </tr>`;
    }).join('') || empty(6, 'No invite links yet.');
    for (const tr of el('invites').querySelectorAll('tr[data-id]')) {
      const inv = invites.find((i) => i.id === tr.dataset.id);
      tr.querySelector('.toggle').onclick = async () => {
        try { await post(`/admin/invites/${inv.id}`, { revoked: !inv.revoked }); say(inv.revoked ? 'Switched on.' : 'Switched off: that link no longer works.'); loadInvites(); } catch (err) { say(err.message, true); }
      };
    }
  }

  el('inv-show').onclick = () => { el('inv-new').hidden = !el('inv-new').hidden; if (!el('inv-new').hidden) el('inv-name').focus(); };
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
      const site = location.href.replace(/[?#].*$/, '').replace(/admin(\.html)?$/, '');
      el('inv-out-name').textContent = name;
      el('inv-out-link').textContent = `${site}?invite=${token}`;
      el('inv-out').hidden = false;
      el('inv-name').value = '';
      loadInvites();
    } catch (err) { say(err.message, true); }
  };
  el('inv-copy').onclick = () => navigator.clipboard.writeText(el('inv-out-link').textContent).then(() => say('Copied.'));

  // ---------------------------------------------------------------------------
  // Audio files: sources (a podcast, say) and recordings that came as sound files

  let sources = [];   // [{ id, name, link, icon, maps: { mapId: count } }]

  async function loadSources() {
    sources = (await api('/sources')).sources;
    el('sources').innerHTML = sources.map((s) => {
      const n = Object.values(s.maps).reduce((a, b) => a + b, 0), m = Object.keys(s.maps).length;
      return `<tr class="src" data-id="${esc(s.id)}">
        <td style="width:26px">${s.icon ? `<img class="src-icon" src="${server}/sources/${esc(s.id)}/icon?${Date.now()}" alt="">` : '<span class="src-icon"></span>'}</td>
        <td class="b">${esc(s.name)}</td>
        <td>${s.link ? `<a href="${esc(s.link)}" target="_blank" rel="noopener">${esc(s.link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</a>` : '<span class="muted">no website</span>'}</td>
        <td class="muted">${n ? `${count(n, 'clip')} on ${count(m, 'map')}` : 'none on the maps yet'}</td>
        <td class="acts"><button class="edit">Change</button></td>
      </tr>`;
    }).join('') || empty(5, 'No sources yet.');
    for (const row of el('sources').querySelectorAll('.src')) {
      const s = sources.find((x) => x.id === row.dataset.id);
      row.querySelector('.edit').onclick = () => {
        el('src-name').value = s.name; el('src-link').value = s.link || ''; el('src-icon').value = '';
        el('src-new').open = true; el('src-link').focus();
      };
    }
    const keep = el('up-source').value;
    el('up-source').innerHTML = '<option value="">one person (no source)</option>' + sources.map((s) => `<option value="${esc(s.id)}">${esc(s.name)}</option>`).join('');
    if (sources.some((s) => s.id === keep)) el('up-source').value = keep;
  }

  el('src-save').onclick = async () => {
    const name = el('src-name').value.trim();
    if (!name) return say('Type the name of the source.', true);
    const form = new FormData();
    form.append('name', name);
    if (el('src-link').value.trim()) form.append('link', el('src-link').value.trim());
    if (el('src-icon').files[0]) form.append('icon', el('src-icon').files[0]);
    try {
      await api('/admin/sources', { method: 'POST', body: form });
      say('Saved.');
      el('src-name').value = ''; el('src-link').value = ''; el('src-icon').value = '';
      await loadSources();
      refresh();
    } catch (err) { say(err.message, true); }
  };

  // What a recording on the chosen map can be about: one of its steps, or one of its pictures.
  function fillTargets() {
    const m = maps.find((x) => x.id === el('up-map').value);
    if (!m) { el('up-target').innerHTML = ''; return; }
    const steps = m.steps.map((s, i) => `<option value="step:${esc(s.id || i + 1)}">Step ${i + 1}: ${esc(s.title || '')}</option>`);
    const pictures = Object.entries(m.media).map(([k, c]) => `<option value="card:${esc(k)}">Picture: ${esc((c && c.title) || k)}</option>`);
    el('up-target').innerHTML = steps.join('') + pictures.join('');
    guessTarget();
  }
  // great-bath.mp3 picks the step or picture called great-bath, on whichever map has one.
  function guessTarget() {
    const file = el('up-file').files[0];
    if (!file) return;
    const stem = file.name.replace(/\.[^.]+$/, '').toLowerCase();
    const pick = () => [...el('up-target').options].find((o) => o.value === `step:${stem}`) || [...el('up-target').options].find((o) => o.value === `card:${stem}`);
    if (pick()) { el('up-target').value = pick().value; return true; }
    return false;
  }
  el('up-map').onchange = fillTargets;
  el('up-file').onchange = () => { guessTarget(); };
  // Choosing a source credits the recording to it, unless you typed another name.
  let creditFilled = '';
  el('up-source').onchange = () => {
    const s = sources.find((x) => x.id === el('up-source').value);
    if (!el('up-by').value.trim() || el('up-by').value === creditFilled) { creditFilled = s ? s.name : ''; el('up-by').value = creditFilled; }
  };

  el('up-send').onclick = async () => {
    const file = el('up-file').files[0];
    const target = el('up-target').value;
    if (!file) return say('Choose the sound file.', true);
    if (!target) return say('Choose what the recording is about.', true);
    el('up-send').disabled = true;
    try {
      // Measured like a note recorded on the map: the quiet at each end is skipped and the volume evened out.
      const m = await Atlas.measureVoice(file);
      const form = new FormData();
      form.append('audio', file, file.name);
      form.append('map', el('up-map').value);
      form.append('target', target);
      form.append('label', el('up-target').selectedOptions[0].textContent);
      if (m) {
        form.append('duration', String(m.length));
        if (m.start) form.append('trim_start', String(m.start));
        if (m.end) form.append('trim_end', String(m.end));
        form.append('gain', String(m.gain));
      }
      if (el('up-by').value.trim()) form.append('by', el('up-by').value.trim());
      if (el('up-source').value) form.append('source', el('up-source').value);
      const { id } = await api('/clips', { method: 'POST', body: form });
      if (el('up-approve').checked) await post(`/admin/clips/${id}`, { status: 'approved', family: false });
      say(el('up-approve').checked ? 'Added: it plays on the map now.' : 'Added: it is under Voice notes to review.');
      el('up-file').value = '';
      await Promise.all([refresh(), loadSources()]);
    } catch (err) { say(err.message, true); }
    el('up-send').disabled = false;
  };

  // ---------------------------------------------------------------------------
  // Maps sent in (server/src/map-drafts.js). Text from a map is shown as text (escaped), tags and all.

  // The same value, whatever order its fields are in (the server puts a picture's image and credit first).
  const sorted = (_, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);
  const same = (a, b) => JSON.stringify(a, sorted) === JSON.stringify(b, sorted);
  const shown = (v) => (typeof v === 'string' ? v : JSON.stringify(v));
  const clip = (s, n = 400) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);
  const wasNow = (from, to) => (from === undefined ? '' : `<span class="was">${esc(clip(shown(from)))}</span>`) +
    (to === undefined ? '' : `<span class="now">${esc(clip(shown(to)))}</span>`);

  // The fields of two objects that differ: [{ name, from, to }] (undefined: not there).
  function fieldChanges(a, b, skip = []) {
    a = a || {}; b = b || {};
    const names = [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((k) => !skip.includes(k));
    return names.filter((k) => !same(a[k], b[k])).map((k) => ({ name: k, from: a[k], to: b[k] }));
  }

  // What a version changes in the live map, as list items.
  function mapChanges(live, next, livePlaces, nextPlaces) {
    const items = [];
    for (const f of fieldChanges(live, next, ['steps', 'media'])) items.push(`<li>The map's <b>${esc(f.name)}</b>${wasNow(f.from, f.to)}</li>`);

    const stepName = (s, i) => `Step ${i + 1}${s.title ? `, <i>${esc(s.title)}</i>` : ''}`;
    const oldSteps = new Map(live.steps.map((s, i) => [s.id, { s, i }]));
    const newIds = new Set(next.steps.map((s) => s.id));
    next.steps.forEach((s, i) => {
      const o = oldSteps.get(s.id);
      if (!o) { items.push(`<li>${stepName(s, i)}: <b>new</b>${s.caption ? wasNow(undefined, s.caption) : ''}</li>`); return; }
      const changes = fieldChanges(o.s, s);
      if (changes.length) items.push(`<li>${stepName(s, i)}: ${changes.map((f) => `<b>${esc(f.name)}</b>${wasNow(f.from, f.to)}`).join('')}</li>`);
    });
    for (const [id, o] of oldSteps) if (!newIds.has(id)) items.push(`<li>${stepName(o.s, o.i)}: <b>taken out</b></li>`);
    const both = new Set([...newIds].filter((id) => oldSteps.has(id)));
    const order = (steps) => steps.map((s) => s.id).filter((id) => both.has(id));
    if (!same(order(live.steps), order(next.steps))) items.push('<li>The steps are in a <b>different order</b>.</li>');

    for (const f of fieldChanges(live.media, next.media)) {
      if (f.from === undefined) items.push(`<li>Picture <b>${esc(f.name)}</b>: new${wasNow(undefined, f.to.image || f.to.video || f.to)}</li>`);
      else if (f.to === undefined) items.push(`<li>Picture <b>${esc(f.name)}</b>: taken out</li>`);
      else items.push(`<li>Picture <b>${esc(f.name)}</b>: ${fieldChanges(f.from, f.to).map((g) => `<b>${esc(g.name)}</b>${wasNow(g.from, g.to)}`).join('')}</li>`);
    }
    for (const f of fieldChanges(livePlaces, nextPlaces)) {
      const what = f.from === undefined ? 'new' : f.to === undefined ? 'taken out' : 'moved';
      items.push(`<li>Place <b>${esc(f.name)}</b>: ${what}${wasNow(f.from, f.to)}</li>`);
    }
    return items;
  }

  // Pictures added from the web for this map that no approved map uses yet: approving shows them to everyone.
  function pictureCards(s) {
    const ids = new Set(s.new_pictures || []);
    if (!ids.size) return [];
    const cards = [];
    const found = new Set();
    const look = (card) => {
      const m = card && typeof card.image === 'string' && card.image.match(/^pics\/s\/[^/]+\/([0-9a-f]{24})\./);
      if (m && ids.has(m[1]) && !found.has(m[1])) { found.add(m[1]); cards.push(card); }
    };
    Object.values(s.content.media || {}).forEach(look);
    for (const st of s.content.steps || []) for (const c of [].concat(st.media || [])) if (c && typeof c === 'object') look(c);
    return cards;
  }
  function newPictures(cards) {
    if (!cards.length) return '';
    return `<div class="new-pics"><div class="muted">New pictures from the web (${cards.length}): approving shows them on the site.</div>
      ${cards.map((c) => `<figure><a href="${esc(c.image)}" target="_blank" rel="noopener"><img src="${esc(c.image)}" alt="" loading="lazy"></a>
        <figcaption>${esc(c.title || '')}${c.credit ? ` <span class="muted">· ${esc(c.credit)}</span>` : ''}${c.link ? ` · <a href="${esc(c.link)}" target="_blank" rel="noopener">source</a>` : ''}</figcaption></figure>`).join('')}
    </div>`;
  }

  // A sent-in map: one row, and under it the details (what changed, warnings, new pictures, the note to send back).
  function submissionRows(s, open) {
    const live = s.live;
    const items = live
      ? mapChanges(live.content, s.content, live.places, s.places)
      : s.content.steps.map((st, i) => `<li>Step ${i + 1}${st.title ? `: ${esc(st.title)}` : ''}</li>`);
    const behind = live && s.base_version !== live.version;
    const pics = pictureCards(s);
    const change = live
      ? (items.length ? `${count(items.length, 'change')} to version ${live.version}` : 'Nothing changed')
      : `New map, ${count(s.content.steps.length, 'step')}`;
    const summary = live ? 'What changed' : `${count(s.content.steps.length, 'step')}, ${count(Object.keys(s.content.media || {}).length, 'picture')}, ${count(Object.keys(s.places || {}).length, 'place')} of its own`;
    const keyAttr = `${esc(s.map)}/${s.version}`;
    return `<tr class="sub" data-key="${keyAttr}">
        <td><div class="b">${esc(s.title || s.map)}</div><div class="sub-line">${esc(s.map)} · version ${s.version}</div></td>
        <td>${esc(s.author)}</td>
        <td>${change}${behind ? ' <span class="chip red" title="The live map changed since this was written">behind the site</span>' : ''}</td>
        <td>${s.warnings.length ? `<span class="chip amber">${count(s.warnings.length, 'warning')}</span>` : '<span class="chip green">All good</span>'}${pics.length ? ` <span class="chip blue">${count(pics.length, 'new picture')}</span>` : ''}</td>
        <td class="when">${day(s.updated)}</td>
        <td class="acts"><a href="/${encodeURIComponent(s.map)}?draft=${encodeURIComponent(s.map)}/${s.version}" target="_blank" rel="noopener">Preview</a><button class="toggle">${open ? 'Hide' : 'Details'}</button><button class="primary approve">Approve</button><button class="danger reject">Turn down</button></td>
      </tr>
      <tr class="detail" data-key="${keyAttr}"${open ? '' : ' hidden'}><td colspan="6">
        ${s.note ? `<div class="note">From ${esc(s.author)}: ${esc(s.note)}</div>` : ''}
        ${behind ? `<div class="behind">Written from ${s.base_version ? `version ${s.base_version}` : 'scratch'}, but version ${live.version} is on the site now: approving it undoes the changes made since.</div>` : ''}
        ${s.warnings.length ? `<ul class="warnings">${s.warnings.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>` : ''}
        ${newPictures(pics)}
        <div class="diff"><div class="muted">${summary}</div><ul>${items.join('')}</ul></div>
        <div class="decide"><input type="text" class="review-note" maxlength="500" placeholder="Why you turn it down (it goes back to the writer)" aria-label="Note to the writer"></div>
      </td></tr>`;
  }

  // ---------------------------------------------------------------------------
  // Card pictures (README "Sharing a map"): what a chat shows for a link to a map made on the site.
  // The map's cover, cropped to 1200×630 and kept under 250 KB, made here in the browser because the
  // server can't shrink pictures on the free Workers plan (PUT /admin/maps/:map/card).

  const CARD_W = 1200, CARD_H = 630, CARD_MAX = 250 * 1024;
  async function makeCard(mapId, cover) {
    const img = new Image();
    img.src = `/${String(cover).replace(/^\/+/, '')}`;
    await img.decode().catch(() => { throw new Error(`the cover ${cover} didn't load`); });
    const c = document.createElement('canvas');
    c.width = CARD_W; c.height = CARD_H;
    const g = c.getContext('2d');
    g.imageSmoothingQuality = 'high';
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const fill = Math.max(CARD_W / iw, CARD_H / ih);
    if (iw / ih >= 1.45) {
      // Wide enough: fill the card, keeping the middle.
      g.drawImage(img, (CARD_W - iw * fill) / 2, (CARD_H - ih * fill) / 2, iw * fill, ih * fill);
    } else {
      // A tall or square picture (a portrait, a painting): all of it, on a blurred, darkened copy of itself.
      if ('filter' in g) g.filter = 'blur(28px) brightness(0.7)';
      g.drawImage(img, (CARD_W - iw * fill) / 2, (CARD_H - ih * fill) / 2, iw * fill, ih * fill);
      g.filter = 'none';
      g.fillStyle = 'rgba(0, 0, 0, 0.25)';
      g.fillRect(0, 0, CARD_W, CARD_H);
      const fit = Math.min(CARD_W / iw, CARD_H / ih);
      g.drawImage(img, (CARD_W - iw * fit) / 2, (CARD_H - ih * fit) / 2, iw * fit, ih * fit);
    }
    let blob = null;
    for (let q = 0.86; q >= 0.4; q -= 0.08) {
      blob = await new Promise((done) => c.toBlob(done, 'image/jpeg', q));
      if (blob && blob.size <= CARD_MAX) break;
    }
    if (!blob || blob.size > CARD_MAX) throw new Error('it could not be made small enough');
    return api(`/admin/maps/${encodeURIComponent(mapId)}/card`, { method: 'PUT', body: blob });
  }

  // The live maps made on the site (written there, not from the files), with their cover and card picture.
  async function loadCards() {
    const { maps } = await api('/maps', { cache: 'no-store' });
    const list = maps.filter((m) => m.madeHere || m.card);
    const box = el('cards');
    box.innerHTML = list.length ? list.map((m) => `<tr data-map="${esc(m.id)}">
        <td><a href="/${encodeURIComponent(m.id)}" target="_blank" rel="noopener"><b>${esc(m.title || m.id)}</b></a><div class="sub-line">${esc(m.id)}</div></td>
        <td>${m.cover ? `<img class="card-pic" src="/${esc(m.cover)}" alt="" loading="lazy" title="Cover">` : '<span class="muted">No cover: ask its maker to pick one</span>'}</td>
        <td>${m.card ? `<a href="/${esc(m.card)}" target="_blank" rel="noopener"><img class="card-pic" src="/${esc(m.card)}" alt="" loading="lazy" title="Card picture"></a>` : '<span class="muted">None: chats show the site\'s own picture</span>'}</td>
        <td class="acts">${m.cover ? `<button class="make-card">${m.card ? 'Make again' : 'Make card'}</button>` : ''}</td>
      </tr>`).join('') : empty(4, 'No maps made on the site yet.');
    for (const b of box.querySelectorAll('.make-card')) {
      b.onclick = async () => {
        const m = list.find((x) => x.id === b.closest('tr').dataset.map);
        b.disabled = true;
        try { await makeCard(m.id, m.cover); say(`The card picture for ${m.title || m.id} is made. A chat app keeps an old one for a link for some days: add ?v=2 to the link to see it.`); await loadCards(); }
        catch (err) { say(`The card picture couldn't be made: ${err.message}`, true); b.disabled = false; }
      };
    }
  }

  async function loadSubmissions() {
    const { submissions, recent } = await api('/admin/maps/review');
    seen.subs = submissions; seen.recent = recent;
    el('maps-count').textContent = submissions.length || '';
    const box = el('submissions');
    box.innerHTML = submissions.length ? submissions.map((s) => submissionRows(s, submissions.length === 1)).join('') : empty(6, 'No maps waiting.');
    for (const row of box.querySelectorAll('tr.sub')) {
      const detail = box.querySelector(`tr.detail[data-key="${CSS.escape(row.dataset.key)}"]`);
      const toggle = row.querySelector('.toggle');
      const show = (open) => { detail.hidden = !open; toggle.textContent = open ? 'Hide' : 'Details'; };
      toggle.onclick = () => show(detail.hidden);
      const decide = async (action) => {
        const note = detail.querySelector('.review-note').value.trim();
        if (action === 'reject' && !note) { show(true); detail.querySelector('.review-note').focus(); say('Say why in the note, so the writer knows what to change.', true); return; }
        for (const b of row.querySelectorAll('button')) b.disabled = true;
        try {
          const r = await post(`/admin/maps/${row.dataset.key}`, { action, note });
          // The card a chat shows for a link to the map, from its cover (no cover: the site's own card).
          const sub = submissions.find((x) => `${x.map}/${x.version}` === row.dataset.key);
          let card = '';
          if (action === 'approve' && sub && sub.content.cover) {
            card = await makeCard(sub.map, sub.content.cover).then(() => ' Its card picture for chats is made.', (err) => ` Its card picture couldn't be made (${err.message}): try Make card below.`);
          } else if (action === 'approve') card = ' It has no cover, so a link to it in a chat shows the site\'s own picture.';
          say(action === 'approve'
            ? `Approved: it is on the site now${r.warnings && r.warnings.length ? ` (with ${count(r.warnings.length, 'warning')})` : ''}.${card}`
            : 'Turned down: it went back with your note.');
          await loadSubmissions();
          loadCards().catch(() => {});
        } catch (err) {
          say(err.message, true);
          for (const b of row.querySelectorAll('button')) b.disabled = false;
        }
      };
      row.querySelector('.approve').onclick = () => decide('approve');
      row.querySelector('.reject').onclick = () => decide('reject');
    }
    const label = { rejected: 'Turned down', live: 'Live', retired: 'Approved, since replaced' };
    el('decided').innerHTML = recent.length ? recent.map((r) => `<tr>
      <td class="b">${esc(r.title || r.map)}</td><td class="muted">version ${r.version}</td><td>${esc(r.author)}</td>
      <td><span class="chip ${r.status === 'rejected' ? '' : 'green'}">${label[r.status] || esc(r.status)}</span></td>
      <td class="muted">${r.review_note ? `“${esc(r.review_note)}”` : ''}</td><td class="when">${day(r.reviewed)}</td>
    </tr>`).join('') : empty(6, 'Nothing yet.');
    renderOverview();
  }

  // ---------------------------------------------------------------------------
  // Sections. The address remembers the section (admin.html#playing), so a reload stays put.

  const TABS = ['overview', 'maps', 'waiting', 'playing', 'files', 'stats', 'people', 'invites', 'how'];

  async function loadStats() {
    const { stats } = await api('/admin/stats');
    el('stats').innerHTML = stats.length
      ? stats.map((s) => `<tr><td><a href="/${encodeURIComponent(s.map)}" target="_blank" rel="noopener"><b>${esc(s.title)}</b></a></td><td>${s.month}</td><td>${s.opens}</td><td>${s.ends}</td><td>${s.notes}</td></tr>`).join('')
      : '<tr><td colspan="5" class="muted">Nothing counted yet.</td></tr>';
  }
  function showTab(name, remember = true) {
    if (!TABS.includes(name)) name = 'overview';
    for (const b of document.querySelectorAll('nav.side [data-tab]')) {
      if (b.dataset.tab === name) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    }
    for (const pane of document.querySelectorAll('[data-pane]')) pane.hidden = pane.dataset.pane !== name;
    if (remember) history.replaceState(null, '', `${location.pathname}${location.search}#${name}`);
  }
  for (const b of document.querySelectorAll('nav.side [data-tab]')) b.onclick = () => showTab(b.dataset.tab);

  el('email-test').onclick = async () => {
    const said = el('email-test-said');
    said.textContent = 'Sending…';
    try {
      const r = await api('/admin/email-test', { method: 'POST' });
      said.textContent = r.sent ? 'Sent: look in your inbox.'
        : r.set_up ? 'Cloudflare didn\'t send it: is the address verified under Email Routing → Destination addresses?'
          : 'Not set up on the server (README, "Map makers").';
    } catch (err) { said.textContent = err.message; }
  };

  // What "Signing in" says under How it works, from what the server has set up.
  function explainSignIn() {
    el('signin-state').textContent = canSignIn ? 'set up' : 'not set up yet';
    el('signin-state').classList.toggle('on', canSignIn);
    el('signin-explain').innerHTML = canSignIn
      ? `<p>People on the <b>Map makers</b> list press the person button in the bar at the bottom of a map, then <b>Sign in</b>; Cloudflare emails them a code. Once in, they can record on any map, hear family-only notes, and make maps with Claude.</p>
         <p class="muted">Someone you remove can't sign in again, and a browser they used stops within a week. Only the emails set as admins on the map server open this page.</p>`
      : `<p>Not switched on for this server, so for now people get in with an invite link.</p>
         <p class="muted">README.md has the steps, under "Setting up sign-in with Cloudflare Access".</p>`;
  }

  // ---------------------------------------------------------------------------
  // Start

  function refresh() { return Promise.all([loadPending(), loadApproved()]); }

  async function open() {
    try {
      await api('/admin/invites');
    } catch (err) {
      el('app').hidden = true;
      // A sign-in that has run out is no use: forget it so "Sign in" shows again.
      if (err.status === 401 && !localStorage.getItem(KEY_ADMIN) && pass()) localStorage.removeItem(KEY_TOKEN);
      showSignedIn();
      say(err.status === 401 && localStorage.getItem(KEY_ADMIN) ? 'That test key is not right.' : err.message, true);
      return;
    }
    el('key').value = '';
    el('app').hidden = false;
    showSignedIn();
    explainSignIn();
    showTab(location.hash.slice(1), false);
    renderOverview();
    loadSources().then(refresh).catch((err) => say(err.message, true));
    loadInvites().catch((err) => say(err.message, true));
    loadStats().catch((err) => { if (err.status === 404) document.querySelector('nav.side [data-tab=stats]').hidden = true; else say(err.message, true); });
    loadPeople().then(loadAsks).catch((err) => { if (err.status !== 404) say(err.message, true); });
    loadSubmissions().then(loadCards).catch((err) => {
      // A server from before maps could be written there: no section, no alarm.
      if (err.status === 404) { document.querySelector('nav.side [data-tab=maps]').hidden = true; return; }
      say(err.message, true);
    });
  }

  el('key-save').onclick = () => {
    if (!localTest || !el('key').value.trim()) return;
    localStorage.setItem(KEY_ADMIN, el('key').value.trim());
    open();
  };
  el('key').onkeydown = (ev) => { if (ev.key === 'Enter') el('key-save').click(); };
  el('key-forget').onclick = () => {
    localStorage.removeItem(KEY_ADMIN);
    if (pass()) localStorage.removeItem(KEY_TOKEN);
    stopPlaying();
    el('app').hidden = true;
    showSignedIn();
    say('Signed out.');
  };

  // The sign-in box: "Sign in" when the server has Cloudflare Access set up, and what this browser holds.
  let canSignIn = false;
  function showSignedIn() {
    const withKey = !!localStorage.getItem(KEY_ADMIN);
    const isOpen = !el('app').hidden;
    el('sign-in').hidden = isOpen;
    el('who-line').hidden = !isOpen;
    el('who-line').textContent = withKey ? 'Open with the test key' : 'Signed in';
    el('key-forget').hidden = !key();
    el('key-forget').textContent = withKey ? 'Forget the test key' : 'Sign out';
    el('signin').hidden = localTest || !canSignIn || !!key() || !/^https?:$/.test(location.protocol);
    el('key-local').hidden = el('key-local-help').hidden = !localTest;
    el('key-help').hidden = localTest;
  }
  el('signin').onclick = () => { location.href = `${server}/signin?back=${encodeURIComponent(location.href)}`; };
  el('approved-map').onchange = () => loadApproved().catch((err) => say(err.message, true));

  if (!server) { el('no-server').hidden = false; el('key-save').disabled = true; return; }
  showSignedIn();
  fetch(`${server}/`).then((r) => r.json()).then((info) => { canSignIn = !!info.signin; showSignedIn(); explainSignIn(); }).catch(() => {});
  loadMaps().then(() => { if (key()) open(); });
})();
