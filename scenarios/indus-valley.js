// The Indus Valley (Harappan) civilisation: farmers at Mehrgarh, the planned cities, bricks and weights,
// seals and a script nobody can read, Dholavira and Lothal, sea trade with Mesopotamia ("Meluhha"),
// the farms along the Ghaggar-Hakra, the slow end, and how the cities were found again in the 1920s.
// Borders for 2000 BCE come from data/history-ancient-india.js and are very rough.
// Credits and sources for the pictures: media/indus-valley/CREDITS.md
Atlas.addPlaces({
  'Harappa': [72.86, 30.63], // Sahiwal district, Punjab, Pakistan
  'Mohenjo-daro': [68.14, 27.33], // Larkana district, Sindh, Pakistan
  'Dholavira': [70.21, 23.89], // Khadir Bet, Rann of Kutch, Gujarat
  'Rakhigarhi': [76.11, 29.29], // Hisar district, Haryana
  'Kalibangan': [74.13, 29.47], // Hanumangarh district, Rajasthan
  'Mehrgarh': [67.62, 29.38], // Kachi plain, Balochistan, at the foot of the Bolan Pass
  'Dilmun': [50.52, 26.23], // Qal'at al-Bahrain, the old capital of Dilmun
  'Khambhat': [72.62, 22.31], // Cambay: bead-makers still work agate and carnelian here
});

// The dry bed of the Ghaggar-Hakra, roughly: from the Shivalik hills past Kalibangan into Cholistan.
const GHAGGAR = { from: [76.85, 30.72], via: [[76.3, 30.05], [75.6, 29.7], [75.03, 29.55], [74.32, 29.58], [73.9, 29.32],
  [73.2, 29.18], [72.85, 29.15], [71.33, 28.77]], to: [70.6, 28.1] };

// The sea road from Lothal to the Gulf and up to Ur, kept out at sea.
const SEA_ROAD = [[72.45, 21.3], [71.5, 20.5], [68.8, 21.5], [66.0, 24.0], [62.5, 24.6], [58.5, 24.8], [56.45, 26.6],
  [54.5, 26.0], [52.0, 26.6]];
const UP_THE_GULF = [[50.4, 27.3], [49.6, 28.4], [48.8, 29.7]];

