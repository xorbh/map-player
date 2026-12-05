// The admin page for voice notes (admin.html): approve recordings and make invite links.
// It talks to the voice server as you: signed in through Cloudflare Access with an email the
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
  const pass = () => { const t = localStorage.getItem(KEY_TOKEN) || ''; return t.startsWith('s.') ? t : ''; };
  const key = () => localStorage.getItem(KEY_ADMIN) || pass();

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
  // Recordings

  // "skips 1.2 s of quiet · volume ×1.6": how the note is played, from the measurements kept with it.
  function tidyText(c) {
    const cut = (c.trim_start || 0) + (c.trim_end && c.duration ? Math.max(0, c.duration - c.trim_end) : 0);
    if (!c.trim_start && !c.trim_end && !c.gain) return 'Plays as recorded';
    return `${cut >= 0.1 ? `Skips ${cut.toFixed(1)} s of quiet` : 'No quiet to skip'}${c.gain && c.gain !== 1 ? ` · volume ×${c.gain}` : ''}`;
  }

  // The step a recording is on, as a link to the map (a note on a place or picture has no step of its own).
  function mapLink(c) {
    const [kind, ...rest] = c.target.split(':');
    return `./#${encodeURIComponent(c.map)}${kind === 'step' ? `/${encodeURIComponent(rest.join(':'))}` : ''}`;
  }

  function clipRow(c, pending) {
    const tidied = !!(c.trim_start || c.trim_end || c.gain);
    const length = c.duration == null ? null : Math.max(1, (c.trim_end || c.duration) - (c.trim_start || 0));
    return `<div class="clip" data-id="${esc(c.id)}">
      <div>
        <div class="what">${about(c)} <span class="map">· ${esc(mapTitle(c.map))}</span></div>
        <div class="meta">by <b>${esc(c.by_name)}</b>${c.lang ? ` · ${esc(c.lang)}` : ''} · ${fmt(length)} · ${day(c.created_at)}
          ${c.source ? ` · <span class="tag">from ${esc((sources.find((s) => s.id === c.source) || { name: c.source }).name)}</span>` : ''}
          ${pending ? '' : ` · ${c.family_only ? '<span class="tag family">family only</span>' : '<span class="tag">everyone</span>'} · <a href="${mapLink(c)}">see it on the map</a>`}</div>
        <div class="tidy">${tidyText(c)}
          <button class="quiet measure" title="Find the quiet at the start and end, and how loud the speaking is. The recording itself is not changed.">${tidied ? 'measure again' : 'skip the quiet and even out the volume'}</button>
          ${tidied ? '<button class="quiet untidy">play as recorded</button>' : ''}
        </div>
        ${c.note ? `<div class="note">Note from ${esc(c.by_name)}: ${esc(c.note)}</div>` : ''}
      </div>
      <div class="hear"><button class="outline secondary listen">▶ Listen</button><audio controls hidden></audio></div>
      <div class="acts">
        ${pending
    ? `<label>Credit as <input type="text" class="by" value="${esc(c.by_name)}" size="14"></label>
           <button class="approve">Approve for everyone</button>
           <button class="outline approve-family">Approve for family only</button>`
    : `<button class="outline secondary switch">${c.family_only ? 'Let everyone hear it' : 'Make family only'}</button>
           <button class="outline secondary unapprove">Take off the maps</button>`}
        ${c.target.startsWith('step:') ? `<label title="When the step opens, after a ting-tong. Unticked, it plays only when someone presses the Hear button."><input type="checkbox" class="auto"${c.auto !== 0 ? ' checked' : ''}> Plays by itself when the step opens</label>` : ''}
        <span class="spacer"></span>
        <button class="outline danger delete">Delete</button>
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
          if (c.trim_start) a.currentTime = c.trim_start;   // start where the children will hear it start
          a.play().catch(() => {});
        } catch (err) { say(err.message, true); }
      };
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
    el('pending').innerHTML = clips.length ? clips.map((c) => clipRow(c, true)).join('') : '<p class="empty">Nothing is waiting. New recordings will show here.</p>';
    wire(el('pending'), clips, refresh);
  }

  async function loadApproved() {
    const map = el('approved-map').value;
    const { clips } = await api(`/admin/clips?status=approved${map ? `&map=${encodeURIComponent(map)}` : ''}`);
    if (!map) el('approved-count').textContent = clips.length ? `${clips.length}` : '';
    el('approved').innerHTML = clips.length ? clips.map((c) => clipRow(c, false)).join('') : '<p class="empty">No notes are playing yet. Approve one under Waiting for you.</p>';
    wire(el('approved'), clips, refresh);
  }

  // ---------------------------------------------------------------------------
  // Who can make maps: the Cloudflare Access policy, read and changed by the server (src/people.js)

  let listOk = false;   // the server can read and change the policy
  async function loadPeople() {
    let data;
    try { data = await api('/admin/people'); } catch (err) { el('people').innerHTML = `<p class="empty">${esc(err.message)}</p>`; return; }
    const { people, policy } = data;
    listOk = policy.ok;
    if (policy.name) el('policy-name').textContent = policy.name;
    const ago = (ms) => {
      if (!ms) return 'never signed in yet';
      const d = Math.floor((Date.now() - ms) / 86400000);
      return `signed in ${d < 1 ? 'today' : d === 1 ? 'yesterday' : d < 30 ? `${d} days ago` : day(ms)}`;
    };
    const row = (p) => `<div class="person${p.onList ? '' : ' off'}" data-email="${esc(p.email)}">
        <span class="avatar">${esc(p.email[0].toUpperCase())}</span>
        <div class="who"><b>${esc(p.email)}</b>${p.owner ? ' <span class="tag">owner</span>' : ''}
          <div class="muted">${p.onList ? ago(p.lastSeen) : 'not on the list any more'}${p.via === 'mcp' ? ' · through Claude' : ''}${p.live ? ` · ${p.live} map${p.live > 1 ? 's' : ''} live` : ''}${p.drafts ? ` · ${p.drafts} draft${p.drafts > 1 ? 's' : ''}` : ''}</div></div>
        ${listOk && p.onList && !p.owner ? '<button class="outline secondary remove">Remove</button>' : ''}
        ${listOk && !p.onList ? '<button class="outline secondary readd">Let in again</button>' : ''}
      </div>`;
    el('people').innerHTML = (policy.ok ? '' : `<p class="note">Can't read the list from Cloudflare: ${esc(policy.error)} Until then it shows only who has signed in, and letting people in is done in Cloudflare (Zero Trust → Access → Policies).</p>`)
      + (people.length ? people.map(row).join('') : '<p class="empty">Nobody yet.</p>')
      + (policy.others && policy.others.length ? `<p class="muted">The list also lets in: ${policy.others.map(esc).join(', ')}.</p>` : '')
      + (policy.ok ? `<form class="add-person"><input type="email" placeholder="Email to let in" required> <button>Let in</button></form>` : '');
    for (const r of el('people').querySelectorAll('.person')) {
      const email = r.dataset.email;
      const rm = r.querySelector('.remove');
      if (rm) rm.onclick = async () => {
        if (rm.dataset.sure !== '1') { rm.dataset.sure = '1'; rm.textContent = 'Remove: sure?'; return; }
        try { await post('/admin/people/remove', { email }); say(`${email} can no longer sign in.`); loadPeople(); } catch (err) { say(err.message, true); }
      };
      const again = r.querySelector('.readd');
      if (again) again.onclick = () => letIn(email);
    }
    const form = el('people').querySelector('.add-person');
    if (form) form.onsubmit = (ev) => { ev.preventDefault(); letIn(form.querySelector('input').value.trim()); };
  }

  async function letIn(email, ask) {
    try {
      await post('/admin/people', { email, ask: ask && ask.id });
      say(`${email} can now sign in and make maps.`);
      await Promise.all([loadPeople(), loadAsks()]);
    } catch (err) { say(err.message, true); }
  }

  // ---------------------------------------------------------------------------
  // Asking to make maps (make.html → /access-requests)

  async function loadAsks() {
    const { waiting, added } = await api('/admin/access-requests');
    el('asks-count').textContent = waiting.length || '';
    const welcome = (a) => `mailto:${encodeURIComponent(a.email)}?subject=${encodeURIComponent('You can make maps on Walk the Map')}&body=${encodeURIComponent(
      `Hi ${a.name},\n\nYou're in: you can now make maps for Walk the Map with Claude. The steps are at ${location.origin}/make.html (from step 2 on). Sign in there with this email.\n\n`)}`;
    el('asks').innerHTML = (waiting.length ? waiting.map((a) => `<div class="ask" data-id="${esc(a.id)}">
        <div><b>${esc(a.name)}</b> · <span class="email">${esc(a.email)}</span> <button class="outline secondary copy" title="Copy the email">Copy</button> <span class="muted">· ${day(a.created_at)}</span></div>
        ${a.about ? `<div class="note">${esc(a.about)}</div>` : ''}
        <div class="acts">${listOk ? '<button class="let-in">Let in</button>' : '<button class="added" title="After adding the email in Cloudflare">Added</button>'} <a href="${esc(welcome(a))}">Write to them</a> <button class="outline danger dismiss">Turn down</button></div>
      </div>`).join('') : '<p class="empty">Nobody waiting.</p>')
      + (added.length ? `<details><summary class="muted">Let in lately (${added.length})</summary>${added.map((a) => `<div class="decided"><b>${esc(a.name)}</b> <span class="muted">${esc(a.email)} · ${day(a.decided_at)}</span></div>`).join('')}</details>` : '');
    for (const row of el('asks').querySelectorAll('.ask')) {
      const a = waiting.find((x) => x.id === row.dataset.id);
      row.querySelector('.copy').onclick = () => navigator.clipboard.writeText(a.email).then(() => say('Copied.'), () => {});
      const decide = async (action) => {
        try { await post(`/admin/access-requests/${a.id}`, { action }); say(action === 'added' ? `Marked ${a.name} as let in.` : 'Turned down: the ask is deleted.'); loadAsks(); } catch (err) { say(err.message, true); }
      };
      if (row.querySelector('.added')) row.querySelector('.added').onclick = () => decide('added');
      if (row.querySelector('.let-in')) row.querySelector('.let-in').onclick = () => letIn(a.email, a);
      row.querySelector('.dismiss').onclick = () => decide('dismiss');
    }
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
        <td><button class="outline secondary toggle">${i.revoked ? 'Switch on' : 'Switch off'}</button></td>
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
      el('inv-new').open = true;
      el('inv-name').value = '';
      loadInvites();
    } catch (err) { say(err.message, true); }
  };
  el('inv-copy').onclick = () => navigator.clipboard.writeText(el('inv-out-link').textContent).then(() => say('Copied.'));

  // ---------------------------------------------------------------------------
  // Add from a file: sources (a podcast, say) and recordings that came as sound files

  let sources = [];   // [{ id, name, link, icon, maps: { mapId: count } }]

  async function loadSources() {
    sources = (await api('/sources')).sources;
    el('sources').innerHTML = sources.map((s) => {
      const n = Object.values(s.maps).reduce((a, b) => a + b, 0), m = Object.keys(s.maps).length;
      return `<div class="src" data-id="${esc(s.id)}">
        ${s.icon ? `<img src="${server}/sources/${esc(s.id)}/icon?${Date.now()}" alt="">` : '<span class="no-icon"></span>'}
        <span><span class="name">${esc(s.name)}</span>${s.link ? ` · <a href="${esc(s.link)}" target="_blank" rel="noopener">${esc(s.link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</a>` : ''}</span>
        <span class="count">${n ? `${n} ${n === 1 ? 'recording' : 'recordings'} on ${m} ${m === 1 ? 'map' : 'maps'}` : 'no recordings on the maps yet'}</span>
        <button class="quiet edit">change</button>
      </div>`;
    }).join('') || '<p class="empty">No sources yet. Add one below, then add its recordings.</p>';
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
    const pictures = Object.entries(m.media).map(([key, c]) => `<option value="card:${esc(key)}">Picture: ${esc((c && c.title) || key)}</option>`);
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
      say(el('up-approve').checked ? 'Added: it plays on the map now.' : 'Added: it is under Waiting for you.');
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
  const count = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;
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
  function newPictures(s) {
    const ids = new Set(s.new_pictures || []);
    if (!ids.size) return '';
    const cards = [];
    const seen = new Set();
    const look = (card) => {
      const m = card && typeof card.image === 'string' && card.image.match(/^pics\/s\/[^/]+\/([0-9a-f]{24})\./);
      if (m && ids.has(m[1]) && !seen.has(m[1])) { seen.add(m[1]); cards.push(card); }
    };
    Object.values(s.content.media || {}).forEach(look);
    for (const st of s.content.steps || []) for (const c of [].concat(st.media || [])) if (c && typeof c === 'object') look(c);
    if (!cards.length) return '';
    return `<div class="new-pics"><div class="muted">New pictures from the web (${cards.length}): approving shows them on the site.</div>
      ${cards.map((c) => `<figure><a href="${esc(c.image)}" target="_blank" rel="noopener"><img src="${esc(c.image)}" alt="" loading="lazy"></a>
        <figcaption>${esc(c.title || '')}${c.credit ? ` <span class="muted">· ${esc(c.credit)}</span>` : ''}${c.link ? ` · <a href="${esc(c.link)}" target="_blank" rel="noopener">source</a>` : ''}</figcaption></figure>`).join('')}
    </div>`;
  }

  function submissionRow(s) {
    const live = s.live;
    const items = live
      ? mapChanges(live.content, s.content, live.places, s.places)
      : s.content.steps.map((st, i) => `<li>Step ${i + 1}${st.title ? `: ${esc(st.title)}` : ''}</li>`);
    const behind = live && s.base_version !== live.version;
    const summary = live
      ? (items.length ? `What changed (${items.length})` : 'Nothing changed')
      : `${count(s.content.steps.length, 'step')}, ${count(Object.keys(s.content.media || {}).length, 'picture')}, ${count(Object.keys(s.places || {}).length, 'place')} of its own`;
    return `<div class="sub" data-key="${esc(s.map)}/${s.version}">
      <div class="what">${esc(s.title || s.map)} <span class="map">· ${esc(s.map)} · version ${s.version}</span>
        <span class="tag">${live ? `changes the map on the site (version ${live.version})` : 'new map'}</span></div>
      <div class="meta">by <b>${esc(s.author)}</b> · sent in ${day(s.updated)}</div>
      ${s.note ? `<div class="note">${esc(s.note)}</div>` : ''}
      ${behind ? `<div class="behind">Written from ${s.base_version ? `version ${s.base_version}` : 'scratch'}, but version ${live.version} is on the site now: approving it undoes the changes made since.</div>` : ''}
      ${s.warnings.length ? `<ul class="warnings">${s.warnings.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>` : ''}
      ${newPictures(s)}
      <details class="diff"${live ? ' open' : ''}><summary>${summary}</summary><ul>${items.join('')}</ul></details>
      <div class="acts">
        <button class="approve">Approve: put it live</button>
        <label>Note <input type="text" class="review-note" size="34" maxlength="500" placeholder="why, if you turn it down"></label>
        <button class="outline danger reject">Turn down</button>
        <a href="./?draft=${encodeURIComponent(s.map)}/${s.version}#${encodeURIComponent(s.map)}" target="_blank" rel="noopener">See it on the map</a>
      </div>
    </div>`;
  }

  async function loadSubmissions() {
    const { submissions, recent } = await api('/admin/maps/review');
    el('maps-count').textContent = submissions.length || '';
    const box = el('submissions');
    box.innerHTML = submissions.length ? submissions.map(submissionRow).join('') : '<p class="empty">No maps waiting.</p>';
    for (const row of box.querySelectorAll('.sub')) {
      const decide = async (action) => {
        const note = row.querySelector('.review-note').value.trim();
        if (action === 'reject' && !note) { say('Say why in the note, so the writer knows what to change.', true); return; }
        for (const b of row.querySelectorAll('button')) b.disabled = true;
        try {
          const r = await post(`/admin/maps/${row.dataset.key}`, { action, note });
          say(action === 'approve'
            ? `Approved: it is on the site now${r.warnings && r.warnings.length ? ` (with ${r.warnings.length} warning${r.warnings.length > 1 ? 's' : ''})` : ''}.`
            : 'Turned down: it went back with your note.');
          await loadSubmissions();
        } catch (err) {
          say(err.message, true);
          for (const b of row.querySelectorAll('button')) b.disabled = false;
        }
      };
      row.querySelector('.approve').onclick = () => decide('approve');
      row.querySelector('.reject').onclick = () => decide('reject');
    }
    const label = { rejected: 'turned down', live: 'live', retired: 'approved, since replaced' };
    el('decided').innerHTML = recent.length ? recent.map((r) => `<div class="decided">
      <span class="tag ${r.status === 'rejected' ? 'rejected' : 'live'}">${label[r.status] || esc(r.status)}</span>
      <b>${esc(r.title || r.map)}</b> <span class="muted">version ${r.version} · by ${esc(r.author)} · ${day(r.reviewed)}${r.review_note ? ` · “${esc(r.review_note)}”` : ''}</span>
    </div>`).join('') : '<p class="empty">Nothing yet.</p>';
  }

  // ---------------------------------------------------------------------------
  // Tabs. The address remembers the tab (admin.html#playing), so a reload stays put.

  const TABS = ['waiting', 'playing', 'files', 'maps', 'people', 'how'];
  function showTab(name, remember = true) {
    if (!TABS.includes(name)) name = 'waiting';
    for (const b of document.querySelectorAll('.tabs [data-tab]')) b.setAttribute('aria-selected', String(b.dataset.tab === name));
    for (const pane of document.querySelectorAll('[data-pane]')) pane.hidden = pane.dataset.pane !== name;
    if (remember) history.replaceState(null, '', `${location.pathname}${location.search}#${name}`);
  }
  for (const b of document.querySelectorAll('.tabs [data-tab]')) b.onclick = () => showTab(b.dataset.tab);

  // What "Signing in" says under Who can record, from what the server has set up.
  function explainSignIn() {
    el('signin-state').textContent = canSignIn ? 'set up' : 'not set up yet';
    el('signin-state').classList.toggle('on', canSignIn);
    el('signin-explain').innerHTML = canSignIn
      ? `<p>People whose email is on your Cloudflare Access list press the person button in the bar at the bottom of a map, then <b>Sign in</b>. Cloudflare emails them a code. Once in, they can record on any map and hear family-only notes.</p>
         <p class="muted">Add or remove people under <b>Who can make maps</b> above (it changes the Cloudflare Access policy for you). Someone you remove can't sign in again, and a browser they used stops within a week.</p>`
      : `<p>Not switched on for this voice server, so for now people get in with an invite link (below).</p>
         <p class="muted">With sign-in, family members use their email instead of a link: Cloudflare sends them a code and lets in only the emails on your list. README.md has the steps, under "Setting up sign-in with Cloudflare Access".</p>`;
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
    // Start where there is something to do: the waiting notes, or else the ones on the maps.
    const asked = location.hash.slice(1);
    showTab(TABS.includes(asked) ? asked : 'waiting', false);
    loadSources().then(refresh).then(() => {
      if (!TABS.includes(asked)) showTab(el('pending-count').textContent ? 'waiting' : 'playing', false);
    }).catch((err) => say(err.message, true));
    loadInvites().catch((err) => say(err.message, true));
    loadPeople().then(loadAsks).catch((err) => { if (err.status !== 404) say(err.message, true); });
    loadSubmissions().catch((err) => {
      // A server from before maps could be written there (not yet deployed): no tab, no alarm.
      if (err.status === 404) { document.querySelector('.tabs [data-tab=maps]').hidden = true; return; }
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
    el('app').hidden = true;
    showSignedIn();
    say('Forgotten.');
  };

  // The sign-in box: "Sign in" when the server has Cloudflare Access set up, and what this browser holds.
  let canSignIn = false;
  function showSignedIn() {
    const withKey = !!localStorage.getItem(KEY_ADMIN);
    const open = !el('app').hidden;
    el('sign-in').hidden = open;
    el('who-line').hidden = !open;
    el('who-line').textContent = withKey ? 'Open with the test key' : 'Signed in';
    el('key-forget').hidden = !key();
    el('key-forget').textContent = withKey ? 'Forget the test key' : 'Sign out on this browser';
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
