// Share pages: one small page per map, so a link pasted into WhatsApp (or any chat) shows a card
// with the map's title, who contributed it, a short snippet and a picture. Chat apps read these tags
// from the page they fetch and never see the part of an address after '#', so  index.html#coffee
// cannot have a card of its own;  share/coffee/  can, and sends the visitor on to  #coffee.
// Used by tools/build-share.mjs (writes the pages) and tools/check.mjs (checks they are up to date).

// Where the site is published. Cards need full addresses for the page and its picture.
export const SITE = 'https://xorworks.com/map-player/';
export const CARD = { width: 1200, height: 630 }; // the shape chat apps show without cropping
const SNIPPET = 120; // characters of the description that fit under the title in a chat

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const plain = (t) => String(t || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

// The description cut at a word, with … if anything was left out.
export function snippet(text, max = SNIPPET) {
  const t = plain(text);
  if (t.length <= max) return t;
  const cut = t.slice(0, max + 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.–-]+$/, '')}…`;
}

// The line under the title: the contributor first, if the map has one, then the snippet.
export function shareText(sc) {
  const by = sc.contributor && sc.contributor.name ? `Map by ${plain(sc.contributor.name)}` : '';
  return [by, snippet(sc.description)].filter(Boolean).join(' · ');
}

export const sharePath = (id) => `share/${id}/index.html`;
export const cardPath = (id) => `share/${id}/card.jpg`;

export function sharePage(sc) {
  const title = plain(sc.title);
  const text = shareText(sc);
  const url = `${SITE}share/${sc.id}/`;
  return `<!DOCTYPE html>
<!-- Written by  npm run build-share  from ${sc._file || 'the map file'}: change the map, not this page. -->
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(text)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Map Player">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(text)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${url}card.jpg">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="${CARD.width}">
  <meta property="og:image:height" content="${CARD.height}">
  <meta property="og:image:alt" content="${esc(title)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="../../favicon.svg" type="image/svg+xml">
  <script>location.replace('../../#${sc.id}' + (location.hash.length > 1 ? '/' + location.hash.slice(1) : ''));</script>
</head>
<body>
  <p><a href="../../#${sc.id}">${esc(title)}</a></p>
  <p>${esc(text)}</p>
</body>
</html>
`;
}
