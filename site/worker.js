// The site's Worker (site/wrangler.jsonc). Cloudflare serves the site's files without it; it runs only
// for walkthemap.app/api/…, which it hands to the voice and map server (server/) with /api taken
// off the front: walkthemap.app/api/atlas → the server's /atlas. It also hands it walkthemap.app/pics/…,
// the pictures added by web address (server/src/pictures.js), which maps name as 'pics/<id>.jpg' like any
// file of the site. Later it will also build the share pages for maps that have no file in share/.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      url.pathname = url.pathname.slice(4) || '/';
      return env.API.fetch(new Request(url, request));
    }
    if (url.pathname.startsWith('/pics/')) return env.API.fetch(new Request(url, request));
    return env.ASSETS.fetch(request);
  },
};
