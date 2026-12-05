// A step's year as a range of years, the same as the player's Atlas.yearRange (js/atlas.js), so
// the server files a step under the years the player matches it by. Keep the two the same:
// npm run check compares them on every step of every map.
//   1700 → [1700, 1700]   'c. 1670' → [1670, 1670]   '1500s–1600s' → [1500, 1699]
//   'c. 450 BCE' → [-450, -450]   '1st century' → [1, 100]   'Today', '1 June' → null
export function yearRange(y) {
  if (y == null || y === '' || y === false) return null;
  if (typeof y === 'number') return [y, y];
  if (Array.isArray(y)) return y.length ? [Math.min(...y), Math.max(...y)] : null;
  const s = String(y);
  if (/\b(today|now)\b/i.test(s)) return null;
  // A date in the year ('1 June', 'December'), as the monsoon map uses: not a year.
  if (/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b/i.test(s)) return null;
  const bce = /\bBCE?\b/.test(s);
  const century = s.match(/(\d+)(st|nd|rd|th)\s+century/i);
  if (century) {
    const c = +century[1];
    return bce ? [-c * 100, -(c * 100 - 99)] : [c * 100 - 99, c * 100];
  }
  const nums = [...s.matchAll(/(\d{1,4})(s?)(?!\d)/g)].map((m) => {
    const n = +m[1];
    const span = m[2] ? (n % 100 === 0 ? 99 : 9) : 0;
    return bce ? [-n, -n] : [n, n + span];
  });
  if (!nums.length) return null;
  const lo = Math.min(...nums.map((r) => r[0]));
  const hi = Math.max(...nums.map((r) => r[1]));
  return [lo, hi];
}

// The years used to check that a map's dated steps go from older to newer, the same as
// tools/lib/years.mjs: it also reads deep time, which the player's yearRange does not.
//   '66 million years ago' → [-66e6, -66e6]   'c. 10,000 years ago', '12,000 BCE', '2.5 billion years ago'
const UNIT = { thousand: 1e3, million: 1e6, billion: 1e9 };
const NUM = String.raw`(\d+(?:,\d{3})*(?:\.\d+)?)`;
const AGO = new RegExp(String.raw`${NUM}\s*(?:[–—-]|to)?\s*(?:${NUM})?\s*(thousand|million|billion)?\s+years?\s+ago`, 'i');
const num = (s) => +s.replace(/,/g, '');

export function orderRange(y) {
  if (y == null || y === '' || y === false) return null;
  if (typeof y === 'number' || Array.isArray(y)) return yearRange(y);
  const s = String(y);
  const ago = s.match(AGO);
  if (ago) {
    const now = new Date().getFullYear();
    const scale = UNIT[(ago[3] || '').toLowerCase()] || 1;
    // Millions of years ago are counted from year 0 (-66e6); thousands and plain years ago from now.
    const years = [ago[1], ago[2]].filter(Boolean).map((n) => Math.round(scale >= 1e6 ? -num(n) * scale : now - num(n) * scale));
    return [Math.min(...years), Math.max(...years)];
  }
  if (/\d,\d{3}|\d{5}/.test(s) && !/\b(today|now)\b/i.test(s)) {
    const bce = /\bBCE?\b/.test(s);
    const nums = [...s.matchAll(/(\d+(?:,\d{3})*)(s?)(?![\d,])/g)].map((m) => {
      const n = num(m[1]);
      const span = m[2] ? (n % 100 === 0 ? 99 : 9) : 0;
      return bce ? [-n, -n] : [n, n + span];
    });
    if (nums.length) return [Math.min(...nums.map((r) => r[0])), Math.max(...nums.map((r) => r[1]))];
  }
  return yearRange(s);
}
