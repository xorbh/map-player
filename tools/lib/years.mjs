// A step's year as a range of years [from, to], for checking that a map's dated steps go from
// older to newer. Negative years are BCE.
//
// It reads deep time too, which the player's Atlas.yearRange (js/atlas.js) does not:
//   '66 million years ago'             → [-66e6, -66e6]
//   'c. 1,100 million years ago'       → [-1.1e9, -1.1e9]
//   '3,500–2,500 million years ago'    → [-3.5e9, -2.5e9]
//   '2.5 billion years ago', 'c. 10,000 years ago', '12,000 BCE'
// Everything else goes to Atlas.yearRange itself (loaded from js/atlas.js), so the two never
// disagree on ordinary years: 1700, 'c. 1670', '1500s–1600s', 'c. 450 BCE', '1st century'.
// 'Today', a date in the year ('1 June') and text without a year give null.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT } from './scenarios.mjs';

let atlasYearRange = null;
function playerYearRange(y) {
  if (!atlasYearRange) {
    const ctx = { console };
    ctx.window = ctx;
    vm.createContext(ctx);
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/atlas.js'), 'utf8'), ctx, { filename: 'js/atlas.js' });
    atlasYearRange = (v) => ctx.Atlas.yearRange(v);
  }
  return atlasYearRange(y);
}

const NOW = new Date().getFullYear();
const UNIT = { thousand: 1e3, million: 1e6, billion: 1e9 };
const NUM = String.raw`(\d+(?:,\d{3})*(?:\.\d+)?)`;
const AGO = new RegExp(String.raw`${NUM}\s*(?:[–—-]|to)?\s*(?:${NUM})?\s*(thousand|million|billion)?\s+years?\s+ago`, 'i');
const num = (s) => +s.replace(/,/g, '');

export function yearRange(y) {
  if (y == null || y === '' || y === false) return null;
  if (typeof y === 'number' || Array.isArray(y)) return playerYearRange(y);
  const s = String(y);
  const ago = s.match(AGO);
  if (ago) {
    const scale = UNIT[(ago[3] || '').toLowerCase()] || 1;
    // Millions of years ago are counted from year 0 (-66e6); thousands and plain years ago from now.
    const years = [ago[1], ago[2]].filter(Boolean).map((n) => Math.round(scale >= 1e6 ? -num(n) * scale : NOW - num(n) * scale));
    return [Math.min(...years), Math.max(...years)];
  }
  // Thousands written with commas or five-figure years ('12,000 BCE'), which Atlas.yearRange
  // reads as separate numbers: read them here, the same way it reads ordinary years.
  if (/\d,\d{3}|\d{5}/.test(s) && !/\b(today|now)\b/i.test(s)) {
    const bce = /\bBCE?\b/.test(s);
    const nums = [...s.matchAll(/(\d+(?:,\d{3})*)(s?)(?![\d,])/g)].map((m) => {
      const n = num(m[1]);
      const span = m[2] ? (n % 100 === 0 ? 99 : 9) : 0;
      return bce ? [-n, -n] : [n, n + span];
    });
    if (nums.length) return [Math.min(...nums.map((r) => r[0])), Math.max(...nums.map((r) => r[1]))];
  }
  return playerYearRange(s);
}

// The year a step shows and the range used for ordering, following the player: a step's own
// when  wins (when: false leaves the step out), otherwise its own  year. Steps that only
// inherit a year are not dated steps of their own.
export function stepYears(step) {
  if ('when' in step) return { text: step.when === false ? null : 'year' in step ? step.year : step.when, range: yearRange(step.when) };
  if ('year' in step) return { text: step.year, range: yearRange(step.year) };
  return null;
}
