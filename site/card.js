// The card a chat (WhatsApp and the like) shows for a link to a map: its title, a line of text and a
// picture (README, "Sharing a map"). A chat reads these from the page it fetches and never runs the
// page, so the site's Worker (worker.js) writes them into the page for each address:
//   walkthemap.app/coffee               the map: its title, then "Map by …" and the start of its description
//   walkthemap.app/coffee/seven-beans   one step: the step's title and the start of its caption
// The picture is cards/<map-id>.jpg if the site has one (npm run build-cards), or else the card made from
// the map's cover when it was approved on the site (api/cards/<map-id>.jpg), or else the map's cover,
// or else the site's own card. tools/build-cards.mjs uses CARD and SITE_CARD from here too.

export const CARD = { width: 1200, height: 630 };   // the shape chat apps show without cropping
export const SITE_CARD = 'cards/walkthemap.jpg';
export const cardPath = (id) => `cards/${id}.jpg`;
const SNIPPET = 120;   // characters that fit under the title in a chat

const plain = (t) => String(t || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

// The text cut at a word, with … if anything was left out.
export function snippet(text, max = SNIPPET) {
  const t = plain(text);
  if (t.length <= max) return t;
  const cut = t.slice(0, max + 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.–-]+$/, '')}…`;
}

// A step by id, or by number for old links like coffee/5; -1 if there is none (as js/player.js finds it).
export function findStep(map, ref) {
  if (!ref) return 0;
  const steps = map.steps || [];
  const i = steps.findIndex((s) => s.id === ref);
  if (i >= 0) return i;
  return /^\d+$/.test(ref) && +ref >= 1 && +ref <= steps.length ? +ref - 1 : -1;
}

// What the card says for a map, or for one of its steps (ref: a step id or number).
//   site      the site's address, 'https://walkthemap.app'
//   hasCard   whether cards/<map-id>.jpg is on the site
//   card      the address of the card picture the map server has for it, or null
export function cardFor(map, ref, { site, hasCard, card = null }) {
  const by = map.contributor && map.contributor.name ? `Map by ${plain(map.contributor.name)}` : '';
  const i = findStep(map, ref);
  const step = ref && i >= 0 ? map.steps[i] : null;
  const mapTitle = plain(map.title);
  const stepTitle = step && i > 0 ? plain(step.title) : '';
  const own = stepTitle ? snippet(step.caption) : '';
  const cover = typeof map.cover === 'string' && /^(media|pics)\/[^?#]+\.(jpe?g|png|webp)$/i.test(map.cover) && !map.cover.startsWith('media/private/')
    ? map.cover : null;
  const image = hasCard ? cardPath(map.id) : card || cover || SITE_CARD;
  return {
    title: stepTitle ? `${stepTitle} · ${mapTitle}` : mapTitle,
    text: [by, own || snippet(map.description)].filter(Boolean).join(' · '),
    url: `${site}/${map.id}${step && i > 0 ? `/${step.id || i + 1}` : ''}`,
    image: `${site}/${image}`,
    imageSize: image === cover ? null : CARD,   // a cover's size is not known here
    imageType: /\.png$/i.test(image) ? 'image/png' : /\.webp$/i.test(image) ? 'image/webp' : 'image/jpeg',
  };
}
