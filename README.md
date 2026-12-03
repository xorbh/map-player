# Map Player

A full-screen map for the projector. Each map is a **scenario**: a list of steps you click through while you teach. A step can zoom, colour countries or states, show historical borders, draw arrows, drop markers and show a caption.

**Try it online:** https://xorworks.com/map-player/

It also works offline: download the repo (green **Code** button → **Download ZIP**), unzip it, **double-click `index.html`** (Chrome or Safari), press **F** for full screen and **M** to choose a map.

## Keys

| Key | What it does |
|---|---|
| → · Space · PgDn | Next: the step's next picture in the side panel if there is one, then the next step (a presentation clicker works too) |
| ← · PgUp | Back: the previous picture, then the previous step |
| P | Play the steps on their own |
| A · 🔊 | Play or pause the step's voice note (see Voice notes) |
| M | Choose a map |
| F | Full screen |
| L | Hide or show the names (quiz mode) |
| S | Change the look: **atlas**, **night**, **trace** (black outlines on white, for tracing the wall map) |
| G · R | Latitude/longitude grid · rivers |
| C · N | Hide the caption · show parent notes |
| V · ↑ ↓ · Z | Picture panel: hide/show · previous/next picture · full screen |
| 0 | Clear clicked names and fly back to the step's view |
| Click | Show a country's or state's name |
| Drag, scroll | Move and zoom by hand; the next step flies back |

The address bar remembers the scenario and step (for example `index.html#mughal-empire/3`), so you can bookmark a starting point.

## The maps so far

| Scenario | What it shows |
|---|---|
| India: states and neighbours | Every state and union territory, a quiz step, the neighbours and their capitals |
| India: the shape of the land | A relief map coloured by height: the Himalayas, plains, desert, plateau, coasts and islands |
| India: what grows where | Kharif, rabi and zaid, then the states that grow rice, wheat, millets, pulses, sugarcane, oilseeds, cotton, jute, tea, coffee and spices. Contributed by Sam |
| Big Wall Map: world outline to trace | Black outlines to trace onto paper, then the Equator, Tropics and key lines |
| Greenland, India and the true size of Africa | Why flat maps lie: Mercator vs Equal Earth, with countries slid to compare sizes |
| India's Earth address | Latitude and longitude, the Tropic of Cancer's 8 states, why IST is UTC+5:30 |
| Rivers that cross borders | Where the Indus, Brahmaputra and Ganga begin, the Indus Waters Treaty, the delta, upstream and downstream |
| The monsoon: winds that bring the rain | Hot land and cool sea, the south-west monsoon's two branches, its march across India, the winter wind, sailing with it |
| Day and night, time zones and seasons | The Earth's real shadow: a day's spin, sunrise across India, IST, 24 time zones, the date line, June and December, right now |
| The Mughal Empire, 1526–1857 | From Babur at Panipat to the last emperor's exile, on historical borders |
| How ideas travelled | Buddhism to Sri Lanka, China, Korea and Japan; Xuanzang; Borobudur and Angkor Wat; the Chola navy in 1025 |
| The Silk Road, Indian numbers and the Gulf | Silk and pepper between China, India and Rome; zero's journey to Europe; Indians in the Gulf today; dhows |
| Coffee: how it came to India | Ethiopia, Yemen and Baba Budan's seven beans; India's coffee goes to Java and the Americas; where it grows, why the hills, Monsooned Malabar, filter coffee. Contributed by Sam |

## Making a new scenario

1. Copy a file in `scenarios/` (the Mughal one shows almost everything) and give it a new `id`.
2. Add a `<script src="scenarios/your-file.js"></script>` line to `index.html`, in the scenarios block.
3. Reload. If a name is misspelt, a red message at the top says so and lists the names that do exist.

Each step **inherits** everything from the step before, so you only write what changes. `title`, `caption` and `notes` belong to their own step only. Arrows, markers and labels **add up** from step to step (earlier ones fade a little); write `clear: true` in a step to start them afresh.

