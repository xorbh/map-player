// Asking to make maps (make.html, README "The MCP server"). Anyone can ask; the owner sees the asks
// under Map makers in admin.html, adds the email to the Cloudflare Access policy by hand, and marks the
// ask done. Turning one down deletes it, so emails aren't kept for nothing.
//
//   POST /access-requests                 { name, email, about } (and a field people never see)
//   GET  /admin/access-requests           the asks waiting, and the last ones added
//   POST /admin/access-requests/:id       { action: 'added' | 'dismiss' }

import { emailOwner } from './creators.js';

const MAX_WAITING = 300;       // asks waiting at once: past this the form says to try later
const MAX_PER_HOUR = 4;        // asks from one address an hour
const EMAIL = /^[^\s@<>"',;]{1,64}@[^\s@<>"',;]+\.[a-z]{2,}$/i;

export async function accessRequestRoutes(path, method, request, env, who) {
  if (path === '/access-requests' && method === 'POST') return ask(request, env);
  if (path === '/admin/access-requests' && method === 'GET') return list(env);
  const p = path.match(/^\/admin\/access-requests\/([a-z0-9]+)$/);
  if (p && method === 'POST') return decide(request, env, who, p[1]);
  return null;
}

async function ask(request, env) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') throw httpError(400, 'Send your name and email.');
  const text = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : '');
  // A field hidden from people: forms filled in by programs fill it. They are told it worked.
  if (text(body.website, 200)) return json({ ok: true });
  const name = text(body.name, 80);
  const email = text(body.email, 200).toLowerCase();
  const about = text(body.about, 600);
  if (!name) throw httpError(400, 'Say your name.');
  if (!EMAIL.test(email)) throw httpError(400, 'That doesn\'t look like an email address.');

  const from = await sha256(`${request.headers.get('CF-Connecting-IP') || ''}:${env.SESSION_SECRET || ''}`);
  const hourAgo = Date.now() - 3600_000;
  const [mine, recent, waiting] = (await env.DB.batch([
    env.DB.prepare("SELECT id FROM access_requests WHERE email = ? AND status = 'waiting'").bind(email),
    env.DB.prepare('SELECT COUNT(*) AS n FROM access_requests WHERE from_hash = ? AND created_at > ?').bind(from, hourAgo),
    env.DB.prepare("SELECT COUNT(*) AS n FROM access_requests WHERE status = 'waiting'"),
  ])).map((r) => r.results);
  if (recent[0].n >= MAX_PER_HOUR) throw httpError(429, 'That\'s a lot of asks: try again in an hour.');
  if (mine.length) {
    await env.DB.prepare('UPDATE access_requests SET name = ?, about = COALESCE(?, about) WHERE id = ?').bind(name, about || null, mine[0].id).run();
    return json({ ok: true, again: true });
  }
  if (waiting[0].n >= MAX_WAITING) throw httpError(503, 'Lots of people are waiting to be let in. Please try again in a few days.');
  await env.DB.prepare(
    "INSERT INTO access_requests (id, name, email, about, from_hash, created_at, status) VALUES (?, ?, ?, ?, ?, ?, 'waiting')")
    .bind(randomId(), name, email, about || null, from, Date.now()).run();
  const site = (env.SITE_URL || 'https://walkthemap.app/').replace(/\/?$/, '/');
  await emailOwner(env, `${name} asks to make maps`, `${name} (${email}) asks to make maps.\n${about ? `\nThey say: ${about}\n` : ''}\nLet them in: ${site}admin#people\n`);
  return json({ ok: true }, 201);
}

async function list(env) {
  const [waiting, added] = (await env.DB.batch([
    env.DB.prepare("SELECT id, name, email, about, created_at FROM access_requests WHERE status = 'waiting' ORDER BY created_at"),
    env.DB.prepare("SELECT id, name, email, decided_at, decided_by FROM access_requests WHERE status = 'added' ORDER BY decided_at DESC LIMIT 20"),
  ])).map((r) => r.results);
  return json({ waiting, added });
}

async function decide(request, env, who, id) {
  const body = await request.json().catch(() => ({}));
  const action = body && body.action;
  if (action === 'dismiss') {
    await env.DB.prepare('DELETE FROM access_requests WHERE id = ?').bind(id).run();
    return json({ id, deleted: true });
  }
  if (action !== 'added') throw httpError(400, "Send { action: 'added' | 'dismiss' }.");
  const r = await env.DB.prepare("UPDATE access_requests SET status = 'added', decided_at = ?, decided_by = ? WHERE id = ? AND status = 'waiting'")
    .bind(Date.now(), who.person || 'admin', id).run();
  if (!r.meta.changes) throw httpError(404, 'No such ask waiting.');
  return json({ id, status: 'added' });
}

function randomId() {
  return [...crypto.getRandomValues(new Uint8Array(10))].map((x) => x.toString(16).padStart(2, '0')).join('');
}

async function sha256(text) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}

function httpError(status, message) {
  return Object.assign(new Error(message), { status });
}
