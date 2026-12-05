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
- A new map file needs its line in `scenarios/order.txt` (the order of the list of maps), above `links.js`, which stays last.
- **The site loads its maps from D1 on the map server, not from the files** (README, "Maps on the server"). The files are
  where maps are written: `npm run maps-d1 -- push --local` puts them in the local test database, which `npm run dev-site`
  serves at http://127.0.0.1:8790 (start it in the background; `npm run preview` needs it); `push --remote` puts them on
  the live site, then `npm run maps-d1 -- verify`.
  Push to the live site only what the user wants live. If push says a map was approved on the server since, run
  `npm run maps-d1 -- pull <id>` before editing its file, and never `--force` over it without asking.
- **Maps written on the server** (drafts, approval in admin.html) go through `server/src/map-check.js`. Keep it in step with
  `tools/check.mjs`; `server/src/years.js` must read years exactly as `js/atlas.js` and `tools/lib/years.mjs` (the check compares them).
- **The MCP server** (`mcp/`, README "The MCP server") gives Claude the README's format sections through `get_guide`:
  after editing those sections run `node tools/build-mcp-guide.mjs`, and after changing `js/places.js` or the name lists
  run `npm run build-names` (the check fails when either is stale). Deploy it with `npm run deploy-mcp`.
- **Hosting** is a Cloudflare Worker (`site/wrangler.jsonc`, README "Hosting"). Everything not in `.assetsignore` is published:
  add anything private there.
- **Cards in chats** (README, "Sharing a map"): a map's address is `walkthemap.app/<map-id>/<step-id>`, and the site's Worker
  writes the card a chat shows into the page from D1, so text never goes stale. After adding a map or changing its `cover`,
  run `npm run build-cards -- <map-id>` for its picture (`cards/<map-id>.jpg`, kept under 250 KB for WhatsApp).
  A map id can't be a top-level name of the site (`RESERVED_IDS` in `server/src/map-check.js`).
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
