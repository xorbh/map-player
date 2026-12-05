// India's states and its neighbours, with a quiz step.
Atlas.addScenario({
  id: 'india-political',
  title: 'India: states and neighbours',
  group: 'India',
  starter: true,
  description: '28 states and 8 union territories, then the neighbours by land and sea, then a quiz.',
  projection: 'equalEarth',
  center: 80,
  steps: [
    {
      id: 'india',
      title: 'India',
      caption: 'Our country, seen from above like a bird.',
      view: { bbox: [40, -10, 120, 50] },
      countries: { India: 'saffron' },
      notes: 'Ask: what is around India? Water on three sides, mountains on the fourth.',
    },
    {
      id: '28-states-and-8-union',
      title: '28 states and 8 union territories',
      caption: 'Each colour is one state or union territory. Neighbours never share a colour.',
      view: { countries: 'India', pad: 1.06 },
      countries: null,
      political: 'states',
      stateLabels: true,
      notes:
        'Small ones (Delhi, Chandigarh, Puducherry, Goa) hide their names when there is no room. ' +
        'Click a state to show its name. Scroll to zoom in.',
    },
    {
      id: 'which-state-is-this',
      title: 'Which state is this?',
      caption: 'Point at a state and say its name. <b>Click it</b> to check.',
      stateLabels: false,
      quiz: 'names',
      notes:
        'Quiz mode. One child points, another names it, then swap. ' +
        'Press 0 to clear all the names you clicked. Press L anytime to hide or show labels.',
    },
    {
      id: 'indias-neighbours',
      title: "India's neighbours",
      caption:
        'India shares land borders with <b>7 countries</b>. Sri Lanka and the Maldives are neighbours across the sea.',
      view: { bbox: [58, -2, 104, 42] },
      political: false,
      stateLabels: false,
      countries: {
        India: 'saffron',
        Pakistan: 'green', Afghanistan: 'teal', China: 'red', Nepal: 'purple', Bhutan: 'gold',
        Bangladesh: 'brown', Myanmar: 'blue', 'Sri Lanka': 'pink', Maldives: 'pink',
      },
      notes:
        "The 7 by land: Pakistan, Afghanistan, China, Nepal, Bhutan, Bangladesh, Myanmar. Afghanistan touches India's " +
        'official map through Gilgit-Baltistan, which Pakistan holds. 👀 Whose map? Ask how a map made in Pakistan or China ' +
        'might draw this differently.',
    },
    {
      id: 'capitals',
      title: 'Capitals',
      caption: 'Every neighbour has a capital city. Which is closest to Delhi?',
      markers: [
        { at: 'Delhi', kind: 'capital' },
        { at: 'Kabul', kind: 'capital' },
        { at: 'Kathmandu', kind: 'capital', side: 'above' },
        { at: 'Thimphu', kind: 'capital', side: 'right' },
        { at: 'Dhaka', kind: 'capital' },
        { at: 'Colombo', kind: 'capital' },
        { at: 'Male', kind: 'capital' },
        { at: 'Beijing', kind: 'capital' },
      ],
      highlightLabels: false,
      notes:
        "Islamabad (Pakistan) and Naypyidaw (Myanmar) aren't in js/places.js yet. Ask an older child to find their coordinates in " +
        'the atlas, then add them: a good lat/long exercise.',
    },
  ],
});
