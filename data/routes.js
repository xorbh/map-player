// Named routes any map can draw as an arrow:  arrows: [{ route: 'silk-road' }].
// The arrow's own keys win, so  { route: 'silk-road', color: 'red', token: false }  changes only those.
// Points are [longitude, latitude] so a route works even in a map that doesn't load the place names.
// Each route's  note  says where it was first drawn; add new ones as maps need them.
Atlas.addRoutes({
  'silk-road': {
    note: 'The overland Silk Road, Chang\'an to Rome (silk-road map)',
    from: [108.94, 34.34], // Xi'an
    via: [[94.66, 40.14], [75.99, 39.47], [66.96, 39.65], [62.19, 37.66], [44.58, 33.09], [36.16, 36.2]],
    to: [12.5, 41.9], // Rome
    color: 'gold', token: '🐫', label: 'Silk Road', labelAt: 0.72, width: 6, duration: 6000,
  },
  'xuanzang': {
    note: 'Xuanzang walks from China to Nalanda, 629–645 (ideas-travel map)',
    from: [108.94, 34.34], // Xi'an
    via: [[89.19, 42.95], [66.96, 39.65], [67.83, 34.82], [72.83, 33.75]], // Turpan, Samarkand, Bamiyan, Taxila
    to: [85.44, 25.14], // Nalanda
    color: 'purple', token: '🚶', label: 'Xuanzang', labelAt: 0.35, width: 5, duration: 6000,
  },
  'buddhism-to-china': {
    note: 'Buddhism goes from Gandhara over the mountains to China (ideas-travel map)',
    from: [72.83, 33.75], // Taxila
    via: [[75.99, 39.47], [94.66, 40.14]], // Kashgar, Dunhuang
    to: [112.45, 34.62], // Luoyang
    color: 'saffron', token: '🐫', label: 'Silk Road', labelAt: 0.3,
  },
  'vasco-da-gama': {
    note: 'Vasco da Gama, Lisbon to Calicut, 1497–1498 (europeans-in-india map)',
    from: [-9.14, 38.72], // Lisbon
    via: [[-12, 34], [-22, 16], [-27, -2], [-22, -22], [2, -35], [18.47, -34.36], [28, -36], [36, -29], [41, -18], [42, -10],
      [41.5, -5], [40.12, -3.22], [58, 6]], // round the Cape of Good Hope, Malindi, across the Arabian Sea
    to: [75.78, 11.26], // Kozhikode (Calicut)
    color: 'green', token: '⛵', label: 'Vasco da Gama', labelAt: 0.3, duration: 7000,
  },
  'monsoon-sailing-out': {
    note: 'Sailing to India on the summer monsoon wind (monsoon map)',
    from: [45.03, 12.79], // Aden
    to: [76.21, 10.16], // Muziris
    color: 'blue', flow: true, token: '⛵', label: 'summer: out to India', curve: 0.22,
  },
  'monsoon-sailing-home': {
    note: 'Sailing home on the winter wind (monsoon map)',
    from: [75.78, 11.26], // Kozhikode
    to: [45.03, 12.79], // Aden
    color: 'brown', flow: true, label: 'winter: home again', curve: 0.22,
  },
  'monsoon-arabian-sea-branch': {
    note: 'The south-west monsoon\'s Arabian Sea branch (monsoon map)',
    from: [62, 14], to: [73.2, 18.8], color: 'blue', flow: true, width: 6, label: 'Arabian Sea branch', curve: -0.15,
  },
  'monsoon-bay-of-bengal-branch': {
    note: 'The south-west monsoon\'s Bay of Bengal branch (monsoon map)',
    from: [83, 7], via: [[88, 15], [91, 24], [89, 25.6], [84, 27]], to: [77.5, 29.2],
    color: 'teal', flow: true, width: 6, label: 'Bay of Bengal branch', labelAt: 0.3,
  },
  'chola-fleet': {
    note: 'The Chola navy sails to Kedah and Srivijaya, 1025 (ideas-travel map)',
    from: [79.84, 10.77], // Nagapattinam
    via: [[100.4, 5.7]], // Kedah
    to: [104.75, -2.99], // Palembang
    color: 'red', token: '⛵', label: 'Chola fleet', width: 6,
  },
  'buddhism-to-sri-lanka': {
    note: 'Ashoka\'s son and daughter carry Buddhism to Sri Lanka (ideas-travel map)',
    from: [85.14, 25.59], // Pataliputra
    to: [80.4, 8.31], // Anuradhapura
    color: 'saffron', label: 'to Sri Lanka', curve: 0.2,
  },
  'salt-march': {
    note: 'Gandhi\'s Salt March, Sabarmati to Dandi, 1930 (freedom-struggle map)',
    from: [72.58, 23.06], // Sabarmati Ashram
    via: [[72.9, 22.3], [73.0, 21.7]],
    to: [72.8, 20.89], // Dandi
    color: 'saffron', token: '🚶', label: 'Salt March', width: 5, duration: 4000,
  },
});
