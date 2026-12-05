// The site's Worker (site/wrangler.jsonc). Cloudflare serves the site's files without it; it runs for
// walkthemap.app/api/… and /pics/… (run_worker_first) and for any address that is not a file.
//
//   /api/…               handed to the voice and map server (server/) with /api taken off the front:
//                        walkthemap.app/api/atlas → the server's /atlas
//   /pics/…              the pictures added by web address (server/src/pictures.js), which maps name
//                        as 'pics/<id>.jpg' like any file of the site
//   /coffee              the player (index.html) opened at a map, or at one of its steps with
//   /coffee/seven-beans  /coffee/seven-beans, with the card a chat shows for the link written into
//                        the page (card.js; README, "Sharing a map")
//   /share/coffee/       the old share pages: sent on to /coffee (the browser keeps any #step, which
//                        the player reads), and their pictures to cards/
import { cardFor } from './card.js';

const ID = '[a-z0-9]+(?:-[a-z0-9]+)*';
const MAP_ADDRESS = new RegExp(`^/(${ID})(?:/(${ID}))?/?$`);
const OLD_SHARE = new RegExp(`^/share/(${ID})(/card\\.jpg|/(?:index\\.html)?)?$`);
const CACHE_SECONDS = 300;   // how long a map's card is kept before the map is read again

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      url.pathname = url.pathname.slice(4) || '/';
      return env.API.fetch(new Request(url, request));
    }
    if (url.pathname.startsWith('/pics/')) return env.API.fetch(new Request(url, request));
    let m = url.pathname.match(OLD_SHARE);
    if (m) {
      const to = m[2] === '/card.jpg' ? `/cards/${m[1]}.jpg` : `/${m[1]}`;
      return new Response(null, { status: 301, headers: { Location: to + url.search } });
    }
    m = url.pathname.match(MAP_ADDRESS);
    if (m && (request.method === 'GET' || request.method === 'HEAD')) return mapPage(request, env, ctx, url, m[1], m[2]);
    return env.ASSETS.fetch(request);
  },
};

// index.html with the map's card in place of the site's own. A map that is not live (a draft of a new
// map, or a mistyped address) gets the page as it is: the player says what it can't find. If the map
// server can't be reached, the page goes without the map's card rather than not at all.
async function mapPage(request, env, ctx, url, id, ref) {
  const [page, map] = await Promise.all([
    env.ASSETS.fetch(new Request(new URL('/', url))),
    liveMap(env, ctx, url, id).catch((err) => { console.error(err); return undefined; }),
  ]);
  if (!page.ok) return page;
  const headers = new Headers(page.headers);
  headers.delete('ETag');
  headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
  const status = map === null && !url.searchParams.has('draft') ? 404 : 200;
  if (!map) return new Response(page.body, { status, headers });

  const site = /^(127\.0\.0\.1|localhost)$/.test(url.hostname) ? url.origin : `https://${url.host}`;
  const card = cardFor(map, ref, { site, hasCard: map.hasCard, card: map.card });
  const set = (content) => ({ element: (el) => el.setAttribute('content', content) });
  const rewritten = new HTMLRewriter()
    .on('title', { element: (el) => el.setInnerContent(card.title) })
    .on('meta[name="description"]', set(card.text))
    .on('meta[property="og:title"]', set(card.title))
    .on('meta[property="og:description"]', set(card.text))
    .on('meta[property="og:url"]', set(card.url))
    .on('meta[property="og:image"]', set(card.image))
    .on('meta[property="og:image:type"]', set(card.imageType))
    .on('meta[property="og:image:alt"]', set(card.title))
    .on('meta[property="og:image:width"]', card.imageSize ? set(String(card.imageSize.width)) : { element: (el) => el.remove() })
    .on('meta[property="og:image:height"]', card.imageSize ? set(String(card.imageSize.height)) : { element: (el) => el.remove() })
    .on('link[rel="canonical"]', { element: (el) => el.setAttribute('href', card.url) })
    .transform(page);
  return new Response(rewritten.body, { status, headers });
}

// What a card needs of a live map (title, description, contributor, cover, the steps' ids, titles and
// captions) and whether the site has a card picture for it; null if no live map has the id.
// Kept for a few minutes, so each visit does not read the map from D1 again.
async function liveMap(env, ctx, url, id) {
  const key = new Request(`${url.origin}/__card/${id}`);
  const cache = caches.default;
  const kept = await cache.match(key);
  if (kept) return kept.json();
  const res = await env.API.fetch(new Request(`${url.origin}/maps/${id}`));
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`The map server answered ${res.status} for ${id}.`);
  const { map, card } = await res.json();
  const picture = await env.ASSETS.fetch(new Request(`${url.origin}/cards/${id}.jpg`, { method: 'HEAD' }));
  const facts = {
    id: map.id, title: map.title, description: map.description, contributor: map.contributor, cover: map.cover,
    steps: (map.steps || []).map((s) => ({ id: s.id, title: s.title, caption: s.caption })),
    hasCard: picture.ok,
    card: card || null,   // made from the cover when it was approved (server/src/maps.js)
  };
  ctx.waitUntil(cache.put(key, new Response(JSON.stringify(facts), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': `public, max-age=${CACHE_SECONDS}` },
  })));
  return facts;
}
