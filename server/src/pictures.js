// Pictures added by web address (README, "Pictures from the web"). Someone signed in gives the address
// of a picture; the server fetches it, keeps a copy in R2 (pics/<id>.<ext>) and a row in `pictures`,
// and answers with a card to put in a map's media list: { image: 'pics/<id>.jpg', credit, link }.
//
//   POST /pictures              { url, credit, link, title } → the card
//   GET  /pics/<id>.<ext>       the picture, for everyone once a map that uses it is approved
//   GET  /pics/s/<pass>/<id>.<ext>  a picture not yet approved, with a pass that lasts some hours
//
// A Wikimedia Commons address (a File: page, an upload.wikimedia.org file, or a Wikipedia page's
// #/media/File: link) needs nothing else: Commons gives a copy 1280 px across, and the author,
// licence and page link for the credit. Any other address needs a credit naming the licence and a link.
//
// A new picture is "pending" until the owner approves a map that uses it; until then only its maps'
// drafts show it, through passes that getDraft and the review list write into the map (signPictures).
// The id is the start of the picture's sha256, so the same picture added twice is kept once.
// Photo details (the camera, the place it was taken) are taken out of JPEG and PNG files.

export const PIC_FILE = /^pics\/([0-9a-f]{24})\.(jpg|png|webp|gif)$/;

const MAX_BYTES = 5_000_000;
const MAX_SIDE = 4000;            // longest side, for a picture that isn't from Commons (it isn't resized)
const COMMONS_SIDE = 1280;        // Commons makes copies only in set sizes; 1280 is one (1400 would get 1920)
const MAX_PENDING = 150;          // pictures per person not yet in an approved map
const PASS_HOURS = 6;             // a pass lasts 6 to 12 hours (rounded, so browsers can keep the picture)
const USER_AGENT = 'WalkTheMap/1.0 (https://walkthemap.app)';
const WEB_LINK = /^https?:\/\/[^\s"<>`]+$/;
const OWN_WORK = /\b(drawn|made|photographed|taken|painted) (for|by) (this|the) map|\bown (work|photo|drawing|picture)|\bwith (kind )?permission|\bby permission|\bcourtesy\b/i;
const LICENCE = /\bCC[ -]?(BY|0)\b|\bCC[ -]?PD\b|\bpublic domain\b|\bFAL\b|\bfree art licen[cs]e\b|\bGFDL\b|\bopen government licen[cs]e\b|\bGODL\b/i;
const TYPES = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif' };

export async function pictureRoutes(path, method, request, env, who) {
  let p;
  if ((p = path.match(/^\/pics\/(?:s\/([A-Za-z0-9_-]+)\/)?([0-9a-f]{24})\.(jpg|png|webp|gif)$/)) && method === 'GET') {
    return servePicture(env, who, p[2], p[3], p[1]);
  }
  if (path === '/pictures' && method === 'POST') {
    if (!who.person && !who.admin) throw httpError(who.anon ? 401 : 403, 'Sign in to add pictures.');
    return addPicture(request, env, who.person || 'admin');
  }
  return null;
}

// ---------------------------------------------------------------------------
// Serving

async function servePicture(env, who, id, ext, pass) {
  const row = await env.DB.prepare('SELECT * FROM pictures WHERE id = ?').bind(id).first();
  const missing = () => httpError(404, 'No such picture.');
  if (!row || row.ext !== ext) throw missing();
  const open = row.status === 'live';
  if (!open && !who.admin && who.person !== row.added_by && !(pass && (await passOk(env, id, pass)))) throw missing();
  const obj = await env.AUDIO.get(`pics/${id}.${ext}`);
  if (!obj) throw missing();
  return new Response(obj.body, {
    headers: {
      'Content-Type': TYPES[ext],
      'Content-Length': String(obj.size),
      // The address is the picture's own hash, so an approved picture never changes.
      'Cache-Control': open ? 'public, max-age=31536000, immutable' : 'private, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'",
    },
  });
}

// Pictures in a map (a draft's content) that aren't approved yet get a pass written into their path,
// so the draft preview and the review can show them: pics/<id>.jpg → pics/s/<pass>/<id>.jpg.
// Returns the map with the passes, and the ids of the pictures not yet approved.
export async function signPictures(env, content) {
  const ids = new Set();
  walkFiles(content, (path) => { const m = path.match(PIC_FILE); if (m) ids.add(m[1]); return path; });
  if (!ids.size || !env.SESSION_SECRET) return { content, pending: [] };
  const { results } = await env.DB.prepare(
    "SELECT id FROM pictures WHERE status != 'live' AND id IN (SELECT value FROM json_each(?))").bind(JSON.stringify([...ids])).all();
  const pending = new Set(results.map((r) => r.id));
  if (!pending.size) return { content, pending: [] };
  const passes = new Map();
  for (const id of pending) passes.set(id, await makePass(env, id));
  const signed = walkFiles(content, (path) => {
    const m = path.match(PIC_FILE);
    return m && passes.has(m[1]) ? `pics/s/${passes.get(m[1])}/${m[1]}.${m[2]}` : path;
  });
  return { content: signed, pending: [...pending] };
}

// Every picture file in a map (image, video, cover, photo, an icon with a /), changed by fn.
function walkFiles(v, fn, key = '') {
  if (typeof v === 'string') return (['image', 'video', 'cover', 'photo', 'src', 'file'].includes(key) || (key === 'icon' && v.includes('/'))) ? fn(v) : v;
  if (Array.isArray(v)) return v.map((x) => walkFiles(x, fn, key));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walkFiles(x, fn, k)]));
  return v;
}

