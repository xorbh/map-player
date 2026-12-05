# Walk the Map

A full-screen map for the projector. Each map is a **scenario**: a list of steps you click through while you teach. A step can zoom, colour countries or states, show historical borders, draw arrows, drop markers and show a caption.

**Try it online:** https://walkthemap.app/

It needs the internet: the maps come from the map server (see "Maps on the server"). Press **F** for full screen and **M** to choose a map.

## Keys

| Key | What it does |
|---|---|
| → · Space · PgDn | Next: the step's next picture in the side panel if there is one, then the next step (a presentation clicker works too) |
| ← · PgUp | Back: the previous picture, then the previous step |
| P | Play the steps on their own |
| A · Shift+A | Play or pause the step's voice note · switch notes playing by themselves off or on (see Voice notes) |
| M | Choose a map (then / to search the maps and their steps) |
| T · B | Meanwhile: what other maps show at the same time (or click the clock by the year) · come back after a jump |
| F | Full screen |
| L | Hide or show the names (quiz mode) |
| S | Change the look: **atlas**, **night**, **trace** (black outlines on white, for tracing the wall map) |
| G · R | Latitude/longitude grid · rivers |
| C · N | Hide the caption · show parent notes |
| V · ↑ ↓ · Z | Picture panel: hide/show · previous/next picture · full screen |
| 0 | Clear clicked names and fly back to the step's view |
| Click | Show a country's or state's name |
| Drag, scroll | Move and zoom by hand; the next step flies back |

The address bar remembers the map and step (for example `walkthemap.app/coffee/seven-beans`), so you can bookmark a starting point or send someone straight to a step, and a chat shows a card for the link (see "Sharing a map"). Older links still work and are rewritten: `#coffee/seven-beans`, a step number (`#mughal-empire/3`) and the old share pages (`/share/coffee/#seven-beans`).

## The maps so far

| Scenario | What it shows |
|---|---|
| India: states and neighbours | Every state and union territory, a quiz step, the neighbours and their capitals |
| India: the shape of the land | A relief map coloured by height: the Himalayas, plains, desert, plateau, coasts and islands |
| How India got its states | From the 1947 patchwork of provinces and princely states to the states drawn by language, and the 28 states and 8 union territories of today |
| India: what grows where | Kharif, rabi and zaid, then the states that grow rice, wheat, millets, pulses, sugarcane, oilseeds, cotton, jute, tea, coffee and spices. Contributed by Sam |
| Big Wall Map: world outline to trace | Black outlines to trace onto paper, then the Equator, Tropics and key lines |
| Greenland, India and the true size of Africa | Why flat maps lie: Mercator vs Equal Earth, with countries slid to compare sizes |
| India's Earth address | Latitude and longitude, the Tropic of Cancer's 8 states, why IST is UTC+5:30 |
| Rivers that cross borders | Where the Indus, Brahmaputra and Ganga begin, the Indus Waters Treaty, the delta, upstream and downstream |
| The monsoon: winds that bring the rain | Hot land and cool sea, the south-west monsoon's two branches, its march across India, the winter wind, sailing with it |
| Day and night, time zones and seasons | The Earth's real shadow: a day's spin, sunrise across India, IST, 24 time zones, the date line, June and December, right now |
| India's journey north | How India broke away from Gondwana, raced across the ocean over the Deccan Traps hot spot and crashed into Asia to raise the Himalayas |
| Deserts of the world | Why deserts sit by the Tropics; the Sahara, Thar, Namib, Atacama, Gobi, Ladakh and Antarctica; living with little water |
| The Indus Valley cities | Harappa, Mohenjo-daro, Dholavira and Lothal: planned cities, an unread script, ships to Mesopotamia, how they were found again |
| The Mauryas and Ashoka's edicts | Chandragupta, the Kalinga war, Ashoka's words carved across India, and how Prinsep read them again |
| How ideas travelled | Buddhism to Sri Lanka, China, Korea and Japan; Xuanzang; Borobudur and Angkor Wat; the Chola navy in 1025 |
| The Silk Road, Indian numbers and the Gulf | Silk and pepper between China, India and Rome; zero's journey to Europe; Indians in the Gulf today; dhows |
| Vijayanagara and the Deccan | The City of Victory on the Tungabhadra, the Deccan Sultanates, horses by sea, Talikota and Hampi today |
| The Mughal Empire, 1526–1857 | From Babur at Panipat to the last emperor's exile, on historical borders |
| Humayun's long road back, 1540–1556 | Thrown out by Sher Shah, across the Thar with two camels of books, Akbar born at Umerkot, the forgotten diamonds, help from Persia, Kabul, and Delhi won back; after the podcast *Empire*, episode 208 |
| Shivaji and the Maratha forts | Shivaji's hill forts, the war with Aurangzeb, the Peshwas, Panipat 1761 and the fall in 1818 |
| Europeans arrive by sea, 1498–1961 | Pepper and Vasco da Gama; Portuguese, Dutch, English, Danish and French trading towns; Plassey; the last enclaves |
| India's railways | From the first train out of Bombay in 1853 to the hill railways, Partition, the Konkan line, metros and Vande Bharat |
| The road to freedom, 1857–1947 | The 1857 uprising, Champaran, Jallianwala Bagh, the Salt March, Quit India, Netaji, freedom and Partition |
| Storytellers: from painted scrolls to phone screens | How stories were carried before books: Patachitra in Bengal, Phad in Rajasthan, Yakshagana in Karnataka, Kathakali in Kerala; then opera and the curtained stage, the printing press, films, television and YouTube. Contributed by Sneha |
| Coffee: how it came to India | Ethiopia, Yemen and Baba Budan's seven beans; India's coffee goes to Java and the Americas; where it grows, why the hills, Monsooned Malabar, filter coffee. Contributed by Sam |
| Beer: grain, yeast and a long voyage | Barley in the Fertile Crescent, Sumer and Egypt, monks and hops, lager and Pilsen, Pasteur's yeast; India's rice and millet beers, India Pale Ale, the hill breweries, barley farms and how beer is made. Contributed by Challa |
| Make your own map: the building blocks | One page for each ready-made piece: icons and a key, shaded areas, the rocks under India, bars, a journey, a quiz and a zoom, then one page for each animation |

## Sharing a map

Send the address from the address bar. A chat app such as WhatsApp shows a card for it:

```
https://walkthemap.app/coffee               the map's title, "Map by …" if it has a contributor, and the start of its description
https://walkthemap.app/coffee/seven-beans   the step's title with the map's, and the start of the step's caption
```

The chat reads the card from the page without running it, so the site's Worker (`site/worker.js`) writes it into `index.html` for each such address, from the live map in D1 (`site/card.js`). A new or changed map gets its card by itself, including maps written on the server. (A link with `#` can't have a card: a chat never sends the part after `#` to the site.)

The card's picture is `cards/<map-id>.jpg` if there is one, or else the card made from the map's `cover` when it was approved on the site (below), or else the map's `cover`, or else the site's own card (`cards/walkthemap.jpg`). `npm run build-cards` makes the missing pictures from each map's `cover`, or from a screenshot of its first step (`-- coffee` makes one map's again, `-- --pictures` all of them, `-- --site` the site's own). Pictures are kept under 250 KB, since WhatsApp leaves out larger ones; `npm run check` fails on a larger one and warns about a map with none. A chat app keeps the first card it saw for a link for some days, so a changed card may take a while to show (add `?v=2` to the link to see it fresh).

