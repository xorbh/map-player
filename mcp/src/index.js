// The Walk the Map MCP server (README, "The MCP server"): lets people on the Access list write maps
// from an AI assistant, see them on the map, and send them in for approval in admin.html.
//
// Cloudflare Access stands in front of mcp.walkthemap.app with Managed OAuth: it signs the person in
// (the MCP client does the OAuth dance with Access), and hands every request on with a signed note of
// who they are (Cf-Access-Jwt-Assertion). This Worker passes that note to the map server, which checks
// it (ACCESS_MCP_AUD) and treats the request as that person's: their drafts, under their email.
//
// MCP over Streamable HTTP, without sessions: each POST /mcp is one JSON-RPC message (or a batch)
// and gets its answer as JSON. Tools only, no resources or prompts.

import GUIDE_SECTIONS from './guide-sections.json';
import NAMES from '../../server/src/names-data.json';

const SERVER_INFO = { name: 'walkthemap', title: 'Walk the Map', version: '1.0.0' };
const PROTOCOLS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const SITE = 'https://walkthemap.app';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/' && request.method === 'GET') {
      return new Response(`Walk the Map MCP server. Add ${url.origin}/mcp to your AI assistant as a remote MCP server; it asks you to sign in.\n`,
        { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
    if (url.pathname !== '/mcp') return new Response('Not found', { status: 404 });
    if (request.method !== 'POST') return new Response('Use POST', { status: 405, headers: { Allow: 'POST' } });

    const jwt = request.headers.get('Cf-Access-Jwt-Assertion') || '';
    if (!jwt) return new Response('Sign in through Cloudflare Access first.', { status: 401 });
    const ctx = { env, jwt, email: emailOf(jwt) };

    let body;
    try { body = await request.json(); } catch { return rpcReply(rpcError(null, -32700, 'Parse error')); }
    const replies = (await Promise.all([].concat(body).map((m) => handle(m, ctx)))).filter(Boolean);
    if (!replies.length) return new Response(null, { status: 202 });
    return rpcReply(Array.isArray(body) ? replies : replies[0]);
  },
};

// Only for showing who is signed in: the map server checks the signature before it trusts it.
function emailOf(jwt) {
  try {
    const part = jwt.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(part + '='.repeat((4 - (part.length % 4)) % 4))).email || null;
  } catch { return null; }
}

const rpcReply = (data) => new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } });
const rpcError = (id, code, message) => ({ jsonrpc: '2.0', id, error: { code, message } });
const rpcResult = (id, result) => ({ jsonrpc: '2.0', id, result });

