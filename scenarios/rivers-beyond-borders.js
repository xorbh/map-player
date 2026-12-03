// Rivers that start outside India, or leave it: the Indus, the Brahmaputra, the Ganga and their neighbours.
// River names follow Natural Earth: the Brahmaputra is drawn in three parts, Yarlung (Tibet), Dihang and Brahmaputra.
Atlas.addScenario({
  id: 'rivers-beyond-borders',
  title: 'Rivers that cross borders',
  group: 'India',
  description: 'Where the Indus, the Brahmaputra and the Ganga begin, which countries they cross, and why neighbours have to share water.',
  projection: 'equalEarth',
  center: 80,
  view: { bbox: [62, 6, 100, 37] },
  showStates: false,
  rivers: ['Indus', 'Ganga', 'Yamuna', 'Brahmaputra', 'Dihang', 'Yarlung', 'Sutlej', 'Narmada', 'Godavari', 'Krishna', 'Kaveri'],
  steps: [
    {
      id: 'indias-great-rivers',
      title: 'India\'s great rivers',
      caption:
        'Here are India\'s biggest rivers. <b>Guess first:</b> which of them start inside India, and which ' +
        'begin in another country?',
      notes:
        'Let the kids point and guess before moving on. The answer surprises most people: three of the biggest, ' +
        'the Indus, the Sutlej and the Brahmaputra, start in Tibet, in China. The southern rivers all start in India.',
    },
    {
      id: 'one-mountain',
      title: 'One mountain, four rivers',
      caption:
        'In Tibet stands <b>Mount Kailash</b>, beside the lake <b>Mansarovar</b>. Within about 100 km of it, four ' +
        'great rivers begin: the <b>Indus</b>, the <b>Sutlej</b>, the <b>Brahmaputra</b> and the <b>Karnali</b>, ' +
        'which becomes the Ghaghara in India.',
      view: { bbox: [74, 25, 92, 35] },
      rivers: ['Indus', 'Sutlej', 'Yarlung', 'Ganga', 'Gandak'],
      countries: { China: '#e9d9c3' },
      highlightLabels: false,
      markers: [
        { at: 'Mount Kailash', icon: '🏔', label: 'Mount Kailash', side: 'above' },
        { at: 'Lake Mansarovar', label: 'Mansarovar', side: 'below' },
      ],
      labels: [{ at: [86, 32.6], text: 'TIBET (China)', style: 'continent' }],
      arrows: [
        { from: [81.1, 31.35], to: [79.4, 32.6], color: 'blue', label: 'Indus', curve: 0.1, width: 4 },
        { from: [81.0, 30.9], to: [78.9, 31.4], color: 'blue', label: 'Sutlej', curve: -0.15, width: 4, delay: 500 },
        { from: [81.7, 30.9], to: [85.5, 29.4], color: 'blue', label: 'Brahmaputra', curve: -0.12, width: 4, delay: 1000 },
        { from: [81.4, 30.6], to: [81.3, 29.0], color: 'blue', label: 'Karnali', curve: 0.1, width: 4, delay: 1500, labelAt: 0.7 },
      ],
      notes:
        'The map\'s river lines stop short of their sources, so the arrows show which way each river leaves Kailash. ' +
        'Kailash is sacred to Hindus, Buddhists, Jains and followers of Bon, and pilgrims from India walk round it. ' +
        'The Karnali runs south through Nepal and joins the Ganga in India as the Ghaghara.',
    },
    {
      id: 'indus-gave-india-its-name',
      year: 'Indus',
      title: 'The Indus gave India its name',
      caption:
        'The Indus starts in Tibet, flows past <b>Leh</b> in Ladakh, then right through <b>Pakistan</b> to the ' +
        'Arabian Sea. Its old name, <i>Sindhu</i>, became "Hind" in Persian and "India" in Greek.',
      view: { bbox: [62, 22, 84, 37] },
      rivers: ['Indus', 'Jhelum', 'Chenab', 'Ravi', 'Beas', 'Sutlej'],
      countries: { Pakistan: '#cfe3c5', China: '#e9d9c3' },
      clear: true,
      markers: [
        { at: [81.0, 31.3], label: 'Indus begins', side: 'right' },
        { at: 'Leh', side: 'below' },
        { at: 'Karachi', label: 'into the Arabian Sea', side: 'left' },
      ],
      notes:
        'The Indus valley is where the Harappan cities grew, 4,500 years ago (Harappa is on the Ravi, ' +
        'Mohenjo-daro on the Indus). It is about 3,180 km long.',
    },
    {
      id: 'punjab',
      year: null,
      title: 'Punjab: the land of five rivers',
      caption:
        'Five rivers join the Indus: the <b>Jhelum</b>, <b>Chenab</b>, <b>Ravi</b>, <b>Beas</b> and <b>Sutlej</b>. ' +
        'In Persian <i>panj</i> means five and <i>ab</i> means water: <b>Punjab</b>. Only the Sutlej starts outside India.',
      view: { bbox: [69, 28, 80, 36] },
      showStates: true,
      states: { Punjab: '#e9d78a' },
      countries: { Pakistan: '#cfe3c5' },
      highlightLabels: false,
      clear: true,
      markers: [{ at: 'Lahore', side: 'left' }],
      labels: [{ at: [75.6, 31.2], text: 'Punjab (India)', size: 'small' }, { at: [72.4, 30.6], text: 'Punjab (Pakistan)', size: 'small' }],
      notes:
        'In 1947 Punjab was split in two between India and Pakistan, and the border cut across these rivers. ' +
        'That is why the next step, the treaty, was needed.',
    },
    {
      id: 'sharing-the-water',
      year: 1960,
      title: 'Sharing the water: the Indus Waters Treaty',
      caption:
        'In 1960 India and Pakistan agreed to share the six rivers. The three western rivers, ' +
        '<b>Indus, Jhelum and Chenab</b>, were mostly for Pakistan; the three eastern ones, <b>Ravi, Beas and ' +
        'Sutlej</b>, for India.',
      view: { bbox: [64, 23, 82, 37] },
      showStates: false,
      states: null,
      countries: { Pakistan: '#cfe3c5', India: '#f6d3a8' },
      highlightLabels: false,
      rivers: ['Indus', 'Jhelum', 'Chenab', 'Ravi', 'Beas', 'Sutlej'],
      clear: true,
      labels: [
        { at: [71.5, 34.6], text: 'western rivers → Pakistan', color: 'green' },
        { at: [77.6, 30.0], text: 'eastern rivers → India', color: 'saffron' },
      ],
      notes:
        'Signed in Karachi by Jawaharlal Nehru and Ayub Khan, with the World Bank\'s help. It survived three wars. ' +
        'In April 2025 India announced it was holding the treaty "in abeyance"; check the news for what has happened since.',
    },
    {
      id: 'one-river',
      year: 'Brahmaputra',
      title: 'One river, three names',
      caption:
        'The Brahmaputra starts near Mansarovar and runs east across Tibet as the <b>Yarlung Tsangpo</b>. ' +
        'It makes a hairpin turn round the mountain <b>Namcha Barwa</b>, through one of the deepest gorges on Earth, ' +
        'enters India as the <b>Siang</b> (Dihang), and becomes the Brahmaputra in Assam.',
      view: { bbox: [80, 21, 100, 33] },
      countries: { China: '#e9d9c3', Bangladesh: '#cfe3c5', Bhutan: '#e9d78a' },
      rivers: ['Yarlung', 'Dihang', 'Brahmaputra', 'Ganga'],
      clear: true,
      markers: [
        { at: [82.1, 30.3], label: 'starts here', side: 'below' },
        { at: 'Namcha Barwa', icon: '🏔', label: 'the great bend', side: 'right' },
        { at: 'Guwahati', side: 'below' },
      ],
      labels: [{ at: [88.5, 30.8], text: 'TIBET (China)', style: 'continent' }],
      notes:
        'About 2,900 km long. China is building a very large dam near the great bend (work started in 2025), which ' +
        'worries India and Bangladesh downstream. In Bangladesh the river is called the Jamuna.',
    },
    {
      id: 'ganga',
      year: 'Ganga',
      title: 'The Ganga: born in India, fed by Nepal',
      caption:
        'The Ganga starts inside India, at the <b>Gangotri glacier</b> in Uttarakhand. But much of its water comes ' +
        'from rivers that rush down from <b>Nepal</b>: the Ghaghara, the <b>Gandak</b> and the Kosi.',
      view: { bbox: [76, 22, 90, 32] },
      countries: { Nepal: '#cfe3c5' },
      rivers: ['Ganga', 'Yamuna', 'Gandak', 'Son'],
      clear: true,
      markers: [
        { at: 'Gaumukh', label: 'Gangotri glacier', side: 'left' },
        { at: 'Varanasi', side: 'below' },
        { at: 'Patna', side: 'below' },
      ],
      notes:
        'Nepal\'s rivers bring a large share of the Ganga\'s water, more still in the dry season. The Kosi, ' +
        'called the "sorrow of Bihar" for its floods, and the Ghaghara are not in this map\'s river data.',
    },
    {
      id: 'into-bangladesh',
      year: null,
      title: 'Into Bangladesh: the biggest delta in the world',
      caption:
        'The Ganga and the Brahmaputra meet in <b>Bangladesh</b> and spread into hundreds of channels: the ' +
        '<b>Ganges–Brahmaputra delta</b>, the largest in the world. At its edge grow the <b>Sundarbans</b>, ' +
        'mangrove forests where Bengal tigers swim.',
      view: { bbox: [85, 20.5, 94, 27.5] },
      countries: { Bangladesh: '#cfe3c5' },
      rivers: ['Ganga', 'Brahmaputra'],
      showStates: true,
      clear: true,
      markers: [
        { at: 'Farakka', label: 'Farakka Barrage', side: 'left' },
        { at: 'Sundarbans', icon: '🐅', label: 'Sundarbans', side: 'right' },
        { at: 'Dhaka', side: 'right' },
      ],
      notes:
        'India built the Farakka Barrage (finished in 1975) to send some Ganga water to Kolkata\'s port. ' +
        'India and Bangladesh signed a Ganga water-sharing treaty in 1996. Many more rivers cross this border.',
    },
    {
      id: 'upstream-and-downstream',
      title: 'Upstream and downstream',
      caption:
        'Rivers don\'t stop at borders. <b>China</b> is upstream of India; India is upstream of <b>Pakistan</b> ' +
        'and <b>Bangladesh</b>. What one country builds on a river matters to everyone below it.',
      view: { bbox: [62, 15, 100, 37] },
      showStates: false,
      countries: { China: '#e9d9c3', India: '#f6d3a8', Pakistan: '#cfe3c5', Bangladesh: '#cfe3c5', Nepal: '#cfe3c5' },
      highlightLabels: true,
      rivers: ['Indus', 'Sutlej', 'Ganga', 'Yarlung', 'Dihang', 'Brahmaputra'],
      clear: true,
      arrows: [
        { from: [82, 31.5], to: [77, 33.5], color: 'blue', label: 'Indus', curve: 0.25 },
        { from: [80.5, 30.6], to: [77.5, 31.2], color: 'blue', curve: -0.3 },
        { from: [91, 29.6], to: [95.3, 28.2], color: 'blue', label: 'Brahmaputra', curve: -0.3 },
        { from: [75, 33], to: [70.5, 30], color: 'green', curve: 0.2, delay: 900 },
        { from: [87.5, 25.2], to: [89.6, 24], color: 'green', curve: -0.3, delay: 900 },
      ],
      notes:
        'A discussion to end on: is it fair for the country upstream to decide everything? What should neighbours ' +
        'agree on? (Sharing data on floods is one thing they all gain from.)',
    },
  ],
});
