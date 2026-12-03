// Latitude, longitude and India's "Earth address". Ends with why IST is UTC+5:30.
Atlas.addScenario({
  id: 'india-earth-address',
  title: "India's Earth address",
  group: 'Map skills',
  description: 'Latitude and longitude, India between 8°N–37°N and 68°E–97°E, the Tropic of Cancer and IST.',
  projection: 'equalEarth',
  steps: [
    {
      id: 'lines-on-the-globe',
      title: 'Lines on the globe',
      caption:
        '<b>Latitude</b> lines go across: how far north or south of the Equator. ' +
        '<b>Longitude</b> lines meet at the poles: how far east or west of Greenwich.',
      graticule: 15,
      lines: [
        { lat: 0, label: 'Equator 0°' },
        { lon: 0, label: 'Prime Meridian 0°', color: 'blue' },
      ],
      notes:
        'Why does 0° run through London? The British set it at a meeting in 1884. 👀 Whose map? ' +
        'Before that, Indian astronomers measured from Ujjain.',
    },
    {
      id: 'indias-earth-address',
      title: "India's Earth address",
      caption: 'India sits between <b>8°N and 37°N</b>, and between <b>68°E and 97°E</b>.',
      view: { bbox: [55, -2, 110, 45] },
      graticule: 5,
      lines: [{ lat: 0, label: 'Equator 0°' }],
      countries: { India: 'saffron' },
      boxes: [{ bbox: [68, 8, 97, 37], label: '8°N–37°N · 68°E–97°E' }],
      notes: 'Find your own town\'s latitude and longitude in an atlas, then say where it falls in the box.',
    },
    {
      id: 'tropic-of-cancer',
      title: 'The Tropic of Cancer',
      caption: 'The Tropic of Cancer (23.5°N) runs right through India. <b>How many states does it cross?</b>',
      view: { countries: 'India', pad: 1.1 },
      graticule: false,
      boxes: [],
      countries: null,
      lines: [{ lat: 23.44, label: 'Tropic of Cancer 23.5°N' }],
      notes: 'Let them count and name the states before you go on. Click a state to show its name.',
    },
    {
      id: '8-states',
      title: '8 states!',
      caption: 'Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram.',
      states: {
        Gujarat: 'red', Rajasthan: 'saffron', 'Madhya Pradesh': 'gold', Chhattisgarh: 'green',
        Jharkhand: 'teal', 'West Bengal': 'blue', Tripura: 'purple', Mizoram: 'pink',
      },
      notes: 'Checked against the map data: these are exactly the 8 states the line crosses.',
    },
    {
      id: 'indias-clock-line',
      title: "India's clock line",
      caption:
        'Indian Standard Time is set at <b>82.5°E</b>, near Mirzapur. The Earth turns 15° an hour, and ' +
        '82.5 ÷ 15 = <b>5.5 hours</b>. That is why IST is 5:30 ahead of Greenwich.',
      states: null,
      lines: [
        { lat: 23.44, label: 'Tropic of Cancer', color: 'grey', dash: true },
        { lon: 82.5, label: '82.5°E', color: 'saffron' },
      ],
      markers: [{ at: 'Mirzapur', kind: 'city', side: 'right' }],
      notes: 'A good maths problem. Stretch question: Nepal uses +5:45. Which longitude is that? (86.25°E)',
    },
  ],
});
