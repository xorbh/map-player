// Changing the words of a draft on its preview (?draft=map/version&edit=1, or "Change the words" on the
// draft banner): the map's title and description, each step's title, caption and notes, and each
// picture's title and caption. Only what changed is sent (POST /drafts/:map/:version/text); the map
// server checks the draft again, and the page reloads to show it. Loaded by js/maps-source.js.
(() => {
  'use strict';

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  let box = null;

  function open(d, { server, pass }) {
    if (box) { box.hidden = false; return; }
    const map = d.content;
    box = document.createElement('aside');
    box.id = 'draft-edit';
    box.className = 'panel';
    const field = (key, label, value, rows) => {
      const v = value == null ? '' : String(value);
      return `<label>${label}${rows
        ? `<textarea data-key="${esc(key)}" rows="${rows}">${esc(v)}</textarea>`
        : `<input data-key="${esc(key)}" value="${esc(v)}">`}</label>`;
    };
    const steps = (map.steps || []).map((s, i) => {
      const ref = s.id != null ? s.id : i;
      return `<section data-step="${i}"><h3><button type="button" class="go" data-go="${i}" title="Show this step on the map">${i + 1}</button> ${esc(s.title || 'Step ' + (i + 1))}</h3>
        ${field(JSON.stringify({ step: ref, field: 'title' }), 'Title', s.title)}
        ${field(JSON.stringify({ step: ref, field: 'caption' }), 'Caption', s.caption, 4)}
        ${s.notes != null ? field(JSON.stringify({ step: ref, field: 'notes' }), 'Notes for grown-ups', s.notes, 3) : ''}</section>`;
    }).join('');
    const pics = Object.entries(map.media || {}).filter(([, c]) => c && typeof c === 'object').map(([k, c]) => `<section class="pic">
        ${c.image ? `<img src="${esc(c.image)}" alt="">` : ''}<div>
        ${field(JSON.stringify({ media: k, field: 'title' }), 'Picture title', c.title)}
        ${field(JSON.stringify({ media: k, field: 'caption' }), 'Caption', c.caption, 2)}</div></section>`).join('');
    box.innerHTML = `<header><b>Change the words</b><button type="button" class="close" title="Close">×</button></header>
      <div class="scroll">
        <p class="hint">Change any words, then Save. For anything else (places, pictures, steps), ask Claude.</p>
        <section>${field(JSON.stringify({ field: 'title' }), 'Map title', map.title)}
          ${field(JSON.stringify({ field: 'description' }), 'What the map is about', map.description, 2)}</section>
        <h2>Steps</h2>${steps}
        ${pics ? `<h2>Pictures</h2>${pics}` : ''}
      </div>
      <footer><span class="said" role="status"></span><button type="button" class="save">Save</button></footer>`;
    document.body.append(box);
    document.body.classList.add('draft-editing');

    const said = box.querySelector('.said');
    const inputs = [...box.querySelectorAll('[data-key]')];
    for (const i of inputs) {
      i.dataset.was = i.value;
      i.oninput = () => { said.textContent = changed().length ? `${changed().length} change${changed().length > 1 ? 's' : ''} not saved` : ''; };
    }
    const changed = () => inputs.filter((i) => i.value !== i.dataset.was);
    box.querySelector('.close').onclick = () => {
      if (changed().length && !confirm('Close without saving your changes?')) return;
      box.hidden = true;
    };
    for (const b of box.querySelectorAll('[data-go]')) b.onclick = () => window.MapPlayer && window.MapPlayer.go(Number(b.dataset.go));
    for (const sec of box.querySelectorAll('section[data-step]')) {
      sec.addEventListener('focusin', () => {
        const i = Number(sec.dataset.step);
        if (window.MapPlayer && window.MapPlayer.step !== i) window.MapPlayer.go(i);
      });
    }
    // Start at the step on screen.
    const here = window.MapPlayer ? window.MapPlayer.step : 0;
    const sec = box.querySelector(`section[data-step="${here}"]`);
    if (sec && here > 0) sec.scrollIntoView({ block: 'start' });

    box.querySelector('.save').onclick = async () => {
      const edits = changed().map((i) => ({ ...JSON.parse(i.dataset.key), value: i.value }));
      if (!edits.length) { said.textContent = 'Nothing changed.'; return; }
      const button = box.querySelector('.save');
      button.disabled = true;
      said.textContent = 'Saving…';
      try {
        const r = await fetch(`${server}/drafts/${d.map}/${d.version}/text`, {
          method: 'POST', headers: { Authorization: `Bearer ${pass}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ edits }),
        });
        const body = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(body.error || `The map server answered ${r.status}.`);
        said.textContent = body.errors && body.errors.length ? `Saved, with ${body.errors.length} problem${body.errors.length > 1 ? 's' : ''}: ${body.errors[0]}` : 'Saved.';
        // Show it as saved: the same step, without ?edit so the editor stays shut.
        const url = new URL(location.href);
        url.searchParams.delete('edit');
        setTimeout(() => { location.href = url.href; if (url.href.split('#')[0] === location.href.split('#')[0]) location.reload(); }, body.errors && body.errors.length ? 2500 : 600);
      } catch (e) {
        said.textContent = e.message;
        button.disabled = false;
      }
    };
  }

  window.DraftEdit = { open };
})();
