// Where the maps come from: the map server, which keeps them in D1 (README, "Maps on the server").
// One request brings every live map, the places they add and the Meanwhile links.
//
// The live site asks the live server (Atlas.voiceServer, js/voices-config.js). The site on this
// computer (npm run dev-site, http://127.0.0.1:8790) asks its own /api, which has the local test
// database, so a map can be tried before it goes live.
//   ?server=live    ask the live server, wherever the page is
(function () {
  const A = window.Atlas;
  const LOCAL_SITE = 'http://127.0.0.1:8790';
  const onThisComputer = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const live = new URLSearchParams(location.search).get('server') === 'live';
  A.mapsLocal = onThisComputer && !live;
  A.mapServer = (A.mapsLocal ? (location.protocol === 'file:' ? '' : location.origin + '/api') : A.voiceServer || '').replace(/\/+$/, '');

  // The request starts now, while the rest of the page loads.
  const request = (A.mapServer
    ? fetch(A.mapServer + '/atlas').then((r) => {
      if (!r.ok) throw new Error(`it answered ${r.status}`);
      return r.json();
    })
    : Promise.reject(new Error(A.mapsLocal ? 'a page opened from disk has no map server' : 'no address is set (Atlas.voiceServer in js/voices-config.js)')));
  request.catch(() => {});  // reported by loadMaps

  // A map written on the server and not live yet (README, "Writing maps on the server"):
  //   ?draft=coffee/8    shows version 8 of coffee in place of the live map, with a banner.
  // Only its makers and the owner may see it: the map server checks the sign-in pass. On this
  // computer the test key saved on admin.html does instead.
  //   ?draft=coffee/8&share=…   a preview its makers shared: anyone with the link sees it for 7 days
  //   ?draft=coffee/8&edit=1    opens the word editor (js/draft-edit.js) over it
  const params = new URLSearchParams(location.search);
  const draftRef = (params.get('draft') || '').match(/^([a-z0-9]+(?:-[a-z0-9]+)*)\/(\d+)$/);
  const share = params.get('share');
  const pass = (() => {
    const t = params.get('signin') || localStorage.getItem('map-voices:token') || '';   // just back from signing in, or before
    if (t.startsWith('s.')) return t;
    return A.mapsLocal ? localStorage.getItem('map-voices:admin') || '' : '';
  })();
  const fail = (message, signIn) => Promise.reject(Object.assign(new Error(message), { signIn }));
  const draftRequest = !draftRef ? null
    : !A.mapServer || (!pass && !share) ? fail('This draft is only for its makers and the owner of the maps.', true)
      : fetch(`${A.mapServer}/drafts/${draftRef[1]}/${draftRef[2]}${share ? `?share=${encodeURIComponent(share)}` : ''}`,
        share ? {} : { headers: { Authorization: `Bearer ${pass}` } })
        .then(async (r) => {
          const body = await r.json().catch(() => ({}));
          return r.ok ? body : fail(body.error || `The map server answered ${r.status}.`, r.status === 401);
        });
  if (draftRequest) {
    draftRequest.catch(() => {});
    // Open at the draft's map unless the address names a map already (/coffee/seven-beans?draft=coffee/8).
    if (!location.hash && /^\/(index\.html)?$/.test(location.pathname)) history.replaceState(null, '', `/${draftRef[1]}${location.search}`);
  }

  const STATUS = { draft: 'a draft', submitted: 'sent in, waiting for review', rejected: 'turned down', live: 'the version on the site', retired: 'an older version' };
  // The banner over a draft: what it is, and Send it in while it is a draft without errors.
  function draftBanner(d, err, said) {
    const box = document.getElementById('draft-banner') || document.body.appendChild(document.createElement('div'));
    box.id = 'draft-banner';
    box.textContent = '';
    const b = document.createElement('b');
    b.textContent = d ? 'Draft' : 'Draft not shown';
    box.append(b, ' ');
    const text = d && d.shared
      ? `“${d.content.title || d.map}”: a preview its makers shared with you. It isn't on the site yet.`
      : d ? `version ${d.version} of “${d.content.title || d.map}”, ${STATUS[d.status] || d.status}. Only its makers and the owner see it.`
        : err.message;
    box.append(text);
    const link = (label, href) => { const a = document.createElement('a'); a.textContent = label; a.href = href; box.append(' ', a); };
    if (d) {
      if (d.live_version) link('See the live map', `/${d.map}`);
      if (!d.shared && !d.author) link('My maps', 'my.html');
    } else if (err.signIn && !A.mapsLocal && A.voiceServer) link('Sign in', `${A.voiceServer.replace(/\/+$/, '')}/signin?back=${encodeURIComponent(location.href)}`);
    else if (err.signIn && A.mapsLocal) box.append(' Open admin.html with the test key first.');
    if (d && !d.shared && d.status === 'draft') {
      const row = document.createElement('div');
      row.className = 'send';
      if (d.errors && d.errors.length) {
        row.textContent = `${d.errors.length} problem${d.errors.length > 1 ? 's' : ''} to fix before it can be sent in: ask Claude to check it.`;
      } else {
        const go = document.createElement('button');
        go.textContent = 'Send it in';
        go.title = 'Send it to the owner of the maps, who puts it on the site or sends it back with a note';
        go.onclick = () => sendIn(d, go);
        row.append(go, ' to the owner for review.');
      }
      box.append(row);
    } else if (d && d.status === 'submitted' && d.author) {   // d.author: only the owner is told who wrote it
      link('Approve or turn it down', 'admin.html#maps');
    }
    if (d && !d.shared && d.can_edit) {
      const tools = document.createElement('div');
      tools.className = 'send';
      const edit = document.createElement('button');
      edit.textContent = 'Change the words';
      edit.title = 'Change the titles, captions and picture titles of this draft';
      edit.onclick = openEditor;
      const shareBtn = document.createElement('button');
      shareBtn.textContent = 'Share a preview';
      shareBtn.title = 'A link anyone can open for 7 days, to look at this draft';
      shareBtn.onclick = () => sharePreview(d, shareBtn);
      tools.append(edit, ' ', shareBtn);
      box.append(tools);
    }
    if (said) {
      const p = document.createElement('div');
      p.className = 'said';
      p.textContent = said;
      box.append(p);
    }
  }

  // The word editor is a file of its own, loaded only when asked for.
  function openEditor() {
    const go = () => window.DraftEdit.open(A.draft, { server: A.mapServer, pass });
    if (window.DraftEdit) return go();
    const tag = document.createElement('script');
    tag.src = 'js/draft-edit.js';
    tag.onload = go;
    document.head.append(tag);
  }

  async function sharePreview(d, button) {
    button.disabled = true;
    try {
      const r = await fetch(`${A.mapServer}/drafts/${d.map}/${d.version}/share`, { method: 'POST', headers: { Authorization: `Bearer ${pass}` } });
      const body = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(body.error || `The map server answered ${r.status}.`);
      const href = new URL(body.link, location.href).href;
      await navigator.clipboard.writeText(href).catch(() => {});
      draftBanner(d, null, `Copied a link anyone can open until ${new Date(body.until).toLocaleDateString(undefined, { day: 'numeric', month: 'long' })}: ${href}`);
    } catch (e) {
      draftBanner(d, null, `Couldn't make a link: ${e.message}`);
    }
  }

  async function sendIn(d, button) {
    button.disabled = true;
    button.textContent = 'Sending…';
    try {
      const r = await fetch(`${A.mapServer}/drafts/${d.map}/${d.version}/submit`, { method: 'POST', headers: { Authorization: `Bearer ${pass}` } });
      const body = await r.json().catch(() => ({}));
      if (r.ok) {
        d.status = 'submitted';
        draftBanner(d, null, 'Sent in. You\'ll see the owner\'s answer on My maps (and in Claude: "show my Walk the Map drafts").');
      } else {
        if (body.errors) d.errors = body.errors;
        draftBanner(d, null, body.error || `The map server answered ${r.status}.`);
      }
    } catch (e) {
      draftBanner(d, null, `Couldn't send it: ${e.message}`);
    }
  }

  // The player, the voice notes and admin.html wait for this before using Atlas.scenarios.
  let done = null;
  A.loadMaps = function () {
    done = done || request.then((d) => {
      A.scenarios.push(...d.scenarios);
      A.links.push(...d.links);
      Object.assign(A.places, d.places);
      A.mapsVersion = d.version;
    }).catch((err) => {
      A.mapsError = A.mapsLocal
        ? `Could not load the maps on this computer: ${err.message}. Run  npm run dev-site  and open ${LOCAL_SITE}, or add ?server=live to the address.`
        : `Could not load the maps: ${err.message}. Check the internet connection and reload.`;
      console.error('[map-player]', A.mapsError);
    }).then(() => draftRequest && draftRequest.then((d) => {
      const at = A.scenarios.findIndex((s) => s.id === d.map);
      if (at >= 0) A.scenarios[at] = d.content; else A.scenarios.push(d.content);
      Object.assign(A.places, d.places);
      A.draft = d;
      draftBanner(d);
      if (params.get('edit') && d.can_edit && !d.shared) openEditor();
    }, (err) => draftBanner(null, err)));
    return done;
  };
})();
