// Deserts of the world: what makes a desert, the two dry belts by the Tropics, and the hot, coastal,
// rain-shadow and cold deserts, ending with how people live in them and how deserts grow or shrink.
// The deserts are filled from data/deserts.js (Natural Earth outlines, approximate) and named with
// labels  (style: 'region'). Natural Earth has no outline for the Rann of Kutch, Ladakh or Antarctica.
Atlas.addPlaces({
  // Sahara and Arabia
  'Timbuktu': [-3.00, 16.77],
  'Taoudenni': [-3.98, 22.68], // salt mines in northern Mali
  'Siwa Oasis': [25.52, 29.20],
  'Al-Ahsa Oasis': [49.59, 25.38],
  'Tassili n\'Ajjer': [8.00, 25.50], // rock paintings from the green Sahara
  // The Thar and the Rann of Kutch
  'Jodhpur': [73.02, 26.24],
  'Bikaner': [73.31, 28.02],
  'Dhordo': [69.66, 23.83], // the White Rann, Kutch
  'Abhaneri': [76.61, 27.01], // Chand Baori stepwell
  'Alwar': [76.60, 27.55],
  'Khejarli': [73.16, 26.17], // Bishnoi village near Jodhpur
  'Desert National Park': [70.60, 26.45],
  // Southern Africa
  'Sossusvlei': [15.29, -24.73],
  'Walvis Bay': [14.51, -22.96],
  // Australia
  'Uluru': [131.04, -25.34],
  'Alice Springs': [133.88, -23.70],
  // South America
  'Arica': [-70.31, -18.48],
  'Antofagasta': [-70.40, -23.65],
  'San Pedro de Atacama': [-68.20, -22.91],
  // Inner Asia
  'Hotan': [79.92, 37.11],
  'Ulaanbaatar': [106.92, 47.92],
  'Flaming Cliffs': [103.72, 44.14], // Bayanzag, Mongolia: dinosaur eggs
  // Ladakh and Spiti
  'Hunder': [77.47, 34.58], // Nubra valley
  // Antarctica
  'Vostok Station': [106.84, -78.46],
  'McMurdo Dry Valleys': [162.00, -77.50],
});