A map's id is its address, so a map can't be called after a part of the site (`admin`, `make`, `cards`, …): `RESERVED_IDS` in `server/src/map-check.js` lists them, and `npm run check` fails if the site publishes a top-level file or folder that isn't on that list.

## Making a new scenario

1. Copy a file in `scenarios/` (the Mughal one shows almost everything) and give it a new `id`.
2. Add its file name to `scenarios/order.txt`, where it should be in the list of maps (above `links.js`).
3. Give **every step an `id`** too: a few lower-case words joined by dashes, different from the map's other steps (`id: 'seven-beans'`). Links and the address bar use them. `npm run add-ids` writes any that are missing, made from the step titles; once a step has an id, keep it even if you change the title.
4. `npm run maps-d1 -- push --local` and reload the page on your computer (see "Maps on the server": the local test server must be running). If a name is misspelt, a red message at the top says so and lists the names that do exist.
5. Run `node tools/check-names.mjs scenarios/your-file.js` to check every place, country, state, river and historical region name at once, without a browser. Then run `npm run check`. It fails if a map or step has no id, a map file is missing from `scenarios/order.txt`, or a Meanwhile link points nowhere. The same check runs before every commit (`npm install` turns it on) and stops the commit until it passes.
6. Run `npm run build-cards -- your-map-id` to make the picture for its card in chats (see "Sharing a map").
7. Commit, then `npm run maps-d1 -- push --remote` to put it on the live site.

Each step **inherits** everything from the step before, so you only write what changes. `title`, `caption` and `notes` belong to their own step only. Arrows, markers and labels **add up** from step to step (earlier ones fade a little); write `clear: true` in a step to start them afresh.

```js
Atlas.addScenario({
  id: 'silk-road',                  // used in the address bar and in links
  title: 'The Silk Road',
  group: 'History',               // heading in the menu
  starter: true,                 // optional: on the short "Start here" shelf the menu opens with; "More maps" adds the rest six at a time
  color: 'gold',                    // optional: this map's colour in Meanwhile lists
  description: 'One line for the menu.',
  contributor: { name: 'Sam', photo: 'media/coffee/contributor-sam.jpg' },  // optional: shown on the menu card and quietly at the top of the map
  cover: 'media/silk-road/cover.jpg',  // optional: a picture at the top of the menu card (16:9); on a map made on the site, also its card in chats
  projection: 'equalEarth',         // equalEarth (true sizes) · mercator · naturalEarth · equirectangular
  center: 80,                       // longitude at the middle of the world map (0 = Greenwich)
  steps: [
    {
      id: 'step-title',             // required: unique in this map, never changed once linked to
      year: 100,                    // big number in the caption box (optional)
      title: 'Step title',
      caption: 'Text for the kids. <b>Bold</b> shows in the accent colour.',
      notes: 'For the parent. Press N to see it.',

      view: { bbox: [40, 5, 120, 50] },   // [west, south, east, north]
      // or: view: 'world' · { countries: 'India' } · { countries: ['India', 'China'] } · { center: 'Delhi', zoom: 6 }

      countries: { India: 'saffron', China: 'red' },   // colour countries (false: leave one plain inside a coloured continent)
      states: { Kerala: 'green' },                     // colour Indian states
      continents: { Africa: 'green' },
      deserts: { 'Thar Desert': 'sand' },              // shade deserts (true: all of them); names: check-names.mjs --deserts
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
      // icon: an emoji, or a picture file: a .png or .svg icon ('media/rocks-and-gems/icon-fire.png', square, see-through
      // background) or a .jpg photo, shown as a small framed picture; iconSize sets its width (in label heights);
      // nudge: [right, down] moves a marker off its spot, with a thin line back, where two would overlap
      arrows: [{ from: "Xi'an", via: ['Samarkand', 'Baghdad'], to: 'Istanbul', label: 'silk', token: '🐫', color: 'gold' }],
      night: { date: 'Jun 21', ist: 12 },   // the Earth's shadow for a date and a time in India (or utc: 6.5, or 'now')
      labels: [{ at: 'Indian Ocean', text: 'Indian Ocean', style: 'ocean' },
               { at: [80.9, 30.1], text: 'Himalayas', style: 'range', angle: 22 }],   // styles: ocean · continent · range · region

      history: { year: 1600, colors: { 'Mughal Empire': 'red' }, names: { 'Mughal Empire': 'Mughals' } },
      ghosts: [{ country: 'Greenland', to: [80, 23], turn: 0, label: 'Greenland' }],  // true-size outline slid across the globe;
                                    // from: [lon, lat] and fromTurn: start where an earlier step left it, instead of at home;
                                    // opacity: 0.9 hides the land under it (default 0.55);
                                    // ghosts stay on later steps (even with clear: true) until a step has  ghosts: []
      relief: true,                 // land coloured by height and shaded (South Asia only); 'shade' for shading only

      style: 'night',               // atlas · night · trace
      duration: 8,                  // seconds on this step when playing with P
    },
  ],
});
```

**Colours:** `saffron`, `red`, `green`, `blue`, `purple`, `teal`, `brown`, `pink`, `gold`, `grey`, `sand`, or any CSS colour such as `'#2a9d8f'`.

**Places:** `at`, `from`, `to` and `via` take `[longitude, latitude]` (east and north positive), a name from `js/places.js`, or a country or state name. Add places you use often to `js/places.js`.

**Arrows:** `curve` bends a two-point arrow (default 0.18, 0 is straight, negative bends the other way). `labelAt` (0–1) moves the label along it. `token` is an emoji that rides on the arrowhead. `flow: true` keeps the dashes moving once it is drawn (for winds and currents), `dash: true` draws it dashed, `head: false` leaves off the head, `after: 2` waits two seconds before drawing and `seconds: 4` takes four seconds to draw (or `delay` and `duration` in milliseconds).

**Day and night:** `night: { date: 'Mar 20', ist: 6 }` shades the night side of the Earth and puts a ☀ where the Sun is overhead; the caption shows the date and time. Moving to the next step runs the clock forward to the new time, and `turns: 1` adds a whole day's spin (`seconds` sets how long it takes). `night: 'now'` uses the computer's clock. A marker with `clock: 5.5` (hours from UTC) shows the local time next to its name.

