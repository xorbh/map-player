// Day and night, time zones and the seasons, with the Earth's real shadow.
// The  night  key draws the shadow for a date and time; markers with  clock  show the local time.
Atlas.addScenario({
  id: 'day-night',
  title: 'Day and night, time zones and seasons',
  group: 'Earth and climate',
  description: 'The Earth\'s shadow moving round the world: sunrise across India, one clock for the country, 24 time zones, June and December.',
  projection: 'equalEarth',
  center: 80,
  showStates: false,
  steps: [
    {
      id: 'half-the-earth',
      title: 'Half the Earth is in sunlight',
      caption:
        'The Sun lights one half of the Earth. The other half is in the Earth\'s own shadow: that is <b>night</b>. ' +
        'The ☀ shows where the Sun is straight overhead at noon.',
      night: { date: 'Mar 20', ist: 12 },
      markers: [
        { at: 'Delhi', clock: 5.5, side: 'right' },
        { at: 'London', clock: 0, side: 'left' },
        { at: 'Tokyo', clock: 9, side: 'right' },
        { at: 'Mexico City', clock: -6, side: 'right' },
      ],
      notes:
        'Use a torch and a ball (or an orange) in a dark room first: the torch lights exactly half the ball. ' +
        'This date, 20 March, is the equinox, when day and night are about equal everywhere.',
    },
    {
      id: 'earth-spins-once-a-day',
      title: 'The Earth spins once a day',
      caption:
        'The Earth turns from <b>west to east</b>, once every 24 hours. Watch the shadow sweep round: at the ' +
        'Equator its edge moves at about <b>1,670 km an hour</b>, faster than a passenger jet.',
      night: { date: 'Mar 20', ist: 12, turns: 1, seconds: 14 },
      duration: 16,
      notes:
        'Ask: if the Earth spins west to east, which way does the Sun seem to move across the sky? (East to west.) ' +
        'The speed is the Earth\'s distance round the Equator, 40,075 km, divided by 24 hours.',
    },
    {
      id: 'sunrise-across-india',
      title: 'Sunrise across India',
      caption:
        'At 6 in the morning the Sun is already up in <b>Arunachal Pradesh</b>, but <b>Kutch</b> in Gujarat is ' +
        'still dark. Sunrise there comes almost <b>two hours later</b>.',
      view: { countries: 'India', pad: 1.1 },
      night: { date: 'Mar 20', ist: 6 },
      showStates: true,
      clear: true,
      markers: [
        { at: 'Dong', label: 'Dong, first sunrise', side: 'left' },
        { at: 'Bhuj', label: 'Bhuj, still dark', side: 'left' },
        { at: 'Kolkata', clock: 5.5, side: 'right' },
        { at: 'Mumbai', clock: 5.5, side: 'left' },
      ],
      notes:
        'Press → slowly, or go back and forward, to see the shadow\'s edge cross India. On 20 March the Sun rises ' +
        'at Dong (Arunachal) at about 5:10 am IST and at Bhuj at about 7:00 am.',
    },
    {
      id: 'one-clock-for-all',
      title: 'One clock for all of India',
      caption:
        'India keeps one time, <b>Indian Standard Time</b>, set by the Sun at <b>82.5°E</b>, near Mirzapur. ' +
        'It is 5 hours 30 minutes ahead of UTC, the time at 0°.',
      night: { date: 'Mar 20', ist: 7.5 },
      lines: [{ lon: 82.5, label: 'IST 82.5°E', color: 'saffron' }],
      markers: [{ at: 'Mirzapur', side: 'right' }],
      notes:
        'Tea gardens in Assam have long kept their own "tea-garden time" (chai bagan time), an hour ahead of IST, ' +
        'to make use of the early daylight. Ask: would two time zones be better for India? What would be harder?',
    },
    {
      id: '24-time-zones',
      title: '24 time zones',
      caption:
        'The world is cut into 24 slices, one for each hour. 360° ÷ 24 = <b>15°</b> a slice. Countries bend the ' +
        'lines to fit their borders: China uses one time for the whole country, Russia uses eleven.',
      view: 'world',
      showStates: false,
      clear: true,
      night: { date: 'Mar 20', ist: 17.5 },
      lines: (() => {
        const lines = [];
        for (let h = -11; h <= 12; h++) {
          lines.push({ lon: h * 15, label: h === 0 ? 'UTC' : `${h > 0 ? '+' : ''}${h}`, color: 'grey', dash: h !== 0, width: 1.4 });
        }
        lines.push({ lon: 82.5, label: '', color: 'saffron' });
        return lines;
      })(),
      markers: [
        { at: 'Delhi', clock: 5.5, side: 'left' },
        { at: 'London', clock: 0, side: 'left' },
        { at: 'Beijing', clock: 8, side: 'right' },
        { at: 'Dubai', clock: 4, side: 'left' },
        { at: 'São Paulo', clock: -3, side: 'right' },
        { at: 'Sydney', clock: 11, side: 'left' },
      ],
      notes:
        'The grey lines are the middle of each zone; a zone runs 7.5° either side. Sydney is +11 here because ' +
        'Australia is on summer time in March. A game: call out a city and the time in Delhi; the kids work out the time there.',
    },
    {
      id: 'where-the-new-day-begins',
      title: 'Where the new day begins',
      caption:
        'Somewhere the date must change. That is the <b>International Date Line</b>, near 180° in the Pacific. ' +
        'The first place to reach a new day is <b>Kiribati</b>, 14 hours ahead of UTC.',
      lines: (() => {
        const lines = [];
        for (let h = -11; h <= 11; h++) lines.push({ lon: h * 15, label: h === 0 ? 'UTC' : '', color: 'grey', dash: h !== 0, width: 1.4 });
        lines.push({ lon: 180, label: 'Date Line 180°', color: 'purple' });
        return lines;
      })(),
      markers: [{ at: 'Kiritimati', label: 'Kiribati: new day first', side: 'left' }],
      night: { date: 'Mar 20', ist: 18.5 },
      notes:
        'The real date line zigzags round island countries. Crossing it going west you skip a day; going east you ' +
        'live the same date twice (the twist at the end of Jules Verne\'s Around the World in Eighty Days).',
    },
    {
      id: 'june',
      title: 'June: the north leans towards the Sun',
      caption:
        'The Earth is tilted. In <b>June</b> the north leans towards the Sun: the Sun is overhead at the ' +
        '<b>Tropic of Cancer</b>, the Arctic has daylight all night long, and Delhi gets about <b>14 hours</b> of daylight.',
      clear: true,
      night: { date: 'Jun 21', ist: 12 },
      lines: [
        { lat: 23.44, label: 'Tropic of Cancer', color: 'red' },
        { lat: -23.44, label: 'Tropic of Capricorn', color: 'red', dash: true },
        { lat: 66.56, label: 'Arctic Circle', color: 'blue', dash: true },
        { lat: -66.56, label: 'Antarctic Circle', color: 'blue', dash: true },
      ],
      markers: [{ at: 'Delhi', label: 'Delhi: 14 h of daylight', side: 'right' }],
      notes:
        'Back to the torch and ball, but tilt the ball and walk it round the torch: the tilt always points the same ' +
        'way in the room. Seasons come from the tilt, not from the Earth being nearer the Sun (it is nearest in January).',
    },
    {
      id: 'december',
      title: 'December: the south\'s turn',
      caption:
        'Six months later the north leans away. The Sun is overhead at the <b>Tropic of Capricorn</b>, the ' +
        'Antarctic has the midnight sun, and Delhi gets only about <b>10 hours</b> of daylight.',
      night: { date: 'Dec 21', ist: 12, seconds: 5 },
      clear: 'markers',
      markers: [
        { at: 'Delhi', label: 'Delhi: 10 h of daylight', side: 'right' },
        { at: 'Bharati', label: 'Bharati (India\'s Antarctic base): no night', side: 'right' },
      ],
      notes:
        'Watch the shadow\'s edge tip over as the months pass. India\'s Antarctic stations, Maitri and Bharati, ' +
        'have weeks of 24-hour daylight around December and weeks of darkness around June.',
    },
    {
      id: 'right-now',
      title: 'Right now',
      caption:
        'This is the Earth\'s shadow <b>at this moment</b>, worked out from this computer\'s clock. Who is having ' +
        'breakfast, and who is asleep?',
      clear: true,
      lines: [],
      night: 'now',
      markers: [
        { at: 'Delhi', clock: 5.5, side: 'right' },
        { at: 'London', clock: 0, side: 'left' },
        { at: 'New York', clock: -5, side: 'left' },
        { at: 'Tokyo', clock: 9, side: 'right' },
      ],
      notes:
        'The clocks on London and New York ignore summer time (they show GMT and EST), so in summer they are an ' +
        'hour behind the real clocks there. The shadow updates every 30 seconds.',
    },
  ],
});
