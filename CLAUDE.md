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
- **The site serves maps from D1** (README, "Maps on the server"). The files are still where maps are written, but a
  change reaches the site only after `npm run maps-d1 -- push --remote`; then `npm run maps-d1 -- verify`. Preview a
  map before pushing with `npm run preview -- <map>/<step> --maps files`.
- **Share pages** (`share/<map-id>/`, the card a chat shows for a link): after adding a map or changing its
  `title`, `contributor`, `description` or `cover`, run `npm run build-share -- <map-id>`. The check fails if it is stale.
- **Meanwhile links** between steps of different maps live in `scenarios/links.js`. When a new map
  has dated steps, suggest a few links to steps of existing maps from the same time, each with a
  one-line note for the children.
- **Building blocks** (README, "Building blocks"): use library icons (`icon: 'rock.fire'`; browse `icons/index.html`)
  rather than emoji, `key: true`, `areas`, `geology`, `bars`, `route:` arrows and `Atlas.steps.journey/quiz/zoomIn`
  before writing something by hand. `scenarios/building-blocks.js` shows each one. For movement, use the README's
  "Animations" table (`after:`/`seconds:` on markers and arrows, `flow`, `token`, `ghosts`, `night`, `projection`).
- `npm run find-place -- <name>` gives coordinates; `npm run find-media -- <words>` finds pictures other maps already
  have (use them as `'map-id/key'`); `npm run preview -- <map>/<step>` screenshots a step to look at before saying
  it's done. Every picture needs a `credit` with a licence and a `link`.