// The path of a picture with a pass, for a page showing someone their own pictures not yet approved.
export async function passPath(env, id, ext) {
  return env.SESSION_SECRET ? `pics/s/${await makePass(env, id)}/${id}.${ext}` : `pics/${id}.${ext}`;
}

async function makePass(env, id) {
  const step = PASS_HOURS * 3600;
  const until = (Math.ceil(Date.now() / 1000 / step) + 1) * step;
  return `${until.toString(36)}-${b64url(await hmac(env, `pic:${id}:${until}`))}`;
}

async function passOk(env, id, pass) {
  if (!env.SESSION_SECRET) return false;
  const [t, sig] = pass.split(/-(.*)/s);
  const until = parseInt(t, 36);
  if (!sig || !Number.isFinite(until) || until * 1000 < Date.now()) return false;
  const key = await hmacKey(env, 'verify');
  let given;
  try { given = fromB64url(sig); } catch { return false; }
  return crypto.subtle.verify('HMAC', key, given, new TextEncoder().encode(`pic:${id}:${until}`));
}

// ---------------------------------------------------------------------------
// Adding

async function addPicture(request, env, author) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') throw httpError(400, 'Send JSON: { "url": "https://commons.wikimedia.org/wiki/File:…" }.');
  const text = (v, max) => (typeof v === 'string' && v.trim() ? v.replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : null);
  let url;
  try { url = new URL(String(body.url || '')); } catch { throw httpError(400, 'Give the picture\'s web address: { "url": "https://…" }.'); }
  if (url.protocol !== 'https:' || url.username || url.password || url.href.length > 2000) throw httpError(400, 'The address must be a plain https:// address.');

  const pending = await env.DB.prepare("SELECT COUNT(*) AS n FROM pictures WHERE added_by = ? AND status != 'live'").bind(author).first();
  if (pending.n >= MAX_PENDING) throw httpError(429, `You have ${pending.n} pictures that no approved map uses yet. Send in the maps that use them first.`);

  let card, fetchUrl, fromCommons = false;
  const title = commonsTitle(url);
  if (title) {
    const info = await commonsInfo(title);
    fromCommons = true;
    fetchUrl = info.fetchUrl;
    card = { title: text(body.title, 120) || info.title, credit: info.credit, link: info.link };
  } else {
    const credit = text(body.credit, 200);
    const link = text(body.link, 2000) || url.href;
    if (!credit) throw httpError(422, 'Say who made the picture and its licence in credit, e.g. "Photo: Name, 2020 · CC BY-SA 4.0". (A Wikimedia Commons address fills this in by itself.)');
    if (!LICENCE.test(credit) && !OWN_WORK.test(credit)) throw httpError(422, `The credit "${credit}" names no licence the site can use (CC BY…, CC0, Public domain). Only freely licensed pictures can go on the site.`);
    if (!WEB_LINK.test(link)) throw httpError(422, 'link must be the https:// address of the page the picture is from.');
    fetchUrl = url.href;
    card = { title: text(body.title, 120), credit, link };
  }

  let bytes = await download(fetchUrl);
  const kind = imageKind(bytes);
  if (!kind) throw httpError(422, 'That address isn\'t a JPEG, PNG, WebP or GIF picture. Give the address of the picture itself, or its Wikimedia Commons page.');
  if (!fromCommons && Math.max(kind.width, kind.height) > MAX_SIDE) {
    throw httpError(422, `That picture is ${kind.width}×${kind.height}: find a copy about ${COMMONS_SIDE} px across.`);
  }
  if (Math.min(kind.width, kind.height) < 32) throw httpError(422, `That picture is only ${kind.width}×${kind.height}.`);
  bytes = stripDetails(bytes, kind.ext);

  const id = (await sha256hex(bytes)).slice(0, 24);
  const path = `pics/${id}.${kind.ext}`;
  const known = await env.DB.prepare('SELECT * FROM pictures WHERE id = ?').bind(id).first();
  if (!known) {
    await env.AUDIO.put(`pics/${id}.${kind.ext}`, bytes, { httpMetadata: { contentType: TYPES[kind.ext] } });
    await env.DB.prepare(
      `INSERT OR IGNORE INTO pictures (id, ext, bytes, width, height, source, title, credit, link, added_by, added_at, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`)
      .bind(id, kind.ext, bytes.length, kind.width, kind.height, url.href, card.title, card.credit, card.link, author, Date.now()).run();
  }
  for (const k of Object.keys(card)) if (!card[k]) delete card[k];
  return json({
    path, card: { image: path, ...card }, width: kind.width, height: kind.height,
    already: !!known, status: known ? known.status : 'pending',
    next: 'Put the card in the map\'s media list under a short key (media: { kaldi: card }), and name the key in a step\'s media. Add a caption if it helps. It shows on the site once the owner approves the map.',
  }, known ? 200 : 201);
}

