// The site's Worker (site/wrangler.jsonc). Cloudflare serves the site's files without it; it runs only
// for walkthemap.app/api/…, which it hands to the voice and map server (server/) with /api taken
// off the front: walkthemap.app/api/atlas → the server's /atlas. Later it will also build the share
// pages for maps that have no file in share/.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      url.pathname = url.pathname.slice(4) || '/';
      return env.API.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  },
};
