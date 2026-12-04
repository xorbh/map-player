// Why every flat map lies: Mercator vs true size, Greenland vs India, the size of Africa.
// This replaces the thetruesize.com projector moment and works with no internet.
Atlas.addScenario({
  id: 'true-size',
  title: 'Greenland, India and the true size of Africa',
  group: 'Map skills',
  starter: true,
  description: 'The Mercator map most classrooms use, Greenland slid down onto India, then every country at true size.',
  projection: 'mercator',
  frame: [-180, -58, 180, 84],
  steps: [
    {
      id: 'map-on-most-classroom-walls',
      title: 'The map on most classroom walls',
      caption: 'This is the <b>Mercator</b> map (1569). Which looks bigger: <b>Greenland</b> or <b>India</b>?',
      countries: { Greenland: 'blue', India: 'saffron' },
      notes: "Let them guess and commit to an answer before you go on. Write the guesses down.",
    },
    {
      id: 'and-africa',
      title: 'And Africa?',
      caption: 'Greenland looks almost as big as <b>Africa</b> on this map.',
      continents: { Africa: 'green' },
      notes: 'Ask: does that seem right? How could we check? (Orange peel from earlier, the globe, the atlas data pages.)',
    },
    {
      id: 'slide-greenland-onto-india',
      title: 'Slide Greenland onto India',
      caption:
        'Moved down to India, Greenland <b>shrinks</b>. Greenland is about 2.2 million km². India is about 3.3 million km².',
      ghosts: [{ country: 'Greenland', to: [80, 23], color: 'blue', label: 'Greenland' }],
      notes:
        "The shape is Greenland's real outline carried across the globe, so its true size shows wherever it sits. " +
        'Mercator stretches things more the closer they are to the poles; near the Equator the stretch is small.',
    },
    {
      id: 'every-country-at-its-true',
      title: 'Every country at its true size',
      caption: 'This is an <b>equal-area</b> map. Now Africa is the giant: about <b>14 Greenlands</b>.',
      projection: 'equalEarth',
      ghosts: [],
      notes:
        'Watch the map change shape. Africa ≈ 30 million km², Greenland ≈ 2.2 million. 30 ÷ 2.2 ≈ 14. ' +
        '👀 Whose map? Mercator made sense for sailors (straight lines are steady compass headings) but it shrank the tropics, ' +
        'where most people live.',
    },
    {
      id: 'africa-is-a-giant',
      title: 'Africa is a giant',
      caption: '<b>India</b>, <b>China</b> and the <b>USA</b> all fit inside Africa, with room left over.',
      view: { bbox: [-25, -38, 60, 40] },
      countries: { Greenland: 'blue' },
      continents: { Africa: 'green' },
      highlightLabels: false,
      ghosts: [
        // Positions and turns found by a search for a fit with no overlaps.
        { country: 'United States', to: [4, 18], turn: 10, color: 'purple', label: 'USA' },
        { country: 'China', to: [28, 5], turn: 40, color: 'red', label: 'China' },
        { country: 'India', to: [25, -22], turn: 20, color: 'saffron', label: 'India' },
      ],
      notes:
        "Younger children can try this first with paper cut-outs. The USA shown is the 48 joined states (no Alaska or Hawaii). " +
        'Each one is turned a little to fit, like puzzle pieces, and bends slightly as it slides across the curved Earth.',
    },
  ],
});