// The File: title of a Wikimedia Commons picture, from the addresses people copy, or null.
function commonsTitle(u) {
  const file = (s) => `File:${decodeURIComponent(s).replace(/^(File|Image):/i, '').replace(/_/g, ' ')}`;
  const fromHash = u.hash.match(/^#\/media\/((?:File|Image):.+)$/i);
  if (fromHash && /(^|\.)(wikipedia|wikimedia)\.org$/.test(u.hostname)) return file(fromHash[1]);
  if (/^commons(\.m)?\.wikimedia\.org$/.test(u.hostname)) {
    const m = u.pathname.match(/^\/wiki\/((?:File|Image):.+)$/i);
    if (m) return file(m[1]);
    const t = u.searchParams.get('title');
    if (t && /^(File|Image):/i.test(t)) return file(t);
  }
  if (u.hostname === 'upload.wikimedia.org') {
    const m = u.pathname.match(/^\/wikipedia\/commons\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^/]+)/);
    if (m) return file(m[1]);
    if (/^\/wikipedia\/(?!commons\/)/.test(u.pathname)) throw httpError(422, 'That picture is kept by one Wikipedia, not on Wikimedia Commons, so it may not be free to use. Find it, or another, on commons.wikimedia.org.');
  }
  if (/\.wikipedia\.org$/.test(u.hostname)) {
    const m = u.pathname.match(/^\/wiki\/((?:File|Image):.+)$/i);
    if (m) return file(m[1]);
  }
  return null;
}

