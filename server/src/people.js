// Who can make maps (Map makers in admin.html). The list itself is the Cloudflare Access policy
// ACCESS_POLICY_NAME ("Walk the Map writers"): whoever's email is in it can sign in on the site and
// use the MCP server. This file reads that policy and changes it through the Cloudflare API, with the
// secret CF_ACCESS_API_TOKEN (an account token with "Access: Apps and Policies – Edit"), so the
// owner never needs the Cloudflare dashboard for it. The server also notes when each person last
// signed in (table people), which the list shows beside the policy's emails.
//
//   GET  /admin/people            { people, policy, asks }
//   POST /admin/people            { email, ask? }   let someone in (and mark their ask done), and email them a welcome
//   POST /admin/people/remove     { email }         take someone off the policy

import { sendEmail, welcomeEmail } from './creators.js';

const API = 'https://api.cloudflare.com/client/v4';   // CF_API_BASE in server/.dev.vars replaces it, for testing on this computer
const EMAIL = /^[^\s@<>"',;]{1,64}@[^\s@<>"',;]+\.[a-z]{2,}$/i;
const SEEN_EVERY = 3600_000;   // note a sign-in at most once an hour per person

// Called for each signed-in person (site pass or MCP): keeps first and last sign-in.
export async function noteSeen(env, email, via) {
  if (!email || !env.DB) return;
  const now = Date.now();
  await env.DB.prepare(
    `INSERT INTO people (email, first_seen, last_seen, last_via) VALUES (?, ?, ?, ?)
     ON CONFLICT(email) DO UPDATE SET last_seen = excluded.last_seen, last_via = excluded.last_via
     WHERE people.last_seen < excluded.last_seen - ?`).bind(email, now, now, via, SEEN_EVERY).run().catch(() => {});
}

export async function peopleRoutes(path, method, request, env, who) {
  if (path === '/admin/people' && method === 'GET') return list(env);
  if (path === '/admin/people' && method === 'POST') return letIn(request, env, who);
  if (path === '/admin/people/remove' && method === 'POST') return remove(request, env);
  return null;
}

async function list(env) {
  let policy;
  try {
    const found = await findPolicies(env);
    policy = { ok: true, name: env.ACCESS_POLICY_NAME, emails: emailsOf(found[0].policy), others: otherRules(found[0].policy), apps: found.map((f) => f.app).filter(Boolean) };
  } catch (err) {
    policy = { ok: false, name: env.ACCESS_POLICY_NAME || '', error: err.message };
  }
  const [seen, made] = (await env.DB.batch([
    env.DB.prepare('SELECT email, first_seen, last_seen, last_via FROM people'),
    env.DB.prepare("SELECT author, SUM(status = 'live') AS live, SUM(status IN ('draft', 'submitted', 'rejected')) AS drafts FROM map_versions WHERE author LIKE '%@%' GROUP BY author"),
  ])).map((r) => r.results);
  const admins = adminEmails(env);
  const byEmail = new Map();
  const add = (email) => {
    const e = email.toLowerCase();
    if (!byEmail.has(e)) byEmail.set(e, { email: e, onList: false, owner: admins.includes(e), lastSeen: null, via: null, live: 0, drafts: 0 });
    return byEmail.get(e);
  };
  for (const e of policy.emails || []) add(e).onList = true;
  for (const s of seen) Object.assign(add(s.email), { lastSeen: s.last_seen, firstSeen: s.first_seen, via: s.last_via });
  for (const m of made) Object.assign(add(m.author), { live: m.live || 0, drafts: m.drafts || 0 });
  const people = [...byEmail.values()].sort((a, b) => (b.owner - a.owner) || (b.onList - a.onList) || ((b.lastSeen || 0) - (a.lastSeen || 0)) || a.email.localeCompare(b.email));
  delete policy.emails;
  return json({ people, policy });
}

async function letIn(request, env, who) {
  const body = await request.json().catch(() => ({}));
  const email = String(body.email || '').trim().toLowerCase();
  if (!EMAIL.test(email)) throw httpError(400, 'That doesn\'t look like an email address.');
  const found = await findPolicies(env);
  let changed = false;
  for (const f of found) {
    if (emailsOf(f.policy).includes(email)) continue;
    await savePolicy(env, f, [...f.policy.include, { email: { email } }]);
    changed = true;
  }
  let name = null;
  if (body.ask) {
    const ask = await env.DB.prepare('SELECT name FROM access_requests WHERE id = ?').bind(String(body.ask)).first();
    name = ask && ask.name;
    await env.DB.prepare("UPDATE access_requests SET status = 'added', decided_at = ?, decided_by = ? WHERE id = ? AND status = 'waiting'")
      .bind(Date.now(), who.person || 'admin', String(body.ask)).run();
  }
  // A welcome email with the way in, for someone new on the list.
  const mail = changed ? await sendEmail(env, { to: email, ...welcomeEmail(env, name) }) : null;
  return json({ email, onList: true, changed, emailed: !!(mail && mail.sent), email_error: mail && !mail.sent ? mail.error : null });
}

async function remove(request, env) {
  const body = await request.json().catch(() => ({}));
  const email = String(body.email || '').trim().toLowerCase();
  if (adminEmails(env).includes(email)) throw httpError(400, 'That\'s an owner\'s email: taking it off would lock the owner out.');
  const found = await findPolicies(env);
  let changed = false;
  for (const f of found) {
    const include = f.policy.include.filter((r) => !(r.email && String(r.email.email).toLowerCase() === email));
    if (include.length === f.policy.include.length) continue;
    if (!include.length) throw httpError(400, 'That would leave the list empty, which Cloudflare doesn\'t allow.');
    await savePolicy(env, f, include);
    changed = true;
  }
  if (!changed) throw httpError(404, 'That email isn\'t on the list.');
  return json({ email, onList: false });
}

// ---------------------------------------------------------------------------
// The Cloudflare API

async function cf(env, path, opts = {}) {
  if (!env.CF_ACCESS_API_TOKEN || !env.CF_ACCOUNT_ID || !env.ACCESS_POLICY_NAME) {
    throw httpError(501, 'Changing the list from here is not set up: the server needs CF_ACCESS_API_TOKEN, CF_ACCOUNT_ID and ACCESS_POLICY_NAME.');
  }
  const res = await fetch(`${env.CF_API_BASE || API}/accounts/${env.CF_ACCOUNT_ID}${path}`, {
    ...opts, headers: { Authorization: `Bearer ${env.CF_ACCESS_API_TOKEN}`, 'Content-Type': 'application/json' },
  });
  const body = await res.json().catch(() => null);
  if (!res.ok || !body || !body.success) {
    const why = body && body.errors && body.errors.map((e) => e.message).join('; ');
    throw httpError(502, `Cloudflare said ${res.status}${why ? `: ${why}` : ''}`);
  }
  return body.result;
}

// The policy by name: a reusable policy if there is one, otherwise the copy in each Access app
// that has a policy of that name (both copies are changed together, so they stay the same).
async function findPolicies(env) {
  const name = env.ACCESS_POLICY_NAME;
  const reusable = (await cf(env, '/access/policies')) || [];
  const shared = reusable.find((p) => p.name === name);
  if (shared) return [{ path: `/access/policies/${shared.id}`, policy: shared, reusable: true }];
  const found = [];
  for (const app of (await cf(env, '/access/apps')) || []) {
    const own = ((await cf(env, `/access/apps/${app.id}/policies`)) || []).filter((p) => p.name === name && !p.reusable);
    for (const p of own) found.push({ path: `/access/apps/${app.id}/policies/${p.id}`, policy: p, app: app.name });
  }
  if (!found.length) throw httpError(404, `No Access policy is called "${name}".`);
  return found;
}

const KEEP = ['name', 'decision', 'exclude', 'require', 'approval_groups', 'approval_required', 'isolation_required',
  'purpose_justification_prompt', 'purpose_justification_required', 'session_duration', 'mfa_config', 'connection_rules', 'precedence'];

async function savePolicy(env, f, include) {
  const body = { include };
  for (const k of KEEP) if (f.policy[k] !== undefined && f.policy[k] !== null) body[k] = f.policy[k];
  if (f.reusable) delete body.precedence;
  await cf(env, f.path, { method: 'PUT', body: JSON.stringify(body) });
}

const emailsOf = (policy) => (policy.include || []).filter((r) => r.email && r.email.email).map((r) => String(r.email.email).toLowerCase());

// Rules in the policy other than single emails (a whole domain, a group, everyone), to mention.
function otherRules(policy) {
  return (policy.include || []).filter((r) => !(r.email && r.email.email)).map((r) => {
    if (r.email_domain) return `anyone @${r.email_domain.domain}`;
    if (r.everyone) return 'everyone';
    if (r.group) return 'an Access group';
    return Object.keys(r)[0] || 'another rule';
  });
}

const adminEmails = (env) => (env.ADMIN_EMAILS || '').toLowerCase().split(',').map((s) => s.trim()).filter(Boolean);

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}

function httpError(status, message) {
  return Object.assign(new Error(message), { status });
}
