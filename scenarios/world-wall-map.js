// A world outline to trace: project it onto chart paper or a bedsheet and draw your own wall map.
// Uses the "trace" look: black outlines on white, no caption box. Press N for the notes.
Atlas.addScenario({
  id: 'world-wall-map',
  title: 'Big Wall Map: world outline to trace',
  group: 'Map skills',
  starter: true,
  description: 'Black outlines on white for tracing. Continents first, then borders, then the key lines.',
  projection: 'equalEarth',
  style: 'trace',
  steps: [
    {
      id: 'continents-only',
      title: 'Continents only',
      borders: false,
      showStates: false,
      notes:
        'Tape the paper up first, then move the projector until the map fills it. <b>Don\'t move the projector again ' +
        'until the tracing is done.</b> Older children trace the coastlines in pencil; younger ones trace some with help. ' +
        'This map is "Equal Earth": every country is its true size, unlike most wall maps (see the true-size map).',
    },
    {
      id: 'country-borders',
      title: 'Country borders',
      borders: true,
      notes:
        'Optional: trace the borders lightly now, or come back to this step each week to add only that week\'s region.',
    },
    {
      id: 'key-lines',
      title: 'Key lines',
      lines: [
        { lat: 0, label: 'Equator 0°' },
        { lat: 23.44, label: 'Tropic of Cancer 23.5°N' },
        { lat: -23.44, label: 'Tropic of Capricorn 23.5°S' },
        { lat: 66.56, label: 'Arctic Circle', color: 'blue', dash: true },
        { lat: -66.56, label: 'Antarctic Circle', color: 'blue', dash: true },
        { lon: 0, label: '0° Greenwich', color: 'grey', dash: true },
        { lon: 82.5, label: '82.5°E India', color: 'saffron' },
      ],
      notes:
        'Start with the Equator and the Tropic of Cancer in red. Later add the rest: the Tropic of Capricorn, the polar circles ' +
        'and India\'s standard meridian (82.5°E, the line that sets IST).',
    },
    {
      id: 'continents-and-oceans',
      title: 'Continents and oceans',
      borders: false,
      labels: [
        { text: 'Asia', style: 'continent', size: 'big' },
        { text: 'Africa', style: 'continent', size: 'big' },
        { text: 'Europe', style: 'continent' },
        { text: 'North America', style: 'continent' },
        { text: 'South America', style: 'continent' },
        { text: 'Australia', style: 'continent' },
        { text: 'Antarctica', style: 'continent' },
        { text: 'Pacific Ocean', style: 'ocean', size: 'big' },
        { text: 'Atlantic Ocean', style: 'ocean' },
        { text: 'Indian Ocean', style: 'ocean' },
        { text: 'Southern Ocean', style: 'ocean' },
        { text: 'Arctic Ocean', style: 'ocean' },
      ],
      notes:
        'Let the kids put sticky labels on the 7 continents and 5 oceans first, <b>then</b> show this step to check. ' +
        'Press S to switch to the coloured atlas look.',
    },
  ],
});