```js
Atlas.addScenario({
  id: 'silk-road',                  // used in the address bar
  title: 'The Silk Road',
  group: 'History',               // heading in the menu
  description: 'One line for the menu.',
  contributor: { name: 'Sam', photo: 'media/coffee/contributor-sam.jpg' },  // optional: shown on the menu card
  projection: 'equalEarth',         // equalEarth (true sizes) · mercator · naturalEarth · equirectangular
  center: 80,                       // longitude at the middle of the world map (0 = Greenwich)
  steps: [
    {
      year: 100,                    // big number in the caption box (optional)
      title: 'Step title',
      caption: 'Text for the kids. <b>Bold</b> shows in the accent colour.',
      notes: 'For the parent. Press N to see it.',

      view: { bbox: [40, 5, 120, 50] },   // [west, south, east, north]
      // or: view: 'world' · { countries: 'India' } · { countries: ['India', 'China'] } · { center: 'Delhi', zoom: 6 }

      countries: { India: 'saffron', China: 'red' },   // colour countries
      states: { Kerala: 'green' },                     // colour Indian states
      continents: { Africa: 'green' },
      political: 'states',          // every state a different soft colour ('countries', 'states', 'both' or false)
      countryLabels: true,          // names for all countries that fit (or a list of names)
      stateLabels: true,
      highlightLabels: false,       // coloured places are named unless this is false
      borders: true,                // country borders
      showStates: true,             // India's state borders
      rivers: ['Ganga', 'Indus', 'Brahmaputra'],  // true for all rivers, a list to name and thicken some
      graticule: 15,                // lat/long grid every 15°

      lines: [{ lat: 23.44, label: 'Tropic of Cancer' }, { lon: 82.5, label: 'IST', color: 'saffron', dash: true }],
      boxes: [{ bbox: [68, 8, 97, 37], label: "India's Earth address" }],

      markers: [{ at: 'Samarkand', kind: 'city' }, { at: 'Delhi', kind: 'capital', side: 'left' },
                { at: [75.8, 11.3], icon: '⛵', label: 'Calicut 1498', side: 'below' }],
      arrows: [{ from: "Xi'an", via: ['Samarkand', 'Baghdad'], to: 'Istanbul', label: 'silk', token: '🐫', color: 'gold' }],
      night: { date: 'Jun 21', ist: 12 },   // the Earth's shadow for a date and a time in India (or utc: 6.5, or 'now')
      labels: [{ at: 'Indian Ocean', text: 'Indian Ocean', style: 'ocean' },
               { at: [80.9, 30.1], text: 'Himalayas', style: 'range', angle: 22 }],   // styles: ocean · continent · range · region

      history: { year: 1600, colors: { 'Mughal Empire': 'red' }, names: { 'Mughal Empire': 'Mughals' } },
      ghosts: [{ country: 'Greenland', to: [80, 23], turn: 0, label: 'Greenland' }],  // true-size outline slid across the globe
      relief: true,                 // land coloured by height and shaded (South Asia only); 'shade' for shading only

      style: 'night',               // atlas · night · trace
      duration: 8,                  // seconds on this step when playing with P
    },
  ],
});
```

**Colours:** `saffron`, `red`, `green`, `blue`, `purple`, `teal`, `brown`, `pink`, `gold`, `grey`, or any CSS colour such as `'#2a9d8f'`.

**Places:** `at`, `from`, `to` and `via` take `[longitude, latitude]` (east and north positive), a name from `js/places.js`, or a country or state name. Add places you use often to `js/places.js`.

**Arrows:** `curve` bends a two-point arrow (default 0.18, 0 is straight, negative bends the other way). `labelAt` (0–1) moves the label along it. `token` is an emoji that rides on the arrowhead. `flow: true` keeps the dashes moving once it is drawn (for winds and currents), `dash: true` draws it dashed, `head: false` leaves off the head, `delay` (ms) and `duration` (ms) time the drawing.

**Day and night:** `night: { date: 'Mar 20', ist: 6 }` shades the night side of the Earth and puts a ☀ where the Sun is overhead; the caption shows the date and time. Moving to the next step runs the clock forward to the new time, and `turns: 1` adds a whole day's spin (`seconds` sets how long it takes). `night: 'now'` uses the computer's clock. A marker with `clock: 5.5` (hours from UTC) shows the local time next to its name.

