// make.html: asking to join, Sign in, and the Copy buttons. The map server is the site's own /api
// (on walkthemap.app, and on npm run dev-site). A sign-in pass is kept where the map player keeps it
// (js/voices.js), so signing in here also opens drafts and recording on the maps.
(() => {
  'use strict';

  const SERVER = '/api';
  const KEY_TOKEN = 'map-voices:token';
  const el = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  // Coming back from signing in: keep the pass, and take it out of the address.
  const params = new URLSearchParams(location.search);
  if (params.get('signin')) {
    localStorage.setItem(KEY_TOKEN, params.get('signin'));
    params.delete('signin');
  }
  if (params.has('denied')) {   // Cloudflare Access sends people who aren't on the list here
    el('denied').hidden = false;
    params.delete('denied');
    location.hash = 'ask';
  }
  const q = params.toString();
  history.replaceState(null, '', location.pathname + (q ? `?${q}` : '') + location.hash);

  async function api(path, opts = {}) {
    const res = await fetch(SERVER + path, { cache: 'no-store', ...opts });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.error || `The server answered ${res.status}.`), { status: res.status });
    return data;
  }

  const signIn = () => { location.href = `${SERVER}/signin?back=${encodeURIComponent(location.href.split('#')[0])}`; };

  // Top right: Sign in, or who is signed in.
  async function account() {
    const box = el('account');
    const pass = localStorage.getItem(KEY_TOKEN) || '';
    if (pass.startsWith('s.')) {
      try {
        const me = await api('/me', { headers: { Authorization: `Bearer ${pass}` } });
        // Signing in works only for people on the map makers list, so they needn't ask to join.
        if (me.write) {
          el('ask-step').hidden = true;
          el('you-are-in').hidden = false;
        }
        box.innerHTML = `Signed in as <b>${esc(me.name)}</b> · <a href="my.html">My maps</a>${me.unread ? ` <span class="dot">${me.unread}</span>` : ''} · <button class="link">Sign out</button>`;
        box.querySelector('button').onclick = () => { localStorage.removeItem(KEY_TOKEN); account(); };
        el('signin-hint').textContent = 'you are';
        return;
      } catch (err) {
        if (err.status === 401) localStorage.removeItem(KEY_TOKEN);   // run out: sign in again
      }
    }
    box.innerHTML = '';
    if (pass && !pass.startsWith('s.')) return;   // an invite link: not a sign-in
    try {
      if (!(await api('/')).signin) return;
    } catch { return; }
    box.innerHTML = '<button class="link">Sign in</button>';
    box.querySelector('button').onclick = signIn;
    el('already').hidden = false;
    el('already-sign-in').onclick = signIn;
  }

  // Asking to join.
  el('ask-form').onsubmit = async (ev) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const said = el('ask-said');
    const button = form.querySelector('button[type=submit]');
    const data = Object.fromEntries(new FormData(form));
    button.disabled = true;
    said.className = '';
    said.textContent = 'Sending…';
    try {
      const r = await api('/access-requests', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      said.className = 'good';
      said.textContent = r.again
        ? 'We have your ask already, and updated it. We\'ll write to you when you\'re in.'
        : `Thank you! We'll write to ${data.email} when you're in.`;
      form.reset();
    } catch (err) {
      said.className = 'bad';
      said.textContent = err.message;
    } finally {
      button.disabled = false;
    }
  };

  // Copy buttons.
  for (const b of document.querySelectorAll('[data-copy], [data-copy-from]')) {
    b.onclick = async () => {
      const text = b.dataset.copy || el(b.dataset.copyFrom).textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        const was = b.textContent;
        b.textContent = 'Copied';
        setTimeout(() => { b.textContent = was; }, 1500);
      } catch { /* the browser said no: the text is on the page to select */ }
    };
  }

  account();
})();
