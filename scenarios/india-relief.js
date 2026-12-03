// India's relief: the six physical divisions (NCERT Class 9, "Physical Features of India").
// relief: true  colours the land by height and shades it so the mountains look raised.
// Labels with  style: 'range'  name mountains;  angle  turns them along the range.
Atlas.addScenario({
  id: 'india-relief',
  title: 'India: the shape of the land',
  group: 'India',
  description: 'A relief map: mountains, plains, plateau, desert, coasts and islands, coloured by height.',
  projection: 'equalEarth',
  center: 80,
  relief: true,
  showStates: false,
  steps: [
    {
      id: 'shape-of-the-land',
      title: 'The shape of the land',
      caption:
        'This map shows <b>how high</b> the land is. Green is low, yellow and brown are higher, ' +
        'white is high enough for snow. Light from the top left makes the mountains stand up.',
      view: { bbox: [64, 5, 100, 38] },
      notes:
        'Ask: where is the land highest? Where is it flattest? Where would rivers start, and which way would they run? ' +
        'Then cover the key and ask them to guess the heights from the colours.',
    },
    {
      id: 'six-big-parts',
      title: 'Six big parts',
      caption:
        'Geographers split India into six parts: the <b>Himalayas</b>, the <b>Northern Plains</b>, ' +
        'the <b>Peninsular Plateau</b>, the <b>Indian Desert</b>, the <b>Coastal Plains</b> and the <b>Islands</b>.',
      labels: [
        { at: [83.5, 30.2], text: 'Himalayas', style: 'range', angle: 20, size: 1.3 },
        { at: [81.5, 26.2], text: 'Northern Plains', style: 'region', angle: 16, size: 1.3 },
        { at: [78, 18.5], text: 'Peninsular Plateau', style: 'region', size: 1.3 },
        { at: [71.3, 27.2], text: 'Indian Desert', style: 'region' },
        { at: [70.6, 15.5], text: 'Coastal Plains', style: 'region', angle: 70 },
        { at: [92.8, 14.4], text: 'Islands', style: 'region' },
        { at: [72.3, 8.6], text: 'Islands', style: 'region' },
      ],
      notes: 'The six divisions of NCERT Class 9, chapter 2. Click through the next steps for each one.',
    },
    {
      id: 'himalayas',
      clear: true,
      title: 'The Himalayas',
      caption:
        'The youngest and highest mountains on Earth. India is still pushing into Asia, a few centimetres ' +
        'a year, so the Himalayas are <b>still rising</b>.',
      view: { bbox: [72, 25.5, 98, 37] },
      labels: [
        { at: [80.9, 30.1], text: 'Himalayas', style: 'range', angle: 22, size: 1.4 },
        { at: [77.6, 35.2], text: 'Karakoram', style: 'range', angle: 28 },
        { at: [86, 32.6], text: 'Tibetan Plateau', style: 'region' },
      ],
      markers: [
        { at: [88.15, 27.70], kind: 'peak', label: 'Kangchenjunga 8,586 m', side: 'right' },
        { at: [86.93, 27.99], kind: 'peak', label: 'Everest 8,849 m', side: 'left' },
        { at: [76.51, 35.88], kind: 'peak', label: 'K2 8,611 m', side: 'above' },
      ],
      notes:
        "Kangchenjunga (Sikkim) is the highest peak in India. K2 is India's highest by the official map, " +
        'in the part of Ladakh that Pakistan holds. Everest is in Nepal. 👀 Whose map? ' +
        'The Purvanchal (Patkai, Naga, Mizo hills) is the Himalaya bending south along the Myanmar border.',
    },
    {
      id: 'northern-plains',
      clear: true,
      title: 'The Northern Plains',
      caption:
        'Rivers from the Himalayas carry soil down and spread it out flat. These plains are some of the ' +
        'most fertile land in the world, and <b>more people</b> live here than anywhere else in India.',
      view: { bbox: [70, 21.5, 97, 33] },
      rivers: ['Indus', 'Sutlej', 'Ganga', 'Yamuna', 'Brahmaputra'],
      labels: [
        { at: [81.6, 26.2], text: 'Ganga plains', style: 'region', angle: 16, size: 1.2 },
        { at: [74.2, 30.6], text: 'Punjab plains', style: 'region' },
        { at: [92.3, 26.6], text: 'Brahmaputra valley', style: 'region', size: 0.85 },
      ],
      notes:
        'Point out how flat and green the plains are next to the Himalayas: almost no shading. ' +
        "The soil is called alluvium. Ask: why would farmers and cities settle here? Where does Delhi sit?",
    },
    {
      id: 'indian-desert',
      clear: true,
      title: 'The Indian Desert',
      caption:
        'West of the <b>Aravalli</b> hills lies the Thar. Little rain falls here: the Aravallis lie ' +
        'along the monsoon wind, so they do not stop the clouds and make them rain.',
      view: { bbox: [66, 22, 80, 31] },
      rivers: false,
      labels: [
        { at: [71.2, 27.0], text: 'Thar Desert', style: 'region', size: 1.4 },
        { at: [74.6, 25.9], text: 'Aravalli', style: 'range', angle: -52 },
      ],
      markers: [{ at: [72.71, 24.65], kind: 'peak', label: 'Guru Shikhar 1,722 m', side: 'below' }],
      notes:
        'Trick question: why is the desert green? On a relief map green means low, not grassy. ' +
        'The Aravallis are among the oldest mountains in the world, worn down to hills. ' +
        'Compare them with the young Himalayas: old mountains are low and rounded, young ones high and sharp.',
    },
    {
      id: 'peninsular-plateau',
      clear: true,
      title: 'The Peninsular Plateau',
      caption:
        'The oldest part of India: hard, ancient rock. It is high in the west and slopes to the east, ' +
        'so most of its rivers <b>flow east</b> into the Bay of Bengal.',
      view: { bbox: [69, 7.5, 89, 26] },
      rivers: ['Narmada', 'Tapi', 'Mahanadi', 'Godavari', 'Krishna', 'Kaveri'],
      labels: [
        { at: [77.2, 17.6], text: 'Deccan Plateau', style: 'region', size: 1.3 },
        { at: [78.6, 24.1], text: 'Vindhya', style: 'range', angle: -4 },
        { at: [77.2, 21.75], text: 'Satpura', style: 'range', angle: -3 },
        { at: [84.8, 23.5], text: 'Chota Nagpur', style: 'region', size: 0.9 },
        { at: [74.4, 14.2], text: 'Western Ghats', style: 'range', angle: 74 },
        { at: [81.0, 16.9], text: 'Eastern Ghats', style: 'range', angle: -50 },
      ],
      markers: [
        { at: [77.06, 10.17], kind: 'peak', label: 'Anamudi 2,695 m', side: 'right' },
        { at: [84.37, 18.97], kind: 'peak', label: 'Mahendragiri 1,501 m', side: 'right' },
      ],
      notes:
        'Anamudi (Kerala) is the highest peak south of the Himalayas. The Western Ghats are high and unbroken; ' +
        'the Eastern Ghats are low and broken up by rivers. The Narmada and Tapi are the odd ones out: ' +
        'they flow west, through long cracks in the rock (rift valleys) between the Vindhya and Satpura.',
    },
    {
      id: 'coasts-and-islands',
      clear: true,
      title: 'Coasts and islands',
      caption:
        'A thin coastal plain on the west, a wider one on the east where rivers build <b>deltas</b>. ' +
        'Two groups of islands: coral islands in the Arabian Sea, mountain-top islands in the Bay of Bengal.',
      view: { bbox: [66, 5, 98, 24] },
      rivers: ['Mahanadi', 'Godavari', 'Krishna', 'Kaveri'],
      labels: [
        { at: [71.6, 18.2], text: 'Konkan', style: 'region', size: 0.9 },
        { at: [74.0, 11.2], text: 'Malabar', style: 'region', size: 0.9 },
        { at: [81.4, 12.0], text: 'Coromandel', style: 'region', size: 0.9 },
        { at: [84.5, 16.6], text: 'Northern Circars', style: 'region', size: 0.9, angle: -38 },
        { at: [71.3, 11.4], text: 'Lakshadweep', style: 'region', size: 0.9 },
        { at: [91.4, 10.4], text: 'Andaman & Nicobar', style: 'region', size: 0.9, angle: 78 },
      ],
      markers: [{ at: [93.86, 12.28], icon: '🌋', label: 'Barren Island', side: 'right' }],
      notes:
        "Lakshadweep is built by tiny coral animals. The Andaman and Nicobar Islands are the tops of an underwater " +
        "mountain range, the same one as Myanmar's Arakan hills. Barren Island is India's only active volcano.",
    },
    {
      id: 'can-you-find',
      clear: true,
      title: 'Can you find…?',
      caption:
        'The highest land · the flattest land · a mountain range that runs north to south · ' +
        'a river that flows <b>west</b> · where most people would live.',
      view: { bbox: [64, 5, 100, 38] },
      rivers: true,
      notes:
        'Quiz step: no names. Let them point and explain using the colours and shading. ' +
        'Press L to show the names you clicked, or step back to check.',
    },
  ],
});
