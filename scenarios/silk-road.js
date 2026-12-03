// The Silk Road and the sea routes, how Indian numbers reached Europe, and the same routes today:
// millions of Indians working in the Gulf.
Atlas.addScenario({
  id: 'silk-road',
  title: 'The Silk Road, Indian numbers and the Gulf',
  group: 'History',
  description: 'Silk, pepper and ideas between China, India and Rome; how zero reached Europe; and Indians in the Gulf today.',
  projection: 'equalEarth',
  center: 60,
  view: { bbox: [-8, 8, 122, 50] },
  borders: false,
  showStates: false,
  steps: [
    {
      id: 'silk-from-china',
      year: 'c. 100 BCE',
      title: 'Silk from China',
      caption:
        'China\'s Han emperors opened routes west for trade. Silk went west, and horses, glass and silver came east. ' +
        'It was not one road but a <b>web of routes</b>, about 6,400 km from end to end.',
      arrows: [
        { from: "Xi'an", via: ['Dunhuang', 'Kashgar', 'Samarkand', 'Merv', 'Ctesiphon', 'Antioch'], to: 'Rome',
          color: 'gold', token: '🐫', label: 'Silk Road', labelAt: 0.72, width: 6, duration: 6000 },
      ],
      markers: [
        { at: "Xi'an", label: "Chang'an (Xi'an)", side: 'right' },
        { at: 'Kashgar', side: 'above' },
        { at: 'Samarkand', side: 'left' },
        { at: 'Rome', side: 'left' },
      ],
      notes:
        'Hardly anyone travelled the whole way: goods passed from trader to trader, city to city, and got dearer ' +
        'each time. The name "Silk Road" was only invented in 1877, by a German geographer, Ferdinand von Richthofen.',
    },
    {
      id: 'india-on-the-silk-road',
      title: 'India on the Silk Road',
      caption:
        'India joined the web by land through <b>Taxila</b> and by sea from ports like <b>Bharuch</b> and ' +
        '<b>Muziris</b>. India sold <b>pepper</b>, cotton cloth, indigo, gems and ivory. A Roman writer, Pliny, ' +
        'complained that Rome sent India 50 million coins a year.',
      arrows: [
        { from: 'Taxila', via: ['Balkh'], to: 'Merv', color: 'saffron', label: 'by land', curve: 0.1 },
        { from: 'Bharuch', via: [[60, 14], 'Aden'], to: 'Berenice', color: 'blue', token: '⛵', label: 'by sea', labelAt: 0.4, delay: 600 },
        { from: 'Muziris', via: [[62, 9]], to: 'Aden', color: 'blue', delay: 1200 },
      ],
      markers: [
        { at: 'Taxila', side: 'right' },
        { at: 'Bharuch', label: 'Bharuch (Barygaza)', side: 'right' },
        { at: 'Muziris', side: 'right' },
        { at: 'Berenice', label: 'Berenice', side: 'left' },
      ],
      notes:
        'Pliny the Elder wrote this in his Natural History, around 77 CE: 50 million sesterces. Roman gold coins are ' +
        'still dug up in South India. The sea route used the monsoon winds (see the monsoon map).',
    },
    {
      id: 'number-for-nothing',
      year: 628,
      title: 'A number for nothing: zero',
      caption:
        'In India people wrote numbers with just ten signs, where a digit\'s place shows its value. In 628 ' +
        '<b>Brahmagupta</b>, at Bhinmal in Rajasthan, wrote the first rules for calculating with <b>zero</b>.',
      clear: true,
      view: { bbox: [60, 15, 90, 32] },
      showStates: true,
      markers: [{ at: 'Bhinmal', icon: '0', label: 'Brahmagupta, 628', side: 'right' }],
      notes:
        'Try writing 2026 in Roman numerals (MMXXVI) and then multiplying it by 12. Place value with a zero makes ' +
        'sums easy. A famous early zero is carved on a temple wall in Gwalior, dated 876.',
    },
    {
      id: 'to-baghdad-and-the-house',
      year: 825,
      title: 'To Baghdad and the House of Wisdom',
      caption:
        'Indian books on astronomy and arithmetic were translated into Arabic in <b>Baghdad</b>. Around 825 ' +
        '<b>al-Khwarizmi</b> wrote a book on calculating with the Indian numbers. His name gives us the word ' +
        '<b>algorithm</b>.',
      view: { bbox: [30, 15, 90, 42] },
      showStates: false,
      arrows: [{ from: 'Ujjain', to: 'Baghdad', color: 'purple', token: '📜', label: 'Indian numbers', curve: 0.15 }],
      markers: [{ at: 'Baghdad', side: 'above' }, { at: 'Ujjain', side: 'right' }],
      notes:
        'Another of his books, al-jabr, gave us "algebra". In Arabic these digits are still called "Indian numbers" ' +
        '(arqam hindiyya).',
    },
    {
      id: 'to-europe',
      year: 1202,
      title: 'To Europe',
      caption:
        'The numbers spread across North Africa to Spain. <b>Fibonacci</b>, a boy from Pisa, learned them in Béjaïa ' +
        '(Algeria) and in 1202 wrote a book that taught Europe to use them. Europeans call them "Arabic numerals".',
      view: { bbox: [-10, 18, 90, 48] },
      arrows: [
        { from: 'Baghdad', via: ['Cairo', 'Béjaïa'], to: 'Córdoba', color: 'purple', curve: 0.1, label: 'across North Africa', labelAt: 0.5 },
        { from: 'Béjaïa', to: 'Pisa', color: 'purple', token: '📜', label: 'Fibonacci, 1202', curve: -0.2, delay: 1800 },
      ],
      markers: [{ at: 'Pisa', side: 'right' }, { at: 'Córdoba', side: 'left' }],
      notes:
        'So the digits we write every day went India → Baghdad → North Africa → Italy. Merchants liked them ' +
        'because accounts were faster; some cities at first banned them because they were easier to forge.',
    },
    {
      id: 'same-seas-today',
      year: 'Today',
      title: 'The same seas today: Indians in the Gulf',
      caption:
        'About <b>9 million Indians</b> live and work in the Gulf countries: builders, nurses, engineers, shopkeepers ' +
        'and drivers. In the <b>UAE</b> more than a third of all the people are Indian.',
      clear: true,
      view: { bbox: [34, 8, 82, 32] },
      countries: {
        'United Arab Emirates': 'gold', 'Saudi Arabia': 'gold', Kuwait: 'gold', Qatar: 'gold', Oman: 'gold', Bahrain: 'gold',
        India: 'saffron',
      },
      borders: true,
      highlightLabels: false,
      arrows: [
        { from: 'Kochi', to: 'Dubai', color: 'teal', curve: -0.2, token: '✈' },
        { from: 'Hyderabad', to: 'Riyadh', color: 'teal', curve: -0.2, delay: 500 },
        { from: 'Lucknow', to: 'Doha', color: 'teal', curve: -0.15, delay: 1000 },
        { from: 'Mumbai', to: 'Muscat', color: 'teal', curve: -0.2, delay: 1500 },
      ],
      markers: [
        { at: 'Dubai', side: 'right' },
        { at: 'Riyadh', side: 'left' },
        { at: 'Doha', side: 'above' },
        { at: 'Kuwait City', label: 'Kuwait', side: 'left' },
        { at: 'Muscat', side: 'right' },
      ],
      notes:
        'Numbers are rounded and change each year. Kerala sent the most workers when the Gulf\'s oil boom began in ' +
        'the 1970s; today many come from Uttar Pradesh, Bihar, Tamil Nadu and Andhra Pradesh too.',
    },
    {
      id: 'money-sent-home',
      title: 'Money sent home',
      caption:
        'Workers send part of their pay home to their families. India receives more money this way than any other ' +
        'country in the world: more than <b>$120 billion</b> a year, and a large share of it comes from the Gulf.',
      clear: 'arrows',
      arrows: [
        { from: 'Dubai', to: 'Kochi', color: 'green', curve: -0.2, token: '💰', label: 'money home', labelAt: 0.5 },
        { from: 'Riyadh', to: 'Hyderabad', color: 'green', curve: -0.2, delay: 500 },
        { from: 'Doha', to: 'Lucknow', color: 'green', curve: -0.15, delay: 1000 },
      ],
      notes:
        'The World Bank\'s figures for India were about $120 billion in 2023 and $129 billion in 2024. Ask: how has ' +
        'this money changed towns in Kerala? (Houses, schools, hospitals, shops.) What is hard for families living apart?',
    },
    {
      id: 'dhows',
      title: 'Dhows: the old trade still sails',
      caption:
        'In <b>Mandvi</b>, in Kutch, carpenters still build big wooden ships called <b>dhows</b> by hand. Dhows still ' +
        'sail to Dubai, Oman, Yemen and East Africa, as they have for over a thousand years, with the monsoon winds.',
      clear: true,
      view: { bbox: [36, -2, 80, 30] },
      countries: null,
      borders: false,
      arrows: [
        { from: 'Mandvi', to: 'Dubai', color: 'brown', token: '⛵', curve: -0.15, flow: true },
        { from: 'Mandvi', to: 'Aden', color: 'brown', curve: 0.15, flow: true, delay: 800, label: 'on to Africa' },
      ],
      markers: [
        { at: 'Mandvi', side: 'right' },
        { at: 'Dubai', side: 'left' },
        { at: 'Aden', side: 'left' },
      ],
      notes:
        'Gujarati traders have lived in Muscat, Zanzibar and Mombasa for centuries. The routes on this map are ' +
        'the same ones the Roman-era sailors used: ships, winds and people connect India to the world.',
    },
  ],
});
