// Coffee in India: from the forests of Ethiopia, through Yemen, to seven beans in Karnataka,
// and on to the hills, the monsoon and the filter coffee of the south.
// Two cards play short silent clips:  video  is the clip,  image  is a still that prints.
Atlas.addScenario({
  id: 'coffee',
  title: 'Coffee: how it came to India',
  group: 'Food and farming',
  starter: true,
  color: 'brown', // this map's colour in Meanwhile lists
  description: 'From Ethiopia\'s forests to Yemen, seven smuggled beans, the hills where it grows, and a cup of filter coffee.',
  contributor: { name: 'Sam', photo: 'media/coffee/contributor-sam.jpg' },
  projection: 'equalEarth',
  center: 50,
  showStates: false,
  media: {
    'coffee-plant': {
      image: 'media/coffee/coffee-plant.jpg',
      title: 'The coffee plant',
      caption: 'Coffee is a small tree with shiny leaves, white flowers and red "cherries". Inside each cherry are two seeds: the coffee beans.',
      credit: 'Franz Eugen Köhler, 1887 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Coffea_arabica_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-189_(cropped).jpg',
    },
    kaldi: {
      image: 'media/coffee/kaldi.jpg',
      title: 'Kaldi and his dancing goats',
      caption: 'The legend: a goatherd called Kaldi saw his goats leaping about after eating red berries from a bush. He tried them too, and felt wide awake.',
      credit: 'From All About Coffee, 1922 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:All_about_coffee--10--kaldi_and_his_dancing_goats.jpg',
    },
    'ethiopia-roasting': {
      video: 'media/coffee/ethiopia-roasting.mp4',
      image: 'media/coffee/ethiopia-roasting.jpg',
      title: 'An Ethiopian coffee ceremony',
      caption: 'In Ethiopia coffee is still roasted fresh in a pan over a small fire, then ground and brewed for family and guests.',
      credit: 'Video: Keria T · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Traditional_Ethiopian_Coffee_Roasting_Ceremony.webm',
    },
    mocha: {
      image: 'media/coffee/mocha.jpg',
      title: 'The port of Mocha, 1680',
      caption: 'For about 200 years most of the world\'s coffee left from this one port in Yemen. The chocolate-coffee drink "mocha" is named after it.',
      credit: 'Olfert Dapper, 1680 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Mocha_Dapper_1680.jpg',
    },
    'baba-budangiri': {
      image: 'media/coffee/baba-budangiri.jpg',
      title: 'The Baba Budan hills',
      caption: 'The misty hills near Chikkamagaluru where, the story says, India\'s first coffee was planted. They are named after Baba Budan.',
      credit: 'Photo: Gpkp, 2024 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Baba_Budangiri,_Chikmagalur_(2024)_44.jpg',
    },
    'leaf-rust': {
      image: 'media/coffee/leaf-rust.jpg',
      title: 'Coffee leaf rust',
      caption: 'The orange powder is a fungus. It makes the leaves fall, and a bush without leaves can\'t grow cherries.',
      credit: 'Photo: Smartse · CC BY-SA 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Hemileia_vastatrix_-_coffee_leaf_rust.jpg',
    },
    araku: {
      image: 'media/coffee/araku.jpg',
      title: 'Coffee in the Araku Valley',
      caption: 'Coffee growing under tall trees in the Eastern Ghats of Andhra Pradesh, mostly on small tribal farms.',
      credit: 'Photo: Pinakpani, 2024 · CC BY 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Araku_Valley_coffee_plantations_in_Ananthagiri_hills_in_Andhra_Pradesh_04.jpg',
    },
    'shade-plantation': {
      image: 'media/coffee/shade-plantation.jpg',
      title: 'Coffee in the shade',
      caption: 'Indian coffee grows under tall forest trees, which keep it cool and shelter birds and animals too.',
      credit: 'Photo: Anand Osuri · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Traditional_shade_coffee_plantation_Chikmagalur_1.jpg',
    },
    'pepper-vines': {
      image: 'media/coffee/pepper-vines.jpg',
      title: 'Coffee and pepper together',
      caption: 'Black pepper vines climb the shade trees above the coffee bushes: two crops from one hillside.',
      credit: 'Photo: Timothy A. Gonsalves · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Coffee_Robusta_Pepper_Vines_Shade_Trees_Balamuri_Feb24_R16_07665.jpg',
    },
    blossoms: {
      image: 'media/coffee/blossoms.jpg',
      title: 'Coffee blossom',
      caption: 'After the first good rain in March or April, the bushes flower all at once. The white flowers smell like jasmine and last only a few days.',
      credit: 'Photo: Timothy A. Gonsalves, Coorg · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Blossoms_Coffee_Suntikoppa_Coorg_Apr24_A7C_10761.jpg',
    },
    'cherries-video': {
      video: 'media/coffee/ripe-cherries-kodagu.mp4',
      image: 'media/coffee/ripe-cherries-kodagu.jpg',
      title: 'Ripe coffee in Kodagu',
      caption: 'Eight to ten months after flowering the cherries turn red. They are picked by hand, a few at a time, as each one ripens.',
      credit: 'Video: Subhashish Panigrahi · CC BY-SA 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Ripen_coffee_fruits,_Kodagu,_Karnataka.webm',
    },
    'ripe-cherries': {
      image: 'media/coffee/ripe-cherries.jpg',
      title: 'Coffee cherries',
      caption: 'Green, then yellow, then red. Count how many are ready to pick.',
      credit: 'Photo: Timothy A. Gonsalves, Coorg · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Ripe_Seeds_Coffee_Robusta_Coorg_Karnataka_India_Feb24_D72_25688.jpg',
    },
    'beans-drying': {
      image: 'media/coffee/beans-drying.jpg',
      title: 'Drying in the sun',
      caption: 'Picked cherries are spread out to dry for two or three weeks. Then a machine takes off the dry skin and the beans come out.',
      credit: 'Photo: Timothy A. Gonsalves, Coorg · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Beans_Drying_Coffee_Robusta_Balamuri_Coorg_Feb24_A7C_09491.jpg',
    },
    'monsooned-malabar': {
      image: 'media/coffee/monsooned-malabar.jpg',
      title: 'Monsooned Malabar beans',
      caption: 'Green coffee beans turn pale and swell after months in the damp monsoon wind.',
      credit: 'Photo: Takeaway · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:2015_0117_Monsooned_Malabar_beans_unroosted.jpg',
    },
    'filter-coffee': {
      image: 'media/coffee/filter-coffee.jpg',
      title: 'Filter coffee',
      caption: 'Served in a steel tumbler sitting in a davara (a little bowl). Pour it from one to the other to cool it and make it froth.',
      credit: 'Photo: Dev Jadiya · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:South_Indian_filter_coffee_served_in_traditional_stainless_steel_davara_and_tumbler_at_Rameshwaram_Cafe_in_Bengaluru_Airport,_India.jpg',
    },
  },
  steps: [
    {
      id: 'where-coffee-began',
      title: 'Where coffee began',
      caption:
        'Coffee is the seed of a small tree that grows wild in the cool mountain forests of south-west <b>Ethiopia</b>. ' +
        'A legend tells of <b>Kaldi</b>, a goatherd whose goats started dancing after eating its red berries.',
      view: { bbox: [26, -2, 56, 22] },
      countries: { Ethiopia: 'brown' },
      markers: [{ at: 'Bonga', label: 'Kaffa forests', side: 'below', media: 'coffee-plant' }],
      media: ['coffee-plant', 'kaldi', 'ethiopia-roasting'],
      notes:
        'This map was suggested and contributed by Sam. The Kaldi story was first written down more than 1,000 years ' +
        'after it is supposed to have happened, so it is a legend. In an Ethiopian coffee ceremony the beans are roasted, ' +
        'ground and brewed in front of the guests, and there are three rounds of cups. Press ↓ for the clip.',
    },
    {
      id: 'yemen',
      year: '1400s',
      title: 'Yemen: a drink to stay awake',
      caption:
        'Across the Red Sea, in <b>Yemen</b>, Sufis drank coffee to stay awake for prayers at night. Farmers grew it on ' +
        'terraced hills, and ships carried it from the port of <b>Mocha</b>. The Arabic word <i>qahwa</i> became our "coffee".',
      arrows: [{ from: 'Bonga', to: 'Mocha', color: 'brown', label: 'across the Red Sea', curve: -0.2 }],
      markers: [{ at: 'Mocha', label: 'Mocha', side: 'right', media: 'mocha' }],
      media: ['mocha'],
      notes: 'qahwa (Arabic) → kahve (Turkish) → koffie (Dutch) → coffee. Ask: which other English words come from far away?',
    },
    {
      id: 'coffee-houses',
      year: '1500s–1600s',
      title: 'Coffee houses',
      caption:
        'Coffee spread to Mecca, Cairo and <b>Istanbul</b>, then to Europe. People met in coffee houses to talk, play games ' +
        'and read the news. Yemen wanted to keep the trade: the story goes it sold only beans that could not sprout.',
      view: { bbox: [-6, 8, 58, 56] },
      countries: null,
      arrows: [
        { from: 'Mocha', via: ['Mecca'], to: 'Cairo', color: 'brown', curve: 0.1 },
        { from: 'Cairo', to: 'Istanbul', color: 'brown', curve: -0.2, delay: 900 },
        { from: 'Istanbul', to: 'Venice', color: 'brown', curve: -0.2, delay: 1800 },
        { from: 'Venice', to: 'London', color: 'brown', curve: -0.2, delay: 2700 },
      ],
      markers: [
        { at: 'Istanbul', label: 'Istanbul 1554', side: 'right' },
        { at: 'Venice', label: 'Venice 1645', side: 'right' },
        { at: 'London', label: 'London 1652', side: 'left' },
      ],
      notes:
        'The years are when the first coffee houses there are recorded. The roasted-beans story is often told; ' +
        'whether or not it is true, for a long time Yemen was almost the only place coffee was grown for sale.',
    },
    {
      id: 'seven-beans',
      year: 'c. 1670',
      title: 'Seven beans',
      caption:
        'An Indian Sufi saint, <b>Baba Budan</b>, went on pilgrimage to Mecca. On the way home through Yemen he hid ' +
        '<b>seven coffee beans</b>, in his beard, the story says, and planted them in the hills near ' +
        '<b>Chikkamagaluru</b> in Karnataka. Those hills are now called Baba Budangiri.',
      view: { bbox: [36, 6, 82, 26] },
      clear: true,
      arrows: [{ from: 'Mecca', via: ['Mocha', [62, 14]], to: 'Baba Budangiri', color: 'brown', width: 5, label: 'Baba Budan', labelAt: 0.6 }],
      markers: [
        { at: 'Mecca', side: 'left' },
        { at: 'Baba Budangiri', icon: '☕', label: 'Baba Budangiri', side: 'right', media: 'baba-budangiri' },
      ],
      media: ['baba-budangiri'],
      notes:
        'The date is uncertain; 1670 is the one most often given. Seven is a holy number in Islam, which may be why the story ' +
        'says seven. The shrine in the hills is honoured by both Muslims and Hindus.',
    },
    {
      id: 'from-india-to-the-world',
      year: '1696–1720s',
      title: 'From India to the world',
      caption:
        'Dutch traders took coffee plants from the <b>Malabar coast</b> to <b>Java</b> in Indonesia. A plant from Java went ' +
        'to Amsterdam\'s garden, and its young plants went on to Paris and then the <b>Caribbean</b> and <b>South America</b>. ' +
        'Today Brazil grows the most coffee in the world.',
      view: { bbox: [-75, -38, 120, 58] },
      clear: true,
      arrows: [
        { from: 'Kannur', to: 'Jakarta', color: 'brown', label: 'to Java, 1699', curve: -0.15 },
        { from: 'Jakarta', via: [[80, -25], 'Cape of Good Hope', [-20, 2], [-18, 32]], to: 'Amsterdam', color: 'brown', delay: 1500 },
        { from: 'Amsterdam', to: 'Paris', color: 'brown', curve: 0.4, delay: 3600 },
        { from: 'Paris', to: 'Martinique', color: 'brown', label: 'to the Americas, 1720s', delay: 4200 },
        { from: 'Martinique', to: 'Belém', color: 'brown', curve: 0.2, delay: 6000 },
      ],
      countries: { Brazil: '#c9a27a', Indonesia: '#c9a27a' },
      highlightLabels: false,
      notes:
        'Americans still call coffee "java". The first Dutch plants in Java were lost in a flood in 1696; a second lot in ' +
        '1699 took root. The family tree is simplified here, but coffee really did travel India → Java → Europe → the Americas. ' +
        'Brazil now grows about a third of the world\'s coffee.',
    },
    {
      id: 'planters-arrive',
      year: '1800s',
      title: 'The planters arrive',
      caption:
        'In the 1800s British planters cleared forest on the hills of the Western Ghats for big coffee estates: ' +
        '<b>Coorg</b> (Kodagu), <b>Chikkamagaluru</b>, <b>Wayanad</b> and the <b>Nilgiris</b>. Thousands of local workers ' +
        'cleared, planted and picked.',
      view: { bbox: [72.5, 9.5, 79.5, 15] },
      clear: true,
      countries: null,
      showStates: true,
      markers: [
        { at: 'Chikkamagaluru', side: 'right' },
        { at: 'Madikeri', label: 'Coorg (Kodagu)', side: 'right' },
        { at: 'Kalpetta', label: 'Wayanad', side: 'left' },
        { at: 'Ooty', label: 'Nilgiris', side: 'right' },
      ],
      notes: 'Ask: what happens to a forest when it is cleared for one crop? (Compare with the shade coffee two steps on.)',
    },
    {
      id: 'tiny-fungus',
      year: 1869,
      title: 'A tiny fungus',
      caption:
        'In 1869 a fungus called <b>coffee leaf rust</b> appeared in Ceylon (<b>Sri Lanka</b>), then one of the world\'s ' +
        'biggest coffee growers. Within about twenty years it killed most of the island\'s coffee, and the planters ' +
        'switched to <b>tea</b>. In India, planters turned to the tougher <b>robusta</b> coffee.',
      view: { bbox: [72, 5, 84, 16] },
      countries: { 'Sri Lanka': 'red' },
      clear: true,
      media: ['leaf-rust'],
      notes:
        'That is why Sri Lanka is famous for tea, not coffee. Indian scientists also bred new arabica plants that resist ' +
        'the rust. Robusta (Coffea canephora) is a different coffee species from Central Africa: stronger, more bitter, ' +
        'and it grows lower down.',
    },
    {
      id: 'where-coffee-grows-today',
      title: 'Where coffee grows today',
      caption:
        '<b>Karnataka</b> grows about 70% of India\'s coffee, <b>Kerala</b> about 20% and <b>Tamil Nadu</b> about 5%. ' +
        'Newer coffee hills are the <b>Araku Valley</b> in Andhra Pradesh and Koraput in Odisha, where tribal farmers grow it, ' +
        'and a little in the north-east.',
      year: null,
      view: { bbox: [70, 7, 97, 28] },
      countries: null,
      showStates: true,
      highlightLabels: false,
      states: {
        Karnataka: '#6b3e1f', Kerala: '#9a6236', 'Tamil Nadu': '#c08a5a',
        'Andhra Pradesh': '#e0c19f', Odisha: '#e0c19f',
        Assam: '#eedcc6', Meghalaya: '#eedcc6', Nagaland: '#eedcc6', Manipur: '#eedcc6', Mizoram: '#eedcc6', Tripura: '#eedcc6',
        'Arunachal Pradesh': '#eedcc6',
      },
      labels: [
        { at: [75.6, 14.6], text: 'Karnataka 70%', color: '#3d220f' },
        { at: [76.2, 10.0], text: 'Kerala 20%', color: '#3d220f', size: 'small' },
        { at: [78.4, 11.0], text: 'Tamil Nadu 5%', color: '#3d220f', size: 'small' },
      ],
      markers: [
        { at: 'Araku Valley', side: 'right', media: 'araku' },
        { at: 'Koraput', side: 'left' },
      ],
      media: ['araku'],
      notes:
        'Figures from the Coffee Board of India, rounded; they change a little each year. India grows more robusta than ' +
        'arabica, about 70% robusta.',
    },
    {
      id: 'why-the-hills',
      title: 'Why the hills?',
      caption:
        'Coffee likes it warm but not hot, and wet but not soggy: the slopes of the <b>Western Ghats</b>, about 500 to 1,500 m ' +
        'up, where the monsoon brings plenty of rain. In India it grows in the <b>shade of tall trees</b>, often with ' +
        'pepper vines climbing them.',
      view: { bbox: [72, 8.5, 80, 15.5] },
      relief: true,
      states: null,
      showStates: false,
      clear: true,
      labels: [{ at: [75.4, 12.6], text: 'Western Ghats', style: 'range', angle: -72 }],
      arrows: [
        { from: [70.5, 11.5], to: [74.6, 12.6], color: 'blue', flow: true, width: 5, label: 'monsoon', curve: -0.1 },
        { from: [71, 9.5], to: [75.6, 10.6], color: 'blue', flow: true, width: 5, curve: -0.1, delay: 500 },
      ],
      markers: [
        { at: 'Chikkamagaluru', icon: '☕', side: 'right' },
        { at: 'Madikeri', icon: '☕', label: 'Kodagu', side: 'right' },
        { at: 'Kalpetta', icon: '☕', label: 'Wayanad', side: 'right' },
      ],
      media: ['shade-plantation', 'pepper-vines'],
      notes:
        'Arabica grows higher up (about 1,000–1,500 m), robusta lower down. Shade coffee keeps much of the forest: birds, ' +
        'trees, even elephants pass through the estates. Link to the monsoon map and the relief map.',
    },
    {
      id: 'year-on-a-coffee-estate',
      relief: true,
      title: 'A year on a coffee estate',
      caption:
        'In March or April the first rain makes every bush <b>flower at once</b>, white and scented. The cherries take ' +
        '8 to 10 months to turn <b>red</b>. From November to February they are picked by hand, then <b>dried in the sun</b> ' +
        'until the beans can be taken out.',
      view: { bbox: [74.9, 11.7, 76.5, 13.2] },
      clear: true,
      markers: [{ at: 'Madikeri', label: 'Madikeri, Kodagu', side: 'right', media: 'cherries-video' }],
      media: ['blossoms', 'cherries-video', 'ripe-cherries', 'beans-drying'],
      notes:
        'Planters call the March rain the "blossom shower"; if it doesn\'t come, they water the bushes. Press ↓ to move ' +
        'through the four pictures in order: flower, ripening (a short clip), ripe, drying.',
    },
    {
      id: 'beans-that-ride-the-monsoon',
      title: 'Beans that ride the monsoon',
      caption:
        'Long ago, coffee from the Malabar coast spent months at sea on its way round Africa to Europe. The damp air made ' +
        'the beans swell and turn pale and mellow. Today planters copy that voyage: they let the <b>monsoon winds</b> blow ' +
        'through the beans for three or four months. It is called <b>Monsooned Malabar</b>.',
      view: { bbox: [-15, -38, 85, 56] },
      relief: false,
      clear: true,
      arrows: [
        { from: 'Thalassery', via: [[58, -8], 'Cape of Good Hope', [-20, 2], [-18, 32]], to: 'London', color: 'brown', token: '⛵',
          label: 'months at sea', labelAt: 0.3, duration: 5000 },
      ],
      markers: [
        { at: 'Mangaluru', side: 'above' },
        { at: 'Thalassery', side: 'below', media: 'monsooned-malabar' },
      ],
      media: ['monsooned-malabar'],
      notes:
        'This was before the Suez Canal (1869). Monsooned Malabar has a Geographical Indication, like Darjeeling tea: only ' +
        'coffee monsooned on this coast may use the name.',
    },
    {
      id: 'cup-of-filter-coffee',
      title: 'A cup of filter coffee',
      caption:
        'In South India coffee is made in a two-part steel <b>filter</b>: hot water drips slowly through the ground coffee, ' +
        'often mixed with chicory. The strong coffee is mixed with hot milk and sugar, then poured from a height between a ' +
        '<b>davara</b> and a <b>tumbler</b> to cool it and make it froth.',
      view: { bbox: [74, 8, 81, 15] },
      clear: true,
      markers: [
        { at: 'Bengaluru', side: 'right' },
        { at: 'Chennai', side: 'left' },
        { at: 'Kumbakonam', icon: '☕', label: 'Kumbakonam "degree" coffee', side: 'right' },
      ],
      media: ['filter-coffee'],
      notes:
        'Chicory is a roasted root; it was mixed in to make coffee go further and stronger. Kumbakonam is famous for its ' +
        '"degree coffee", said to be named after the milk tester that checked the milk was pure. A tasting at home: let the ' +
        'kids pour between two cups and see who makes the best froth.',
    },
    {
      id: 'from-indian-hills',
      title: 'From Indian hills to the world',
      caption:
        'India grows about <b>3%</b> of the world\'s coffee and sells most of it abroad. <b>Italy</b> is the biggest buyer, ' +
        'so an espresso in Rome may well hold beans from Karnataka.',
      view: { bbox: [-12, 0, 92, 62] },
      clear: true,
      countries: { Italy: 'gold', Germany: 'gold', Belgium: 'gold', Russia: 'gold', India: 'brown' },
      highlightLabels: false,
      arrows: [
        { from: 'Mangaluru', via: [[62, 14], 'Aden', [33, 30]], to: 'Rome', color: 'brown', label: 'Italy', labelAt: 0.92 },
        { from: 'Kochi', via: [[60, 12], 'Aden', [32, 31], [12, 36.5], [-6, 36], [-10, 44], [-3, 49]], to: 'Hamburg', color: 'brown', delay: 800 },
        { from: 'Kochi', via: [[60, 12], 'Aden', [32, 31], [12, 36.5], [-6, 36], [-10, 44], [-3, 49]], to: 'Antwerp', color: 'brown', delay: 1200 },
        { from: 'Mangaluru', via: [[62, 14], 'Aden', [33, 30], [27, 36], 'Istanbul', [37.8, 44.7]], to: 'Moscow', color: 'brown', delay: 1600 },
      ],
      notes:
        'Ships now go through the Suez Canal. The big buyers change a little from year to year; Italy, Germany, Belgium ' +
        'and Russia are usually near the top (Coffee Board of India). Ask: what does India import from those countries?',
    },
  ],
});