Atlas.addScenario({
  id: 'indus-valley',
  title: 'The Indus Valley cities',
  group: 'History',
  starter: true,
  color: 'brown',
  description: 'Harappa, Mohenjo-daro, Dholavira and Lothal: planned cities, a script nobody can read, ships to Mesopotamia, and how they were found again.',
  projection: 'equalEarth',
  center: 70,
  view: { bbox: [62, 20, 80, 33] },
  showStates: false,
  media: {
    'mohenjo-daro': {
      image: 'media/indus-valley/mohenjo-daro.jpg',
      title: 'Mohenjo-daro today',
      caption: 'Walls of baked brick on the raised part of the city, about 4,500 years old. The round mound at the back is a Buddhist stupa, built on top of the ruins about 2,000 years later.',
      credit: 'Photo: Saqib Qayyum, 2014 · CC BY-SA 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Mohenjo-daro.jpg',
    },
    'great-bath': {
      image: 'media/indus-valley/great-bath.jpg',
      title: 'The Great Bath',
      caption: 'A brick pool about 12 metres long and 7 metres wide, with steps going down at each end. Nobody knows for sure what it was used for.',
      credit: 'Photo: Soban, 2014 · CC BY-SA 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Great_Bath_of_Mohenjo-daro.jpg',
    },
    'dancing-girl': {
      image: 'media/indus-valley/dancing-girl.jpg',
      title: 'The "Dancing Girl"',
      caption: 'A bronze figure from Mohenjo-daro, only about 10 cm tall, made by pouring hot metal into a mould. She wears many bangles on one arm. It is now in the National Museum, New Delhi.',
      credit: 'Photo: Gary Todd, 2015 · CC0',
      link: 'https://commons.wikimedia.org/wiki/File:Bronze_%22Dancing_Girl,%22_Mohenjo-daro,_c._2500_BC.jpg',
    },
    weights: {
      image: 'media/indus-valley/weights.jpg',
      title: 'Weights and a balance',
      caption: 'Neat stone cubes from the Indus cities, with a balance set up to show how they were used. The small weights went 1, 2, 4, 8, 16, 32, 64: each double the one before. A trader in Harappa and a trader in Lothal used the same set.',
      credit: 'Photo: Gary Todd, 2015 · CC0',
      link: 'https://commons.wikimedia.org/wiki/File:Harappan_(Indus_Valley)_Balance_%26_Weights.jpg',
    },
    seal: {
      image: 'media/indus-valley/seal.jpg',
      title: 'A "unicorn" seal',
      caption: 'On the right, the real seal: soft stone, about as big as a postage stamp. On the left, a big copy of the picture it prints. Above the one-horned animal are four signs of the Indus script.',
      credit: 'Indian Museum, Kolkata · photo: Royroydeb, 2014 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Indus_civilisation_seal_unicorn_at_Indian_Museum,_Kolkata.jpg',
    },
    seals: {
      image: 'media/indus-valley/seals.jpg',
      title: 'Seals from Mohenjo-daro',
      caption: 'Above, a one-horned "unicorn" with a stand in front of it; below, a humped bull. Each has a few signs of the script over its back. How many signs can you count on each?',
      credit: 'Unknown photographer · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Mohenjo-Daro_Seals.png',
    },
    dholavira: {
      image: 'media/indus-valley/dholavira.jpg',
      title: 'Dholavira',
      caption: 'One of Dholavira\'s water tanks, partly cut into the rock and lined with stone walls. The people here saved every drop of rain they could.',
      credit: 'Photo: Bhuppigraphy, 2021 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Dholavira_archaeological_site.jpg',
    },
    lothal: {
      image: 'media/indus-valley/lothal.jpg',
      title: 'The basin at Lothal',
      caption: 'A long basin lined with baked bricks. The archaeologist who dug it thought boats came in here from the river: a dockyard.',
      credit: 'Photo: Raveesh Vyas, 2009 · CC BY-SA 2.0',
      link: 'https://commons.wikimedia.org/wiki/File:Lothal_Dockyard.jpg',
    },
    'kish-seal': {
      image: 'media/indus-valley/kish-seal.jpg',
      title: 'Found far from home',
      caption: 'An Indus "unicorn" seal and etched carnelian beads, dug up at Kish in Mesopotamia, near Babylon. They travelled more than 2,000 km from the Indus. Drawn by the archaeologist Ernest Mackay.',
      credit: 'Ernest Mackay, 1925 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Indus_Valley_unicorn_seal_and_etched_carnelian_beads_found_in_Kish,_Mesopotamia.jpg',
    },
    'ur-beads': {
      image: 'media/indus-valley/ur-beads.jpg',
      title: 'Indus beads in a grave at Ur',
      caption: 'Long red beads of carnelian, a hard stone found in Gujarat. Indus craftsmen drilled them end to end, which took days of patient work. These were buried in the royal graves of Ur.',
      credit: 'Photo: Zunkir, 2020 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Harappan_carnelian_beads_-_Ur_cemetery.jpg',
    },
    harappa: {
      image: 'media/indus-valley/harappa.jpg',
      title: 'Harappa today',
      caption: 'A round brick well and old walls at Harappa, in Punjab, Pakistan. In the 1850s railway builders carried away many of its bricks to lay under the tracks.',
      credit: 'Photo: Hassan Nasir, 2014 · CC BY-SA 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Harappa_Ruins_-_I.jpg',
    },
  },
  steps: [
    {
      id: 'before-the-cities',
      year: 'c. 7000 BCE',
      title: 'Before the cities: farmers at Mehrgarh',
      caption:
        'Long before any city, people at <b>Mehrgarh</b>, at the foot of the hills, began to <b>farm</b>: they grew ' +
        'barley and wheat and kept goats, sheep and cattle. Over thousands of years villages spread down onto the ' +
        'wide, flat plain of the <b>Indus</b>.',
      view: { bbox: [62, 20, 80, 34] },
      relief: true,
      rivers: ['Indus', 'Jhelum', 'Chenab', 'Ravi', 'Beas', 'Sutlej'],
      markers: [{ at: 'Mehrgarh', icon: '🌾', label: 'Mehrgarh', side: 'right' }],
      labels: [
        { at: [70.6, 27.2], text: 'Indus plain', style: 'region' },
        { at: [71.6, 25.4], text: 'Thar desert', style: 'region' },
        { at: [65.6, 28.2], text: 'Balochistan hills', style: 'range', angle: -70 },
      ],
      notes:
        'The colours show height: green is low and flat, brown and white are high. Mehrgarh sits where the Bolan Pass ' +
        'comes down from the hills onto the plain. Its oldest layers are often dated to about 7000 BCE, though some ' +
        'archaeologists think a little later. Its people also made the oldest known drilled teeth: someone was doing ' +
        'dentistry with a bow drill between 7,500 and 9,000 years ago. Ask: why would farmers move from the hills down to a big river plain?',
    },
    {
      id: 'cities-on-the-indus',
      year: 'c. 2600–1900 BCE',
      title: 'Cities on the Indus',
      caption:
        'About <b>4,500 years ago</b> people here built some of the world\'s first <b>cities</b>, along the <b>Indus</b> ' +
        'and another river, the <b>Ghaggar-Hakra</b>, that is now mostly dry. Today these places are in ' +
        '<b>Pakistan</b> and <b>north-west India</b>.',
      relief: false,
      history: { year: 'bc2000', colors: { 'Indus valley civilization': 'saffron' },
        names: { 'Indus valley civilization': 'Harappan cities' } },
      arrows: [{ ...GHAGGAR, color: 'blue', dash: true, head: false, label: 'Ghaggar-Hakra (dry today)', labelAt: 0.35, width: 3 }],
      markers: [
        { at: 'Harappa', side: 'right' },
        { at: 'Mohenjo-daro', side: 'left' },
        { at: 'Rakhigarhi', side: 'right' },
        { at: 'Kalibangan', side: 'below' },
        { at: 'Dholavira', side: 'left' },
        { at: 'Lothal', side: 'right' },
      ],
      notes:
        'Archaeologists split it into an early phase (about 3300–2600 BCE), the mature or city phase (about 2600–1900 BCE) ' +
        'and a late phase (about 1900–1300 BCE). It is called "Harappan" after Harappa, the first city found. More than ' +
        '1,000 sites are known, over an area bigger than ancient Egypt and Mesopotamia put together. The coloured shape ' +
        'for 2000 BCE is very rough: it is only a sketch of where the sites are. The line of the dry river is drawn by hand. ' +
        'Ask: what does a river give a city?',
    },
    {
      id: 'mohenjo-daro',
      year: 'c. 2500 BCE',
      title: 'Mohenjo-daro: a planned city',
      caption:
        'Mohenjo-daro was laid out on a <b>grid</b>: straight main streets crossing at right angles. Houses of ' +
        '<b>baked brick</b> had wells and bathrooms, and dirty water ran into <b>covered drains</b> under the streets.',
      view: { bbox: [64, 24, 73, 31] },
      clear: true,
      history: null,
      rivers: ['Indus', 'Chenab', 'Ravi', 'Sutlej'],
      markers: [
        { at: 'Mohenjo-daro', label: 'Mohenjo-daro', side: 'left', media: 'mohenjo-daro' },
        { at: 'Harappa', label: 'Harappa', side: 'right' },
      ],
      countryLabels: ['Pakistan', 'India'],
      media: ['mohenjo-daro'],
      notes:
        'Mohenjo-daro means "mound of the dead" in Sindhi; nobody knows what its own people called it. It had a raised ' +
        'part (the "citadel") and a bigger lower town. Guesses for how many lived there range from about 30,000 to ' +
        '60,000. London only got big covered sewers in the 1860s. Ask: who might have decided ' +
        'where the streets would go?',
    },
    {
      id: 'great-bath',
      year: 'c. 2500 BCE',
      title: 'The Great Bath',
      caption:
        'On the raised part of Mohenjo-daro is the <b>Great Bath</b>, a pool of brick about 12 metres long. Its builders ' +
        'made it watertight with fine bricks, plaster and a layer of natural tar called <b>bitumen</b>.',
      view: { bbox: [65.5, 25.5, 71, 29.2] },
      clear: true,
      markers: [{ at: 'Mohenjo-daro', icon: '🛁', label: 'the Great Bath', side: 'left', media: 'great-bath' }],
      media: ['great-bath', 'dancing-girl'],
      notes:
        'It is about 12 m by 7 m and about 2.4 m deep, with steps at each end and a drain to empty it. Many archaeologists ' +
        'think it was used for special washing ceremonies, but there are no writings to tell us. The bronze "Dancing Girl" ' +
        'was found at Mohenjo-daro in 1926; she shows the people were also skilled metal-workers. ' +
        'Ask: why would someone build a big pool in the middle of a city?',
    },
    {
      id: 'same-bricks',
      year: 'c. 2600–1900 BCE',
      title: 'Same bricks, same weights',
      caption:
        'From Harappa to Lothal, about 900 km apart, builders used bricks of the <b>same shape</b>: as thick as one ' +
        'part, twice as wide, four times as long (<b>1 : 2 : 4</b>). Traders used the <b>same weights</b>, each double the last.',
      view: { bbox: [62, 20, 80, 33] },
      clear: true,
      markers: [
        { at: 'Harappa', icon: '🧱', label: 'Harappa', side: 'right' },
        { at: 'Mohenjo-daro', icon: '🧱', label: 'Mohenjo-daro', side: 'left' },
        { at: 'Kalibangan', icon: '🧱', label: 'Kalibangan', side: 'below' },
        { at: 'Rakhigarhi', icon: '🧱', label: 'Rakhigarhi', side: 'right' },
        { at: 'Dholavira', icon: '⚖️', label: 'Dholavira', side: 'left' },
        { at: 'Lothal', icon: '⚖️', label: 'Lothal', side: 'right' },
      ],
      arrows: [{ from: 'Harappa', to: 'Lothal', color: 'brown', dash: true, curve: 0.12, label: 'about 900 km', labelAt: 0.5 }],
      media: ['weights'],
      notes:
        'A common brick size is about 7 × 14 × 28 cm. The weights are cubes of a hard stone called chert. Small ones go ' +
        '1, 2, 4, 8, 16, 32, 64; bigger ones follow another pattern: 160, 200, 320, 640 and more. The "16" weighs about 14 grams. ' +
        'Nobody knows if one ruler or just shared custom kept everyone to the same rules. Ask: why would traders want ' +
        'everyone to use the same weights?',
    },
    {
      id: 'seals-and-script',
      year: 'c. 2600–1900 BCE',
      title: 'Seals and a script nobody can read',
      caption:
        'Traders stamped goods with small stone <b>seals</b>, carved with an animal and a few signs of writing. ' +
        'Thousands have been found, but nobody has managed to <b>read the script</b>, so we don\'t know what these people called themselves.',
      view: { bbox: [64, 22, 78, 32] },
      clear: true,
      markers: [
        { at: 'Mohenjo-daro', icon: '🦄', label: 'Mohenjo-daro', side: 'left', media: 'seals' },
        { at: 'Harappa', icon: '🦄', label: 'Harappa', side: 'right', media: 'seal' },
      ],
      media: ['seal', 'seals'],
      notes:
        'There are about 400 different signs, too many for an alphabet and too few for a script like Chinese. Most texts ' +
        'are short, about five signs, and most run from right to left. To crack an unknown script you usually need a ' +
        'text written in it and in a known language side by side, as the Rosetta Stone was for Egyptian hieroglyphs; no ' +
        'such text has been found. Scholars have suggested links to early Dravidian, Indo-Aryan and other languages, but ' +
        'none is proven. The most common animal is the one-horned "unicorn". Ask: how would you try to crack a code where ' +
        'every message is only five letters long?',
    },
    {
      id: 'dholavira',
      year: 'c. 3000–1500 BCE',
      title: 'Dholavira: saving the rain',
      caption:
        '<b>Dholavira</b> stood on an island in the salty <b>Rann of Kutch</b>, where rain is scarce. Its people cut ' +
        'huge <b>tanks</b> into the rock and built dams on two streams to store water. Near its gate lay ten big signs: ' +
        'perhaps a <b>signboard</b>.',
      view: { bbox: [67.5, 21.5, 74, 25.5] },
      clear: true,
      markers: [
        { at: 'Dholavira', icon: '💧', label: 'Dholavira', side: 'left', media: 'dholavira' },
        { at: 'Lothal', side: 'right' },
      ],
      labels: [{ at: [69.7, 24.15], text: 'Rann of Kutch', style: 'region' }],
      media: ['dholavira'],
      notes:
        'Dholavira was found in 1967–68 and dug from 1990 by R. S. Bisht of the Archaeological Survey of India. It became a ' +
        'UNESCO World Heritage Site in 2021; UNESCO dates the town to about 3000–1500 BCE, with its best years in the city phase. The ten signs, each about 37 cm tall, were made of white gypsum and had probably ' +
        'been set into a wooden board that rotted away. Ask: how does your home store water?',
    },
    {
      id: 'lothal',
      year: 'c. 2400–1900 BCE',
      title: 'Lothal: a port and a bead workshop',
      caption:
        'At <b>Lothal</b>, near the sea in Gujarat, there is a long brick basin that may have been a <b>dockyard</b> for boats. ' +
        'Lothal\'s workshops turned red <b>carnelian</b> stone into fine beads, a craft still alive in nearby <b>Khambhat</b>.',
      view: { bbox: [70, 20.5, 74.5, 24] },
      clear: true,
      markers: [
        { at: 'Dholavira', side: 'left' },
        { at: 'Lothal', icon: '⚓', label: 'Lothal', side: 'right', media: 'lothal' },
        { at: 'Khambhat', icon: '📿', label: 'Khambhat', side: 'right' },
      ],
      labels: [{ at: [72.35, 21.55], text: 'Gulf of Khambhat', style: 'ocean', size: 'small' }],
      media: ['lothal'],
      notes:
        'Lothal was found in 1954 and dug by S. R. Rao between 1955 and 1960; books give its start as about 2400 or 2200 BCE. He called the basin a dockyard, joined by a channel to a river ' +
        'that led to the sea. Some archaeologists think it was a water tank instead; the argument is not settled. A seal ' +
        'from the Persian Gulf was found at Lothal. Funny coincidence: Lothal, in Gujarati, also means "mound of the dead". ' +
        'Ask: what would a port town need that an inland town would not?',
    },
    {
      id: 'ships-to-meluhha',
      year: 'c. 2300 BCE',
      title: 'Ships to Meluhha',
      caption:
        'Boats sailed along the coast to <b>Magan</b> (Oman), <b>Dilmun</b> (Bahrain) and up the Gulf to the cities of ' +
        '<b>Mesopotamia</b>, such as <b>Ur</b>. The people there called the Indus land <b>Meluhha</b>, and prized its ' +
        'carnelian beads.',
      view: { bbox: [44, 18, 76, 33] },
      clear: true,
      history: { year: 'bc2000', colors: { 'Indus valley civilization': 'saffron', Ur: 'gold' },
        names: { 'Indus valley civilization': 'Meluhha', Ur: 'Mesopotamia' } },
      arrows: [
        { from: 'Lothal', via: [...SEA_ROAD, 'Dilmun', ...UP_THE_GULF], to: 'Ur', color: 'teal', token: '⛵',
          duration: 6000, width: 4, label: 'by sea', labelAt: 0.25 },
        { from: 'Mohenjo-daro', via: [[68.3, 25.4], [67.3, 24.1]], to: [66.0, 24.0], color: 'teal', head: false, delay: 400 },
      ],
      markers: [
        { at: 'Lothal', side: 'right' },
        { at: 'Mohenjo-daro', side: 'right' },
        { at: 'Oman', label: 'Magan', side: 'below' },
        { at: 'Dilmun', label: 'Dilmun', side: 'below' },
        { at: 'Ur', label: 'Ur', side: 'left', media: 'ur-beads' },
      ],
      media: ['kish-seal', 'ur-beads'],
      notes:
        'Sargon of Akkad, who ruled Mesopotamia around 2300 BCE, boasted that ships from Meluhha, Magan and Dilmun tied up ' +
        'at his capital. Most historians agree that Meluhha was the Indus region, though it is not proven. A Mesopotamian ' +
        'seal belonged to a man called Shu-ilishu, "interpreter of the Meluhha language". Dilmun even used the Indus ' +
        'system of weights. Mesopotamian texts list carnelian, ivory, wood and gold from Meluhha. The coloured shapes ' +
        'are the rough 2000 BCE borders. Ask: what would you need to know to sail from Lothal to Ur?',
    },
    {
      id: 'farmers',
      year: 'c. 2800–1900 BCE',
      title: 'Farmers along the Ghaggar-Hakra',
      caption:
        'Most people were <b>farmers</b>. They grew <b>wheat, barley</b>, peas, lentils, sesame and <b>cotton</b>, and ' +
        'kept humped cattle. At <b>Kalibangan</b> archaeologists found a <b>ploughed field</b> about 4,800 years old, ' +
        'with furrows crossing each other.',
      view: { bbox: [70, 27, 78.5, 31.5] },
      clear: true,
      history: null,
      rivers: ['Sutlej', 'Yamuna', 'Ravi', 'Beas', 'Indus'],
      arrows: [{ ...GHAGGAR, color: 'blue', dash: true, head: false, label: 'Ghaggar-Hakra', labelAt: 0.3, width: 3 }],
      markers: [
        { at: 'Kalibangan', icon: '🌾', label: 'Kalibangan: ploughed field', side: 'below' },
        { at: 'Rakhigarhi', side: 'right' },
        { at: 'Harappa', side: 'left' },
      ],
      showStates: true,
      states: { Haryana: '#f3e2b3', Rajasthan: '#f3e2b3', Punjab: '#f3e2b3' },
      notes:
        'Kalibangan, in Rajasthan, means "black bangles", after the bits of bangles lying on its mounds. The field there is ' +
        'from just before the city phase. Its criss-cross furrows look like the way farmers there still sow two crops in ' +
        'one field, such as mustard and gram. Cotton cloth from this civilisation is among the oldest in the world. ' +
        'Rakhigarhi, in Haryana, is one of the biggest Harappan sites; how big is still argued about. ' +
        'Ask: why grow two crops in the same field?',
    },
    {
      id: 'cities-empty',
      year: 'c. 1900–1300 BCE',
      title: 'The cities empty',
      caption:
        'The rains slowly grew <b>weaker</b>, rivers changed their paths, and the <b>Ghaggar-Hakra</b> dried up. ' +
        'After about <b>1900 BCE</b> people left the big cities and lived in smaller <b>villages</b>, many further <b>east</b> and ' +
        '<b>south</b>.',
      view: { bbox: [62, 20, 82, 33] },
      clear: true,
      showStates: false,
      states: {},
      arrows: [
        { ...GHAGGAR, color: '#9aa7b0', dash: true, head: false, label: 'drying up', labelAt: 0.4, width: 3 },
        { from: 'Harappa', to: [78.8, 28.6], color: 'brown', label: 'east', curve: 0.15, delay: 800 },
        { from: 'Mohenjo-daro', to: [71.0, 22.6], color: 'brown', label: 'south', curve: -0.15, delay: 1200 },
      ],
      markers: [
        { at: 'Harappa', side: 'right' },
        { at: 'Mohenjo-daro', side: 'left' },
      ],
      notes:
        'This was slow, over several hundred years, not a sudden disaster. Studies of lakes and caves show weaker monsoons ' +
        'from about 2200 BCE. Floods and shifting courses of the Indus may also have hurt some cities, and trade with ' +
        'Mesopotamia faded. Some people identify the Ghaggar-Hakra with the Sarasvati river of the Rigveda; historians ' +
        'and geologists still discuss this. In the 1940s an archaeologist suggested that invaders destroyed the cities, ' +
        'but archaeologists today find no sign of that. Ask: what would make you leave your home town?',
    },
    {
      id: 'found-again',
      year: '1921–1924',
      title: 'Forgotten, then found',
      caption:
        'For more than <b>3,000 years</b> the cities lay buried and forgotten. In <b>1921</b> archaeologists began to dig ' +
        'at <b>Harappa</b>, and in <b>1922</b> at <b>Mohenjo-daro</b>. In 1924 the world learned of a whole lost civilisation.',
      view: { bbox: [62, 20, 80, 33] },
      clear: true,
      arrows: [],
      markers: [
        { at: 'Harappa', label: 'Harappa 1921', side: 'right', media: 'harappa' },
        { at: 'Mohenjo-daro', label: 'Mohenjo-daro 1922', side: 'left' },
        { at: 'Lothal', label: 'Lothal 1955', side: 'right' },
        { at: 'Kalibangan', label: 'Kalibangan 1961', side: 'below' },
        { at: 'Dholavira', label: 'Dholavira 1990', side: 'left' },
        { at: 'Rakhigarhi', label: 'Rakhigarhi 1997', side: 'right' },
      ],
      countryLabels: ['Pakistan', 'India'],
      media: ['harappa', 'mohenjo-daro'],
      notes:
        'Travellers noticed the mounds at Harappa in the 1820s, and Alexander Cunningham found a seal there in the 1870s, ' +
        'but nobody knew how old it was. In the 1850s builders of the Lahore–Multan railway used Harappa\'s bricks to lay ' +
        'under the tracks. Daya Ram Sahni dug at Harappa in 1921 and R. D. Banerji at Mohenjo-daro in 1922; John Marshall ' +
        'announced the discovery in 1924. After 1947 both cities were in Pakistan, so Indian archaeologists searched at ' +
        'home and found many more sites. The years on the map are when digging began at each place; most had been noticed earlier. ' +
        'Ask: what will archaeologists find of our town in 4,000 years?',
    },
  ],
});