async function commonsInfo(title) {
  const api = new URL('https://commons.wikimedia.org/w/api.php');
  for (const [k, v] of Object.entries({
    action: 'query', format: 'json', formatversion: '2', titles: title, prop: 'imageinfo',
    iiprop: 'url|mime|size|extmetadata', iiurlwidth: String(COMMONS_SIDE), iiurlheight: String(COMMONS_SIDE),
    iiextmetadatafilter: 'Artist|LicenseShortName|ObjectName|Credit',
  })) api.searchParams.set(k, v);
  const res = await fetch(api, { headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' }, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw httpError(502, `Wikimedia Commons answered ${res.status}. Try again in a minute.`);
  const data = await res.json();
  const page = data.query && data.query.pages && data.query.pages[0];
  const info = page && page.imageinfo && page.imageinfo[0];
  if (!page || page.missing || !info) throw httpError(422, `Wikimedia Commons has no picture "${title}". (A picture kept by one Wikipedia only may not be free to use.)`);
  const meta = info.extmetadata || {};
  const field = (k) => plainText(meta[k] && meta[k].value);
  const licence = field('LicenseShortName') || 'see the source page';
  let artist = field('Artist') || field('Credit') || 'Wikimedia Commons';
  if (artist.length > 90) artist = `${artist.slice(0, 89)}…`;
  const credit = /^public domain$/i.test(licence) && /unknown/i.test(artist) ? 'Public domain' : `${artist} · ${licence}`;
  return {
    fetchUrl: info.thumburl || info.url,
    title: field('ObjectName') || title.replace(/^File:/, '').replace(/\.[a-z0-9]+$/i, ''),
    credit, link: info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`,
  };
}

function plainText(html) {
  if (typeof html !== 'string') return '';
  return html.replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, '‹').replace(/&gt;/g, '›').replace(/&amp;/g, '&')
    .replace(/[<>]/g, '').replace(/\s+/g, ' ').trim();
}

async function download(href) {
  let res;
  try {
    res = await fetch(href, { headers: { 'User-Agent': USER_AGENT, Accept: 'image/*' }, redirect: 'follow', signal: AbortSignal.timeout(20000) });
  } catch { throw httpError(422, 'Couldn\'t fetch that address.'); }
  if (!res.ok) throw httpError(422, `Fetching the picture got ${res.status} from that site.`);
  if (Number(res.headers.get('Content-Length') || 0) > MAX_BYTES) throw httpError(422, `That picture is over ${MAX_BYTES / 1e6} MB: find a smaller copy.`);
  const reader = res.body.getReader();
  const parts = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > MAX_BYTES) { reader.cancel(); throw httpError(422, `That picture is over ${MAX_BYTES / 1e6} MB: find a smaller copy.`); }
    parts.push(value);
  }
  const out = new Uint8Array(size);
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
}

// ---------------------------------------------------------------------------
// Reading picture files: what kind, how big, and without photo details

export function imageKind(b) {
  const u16 = (i) => (b[i] << 8) | b[i + 1];
  const u32 = (i) => ((b[i] << 24) >>> 0) + (b[i + 1] << 16) + (b[i + 2] << 8) + b[i + 3];
  const ascii = (i, n) => String.fromCharCode(...b.subarray(i, i + n));
  if (b.length > 24 && b[0] === 0x89 && ascii(1, 3) === 'PNG') return { ext: 'png', width: u32(16), height: u32(20) };
  if (b.length > 10 && (ascii(0, 6) === 'GIF87a' || ascii(0, 6) === 'GIF89a')) return { ext: 'gif', width: b[6] | (b[7] << 8), height: b[8] | (b[9] << 8) };
  if (b.length > 30 && ascii(0, 4) === 'RIFF' && ascii(8, 4) === 'WEBP') {
    const chunk = ascii(12, 4);
    if (chunk === 'VP8 ') return { ext: 'webp', width: (b[26] | (b[27] << 8)) & 0x3fff, height: (b[28] | (b[29] << 8)) & 0x3fff };
    if (chunk === 'VP8L') return { ext: 'webp', width: 1 + (((b[22] & 0x3f) << 8) | b[21]), height: 1 + (((b[24] & 0x0f) << 10) | (b[23] << 2) | ((b[22] & 0xc0) >> 6)) };
    if (chunk === 'VP8X') return { ext: 'webp', width: 1 + (b[24] | (b[25] << 8) | (b[26] << 16)), height: 1 + (b[27] | (b[28] << 8) | (b[29] << 16)) };
    return null;
  }
  if (b.length > 4 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) return null;
      const marker = b[i + 1];
      if (marker === 0xff) { i++; continue; }
      if ((marker >= 0xc0 && marker <= 0xcf) && ![0xc4, 0xc8, 0xcc].includes(marker)) return { ext: 'jpg', width: u16(i + 7), height: u16(i + 5) };
      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
      i += 2 + u16(i + 2);
    }
  }
  return null;
}

// Takes out the parts of a JPEG or PNG that hold photo details (Exif with the camera and the place a
// photo was taken, XMP, IPTC, comments, text). The picture itself is unchanged.
export function stripDetails(b, ext) {
  if (ext === 'jpg') {
    const keep = [b.subarray(0, 2)];
    let i = 2;
    while (i + 4 <= b.length && b[i] === 0xff) {
      const marker = b[i + 1];
      if (marker === 0xda) break;            // the picture data starts: keep the rest as it is
      if (marker === 0xff) { i++; continue; }
      if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { keep.push(b.subarray(i, i + 2)); i += 2; continue; }
      const end = i + 2 + ((b[i + 2] << 8) | b[i + 3]);
      if (![0xe1, 0xed, 0xfe].includes(marker)) keep.push(b.subarray(i, end));   // APP1 Exif/XMP, APP13 IPTC, comment
      i = end;
    }
    keep.push(b.subarray(i));
    return join(keep);
  }
  if (ext === 'png') {
    const keep = [b.subarray(0, 8)];
    let i = 8;
    while (i + 12 <= b.length) {
      const len = ((b[i] << 24) >>> 0) + (b[i + 1] << 16) + (b[i + 2] << 8) + b[i + 3];
      const type = String.fromCharCode(...b.subarray(i + 4, i + 8));
      const end = i + 12 + len;
      if (end > b.length) { keep.push(b.subarray(i)); i = b.length; break; }
      if (!['tEXt', 'zTXt', 'iTXt', 'eXIf', 'tIME'].includes(type)) keep.push(b.subarray(i, end));
      i = end;
    }
    if (i < b.length) keep.push(b.subarray(i));
    return join(keep);
  }
  return b;
}

function join(parts) {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
}

// ---------------------------------------------------------------------------

const hmacKey = (env, use) => crypto.subtle.importKey(
  'raw', new TextEncoder().encode(env.SESSION_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, [use]);
const hmac = async (env, text) => new Uint8Array(await crypto.subtle.sign('HMAC', await hmacKey(env, 'sign'), new TextEncoder().encode(text)));
const b64url = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
function fromB64url(text) {
  const s = atob(text.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((text.length + 3) % 4));
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
}

async function sha256hex(bytes) {
  const d = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}

function httpError(status, message) {
  return Object.assign(new Error(message), { status });
}