**Names** follow Natural Earth's spelling: `United States`, `Republic of Korea`, `Democratic Republic of the Congo`, `Côte d'Ivoire`. States use full names, such as `Jammu and Kashmir` and `Andaman and Nicobar`.

**Deserts** are Natural Earth's outlines of about 55 deserts (`node tools/check-names.mjs --deserts` lists them). Their edges are rough, as deserts' are: the Sahara takes in much of the Sahel, and there is no outline for the Rann of Kutch, Ladakh or Antarctica. A step under `relief: true` shows the Thar green, because green there means low land; use `relief: 'shade'` with the desert shading instead.

## Building blocks

Ready-made pieces for building a map quickly. The map **Make your own map: the building blocks** (`scenarios/building-blocks.js`) shows each one on its own page, with the lines that made it in the notes (press N).

**Tools** for map makers, described in [`tools/README.md`](tools/README.md): `npm run preview -- map/step` takes a picture of a step without opening the browser, `npm run find-place -- Bhedaghat` finds coordinates, `npm run find-media -- taj` finds pictures to reuse, and `npm run check` lists everything it looks for (pictures and their credits, icons, routes, dated steps in order).

**Icon library.** `icon: 'rock.fire'` names a picture by what it means, so every map draws the same idea the same way. There are about 170, from `crop.rice` to `history.treaty`; open `icons/index.html` to browse them and click an id to copy it. They live in `data/icons.js` (pictures in `icons/`, credits in `icons/CREDITS.md`). An icon can still be an emoji or a picture file.

**Key.** `key: true` puts a key in the top corner listing the page's library icons, shaded areas and rock colours. Write it by hand with `key: [{ icon: 'rock.fire', label: 'fire rock' }, { color: 'green', label: 'forest' }]`, or `{ title: 'Crops', items: [...] }`. `key: null` takes it away.

**Shaded areas.**

```js
areas: [
  { states: ['Assam', 'Meghalaya'], color: 'green', label: 'Seven Sisters' },
  { countries: ['Nepal', 'Bhutan'], color: 'purple' },
  { polygon: [[69.6, 25], [69.9, 28.2], [72.3, 29.6], [74.6, 29.2]], color: 'sand', label: 'Thar', dashed: true, opacity: 0.5 },
],
```

A label sits in the middle of its shape (`labelAt: [lon, lat]` moves it). `areas: null` clears them.

**What the ground is made of.** `geology: true` shades South Asia by rock: fire rock, water rock, squeezed rock and young river mud and sand (`data/GEOLOGY.md` says where the data comes from). `geology: { mud: false, fire: 'orange' }` leaves out a kind or changes a colour. The data is fetched only when a step asks for it.

**Bars on the map.** `bars: { values: { Rajasthan: 342, Maharashtra: 308 }, unit: 'k km²', color: 'gold' }` stands a bar on each state, country or place, scaled to the biggest (`height` sets the tallest bar in label heights, `max` fixes the scale). `bars: null` clears them.

**Photos as pins, and pins that keep apart.** A marker's `icon` can be a `.jpg` photo, shown as a small framed picture. Picture icons that would overlap move apart by themselves, with a thin line back to their place (`declutter: true` does it for emoji too, `declutter: false` turns it off; a marker's `nudge: [right, down]` places one by hand).

**Routes.** `arrows: [{ route: 'silk-road' }]` draws a named route from `data/routes.js` (Silk Road, Xuanzang, Vasco da Gama, the monsoon branches and sailing winds, the Chola fleet, the Salt March and more). The arrow's own keys win: `{ route: 'silk-road', color: 'red' }`.

**Quiz.** `quiz: true` on a step hides the names of its icon markers behind a **?** until each is clicked; each one glows until it is answered, and clicks on the map itself do nothing on that page, so a near miss can't show a state's name instead; When the icon itself is the answer, give the marker `ask: 'Hampi'`: it shows that name with a ❓, and its own icon and `label` only when clicked (`{ at: 'Hampi', ask: 'Hampi', icon: 'rock.fire', label: 'Hampi: granite' }`, with `key: true` to list the choices). **0** hides them again. For a quiz on the map's own names, write `quiz: 'names'` with `stateLabels: false` (or `countryLabels: false`): the children click a state or country to see its name, and the one under the mouse is tinted.

**Find it.** `find: { at: 'Hampi' }` on a step asks where a place is, like a small geography guessing game. The children click where they think it is (each click is a new guess in its own colour; click a guess again to take it back). **→** then shows the place, draws a line from every guess and says how far it was ("about 350 km"); **←** hides it again. There are no scores: the answer is the point. Optional: `label`, `icon`, `reveal: 'one more line for the caption'`, `media` (pictures for the answer pin). Leave anything that would give the answer away off these pages (a marker or label on the place, `countryLabels` or `stateLabels` that name it), and keep the step's `media` clue from naming it.

**Pictures from other maps.** A step's or marker's `media` can name another map's picture as `'mughal-empire/taj'`. `npm run find-media -- taj` finds them.

**Kinds of page.** `js/templates.js` makes whole steps for you; put them in the `steps` list with `...`:

```js
steps: [
  ...Atlas.steps.journey({ id: 'salt-march', title: 'The Salt March', color: 'saffron', token: '🚶',
    stops: [{ at: 'Sabarmati Ashram', label: 'Sabarmati' }, { id: 'dandi', at: 'Dandi', label: 'Dandi', title: 'At the sea' }] }),
  ...Atlas.steps.quiz({ id: 'rock-quiz', title: 'Which rock?', markers: [...], key: true }),
  ...Atlas.steps.find({ id: 'find-hampi', view: { countries: 'India' }, places: [{ at: 'Hampi', reveal: 'The capital of Vijayanagara.' }, { id: 'find-agra', at: 'Agra' }] }),
  ...Atlas.steps.zoomIn({ id: 'zoom-world', ids: ['zoom-world', 'zoom-india', 'zoom-hampi'], at: 'Hampi', titles: [...], zooms: [6, 25] }),
  ...Atlas.steps.thenAndNow({ id: 'bengal', then: { year: 1880, history: { colors: {...} } }, now: { states: {...} } }),
]
```

Give every stop and step an `id`, as for steps written by hand.

## Animations

Everything that moves on a map, by what a child would call it, with the line that asks for it. Each one has a page at the end of **Make your own map: the building blocks**. Press ← then → to see a page's animation again, and **P** to play a whole map.

| Say | What you see | Write |
|---|---|---|
| **Draw a route** | An arrow draws itself from one place to the next | `arrows: [{ from: 'Lisbon', to: 'Kozhikode' }]`, or a named one: `{ route: 'vasco-da-gama' }` |
| **Something travels along it** | A boat, camel or walker rides on the arrow's tip | `token: '⛵'` on the arrow |
| **Slower, faster, later** | Take longer to draw, or wait before starting | `seconds: 6`, `after: 2` on an arrow |
| **Wind or water that keeps flowing** | The arrow's dashes keep moving | `flow: true` on the arrow |
| **One after another** | Pins pop in one at a time | `after: 1`, `after: 2`… on each marker |
| **Fly to a place** | The map glides from one view to the next | a new `view` on the next page (`{ center: 'Hampi', zoom: 25 }`), or `...Atlas.steps.zoomIn({...})` |
| **A journey, stop by stop** | A pin at the start, then an arrow to each stop, page by page | `...Atlas.steps.journey({ stops: [...] })` |
| **Change the shape of the map** | The whole map bends from one shape into another | `projection: 'mercator'` on one page, `projection: 'equalEarth'` on the next |
| **Slide a country to compare** | A true-size outline glides across the globe | `ghosts: [{ country: 'Greenland', to: [80, 23] }]` (`ghosts: []` takes it away) |
| **Day and night** | The Earth's shadow; the clock runs on to the next page's time | `night: { date: 'Mar 20', ist: 12 }` |
| **A whole day goes by** | The Earth spins once | `night: { date: 'Mar 20', ist: 12, turns: 1, seconds: 10 }` |
| **Borders change over time** | One year's borders fade into another's | `history: { year: 1600 }` on one page, `history: { year: 1700 }` on the next |
| **Bars grow** | Bars rise from the ground | `bars: { values: {...} }` (always) |
| **Play the map** | Pages turn by themselves | press **P**; `duration: 8` keeps a page up for 8 seconds |

## Meanwhile: linking maps in time

A step can show what other maps were showing at the same time. When there is something, a clock with a count appears next to the step's year; press **T** (or click it) and a list opens on the left. Pick one and the player jumps to that step of the other map; **B** (or the button at the top left) comes back.

The list has two parts:

- **Links you write**, with one line to say why they belong together. They live in `scenarios/links.js`, all in one place, and each one shows on **both** steps:

  ```js
  Atlas.addLinks([
    { a: 'coffee/seven-beans', b: 'mughal-empire/aurangzeb', note: 'Who was emperor when the seven beans arrived?' },
  ]);
  ```

  A step is named by its map's id and its own id. `noteB` gives different words when the link is seen from step `b`.
- **Also around this time**: steps of other maps the player matches by year, nearest first (up to two per map and five in all). It reads the `year` the step shows (or inherits): `1700`, `'c. 1670'`, `'1696–1720s'`, `'1500s–1600s'`, `'c. 450 BCE'`, `'1st century'`. 'Today' and dates like `'1 June'` are not matched. A step can give its years with `when: 1670` or `when: [1858, 1947]`, or stay out of the matching with `meanwhile: false`. Steps count as "around this time" within 25 years after 1500, 50 years before that, and 100 years BCE.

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

People you invite can record short spoken notes on the site itself: about a step, a picture, or a place on the map. Once you approve a note, everyone using the map sees a red **Hear …** button for it in the caption or under the picture, and a red speaker badge on the place (click it to listen). A step's note also plays by itself when the step opens, after a soft ting-tong; **Shift+A** switches that off or on, and the browser remembers the choice. **A** plays or pauses the step's note; a bar above the controls shows what is playing and stops it. With **P** (play through), a page waits for its note to finish before turning. The first step of a visit stays quiet until someone presses a key or clicks, because browsers don't let a page make sound before that.

**The recordings are not in this repo.** They are kept online by a small voice server (`server/`: a Cloudflare Worker, with the audio in R2 storage and the list of notes in a D1 database). The maps ask it which notes they have. With no internet, or before the server is set up, the maps play as before, without voices.

**Who can record.** On `admin.html` you make an **invite link** for one person: the name to credit, the maps they may record on (or all maps), and how many days it works. They open the link once; a 🎙 button then appears in the bar on those maps. They choose what the note is about, record, listen, and send. Nothing they send plays until you approve it. You can switch a link off at any time, and the server only keeps a fingerprint of each link, so a lost link can't be shown again (make a new one).

**Signing in.** People you know by email don't need a link. Once Cloudflare Access is set up (below), **Sign in** shows at the top of the **?** page and on `admin.html`. Cloudflare sends a code to their email and lets in only the emails on your list. Someone signed in can record on any map and hear family-only notes; their notes still wait for your approval, credited with the first part of their email (change the credit when you approve). Only emails you list as admins (`ADMIN_EMAILS`) open `admin.html`: signing in is the only way in, as the live server has no admin key. A sign-in lasts a week on a browser, and Cloudflare remembers the person for as long as you set, so renewing is one click. A child with no email uses a browser a grown-up signed in on.

**Faces on the list of maps.** The list of maps opens with a row of round faces, one for each person or source with voice notes: a source shows its icon, a person the picture from their profile (My maps) as it is now, or the first letter of their name. The picture is added by the server (`speakerPictures` in `server/src/index.js`) to notes recorded signed in that still carry the person's own name, so a note the owner credited to someone else doesn't get the owner's picture. A face has a red ring while it has a note this browser has not played. Press a face and that person's newest notes play one after another; each says which map and step it is about, and *See it on the map* opens the map there. A map's card also shows who talks on it. This needs the voice server's `/feed` address: after pulling this change, run `npm run deploy` in `server/` once (nothing in the database changes).

**Family-only notes.** On the admin page, *Approve for family only* keeps a note off the public site: it plays only on a browser that is signed in, or that opened a link with *can hear family-only notes* ticked. Use this for the children's own voices.

**Approving.** `admin.html` is the owner's page, a plain compact tool with a menu down the side: **Overview** (what is waiting, then what happened lately), **To review** (*Maps sent in*, *Voice notes*), **On the site** (*Voice notes live*, *Audio files & sources*), **People** (*Map makers*, *Invite links*) and **How it works**. Each voice note is a row with a play button: approve it for everyone or for family only, change the credit, and under **More** take it off the maps, even out its volume, or delete it (it asks twice; deleting removes the audio too).

**Recordings from elsewhere.** The admin page's *Audio files & sources* section takes a sound file you already have, such as a clip from a podcast, and puts it on a step or a picture (a file named after the step's or picture's id, like `great-bath.mp3`, picks it for you). Say which **source** it comes from: a source has a name, a website and an icon. Its notes then show the icon on their Hear button, the playing bar links to the website, and the list of maps offers *With recordings from …* to show only the maps that have them. Sources, their icons and the files are kept on the voice server, not in this repo. Only add recordings you have permission to use.

**Tidy playing.** When someone records, the browser finds the quiet before and after the speaking and how loud the speaking is. The note is then played without the quiet and at an even volume, so every note sounds about as loud as the others. The recording itself is never changed: only the measurements are kept with it. On the admin page, *skip the quiet and even out the volume* measures an older note, *play as recorded* undoes it, and unticking *Plays by itself when the step opens* keeps one note for the Hear button only. Everyone can switch playing-by-itself off for themselves with the speaker button in the bar.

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
npm run deploy                            # prints the server's address, https://map-voices.….workers.dev
```

