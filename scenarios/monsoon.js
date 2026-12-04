// The monsoon: why India's rain comes in summer, how it arrives, and why it turns round in winter.
// Arrows with  flow: true  keep moving like wind once they are drawn.
Atlas.addScenario({
  id: 'monsoon',
  title: 'The monsoon: winds that bring the rain',
  group: 'Earth and climate',
  starter: true,
  description: 'Hot land pulls in wet sea air. The summer wind, its march across India, and the winter wind that turns round.',
  projection: 'equalEarth',
  center: 80,
  view: { bbox: [36, -22, 106, 38] },
  showStates: false,
  steps: [
    {
      id: 'where-does-the-rain-come',
      title: 'Where does the rain come from?',
      caption:
        'About <b>three-quarters</b> of India\'s rain falls in just four months, June to September. ' +
        'It is carried by a wind called the <b>monsoon</b>, from the Arabic word <i>mawsim</i>, "season".',
      lines: [
        { lat: 0, label: 'Equator', color: 'grey', dash: true },
        { lat: 23.44, label: 'Tropic of Cancer', color: 'red' },
      ],
      labels: [
        { at: [65, 13], text: 'Arabian Sea', style: 'ocean' },
        { at: [89, 14], text: 'Bay of Bengal', style: 'ocean' },
        { at: [75, -12], text: 'Indian Ocean', style: 'ocean', size: 'big' },
      ],
      notes:
        'Ask first: in which months does it rain where we live? Is it the same all over India? ' +
        'Keep the answers on the board and check them at the end.',
    },
    {
      id: 'land-heats-up-faster',
      year: 'May',
      title: 'The land heats up faster than the sea',
      caption:
        'In May the plains of north India and Pakistan bake at <b>45 °C</b> and more. Hot air rises and leaves ' +
        'low pressure behind. Cooler, wetter air over the sea is pulled in to fill the gap, like a sea breeze ' +
        'at the beach, but as big as a continent.',
      countries: { India: '#e9a15d', Pakistan: '#e9a15d' },
      highlightLabels: false,
      labels: [
        { at: [74, 27.5], text: 'HOT · air rises', color: 'red', size: 'big' },
        { at: [72, 2], text: 'cooler sea', color: 'blue' },
      ],
      notes:
        'A kitchen demo: put a pan of sand and a pan of water in the sun for an hour and feel both. ' +
        'Sand (land) heats much faster. At night it also cools faster, which is why winter turns the wind round.',
    },
    {
      id: 'wind-crosses-the-equator',
      year: 'June',
      title: 'The wind crosses the Equator and turns',
      caption:
        'The <b>south-east trade wind</b> blows towards the hot land. As it crosses the Equator near Somalia, ' +
        'the spinning Earth bends it to the right. It reaches India as the <b>south-west monsoon</b>, full of ' +
        'water picked up from the warm ocean.',
      countries: null,
      arrows: [
        { from: [78, -19], via: [[58, -8], [49, 3], [58, 11]], to: [72, 11], color: 'blue', flow: true, width: 7,
          label: 'south-west monsoon', labelAt: 0.62 },
      ],
      notes:
        'The bend is the Coriolis effect: the Earth turns under the moving air. North of the Equator moving air ' +
        'curves to the right, south of it to the left. Just name it; no need to explain the physics yet.',
    },
    {
      id: 'two-branches',
      year: 'June',
      title: 'Two branches',
      caption:
        'The <b>Arabian Sea branch</b> hits the Western Ghats, and the coast gets very heavy rain. The ' +
        '<b>Bay of Bengal branch</b> runs into the hills of Meghalaya, then turns west along the Himalayas. ' +
        'Mawsynram and Cherrapunji are among the <b>wettest places on Earth</b>.',
      view: { bbox: [56, 4, 100, 34] },
      clear: 'labels',
      arrows: [
        { from: [62, 14], to: [73.2, 18.8], color: 'blue', flow: true, width: 6, label: 'Arabian Sea branch', curve: -0.15 },
        { from: [83, 7], via: [[88, 15]], to: [91, 24], color: 'teal', flow: true, width: 6, label: 'Bay of Bengal branch', labelAt: 0.45 },
        { from: [89, 25.6], via: [[84, 27]], to: [77.5, 29.2], color: 'teal', flow: true, width: 5 },
      ],
      markers: [
        { at: 'Mawsynram', icon: '🌧', label: 'Mawsynram', side: 'right' },
      ],
      labels: [{ at: [74, 13.5], text: 'Western Ghats', size: 'small', color: 'green' }],
      notes:
        'Mawsynram averages about 11,800 mm of rain a year. Compare with your own city (Delhi gets about 800 mm, ' +
        'Chennai about 1,400 mm). The Himalayas stop the wet air going north, which is why Tibet is a cold desert.',
    },
    {
      id: 'monsoon-arrives-in-kerala',
      year: '1 June',
      title: 'The monsoon arrives in Kerala',
      caption:
        'Weather scientists watch for the first rains in <b>Kerala</b>. That is the "onset" of the monsoon, ' +
        'on about <b>1 June</b>. Then it marches north and west across the country.',
      showStates: true,
      states: { Kerala: '#2f6fb0', Lakshadweep: '#2f6fb0' },
      highlightLabels: false,
      markers: [{ at: 'Thiruvananthapuram', label: '1 June', side: 'left' }],
      notes:
        'Dates here are the India Meteorological Department\'s normal dates (revised in 2020). In any year the ' +
        'monsoon can be a week or more early or late. The state colours on the next steps are rough.',
    },
    {
      id: 'mumbai-and-the-north-east',
      year: '11 June',
      title: 'Mumbai and the north-east',
      caption:
        'In about ten days the rain reaches <b>Mumbai</b> on the west coast. The Bay of Bengal branch has already ' +
        'soaked the north-east and reaches <b>Kolkata</b> at about the same time.',
      states: {
        Kerala: '#2f6fb0', Lakshadweep: '#2f6fb0',
        Karnataka: '#4f8fcc', Goa: '#4f8fcc', 'Tamil Nadu': '#4f8fcc', Puducherry: '#4f8fcc', 'Andhra Pradesh': '#4f8fcc',
        Telangana: '#4f8fcc', Maharashtra: '#4f8fcc', Odisha: '#4f8fcc', 'West Bengal': '#4f8fcc', Sikkim: '#4f8fcc',
        Assam: '#4f8fcc', Meghalaya: '#4f8fcc', 'Arunachal Pradesh': '#4f8fcc', Nagaland: '#4f8fcc', Manipur: '#4f8fcc',
        Mizoram: '#4f8fcc', Tripura: '#4f8fcc', 'Andaman and Nicobar': '#2f6fb0',
      },
      markers: [
        { at: 'Mumbai', label: 'Mumbai 11 June', side: 'left' },
        { at: 'Kolkata', label: 'Kolkata ~10 June', side: 'right' },
      ],
    },
    {
      id: 'delhi-waits-until-the-end',
      year: '27 June',
      title: 'Delhi waits until the end of June',
      caption:
        'By late June the rain covers central India and the Ganga plains. <b>Delhi</b> usually gets it around ' +
        '<b>27 June</b>, almost four weeks after Kerala.',
      states: {
        Kerala: '#2f6fb0', Lakshadweep: '#2f6fb0',
        Karnataka: '#4f8fcc', Goa: '#4f8fcc', 'Tamil Nadu': '#4f8fcc', Puducherry: '#4f8fcc', 'Andhra Pradesh': '#4f8fcc',
        Telangana: '#4f8fcc', Maharashtra: '#4f8fcc', Odisha: '#4f8fcc', 'West Bengal': '#4f8fcc', Sikkim: '#4f8fcc',
        Assam: '#4f8fcc', Meghalaya: '#4f8fcc', 'Arunachal Pradesh': '#4f8fcc', Nagaland: '#4f8fcc', Manipur: '#4f8fcc',
        Mizoram: '#4f8fcc', Tripura: '#4f8fcc', 'Andaman and Nicobar': '#2f6fb0',
        Gujarat: '#7fb0de', 'Madhya Pradesh': '#7fb0de', Chhattisgarh: '#7fb0de', Jharkhand: '#7fb0de', Bihar: '#7fb0de',
        'Uttar Pradesh': '#7fb0de', Uttarakhand: '#7fb0de', Delhi: '#7fb0de',
        'Dadra and Nagar Haveli and Daman and Diu': '#7fb0de',
      },
      markers: [{ at: 'Delhi', label: 'Delhi 27 June', side: 'right' }],
    },
    {
      id: 'whole-country',
      year: '8 July',
      title: 'The whole country',
      caption:
        'By about <b>8 July</b> the monsoon covers all of India; west Rajasthan is last. In September it starts ' +
        'to pull back, in the same order the other way round.',
      states: {
        Kerala: '#2f6fb0', Lakshadweep: '#2f6fb0',
        Karnataka: '#4f8fcc', Goa: '#4f8fcc', 'Tamil Nadu': '#4f8fcc', Puducherry: '#4f8fcc', 'Andhra Pradesh': '#4f8fcc',
        Telangana: '#4f8fcc', Maharashtra: '#4f8fcc', Odisha: '#4f8fcc', 'West Bengal': '#4f8fcc', Sikkim: '#4f8fcc',
        Assam: '#4f8fcc', Meghalaya: '#4f8fcc', 'Arunachal Pradesh': '#4f8fcc', Nagaland: '#4f8fcc', Manipur: '#4f8fcc',
        Mizoram: '#4f8fcc', Tripura: '#4f8fcc', 'Andaman and Nicobar': '#2f6fb0',
        Gujarat: '#7fb0de', 'Madhya Pradesh': '#7fb0de', Chhattisgarh: '#7fb0de', Jharkhand: '#7fb0de', Bihar: '#7fb0de',
        'Uttar Pradesh': '#7fb0de', Uttarakhand: '#7fb0de', Delhi: '#7fb0de',
        'Dadra and Nagar Haveli and Daman and Diu': '#7fb0de',
        Rajasthan: '#acd0ee', Haryana: '#acd0ee', Punjab: '#acd0ee', Chandigarh: '#acd0ee', 'Himachal Pradesh': '#acd0ee',
        'Jammu and Kashmir': '#acd0ee', Ladakh: '#acd0ee',
      },
      markers: [{ at: 'Jaisalmer', label: 'Jaisalmer 8 July', side: 'left' }],
      notes:
        'Ladakh is coloured for completeness, but very little monsoon rain gets over the Himalayas. Ask why ' +
        'Rajasthan is a desert even though the monsoon reaches it (the winds have lost most of their water, and ' +
        'the Aravalli hills run the same way as the wind, so they don\'t force it to rise and rain).',
    },
    {
      id: 'winter',
      year: 'December',
      title: 'Winter: the wind turns round',
      caption:
        'In winter the land cools faster than the sea, so the wind blows the other way, from the land out to sea: ' +
        'the dry <b>north-east monsoon</b>. Crossing the Bay of Bengal it picks up water again, and ' +
        '<b>Tamil Nadu</b> gets its main rain from October to December.',
      clear: true,
      view: { bbox: [56, 4, 100, 34] },
      states: { 'Tamil Nadu': '#2f6fb0', Puducherry: '#2f6fb0' },
      arrows: [
        { from: [92, 22], via: [[87, 16]], to: [80.6, 12.2], color: 'teal', flow: true, width: 6, label: 'north-east monsoon', labelAt: 0.4 },
        { from: [79, 26], to: [66, 16], color: 'brown', flow: true, width: 5, label: 'dry wind off the land', curve: 0.1 },
      ],
      markers: [{ at: 'Chennai', label: 'Chennai: rain Oct–Dec', side: 'above' }],
      notes:
        'Chennai gets about half its year\'s rain in October to December, while most of India is dry. ' +
        'The Himalayas also shield north India from the coldest Central Asian winds.',
    },
    {
      id: 'sailing-with-the-monsoon',
      year: null,
      title: 'Sailing with the monsoon',
      caption:
        'For 2,000 years sailors used these winds. Ships from Arabia and Egypt came to <b>Muziris</b> and ' +
        '<b>Calicut</b> on the summer wind, loaded pepper and cloth, and went home on the winter wind.',
      clear: true,
      view: { bbox: [30, -5, 92, 32] },
      states: null,
      showStates: false,
      arrows: [
        { from: 'Aden', to: 'Muziris', color: 'blue', flow: true, token: '⛵', label: 'summer: out to India', curve: 0.22 },
        { from: 'Kozhikode', to: 'Aden', color: 'brown', flow: true, label: 'winter: home again', curve: 0.22, delay: 1200 },
      ],
      markers: [
        { at: 'Muziris', label: 'Muziris', side: 'left' },
        { at: 'Aden', label: 'Aden', side: 'left' },
      ],
      notes:
        'A Greek sailors\' guide from the 1st century, the Periplus of the Erythraean Sea, explains this route. ' +
        'Link to the Silk Road map: pepper was one of the most valuable things India sold to Rome.',
    },
  ],
});
