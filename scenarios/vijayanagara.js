// Vijayanagara and the Deccan, 1300s–1600s: the Delhi Sultanate in the south, the new kingdoms of
// Vijayanagara and the Bahmanis, the five Deccan Sultanates, Krishnadevaraya, the horse trade,
// Talikota and the ruins at Hampi. Historical borders: 1400, 1500, 1530 and 1600 (all rough here:
// the notes on each step say where they go wrong).
Atlas.addPlaces({
  'Hampi': [76.46, 15.335], // the Virupaksha temple, in the ruins of Vijayanagara
  'Daulatabad': [75.21, 19.94], // Devagiri
  'Warangal': [79.60, 17.97],
  'Halebidu': [76.00, 13.21], // Dwarasamudra, the Hoysala capital
  'Madurai': [78.12, 9.93],
  'Gulbarga': [76.83, 17.33], // Kalaburagi
  'Bidar': [77.52, 17.91],
  'Mudgal': [76.43, 16.01],
  'Achalpur': [77.51, 21.26], // Ellichpur, capital of Berar
  'Kondavidu': [80.05, 16.26],
  'Bhatkal': [74.56, 13.97],
  'Talikota': [76.31, 16.47],
  'Penukonda': [77.59, 14.08],
  'Chandragiri': [79.32, 13.59],
  'Vellore': [79.13, 12.92],
  'Srirangapatna': [76.68, 12.42],
});