Put that address in `js/voices-config.js` (`Atlas.voiceServer = 'https://map-voices.….workers.dev';`), commit and push. Then set up sign-in (below), which is how you open `admin.html`, and make the first invite link. If the site moves to another address, add it to `ALLOWED_ORIGINS` in `wrangler.toml` and deploy again. Cloudflare's free allowance (10 GB of storage; a minute of voice is about 0.5 MB) is far more than this needs.

### Setting up sign-in with Cloudflare Access (once)

Cloudflare Access is free for up to 50 people. It guards one address of the voice server, `/signin`; the rest stays open so the public maps keep playing notes. The server checks Cloudflare's signature on every sign-in, so nobody gets in by going around Access.

1. In the Cloudflare dashboard open **Zero Trust**. The first time, it asks for a team name (your login page becomes `your-team.cloudflareaccess.com`) and a plan: choose Free.
2. **Access → Applications → Add an application → Self-hosted.** Give it a name, keep the session at a day (the server's own pass lasts a week), and for the address use `walkthemap.app` with the path `api/signin` (the site hands `/api` to the voice server). Guard only that path: if Access covers the whole server, the public maps can no longer fetch notes.
3. Add a policy: action **Allow**, include **Emails**, and list each person's email. The one-time code by email is on already; you can add Google as a login method in Zero Trust's settings.
4. Copy the application's **Application Audience (AUD) tag** from its page. Put it and the team domain in `server/wrangler.toml` (`ACCESS_AUD`, `ACCESS_TEAM_DOMAIN = "your-team.cloudflareaccess.com"`). Neither is a secret.
5. In `server/`:

```
npx wrangler secret put SESSION_SECRET    # a long random text; the server signs each sign-in with it
npx wrangler secret put ADMIN_EMAILS      # your email (more than one with commas): who may use admin.html
npm run deploy
```

To take someone off, remove their email from the Access policy: they can't sign in again, and a browser they already signed in on stops within a week. To sign everyone out at once, set a new `SESSION_SECRET`. Emails stay out of this repo: they are in Cloudflare and in the secret. Sign-in works on the live site and on localhost, not from a copy opened from disk.

Done for walkthemap.app on 5 Dec 2026: Zero Trust team `xorworks` (Free plan), application **Walk the Map sign-in** on `walkthemap.app/api/signin`, policy **Walk the Map writers** (add people's emails there). Don't set an `ADMIN_KEY` secret on the live server: a key would open it without Access.

**Trying it on your computer:** Access can't sign anyone in there, so `admin.html` on this computer shows a **Test key** field instead: put `ADMIN_KEY=some-local-test-key` in `server/.dev.vars` (git ignores it) and use `npm run dev-site`. For the older setup, run `npm run init-local` and `npm run dev` in `server/`, serve the site on port 8000 (`python3 -m http.server`), and in the browser console run `localStorage.setItem('map-voices:server', 'http://127.0.0.1:8795')`. Maps on port 8000 need `?server=live` (only `npm run dev-site` has the local maps).

**Recording needs** a browser with a microphone (Chrome, Edge, Safari or Firefox) and the live https site or localhost; it can't record from a copy opened from disk.

## Maps on the server

**The site gets its maps from the map server**, the same Cloudflare Worker as the voice notes (`server/`), which keeps them in its D1 database. The page loads no map files. This lets people make and send in maps without pull requests: signed-in people write, preview and send in maps through the MCP server (below), and the owner approves them.

**For now the files in `scenarios/` are still where maps are written**, and `npm run maps-d1` copies them to the server. `scenarios/order.txt` lists the files in the order of the list of maps. Maps can also be written on the server, through the MCP server (below); later the files go and the server is the only copy.

**Trying a map on your computer.** `npm run dev-site` runs the whole site on your computer at **http://127.0.0.1:8790**, with its own `/api` over a **local test database**, not the live one. So a change is seen locally first:

```
npm install && (cd server && npm install)   # once
npm run dev-site                             # once per session (keep it running): http://127.0.0.1:8790
npm run maps-d1 -- sync                      # once in a while: copy the live maps into the local database
# … edit scenarios/your-map.js …
npm run maps-d1 -- push --local              # reload the page, or: npm run preview -- your-map/a-step
npm run maps-d1 -- push --remote             # happy with it: now it is on the live site
npm run maps-d1 -- verify                    # the live server serves exactly what the files say
```

`push` only gives a map a new version when it changed, so it is safe to run any time. It leaves alone a map whose live version was written on the server and approved since: `npm run maps-d1 -- pull coffee` writes that version into `scenarios/coffee.js` first (`--force` replaces a file that is there; its comments and `Atlas.steps` calls become plain steps, so look at `git diff`), or `push --force` puts the files' version back. Name maps to push only those (`push --remote coffee beer`); `--dry-run` writes the SQL without running it. Add `?server=live` to a local address (or `--live` to `npm run preview`) to see the live maps instead. `index.html` opened from disk has no map server, and says so.

**How a map is kept.** `server/schema.sql` ("Maps") splits each map into rows: the map (`maps`), its steps (`map_steps`, with the years each step is about as numbers, so steps from the same time can be found across maps), its pictures (`map_media`), the places it adds (`map_places`) and the Meanwhile links (`map_links`). A field that has a column (a title, a caption, a picture's credit) goes there; everything else stays in the row's JSON, so a map comes back exactly as it went in. Every change also keeps the whole map in `map_versions` (live and retired now, and later drafts waiting for approval). `server/src/maps.js` does the splitting and the putting back together.

**What the server serves** (anyone may read the live maps, like the approved voice notes):

- `GET /atlas`: every live map, the places they add and the links, in one answer. This is what the player loads.
- `GET /maps`: the list of maps, without steps.
- `GET /maps/<id>`: one map, with the places it adds.

**Writing maps on the server.** Anyone who signs in (Cloudflare Access) can write a draft, have it checked and send it in. The owner approves it or turns it down under **Maps sent in** in `admin.html`. A draft is a row of `map_versions` (`draft`, `submitted`, `rejected`, then `live` and `retired`), so a map's whole history is in one place. `server/src/map-drafts.js` has the routes:

- `POST /drafts/check` with `{ map, places }` checks a map without saving it.
- `GET /drafts`: my maps, whatever their state. `POST /drafts` with `{ map, places, note }` saves a new draft and says what the check found. `GET`, `PUT` and `DELETE /drafts/<map>/<version>` read, change or throw one away. `POST /drafts/<map>/<version>/submit` sends it in, which needs no errors.
- `GET /admin/maps/review`: what was sent in, with the live map each would replace. `POST /admin/maps/<map>/<version>` with `{ action: 'approve' | 'reject', note }` decides. Approving checks the map again, then replaces its rows in one batch, so it is all or nothing.

**Seeing a draft on the map.** `https://walkthemap.app/?draft=coffee/8` shows version 8 of `coffee` in place of the live map, with a banner saying it's a draft. Only its writer and the owner can open it: the page asks the map server with the browser's sign-in pass, and offers **Sign in** if there is none. Each map under **Maps sent in** has a **Preview** link. Locally, the test key saved on `admin.html` opens drafts (`js/maps-source.js`).

**The server's check** (`server/src/map-check.js`) runs on every save. It is the same as `npm run check` where they overlap, plus what a map from outside needs:

- Text keeps only `<b>`, `<i>`, `<em>`, `<strong>` and `<br>`. The player shows captions, titles and credits as HTML, so any other tag is taken out.
- Links must be `http(s)://` addresses.
- A picture must be on the site (`media/…`, `icons/…`, `'other-map/key'`), or added from the web first (`pics/…`, below).
- Every map and step needs an id, and every picture a credit.
- Every name must be known, as `tools/check-names.mjs` checks: places (`js/places.js`, the live maps' places and the map's own), countries, states, rivers and the regions of the year in `history`. Both read `tools/lib/names.mjs`; the server's lists are `server/src/names-data.json`, made by `npm run build-names` (the check fails when it is out of date).
- Places are `[longitude, latitude]`, and a map is at most about 90 KB.

It reads years with `server/src/years.js`, which `npm run check` compares with the player's and the tools' on every year of every map. A database made before 5 Dec 2026 needs `server/migrations/0001-map-review.sql` and `0002-pictures.sql` run once (they are run on the live and local ones).

**Pictures from the web.** Someone signed in gives the address of a picture (`POST /pictures` with `{ url }`, or `add_picture` in the MCP server). The server fetches it, keeps a copy in R2 and a row in `pictures`, and answers with a card for the map's `media` list: `{ image: 'pics/<id>.jpg', title, credit, link }`. Maps name it like any file of the site; the site's Worker hands `walkthemap.app/pics/…` to the map server (`server/src/pictures.js`).

- **From Wikimedia Commons** (a `File:` page, an `upload.wikimedia.org` file, or a Wikipedia page's `#/media/File:…` link) nothing else is needed: Commons gives a copy 1280 px across, and the author, licence and page for the credit. A file kept by one Wikipedia rather than Commons is refused, because it may not be free.
- **From anywhere else** it needs a `credit` that names a free licence (CC BY…, CC0, public domain) and a `link`, and must be at most 4000 px and 5 MB (it isn't resized).
- Only JPEG, PNG, WebP and GIF. Photo details (camera, place taken) are taken out of JPEGs and PNGs. The id is the start of the file's sha256, so a picture added twice is kept once.
- **A new picture is pending until the owner approves a map that uses it.** Until then only its drafts show it: the server writes a pass into the picture's path (`pics/s/<pass>/<id>.jpg`, good for 6 to 12 hours) when a draft is read for the preview or the review, and **Maps sent in** shows the new pictures above the changes. Approving makes them open to everyone. A draft read back with passes in it is saved without them.
- Each person can have 150 pictures that no approved map uses yet. Pictures are never in the repo; `npm run check` accepts `pics/…` in a map pulled from the server.

People's own drawings and photos are uploaded on `my.html` (README, "Map makers"). **Still to do:** clearing out pictures no map uses.

**Card pictures for maps made on the site.** Claude (through the MCP server) helps the maker pick one of the map's pictures as its `cover`, and the server's check warns about a draft without one. When the owner presses **Approve** in `admin.html`, the browser crops the cover to 1200×630 (a tall picture goes whole on a blurred copy of itself), keeps it under 250 KB and sends it to `PUT /admin/maps/<id>/card`; the server keeps it in R2 as `cards/<id>.jpg` and serves it at `/api/cards/<id>.jpg?v=<when it was made>`, and `/maps` and `/maps/<id>` give its address as `card`, which the site's Worker puts on the chat card. It is made in the browser because the server can't shrink pictures on the free Workers plan. **Card pictures for chats** under *Maps sent in* lists the maps made on the site with their cover and card, and **Make card** makes one again. `npm run build-cards -- <map-id>` also makes a card for a map made on the site, from a screenshot of its first step on the live site; it goes in `cards/` with the files and wins over the one made at approval.

## The MCP server

**People write maps by talking to Claude.** The MCP server at **`https://mcp.walkthemap.app/mcp`** gives Claude tools to read the house rules and the format, look at existing maps, find places, pictures and names, check a map, save it as a draft, give a link to see the draft on the map, and send it in. The owner approves it under **Maps sent in** in `admin.html`, and then it is live.

**Adding it to Claude.** In Claude Code: `claude mcp add --transport http walkthemap https://mcp.walkthemap.app/mcp`, then `/mcp` to sign in. In claude.ai or the Claude app: **Settings → Connectors → Add custom connector**, with the same address. Either way a Cloudflare Access page asks for your email and sends a code. Then ask, for example, "make a Walk the Map map about the spice trade".

**Who may use it:** the people in the Access policy **Walk the Map writers**, the same list as signing in on the site. To add someone, add their email there.

**Asking to join, and the steps for newcomers: `make.html`** ("Make your own map" in the list of maps, and in the person button in the bar). It explains how to ask, add the connector, ask Claude for a map, look at the draft and send it in. Someone signed in is on the list already, so for them it leaves out the ask and starts at adding the connector; signed out, the ask offers **Sign in** for those who are. Its form sends `{ name, email, about }` to `POST /access-requests` (`server/src/access-requests.js`, table `access_requests`; a hidden field and four asks an hour from one address keep out floods). The asks wait under **Map makers** in `admin.html`: **Let in** adds the email to the policy, then **Write to them** (an email with the link to `make.html`). **Turn down** deletes the ask. A database made before this needs `server/migrations/0003-access-requests.sql` run once.

**Who can make maps** (*Map makers* in `admin.html`, `server/src/people.js`) is the policy itself, read from Cloudflare each time, with when each person last signed in (on the site or through Claude) and how many maps they have live or in drafts. **Let in** and **Remove** change the policy through the Cloudflare API (an owner's email can't be removed). If the policy is a reusable one it is changed once; if each Access app has its own policy of that name, every copy is changed together. Settings: `ACCESS_POLICY_NAME` and `CF_ACCOUNT_ID` in `server/wrangler.toml`, and the secret `CF_ACCESS_API_TOKEN`, an account API token with **Access: Apps and Policies → Edit** (`npx wrangler secret put CF_ACCESS_API_TOKEN` in `server/`). Without the token the list shows only who has signed in, and people are let in on the Cloudflare dashboard. Sign-ins are noted in the table `people` (`server/migrations/0004-people.sql` for a database made before it). On this computer, `CF_API_BASE` in `server/.dev.vars` can point it at a stand-in for the Cloudflare API.

**Signing in on the site** is the person button in the map's bottom bar: Sign in, or the picture of who is signed in (a red dot when they have news), with **My maps**, Sign out and the way to make a map (`js/voices.js`). A draft's preview has **Send it in**, **Change the words** and **Share a preview** on its banner (`js/maps-source.js`).

**How signing in works.** The Access application **Walk the Map MCP** guards all of `mcp.walkthemap.app`, with **Managed OAuth** on: Access does the OAuth that MCP clients expect (it registers each client and gives it a short-lived token), so the Worker has no sign-in code of its own. Allowed sign-in addresses: localhost and 127.0.0.1 (Claude Code) and `https://claude.ai/api/mcp/auth_callback` and `https://claude.com/api/mcp/auth_callback` (connectors). Access passes each request on with a signed `Cf-Access-Jwt-Assertion`; the Worker hands it to the map server as `Authorization: Bearer a.<jwt>`, and the map server checks the signature and that it was made for this application (`ACCESS_MCP_AUD` in `server/wrangler.toml`, the application's AUD tag). So a person can only see and change their own drafts, as on the site. The Worker has no `workers.dev` address, so Access is the only way in.

**The code** is `mcp/src/index.js` (`mcp/wrangler.jsonc`): MCP over plain HTTP without sessions, talking to the map server through a service binding. The tools are `get_guide`, `list_maps`, `get_map`, `find_media`, `add_picture`, `find_place`, `list_names`, `check_map`, `save_draft`, `my_drafts`, `get_draft`, `preview_link`, `my_pictures`, `my_maps`, `share_preview`, `submit_draft` and `delete_draft`. `get_guide` gives sections of this README (`mcp/src/guide-sections.json`, made by `tools/build-mcp-guide.mjs`; the check fails when it is out of date), so the headings it reads ("Making a new scenario", "Building blocks", "Animations", "Meanwhile: linking maps in time", "Pictures", "Historical borders") should keep their names. The house rules for Claude (children aged about 8–12, no scores in quizzes, …) are at the top of `mcp/src/index.js`.

```
npm run deploy-mcp     # rebuilds the guide from README.md, then deploys
```

**Trying it on your computer:** `npm run dev-mcp` runs the MCP Worker and the map server together on http://127.0.0.1:8791 over the local test database. Access isn't there, so make a stand-in: a small server that serves a public key at `/cdn-cgi/access/certs` and signs tokens with it. Put its address in `server/.dev.vars` as `ACCESS_TEAM_DOMAIN=http://127.0.0.1:8799` with `ACCESS_MCP_AUD=local-mcp-aud`, and send each request with a `Cf-Access-Jwt-Assertion` header signed for that AUD.

Set up for walkthemap.app on 5 Dec 2026.

## Map makers

Everything a map maker has on the site besides the maps (`server/src/creators.js`, tables `profiles`, `map_authors`, `notifications` and `map_stats`; `server/migrations/0005-creators.sql` for a database made before 5 Dec 2026).

- **My maps** (`my.html`, in the person menu): their name, picture and a few words; news about their maps (a red dot in the person menu until they have seen it); their maps on the site, with co-authors and how often each is opened; their drafts, with the owner's note when one came back, **Preview**, **Change the words**, **Send it in**, **Share a preview** and **Throw away**; and **My pictures**.
- **Name and picture.** Each person gets an animal (`icons/twemoji/`, `AVATARS` in `creators.js`) and may choose another, or upload a photo or drawing of their own. The page makes it a 512 px square before sending it; it shows at once, with no approval, while the makers are people the owner knows. The name is used on their voice notes too.
- **Who a map belongs to.** The first draft of a new map id makes its writer the **maker**. The maker adds **co-authors** by email on My maps (the owner can too). Only the map's authors can save versions of it, change or send in one another's drafts, or have them approved; the owner can change any map. The owner's own maps (from the files) have no authors, so only the owner changes them. Throwing away every draft of a map that never went live frees its id. Maps approved before this got their writer as maker.
- **Credit and licence.** When the owner approves a map by someone else that has no `contributor`, the server writes one from the maker's profile: `{ name, photo, licence: 'CC BY 4.0', fromProfile: true }`, and the player shows "Map by … · CC BY 4.0". `fromProfile` makes the credit follow the profile: `/atlas`, `/maps` and `/maps/<id>` put in the maker's name and picture as they are now (`makerCredits` in `creators.js`), so a new picture shows on their maps (and the chat card) within a few minutes, with no new version. A credit written by hand stays as written. `server/migrations/0006-credit-follows-profile.sql` marks credits made before this (run on the live database). `make.html` says that maps sent in are shared under CC BY 4.0. `makers.html` lists everyone with a map on the site and their maps (no emails).
- **News.** Approving or turning down a map tells its writer and authors; being made a co-author tells the co-author. The owner gets an **email** when a map is sent in or someone asks to join, and **Let in** (or adding someone under *Map makers*) emails them a welcome with the way to `make` and `my`. Both go through Cloudflare Email Service on walkthemap.app (Email Routing and Email Sending, switched on 5 Dec 2026): the `send_email` binding `MAIL` and `MAIL_FROM` in `server/wrangler.toml`, and the secret `OWNER_MAIL_TO`, an address verified under Email Routing → Destination addresses (a secret, so it stays out of the repo). On the free Workers plan Cloudflare sends only to verified addresses, so the welcome needs the paid plan; until then admin.html says it couldn't send, and **Write to them** opens the same email in your own mail app. Without the binding no email is sent and `admin.html` still shows everything. **Send a test email** under *How it works* in `admin.html` tries it.
- **Changing words without Claude.** **Change the words** on a draft's preview (`?draft=map/version&edit=1`, `js/draft-edit.js`) edits the map's title and description, each step's title, caption and notes, and each picture's title and caption, and saves only what changed (`POST /drafts/<map>/<version>/text`). For a map on the site, **Change the words** on My maps first starts a draft from it (`POST /drafts/<map>/start`).
- **Sharing a preview.** `POST /drafts/<map>/<version>/share` gives `?draft=map/version&share=…`, which anyone can open for 7 days without signing in (signed with `SESSION_SECRET`; it shows the map, not the notes to the owner).
- **Own pictures.** `POST /pictures/upload` (a form with `file`, `title`, `kind`) takes a drawing or photo, shrunk in the browser to 1600 px with its photo details gone, credited "Drawing by <name>, made for this map · CC BY 4.0" unless they say whose it is and its licence. Like pictures from the web, it is pending until a map using it is approved. `my_pictures` in the MCP server gives the cards to Claude.
- **Voice notes on drafts.** Makers can record on their drafts' previews; admin.html marks such a note *on a draft*. It can only play once the map is on the site.
- **How often maps are opened.** The player sends `POST /seen { map, kind: open | end | note }` when a live map is opened, followed to its last step, or one of its voice notes played (nothing about who; drafts aren't counted). Makers see their maps' numbers on My maps; the owner sees all of them under *How often maps are opened* in `admin.html` (`GET /admin/stats`).

## Historical borders

`history.year` must be one of the years in a history pack. Three packs cover the region from Persia to Burma:

- `data/history-ancient-india.js`: **bc2000, bc1000, bc500, bc323, bc200, bc1, 400, 1000, 1200, 1400** (write BCE years as `year: 'bc323'`)
- `data/history-south-asia.js`: **1500, 1530, 1600, 1650, 1700, 1715, 1783, 1800**
- `data/history-modern-india.js`: **1815, 1880, 1914, 1938, 1945, 1960**

`node tools/check-names.mjs --history 1700` lists the names of the regions in a year's borders. A step's `year` can be anything; when it differs from the borders' year, the caption box says which borders are shown. Colour regions by their name (`'Mughal Empire'`) or by their ruler (`'British East India Company'`); a wrong name brings up a message listing that year's names.

These borders come from [historical-basemaps](https://github.com/aourednik/historical-basemaps) (GPL-3.0). They are approximate, and some regions have odd names (1783 has an East India Company territory called "India"; rename it with `names`). Check them against a book before you teach from them.

**Borders for any year, worldwide.** Add `source: 'cliopatria'` and `history.year` can be any year from 3400 BCE to 2024, anywhere in the world:

```js
history: { year: 1545, source: 'cliopatria', colors: { 'Sur Empire': 'red', 'Mughal Empire': 'green' } }
history: { year: -323, source: 'cliopatria', colors: { '(Macedonian Empire)': 'gold' } }   // 323 BCE (or 'bc323')
```

`colors`, `names`, `others` and `labels` work as above. `node tools/check-names.mjs --cliopatria 1545` lists that year's names; some are in brackets, like `'(Macedonian Empire)'`, and must be written that way. The borders come in nine periods (`data/cliopatria/<first year>.js`, 0.1 to 2.4 MB each). A map fetches only the periods its steps use, when it opens, so other maps load no faster or slower than before. They work offline too.

These come from [Cliopatria](https://github.com/Seshat-Global-History-Databank/cliopatria) (Seshat Global History Databank, CC BY 4.0), simplified. Like the packs above they are approximate and need checking against a book: Cliopatria puts the Mughals in Punjab in 1545, when Humayun was in exile in Persia and his brother held Kabul. For today's borders keep using the normal map, which draws India's boundary as the Survey of India does.

## Rebuilding the data

The data packs in `data/` are already built. To add history years or a new region, edit `HISTORY` in `tools/build-data.mjs`, then:

```
npm install          # once
npm run build-data   # downloads into .cache/raw (≈120 MB with Cliopatria, skipped if already there), writes data/*.js
npm run build-data -- deserts   # only some packs: base, rivers, deserts, history, cliopatria
```

Add a `<script>` line for any new pack in `index.html`. The base map uses Natural Earth's India point-of-view edition, with Jammu and Kashmir and Ladakh completed to the official boundary.

The relief has its own build. It downloads about 260 MB of elevation tiles into `.cache/` (once; they are never published) and writes three levels:

```
npm run build-relief                    # all levels (a few minutes)
npm run build-relief -- --no-detail     # only the overview
```

| Level | Files | Sharpness | Size |
|---|---|---|---|
| Overview | `data/relief.js` | 50 pixels a degree | 1.2 MB |
| Closer | `data/relief-detail/100/*.js`, one per 5° square with land | 100 pixels a degree | 4.3 MB in all |
| Closest | `data/relief-detail/200/*.js` | 200 pixels a degree | 16 MB in all |

It covers 60°E–100°E and 5°N–40°N. To cover more, change `BBOX` in `tools/build-relief.mjs`. The colours stop at the borders of India, Pakistan, Nepal, Bhutan, Bangladesh and Sri Lanka; the land around them gets the shading only.

**Why the relief is light on the computer:** it is not a 3D model. The build turns the heights into small grey pictures (heights and hillshade). When a map with `relief` opens, the player bends the overview into the map's projection once (about half a second) and from then on zooms it like any picture. Maps without `relief` never load any of it.

Zoomed in so far that the overview would be enlarged more than twice, the player waits until the view stops moving, then loads only the squares on screen, at the coarsest level that is sharp enough (the closest level only when 6 squares or fewer cover the view, the closer one up to 12), and bends just the part on screen, once. The sharper picture appears within a second or two; the page is busy for only a fraction of a second of that, and nothing runs while the map moves. The last dozen squares stay in memory, so stepping back and forth does not load them again.

## Hosting

The site is served by Cloudflare: a Worker named `walkthemap` whose files are this folder (`site/wrangler.jsonc`; it is kept in `site/` so that wrangler commands run in `server/` never pick it up). Cloudflare serves the files directly. `site/worker.js` runs for `walkthemap.app/api/…`, which it hands to the voice and map server (`server/`), so the site and its server share one address, and for any address that is not a file: a map's address (`/coffee/seven-beans`) gets `index.html` with the map's card in it (see "Sharing a map"). **`.assetsignore` lists what is never uploaded**: the server, the tools, the map files and `media/private/`. Anything not listed there is public, so keep private things listed.

`npm run deploy-site` uploads the site; with Cloudflare's GitHub connection (below), every push to `main` does it by itself. Old addresses keep working: `index.html#coffee` goes to `/#coffee` and on to `/coffee`, `/share/coffee/` to `/coffee`, and `admin.html` to `/admin`, keeping anything after `?` or `#`.

**Setting it up (once).** In `cloudflare.com` → Workers & Pages → `walkthemap` → Settings:

1. **Builds → Connect** the GitHub repo, branch `main`, deploy command `npx wrangler deploy -c site/wrangler.jsonc` (no build command). Pushes to `main` then publish the site.
2. In the `walkthemap.app` zone's **DNS → Records**, delete the records for `walkthemap.app` and `www` that point at GitHub Pages (A, AAAA or CNAME). Then at once, back in the Worker: **Domains & Routes → Add → Custom domain**: `walkthemap.app`, then `www.walkthemap.app`. Cloudflare makes the new records and the certificate; the site is away for a minute or so in between.

All done on 5 December 2026. The zone also has **Always Use HTTPS** on (SSL/TLS → Edge Certificates) and a redirect rule sending `www.walkthemap.app/…` to `walkthemap.app/…` (Rules → Redirect Rules), and the Cloudflare app on GitHub may see only this repo. GitHub Pages stays switched on with its `CNAME` file only so that old `xorworks.com/map-player/` links still go through GitHub, which sends them on to walkthemap.app.

## How it is built

`js/player.js` is the engine (D3 v7 and topojson, both kept in `vendor/`). Geography is projected once and zoomed with an SVG transform, so moving around stays smooth. Text, arrows and markers are redrawn in screen pixels on every frame, so they stay the same size at any zoom. A projection change (Mercator → Equal Earth) morphs through a simplified copy of the map. For debugging, open the browser console and use `MapPlayer.go(3)` or `MapPlayer.state`. Voice notes are `js/voices.js` (playing and recording), `js/admin.js` (the admin page) and `server/` (the voice server).

## Licence and credits

This project is licensed under the **GNU GPL v3** (see `LICENSE`), because it includes data derived from a GPL-3.0 dataset. You may use, change and share it, including your own scenarios, as long as what you share stays under the same licence.

- Historical borders: [aourednik/historical-basemaps](https://github.com/aourednik/historical-basemaps), GPL-3.0. Approximate.
- Borders for any year (`data/cliopatria/`): [Cliopatria](https://github.com/Seshat-Global-History-Databank/cliopatria), Seshat Global History Databank, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Simplified and split into periods. Approximate.
- Modern countries, states, rivers and deserts: [Natural Earth](https://www.naturalearthdata.com/), public domain (India point-of-view edition).
- Pictures in `media/`: public domain or free licences, credited on each card and in each folder's `CREDITS.md`.
- Libraries in `vendor/`: [D3](https://d3js.org) and [topojson-client](https://github.com/topojson/topojson-client) by Mike Bostock, ISC licence. The base style sheet of `make.html` is [Pico CSS](https://picocss.com), MIT licence; the admin page has only its own, `css/admin.css`.
- Relief: [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (Mapzen), made from SRTM, GMTED2010, ETOPO1 and other open sources ([attribution](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)).
- What the ground is made of (`data/geology.js`): contains information licensed under the [Open Government Licence – Canada](https://open.canada.ca/en/open-government-licence-canada). Geology from Chorlton, L.B., 2007, *Generalized Geology of the World*, Geological Survey of Canada Open File 5529. Simplified; see `data/GEOLOGY.md`.
- Icons in `icons/twemoji/`: [Twemoji](https://github.com/jdecked/twemoji) © Twitter, Inc. and other contributors, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (`icons/CREDITS.md`).
- Coordinates looked up with `npm run find-place` from [GeoNames](https://www.geonames.org), CC BY 4.0, are marked where they are used.
- India's journey north: positions of India, Madagascar, Antarctica and Australia from the plate model of Müller et al. (2019), *Tectonics* 38, computed with the [GPlates Web Service](https://gws.gplates.org) with Africa held still.
