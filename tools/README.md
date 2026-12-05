# Tools for map makers

## Checking the maps

`npm run check` runs before every commit (the pre-commit hook runs it on the staged files) and must pass. **Errors** stop it; **warnings** are printed but let it pass. With `--staged`, warnings are shown only for the maps being committed.

Errors:

- a file in `scenarios/` that is not in `index.html`; a map or step without an id, or an id used twice; a Meanwhile link to a map or step that doesn't exist
- **pictures:** a step's or marker's `media` names a picture that isn't in the map's `media` list (or, written `'other-map/key'`, in that map's list); a picture, clip, cover or contributor photo whose file is missing (before a commit: not added to git); a picture with no `credit`, or no `link` to where it came from. The map maker's own pictures need no link: say so in the credit (`Drawn for this map`, `Own photo`, `With permission`, or the contributor's name)
- **icons:** a marker icon that is a file (`media/…/icon-fire.png`) and doesn't exist; a library icon (`rock.fire`) that isn't in `data/icons.js`; an arrow `route` that isn't in `data/routes.js`

Warnings:

- a credit without a licence (`CC BY…`, `CC0`, `Public domain`, `FAL`…)
- **time order:** dated steps that go backwards ("step 8 (300–250 million years ago) comes before step 9 (c. 1,100 million years ago)"). Steps whose years overlap are in order. A step with an undated year (`year: null`, `'Today'`) starts a new part of the story, so the order starts again after it. `when: false` leaves a step out (and out of Meanwhile). Deep time such as `'c. 1,100 million years ago'` is read too.
- **a new scene that keeps a layer:** a step with `clear: true` that inherits `relief`, `history`, `deserts`, `night` or `ghosts` from an earlier step without saying so. Write it again (`relief: true`) or turn it off (`relief: false`, `history: null`) to be sure. Layers set for the whole map (next to `steps`) are not reported.
- a picture in `media/private/` that is missing on this computer

## Card pictures

```
npm run build-cards                 every map that has no picture yet
npm run build-cards -- coffee       one map (makes its picture again)
npm run build-cards -- --pictures   make every map's picture again
npm run build-cards -- --site       the site's own card, cards/walkthemap.jpg
```

It writes `cards/<map-id>.jpg` (1200 × 630, under 250 KB: the map's `cover` cropped to that shape, or a screenshot of its first step, which needs Python Playwright and the local site). The title and text of the card are written into the page by the site's Worker (README, "Sharing a map"). The check fails on a picture over 250 KB and warns about a map without one.

## Seeing a step without the browser

```
npm run preview -- rocks-and-gems/rocks-people-build-with     one step (a PNG in a temporary folder)
npm run preview -- rocks-and-gems --all --out shots/           every step of a map
npm run preview -- coffee/seven-beans --size 1280x720 --out seven-beans.png
```

It waits about 5 seconds on each step for the drawing and pictures to settle (`--wait 8` for longer), prints where the picture is, then lists the page's console errors and warnings (the red messages, such as a misspelt name) and files that failed to load. It needs Python Playwright, once: `pip install playwright && playwright install chromium`.

## Finding a place's coordinates

```
npm run find-place -- Bhedaghat
npm run find-place -- Shillong --world        also search the world's towns, even if a map has it
npm run find-place -- Salem --country IN      only towns in one country
```

It first looks in the places the maps already know (`js/places.js` and every map's `Atlas.addPlaces`), ignoring case and accents, and prints each as `'Name': [lon, lat],` with the file it comes from: reuse it by writing its name in `at:`. If none match, it searches [GeoNames](https://www.geonames.org) `cities15000` (towns of 15,000 people or more), downloaded once (about 3 MB) into `tools/cache/`, which git ignores, and prints the country, state or region and population. GeoNames is CC BY 4.0: when you add one of its places to a map, add `// GeoNames (CC BY 4.0)` next to it. Villages, forts and mountains are not in it: look them up on OpenStreetMap or Wikipedia.

## Finding a picture to reuse

```
npm run find-media -- taj               pictures whose key, title, caption, credit or file name has a word starting "taj"
npm run find-media -- stone chariot     every word must match
npm run find-media                      every picture, map by map, with a count
```

Each match prints as `map-id/key — title — image — credit`. To show it in another map without copying the file, write its key with the map's id: `media: ['mughal-empire/taj']` (in a step or a marker).
