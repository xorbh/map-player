# Working on the map player

The format of maps (scenarios) is documented in README.md. A few rules that are easy to miss:

- **Every map and every step has an `id`.** Links between maps and the address bar depend on them.
  After writing or extending a map, run `npm run add-ids -- scenarios/<file>.js` (it writes ids made
  from the step titles and never changes existing ones), then `npm run check`. Never rename an id
  that already exists: other maps may link to it.
- `node tools/check-names.mjs scenarios/<file>.js` checks every name a map uses (places, countries,
  states, rivers, historical regions); `--history <year>` lists a year's region names.
- `npm run check` must pass before committing. A pre-commit hook (`.githooks/pre-commit`, turned on
  by `npm install`) runs it on the staged files and stops the commit if it fails.
- A new map file needs its `<script>` line in `index.html`, above `scenarios/links.js`, which stays last.
- **Meanwhile links** between steps of different maps live in `scenarios/links.js`. When a new map
  has dated steps, suggest a few links to steps of existing maps from the same time, each with a
  one-line note for the children.
