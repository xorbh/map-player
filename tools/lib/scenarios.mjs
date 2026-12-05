// Shared by tools/check.mjs and tools/add-ids.mjs: loads the map files the way the browser does,
// without a browser, and finds where each step starts in a file's text.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

// Files are read from the folder, or with  staged = true  from what is staged for the next commit,
// so the check before a commit sees exactly what is being committed.
export function reader(staged = false) {
  if (!staged) return (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
  return (f) => execFileSync('git', ['show', `:${f}`], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'pipe'] });
}

// The map files in the order of scenarios/order.txt, the order of the list of maps (links.js last).
export function scenarioScripts(read = reader()) {
  return read('scenarios/order.txt').split('\n').map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#')).map((f) => `scenarios/${f}`);
}

// Every .js file in scenarios/, listed in scenarios/order.txt or not.
export function scenarioFiles(staged = false) {
  if (staged) {
    return execFileSync('git', ['ls-files', 'scenarios'], { cwd: ROOT, encoding: 'utf8' })
      .split('\n').filter((f) => f.endsWith('.js'));
  }
  return fs.readdirSync(path.join(ROOT, 'scenarios')).filter((f) => f.endsWith('.js')).map((f) => `scenarios/${f}`);
}

// Files a map may depend on as it loads, each run only if it exists, in this order:
// step templates (Atlas.steps.journey(...)), named routes for arrows, and the icon library.
export const OPTIONAL_SUPPORT = ['js/templates.js', 'data/routes.js', 'data/icons.js'];

// The file's text, or null if it is not there (not in the folder, or not staged).
export function readIfExists(read, f) {
  try {
    return read(f);
  } catch {
    return null;
  }
}

// Run atlas.js, places.js, the optional support files and the given scenario files in a sandbox;
// return the Atlas registry, with each scenario's source file noted on it as  _file, and the
// support files that were found as  _support.
export function loadAtlas(files, read = reader()) {
  files = files || scenarioScripts(read);
  const ctx = { console };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of ['js/atlas.js', 'js/places.js']) {
    vm.runInContext(read(f), ctx, { filename: f });
  }
  const support = [];
  for (const f of OPTIONAL_SUPPORT) {
    const src = readIfExists(read, f);
    if (src == null) continue;
    vm.runInContext(src, ctx, { filename: f });
    support.push(f);
  }
  Object.defineProperty(ctx.Atlas, '_support', { value: support, enumerable: false });
  // The places each map file adds (Atlas.addPlaces), { file: { name: [lon, lat] } }, for
  // tools/maps-d1.mjs, which keeps them with the map in D1.
  const placesByFile = {};
  Object.defineProperty(ctx.Atlas, '_placesByFile', { value: placesByFile, enumerable: false });
  const addPlaces = ctx.Atlas.addPlaces;
  let current = null;
  ctx.Atlas.addPlaces = function (places) {
    if (current) Object.assign((placesByFile[current] ||= {}), places);
    return addPlaces.call(this, places);
  };
  for (const f of files) {
    const before = ctx.Atlas.scenarios.length;
    current = f;
    vm.runInContext(read(f), ctx, { filename: f });
    for (const s of ctx.Atlas.scenarios.slice(before)) s._file = f;
  }
  current = null;
  return ctx.Atlas;
}

export const ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const SMALL_WORDS = new Set(['the', 'a', 'an', 'and', 'or', 'to', 'of', 'in', 'on', 'at', 'for', 'by', 'with', 'than', 'is', 'its']);

// A step id made from its title: "Aurangzeb: the biggest it ever got" → "aurangzeb".
export function idFromTitle(title) {
  let t = String(title || '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .split(/[:,;?!(]| — | – /)[0]
    .toLowerCase().replace(/['’]/g, '').replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ').trim();
  let words = t.split(' ').filter(Boolean);
  if (words.length > 1 && ['the', 'a', 'an'].includes(words[0])) words = words.slice(1);
  words = words.slice(0, 5);
  while (words.length > 1 && SMALL_WORDS.has(words[words.length - 1])) words.pop();
  return words.join('-');
}

// The text offset just after the "{" that opens each step in the file's  steps: [ ... ]  list.
// Skips strings and comments, so braces inside captions don't count.
export function stepOpenings(src) {
  const start = src.search(/\bsteps\s*:\s*\[/);
  if (start < 0) return null;
  let i = src.indexOf('[', start);
  let depth = 0;
  const out = [];
  for (; i < src.length; i++) {
    const c = src[i];
    if (c === '/' && src[i + 1] === '/') { i = src.indexOf('\n', i); if (i < 0) break; continue; }
    if (c === '/' && src[i + 1] === '*') { i = src.indexOf('*/', i + 2) + 1; continue; }
    if (c === '"' || c === "'" || c === '`') {
      for (i++; i < src.length && src[i] !== c; i++) if (src[i] === '\\') i++;
      continue;
    }
    if (c === '[' || c === '{' || c === '(') {
      if (c === '{' && depth === 1) out.push(i + 1);
      depth++;
    } else if (c === ']' || c === '}' || c === ')') {
      depth--;
      if (depth === 0) break;
    }
  }
  return out;
}