Atlas.addScenario({
  id: 'deserts',
  title: 'Deserts of the world',
  group: 'Earth and climate',
  color: 'gold',
  description: 'Why deserts sit by the Tropics, the Sahara, the Thar and the Atacama, cold deserts in Ladakh and Antarctica, and living with little water.',
  projection: 'equalEarth',
  center: 30,
  showStates: false,
  // The big deserts, shaded on every step (node tools/check-names.mjs --deserts lists the names).
  // The smaller sand seas inside the Sahara are left out so the shading stays even.
  deserts: Object.fromEntries([
    'Sahara', "Rub' al Khali", 'An Nafud', 'Syrian Desert', 'Dasht-e Lut', 'Dasht-e Kavir', 'Karakum', 'Kyzylkum',
    'Thar Desert', 'Taklamakan', 'Gobi', 'Namib', 'Kalahari', 'Great Victoria Desert', 'Great Sandy Desert',
    'Gibson Desert', 'Tanami Desert', 'Simpson Desert', 'Strzelecki Desert', 'Atacama', 'Sonoran Desert',
    'Chihuahuan Desert',
  ].map((n) => [n, 'sand'])),
  media: {
    'sahara-dunes': {
      image: 'media/deserts/sahara-dunes.jpg',
      title: 'A camel caravan at sunset',
      caption: 'Camels crossing the dunes of the Moroccan Sahara. A camel\'s hump is a store of fat, not water.',
      credit: 'Photo: Patricia Ilizaliturri, 2015 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Above_Moroccan_Dunes.jpg',
    },
    'white-rann': {
      image: 'media/deserts/white-rann.jpg',
      title: 'The White Rann of Kutch',
      caption: 'In winter the Great Rann is a flat white crust of salt, as far as you can see. In the monsoon it is under shallow water.',
      credit: 'Photo: Rudolph A. Furtado · CC0 (public domain)',
      link: 'https://commons.wikimedia.org/wiki/File:%27WHITE_DESERT%27_at_Dhordo_in_Great_Rann_of_Kutch.JPG',
    },
    'chand-baori': {
      image: 'media/deserts/chand-baori.jpg',
      title: 'Chand Baori stepwell, Abhaneri',
      caption: 'About 1,200 years old, with thousands of steps on three sides leading down to the water. However low the water fell, people could still reach it.',
      credit: 'Photo: Vetra, 2011 · CC BY-SA 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Chand_Baori_03.jpg',
    },
    bustard: {
      image: 'media/deserts/bustard.jpg',
      title: 'The Great Indian Bustard',
      caption: 'One of the heaviest flying birds in the world, about a metre tall. Only about 130 are left in the wild, nearly all in the Thar.',
      credit: 'Photo: SVKMBFLY, edited by MPF, 2021 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Ardeotis_nigriceps,_Desert_National_Park,_Rajasthan,_India_1.jpg',
    },
    deadvlei: {
      image: 'media/deserts/deadvlei.jpg',
      title: 'Deadvlei, in the Namib',
      caption: 'Red dunes, a white clay pan and trees that died hundreds of years ago. It is so dry that the dead trees have not rotted away.',
      credit: 'Photo: Diego Delso, 2018 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Dead_Vlei,_Sossusvlei,_Namibia,_2018-08-06,_DD_086.jpg',
    },
    alma: {
      image: 'media/deserts/alma.jpg',
      title: 'Telescopes in the Atacama',
      caption: 'The white dishes are the ALMA radio telescopes, 5,000 m up. The air here is so dry and clear that astronomers come from all over the world.',
      credit: 'Photo: A. Caproni/ESO · CC BY 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:ALMA%E2%80%99s_dishes_huddle_together_in_the_desolate_landscape_of_Chile%E2%80%99s_Atacama_Desert_(ann16035b).jpg',
    },
    'nubra-camels': {
      image: 'media/deserts/nubra-camels.jpg',
      title: 'Two-humped camels in Ladakh',
      caption: 'Bactrian camels on the sand dunes at Hunder, in the Nubra valley. Thick winter coats keep them warm in the cold desert.',
      credit: 'Photo: Lianguanlun, 2017 · CC BY 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Bactrian_camels_at_Hunder_sand_dunes_Ladakh.jpg',
    },
    'dry-valleys': {
      image: 'media/deserts/dry-valleys.jpg',
      title: 'The McMurdo Dry Valleys',
      caption: 'A glacier spills over the edge of one of the Dry Valleys. Down on the valley floors there is bare rock and gravel and almost no snow: some of the driest places on Earth.',
      credit: 'Photo: U.S. Department of State, 2016 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:A_Glacier_Flows_Through_a_Section_of_the_McMurdo_Dry_Valleys_in_Antarctica_(30913580055).jpg',
    },
  },
  steps: [
    {
      id: 'what-is-a-desert',
      title: 'What is a desert?',
      caption:
        'A <b>desert</b> is a place that gets very little rain: less than about <b>250 mm</b> in a whole year. ' +
        'Deserts are not always hot or sandy. Many are bare rock and gravel, and some are <b>freezing cold</b>.',
      view: 'world',
      labels: [
        { at: [12, 23], text: 'Sahara', style: 'region', size: 1.3 },
        { at: [48, 21], text: 'Arabian', style: 'region' },
        { at: [71, 27], text: 'Thar', style: 'region', size: 0.9 },
        { at: [25.5, -24], text: 'Kalahari', style: 'region', size: 0.9 },
        { at: [14.5, -20], text: 'Namib', style: 'region', size: 0.8, angle: 65 },
        { at: [130, -25], text: 'Australian deserts', style: 'region' },
        { at: [-69.5, -23], text: 'Atacama', style: 'region', size: 0.8, angle: 80 },
        { at: [104, 43], text: 'Gobi', style: 'region' },
        { at: [83, 39], text: 'Taklamakan', style: 'region', size: 0.8 },
        { at: [40, -80], text: 'Antarctica', style: 'region', size: 1.2 },
      ],
      notes:
        'Ask first: what does a desert look like? Most children say hot and sandy; this map ends with the biggest desert ' +
        'of all being icy. 250 mm a year is a rule of thumb; scientists also compare rain with how much water the sun and ' +
        'wind could dry up (evaporation). Places with 250–500 mm are often called semi-deserts. Compare: Delhi gets about ' +
        '800 mm a year, Jaisalmer about 200 mm, Mawsynram about 11,800 mm. Depending on how you count, dry lands cover ' +
        'between a fifth and a third of the Earth\'s land. The names here are rough positions; deserts have no sharp edges.',
    },
    {
      id: 'two-dry-belts',
      title: 'Two dry belts by the Tropics',
      caption:
        'The big hot deserts lie in two belts, about <b>15° to 30°</b> north and south of the Equator, near the ' +
        '<b>Tropics</b>. At the Equator hot air rises and drops its rain on the rainforests. That dried-out air comes ' +
        'down again near the Tropics, and <b>sinking air makes no clouds</b>.',
      lines: [
        { lat: 23.44, label: 'Tropic of Cancer', color: 'red' },
        { lat: 0, label: 'Equator', color: 'grey', dash: true },
        { lat: -23.44, label: 'Tropic of Capricorn', color: 'red' },
      ],
      arrows: [
        { from: [20, 1], to: [12, 21], color: 'brown', flow: true, width: 5, curve: 0.25, label: 'dry air sinks', labelAt: 0.5 },
        { from: [22, -1], to: [22, -20], color: 'brown', flow: true, width: 5, curve: -0.25, delay: 600, label: 'dry air sinks', labelAt: 0.5 },
        { from: [120, -1], to: [130, -20], color: 'brown', flow: true, width: 5, curve: -0.25, delay: 1200 },
      ],
      labels: [{ at: [22, 3], text: 'hot air rises · rain', color: 'blue', size: 'small' }],
      notes:
        'This loop of rising and sinking air is called a Hadley cell. It is the same idea as the monsoon map: hot air rises ' +
        'and brings rain, and where air sinks it warms up and dries out. The belts move north and south a little with the ' +
        'seasons. Not every place in the belts is desert (south-east China, Bangladesh and Florida are wet), because monsoon ' +
        'winds and warm seas bring rain. Ask: put a finger on each Tropic line. Which deserts does it pass through?',
    },
    {
      id: 'sahara-and-arabia',
      clear: true,
      title: 'The Sahara and Arabia',
      caption:
        'The <b>Sahara</b> is the biggest hot desert on Earth: India would fit in it almost <b>three times</b>. Next to it ' +
        'lies the <b>Arabian Desert</b>, with the Empty Quarter, the biggest sea of sand in the world. People and ' +
        '<b>camels</b> cross them from <b>oasis</b> to oasis, where water comes up from under the ground.',
      view: { bbox: [-18, 8, 60, 38] },
      lines: [{ lat: 23.44, label: 'Tropic of Cancer', color: 'red' }],
      ghosts: [{ country: 'India', to: [10, 21], color: 'saffron', label: 'India' }],
      media: ['sahara-dunes'],
      labels: [
        { at: [21, 27.5], text: 'Sahara', style: 'region', size: 1.6 },
        { at: [44, 26], text: 'Arabian Desert', style: 'region' },
        { at: [50, 19.5], text: "Rub' al Khali (Empty Quarter)", style: 'region', size: 0.85 },
      ],
      arrows: [{ from: 'Taoudenni', to: 'Timbuktu', color: 'brown', token: '🐫', label: 'salt caravan', curve: 0.15, delay: 800 }],
      markers: [
        { at: 'Siwa Oasis', icon: '🌴', label: 'Siwa', side: 'right' },
        { at: 'Al-Ahsa Oasis', icon: '🌴', label: 'Al-Ahsa', side: 'right' },
        { at: 'Timbuktu', side: 'below' },
        { at: 'Taoudenni', side: 'left' },
      ],
      notes:
        'The Sahara is about 9.2 million km² (India about 3.3 million). It spreads over parts of about ten countries. ' +
        'Most of it is bare rock and gravel; sand seas (ergs) are only a part. A camel\'s hump stores fat, not water. ' +
        'A camel can go a week or more without drinking in the heat, and then drink about 100 litres in a few minutes. ' +
        'For centuries camel caravans carried slabs of salt from Taoudenni to Timbuktu, and a few still do. ' +
        'Al-Ahsa in Saudi Arabia is one of the largest oases in the world, with over two million date palms. ' +
        'Ask: where would you build a town in the Sahara? Why?',
    },
    {
      id: 'thar-and-kutch',
      clear: true,
      title: 'The Thar and the Rann of Kutch',
      caption:
        'India\'s own hot desert is the <b>Thar</b>, mostly in <b>Rajasthan</b>, spilling into Pakistan. The monsoon ' +
        'reaches it last and weakest. South of it is the <b>Rann of Kutch</b>: a shallow sea in the monsoon, and a ' +
        'flat <b>white salt desert</b> in winter.',
      view: { bbox: [66, 21.5, 78.5, 31] },
      relief: 'shade',
      showStates: true,
      ghosts: [],
      media: ['white-rann'],
      lines: [{ lat: 23.44, label: 'Tropic of Cancer', color: 'red' }],
      labels: [
        { at: [71.2, 27.2], text: 'Thar Desert', style: 'region', size: 1.4 },
        { at: [74.6, 25.9], text: 'Aravalli', style: 'range', angle: -52 },
        { at: [69.9, 24.15], text: 'Great Rann', style: 'region', size: 0.9 },
        { at: [71.3, 23.5], text: 'Little Rann', style: 'region', size: 0.8 },
      ],
      markers: [
        { at: 'Jaisalmer', side: 'left' },
        { at: 'Bikaner', side: 'right' },
        { at: 'Jodhpur', side: 'right' },
        { at: 'Dhordo', label: 'White Rann', side: 'below', media: 'white-rann' },
      ],
      notes:
        'Rajasthan gets some monsoon rain, but the winds have lost most of their water by the time they arrive, and the ' +
        'Aravallis lie along the wind instead of across it (see the monsoon and relief maps). West Rajasthan gets ' +
        'roughly 100–250 mm a year, and in some years far less. About 85% of the Thar is in India, the rest in Pakistan. ' +
        'It is one of the most crowded deserts in the world: farms, herds and towns. The Rann is a salt marsh, not sand: ' +
        'the sea and rivers flood it in the monsoon, and when the water dries the salt is left behind. The Little Rann is ' +
        'home to the Indian wild ass (khur). The sandy shading is only roughly where the desert is: it fades into ' +
        'farmland at its edges. The shadows show the Aravalli hills along its eastern side.',
    },
    {
      id: 'living-in-the-thar',
      clear: true,
      title: 'Living in the Thar',
      caption:
        'People here learnt to save every drop: deep <b>stepwells</b> reach down to the water, and earth walls called ' +
        '<b>johads</b> hold the monsoon rain. The <b>Bishnoi</b> people have protected trees and animals for over 500 ' +
        'years. The <b>Great Indian Bustard</b>, a big bird of the Thar, is now one of the rarest birds on Earth.',
      view: { bbox: [68.5, 24, 78.5, 29.5] },
      relief: false,
      showStates: true,
      lines: [],
      media: ['chand-baori', 'bustard'],
      labels: [{ at: [71.2, 27.6], text: 'Thar Desert', style: 'region' }],
      markers: [
        { at: 'Abhaneri', icon: '🪜', label: 'Chand Baori stepwell', side: 'below', media: 'chand-baori' },
        { at: 'Alwar', icon: '💧', label: 'johads, Alwar', side: 'right' },
        { at: 'Khejarli', icon: '🌳', label: 'Khejarli (Bishnois)', side: 'below' },
        { at: 'Desert National Park', icon: '🐦', label: 'Great Indian Bustard', side: 'below', media: 'bustard' },
        { at: 'Jaisalmer', side: 'left' },
      ],
      notes:
        'Chand Baori at Abhaneri was built about 1,200 years ago (9th century): 13 storeys of steps, about 30 m deep. ' +
        'Desert homes also dig round covered tanks (kunds) to keep rain. Johads are an old idea that villages around ' +
        'Alwar revived from the 1980s with the group Tarun Bharat Sangh; the water soaks in and fills the wells, and some ' +
        'dry rivers such as the Arvari began to flow again. Alwar is on the semi-dry Aravalli edge, not deep in the Thar. ' +
        'The Bishnois follow 29 rules taught by Guru Jambheshwar from 1485, among them not to cut green trees or kill ' +
        'animals; blackbuck and chinkara are safe near their villages. In 1730 at Khejarli, Amrita Devi and, the story ' +
        'says, 363 Bishnois gave their lives trying to stop the cutting of khejri trees for the ruler of Marwar; the ' +
        'Chipko movement later remembered them. The khejri tree has very deep roots and stays green in drought. ' +
        'The camel is Rajasthan\'s state animal. A 2025 survey counted only about 130 wild Great Indian Bustards, almost all ' +
        'in this area; many have died flying into power lines, and eggs are now hatched in breeding centres near Jaisalmer. ' +
        'Ask: how does your home catch or save water?',
    },
    {
      id: 'namib-and-kalahari',
      clear: true,
      title: 'The Namib and the Kalahari',
      caption:
        'Along the coast of <b>Namibia</b> lies the <b>Namib</b>, one of the oldest deserts on Earth, with huge red dunes. ' +
        'A <b>cold ocean current</b> chills the air so it can\'t rise and rain; instead, <b>fog</b> rolls in. Inland, the ' +
        '<b>Kalahari</b> is drier grassland with thorn trees.',
      view: { bbox: [6, -32, 30, -15] },
      media: ['deadvlei'],
      relief: false,
      showStates: false,
      lines: [{ lat: -23.44, label: 'Tropic of Capricorn', color: 'red' }],
      arrows: [
        { from: [12.5, -33], via: [[11.5, -26]], to: [9.5, -18], color: 'blue', flow: true, width: 6, label: 'cold Benguela Current', labelAt: 0.45 },
      ],
      labels: [
        { at: [14.4, -20.3], text: 'Namib', style: 'region', size: 1.2, angle: 65 },
        { at: [22.5, -23], text: 'Kalahari', style: 'region', size: 1.3 },
        { at: [12.2, -24.5], text: 'fog', color: 'grey', size: 'small' },
      ],
      markers: [
        { at: 'Sossusvlei', label: 'Sossusvlei dunes', side: 'right', media: 'deadvlei' },
        { at: 'Walvis Bay', side: 'left' },
      ],
      notes:
        'The Namib has been dry for at least 55 million years, maybe much longer. Parts of the coast get only a few ' +
        'millimetres of rain a year, but fog comes in on many mornings. Some beetles stand head-down on the dunes so fog ' +
        'drops run down their backs into their mouths. The welwitschia plant has only two leaves and can live over a ' +
        'thousand years. The Kalahari gets more rain than the Namib, so parts of it are really a semi-desert; it is home to ' +
        'meerkats, and to San people, who have lived and hunted there for thousands of years. Ask: why does a cold sea make ' +
        'fog but not rain?',
    },
    {
      id: 'australia',
      clear: true,
      title: 'Australia\'s deserts',
      caption:
        'Most of <b>Australia</b> is dry: it sits right under the southern dry belt. Its deserts have red sand, spiny ' +
        'grass, kangaroos and lizards. <b>Aboriginal</b> people have lived in them for tens of thousands of years.',
      view: { bbox: [110, -40, 156, -10] },
      lines: [{ lat: -23.44, label: 'Tropic of Capricorn', color: 'red' }],
      labels: [
        { at: [128, -28.8], text: 'Great Victoria Desert', style: 'region' },
        { at: [124, -20.5], text: 'Great Sandy Desert', style: 'region' },
        { at: [124.5, -24.6], text: 'Gibson Desert', style: 'region', size: 0.85 },
        { at: [130.5, -19.3], text: 'Tanami Desert', style: 'region', size: 0.85 },
        { at: [137.4, -25.5], text: 'Simpson Desert', style: 'region', size: 0.85 },
      ],
      markers: [
        { at: 'Uluru', side: 'left' },
        { at: 'Alice Springs', side: 'right' },
      ],
      notes:
        'Australia is the driest continent where people live (only Antarctica is drier). About 18% of the mainland is ' +
        'officially desert, and about 70% is dry or semi-dry. The Great Victoria is the largest. The spiny grass is ' +
        'spinifex. The thorny devil lizard can drink through tiny grooves in its skin that lead water to its mouth. ' +
        'Uluru is a sacred place for its traditional owners, the Anangu. The Tropic of Capricorn passes just north of ' +
        'Alice Springs.',
    },
    {
      id: 'atacama',
      clear: true,
      title: 'The Atacama: the driest place',
      caption:
        'The <b>Atacama</b> in Chile is the driest place on Earth outside Antarctica. Some weather stations there have ' +
        'never measured rain. A <b>cold ocean current</b> on one side and the high <b>Andes</b> on the other keep the ' +
        'rain away.',
      view: { bbox: [-78, -30, -62, -16] },
      media: ['alma'],
      lines: [{ lat: -23.44, label: 'Tropic of Capricorn', color: 'red' }],
      arrows: [
        { from: [-75, -31], via: [[-73.5, -24]], to: [-73.3, -16], color: 'blue', flow: true, width: 6, label: 'cold Humboldt Current', labelAt: 0.4 },
        { from: [-57, -19], to: [-66, -21.3], color: 'teal', width: 5, label: 'wet air stops at the Andes', curve: 0.1, delay: 900 },
      ],
      labels: [
        { at: [-69.5, -25.2], text: 'Atacama', style: 'region', size: 1.2, angle: 80 },
        { at: [-67.6, -27.5], text: 'Andes', style: 'range', angle: 80 },
      ],
      markers: [
        { at: 'Arica', side: 'right' },
        { at: 'Antofagasta', side: 'right' },
        { at: 'San Pedro de Atacama', side: 'right', media: 'alma' },
      ],
      notes:
        'The cold Humboldt (Peru) Current does to the Atacama what the Benguela does to the Namib: cool air, fog, no rain. ' +
        'Moist air from the Amazon side drops its rain on the eastern slopes of the Andes, so none is left by the time it ' +
        'crosses. Places such as Arica average about 1 mm a year. Stories that it did not rain for 400 years are not ' +
        'reliable. Scientists test Mars rovers here because the soil is so dry and lifeless, and giant telescopes sit ' +
        'in the high Atacama because the air is clear. After a rare wet winter the desert bursts into flowers (the ' +
        '"flowering desert"). Villages catch fog in big nets to get drinking water. Ask: compare this step with the Namib. ' +
        'What is the same?',
    },
    {
      id: 'gobi-and-taklamakan',
      clear: true,
      title: 'Far from the sea: the Gobi and the Taklamakan',
      caption:
        'Deep inside Asia, far from any sea, lie the <b>Taklamakan</b> and the <b>Gobi</b>. The Himalayas and the ' +
        'Tibetan Plateau block the wet monsoon winds: this is called a <b>rain shadow</b>. Winters are freezing and ' +
        'summers are hot.',
      view: { bbox: [68, 22, 118, 50] },
      lines: [],
      arrows: [
        { from: [88.4, 22.6], to: [88.6, 27.6], color: 'blue', flow: true, width: 5, label: 'monsoon rain stops here', curve: 0.1 },
      ],
      labels: [
        { at: [83, 38.8], text: 'Taklamakan', style: 'region', size: 1.2 },
        { at: [108.5, 42.3], text: 'Gobi', style: 'region', size: 1.4 },
        { at: [86, 33], text: 'Tibetan Plateau', style: 'region', size: 0.9 },
        { at: [83.5, 29.6], text: 'Himalayas', style: 'range', angle: 18 },
        { at: [83, 42.6], text: 'Tian Shan', style: 'range', angle: -8 },
        { at: [87, 36.1], text: 'Kunlun', style: 'range', angle: 4 },
      ],
      markers: [
        { at: 'Kashgar', side: 'left' },
        { at: 'Hotan', side: 'left' },
        { at: 'Turpan', side: 'right' },
        { at: 'Dunhuang', side: 'below' },
        { at: 'Ulaanbaatar', side: 'right' },
        { at: 'Flaming Cliffs', icon: '🦕', label: 'dinosaur eggs', side: 'below' },
      ],
      notes:
        'The Taklamakan is a sand sea in a basin ringed by mountains; the Silk Road split to go round it, from oasis town ' +
        'to oasis town (Kashgar, Hotan, Turpan, Dunhuang): link to the Silk Road map. Its name is often said to mean ' +
        '"go in and you won\'t come out", but that is a folk story; the real meaning is uncertain. The Gobi, in Mongolia ' +
        'and China, is mostly gravel and rock. In 1923 explorers found nests of dinosaur eggs at the Flaming Cliffs, the first ' +
        'that scientists recognised as dinosaur eggs. Two-humped Bactrian camels live here; wild ones are critically endangered. Temperatures in ' +
        'the Gobi can go from about −40 °C in winter to over 40 °C in summer. Ask: what is a rain shadow? Find one more ' +
        'on this map (Tibet itself).',
    },
    {
      id: 'ladakh-and-spiti',
      clear: true,
      title: 'Cold deserts: Ladakh and Spiti',
      caption:
        'High in the Himalayas, <b>Ladakh</b> and <b>Spiti</b> are <b>cold deserts</b>. The big mountains catch the ' +
        'monsoon clouds first, so Leh gets only about <b>100 mm</b> of rain and snow a year. In winter it can fall to ' +
        '−20 °C and below.',
      view: { bbox: [74, 30.8, 80.8, 36.2] },
      media: ['nubra-camels'],
      relief: true,
      showStates: true,
      arrows: [
        { from: [76.2, 30.6], to: [76.8, 32.4], color: 'blue', flow: true, width: 5, label: 'monsoon clouds rain out here', curve: -0.15 },
      ],
      labels: [
        { at: [77.6, 34.3], text: 'Ladakh', style: 'region', size: 1.2 },
        { at: [78.0, 32.45], text: 'Spiti', style: 'region' },
        { at: [76.0, 33.1], text: 'Great Himalaya', style: 'range', angle: -35 },
        { at: [77.0, 35.4], text: 'Karakoram', style: 'range', angle: -25 },
      ],
      markers: [
        { at: 'Leh', side: 'right' },
        { at: 'Hunder', label: 'Hunder, Nubra', side: 'left', media: 'nubra-camels' },
        { at: 'Kaza', side: 'right' },
      ],
      notes:
        'Leh is about 3,500 m up; Kaza in Spiti about 3,800 m. Thin, dry air means hot sun by day and freezing nights. ' +
        'Farmers grow barley and peas with water from melting snow, led along channels. Some villages build ice stupas: ' +
        'tall cones of winter ice that melt slowly in spring, just when the fields need water. In the Nubra valley near ' +
        'Hunder live two-humped Bactrian camels, said to come from the old caravans to Central Asia. Snow leopards, ibex and ' +
        'yaks live here, and Changthangi goats give pashmina wool. In 2025 UNESCO listed the Cold Desert Biosphere Reserve ' +
        'in Spiti and Lahaul as part of its world network. Ask: how is this desert like the Gobi?',
    },
    {
      id: 'antarctica',
      clear: true,
      title: 'Antarctica: the biggest desert of all',
      caption:
        'The biggest desert on Earth is <b>Antarctica</b>. Very cold air holds almost no water, so less snow falls ' +
        'inland each year than rain falls in the Thar. But the snow never melts, and over millions of years it has built ' +
        'ice up to <b>4 km thick</b>.',
      view: 'world',
      media: ['dry-valleys'],
      relief: false,
      showStates: false,
      countries: { Antarctica: '#d9ecf7' },
      highlightLabels: false,
      markers: [
        { at: 'Vostok Station', label: 'Vostok: −89.2 °C', side: 'left' },
        { at: 'McMurdo Dry Valleys', label: 'Dry Valleys', side: 'right', media: 'dry-valleys' },
        { at: 'Maitri', label: 'Maitri (India)', side: 'right' },
        { at: 'Bharati', label: 'Bharati (India)', side: 'right' },
      ],
      notes:
        'Antarctica is about 14 million km², over four times India. The high plateau gets less than about 50 mm of ' +
        'water a year as snow. The coldest air temperature ever measured, −89.2 °C, was at Vostok station on 21 July 1983. ' +
        'The ice holds about 70% of the world\'s fresh water. In the McMurdo Dry Valleys the ground is bare rock and ' +
        'gravel: some of the driest places on Earth. The Arctic is counted as the second-biggest desert, then the Sahara. ' +
        'India runs two research stations, Maitri and Bharati. On a flat map Antarctica is stretched into a thin strip: ' +
        'look at it on a globe to see its real round shape. Ask: is a place full of ice really a desert? (Yes: a ' +
        'desert is about how little falls from the sky, not how much water is lying around.)',
    },
    {
      id: 'growing-and-shrinking',
      clear: true,
      title: 'Deserts that grow and shrink',
      caption:
        'When too many trees are cut and too many animals graze at a desert\'s edge, and the rains fail, good land can ' +
        'turn to dust. This is <b>desertification</b>. The countries in green are planting a <b>Great Green Wall</b> ' +
        'of trees and fields along the Sahara\'s southern edge.',
      view: { bbox: [-20, 0, 52, 34] },
      // Natural Earth's Sahara takes in the Sahel, where the Wall is planted: no shading here.
      deserts: null,
      countries: {
        Senegal: 'green', Mauritania: 'green', Mali: 'green', 'Burkina Faso': 'green', Niger: 'green', Nigeria: 'green',
        Chad: 'green', Sudan: 'green', Eritrea: 'green', Ethiopia: 'green', Djibouti: 'green',
      },
      highlightLabels: false,
      arrows: [
        { from: [-16.5, 15.2], via: [[-5, 14.6], [8, 13.6], [20, 13.6], [33, 14]], to: [42.8, 11.8], color: '#2e7d32',
          width: 9, head: false, label: 'Great Green Wall', labelAt: 0.5, duration: 4000 },
      ],
      labels: [
        { at: [18, 27.5], text: 'Sahara', style: 'region', size: 1.5 },
        { at: [-1, 16.6], text: 'Sahel', style: 'region', size: 0.9 },
      ],
      markers: [{ at: 'Tassili n\'Ajjer', icon: '🦒', label: 'rock paintings', side: 'left' }],
      notes:
        'Deserts change naturally too. About 11,000 to 5,000 years ago the Sahara was green, with lakes, grass, hippos and ' +
        'giraffes: rock paintings at Tassili n\'Ajjer show cattle and wild animals. The Sahel, the strip just south of the ' +
        'Sahara, had terrible droughts in the 1970s and 80s. The Great Green Wall was launched in 2007 by the African Union ' +
        'and aims to bring back 100 million hectares of land by 2030 across these 11 countries (more have joined since). ' +
        'It is far behind: counts of what is done vary from a few million to about 18 million hectares, depending on what ' +
        'is counted. It is not one line of trees but many projects; in Niger farmers let tree stumps regrow, and in Burkina ' +
        'Faso they dig small pits (zaï) to catch rain. In India, a 2021 ISRO atlas found close to a third of the land ' +
        'damaged in some way, and an Aravalli Green Wall project was started in 2023. Ask: is a desert a bad thing? ' +
        '(No: real deserts are homes to many plants and animals. The worry is good land turning dry and bare.)',
    },
  ],
});
