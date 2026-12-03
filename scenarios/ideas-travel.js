// How ideas travelled out of India: Buddhism over land and sea, the Ramayana in South-East Asia,
// and the Chola navy. These are ancient times, so modern borders are switched off.
Atlas.addScenario({
  id: 'ideas-travel',
  title: 'How ideas travelled: Buddhism, the Ramayana and the Cholas',
  group: 'History',
  description: 'Monks, merchants and sailors carry Indian ideas to Sri Lanka, China, Korea, Japan and South-East Asia.',
  projection: 'equalEarth',
  center: 90,
  view: { bbox: [58, -12, 142, 46] },
  borders: false,
  showStates: false,
  steps: [
    {
      id: 'buddha-in-the-ganga-valley',
      year: 'c. 450 BCE',
      title: 'The Buddha in the Ganga valley',
      caption:
        'Siddhartha Gautama was born at <b>Lumbini</b>, in today\'s Nepal. He became the <b>Buddha</b>, "the awakened ' +
        'one", under a tree at <b>Bodh Gaya</b>, and gave his first teaching at <b>Sarnath</b>, near Varanasi.',
      view: { bbox: [79, 22, 90, 30] },
      rivers: ['Ganga', 'Gandak', 'Son'],
      markers: [
        { at: 'Lumbini', label: 'Lumbini: born', side: 'right' },
        { at: 'Bodh Gaya', label: 'Bodh Gaya: awakening', side: 'right' },
        { at: 'Sarnath', label: 'Sarnath: first teaching', side: 'left' },
        { at: 'Kushinagar', label: 'Kushinagar: died', side: 'right' },
      ],
      notes:
        'The dates are uncertain: the old tradition says 563–483 BCE; many historians now prefer about 480–400 BCE. ' +
        'Many Buddhist pilgrims today visit these four places.',
    },
    {
      id: 'ashoka-sends-out-teachers',
      year: 'c. 250 BCE',
      title: 'Ashoka sends out teachers',
      caption:
        'Emperor <b>Ashoka</b>, sorry for the killing in his war with Kalinga, became a Buddhist and sent teachers ' +
        'far and wide. His son <b>Mahinda</b> took Buddhism to <b>Sri Lanka</b>, and a cutting from the Bodh Gaya tree ' +
        'was planted at Anuradhapura.',
      view: { bbox: [62, 4, 96, 37] },
      clear: true,
      arrows: [
        { from: 'Pataliputra', to: 'Anuradhapura', color: 'saffron', label: 'to Sri Lanka', curve: 0.2 },
        { from: 'Pataliputra', to: 'Taxila', color: 'saffron', label: 'to Gandhara', curve: -0.15, delay: 600 },
      ],
      markers: [
        { at: 'Pataliputra', kind: 'capital', label: 'Pataliputra', side: 'below' },
        { at: 'Anuradhapura', side: 'right' },
        { at: 'Taxila', side: 'left' },
        { at: 'Bodh Gaya', side: 'right' },
      ],
      notes:
        'The tree at Anuradhapura, the Jaya Sri Maha Bodhi, is said to have grown from that cutting, which would make it ' +
        'one of the oldest trees planted by people that we know of. Ashoka\'s edicts, carved on rocks and pillars, ' +
        'tell us about these missions.',
    },
    {
      id: 'over-the-mountains-to-china',
      year: '1st century',
      title: 'Over the mountains to China',
      caption:
        'Monks and merchants walked the Silk Road from <b>Gandhara</b> over the Pamir mountains and round the deserts to ' +
        '<b>China</b>. In Luoyang the White Horse Temple became China\'s first Buddhist temple.',
      view: { bbox: [62, 15, 120, 45] },
      rivers: false,
      arrows: [
        { from: 'Taxila', via: ['Kashgar', 'Dunhuang'], to: 'Luoyang', color: 'saffron', token: '🐫', label: 'Silk Road', labelAt: 0.3 },
      ],
      markers: [
        { at: 'Kashgar', side: 'above' },
        { at: 'Dunhuang', side: 'above' },
        { at: 'Luoyang', side: 'right' },
      ],
      notes:
        'Dunhuang\'s Mogao caves, painted by Buddhists over a thousand years, are still there. Link to the Silk Road map.',
    },
    {
      id: 'on-to-korea-and-japan',
      year: '372–552',
      title: 'On to Korea and Japan',
      caption:
        'From China, Buddhism reached <b>Korea</b> in 372 and <b>Japan</b> in the 6th century. Monks carried books, ' +
        'statues and new ways of building temples.',
      view: { bbox: [62, 10, 145, 46] },
      arrows: [
        { from: 'Luoyang', to: 'Seoul', color: 'saffron', label: 'Korea 372', curve: -0.2 },
        { from: 'Gyeongju', to: 'Nara', color: 'saffron', label: 'Japan 6th c.', curve: -0.25, delay: 900 },
      ],
      markers: [{ at: 'Nara', side: 'right' }],
      notes:
        'The giant bronze Buddha of Todai-ji in Nara was dedicated in 752; at the ceremony its eyes were painted in ' +
        'by an Indian monk, Bodhisena.',
    },
    {
      id: 'xuanzang-walks-to-nalanda',
      year: '629–645',
      title: 'Xuanzang walks to Nalanda',
      caption:
        'The Chinese monk <b>Xuanzang</b> walked for 16 years, through deserts and over the Hindu Kush, to study at ' +
        '<b>Nalanda</b>, the great Buddhist university. He went home with 657 books and spent his life translating them.',
      view: { bbox: [58, 10, 118, 46] },
      clear: true,
      arrows: [
        { from: "Xi'an", via: ['Turpan', 'Samarkand', 'Bamiyan', 'Taxila'], to: 'Nalanda', color: 'purple',
          token: '🚶', label: 'Xuanzang', labelAt: 0.35, width: 5, duration: 6000 },
      ],
      markers: [
        { at: "Xi'an", side: 'right' },
        { at: 'Turpan', side: 'right' },
        { at: 'Samarkand', side: 'left' },
        { at: 'Bamiyan', side: 'left' },
        { at: 'Nalanda', icon: '📚', label: 'Nalanda', side: 'right' },
      ],
      notes:
        'He came home by the southern edge of the desert, past Dunhuang. He saw the giant Buddhas of Bamiyan, destroyed in 2001. His travel book, "Records of the Western Regions", ' +
        'is still one of the best sources on 7th-century India, and inspired the Chinese novel Journey to the West.',
    },
    {
      id: 'across-the-sea',
      year: '700–900',
      title: 'Across the sea: South-East Asia',
      caption:
        'Traders from India\'s coasts sailed to <b>Java</b>, <b>Cambodia</b> and <b>Thailand</b>. Kings there took up ' +
        'Hindu and Buddhist ideas, Sanskrit names and stories. In Java rose <b>Borobudur</b>, the world\'s biggest ' +
        'Buddhist temple, and <b>Prambanan</b>, carved with the Ramayana.',
      view: { bbox: [74, -12, 126, 24] },
      clear: true,
      arrows: [
        { from: 'Mamallapuram', to: 'Kedah', color: 'teal', token: '⛵', curve: -0.12 },
        { from: 'Kedah', via: [[105, 0]], to: 'Borobudur', color: 'teal', delay: 1200 },
        { from: 'Kedah', to: 'Angkor Wat', color: 'teal', curve: -0.2, delay: 1200 },
      ],
      markers: [
        { at: 'Mamallapuram', side: 'left' },
        { at: 'Borobudur', side: 'left' },
        { at: 'Prambanan', side: 'right' },
      ],
      notes:
        'This happened through trade and teachers, not conquest. Ask: what else travels with traders? ' +
        '(Food, words, music, games, writing.) Many South-East Asian scripts grew from South Indian ones.',
    },
    {
      id: 'chola-navy',
      year: 1025,
      title: 'The Chola navy',
      caption:
        'In 1025 <b>Rajendra Chola I</b> sent a fleet across the Bay of Bengal to attack <b>Srivijaya</b>, the kingdom ' +
        'that controlled the sea route to China through the Strait of Malacca. His ships raided Kadaram (Kedah) and ' +
        'Palembang.',
      view: { bbox: [74, -6, 110, 18] },
      clear: true,
      arrows: [
        { from: 'Nagapattinam', to: 'Kedah', color: 'red', token: '⛵', label: 'Chola fleet', curve: -0.12, width: 6 },
        { from: 'Kedah', to: 'Palembang', color: 'red', curve: -0.2, delay: 2000 },
      ],
      markers: [
        { at: 'Gangaikonda Cholapuram', kind: 'capital', label: 'Gangaikonda Cholapuram', side: 'left' },
        { at: 'Nagapattinam', side: 'left' },
        { at: 'Kedah', label: 'Kadaram', side: 'right' },
        { at: 'Palembang', side: 'right' },
      ],
      notes:
        'Rajendra had already marched north to the Ganga, and built a new capital named for it: Gangaikonda ' +
        'Cholapuram, "the city of the Chola who took the Ganga". The raid was about trade: who taxes the ships.',
    },
    {
      id: 'angkor-wat',
      year: 'c. 1150',
      title: 'Angkor Wat',
      caption:
        'In Cambodia, King <b>Suryavarman II</b> built <b>Angkor Wat</b> for the god Vishnu. It is the largest religious ' +
        'building in the world. Its walls show the Ramayana, the Mahabharata and the churning of the ocean of milk.',
      view: { bbox: [92, 5, 112, 20] },
      clear: true,
      markers: [
        { at: 'Angkor Wat', icon: '🛕', label: 'Angkor Wat', side: 'right' },
        { at: 'Ayutthaya', label: 'Ayutthaya', side: 'left' },
      ],
      notes:
        'Later Angkor Wat became Buddhist, and it still is; it is on Cambodia\'s flag. In Thailand the Ramayana is ' +
        'the Ramakien, and Ayutthaya, the old Thai capital, is named after Ayodhya. Thai kings still take the name Rama.',
    },
    {
      id: 'ideas-travel-without-armies',
      year: null,
      title: 'Ideas travel without armies',
      caption:
        'Almost all of this travelled with <b>monks, merchants and sailors</b>, not soldiers. Ideas went out from India; ' +
        'other ideas came in: paper from China, and later new crops from the Americas.',
      view: { bbox: [58, -12, 142, 46] },
      clear: true,
      arrows: [
        { from: 'Pataliputra', to: 'Anuradhapura', color: 'saffron', curve: 0.2 },
        { from: 'Taxila', via: ['Kashgar', 'Dunhuang'], to: 'Luoyang', color: 'saffron' },
        { from: 'Luoyang', to: 'Seoul', color: 'saffron', curve: -0.2 },
        { from: 'Gyeongju', to: 'Nara', color: 'saffron', curve: -0.25 },
        { from: 'Mamallapuram', to: 'Kedah', color: 'teal', curve: -0.12 },
        { from: 'Kedah', via: [[105, 0]], to: 'Borobudur', color: 'teal' },
        { from: 'Kedah', to: 'Angkor Wat', color: 'teal', curve: -0.2 },
      ],
      notes: 'Ask each child to retell one journey from the map in their own words.',
    },
  ],
});
