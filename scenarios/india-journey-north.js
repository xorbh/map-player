// India's journey north: from Gondwana, past Madagascar and a volcanic hot spot, into Asia.
// The moving pieces are "ghosts" (README: ghosts): today's coastlines at true size, slid and turned
// to where they were. Each step slides India on from where the step before left it ( from ); earlier
// positions stay behind in grey, like footprints.
Atlas.addPlaces({
  'Réunion': [55.53, -21.12],
  'Mahabaleshwar': [73.66, 17.92], // the Deccan lava pile in the Western Ghats
  "St Mary's Islands": [74.67, 13.38], // off Malpe, Udupi: rock from India's split from Madagascar
  'Kavaratti': [72.64, 10.57], // Lakshadweep
  'Diego Garcia': [72.42, -7.31], // the Chagos islands
  'Victoria, Seychelles': [55.45, -4.62],
  'Barpak': [84.73, 28.23], // near the epicentre of the 2015 Gorkha earthquake, Nepal
  'Muktinath': [83.87, 28.82], // upper Kali Gandaki valley, where shaligram fossils are found
});

// Where each piece was, as [centre, turn] (turn in degrees, negative = clockwise), from the plate
// reconstruction of Müller et al. (2019), computed with the GPlates Web Service (gws.gplates.org),
// with Africa held still where it is today: the map cannot move Africa. Madagascar reached its
// present place by about 120 million years ago. After the Gondwana steps the map follows India only.
(() => {
const AT = {
  200: { India: [[56.71, -1.57], -50], 'Sri Lanka': [[44.35, -11.19], -95.2], Madagascar: [[42.85, -3.42], -2.1],
    Antarctica: [[54.16, -28.84], -21.6], Australia: [[88.53, -22.72], -56] },
  130: { India: [[59.19, -11.32], -41.2], 'Sri Lanka': [[47.84, -22.54], -88.3], Madagascar: [[45.87, -14.9], -1],
    Antarctica: [[59.43, -39.9], -17.3], Australia: [[96.8, -29.07], -45] },
  90: { India: [[60.11, -14.11], -33.1], 'Sri Lanka': [[51.74, -27.74], -35.8], Madagascar: [[46.74, -19.32], 0] },
  66: { India: [[66.16, -6.87], -20.7], 'Sri Lanka': [[61.57, -21.93], -21.5] },
  60: { India: [[70.29, -0.3], -19.9], 'Sri Lanka': [[66.08, -15.43], -20.1] },
  50: { India: [[74.25, 9.88], -16.2], 'Sri Lanka': [[71.14, -5.5], -15.8] },
  0: { India: [[79.42, 23.25], 0], 'Sri Lanka': [[80.71, 7.61], 0] },
};
// A piece where it was at  t  million years ago; with  from, sliding there from where it was then.
const piece = (country, t, more = {}) => ({ country, to: AT[t][country][0], turn: AT[t][country][1], ...more });
const moving = (country, from, t, more = {}) =>
  piece(country, t, { from: AT[from][country][0], fromTurn: AT[from][country][1], duration: 3500, ...more });
// India (and Sri Lanka, which moved with it) now; grey footprints of India before.
const indiaNow = (from, t) => [moving('India', from, t, { color: 'saffron', label: 'India' }), moving('Sri Lanka', from, t, { color: 'saffron' })];
const footprint = (t) => piece('India', t, { color: 'grey', label: '', opacity: 0.55, duration: 1 });
const IJN = { dock: { to: AT[200].India[0] }, deccan: { to: AT[66].India[0] }, racing: { to: AT[60].India[0] }, crash: { to: AT[50].India[0] }, today: { to: AT[0].India[0] } };
Atlas.addScenario({
  id: 'india-journey-north',
  title: "India's journey north",
  group: 'Earth and climate',
  color: 'brown',
  description: 'How India broke away from Gondwana, raced across the ocean over a volcanic hot spot and crashed into Asia to raise the Himalayas.',
  projection: 'equalEarth',
  center: 60,
  showStates: false,
  // Pictures, used by steps and markers below. Credits and sources: media/india-journey-north/CREDITS.md
  media: {
    plates: {
      image: 'media/india-journey-north/plates.png',
      title: "The Earth's plates",
      caption: 'The outer shell of the Earth is cracked into big pieces called <b>plates</b>. The red arrows show which way neighbouring plates move. Find the <b>Indian Plate</b> pushing up into the Eurasian Plate.',
      credit: 'USGS · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Plates_tect2_en.svg',
    },
    gondwana: {
      image: 'media/india-journey-north/gondwana.png',
      title: 'Fossils that cross oceans',
      caption: 'The same fossils turn up on lands that are now far apart. Fit the continents together and the fossils line up. The fern-like <i>Glossopteris</i> (green) is found in India, Africa, South America, Antarctica and Australia.',
      credit: 'Osvaldocangaspadilla, after USGS · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Snider-Pellegrini_Wegener_fossil_map.svg',
    },
    glossopteris: {
      image: 'media/india-journey-north/glossopteris.jpg',
      title: 'A <i>Glossopteris</i> leaf from Antarctica',
      caption: 'A fossil leaf more than 250 million years old, found in <b>Antarctica</b>. The same kind of leaf is found in the coal rocks of central India. Today Antarctica is ice; then it had forests.',
      credit: 'Photo: James St. John · CC BY 2.0',
      link: 'https://commons.wikimedia.org/wiki/File:Glossopteris_sp._(fossil_leaf)_(Permian;_Antarctica)_2_(49062918518).jpg',
    },
    'st-marys': {
      image: 'media/india-journey-north/st-marys.jpg',
      title: "St Mary's Islands, Karnataka",
      caption: 'Look for the <b>six-sided columns</b>. They formed when lava cooled and cracked, about 85–90 million years ago, as India and Madagascar split apart.',
      credit: 'Photo: Greeshma Pathri Suresh, 2013 · CC BY-SA 4.0',
      link: "https://commons.wikimedia.org/wiki/File:Columnar_Basaltic_rocks_of_St._Mary%27s_Islands.jpg",
    },
    'india-moving': {
      image: 'media/india-journey-north/india-moving.jpg',
      title: "India's journey",
      caption: 'Where India was 70 and 50 million years ago, and where it is today. The big grey arrow shows the way it moved.',
      credit: 'USGS · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:IndiaMoving-revised_09-15.jpg',
    },
    'deccan-traps': {
      image: 'media/india-journey-north/deccan-traps.jpg',
      title: 'The Deccan Traps',
      caption: 'Look for the <b>steps</b> in the hillsides of the Western Ghats. Each step is a layer of lava that flowed out and cooled. "Trap" comes from a Swedish word for <b>stairs</b>.',
      credit: 'Photo: Shyamal L., 2023 · CC0',
      link: 'https://commons.wikimedia.org/wiki/File:Deccan_Trap.jpg',
    },
    himalaya: {
      image: 'media/india-journey-north/himalaya-space.jpg',
      title: 'The Himalaya from space',
      caption: 'Mount Everest and its neighbours, photographed by astronauts. The flat brown land at the bottom is the <b>Tibetan Plateau</b>, about 4,500 metres high.',
      credit: 'NASA, labels by Jan Derk · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Himalaya_annotated.jpg',
    },
    shaligram: {
      image: 'media/india-journey-north/shaligram.jpg',
      title: 'Shaligrams',
      caption: 'Black stones from the <b>Gandaki</b> river, high in the Himalaya of Nepal. Look at the one at the front: the ribbed coil is a fossil <b>ammonite</b>, a sea creature. The mountains were once sea floor. Hindus hold shaligrams sacred.',
      credit: 'Photo: AswiniKP, 2014 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Shaligram_(1).jpg',
    },
  },
  steps: [
    {
      id: 'moving-plates',
      title: 'The ground under your feet is moving',
      caption:
        "The Earth's outer shell is cracked into giant pieces called <b>plates</b>. They move a few " +
        'centimetres a year, about as fast as your <b>fingernails grow</b>. India sits on the <b>Indian Plate</b>.',
      view: 'world',
      countries: { India: 'saffron' },
      highlightLabels: false,
      arrows: [{ from: [77, 14], to: [80, 29], color: 'red', width: 6, label: 'about 5 cm a year', curve: 0 }],
      media: ['plates'],
      notes:
        'There are seven or eight big plates and many smaller ones (geologists count them differently). ' +
        'The plates are the stiff outer shell, about 100 km thick, sliding over hotter, softer rock below. ' +
        'Ask: if India moves 5 cm a year, how far does it go in your lifetime? (About half a metre.) ' +
        'In a million years? (50 km.) Geologists have millions of years to play with.',
    },
    {
      id: 'gondwana',
      year: '200 million years ago',
      meanwhile: false,
      title: 'Gondwana',
      caption:
        'Long ago the southern lands were joined in one giant continent, <b>Gondwana</b>. ' +
        'Watch the pieces slide back to where they were: India fitted between <b>Africa</b>, <b>Madagascar</b>, ' +
        '<b>Antarctica</b> and <b>Australia</b>.',
      view: { bbox: [-22, -68, 122, 22] }, // room at the bottom left for the caption
      clear: true,
      // Today's Madagascar, Antarctica and Australia stay plain; their moved outlines, each in its own
      // colour, show the jigsaw (Africa, Arabia and South America in green).
      countries: {
        Madagascar: false, 'Saudi Arabia': 'green', Yemen: 'green', Oman: 'green', 'United Arab Emirates': 'green',
        Qatar: 'green', Kuwait: 'green', Bahrain: 'green',
      },
      continents: { Africa: 'green', 'South America': 'green' },
      ghosts: [
        piece('Madagascar', 200, { color: 'teal', label: 'Madagascar', opacity: 0.9, duration: 3500 }),
        piece('Antarctica', 200, { color: 'blue', label: 'Antarctica', opacity: 0.9, duration: 3500 }),
        piece('Australia', 200, { color: 'purple', label: 'Australia', opacity: 0.9, duration: 3500 }),
        piece('India', 200, { color: 'saffron', label: 'India', opacity: 0.9, duration: 3500 }),
        piece('Sri Lanka', 200, { color: 'saffron', opacity: 0.9, duration: 3500 }),
      ],
      labels: [{ at: [30, -12], text: 'Gondwana', style: 'continent' }],
      notes:
        "Each outline is today's coastline at its true size, slid and turned to where it was about 200 million " +
        'years ago, from a published plate reconstruction (Müller and others, 2019) with Africa held still. ' +
        "India's west coast lay against Madagascar, which then sat against Kenya and Somalia; India's east coast " +
        'lay against Antarctica, and Australia was joined to Antarctica. Arabia was part of Africa then. South ' +
        'America (off the map to the west) was joined to the other side of Africa. The pieces do not fit ' +
        'perfectly: today\'s coastlines have changed, the continents\' real edges are out under the sea, and ' +
        "Antarctica's outline includes its ice. Gondwana was itself the southern half of Pangaea, the one great " +
        'supercontinent. Ask: which coast of India fits against Madagascar? Which against Antarctica?',
    },
    {
      id: 'how-we-know',
      year: null,
      title: 'How do we know?',
      caption:
        'The <b>same fossils</b> are found in India, Africa, South America, Antarctica and Australia. ' +
        'Plants and land animals could not swim across oceans. The lands must once have been <b>joined</b>. ' +
        "Gondwana is named after a place in India: the land of the <b>Gonds</b>.",
      markers: [{ at: [80.5, 22.5], kind: 'city', label: 'Land of the Gonds (India today)', side: 'right' }],
      media: ['gondwana', 'glossopteris'],
      notes:
        'Geologists working in central India in the 1870s named a set of rock layers after Gondwana, ' +
        '"forest of the Gonds", in the Satpura and Mahanadi region. These rocks hold coal and fossils of ' +
        '<i>Glossopteris</i>, a seed-fern tree. When the same rocks and fossils were found in Africa, South ' +
        'America, Antarctica and Australia, the geologist Eduard Suess (1885) named the whole lost continent ' +
        'Gondwanaland. Alfred Wegener used these fossils in 1912 when he said continents drift; most scientists ' +
        "didn't believe him until the 1960s, when maps of the sea floor showed how plates move. " +
        'Ask: what other clues could show that two lands were once joined? (Matching rocks, matching coastlines.)',
    },
    {
      id: 'gondwana-cracks',
      year: '160–130 million years ago',
      meanwhile: false,
      title: 'Gondwana cracks',
      caption:
        'Gondwana slowly <b>tore apart</b>. India and Madagascar slid south, away from <b>Africa</b>. ' +
        'Then <b>Antarctica</b> and <b>Australia</b> began to pull away from India. ' +
        'India and Madagascar were still together.',
      clear: 'markers',
      ghosts: [
        moving('Madagascar', 200, 130, { color: 'teal', label: 'Madagascar', opacity: 0.9 }),
        moving('Antarctica', 200, 130, { color: 'blue', label: 'Antarctica', opacity: 0.9 }),
        moving('Australia', 200, 130, { color: 'purple', label: 'Australia', opacity: 0.9 }),
        moving('India', 200, 130, { color: 'saffron', label: 'India', opacity: 0.9 }),
        moving('Sri Lanka', 200, 130, { color: 'saffron', opacity: 0.9 }),
      ],
      notes:
        'The outlines slide from about 200 to about 130 million years ago. The cracking took tens of millions of ' +
        'years. Madagascar and India together moved away from Africa from about 170–160 million years ago, ' +
        "sliding past East Africa along a long crack in the sea floor. Antarctica and Australia separated from " +
        "India's east coast from about 130 million years ago. Dates differ a little between studies. Africa " +
        'stays still only because the map holds it still: really every piece moved. ' +
        'Ask: which piece moved furthest?',
    },
    {
      id: 'goodbye-madagascar',
      year: '90 million years ago',
      meanwhile: false,
      title: 'Goodbye, Madagascar',
      caption:
        'About <b>90 million years ago</b> India tore away from <b>Madagascar</b> and set off on its own. ' +
        "A piece of that tear is still on India's west coast: the rock columns of <b>St Mary's Islands</b> near Udupi.",
      view: { bbox: [20, -45, 110, 25] },
      clear: true,
      countries: { Madagascar: 'teal' },
      continents: null,
      ghosts: [
        footprint(200),
        moving('Madagascar', 130, 90, { color: 'teal', opacity: 0.9 }), // slides home: Madagascar is where it is today
        ...indiaNow(130, 90),
      ],
      markers: [{ at: "St Mary's Islands", kind: 'city', label: "St Mary's Islands", side: 'left', media: 'st-marys' }],
      media: ['st-marys'],
      notes:
        'The split from Madagascar happened about 88–90 million years ago, helped by a hot spot of rising ' +
        'hot rock in the mantle (the Marion hot spot) that thinned and split the crust. The volcanic rock of ' +
        "St Mary's Islands, off Malpe near Udupi in Karnataka, formed at about that time: its six-sided columns " +
        'are cooled lava. Madagascar\'s own lava rocks of the same age match them. ' +
        'The grey outline is where India was 200 million years ago; the coloured one is where it has gone. ' +
        'Ask: which way is India heading now?',
    },
    {
      id: 'deccan-traps',
      year: '66 million years ago',
      meanwhile: false,
      title: 'Fire from below: the Deccan Traps',
      caption:
        'India drifted over another <b>hot spot</b>, a plume of hot rock rising from deep inside the Earth. ' +
        'Lava poured out, layer after layer, and covered much of western India: the <b>Deccan Traps</b>. ' +
        'Today the same hot spot is under <b>Réunion</b> island.',
      ghosts: [footprint(200), ...indiaNow(90, 66)],
      clear: 'markers',
      markers: [
        { at: [59.1, -9.8], icon: '🌋', label: 'lava pours out', side: 'left' }, // Mahabaleshwar 66 million years ago
        { at: 'Réunion', kind: 'city', label: 'Réunion today', side: 'below' },
      ],
      media: ['deccan-traps'],
      notes:
        'The Deccan eruptions were among the biggest on Earth. Most of the lava came out in less than a ' +
        'million years, about 66 million years ago. The lava still covers about 500,000 km² of India, and in the ' +
        'Western Ghats near Mahabaleshwar the pile of layers is more than a kilometre thick. ' +
        'Why is the volcano marker not on Réunion? The hot spot stays still deep in the Earth, but the map keeps ' +
        'Africa and its islands where they are today, and Africa has crept north since then. So on this map the ' +
        'place where India crossed the hot spot sits north of Réunion. In real numbers, the magnetism frozen in ' +
        'the Deccan lava says western India was then about 20–25° south of the Equator, close to where Réunion ' +
        'is now. Ask: why would lava come out in layers, like stairs? ' +
        'The dinosaurs (except birds) died out at the same time. Most scientists think the asteroid that hit Mexico ' +
        'was the main cause; how much the Deccan eruptions added is still debated.',
    },
    {
      id: 'hot-spot-trail',
      year: null,
      title: "The hot spot's trail",
      caption:
        'India moved on, but the hot spot stayed put. It left a <b>trail</b> of volcanoes under the sea, ' +
        'now topped by islands: <b>Lakshadweep</b>, the <b>Maldives</b>, <b>Chagos</b>, <b>Mauritius</b> ' +
        'and <b>Réunion</b>, the youngest.',
      view: { bbox: [30, -32, 100, 24] },
      clear: true,
      ghosts: [],
      arrows: [
        { from: 'Mahabaleshwar', via: ['Kavaratti', 'Male', 'Diego Garcia', [60.5, -11]], to: 'Réunion',
          color: 'red', dash: true, width: 4, curve: 0, label: "the hot spot's trail", labelAt: 0.45, duration: 4000 },
      ],
      markers: [
        { at: 'Mahabaleshwar', kind: 'city', label: 'Deccan Traps, 66 million years', side: 'right' },
        { at: 'Kavaratti', kind: 'city', label: 'Lakshadweep', side: 'right' },
        { at: 'Male', kind: 'city', label: 'Maldives', side: 'right' },
        { at: 'Diego Garcia', kind: 'city', label: 'Chagos', side: 'right' },
        { at: 'Port Louis', kind: 'city', label: 'Mauritius, 8 million years', side: 'right' },
        { at: 'Réunion', icon: '🌋', label: 'Réunion, still erupting', side: 'below' },
      ],
      notes:
        'Think of a sheet of paper moving over a candle: the scorch marks make a line. The sea-floor ridge ' +
        'under Lakshadweep, the Maldives and Chagos is the Indian Plate\'s part of the trail (about 66 to 45 ' +
        'million years old). Then a spreading ridge in the ocean crossed over the hot spot, so the younger trail ' +
        '(the Mascarene Plateau, Mauritius and Réunion) is on the African Plate. The islands of Lakshadweep and ' +
        'the Maldives are coral atolls growing on top of the old volcanoes. Piton de la Fournaise on Réunion is ' +
        'one of the most active volcanoes in the world. Some geologists think parts of the ridge also hold ' +
        'small pieces of old continent; the trail idea is the main one. ' +
        'Ask: which island do you think is the oldest, and which the youngest?',
    },
    {
      id: 'racing-north',
      year: 'c. 60 million years ago',
      meanwhile: false,
      title: 'Racing north',
      caption:
        'Now India <b>raced</b> north, up to <b>15–20 cm a year</b>: faster than almost any plate we know. ' +
        'Most plates crawl at 2–5 cm. On the way it left a small piece behind: the <b>Seychelles</b>.',
      view: { bbox: [20, -45, 110, 40] },
      clear: true,
      ghosts: [footprint(200), footprint(66), ...indiaNow(66, 60)],
      arrows: [{ from: IJN.deccan.to, to: IJN.racing.to, color: 'saffron', width: 5, label: '15–20 cm a year', labelAt: 0.5, curve: 0.1 }],
      markers: [{ at: 'Victoria, Seychelles', kind: 'city', label: 'Seychelles', side: 'left' }],
      media: ['india-moving'],
      notes:
        'Measurements from the sea floor and from rock magnetism give India a top speed of roughly 15–20 cm a ' +
        'year around 70–55 million years ago (one well-known study says 18–20). Why so fast is debated: ' +
        'perhaps the hot spot thinned the bottom of the Indian Plate so it slid easily, perhaps the hot spot ' +
        "pushed, perhaps the old ocean floor ahead was sinking and pulling India along. The Seychelles' granite " +
        'islands are a sliver of old continent that split from India about 62 million years ago. ' +
        'Ask: if India moved 20 cm a year, how far is that in a million years? (200 km.)',
    },
    {
      id: 'crash',
      year: 'c. 50 million years ago',
      meanwhile: false,
      title: 'Crash!',
      caption:
        "India's front edge hit <b>Asia</b>. The sea between them, the <b>Tethys Ocean</b>, was squeezed shut. " +
        'Its sea floor, full of shells, was crumpled and pushed up. ' +
        'That is why there are <b>sea fossils</b> high in the Himalaya.',
      ghosts: [footprint(200), footprint(66), footprint(60), ...indiaNow(60, 50)],
      arrows: [
        { from: IJN.racing.to, to: IJN.crash.to, color: 'saffron', width: 5, curve: 0.1 },
        { from: [76.9, 16.2], to: [81, 30.6], color: 'saffron', width: 3, dash: true, head: false, curve: 0,
          label: "India's lost front edge", labelAt: 0.5 },
        { from: [72.5, 35.3], via: [[77.5, 33.8], [81, 31.2], [86, 29.4], [91, 29.2]], to: [95, 29.6],
          color: 'red', width: 5, head: false, curve: 0, label: 'where India joined Asia', labelAt: 0.5, delay: 600 },
      ],
      clear: 'markers',
      media: ['shaligram'],
      notes:
        'Most geologists date the first touch to about 55–50 million years ago, though some argue for a later, ' +
        'two-stage collision. Why the gap on the map? The outline is today\'s India, but India once reached ' +
        "much further north. That front edge (geologists call it 'Greater India') was folded up into the " +
        'Himalaya or pushed down under Tibet, so it is missing from the outline. Asia\'s edge was also a little ' +
        'further south then. The red line is the suture, the scar where the two plates joined: it runs along ' +
        'the upper Indus in Ladakh and the Yarlung Tsangpo (Brahmaputra) in Tibet. ' +
        'The top of Everest is limestone made of sea creatures. Shaligrams are ammonite fossils, about ' +
        '150–165 million years old, from the Kali Gandaki valley in Nepal.',
    },
    {
      id: 'journey-so-far',
      year: 'Today',
      meanwhile: false,
      title: 'The journey so far',
      caption:
        'Here is India today, with the grey <b>footprints</b> of where it was. Since the Deccan lava poured out, ' +
        'those same rocks have travelled from about <b>20° south</b> of the Equator to <b>19° north</b>: ' +
        'more than <b>4,000 km</b>.',
      view: { bbox: [20, -45, 110, 40] },
      clear: true,
      ghosts: [footprint(200), footprint(66), footprint(60), footprint(50), ...indiaNow(50, 0)],
      arrows: [{ from: IJN.deccan.to, via: [IJN.racing.to, IJN.crash.to], to: IJN.today.to, color: 'saffron', width: 5,
        curve: 0, token: '🐘', duration: 4000 }],
      lines: [{ lat: 0, label: 'Equator', color: 'grey', dash: true }],
      notes:
        'The grey footprints are India in Gondwana (about 200 million years ago), then 66, 60 and 50 million years ' +
        'ago, from a published plate reconstruction with Africa held still where it is today. Africa itself has ' +
        'crept north since, so on this map India starts a little further north than it really was: the caption\'s ' +
        "20° south comes from the magnetism frozen in the Deccan lava. Notice the turn: India has also rotated " +
        'anticlockwise on its way. 40° of latitude is about 4,400 km. ' +
        'Ask: why has India slowed down so much? (It is pushing against the whole of Asia.)',
    },
    {
      id: 'still-rising',
      meanwhile: false,
      title: 'Still pushing, still rising',
      caption:
        'India is <b>still moving</b> north, about <b>4–5 cm a year</b>, and still pushing into Asia. ' +
        'The crumpled land became the <b>Himalaya</b> and the high <b>Tibetan Plateau</b>, and they are still rising. ' +
        'Further south, the Deccan lava makes the <b>Deccan Plateau</b>.',
      view: { bbox: [64, 6, 100, 38] },
      clear: true,
      ghosts: [],
      lines: [],
      relief: true,
      labels: [
        { at: [81.2, 29.9], text: 'Himalaya', style: 'range', angle: 22, size: 1.3 },
        { at: [87, 33], text: 'Tibetan Plateau', style: 'region' },
        { at: [76.5, 18.5], text: 'Deccan Plateau', style: 'region' },
        { at: [73.6, 15.2], text: 'Western Ghats', style: 'range', angle: 75, size: 0.85 },
      ],
      arrows: [{ from: [81, 13], to: [83, 20.5], color: 'red', width: 6, label: '4–5 cm a year', curve: 0 }],
      markers: [
        { at: 'Mount Everest', kind: 'peak', label: 'Everest 8,849 m', side: 'right', media: 'himalaya' },
        { at: 'Muktinath', kind: 'city', label: 'shaligram fossils', side: 'left', media: 'shaligram' },
      ],
      media: ['himalaya'],
      notes:
        'GPS stations show India moving north-north-east about 4–5 cm a year; about 2 cm of that is squeezed up ' +
        'within the Himalaya each year, and the rest is taken up further north in Tibet and Asia. Erosion wears ' +
        'the mountains down as they rise, so peaks gain only a few millimetres a year. Everest was measured as ' +
        '8,848.86 m by Nepal and China in 2020 (the picture uses an older figure). The Deccan Plateau\'s ' +
        'flat-topped hills and step-like slopes are the lava layers. Ask: where on the map is the land highest? ' +
        'Why there?',
    },
    {
      id: 'earthquakes',
      year: 2015,
      title: 'Why the Himalaya shakes',
      caption:
        'India does not slide smoothly. The rocks stick, strain builds up for years, then they <b>slip</b> ' +
        'all at once: an <b>earthquake</b>. In <b>2015</b> a big one shook <b>Nepal</b>.',
      view: { bbox: [70, 20, 100, 37] },
      clear: true,
      relief: false,
      showStates: true,
      markers: [
        { at: 'Barpak', icon: '⚠️', label: 'Nepal, 25 April 2015 (7.8)', side: 'left' },
        { at: [86.76, 26.86], icon: '⚠️', label: 'Bihar–Nepal, 1934 (8.0)', side: 'below' },
        { at: [96.7, 28.5], icon: '⚠️', label: 'Assam–Tibet, 1950 (8.6)', side: 'left' },
        { at: [73.6, 34.5], icon: '⚠️', label: 'Kashmir, 2005 (7.6)', side: 'right' },
        { at: 'Kathmandu', kind: 'capital', label: 'Kathmandu', side: 'below' },
      ],
      notes:
        'The Gorkha earthquake of 25 April 2015 (magnitude 7.8) killed nearly 9,000 people in Nepal, with more in ' +
        'India and Tibet, and destroyed many old temples in the Kathmandu valley. The fault under Kathmandu ' +
        'slipped by several metres. All four quakes marked here happened where India pushes under the ' +
        'Himalaya. Be gentle with this step; the point is that earthquakes come from the same slow push that ' +
        'built the mountains. India divides itself into seismic zones; the Himalaya and the north-east are in ' +
        'the highest one, which is why buildings there need special care. ' +
        'Ask: what makes a building safer in an earthquake?',
    },
  ],
});
})();
