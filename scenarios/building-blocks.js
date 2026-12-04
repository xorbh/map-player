// Building blocks: one page for each ready-made piece a map maker can use. It shows children (and the
// grown-ups or assistants helping them) what they can ask for, and it is the test page for the pieces.
// Each step's notes give the lines that made it.
Atlas.addPlaces({
  'Sabarmati Ashram': [72.58, 23.06], // same as the freedom-struggle map
  'Dandi': [72.80, 20.89],
  // same as the rocks-and-gems map
  'Mahabaleshwar': [73.66, 17.92],
  'Hampi': [76.46, 15.335],
  'Chunar': [82.90, 25.13],
  'Makrana': [74.72, 27.04],
  'Lalbagh Rock': [77.585, 12.948],
});

Atlas.addScenario({
  id: 'building-blocks',
  title: 'Make your own map: the building blocks',
  group: 'Make your own map',
  description: 'Icons and a key, shaded areas, the rocks under India, bars, a journey, a quiz, a Find it game, a zoom, and everything that moves: the pieces to build a map with.',
  projection: 'equalEarth',
  center: 80,
  steps: [
    {
      id: 'icons-and-a-key',
      title: 'Icons and a key',
      caption:
        'Every icon in the <b>icon library</b> means one thing, so every map draws it the same way. ' +
        'The <b>key</b> in the corner lists the icons on the page by itself.',
      view: { countries: 'India', pad: 1.06 },
      showStates: false,
      markers: [
        { at: 'Mahabaleshwar', icon: 'rock.fire', label: 'basalt', side: 'left' },
        { at: 'Hampi', icon: 'rock.fire', label: 'granite', side: 'right' },
        { at: 'Jaisalmer', icon: 'rock.water', label: 'limestone', side: 'left' },
        { at: 'Chunar', icon: 'rock.water', label: 'sandstone', side: 'below' },
        { at: 'Makrana', icon: 'rock.squeezed', label: 'marble', side: 'right' },
        { at: 'Lalbagh Rock', icon: 'rock.squeezed', label: 'gneiss', side: 'right' },
      ],
      key: true,
      notes:
        "A marker's icon can be a library id such as icon: 'rock.fire' (open icons/index.html to browse them), " +
        "an emoji, or a picture file. key: true makes the key from the page's library icons; " +
        "key: [{ icon: 'rock.fire', label: 'fire rock' }, { color: 'green', label: 'forest' }] writes it by hand.",
    },
    {
      id: 'shade-areas',
      title: 'Shade an area',
      caption:
        'Colour a group of states, like the <b>Seven Sisters</b> of the north-east, or draw a rough shape where ' +
        'there is no border to follow, like the sandy heart of the <b>Thar</b>.',
      clear: true,
      showStates: true,
      areas: [
        { states: ['Arunachal Pradesh', 'Assam', 'Meghalaya', 'Manipur', 'Mizoram', 'Nagaland', 'Tripura'], color: 'green', label: 'Seven Sisters' },
        { polygon: [[69.6, 25.0], [69.9, 28.2], [72.3, 29.6], [74.6, 29.2], [74.2, 26.6], [72.4, 24.9]], color: 'sand', label: 'Thar Desert', dashed: true, opacity: 0.5 },
      ],
      key: true,
      notes:
        "areas: [{ states: [...], color: 'green', label: 'Seven Sisters' }, { polygon: [[lon, lat], ...], " +
        "color: 'sand', label: 'Thar Desert', dashed: true }]. countries: [...] works too. A label goes in the middle " +
        'of its shape (labelAt moves it), and key: true lists the areas.',
    },
    {
      id: 'what-the-ground-is-made-of',
      title: 'What the ground is made of',
      caption:
        'Red is <b>fire rock</b>, blue is <b>water rock</b>, purple is <b>squeezed rock</b> and yellow is ' +
        'river mud and sand, too young to be rock yet. Find the <b>Deccan</b> lava and the <b>Ganga</b> plain.',
      areas: null,
      showStates: false,
      geology: true,
      key: true,
      notes:
        'geology: true shades what the ground under South Asia is made of, from a simplified geological map ' +
        "(data/GEOLOGY.md says where it comes from). geology: { mud: false } leaves out a kind; { fire: 'orange' } " +
        'changes a colour. The data is fetched only when a step asks for it.',
    },
    {
      id: 'bars-on-the-map',
      title: 'Bars on the map',
      caption: "India's ten biggest states, by land. <b>Rajasthan</b> is the biggest of all.",
      geology: null,
      showStates: true,
      bars: {
        values: {
          Rajasthan: 342, 'Madhya Pradesh': 308, Maharashtra: 308, 'Uttar Pradesh': 241, Gujarat: 196,
          Karnataka: 192, 'Andhra Pradesh': 163, Odisha: 156, Chhattisgarh: 135, 'Tamil Nadu': 130,
        },
        unit: 'k km²', color: 'gold',
      },
      key: [{ color: 'gold', label: 'thousand square kilometres' }],
      notes:
        "bars: { values: { Rajasthan: 342, ... }, unit: 'k km²', color: 'gold' } puts a bar on each state or " +
        'country (or any place name), scaled to the biggest. height sets the tallest bar, max fixes the scale. ' +
        'Areas from the Census of India, rounded to thousands of square kilometres.',
    },
    ...Atlas.steps.journey({
      id: 'a-journey',
      title: 'A journey',
      caption: 'A journey is a pin at the start, then an arrow to each stop. In 1930 Gandhi set out on foot from ' +
        '<b>Sabarmati Ashram</b>…',
      view: { bbox: [70.5, 19.5, 75, 24.5] },
      color: 'saffron',
      token: '🚶',
      stops: [
        { at: 'Sabarmati Ashram', label: 'Sabarmati Ashram, 12 March 1930' },
        { id: 'journey-dandi', at: 'Dandi', label: 'Dandi, 6 April', title: '…to the sea at Dandi',
          caption: 'After 24 days and about 390 km he reached <b>Dandi</b> and picked up a lump of salt.',
          via: [[72.9, 22.3], [73.0, 21.7]], icon: '🧂' },
      ],
    }).map((st, i) => (i === 0 ? { ...st, bars: null, key: null,
      notes: "...Atlas.steps.journey({ id, title, view, color, token, stops: [{ at, label }, { id, at, label, title, caption }] }) " +
        'makes these steps: the first stop is a pin, each later stop adds an arrow from the one before.' } : st)),
    {
      id: 'a-named-route',
      title: 'A named route',
      caption: "Some journeys are drawn again and again, so they have a name. This is <b>Vasco da Gama</b>'s voyage from Lisbon to India in 1497–98.",
      view: { bbox: [-30, -40, 85, 45] },
      clear: true,
      arrows: [{ route: 'vasco-da-gama' }],
      markers: [{ at: 'Lisbon', side: 'right' }, { at: 'Kozhikode', label: 'Calicut', side: 'right' }],
      notes: "arrows: [{ route: 'vasco-da-gama' }] draws a route from data/routes.js; add your own keys to change it, " +
        "e.g. { route: 'silk-road', color: 'red' }. The other routes: silk-road, xuanzang, buddhism-to-china, " +
        'buddhism-to-sri-lanka, monsoon-sailing-out, monsoon-sailing-home, monsoon-arabian-sea-branch, ' +
        'monsoon-bay-of-bengal-branch, chola-fleet, salt-march.',
    },
    ...Atlas.steps.quiz({
      id: 'a-quiz',
      title: 'A quiz',
      caption: 'Which rock is it? Say it out loud, then <b>click the icon</b> to check. Press <b>0</b> to hide the answers again.',
      view: { countries: 'India', pad: 1.06 },
      markers: [
        { at: 'Mahabaleshwar', icon: 'rock.fire', label: 'basalt', side: 'left' },
        { at: 'Makrana', icon: 'rock.squeezed', label: 'marble', side: 'right' },
        { at: 'Jaisalmer', icon: 'rock.water', label: 'limestone', side: 'left' },
        { at: 'Hampi', icon: 'rock.fire', label: 'granite', side: 'right' },
      ],
      key: true,
      notes: '...Atlas.steps.quiz({ id, title, caption, view, markers, key: true }): the names of markers with an icon ' +
        "stay hidden behind '?' until clicked. Any step can say quiz: true.",
    }),
    ...Atlas.steps.find({
      id: 'find-it',
      view: { bbox: [62, 2, 100, 36] },
      places: [
        {
          at: 'Hampi',
          id: 'find-it',
          caption: '<b>Click</b> where you think it is: one click for each of you. Then press <b>→</b>.',
          reveal: 'The granite boulders of Hampi, in Karnataka.',
          markerMedia: ['rocks-and-gems/hampi'],
          notes: '...Atlas.steps.find({ id, view, places: [{ at, reveal, ... }] }), or find: { at } on any step. ' +
            'Each click drops a guess in its own colour (click it again to take it back). → shows the place and ' +
            'how far each guess was; ← hides it. No scores.',
        },
        {
          at: 'Mount Everest',
          id: 'find-mount-everest',
          title: 'Where is the highest mountain?',
          caption: 'Where is <b>Mount Everest</b>? Click, then <b>→</b>.',
          reveal: 'On the border of Nepal and China (Tibet).',
          view: { bbox: [60, 5, 100, 40] },
        },
      ],
    }),
    ...Atlas.steps.zoomIn({
      id: 'zoom-the-world',
      ids: ['zoom-the-world', 'zoom-south-asia', 'zoom-hampi'],
      at: 'Hampi',
      label: 'Hampi',
      icon: 'rock.fire',
      titles: ['Zoom in: our planet', 'South Asia', 'Hampi'],
      captions: ['Start with the whole Earth…', '…then the country…', '…then the very place: the granite boulders of <b>Hampi</b>.'],
      zooms: [6, 25],
    }),

    // ---- Animations: what moves, and the line that makes it move. ----
    {
      id: 'one-after-another',
      title: 'Animation: one after another',
      caption: 'Pins can pop in one at a time: <b>Delhi</b>, then <b>Mumbai</b>, then <b>Kolkata</b>, then <b>Chennai</b>.',
      view: { countries: 'India', pad: 1.06 },
      clear: true,
      key: null,
      markers: [
        { at: 'Delhi', kind: 'capital', side: 'right' },
        { at: 'Mumbai', side: 'left', after: 1 },
        { at: 'Kolkata', side: 'right', after: 2 },
        { at: 'Chennai', side: 'right', after: 3 },
      ],
      notes: "A marker's after: 2 pops it in 2 seconds after the page opens. Arrows take after: too, and seconds: " +
        'for how long they take to draw. Press ← then → to play it again.',
    },
    {
      id: 'wind-that-keeps-flowing',
      title: 'Animation: wind and water that keep flowing',
      caption: 'Some arrows keep moving after they are drawn, like the <b>monsoon</b> winds blowing in from the sea.',
      view: { bbox: [58, 3, 98, 33] },
      clear: true,
      arrows: [{ route: 'monsoon-arabian-sea-branch' }, { route: 'monsoon-bay-of-bengal-branch', after: 1 }],
      notes: "flow: true on an arrow keeps its dashes moving, for winds and sea currents. These two are named routes: " +
        "arrows: [{ route: 'monsoon-arabian-sea-branch' }, { route: 'monsoon-bay-of-bengal-branch', after: 1 }].",
    },
    {
      id: 'map-shape-mercator',
      title: 'Animation: change the shape of the map',
      caption: 'This is the <b>Mercator</b> map, the one on many classroom walls. Look how big <b>Greenland</b> is. ' +
        'Now go on to the next page…',
      view: 'world',
      projection: 'mercator',
      frame: [-180, -58, 180, 84], // leave out the far north and south, which Mercator stretches without end
      clear: true,
      countries: { Greenland: 'blue', India: 'saffron' },
      notes: "projection: 'mercator' on one page and projection: 'equalEarth' on the next makes the whole map bend " +
        'from one shape into the other. The other shapes: naturalEarth, equirectangular.',
    },
    {
      id: 'map-shape-equal-earth',
      title: '…the same Earth, with true sizes',
      caption: 'On an <b>Equal Earth</b> map every country keeps its true size. Greenland shrinks; India grows.',
      projection: 'equalEarth',
    },
    {
      id: 'slide-a-country',
      title: 'Animation: slide a country to compare',
      caption: 'Slide <b>Greenland</b> onto India to compare them. It is smaller than it looked!',
      view: { bbox: [40, -5, 125, 55] },
      frame: null,
      countries: { India: 'saffron' },
      ghosts: [{ country: 'Greenland', to: [80, 23], color: 'blue', label: 'Greenland' }],
      notes: "ghosts: [{ country: 'Greenland', to: [80, 23], label: 'Greenland' }] slides a true-size outline of a " +
        'country to a new place. It stays on later pages until one says ghosts: [].',
    },
    {
      id: 'day-and-night',
      title: 'Animation: day and night',
      caption: "The Earth's shadow at noon in India on 20 March. Now go on, and watch a whole day go by…",
      view: 'world',
      ghosts: [],
      countries: { India: 'saffron' },
      night: { date: 'Mar 20', ist: 12 },
      notes: "night: { date: 'Mar 20', ist: 12 } shades the night side of the Earth for that date and time in India.",
    },
    {
      id: 'a-whole-day',
      title: '…a whole day in ten seconds',
      caption: 'The Earth spins once: watch the night sweep across India and come round again.',
      night: { date: 'Mar 20', ist: 12, turns: 1, seconds: 10 },
      notes: 'turns: 1 spins the Earth once on the way to the new time; seconds: 10 sets how long it takes.',
    },
    {
      id: 'borders-1600',
      title: 'Animation: borders change over time',
      year: 1600,
      caption: 'The <b>Mughal Empire</b> in 1600. Go on to see it a hundred years later…',
      view: { bbox: [60, 5, 100, 38] },
      night: null,
      countries: null,
      history: { year: 1600, colors: { 'Mughal Empire': 'red' } },
      notes: 'history: { year: 1600, colors: { ... } } draws the borders of that year. Changing the year on the next ' +
        'page fades the old borders into the new ones. node tools/check-names.mjs --history 1700 lists the names.',
    },
    {
      id: 'borders-1700',
      title: '…and in 1700',
      year: 1700,
      caption: 'By 1700 the <b>Mughal Empire</b> reached almost to the southern tip.',
      history: { year: 1700, colors: { 'Mughal Empire': 'red' } },
    },
  ],
});