**Names** follow Natural Earth's spelling: `United States`, `Republic of Korea`, `Democratic Republic of the Congo`, `Côte d'Ivoire`. States use full names, such as `Jammu and Kashmir` and `Andaman and Nicobar`.

## Pictures

A step can show pictures in a panel on the right. The map makes room for it, and the step's caption moves into the panel. Markers with a picture glow; clicking one opens its picture. **→** (or a clicker) shows each of the step's pictures in turn before it moves on to the next step, and **←** goes back the same way. Click a picture (or press **Z**) to see it full screen, use **↑ ↓** to move between a step's pictures without leaving the step, **V** to hide the panel and **🖨 Print** to print the card on A5.

Put the image files in `media/<scenario>/` and list them once in the scenario's `media`, then refer to them by name:

```js
Atlas.addScenario({
  id: 'mughal-empire',
  media: {
    taj: {
      image: 'media/mughal/taj-mahal.jpg',
      title: 'The Taj Mahal',
      caption: 'Built between 1632 and 1653 by Shah Jahan.',
      credit: 'Photo: Yann, 2010 · CC BY-SA 4.0',        // shown under the picture
      link: 'https://commons.wikimedia.org/wiki/File:…',  // optional "source" link
    },
  },
  steps: [
    { title: 'Shah Jahan', media: ['shah-jahan', 'taj'],             // the panel opens with these
      markers: [{ at: 'Agra', icon: '🕌', label: 'Taj Mahal', media: 'taj' }] },   // click to open
  ],
});
```

A step's pictures belong to that step only. On a whole-world view the panel floats over the map instead of pushing it aside. A card can also be written straight into a step (`media: [{ image: '…', title: '…' }]`).

**Short clips:** a card can play a short, silent, looping clip instead of a picture: give it `video: 'media/…/clip.mp4'` and an `image` with a still from the clip (shown while it loads, and printed). Keep clips to a few seconds and about 1 MB: MP4 (H.264) plays in every browser. To cut one with ffmpeg: `ffmpeg -ss 0 -t 12 -i in.webm -an -vf scale=854:-2 -c:v libx264 -pix_fmt yuv420p -crf 27 -movflags +faststart clip.mp4`. An animated GIF also works as an ordinary `image`.

**Picture rights:** this repo is public, so only add pictures you may share: public domain or freely licensed (Wikimedia Commons is the best source; old paintings are usually public domain). Keep each picture's credit on its card and in a `CREDITS.md` next to the files. Pictures you can't share go in `media/private/`, which git ignores: they work on your computer but are never published. Resize pictures to about 1400 px on the long side (on a Mac: `sips -Z 1400 picture.jpg`) so the page stays quick.

## Voice notes

People you invite can record short spoken notes on the site itself: about a step, a picture, or a place on the map. Once you approve a note, everyone using the map sees a 🔊 button for it in the caption or under the picture, and a 🔊 badge on the place (click it to listen). **A** plays the step's note; a bar above the controls shows what is playing and stops it.

**The recordings are not in this repo.** They are kept online by a small voice server (`server/`: a Cloudflare Worker, with the audio in R2 storage and the list of notes in a D1 database). The maps ask it which notes they have. With no internet, or before the server is set up, the maps play as before, without voices.

**Who can record.** On `admin.html` you make an **invite link** for one person: the name to credit, the maps they may record on (or all maps), and how many days it works. They open the link once; a 🎙 button then appears in the bar on those maps. They choose what the note is about, record, listen, and send. Nothing they send plays until you approve it. You can switch a link off at any time, and the server only keeps a fingerprint of each link, so a lost link can't be shown again (make a new one).

**Family-only notes.** On the admin page, *Approve for family only* keeps a note off the public site: it plays only on a browser that opened a link with *can hear family-only notes* ticked (make one with *can record* unticked for the home laptop). Use this for the children's own voices.

**Approving.** `admin.html` lists notes waiting for approval with a player, who recorded them, and any note to you. Approve for everyone, approve for family only, change the credit, take a note off the maps, or delete it (it asks twice; deleting removes the audio too).

What a note is about is saved as `step:3` (the third step: give a step an `id` if you might reorder steps later), `marker:Mocha` (a marker's `at` name; a marker can set `voice: 'mocha-port'` to choose its own key) or `card:mocha` (a picture's id in the media list).

### Setting up the voice server (once)

You need a free Cloudflare account. Then, in a terminal:

```
cd server
npm install
npx wrangler login                        # opens the browser to sign in to Cloudflare
npx wrangler r2 bucket create map-voices  # R2 may ask you to switch it on in the dashboard first
npx wrangler d1 create map-voices         # copy the database_id it prints into wrangler.toml
npm run init-remote                       # makes the tables
npx wrangler secret put ADMIN_KEY         # type a long random key and keep it in your password manager
npm run deploy                            # prints the server's address, https://map-voices.….workers.dev
```

Put that address in `js/voices-config.js` (`Atlas.voiceServer = 'https://map-voices.….workers.dev';`), commit and push. Then open `admin.html` on the live site, paste the admin key, and make the first invite link. If the site moves to another address, add it to `ALLOWED_ORIGINS` in `wrangler.toml` and deploy again. Cloudflare's free allowance (10 GB of storage; a minute of voice is about 0.5 MB) is far more than this needs.

**Trying it on your computer:** put `ADMIN_KEY=some-local-test-key` in `server/.dev.vars` (git ignores it), run `npm run init-local` and `npm run dev` in `server/`, serve the site on port 8000, and in the browser console run `localStorage.setItem('map-voices:server', 'http://127.0.0.1:8795')`.

**Recording needs** a browser with a microphone (Chrome, Edge, Safari or Firefox) and the live https site or localhost; it can't record from a copy opened from disk.

## Historical borders

`history.year` must be one of the years in a history pack. The current pack, `data/history-south-asia.js`, covers **1500, 1530, 1600, 1650, 1700, 1715, 1783 and 1800**, from Persia to Burma. A step's `year` can be anything; when it differs from the borders' year, the caption box says which borders are shown. Colour regions by their name (`'Mughal Empire'`) or by their ruler (`'British East India Company'`); a wrong name brings up a message listing that year's names.

These borders come from [historical-basemaps](https://github.com/aourednik/historical-basemaps) (GPL-3.0). They are approximate, and some regions have odd names (1783 has an East India Company territory called "India"; rename it with `names`). Check them against a book before you teach from them.

## Rebuilding the data

The data packs in `data/` are already built. To add history years or a new region, edit `HISTORY` in `tools/build-data.mjs`, then:

```
npm install          # once
npm run build-data   # downloads into .cache/raw (≈70 MB, skipped if already there), writes data/*.js
```

Add a `<script>` line for any new pack in `index.html`. The base map uses Natural Earth's India point-of-view edition, with Jammu and Kashmir and Ladakh completed to the official boundary.

The relief (`data/relief.js`) has its own build, which downloads about 15 MB of elevation tiles:

```
npm run build-relief
```

It covers 60°E–100°E and 5°N–40°N. To cover more, change `BBOX` in `tools/build-relief.mjs`. The colours stop at the borders of India, Pakistan, Nepal, Bhutan, Bangladesh and Sri Lanka; the land around them gets the shading only.

**Why the relief is light on the computer:** it is not a 3D model. The build turns the heights into two small grey pictures (heights and hillshade). When a map with `relief` opens, the player bends them into the map's projection once (about half a second) and from then on zooms them like any picture. Maps without `relief` never load them.

## How it is built

`js/player.js` is the engine (D3 v7 and topojson, both kept in `vendor/`). Geography is projected once and zoomed with an SVG transform, so moving around stays smooth. Text, arrows and markers are redrawn in screen pixels on every frame, so they stay the same size at any zoom. A projection change (Mercator → Equal Earth) morphs through a simplified copy of the map. For debugging, open the browser console and use `MapPlayer.go(3)` or `MapPlayer.state`. Voice notes are `js/voices.js` (playing and recording), `js/admin.js` (the admin page) and `server/` (the voice server).

## Licence and credits

This project is licensed under the **GNU GPL v3** (see `LICENSE`), because it includes data derived from a GPL-3.0 dataset. You may use, change and share it, including your own scenarios, as long as what you share stays under the same licence.

- Historical borders: [aourednik/historical-basemaps](https://github.com/aourednik/historical-basemaps), GPL-3.0. Approximate.
- Modern countries, states and rivers: [Natural Earth](https://www.naturalearthdata.com/), public domain (India point-of-view edition).
- Pictures in `media/`: public domain or free licences, credited on each card and in each folder's `CREDITS.md`.
- Libraries in `vendor/`: [D3](https://d3js.org) and [topojson-client](https://github.com/topojson/topojson-client) by Mike Bostock, ISC licence.
- Relief: [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (Mapzen), made from SRTM, GMTED2010, ETOPO1 and other open sources ([attribution](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)).