async function handle(msg, ctx) {
  if (!msg || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') return rpcError(msg && msg.id != null ? msg.id : null, -32600, 'Invalid request');
  const { id, method, params = {} } = msg;
  if (id === undefined || id === null) return null;   // a notification: nothing to answer
  switch (method) {
    case 'initialize':
      return rpcResult(id, {
        protocolVersion: PROTOCOLS.includes(params.protocolVersion) ? params.protocolVersion : PROTOCOLS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions: INSTRUCTIONS,
      });
    case 'ping':
      return rpcResult(id, {});
    case 'tools/list':
      return rpcResult(id, { tools: TOOLS.map(({ run, ...t }) => t) });
    case 'tools/call': {
      const tool = TOOLS.find((t) => t.name === params.name);
      if (!tool) return rpcError(id, -32602, `No tool "${params.name}"`);
      try {
        const out = await tool.run(params.arguments || {}, ctx);
        return rpcResult(id, { content: [{ type: 'text', text: typeof out === 'string' ? out : JSON.stringify(out, null, 2) }] });
      } catch (err) {
        return rpcResult(id, { isError: true, content: [{ type: 'text', text: err.message }] });
      }
    }
    default:
      return rpcError(id, -32601, `No method "${method}"`);
  }
}

// ---------------------------------------------------------------------------
// The map server, through the service binding, as the signed-in person

async function api(ctx, method, path, body) {
  const res = await ctx.env.API.fetch(`https://map-server${path}`, {
    method,
    headers: { Authorization: `Bearer a.${ctx.jwt}`, ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok && res.status !== 422) throw new Error(data.error || `The map server answered ${res.status}.`);
  return data;
}

let atlasCache = { at: 0, data: null };
async function atlas(ctx) {
  if (atlasCache.data && Date.now() - atlasCache.at < 60_000) return atlasCache.data;
  atlasCache = { at: Date.now(), data: await api(ctx, 'GET', '/atlas') };
  return atlasCache.data;
}

const previewUrl = (map, version) => `${SITE}/${map}?draft=${map}/${version}`;
const fold = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const plain = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const wordsOf = (s) => fold(s).split(/[^a-z0-9]+/).filter(Boolean);
const need = (v, what) => { if (v === undefined || v === null || v === '') throw new Error(`Give ${what}.`); return v; };
const mapId = (v) => { if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(String(v || ''))) throw new Error('Give the map\'s id, like "coffee".'); return v; };
const versionOf = (v) => { const n = Number(v); if (!Number.isInteger(n) || n < 1) throw new Error('Give the version number, like 3.'); return n; };

// ---------------------------------------------------------------------------
// What the assistant is told when it connects, and the guide

const INSTRUCTIONS = `Walk the Map (walkthemap.app) is a map player for children: each map is a story told in steps, and each step moves the map, colours countries, puts markers and arrows down, and shows a caption and pictures.
With these tools you write a map (or a change to one), check it, look at it on the map, and send it in; the site's owner approves it before anyone else sees it.
Start with get_guide (topic "workflow", then "format"). Read a similar live map with get_map before writing.`;

const WORKFLOW = `# Writing a map through the MCP server

A map is sent as JSON: save_draft({ map, places, note }).
- map is what a map file passes to Atlas.addScenario({ ... }) in the README's examples: { id, title, group, description, steps: [ … ] }.
- places is what Atlas.addPlaces({ ... }) would add: { "Muziris": [76.2, 10.15] } ([longitude, latitude]). Any map may also use the places live maps add, js/places.js, and country and state names.
- The README's examples are JavaScript; write them as JSON. Atlas.steps.journey / quiz / zoomIn are helpers that only work in files: write out the steps they would make (get_map("building-blocks") shows the result).

Steps:
1. get_guide("format"), and "building-blocks", "animations", "pictures" as needed. list_maps, then get_map a map like the one you want to make.
2. Write the map. Every map and every step needs an id: a few lower-case words joined by dashes ("seven-beans"), unique in the map.
   To change a live map, start from get_map(id), keep its id and every step id (other maps and links use them), and change what you need.
3. check_map({ map, places }) tells you what is wrong without saving. Fix every error.
4. save_draft({ map, places, note }) saves it and gives a version number and a preview link. Change it with save_draft({ map, places, version }).
5. Open the preview link in a browser that is signed in to walkthemap.app (it offers Sign in), and look at every step: the caption covers the lower left of the map when a step has no pictures, so keep what matters away from there.
   Then choose the card picture with the person: suggest two or three of the map's own pictures that would look good at the top of its card in the list of maps and when someone shares a link in WhatsApp or another chat (a clear, striking picture that reads small and wide, such as a portrait, a building or an animal; not a picture of a map, and not one with small text). Say which and why in a line each, let the person pick, and give its image as the map's cover: "cover": "pics/…" (the picture's image exactly as it is in the map's media). When the owner approves the map, the card for chats is made from it. A map that has one already keeps it unless the person wants another.
6. submit_draft(map, version) sends it in. The owner approves it or turns it down with a note (my_drafts shows it, and the person's My maps page on the site, walkthemap.app/my.html).
   share_preview(map, version) gives a link anyone can open for 7 days, for showing a draft to family or friends before it is sent in.

Who a map belongs to: its maker (whoever saved its first draft) and the co-authors they add on My maps. Only they can save versions of it; anyone else gets an error and should write their own map under a new id. The owner's own maps can't be changed through these tools.
The map's credit ("Map by …", with the maker's name and picture from My maps, and the licence CC BY 4.0) is added when the owner approves it, and follows their My maps profile from then on: leave contributor out unless the person asks for a different credit, and keep it as it is (with fromProfile) when changing a map. Maps made here are shared under CC BY 4.0.

House rules:
- Write for children (about 8 to 12): short sentences, concrete things to look at on the map. notes are for the grown-up.
- Text may use <b>, <i>, <em>, <strong> and <br>; anything else is taken out.
- Pictures: if the person drew or photographed something for the map, they add it on My maps (walkthemap.app/my.html, "My pictures"); my_pictures gives its card to put in the media list as it is. Otherwise first look for ones other maps have (find_media), and use them as 'map-id/key' in a step's media list. If none fits, find one on Wikimedia Commons and add_picture with its address: the credit, licence and link are filled in, and you put the card it gives in the map's media list. A picture from another site needs a credit naming a free licence (CC BY…, CC0, public domain) and a link. Never add photos of children or of private people, or pictures that aren't free to share. The owner sees each new picture before it goes live.
- Prefer library icons (icon: 'rock.fire'; icons.html on the site lists them) to emoji.
- Names (places, countries, states, rivers, deserts, historical regions) must be ones the player knows: find_place and list_names help; check_map catches the rest.
- Dated steps go from oldest to newest. year and rivers carry over to later steps: write year: null or rivers: false to drop them.
- Quizzes ask, then reveal the answer calmly. No scores, points, ticks, teams or rewards.`;

const GUIDE = { workflow: WORKFLOW, ...GUIDE_SECTIONS };

// ---------------------------------------------------------------------------
// Tools

const MAP_INPUT = {
  map: { type: 'object', description: 'The map: { id, title, group, description, steps: [ { id, title, caption, view, … } ] }, as Atlas.addScenario takes it.' },
  places: { type: 'object', description: 'Places the map adds: { "Name": [longitude, latitude] }.' },
};

const TOOLS = [
  {
    name: 'get_guide',
    title: 'How to write a map',
    description: `How maps are written. Topics: ${Object.keys(GUIDE).join(', ')}. Start with "workflow".`,
    inputSchema: { type: 'object', properties: { topic: { type: 'string', enum: Object.keys(GUIDE) } }, required: ['topic'] },
    annotations: { readOnlyHint: true },
    run: ({ topic }) => GUIDE[topic] || `No topic "${topic}". Topics: ${Object.keys(GUIDE).join(', ')}.`,
  },
  {
    name: 'list_maps',
    title: 'List the maps',
    description: 'Every map on the site: id, title, group, description and number of steps.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    run: async (_, ctx) => (await atlas(ctx)).scenarios.map((s) => ({
      id: s.id, title: s.title, group: s.group, description: plain(s.description), steps: s.steps.length,
    })),
  },
  {
    name: 'get_map',
    title: 'Read a map',
    description: 'A live map as JSON (the map and the places it adds), to learn from or to start a change from.',
    inputSchema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] },
    annotations: { readOnlyHint: true },
    run: async ({ id }, ctx) => {
      const d = await api(ctx, 'GET', `/maps/${mapId(id)}`);
      return { map: d.map, places: d.places, version: d.version };
    },
  },
  {
    name: 'find_media',
    title: 'Find pictures',
    description: 'Pictures other maps already have, to use as "map-id/key" in a step\'s media list. Every word must start a word in the picture\'s key, title, caption, credit or file.',
    inputSchema: { type: 'object', properties: { words: { type: 'string', description: 'e.g. "taj" or "stone chariot"' } }, required: ['words'] },
    annotations: { readOnlyHint: true },
    run: async ({ words }, ctx) => {
      const want = wordsOf(need(words, 'some words'));
      const hits = [];
      for (const sc of (await atlas(ctx)).scenarios) {
        for (const [key, m] of Object.entries(sc.media || {})) {
          const have = wordsOf([key, m.title, plain(m.caption), m.credit, m.image, m.video].join(' '));
          if (want.every((w) => have.some((h) => h.startsWith(w)))) {
            hits.push({ use: `${sc.id}/${key}`, title: plain(m.title), file: m.video || m.image, credit: plain(m.credit), caption: plain(m.caption).slice(0, 160) });
          }
        }
      }
      return hits.length ? hits.slice(0, 40) : `No pictures match "${words}". Try fewer or shorter words.`;
    },
  },
  {
    name: 'add_picture',
    title: 'Add a picture from the web',
    description: 'Adds a picture by its web address and gives a card for the map\'s media list: { image: "pics/….jpg", title, credit, link }. Best with a Wikimedia Commons address (a File: page, an upload.wikimedia.org file, or a Wikipedia page\'s #/media/File: link): the credit and licence come from Commons. Any other address needs credit (naming a free licence) and link. Try find_media first. The picture shows on the site once the owner approves a map that uses it; until then only in your drafts\' preview.',
    inputSchema: {
      type: 'object',
      properties: {
        url: { type: 'string', description: 'The picture\'s address, or its Wikimedia Commons page.' },
        title: { type: 'string', description: 'A short title for the card (Commons gives one if left out).' },
        credit: { type: 'string', description: 'Not from Commons: who made it and its licence, e.g. "Photo: Name, 2020 · CC BY-SA 4.0".' },
        link: { type: 'string', description: 'Not from Commons: the page the picture is from.' },
      },
      required: ['url'],
    },
    run: async ({ url, title, credit, link }, ctx) => {
      const r = await api(ctx, 'POST', '/pictures', { url: need(url, 'the picture\'s address'), title, credit, link });
      if (r.error) throw new Error(r.error);
      return r;
    },
  },
  {
    name: 'find_place',
    title: 'Find a place',
    description: 'Places the player already knows by name (js/places.js, the places live maps add, countries and states), with [longitude, latitude]. A place it knows can be written by name in at/from/to; any other needs [lon, lat] or an entry in places.',
    inputSchema: { type: 'object', properties: { name: { type: 'string' } }, required: ['name'] },
    annotations: { readOnlyHint: true },
    run: async ({ name }, ctx) => {
      const q = fold(need(name, 'a name')).trim();
      const places = { ...NAMES.places, ...(await atlas(ctx)).places };
      const hits = Object.entries(places).filter(([n]) => fold(n).includes(q))
        .sort(([a], [b]) => Number(!fold(a).startsWith(q)) - Number(!fold(b).startsWith(q)) || a.length - b.length)
        .slice(0, 25).map(([n, at]) => ({ name: n, at }));
      const areas = [...NAMES.countries.map((n) => ({ name: n, is: 'country' })), ...NAMES.states.map((n) => ({ name: n, is: 'state' }))]
        .filter((a) => fold(a.name).includes(q)).slice(0, 10);
      if (!hits.length && !areas.length) return `The player knows no place like "${name}". Give its [longitude, latitude] in the map's places.`;
      return { places: hits, countries_and_states: areas };
    },
  },
  {
    name: 'list_names',
    title: 'List names the player knows',
    description: 'The names a map may use for countries, states, continents, rivers, deserts, named routes, or the regions in a year\'s historical borders (give year for those; no year lists the years).',
    inputSchema: { type: 'object', properties: { kind: { type: 'string', enum: ['countries', 'states', 'continents', 'rivers', 'deserts', 'routes', 'history'] }, year: { type: 'string', description: 'for history: a year such as "1700", or "bc500"' } }, required: ['kind'] },
    annotations: { readOnlyHint: true },
    run: ({ kind, year }) => {
      if (kind === 'routes') return Object.keys(NAMES.routes || {});
      if (kind !== 'history') return NAMES[kind] || `No list "${kind}".`;
      if (!year) return { years: Object.keys(NAMES.history) };
      return NAMES.history[String(year)] || `No borders for ${year}. Years: ${Object.keys(NAMES.history).join(', ')}.`;
    },
  },
  {
    name: 'check_map',
    title: 'Check a map',
    description: 'What is wrong with a map, without saving it: ids, names, pictures, credits, links, years. Errors must be fixed before it can be sent in.',
    inputSchema: { type: 'object', properties: MAP_INPUT, required: ['map'] },
    annotations: { readOnlyHint: true },
    run: async ({ map, places }, ctx) => {
      const r = await api(ctx, 'POST', '/drafts/check', { map, places: places || {} });
      return { errors: r.errors, warnings: r.warnings, ok: !r.errors.length };
    },
  },
  {
    name: 'save_draft',
    title: 'Save a draft',
    description: 'Saves a map as a draft only you (and the owner) can see, checks it, and gives a preview link. Without version it starts a new draft; with version it changes that draft.',
    inputSchema: { type: 'object', properties: { ...MAP_INPUT, note: { type: 'string', description: 'What it is, or what changed, for the owner.' }, version: { type: 'integer', description: 'The draft to change.' } }, required: ['map'] },
    run: async ({ map, places, note, version }, ctx) => {
      if (!map || typeof map !== 'object') throw new Error('Give the map: { id, title, steps: [ … ] }.');
      const r = version
        ? await api(ctx, 'PUT', `/drafts/${mapId(map.id)}/${versionOf(version)}`, { map, places: places || {}, note })
        : await api(ctx, 'POST', '/drafts', { map, places: places || {}, note });
      if (!r.saved) return { saved: false, errors: r.errors, warnings: r.warnings };
      const next = r.errors.length
        ? `Fix the errors, then save_draft again with version ${r.version}.`
        : `Look at every step at the preview link (signed in to walkthemap.app), then submit_draft("${r.map}", ${r.version}).`;
      return { ...r, next, preview: previewUrl(r.map, r.version) };
    },
  },
  {
    name: 'my_drafts',
    title: 'My drafts',
    description: 'The maps you wrote here, newest first: drafts, sent in, turned down (with the owner\'s note) and approved.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    run: async (_, ctx) => {
      const { drafts } = await api(ctx, 'GET', '/drafts');
      return { signed_in_as: ctx.email, drafts: drafts.map((d) => ({ ...d, preview: previewUrl(d.map, d.version) })) };
    },
  },
  {
    name: 'get_draft',
    title: 'Read a draft',
    description: 'One of your drafts as JSON, to change it.',
    inputSchema: { type: 'object', properties: { map: { type: 'string' }, version: { type: 'integer' } }, required: ['map', 'version'] },
    annotations: { readOnlyHint: true },
    run: async ({ map, version }, ctx) => {
      const d = await api(ctx, 'GET', `/drafts/${mapId(map)}/${versionOf(version)}`);
      return { ...d, preview: previewUrl(d.map, d.version) };
    },
  },
  {
    name: 'preview_link',
    title: 'Preview link',
    description: 'The address that shows a draft on the map, in place of the live map. It opens only in a browser signed in to walkthemap.app as its writer or the owner.',
    inputSchema: { type: 'object', properties: { map: { type: 'string' }, version: { type: 'integer' } }, required: ['map', 'version'] },
    annotations: { readOnlyHint: true },
    run: ({ map, version }) => previewUrl(mapId(map), versionOf(version)),
  },
  {
    name: 'my_pictures',
    title: 'My pictures',
    description: 'The pictures you added: drawings and photos you uploaded on My maps (walkthemap.app/my.html), and ones added by web address. Each has a card to put in a map\'s media list as it is: { image: "pics/….jpg", title, credit }.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    run: async (_, ctx) => {
      const { pictures } = await api(ctx, 'GET', '/me/pictures');
      if (!pictures.length) return 'You haven\'t added any pictures yet. Drawings and photos of your own go in on walkthemap.app/my.html ("My pictures").';
      return pictures.map((p) => ({ card: p.card, uploaded: p.uploaded, on_the_site: p.status === 'live', size: `${p.width}×${p.height}` }));
    },
  },
  {
    name: 'my_maps',
    title: 'My maps on the site',
    description: 'Your maps on the site (as maker or co-author), with their co-authors and how often each is opened, and the latest news (approved, sent back, made a co-author).',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    run: async (_, ctx) => {
      const [maps, news] = await Promise.all([api(ctx, 'GET', '/me/maps'), api(ctx, 'GET', '/me/news')]);
      return {
        signed_in_as: ctx.email,
        maps: maps.maps.map((m) => ({ id: m.map, title: m.title, role: m.role, stats: m.stats, authors: m.authors.map((a) => `${a.name} (${a.role})`), link: `${SITE}/${m.map}` })),
        news: news.news.slice(0, 10).map((n) => ({ text: n.text, at: new Date(n.at).toISOString().slice(0, 10) })),
        page: `${SITE}/my.html`,
      };
    },
  },
  {
    name: 'share_preview',
    title: 'Share a preview',
    description: 'A link to a draft that anyone can open for 7 days, without signing in: for showing it to family or friends. The draft\'s notes to the owner aren\'t shown.',
    inputSchema: { type: 'object', properties: { map: { type: 'string' }, version: { type: 'integer' } }, required: ['map', 'version'] },
    run: async ({ map, version }, ctx) => {
      const r = await api(ctx, 'POST', `/drafts/${mapId(map)}/${versionOf(version)}/share`);
      return { link: new URL(r.link, `${SITE}/`).href, until: new Date(r.until).toISOString().slice(0, 10) };
    },
  },
  {
    name: 'submit_draft',
    title: 'Send in a draft',
    description: 'Sends a draft to the owner for approval. It must have no errors. The owner approves it (it goes live) or turns it down with a note.',
    inputSchema: { type: 'object', properties: { map: { type: 'string' }, version: { type: 'integer' } }, required: ['map', 'version'] },
    run: async ({ map, version }, ctx) => api(ctx, 'POST', `/drafts/${mapId(map)}/${versionOf(version)}/submit`),
  },
  {
    name: 'delete_draft',
    title: 'Throw away a draft',
    description: 'Deletes one of your drafts that is not live. It can\'t be undone.',
    inputSchema: { type: 'object', properties: { map: { type: 'string' }, version: { type: 'integer' } }, required: ['map', 'version'] },
    annotations: { destructiveHint: true },
    run: async ({ map, version }, ctx) => api(ctx, 'DELETE', `/drafts/${mapId(map)}/${versionOf(version)}`),
  },
];
