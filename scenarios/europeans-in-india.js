// Europeans arrive by sea, 1498–1961: the spice trade, Vasco da Gama, and the Portuguese, Dutch,
// English, Danish and French trading companies on India's coasts. The historical borders exist only
// from Persia to Burma, so the world-wide steps use today's countries for the European homelands.
Atlas.addPlaces({
  'Malindi': [40.12, -3.22], // Kenya: where Vasco da Gama found a pilot
  'Diu': [70.98, 20.71],
  'Daman': [72.83, 20.41],
  'Pulicat': [80.32, 13.42], // Dutch Fort Geldria
  'Masulipatnam': [81.13, 16.17], // Machilipatnam
  'Chandernagore': [88.37, 22.87], // Chandannagar
  'Mahé': [75.53, 11.70],
  'Karaikal': [79.84, 10.92],
  'Yanam': [82.21, 16.73],
  'Wandiwash': [79.62, 12.50], // Vandavasi
  'Galle': [80.22, 6.03],
  'Malacca': [102.25, 2.19], // Melaka
  'Banda Islands': [129.90, -4.53], // the Spice Islands of nutmeg
  'Lorient': [-3.37, 47.75], // home port of the French East India Company
});

Atlas.addScenario({
  id: 'europeans-in-india',
  title: 'Europeans arrive by sea, 1498–1961',
  group: 'History',
  color: 'teal',
  description: 'Pepper, Vasco da Gama, and the Portuguese, Dutch, English, Danish and French on India\'s coasts.',
  projection: 'equalEarth',
  center: 80,
  view: { bbox: [56, 6, 98, 36] },
  // Pictures, used by steps and markers below. Credits and sources: media/europeans-in-india/CREDITS.md
  media: {
    pepper: {
      image: 'media/europeans-in-india/pepper.jpg',
      title: 'Picking pepper in south India',
      caption:
        'From a French copy of Marco Polo\'s travels, painted around 1410. 👀 The painters had never been to India: ' +
        'they imagined it from the story. Pepper really grows on vines, not little bushes.',
      credit: 'Boucicaut Master and Mazarine Master, c. 1410–12 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Le_livre_des_merveilles_de_Marco_Polo-pepper.jpg',
    },
    'vasco-da-gama': {
      image: 'media/europeans-in-india/vasco-da-gama.jpg',
      title: 'Vasco da Gama',
      caption: 'Painted around 1524, the year he went back to India for the last time. He died in Cochin that December.',
      credit: 'Gregório Lopes (attributed), c. 1524 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Greg%C3%B3rio_Lopes_-_Vasco_da_Gama_(ca_1524).jpg',
    },
    cantino: {
      image: 'media/europeans-in-india/cantino.jpg',
      title: 'A new map of the world, 1502',
      caption:
        'Made in Lisbon just after the first voyages to India, and smuggled to Italy by a spy. Find Africa in the middle: ' +
        'it is one of the first maps to show its whole shape. India is the pointed land to its right.',
      credit: 'Anonymous Portuguese mapmaker, 1502 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Cantino_planisphere_(1502).jpg',
    },
    albuquerque: {
      image: 'media/europeans-in-india/albuquerque.jpg',
      title: 'Afonso de Albuquerque',
      caption: 'Painted some years after his death in 1515. The words at the top say he "took the city of Goa twice".',
      credit: 'Unknown Portuguese painter, after 1545 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Retrato_de_Afonso_de_Albuquerque_(ap%C3%B3s_1545)_-_Autor_desconhecido.png',
    },
    galle: {
      image: 'media/europeans-in-india/galle.jpg',
      title: 'The Dutch fort at Galle, Sri Lanka',
      caption: 'The Portuguese started it, and the Dutch rebuilt it in stone after 1640. People still live and work inside its walls.',
      credit: 'Photo: Jan Kranendonk, 1992 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Galle_Fort_wall_and_lighthouse.jpg',
    },
    'fort-st-george': {
      image: 'media/europeans-in-india/fort-st-george.jpg',
      title: 'Fort St George, Madras, 1754',
      caption: 'The Company\'s fort, seen from the sea. Count the ships. Madras had no harbour then: small boats carried goods through the surf.',
      credit: 'Jan van Ryne, 1754 (Rijksmuseum) · CC0',
      link: 'https://commons.wikimedia.org/wiki/File:Gezicht_op_Fort_Saint_George_te_Madras_Fort_St._George_on_the_Coromandel_Coast._Belonging_to_the_East_India_Company_of_England_(titel_op_object)_Nederzettingen_van_de_VOC_(serietitel),_RP-P-1932-439.jpg',
    },
    dansborg: {
      image: 'media/europeans-in-india/dansborg.jpg',
      title: 'Fort Dansborg, Tranquebar',
      caption: 'The Danish fort, begun in 1620, still stands by the sea at Tharangambadi in Tamil Nadu. Today it is a museum.',
      credit: 'Photo: Esben Agersnap, 2006 · CC BY-SA 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Fort_Dansborg.JPG',
    },
    diwani: {
      image: 'media/europeans-in-india/diwani.jpg',
      title: 'The Mughal emperor gives Clive the diwani, 1765',
      caption:
        'Painted in London in 1818 by Benjamin West, who never went to India. 👀 Whose picture? It shows the moment the ' +
        'Company won the right to collect the taxes of Bengal, Bihar and Orissa.',
      credit: 'Benjamin West, 1818 · Public domain',
      link: "https://commons.wikimedia.org/wiki/File:Shah_'Alam_conveying_the_grant_of_the_Diwani_to_Lord_Clive.jpg",
    },
    'bom-jesus': {
      image: 'media/europeans-in-india/bom-jesus.jpg',
      title: 'The Basilica of Bom Jesus, Old Goa',
      caption: 'Finished in 1605, when Goa was the Portuguese capital in Asia. The old churches of Goa are a World Heritage Site. ' +
        'Goan food, music and many family names still mix Indian and Portuguese ways, and Konkani has borrowed many Portuguese words.',
      credit: 'Photo: iMahesh, 2024 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Front_Elevation_of_Basilica_of_Bom_Jesus.jpg',
    },
  },
  steps: [
    {
      id: 'pepper',
      year: '1400s',
      title: 'Why pepper mattered',
      caption:
        'Europe could not grow <b>pepper</b>, cinnamon, cloves or nutmeg, and people paid a fortune for them. ' +
        'The spices came from India and islands further east, by ship to Arabia and Egypt, then on to <b>Venice</b>. ' +
        'Every trader on the way took a share.',
      view: { bbox: [-15, -14, 134, 50] },
      countries: { Portugal: 'green' },
      highlightLabels: false,
      arrows: [
        { from: 'Banda Islands', via: [[121, -7], [111, -4.8], [107.3, -2.6], [104.6, 0.6], [103.5, 1.1]], to: 'Malacca', color: 'brown' },
        { from: 'Malacca', via: [[98, 5.5], [92, 6.5], [82, 5.2], [76.6, 7.4], [75.4, 9.8]], to: 'Kozhikode', color: 'brown', delay: 1500 },
        { from: 'Kozhikode', via: [[62, 13], 'Aden', [43.4, 12.6], [40, 17.5], [35.5, 25], [32.6, 29.5]], to: 'Cairo', color: 'brown', token: '⛵', label: 'pepper', labelAt: 0.25, delay: 3000 },
        { from: 'Cairo', via: ['Alexandria', [22, 34.5], [18.5, 39.5], [15.5, 42.6]], to: 'Venice', color: 'brown', token: '⛵', delay: 5000 },
      ],
      markers: [
        { at: 'Banda Islands', label: 'Spice Islands: cloves, nutmeg', side: 'below' },
        { at: 'Kozhikode', label: 'Calicut', kind: 'city', side: 'right' },
        { at: 'Colombo', label: 'Ceylon: cinnamon', side: 'right' },
        { at: 'Venice', side: 'right' },
        { at: 'Lisbon', label: 'Portugal: left out', side: 'below' },
      ],
      media: ['pepper'],
      notes:
        'Pepper grows on vines on the Malabar coast (Kerala); cinnamon is the bark of a tree in Sri Lanka; cloves and nutmeg ' +
        'came from small islands in what is now eastern Indonesia. Another route went up the Persian Gulf and overland to ' +
        'the Mediterranean. Textbooks often say the Turks "closed" the old routes after taking Constantinople in 1453; most ' +
        'historians now say the spices kept flowing, but through many middlemen (Indian, Arab, Egyptian and Venetian ' +
        'merchants), so they were dear in Europe. Portugal, at the far end, wanted to cut them out. ' +
        'Ask: why would each trader on the way put the price up?',
    },
    {
      id: 'round-africa',
      year: 1497,
      title: 'Round the bottom of Africa',
      caption:
        'In 1488 the Portuguese captain <b>Bartolomeu Dias</b> sailed round the southern tip of Africa, the <b>Cape of Good Hope</b>. ' +
        'In July 1497 <b>Vasco da Gama</b> set out from Lisbon with four ships to sail all the way to India.',
      view: { bbox: [-32, -40, 62, 46] },
      clear: true,
      arrows: [
        { from: 'Lisbon', via: [[-12, 34], [-22, 16], [-27, -2], [-22, -22], [2, -35]], to: 'Cape of Good Hope', color: 'green', token: '⛵', label: 'months out of sight of land', labelAt: 0.45, duration: 4500 },
        { from: 'Cape of Good Hope', via: [[28, -36], [36, -29], [41, -18], [42, -10], [41.5, -5]], to: 'Malindi', color: 'green', token: '⛵', delay: 4500, duration: 3000 },
      ],
      markers: [
        { at: 'Lisbon', side: 'right' },
        { at: 'Cape of Good Hope', label: 'Cape of Good Hope', side: 'right' },
        { at: 'Malindi', label: 'Malindi, April 1498', side: 'right' },
      ],
      media: ['vasco-da-gama'],
      notes:
        'Da Gama swung far out into the South Atlantic to catch the winds, and was out of sight of land for about three months, ' +
        'longer than Columbus on his way to the Americas in 1492. On the East African coast the rulers of Mombasa were hostile, ' +
        'but the ruler of Malindi welcomed him. Ask: why not just sail straight down the coast? (Winds and currents push against you.)',
    },
    {
      id: 'calicut',
      year: 1498,
      title: 'Vasco da Gama reaches Calicut',
      caption:
        'At <b>Malindi</b>, a pilot who knew the Indian Ocean joined the ships. With the <b>monsoon</b> wind behind them they ' +
        'crossed to India in under a month, and reached <b>Calicut</b> (Kozhikode) in May 1498.',
      view: { bbox: [34, -14, 84, 22] },
      arrows: [
        { from: 'Malindi', to: 'Kozhikode', color: 'green', token: '⛵', label: 'under a month', labelAt: 0.5, curve: 0.1 },
      ],
      markers: [
        { at: 'Kozhikode', label: 'Calicut, 20 May 1498', side: 'right' },
      ],
      media: ['cantino'],
      notes:
        'They landed near Kappad, north of Calicut. The ruler, the Zamorin (Samoothiri), was not impressed by their simple gifts, ' +
        'and the Arab and Indian merchants already trading there were not pleased to see them. Who the pilot was is not known ' +
        'for sure: Portuguese records call him a Gujarati; the old story that he was the famous Arab navigator Ibn Majid is ' +
        'doubted by most historians. Indian, Arab and Chinese sailors had crossed this ocean for centuries: what was new was a ' +
        'European ship arriving from the Atlantic. About 170 men set out; perhaps 55 came home in 1499.',
    },
    {
      id: 'goa',
      year: 1510,
      title: 'The Portuguese take Goa',
      caption:
        'The Portuguese came back with guns and warships. In 1510 <b>Afonso de Albuquerque</b> took <b>Goa</b> from the Sultan of ' +
        'Bijapur, and it became their capital in Asia. They built <b>forts</b> along the coasts and made other ships buy a pass to sail.',
      view: { bbox: [50, -2, 106, 30] },
      clear: true,
      countries: null,
      markers: [
        { at: 'Panaji', label: 'Goa 1510', kind: 'capital', side: 'left' },
        { at: 'Kochi', label: 'Cochin 1503', side: 'left' },
        { at: 'Kannur', label: 'Cannanore 1505', side: 'left' },
        { at: 'Diu', label: 'Diu 1535', side: 'left' },
        { at: 'Daman', label: 'Daman 1559', side: 'right' },
        { at: 'Hormuz', label: 'Hormuz 1515', side: 'above' },
        { at: 'Malacca', label: 'Malacca 1511', side: 'left' },
        { at: 'Colombo', label: 'Colombo 1518', side: 'right' },
      ],
      media: ['albuquerque'],
      notes:
        'The fort at Cochin (1503) was the first European fort in India. Goa was taken in March 1510, lost, and taken again in ' +
        'November; it became the capital of Portuguese Asia in 1530. Ships without a Portuguese pass (a <i>cartaz</i>) could be seized, so the "free sea" of earlier times was ' +
        'fought over. The Portuguese held coastal towns, not big kingdoms inland. They also brought chillies, potatoes, cashew nuts ' +
        'and pineapples from the Americas. Ask: what would Indian food be like without chillies?',
    },
    {
      id: 'two-new-companies',
      year: '1600–1602',
      title: 'Two new companies',
      caption:
        'In 1600 London merchants started the <b>English East India Company</b>. In 1602 the Dutch started their own, the ' +
        '<b>VOC</b>. These companies could build forts, make treaties and even fight wars.',
      view: { bbox: [-30, -46, 128, 60] },
      clear: true,
      countries: { 'United Kingdom': 'red', Netherlands: '#e07a1f', Portugal: 'green' },
      highlightLabels: false,
      arrows: [
        { from: 'Amsterdam', via: [[4.7, 53.1], [2.6, 51.9], [1.4, 51.0], [-2.5, 49.9], [-8, 48], [-14, 44], [-24, 20], [-11, -6], [5, -33], 'Cape of Good Hope', [40, -39], [85, -36], [102, -11], [105.6, -6.1]],
          to: 'Jakarta', color: '#e07a1f', token: '⛵', label: 'Dutch: to the Spice Islands', labelAt: 0.75, duration: 6000 },
        { from: 'London', via: [[1.3, 51.45], [1.2, 50.85], [-1, 50.25], [-6, 49.2], [-12, 44], [-20, 20], [-7, -5], [9, -31], 'Cape of Good Hope', [45, -32], [58, -10], [64, 12], [70, 18.5]],
          to: 'Surat', color: 'red', token: '⛵', label: 'English: Surat 1608', labelAt: 0.9, delay: 1500, duration: 6000 },
      ],
      markers: [
        { at: 'London', side: 'left' },
        { at: 'Amsterdam', side: 'right' },
        { at: 'Jakarta', label: 'Batavia (Jakarta)', side: 'right' },
        { at: 'Surat', side: 'right' },
      ],
      notes:
        'The VOC (Vereenigde Oostindische Compagnie, the "United East India Company") is often called the first company to sell ' +
        'shares to the public. The English company\'s first voyages went to Sumatra and Java for pepper; the first English ship ' +
        'to reach India was the <i>Hector</i>, at Surat in 1608. The Dutch found a faster way: sail east far south in the strong ' +
        'westerly winds, then turn north to Java. Ask: why might a king let a company have its own army?',
    },
    {
      id: 'the-dutch',
      year: '1605–1663',
      title: 'The Dutch',
      caption:
        'The Dutch wanted spices above all, so their capital in Asia was <b>Batavia</b> on Java. In India they traded cloth from ' +
        'the east coast at <b>Pulicat</b> and pepper from <b>Cochin</b>, which they took from the Portuguese. They also pushed the ' +
        'Portuguese out of <b>Ceylon</b> (Sri Lanka), for its cinnamon.',
      view: { bbox: [70, -9, 110, 20] },
      clear: true,
      countries: null,
      highlightLabels: true,
      history: { year: 1700, colors: { 'Ceylon (Dutch)': '#e07a1f' }, names: { 'Ceylon (Dutch)': 'Dutch Ceylon' } },
      markers: [
        { at: 'Masulipatnam', label: 'Masulipatnam 1605', side: 'right' },
        { at: 'Pulicat', label: 'Pulicat 1610', side: 'right' },
        { at: 'Kochi', label: 'Cochin 1663', side: 'left' },
        { at: 'Galle', label: 'Galle 1640', side: 'left', media: 'galle' },
        { at: 'Colombo', label: 'Colombo 1656', side: 'left' },
        { at: 'Malacca', label: 'Malacca 1641', side: 'right' },
        { at: 'Jakarta', label: 'Batavia 1619', kind: 'capital', side: 'below' },
      ],
      media: ['galle'],
      notes:
        'Masulipatnam (1605 or 1606) was the first Dutch trading post in India; at Pulicat they built Fort Geldria in 1613. ' +
        'In 1741 the Dutch were beaten at Colachel by Marthanda Varma, king of Travancore, a famous Indian victory over ' +
        'a European company\'s army. The shaded "Dutch Ceylon" is from rough 1700 borders: ' +
        'the Dutch held the coasts, while the kingdom of Kandy stayed free in the hills.',
    },
    {
      id: 'the-english',
      year: '1612–1690',
      title: 'The English: four trading towns',
      caption:
        'The English came as traders and asked Indian rulers, such as the <b>Mughal emperor</b>, for leave to trade. They built trading posts at ' +
        '<b>Surat</b> (1613), <b>Madras</b> (1639) and <b>Calcutta</b> (1690), and <b>Bombay</b> came to the English king ' +
        'as a wedding gift from Portugal (1661).',
      view: { bbox: [62, 6, 98, 33] },
      clear: true,
      highlightLabels: true,
      history: { year: 1650, colors: { 'Mughal Empire': 'gold' } },
      markers: [
        { at: 'Surat', label: 'Surat 1613', side: 'left' },
        { at: 'Chennai', label: 'Madras: Fort St George 1639', side: 'right', media: 'fort-st-george' },
        { at: 'Mumbai', label: 'Bombay 1661', side: 'left' },
        { at: 'Kolkata', label: 'Calcutta 1690', side: 'right' },
      ],
      media: ['fort-st-george'],
      notes:
        'Surat: English ships beat a Portuguese fleet nearby in 1612, and Emperor Jahangir allowed a trading post in 1613; the ' +
        'ambassador Sir Thomas Roe stayed at his court in 1615–19. Madras: in 1639 Francis Day got the land from a local Nayaka ' +
        'chief, and the fort was built from 1640. Bombay: Portugal gave it to King Charles II in 1661 as part of the dowry when he ' +
        'married the Portuguese princess Catherine of Braganza; he rented it to the Company in 1668 for £10 a year. Calcutta: Job ' +
        'Charnock settled at Sutanuti in 1690, but people already lived in the villages there, and in 2003 the Calcutta High Court ' +
        'ruled that he should not be called its "founder". Madras, Bombay and Calcutta grew into today\'s Chennai, Mumbai and Kolkata. The 1650 borders are rough: Surat, the empire\'s ' +
        'busiest port, was Mughal, though the line misses it. Ask: compared with the Mughal Empire, ' +
        'how big are these four towns?',
    },
    {
      id: 'danes-and-the-french',
      year: '1620–1674',
      title: 'The Danes and the French',
      caption:
        'Smaller companies came too. The <b>Danes</b> built a fort at <b>Tranquebar</b> in 1620. The <b>French</b> settled at ' +
        '<b>Pondicherry</b> in 1674, and later at Chandernagore in Bengal.',
      view: { bbox: [-30, -46, 128, 60] },
      clear: true,
      history: null,
      countries: { Denmark: 'purple', France: 'blue', 'United Kingdom': 'red', Netherlands: '#e07a1f', Portugal: 'green' },
      highlightLabels: false,
      arrows: [
        { from: 'Copenhagen', via: [[12.3, 56.6], [11, 58.1], [5, 58], [-1.5, 59.4], [-10, 57], [-16, 48], [-24, 22], [-12, -6], [4, -33], 'Cape of Good Hope', [45, -33], [72, -12], [83, 5], [81.5, 10]],
          to: 'Tranquebar', color: 'purple', token: '⛵', duration: 6000 },
        { from: 'Lorient', via: [[-7, 46], [-19, 22], [-6, -4], [10, -30], 'Cape of Good Hope', [47, -31], [74, -9], [83, 5.5], [81.5, 10.5], [80.3, 11.6]],
          to: 'Puducherry', color: 'blue', token: '⛵', delay: 1200, duration: 6000 },
      ],
      markers: [
        { at: 'Copenhagen', side: 'right' },
        { at: 'Lorient', side: 'left' },
        { at: 'Tranquebar', label: 'Danes: Tranquebar 1620', side: 'right', media: 'dansborg' },
        { at: 'Puducherry', label: 'French: Pondicherry 1674', side: 'left' },
      ],
      media: ['dansborg'],
      notes:
        'Tranquebar (Tharangambadi) was rented from the Nayak king of Thanjavur; Fort Dansborg still stands. German missionaries ' +
        'there printed the New Testament in Tamil in 1714–15. The French company was founded in 1664; François Martin got Pondicherry from a ' +
        'governor of the Sultan of Bijapur. By the 1750s five European nations lived within a day\'s boat ride ' +
        'of each other on the Hooghly river in Bengal: the Portuguese at Bandel, the Dutch at Chinsurah, the French at ' +
        'Chandernagore, the Danes at Serampore (from 1755) and the English at Calcutta. The Dutch held Pondicherry for a ' +
        'few years (1693–99) before giving it back.',
    },
    {
      id: 'english-and-french',
      year: '1746–1761',
      title: 'English against French',
      caption:
        'The English and the French became bitter rivals, and their wars in Europe spread to India. The French took ' +
        '<b>Madras</b> in 1746. The English beat the French at <b>Wandiwash</b> in 1760 and took <b>Pondicherry</b> in 1761.',
      view: { bbox: [77.4, 10.9, 81.4, 13.7] },
      clear: true,
      countries: null,
      arrows: [
        { from: 'Puducherry', to: 'Chennai', color: 'blue', label: 'French 1746', curve: 0.4 },
        { from: 'Chennai', to: 'Puducherry', color: 'red', label: 'English 1761', curve: 0.4, delay: 1600 },
      ],
      markers: [
        { at: 'Chennai', label: 'Madras', side: 'right' },
        { at: 'Puducherry', label: 'Pondicherry', side: 'right' },
        { at: 'Wandiwash', icon: '⚔️', label: 'Wandiwash 1760', side: 'left' },
      ],
      notes:
        'These are called the Carnatic Wars (1746–63). Both companies took sides in the quarrels of Indian rulers, such as who ' +
        'should be Nawab of the Carnatic, and Indian soldiers (sepoys) trained in the European way fought on both sides. ' +
        'Madras was given back to the English in 1749, and Pondicherry to the French in 1763, but after that the French were ' +
        'never a great power in India again. Ask: why might Indian rulers ask a European company for help?',
    },
    {
      id: 'plassey',
      year: 1757,
      title: 'Plassey: a company starts to rule',
      caption:
        'In 1757, at <b>Plassey</b> in Bengal, the Company\'s army under <b>Robert Clive</b> beat the Nawab, Siraj-ud-Daulah, after ' +
        'the Nawab\'s own commander Mir Jafar held back. In 1765 the Mughal emperor gave the Company the right to collect Bengal\'s taxes. ' +
        'A trading company had become a ruler.',
      view: { bbox: [62, 6, 98, 33] },
      clear: true,
      highlightLabels: true,
      history: {
        year: 1783,
        colors: { 'British East India Company': 'red', Goa: 'green', 'Ceylon (Dutch)': '#e07a1f' },
        names: { India: 'East India Company', Bengal: 'Bengal (Company)', Madras: 'Madras (Company)', Goa: 'Goa (Portugal)', 'Ceylon (Dutch)': 'Dutch Ceylon', 'Mahratta states': 'Maratha states' },
      },
      markers: [
        { at: 'Plassey', icon: '⚔️', label: 'Plassey 1757', side: 'right' },
      ],
      media: ['diwani'],
      notes:
        'Plassey is the village of Palashi. Mir Jafar was made Nawab in return, but the Company held the real power. In 1764 the ' +
        'Company won again at Buxar, and in 1765 Emperor Shah Alam II granted it the <i>diwani</i>, the right to collect the land ' +
        'revenue of Bengal, Bihar and Orissa. The borders shown are rough ones for 1783 (the source wrongly gives the Malabar coast ' +
        'and Travancore to the Dutch, so only Dutch Ceylon is coloured). In 1858, after the uprising of 1857, the British Crown took ' +
        'over from the Company. Ask: is it fair for a company to rule a country?',
    },
    {
      id: 'last-enclaves',
      year: '1954–1961',
      title: 'The last European towns',
      caption:
        'India became free in 1947, but a few towns were still ruled from Europe. France handed over <b>Pondicherry</b>, Karaikal, ' +
        'Mahé and Yanam in <b>1954</b>. <b>Goa</b>, <b>Daman</b> and <b>Diu</b> joined India in <b>1961</b>: Goa had been Portuguese for 451 years.',
      view: { bbox: [66, 7, 92, 26] },
      clear: true,
      history: null,
      highlightLabels: false,
      states: { Goa: 'green', 'Dadra and Nagar Haveli and Daman and Diu': 'green', Puducherry: 'blue' },
      markers: [
        { at: 'Panaji', label: 'Goa 1961', side: 'left', media: 'bom-jesus' },
        { at: 'Daman', label: 'Daman 1961', side: 'right' },
        { at: 'Diu', label: 'Diu 1961', side: 'left' },
        { at: 'Puducherry', label: 'Pondicherry 1954', side: 'right' },
        { at: 'Karaikal', side: 'right' },
        { at: 'Mahé', side: 'left' },
        { at: 'Yanam', side: 'right' },
        { at: 'Chandernagore', label: 'Chandernagore 1950', side: 'right' },
      ],
      media: ['bom-jesus'],
      notes:
        'The Danes had sold Tranquebar to the British in 1845, and the Dutch left India by 1825. Chandernagore voted to join India ' +
        'and was handed over in 1950. Dadra and Nagar Haveli, Portuguese villages inland from Daman, were taken over by local ' +
        'volunteers in 1954. The French towns were handed over in practice on 1 November 1954 and by law in 1962; they ' +
        'form the union territory of Puducherry, which still has French street names. Portugal would not leave; in December 1961 ' +
        'the Indian army moved in (Operation Vijay), and Goa celebrates 19 December as Liberation Day. The Portuguese governor surrendered within two days, and Portugal accepted it in 1974. ' +
        'Ask: what can you still see of the Portuguese and French in these places today? (Churches, food, words, street names.)',
    },
  ],
});