Atlas.addScenario({
  id: 'vijayanagara',
  title: 'Vijayanagara and the Deccan',
  group: 'History',
  color: 'green', // this map's colour in Meanwhile lists
  description: 'The City of Victory on the Tungabhadra, its rivals the Deccan Sultanates, horses from across the sea, Talikota and the ruins of Hampi.',
  projection: 'equalEarth',
  center: 80,
  view: { bbox: [68, 6, 90, 30] },
  // Pictures. Credits and sources: media/vijayanagara/CREDITS.md
  media: {
    boulders: {
      image: 'media/vijayanagara/boulders.jpg',
      title: 'A city among the boulders',
      caption: 'The view from Matanga Hill: piles of granite boulders, the Tungabhadra river, and the long stone bazaar of one of the city\'s temples.',
      credit: 'Photo: Vyacheslav Argenberg, 2011 · CC BY 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Hampi,_India,_Rocky_landscape_of_Hampi,_Granite_rocks_of_Matanga_Hill.jpg',
    },
    'gulbarga-mosque': {
      image: 'media/vijayanagara/gulbarga-mosque.jpg',
      title: 'The great mosque in Gulbarga fort',
      caption: 'Built by the Bahmani sultans in their first capital, around 1367. Its prayer hall is covered by many small domes. Photographed in 1880.',
      credit: 'Photo: Lala Deen Dayal, 1880 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Great_Mosque_in_Gulbarga_Fort..jpg',
    },
    'virupaksha-1856': {
      image: 'media/vijayanagara/virupaksha-1856.jpg',
      title: 'The Virupaksha temple',
      caption: 'The temple by the river is older than the city itself, and people still worship there today. This is one of the first photographs of Hampi, taken in 1856.',
      credit: 'Photo: Alexander Greenlaw, 1856 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Virupaksha_Temple_Complex_1856_photo.jpg',
    },
    'kings-balance-1856': {
      image: 'media/vijayanagara/kings-balance-1856.jpg',
      title: "The King's Balance",
      caption: 'A tall stone frame for a giant pair of scales. On special days, it is said, the king was weighed against gold or grain, which was then given away.',
      credit: 'Photo: Alexander Greenlaw, 1856 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Hampi_King%27s_Balance_Vitthala_temple_street_entrance_near_river_1856_photo.jpg',
    },
    krishnadevaraya: {
      image: 'media/vijayanagara/krishnadevaraya.jpg',
      title: 'Krishnadevaraya and his queens',
      caption: 'Metal statues of the king with his queens Chinna Devi and Tirumala Devi, made in his own time for the temple at Tirumala, where they still stand.',
      credit: 'Tirupati Devasthanam Epigraphical Report, 1930 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Bronze_statues_of_King_Krishnadevaraya_and_his_queen_consorts,_Chinna_Devi_and_Tirumala_Devi.jpg',
    },
    'throne-relief': {
      image: 'media/vijayanagara/throne-relief.jpg',
      title: 'The great platform',
      caption: 'Carvings on the royal platform, where the king watched the nine-day Mahanavami festival. Find the elephants, the horses and the hunters. Paes saw this festival.',
      credit: 'Photo: Sudhir Kumar D, 2013 · CC BY-SA 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Relief_on_side_of_Royal_Throne_Hampi.jpg',
    },
    'vittala-1856': {
      image: 'media/vijayanagara/vittala-1856.jpg',
      title: 'The Vittala temple, 300 years later',
      caption: 'Photographed in 1856, about 300 years after the city was left. Bushes grow in the courtyard around the stone chariot.',
      credit: 'Photo: Alexander Greenlaw, 1856 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Garuda_Temple,_Maha_Mandapa_and_Eastern_Gopura,_Vitthala_Temple_Complex_1856_photo.jpg',
    },
    'sriranga-coin': {
      image: 'media/vijayanagara/sriranga-coin.jpg',
      title: 'Tiny gold coins',
      caption: 'Gold coins called fanams, made in the name of Sriranga III, the last king. They are shown much bigger than life: the copper coin at the top is a small American cent.',
      credit: 'Photo: Scott Semans · CC BY 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Gold_Double_Fannam_-_Srirangaraya_III_of_Vijayanagar_(1642-1679)_M927a_-_Scott_Semans.png',
    },
    'stone-chariot': {
      image: 'media/vijayanagara/stone-chariot.jpg',
      title: 'The stone chariot',
      caption: 'A small shrine for Garuda, the eagle who carries the god Vishnu, carved to look like a temple chariot. It is on the back of the ₹50 note.',
      credit: 'Photo: Suraj S Rao, 2018 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Stone_Chariot_Vittala_Temple.jpg',
    },
  },
  steps: [
    {
      id: 'delhi-reaches-south',
      year: '1310s–1330s',
      title: 'Delhi reaches the south',
      caption:
        'Around <b>1310</b>, armies of the <b>Delhi Sultanate</b> ride all the way south to Madurai. ' +
        'By the 1330s Delhi rules most of India. But the south is very far from Delhi, and hard to hold.',
      view: { bbox: [66, 6, 92, 33] },
      history: { year: 1400, colors: { 'Sultanate of Delhi': 'blue' }, names: { 'Sultanate of Delhi': 'Delhi Sultanate' } },
      arrows: [
        { from: 'Delhi', via: ['Daulatabad', 'Halebidu'], to: 'Madurai', label: 'Malik Kafur 1310–11', token: '🐎', color: 'blue', labelAt: 0.55 },
      ],
      markers: [
        { at: 'Delhi', kind: 'capital', side: 'left' },
        { at: 'Daulatabad', label: 'Devagiri (Daulatabad)', kind: 'city', side: 'left' },
        { at: 'Warangal', kind: 'city', side: 'right' },
        { at: 'Halebidu', label: 'Dwarasamudra', kind: 'city', side: 'left' },
        { at: 'Madurai', kind: 'city', side: 'right' },
      ],
      notes:
        "Alauddin Khalji's general Malik Kafur raided the four big southern kingdoms: the Yadavas at Devagiri (1308), " +
        'the Kakatiyas at Warangal (1310), the Hoysalas at Dwarasamudra and the Pandyas at Madurai (1311), and went home ' +
        'with huge treasure. Under Muhammad bin Tughlaq, Delhi took Warangal for good (1323) and in 1327 moved its capital ' +
        'to Devagiri, renamed Daulatabad, then moved back. Revolts soon followed: Madurai (1335), Vijayanagara (1336), ' +
        'the Bahmanis (1347). About the border: the source calls it 1400, but it looks like the Tughlaq peak of the 1330s; ' +
        "by 1400, after Timur sacked Delhi (1398), the Sultanate was far smaller. Ask: Delhi to Madurai is about 2,000 km. " +
        'How long would that take on horseback, and why does it make a kingdom hard to rule?',
    },
    {
      id: 'harihara-and-bukka',
      year: 1336,
      title: 'Harihara and Bukka',
      caption:
        'In <b>1336</b> two brothers, <b>Harihara</b> and <b>Bukka</b>, start a new kingdom by the <b>Tungabhadra</b> river. ' +
        'Its capital is <b>Vijayanagara</b>, the "City of Victory". Rocky hills and the river make it hard to attack.',
      clear: true,
      history: null,
      relief: true,
      showStates: false,
      view: { bbox: [71, 9, 85, 21] },
      rivers: ['Tungabhadra', 'Krishna', 'Godavari', 'Kaveri'],
      labels: [{ at: [77.6, 18.6], text: 'Deccan Plateau', style: 'region', size: 1.2 }],
      markers: [{ at: 'Hampi', label: 'Vijayanagara', kind: 'capital', side: 'right', media: 'boulders' }],
      media: ['boulders'],
      notes:
        'Their dynasty is called the Sangama, after their father. 1336 is the traditional date; historians are not sure ' +
        'of it, or of where the brothers came from. One story says they served the Kakatiya kings of Warangal, were taken ' +
        "to Delhi, and were sent back south to rule for the Sultan, then broke away. Others see them as Kannada chiefs " +
        'serving the Hoysala king. Tradition says the sage Vidyaranya guided them. The relief shows the Deccan, an old ' +
        'plateau of hard rock: around Hampi the granite has weathered into piles of giant boulders. The ruins are called ' +
        'Hampi after Pampa, an old name of the Tungabhadra. Ask: why build a capital among rocks and next to a river?',
    },
    {
      id: 'bahmani-sultanate',
      year: 1347,
      title: 'A sultanate to the north',
      caption:
        'In <b>1347</b> nobles in the Deccan rebel against Delhi too and start the <b>Bahmani Sultanate</b>, ruled from ' +
        '<b>Gulbarga</b>. Now two new kingdoms sit side by side, with the <b>Krishna</b> river roughly between them.',
      relief: false,
      showStates: true,
      view: { bbox: [70, 8, 87, 24] },
      rivers: ['Tungabhadra', 'Krishna'],
      history: {
        year: 1500,
        colors: { Bijapur: 'teal', Ahmadnagar: 'teal', Golkonda: 'teal', Bidar: 'teal', Vijayanagara: 'green' },
      },
      highlightLabels: false,
      clear: true,
      labels: [
        { at: [77.2, 19.6], text: 'Bahmani Sultanate', style: 'region', size: 1.2 },
        { at: [77.6, 12.4], text: 'Vijayanagara', style: 'region', size: 1.2 },
      ],
      markers: [
        { at: 'Gulbarga', label: 'Gulbarga', kind: 'capital', side: 'left', media: 'gulbarga-mosque' },
        { at: 'Bidar', label: 'Bidar (capital from the 1420s)', kind: 'city', side: 'right' },
        { at: 'Hampi', label: 'Vijayanagara', kind: 'capital', side: 'left' },
      ],
      media: ['gulbarga-mosque'],
      notes:
        'The founder was Alauddin Hasan Bahman Shah. The capital moved from Gulbarga to Bidar in the 1420s. The borders ' +
        'drawn are from about 1500 (the chip says so), the four later sultanates coloured as one: in 1347 both kingdoms ' +
        'were smaller. Vijayanagara grew by taking the Hoysala lands (by the 1340s) and the Sultanate of Madurai ' +
        "(about 1371, won by Bukka's son Kumara Kampana; his wife Gangadevi wrote a Sanskrit poem about it). " +
        'Ask: two young kingdoms, both born from revolts against Delhi. Would you expect them to be friends?',
    },
    {
      id: 'raichur-doab',
      year: '1350s–1520',
      title: 'The land between two rivers',
      caption:
        'Between the <b>Krishna</b> and the <b>Tungabhadra</b> lies a rich wedge of farmland: the <b>Raichur doab</b>. ' +
        '"Doab" means "two waters". For almost 200 years the two kingdoms fight over it, again and again.',
      view: { bbox: [74.2, 14.2, 79.4, 18.2] },
      labels: [{ at: [76.6, 15.75], text: 'Raichur doab', style: 'region', size: 1.2 }],
      markers: [
        { at: 'Raichur', icon: '🏰', label: 'Raichur fort', side: 'right' },
        { at: 'Mudgal', icon: '🏰', label: 'Mudgal fort', side: 'left' },
      ],
      notes:
        'The doab had good black soil and two strong forts, Raichur and Mudgal; it changed hands many times. The wars were ' +
        'about land, taxes and trade routes, not simply about religion: Vijayanagara took Muslim archers and horsemen ' +
        'into its army (Devaraya II did so in the 1430s), and the rulers on both sides made and broke alliances with ' +
        'each other. Much of what we know of these wars comes from chroniclers writing for one side, such as Ferishta for ' +
        'the sultans, so the numbers are often exaggerated. Ask: can you find another doab in India? (The Ganga–Yamuna doab; ' +
        "the Punjab's doabs between its five rivers.)",
    },
    {
      id: 'five-deccan-sultanates',
      year: '1490–1520',
      title: 'Five Deccan Sultanates',
      caption:
        'The Bahmani Sultanate breaks up into five kingdoms: <b>Bijapur</b>, <b>Ahmadnagar</b>, <b>Golconda</b>, ' +
        '<b>Bidar</b> and <b>Berar</b>. These are the <b>Deccan Sultanates</b>. They often fight each other, and Vijayanagara.',
      clear: true,
      view: { bbox: [70, 8, 87, 24] },
      rivers: ['Tungabhadra', 'Krishna'],
      history: {
        year: 1500,
        colors: { Bijapur: 'teal', Ahmadnagar: 'purple', Golkonda: 'blue', Bidar: 'brown', Vijayanagara: 'green' },
        names: { Golkonda: 'Golconda' },
      },
      highlightLabels: true,
      markers: [
        // The coloured regions already carry these names: dots only.
        { at: 'Bijapur', label: '', kind: 'capital' },
        { at: 'Ahmednagar', label: '', kind: 'capital' },
        { at: 'Golconda', label: '', kind: 'capital' },
        { at: 'Bidar', label: '', kind: 'capital' },
        { at: 'Achalpur', label: 'Berar (Ellichpur)', kind: 'capital', side: 'right' },
      ],
      notes:
        "The Bahmani governors broke away one by one: Ahmadnagar (the Nizam Shahs), Bijapur (the Adil Shahs) and Berar (the " +
        "Imad Shahs) around 1490, Golconda (the Qutb Shahs) around 1518, while the Barid Shahs ruled from Bidar in the " +
        'name of the last Bahmani sultans until the 1520s. Dates differ between books. The border map has no Berar: its ' +
        'land is drawn inside Ahmadnagar (which did take it, in 1574). Golconda is spelled Golkonda in the source. ' +
        'Ask: five neighbours, all ambitious. What happens to the kingdom next door?',
    },
    {
      id: 'city-of-victory',
      year: 1500,
      title: 'The City of Victory',
      caption:
        'By <b>1500</b> Vijayanagara is one of the <b>biggest cities in the world</b>. It has giant temples, palaces, ' +
        'busy bazaars, water tanks and canals, and rings of stone walls one inside another.',
      clear: true,
      view: { bbox: [72, 10, 82, 19] },
      history: {
        year: 1500,
        colors: { Bijapur: 'teal', Ahmadnagar: 'purple', Golkonda: 'blue', Bidar: 'brown', Vijayanagara: 'green' },
        names: { Golkonda: 'Golconda' },
      },
      markers: [{ at: 'Hampi', label: 'Vijayanagara', kind: 'capital', side: 'right', media: 'virupaksha-1856' }],
      media: ['virupaksha-1856', 'kings-balance-1856'],
      notes:
        'Nobody counted the people. One well-known estimate (Tertius Chandler) puts it at about 500,000 around 1500, ' +
        'second only to Beijing; other historians think it was smaller, perhaps a few hundred thousand. Even the lower ' +
        'guesses make it far bigger than London or Rome at the time. The Persian ambassador Abdur Razzaq, who came in 1443, described ' +
        'seven circles of walls. The city had a sacred centre by the river (the Virupaksha and Vittala temples) and a royal ' +
        'centre to the south (palaces, the stepped tank, the elephant stables).',
    },
    {
      id: 'krishnadevaraya',
      year: '1509–1529',
      title: 'Krishnadevaraya',
      caption:
        "<b>Krishnadevaraya</b> is Vijayanagara's most famous king. He wins wars to the east and takes the fort of " +
        '<b>Raichur</b> from Bijapur in 1520. He is also a poet, and writes a long poem in <b>Telugu</b>.',
      view: { bbox: [72.5, 11, 84.5, 21.5] },
      history: {
        year: 1530,
        colors: { Bijapur: 'teal', Ahmadnagar: 'purple', Golkonda: 'blue', Bidar: 'brown', Vijayanagara: 'green', Orissa: 'gold' },
        names: { Golkonda: 'Golconda', Orissa: 'Gajapatis of Odisha' },
      },
      arrows: [
        { from: 'Hampi', to: 'Raichur', token: '🐘', color: 'green', curve: -0.3 },
        { from: 'Hampi', via: [[79.31, 14.87]], to: 'Kondavidu', label: '1513–1518', color: 'green', labelAt: 0.6, delay: 800 },
      ],
      markers: [
        { at: 'Raichur', icon: '⚔️', label: 'Raichur 1520', side: 'left' },
        { at: [79.31, 14.87], icon: '🏰', label: 'Udayagiri', side: 'right' },
        { at: 'Kondavidu', icon: '🏰', label: 'Kondavidu', side: 'right' },
      ],
      media: ['krishnadevaraya'],
      notes:
        'He ruled 1509–1529 (Tuluva dynasty). He took forts from the Gajapati king Prataparudra of Odisha (Udayagiri 1514, ' +
        "Kondavidu 1515) and made peace by marrying his daughter. At Raichur (1520) he beat Ismail Adil Shah of Bijapur; " +
        'some Portuguese gunmen fought on his side. His Telugu poem is the Amuktamalyada; the eight great poets of his ' +
        'court were called the Ashtadiggajas. The funny Tenali Rama stories are folk tales: historians are not sure Tenali ' +
        "Rama was at his court at all. Babur, in his memoirs, called the Raja of Vijayanagara the most powerful of India's " +
        'non-Muslim rulers in land and army. Ask: why might a king want to be known as a poet too?',
    },
    {
      id: 'horses-across-the-sea',
      year: '1500s',
      title: 'Horses from across the sea',
      caption:
        "Horses don't breed well in South India, so armies buy them from <b>Arabia</b> and <b>Persia</b>. Ships carry them " +
        'across the sea to ports like <b>Bhatkal</b> and <b>Goa</b>. A good warhorse costs a fortune.',
      clear: true,
      history: null,
      rivers: null,
      view: { bbox: [42, 6, 82, 30] },
      arrows: [
        { from: 'Hormuz', via: [[59, 24.2], [66, 19]], to: 'Panaji', label: 'from Persia', token: '🐎', color: 'brown', curve: 0 },
        { from: 'Aden', via: [[52, 13.6], [63, 13.8]], to: 'Bhatkal', label: 'from Arabia', token: '🐎', color: 'brown', curve: 0, delay: 600 },
        { from: 'Bhatkal', to: 'Hampi', color: 'green', delay: 1600, curve: 0.2 },
        { from: 'Panaji', to: 'Bijapur', color: 'teal', delay: 1600, curve: -0.2 },
      ],
      markers: [
        { at: 'Hormuz', kind: 'city', side: 'left' },
        { at: 'Aden', kind: 'city', side: 'below' },
        { at: 'Panaji', label: 'Goa', kind: 'city', side: 'left' },
        { at: 'Bhatkal', kind: 'city', side: 'left' },
        { at: 'Hampi', label: 'Vijayanagara', kind: 'capital', side: 'right' },
        { at: 'Bijapur', kind: 'capital', side: 'right' },
      ],
      notes:
        'Both Vijayanagara and the sultanates needed cavalry, and imported horses often did not live long in the hot, ' +
        'humid south, so the trade never stopped. Marco Polo had already described it in the 1290s. In 1510 the Portuguese ' +
        "under Afonso de Albuquerque took Goa from Bijapur and then tried to control the horse trade, selling to whichever " +
        'side suited them. Out of India went cotton cloth, rice, pepper and other spices, iron, and diamonds from the ' +
        'Krishna valley. Ask: what do armies use today instead of horses?',
    },
    {
      id: 'portuguese-visitors',
      year: '1520–1537',
      title: 'Visitors from Portugal',
      caption:
        'Travellers come to see the city. <b>Domingo Paes</b>, from Portugal, visits around <b>1520</b>. He writes that it ' +
        'looks as large as <b>Rome</b>, and very beautiful, with markets full of rubies, diamonds and pearls.',
      clear: true,
      view: { bbox: [72, 11, 80.5, 18] },
      history: {
        year: 1530,
        colors: { Vijayanagara: 'green' },
      },
      arrows: [{ from: 'Panaji', to: 'Hampi', label: 'Paes, about 1520', token: '🧭', color: 'pink' }],
      markers: [
        { at: 'Panaji', label: 'Goa (Portuguese from 1510)', kind: 'city', side: 'left' },
        { at: 'Hampi', label: 'Vijayanagara', kind: 'capital', side: 'right' },
      ],
      media: ['throne-relief'],
      notes:
        'Paes came around 1520–22, in the time of Krishnadevaraya. Fernão Nunes, a horse trader, lived there about ' +
        '1535–37 and wrote a history of the kings. Their writings were found in a library in Paris in the 1890s and put ' +
        "into English by Robert Sewell in A Forgotten Empire (1900). Paes's words: \"What I saw from thence seemed to me " +
        'as large as Rome, and very beautiful to the sight." Earlier visitors included Niccolò de\' Conti from Venice ' +
        '(about 1420) and Abdur Razzaq from Persia (1443). Ask: why are visitors\' accounts useful, and why might they ' +
        'also get things wrong?',
    },
    {
      id: 'talikota',
      year: 1565,
      title: 'Talikota',
      caption:
        'In <b>1565</b> four of the sultanates join together against Vijayanagara. Near <b>Talikota</b> its army is beaten ' +
        'and its leader, <b>Rama Raya</b>, is killed. Over the next months the great city is looted and burnt, and left empty.',
      clear: true,
      view: { bbox: [72, 12, 82, 21.5] },
      rivers: ['Krishna', 'Tungabhadra'],
      history: {
        year: 1530,
        colors: { Bijapur: 'teal', Ahmadnagar: 'purple', Golkonda: 'blue', Bidar: 'brown', Vijayanagara: 'green' },
        names: { Golkonda: 'Golconda' },
      },
      arrows: [
        { from: 'Ahmednagar', to: 'Talikota', color: 'purple', curve: 0.1 },
        { from: 'Bijapur', to: 'Talikota', color: 'teal', curve: 0.1 },
        { from: 'Golconda', to: 'Talikota', color: 'blue', curve: -0.1 },
        { from: 'Bidar', to: 'Talikota', color: 'brown', curve: -0.1 },
      ],
      markers: [
        { at: 'Talikota', icon: '⚔️', label: 'Talikota 1565', side: 'left' },
        { at: 'Hampi', label: 'Vijayanagara', kind: 'capital', side: 'right', media: 'vittala-1856' },
      ],
      media: ['vittala-1856'],
      notes:
        'Fought on 23 January 1565 (some books say 26 January), not at Talikota itself but some way south, near the ' +
        'villages of Rakkasagi and Tangadagi by the Krishna; it is also called the battle of Rakkasa-Tangadi. Rama Raya ' +
        'ruled for the young king Sadashiva Raya. For years he had played the sultans off against each other, which ' +
        'helped push them into an alliance; Berar did not join. It was a war between kingdoms over land and power, and ' +
        'there were Hindu and Muslim soldiers on both sides. The king and the treasury were taken south; an Italian ' +
        'merchant, Cesare Federici, passed by in 1567 and found the city mostly empty. Ask: why would rivals who often ' +
        'fought each other join together?',
    },
    {
      id: 'empire-moves-south',
      year: '1565–1640s',
      title: 'The empire moves south',
      caption:
        'The empire lives on further south, at <b>Penukonda</b>, then <b>Chandragiri</b> and <b>Vellore</b>. But its ' +
        'governors, the <b>Nayakas</b> of Madurai, Thanjavur and Gingee, and the kings of <b>Mysore</b>, slowly become rulers on their own.',
      clear: true,
      view: { bbox: [72, 7, 84, 18] },
      history: { year: 1600, colors: { Vijayanagara: 'green' } },
      highlightLabels: false,
      labels: [{ at: [77.3, 11.2], text: 'Vijayanagara and the Nayakas', style: 'region' }],
      arrows: [
        { from: 'Hampi', via: ['Penukonda'], to: 'Chandragiri', label: 'the capital moves', color: 'grey', dash: true, curve: 0 },
      ],
      markers: [
        { at: 'Hampi', label: 'Vijayanagara (empty)', kind: 'city', side: 'left' },
        { at: 'Penukonda', kind: 'capital', side: 'left' },
        { at: 'Chandragiri', kind: 'capital', side: 'right' },
        { at: 'Vellore', kind: 'city', side: 'below' },
        { at: 'Gingee', kind: 'city', side: 'right' },
        { at: 'Thanjavur', kind: 'city', side: 'right' },
        { at: 'Madurai', kind: 'city', side: 'right' },
        { at: 'Srirangapatna', label: 'Srirangapatna (Mysore)', kind: 'city', side: 'left' },
      ],
      media: ['sriranga-coin'],
      notes:
        "Rama Raya's brother Tirumala founded the last dynasty, the Aravidu, at Penukonda. Venkatapati Raya (ruled " +
        '1586–1614) moved to Chandragiri and Vellore. The Nayakas of Madurai built much of the Meenakshi temple we see ' +
        'today; the Wodeyars of Mysore took Srirangapatna in 1610, and Mysore\'s Dasara is often said to continue ' +
        "Vijayanagara's Mahanavami festival. In 1639 a local chief under the king at Chandragiri let the English East India " +
        'Company build Fort St George, the start of Madras (Chennai). The last king, Sriranga III, lost his lands to ' +
        'Bijapur and Golconda by about 1650. The 1600 borders are wrong here: they still draw the whole empire, including ' +
        'Hampi and the Raichur doab, which the sultans had taken.',
    },
    {
      id: 'hampi-today',
      year: 'Today',
      title: 'Hampi today',
      caption:
        'The ruins at <b>Hampi</b>, in Karnataka, are a <b>UNESCO World Heritage Site</b>. You can walk among giant boulders ' +
        'to temples, bazaars, palaces and stables for elephants. The stone chariot is even on the <b>₹50 note</b>.',
      clear: true,
      history: null,
      view: { bbox: [72.5, 11, 80.5, 18.5] },
      states: { Karnataka: 'green' },
      highlightLabels: true,
      rivers: ['Tungabhadra', 'Krishna'],
      markers: [
        { at: 'Hampi', icon: '🏛️', label: 'Hampi', side: 'right', media: 'stone-chariot' },
        { at: 'Bengaluru', kind: 'capital', side: 'right' },
      ],
      media: ['stone-chariot', 'boulders'],
      notes:
        'Listed in 1986 as the Group of Monuments at Hampi. From 1999 to 2006 it was on the list of World Heritage in ' +
        'Danger, because of new roads and bridges. The Virupaksha temple is still used for worship, and the yearly Hampi ' +
        'Utsav festival is held among the ruins. The stone chariot (a shrine to Garuda in the Vittala temple) is on the ' +
        'back of the ₹50 note issued since 2017. Ask: if you could visit, what would you want to see first?',
    },
  ],
});
