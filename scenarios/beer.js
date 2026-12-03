// Beer: barley and yeast, from Sumer and Egypt to the monks, Pilsen and Pasteur, then India's own rice beers,
// the long voyage of India Pale Ale, the hill-station breweries, barley farms and Bengaluru's brewpubs.
// It is told as a story of grain, science and trade. One card plays a short silent clip:  video  is the clip,
// image  is a still that prints. Credits and sources: media/beer/CREDITS.md
Atlas.addScenario({
  id: 'beer',
  title: 'Beer: grain, yeast and a long voyage',
  group: 'Food and farming',
  description: 'Barley in the Fertile Crescent, straws in Sumer, monks and hops, Pasteur\'s yeast, India\'s rice beers, IPA and the hill breweries.',
  contributor: { name: 'Challa', photo: 'media/beer/contributor-challa.jpg' },
  projection: 'equalEarth',
  center: 50,
  showStates: false,
  media: {
    barley: {
      image: 'media/beer/barley.jpg',
      title: 'Barley',
      caption: 'Each ear holds rows of seeds with long whiskers. Barley was one of the very first crops people grew, and it is still the main grain in beer.',
      credit: 'Photo: Philip Halling · CC BY-SA 2.0',
      link: 'https://commons.wikimedia.org/wiki/File:Barley_ears_-_geograph.org.uk_-_7518422.jpg',
    },
    'sumer-straws': {
      image: 'media/beer/sumer-straws.jpg',
      title: 'Drinking through straws',
      caption: 'A Sumerian seal, about 4,600 years old, rolled out on clay. In the top row two people sit on either side of a big jar and drink from it through long straws.',
      credit: 'Metropolitan Museum of Art · Public domain (CC0)',
      link: 'https://commons.wikimedia.org/wiki/File:Cylinder_seal_and_modern_impression-_banquet_scene_with_seated_figures_drinking_a_liquid_through_straws_MET_ss56_157_1.jpg',
    },
    'beer-receipt': {
      image: 'media/beer/beer-receipt.jpg',
      title: 'A receipt for beer, 2050 BC',
      caption: 'A clay tablet from Ur. A scribe wrote down how much beer a brewer called Alulu delivered, and signed and dated it.',
      credit: 'Scribe Ur-Amma; photo Tom L. Lee · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Alulu_Beer_Receipt.jpg',
    },
    'egypt-brewers': {
      image: 'media/beer/egypt-brewers.jpg',
      title: 'Bakers and brewers',
      caption: 'Wooden model from an Egyptian tomb, about 4,000 years old. The workers grind grain into flour: some of it became bread, and some became beer.',
      credit: 'Tomb of Meketre · Metropolitan Museum of Art · Public domain (CC0)',
      link: 'https://commons.wikimedia.org/wiki/File:Bakers_and_Brewers_from_Meketre%27s_Model_Bakery_and_Brewery_MET_DT234925.jpg',
    },
    hops: {
      image: 'media/beer/hops.jpg',
      title: 'Hops',
      caption: 'Hops are a climbing plant. Brewers use the green, papery cones: they make beer bitter and help it keep fresh for longer.',
      credit: 'Photo: Steffen Bauer (saatpilot.de) · CC BY 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Humulus_lupulus_(hop),_close-up_of_green_cone-like_hop_flowers_among_lobed_leaves_(SaatPilot).jpg',
    },
    weihenstephan: {
      image: 'media/beer/weihenstephan.jpg',
      title: 'Weihenstephan',
      caption: 'Once a monastery on a hill near Munich. Its brewery says it has been brewing since 1040, which would make it the oldest working brewery in the world.',
      credit: 'Photo: Pahu · CC BY-SA 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Brauerei_Weihenstephan.jpg',
    },
    'purity-law': {
      image: 'media/beer/purity-law.jpg',
      title: 'The Bavarian beer law of 1516',
      caption: 'It says beer may be made only from barley, hops and water. There is no yeast in the list: nobody knew yet that it existed.',
      credit: 'Printed 1516 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Reinheitsgebot.jpg',
    },
    pilsen: {
      image: 'media/beer/pilsen.jpg',
      title: 'The brewery gate in Pilsen',
      caption: 'The gate was built for the brewery\'s 50th birthday: you can read 1842 and 1892 on it.',
      credit: 'Photo: David J. Fred · CC BY-SA 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Pilsner-Urquell-Main-Gate.jpg',
    },
    pasteur: {
      image: 'media/beer/pasteur.jpg',
      title: 'Louis Pasteur in his laboratory',
      caption: 'Pasteur studied wine, beer, milk and diseases. He showed that tiny living things cause fermentation, and also cause many illnesses.',
      credit: 'Painting: Albert Edelfelt, 1885 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Albert_Edelfelt_-_Louis_Pasteur_-_1885.jpg',
    },
    yeast: {
      image: 'media/beer/yeast.jpg',
      title: 'Yeast under a microscope',
      caption: 'Each little dot is one living yeast cell. A spoonful of yeast holds billions of them.',
      credit: 'Photo: Ajay Kumar Chaurasiya · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Yeast_cells_in_wet_mount_of_culture.jpg',
    },
    apong: {
      image: 'media/beer/apong-making.jpg',
      title: 'Making apong',
      caption: 'A Mising woman in Assam prepares rice for apong, the rice beer made for festivals and for welcoming guests.',
      credit: 'Photo: Mg. Hemchandra Mili · Public domain (CC0)',
      link: 'https://commons.wikimedia.org/wiki/File:A_Mising_woman_preparing_traditional_rice_beer_%27Nogin_apong%27_in_Charoh_Mising_village,_Assam,_India.jpg',
    },
    'apong-bowls': {
      image: 'media/beer/apong.jpg',
      title: 'Apong, ready to serve',
      caption: 'Rice beer is milky white, because it still holds fine bits of rice.',
      credit: 'Photo: Mg. Hemchandra Mili · Public domain (CC0)',
      link: 'https://commons.wikimedia.org/wiki/File:Nogin_apong_(a_traditional_rice_beer_of_the_Mising_tribe_of_Assam,_India).jpg',
    },
    tongba: {
      image: 'media/beer/tongba.jpg',
      title: 'Tongba',
      caption: 'Fermented millet in a wooden or bamboo pot. Hot water is poured over it and sipped through a bamboo straw, just as the Sumerians drank 4,000 years earlier.',
      credit: 'Photo: Bhattaraibinod3 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Nepali_Tongba_-_Nepalese_fermented_millet_beer.JPG',
    },
    'east-indiaman': {
      image: 'media/beer/east-indiaman.jpg',
      title: 'An East Indiaman',
      caption: 'Big sailing ships like this one carried soldiers, tea, cloth and beer between Britain and India. One trip took about five months.',
      credit: 'Painting: Robert Salmon, 1804 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:East_Indiaman_Warley_(adjusted).jpg',
    },
    kasauli: {
      image: 'media/beer/kasauli.jpg',
      title: 'The old brewery at Kasauli',
      caption: 'Brewing began here in the hills in the late 1820s. Today the old buildings make other drinks; the sign says 1855, the year the company was registered.',
      credit: 'Photo: Harvinder Chandigarh · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Kasauli_Brewery_01.jpg',
    },
    'barley-spiti': {
      image: 'media/beer/barley-spiti.jpg',
      title: 'Barley in Spiti',
      caption: 'High in the Himalaya, at about 4,000 m, farmers hoe barley between stone walls. Up here it is sown in spring and cut before winter.',
      credit: 'Photo: Timothy A. Gonsalves · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Women_Hoeing_Barley_Chicham_Spiti_Jun18_D72_7456.jpg',
    },
    malting: {
      image: 'media/beer/malting.jpg',
      title: 'Malting: letting the barley sprout',
      caption: 'Wet barley is spread on a big floor for a few days and starts to sprout. Then it is dried in a hot kiln. Now it is called malt.',
      credit: 'Photo: David Hawgood · CC BY-SA 2.0',
      link: 'https://commons.wikimedia.org/wiki/File:Barley_germination_floor,_Tuckers_Maltings_-_geograph.org.uk_-_2135544.jpg',
    },
    brewhouse: {
      image: 'media/beer/brewhouse.jpg',
      title: 'The brew kettle',
      caption: 'A brewer stirs hops into the sweet liquid as it boils in a big copper kettle.',
      credit: 'Photo: WolfmanSF · CC BY-SA 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Anchor_Brewing_Company_brewhouse.jpg',
    },
    fermenting: {
      video: 'media/beer/fermenting.mp4',
      image: 'media/beer/fermenting.jpg',
      title: 'Yeast at work',
      caption: 'A tank of fermenting grain. All those bubbles are gas made by the yeast as it eats the sugar.',
      credit: 'Video: BobbyBoxhair · CC BY 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Thirty_Seconds_of_Fermentation.webm',
    },
  },
  steps: [
    {
      id: 'where-barley-began',
      year: 'c. 8000 BC',
      title: 'Where barley began',
      caption:
        'Beer is made from <b>grain</b>, <b>water</b> and a tiny living thing called <b>yeast</b>. One of the first grains ' +
        'people ever farmed was <b>barley</b>, about 10,000 years ago, in the <b>Fertile Crescent</b>: the curve of good land ' +
        'from the Mediterranean round to the rivers of Iraq.',
      view: { bbox: [27, 24, 57, 41] },
      labels: [{ at: [40.5, 37.6], text: 'Fertile Crescent', style: 'region' }],
      arrows: [{ from: [35.2, 31.0], via: [[36.6, 35.5], [40, 36.8], [44, 35.3]], to: [47.5, 30.8], color: 'green',
        width: 9, head: false, dash: true }],
      media: ['barley'],
      notes:
        'This map was suggested and contributed by Challa, a brewer. Beer is a drink for grown-ups: the map is about grain, ' +
        'science and trade. Nobody knows who made the first beer. It may have started when wet grain or bread was left out ' +
        'and wild yeast from the air began to ferment it. Wheat, lentils and peas were tamed in the same region.',
    },
    {
      id: 'sumer',
      year: 'c. 3000–1800 BC',
      title: 'Sumer: beer through a straw',
      caption:
        'In <b>Sumer</b>, in today\'s Iraq, people brewed beer from barley and bread. It was thick, with husks floating in it, ' +
        'so friends drank from one big jar through <b>long straws</b>. Workers were paid in barley, bread and beer, and a ' +
        'song to <b>Ninkasi</b>, goddess of beer, tells how to brew it: one of the oldest recipes we have.',
      view: { bbox: [38, 27, 52, 37] },
      clear: true,
      countries: { Iraq: 'gold' },
      markers: [
        { at: 'Uruk', side: 'left' },
        { at: 'Ur', side: 'right', media: 'beer-receipt' },
      ],
      rivers: ['Tigris', 'Euphrates'],
      media: ['sumer-straws', 'beer-receipt'],
      notes:
        'The Hymn to Ninkasi was written down about 1800 BC. Sumerian beer was weak and filling, more like a thin porridge ' +
        'than today\'s beer. Queen Puabi of Ur was buried with a drinking straw of gold and lapis lazuli. Ask: why would ' +
        'people write a recipe as a song?',
    },
    {
      id: 'egypt',
      year: 'c. 2500 BC',
      title: 'Egypt: bread and beer',
      caption:
        'The workers who built the <b>pyramids of Giza</b> were given bread and beer every day. Bakeries and breweries stood ' +
        'side by side, because both start with ground grain and both need yeast.',
      view: { bbox: [24, 22, 52, 37] },
      countries: { Egypt: 'gold', Iraq: 'gold' },
      markers: [{ at: 'Giza', icon: '🔺', label: 'Giza', side: 'left', media: 'egypt-brewers' }],
      rivers: ['Nile', 'Tigris', 'Euphrates'],
      media: ['egypt-brewers'],
      notes:
        'The model comes from the tomb of an official called Meketre, about 1981 BC. Models of bakeries and breweries were put ' +
        'in tombs so that the dead would have food and drink in the next life. Ask: what else do we make with yeast?',
    },
    {
      id: 'monks-and-hops',
      year: '800s–1100s',
      title: 'Monks and hops',
      caption:
        'In Europe, many <b>monasteries</b> brewed beer for the monks, for travellers and for the poor. Some monks began ' +
        'adding <b>hops</b>, the flowers of a climbing plant. Hops make beer bitter, and they help it stay fresh for longer.',
      view: { bbox: [-6, 42, 22, 56] },
      clear: true,
      countries: { Germany: 'green' },
      rivers: false,
      markers: [{ at: 'Freising', label: 'Weihenstephan, 1040', side: 'right', media: 'weihenstephan' }],
      media: ['hops', 'weihenstephan'],
      notes:
        'Abbess Hildegard of Bingen wrote in the 1150s that hops keep drinks from going bad. Weihenstephan\'s claim to 1040 ' +
        'comes from old records of the abbey; today the brewery belongs to the state of Bavaria and sits next to a university ' +
        'where people study brewing.',
    },
    {
      id: 'cold-cellars-and-a-beer',
      year: 1516,
      title: 'Cold cellars and a beer law',
      caption:
        'In 1516 the dukes of <b>Bavaria</b> made a law: beer may be made only from <b>barley, hops and water</b>. Yeast is not ' +
        'on the list, because nobody knew it existed. Bavarian brewers brewed in the cold months and kept the beer in cool ' +
        'cellars all summer. The German word for keeping is <i>lagern</i>, so this beer is called <b>lager</b>.',
      view: { bbox: [5, 45.5, 17, 52] },
      clear: true,
      countries: null,
      labels: [{ at: [12.3, 49.3], text: 'Bavaria', style: 'region' }],
      markers: [
        { at: 'Ingolstadt', label: 'Ingolstadt, 1516', side: 'right', media: 'purity-law' },
        { at: 'Munich', side: 'left' },
      ],
      media: ['purity-law'],
      notes:
        'Brewers saved foam or sediment from one batch to start the next, without knowing it held yeast. A later Bavarian ' +
        'rule (1553) stopped brewing in summer. Brewers planted chestnut trees over their cellars for shade, put tables ' +
        'under them, and that is how beer gardens began.',
    },
    {
      id: 'golden-beer-from-pilsen',
      year: 1842,
      title: 'Golden beer from Pilsen',
      caption:
        'In the town of <b>Plzeň</b> (Pilsen), in today\'s Czechia, a brewer called Josef Groll made a new lager: clear and ' +
        '<b>golden</b>, thanks to pale malt and the town\'s very soft water. Glass mugs had just become cheap, so people could ' +
        'see its colour, and the new <b>railways</b> carried it across Europe.',
      view: { bbox: [-4, 42, 24, 56] },
      clear: true,
      countries: { Czechia: 'gold' },
      markers: [{ at: 'Plzeň', icon: '🍺', label: 'Plzeň', side: 'below', media: 'pilsen' }],
      arrows: [
        { from: 'Plzeň', to: 'Prague', color: 'gold', curve: -0.3 },
        { from: 'Plzeň', to: 'Vienna', color: 'gold', delay: 500 },
        { from: 'Plzeň', to: 'Berlin', color: 'gold', curve: -0.2, delay: 1000 },
        { from: 'Plzeň', to: 'Hamburg', color: 'gold', delay: 1500 },
        { from: 'Plzeň', to: 'Paris', color: 'gold', curve: 0.15, delay: 2000 },
      ],
      media: ['pilsen'],
      notes:
        'Groll was a Bavarian brought in by the town\'s brewers; the first batch was brewed in October 1842. Before this, ' +
        'most beer was dark and cloudy, and people drank it from clay or metal mugs. Most beer brewed in the world today ' +
        'is a pale lager descended from this one, which is why so many are called "pils" or "pilsner".',
    },
    {
      id: 'yeast-is-alive',
      year: '1876–1883',
      title: 'Yeast is alive!',
      caption:
        'The French scientist <b>Louis Pasteur</b> showed that yeast is made of tiny <b>living cells</b>. They eat sugar and ' +
        'give off alcohol and bubbles of gas: this is called <b>fermentation</b>. In <b>Copenhagen</b>, Emil Christian Hansen ' +
        'grew yeast from a single cell, so brewers could use pure, clean yeast and their beer stopped going bad.',
      view: { bbox: [-6, 41, 24, 60] },
      clear: true,
      countries: { France: 'blue', Denmark: 'blue' },
      markers: [
        { at: 'Paris', label: 'Pasteur, Paris', side: 'left', media: 'pasteur' },
        { at: 'Copenhagen', label: 'Hansen, Copenhagen', side: 'right' },
      ],
      media: ['pasteur', 'yeast'],
      notes:
        'Pasteur\'s book "Studies on beer" came out in 1876. Hansen worked at the Carlsberg brewery\'s laboratory (1883), and ' +
        'Carlsberg gave its pure yeast to other brewers for free. A kitchen experiment: put a spoon of yeast, a spoon of ' +
        'sugar and warm water in a bottle, stretch a balloon over the top, and watch the yeast blow it up. The same thing ' +
        'makes bread rise and idli batter puff up.',
    },
    {
      id: 'indias-own-brews',
      title: 'India\'s own brews',
      caption:
        'Long before any ships brought beer, people in India\'s hills and forests made their own from <b>rice</b> and ' +
        '<b>millet</b>, for festivals and for guests: <b>apong</b> in Assam, <b>zutho</b> in Nagaland, <b>handia</b> in ' +
        'Jharkhand and Odisha, <b>chhang</b> in Ladakh, and <b>tongba</b> in Sikkim, sipped through a bamboo straw.',
      year: null,
      view: { bbox: [72, 19, 98, 37] },
      clear: true,
      countries: null,
      showStates: true,
      highlightLabels: false,
      states: { Assam: '#e9c46a', Nagaland: '#e9c46a', Jharkhand: '#e9c46a', Odisha: '#e9c46a', Ladakh: '#e9c46a', Sikkim: '#e9c46a' },
      markers: [
        { at: 'Majuli', label: 'apong', side: 'above', media: 'apong' },
        { at: 'Kohima', label: 'zutho', side: 'right' },
        { at: 'Ranchi', label: 'handia', side: 'right' },
        { at: 'Leh', label: 'chhang', side: 'right' },
        { at: 'Gangtok', label: 'tongba', side: 'above', media: 'tongba' },
      ],
      media: ['apong', 'apong-bowls', 'tongba'],
      notes:
        'Instead of a packet of yeast, these brews start with a dried "starter cake" of rice flour and herbs that carries ' +
        'wild yeast and moulds (called marcha in Sikkim and ranu in Jharkhand). The recipes are handed down, often from ' +
        'mother to daughter. They are part of prayers, weddings and harvest festivals. Tongba is also drunk in Darjeeling ' +
        'and eastern Nepal.',
    },
    {
      id: 'beer-by-sail',
      year: '1780s–1830s',
      title: 'Beer by sail: India Pale Ale',
      caption:
        'British soldiers and officers in India wanted beer, but it was too hot to brew in the plains. Ships from London took ' +
        'about <b>five months</b> to sail round Africa, through the tropics, and most beer went sour on the way. Brewers sent ' +
        'a strong, pale beer with lots of hops, which kept well. It became famous as <b>India Pale Ale</b>.',
      view: { bbox: [-22, -38, 96, 58] },
      clear: true,
      states: null,
      showStates: false,
      markers: [
        { at: 'London', side: 'left' },
        { at: 'Kolkata', label: 'Calcutta', side: 'right' },
        { at: 'Mumbai', label: 'Bombay', side: 'left' },
      ],
      arrows: [
        { from: 'London', via: [[-12, 46], [-20, 20], [-8, -5], [8, -30], 'Cape of Good Hope', [45, -32], [62, -8], [84, 5], [89, 18]],
          to: 'Kolkata', color: 'brown', token: '⛵', label: 'about 5 months', labelAt: 0.35, duration: 6000 },
        { from: [62, -8], via: [[66, 8]], to: 'Mumbai', color: 'brown', curve: 0.1, delay: 4200 },
      ],
      media: ['east-indiaman'],
      notes:
        'George Hodgson\'s brewery at Bow, near the East India Company\'s docks in London, sent pale ale from the 1780s; ' +
        'later the brewers of Burton took over. The story that IPA was invented for India is too simple: strong, hoppy ' +
        'beers already existed, but the India trade made them famous, and the name "India Pale Ale" came in the 1830s. ' +
        'This was before the Suez Canal (1869).',
    },
    {
      id: 'breweries-in-the-hills',
      year: '1820s–1860s',
      title: 'Breweries in the hills',
      caption:
        'It was cheaper to brew in India than to ship beer from Britain. In the late 1820s Edward Dyer set up a brewery at ' +
        '<b>Kasauli</b> in the hills: often called India\'s first. Others followed at <b>Mussoorie</b>, <b>Murree</b> and ' +
        '<b>Solan</b>. Up there it was <b>cool</b>, there was clean <b>spring water</b>, and army camps nearby were thirsty.',
      view: { bbox: [72, 28.6, 80.6, 35] },
      relief: true,
      clear: true,
      markers: [
        { at: 'Kasauli', icon: '🍺', side: 'left', media: 'kasauli' },
        { at: 'Solan', side: 'below' },
        { at: 'Shimla', side: 'right' },
        { at: 'Mussoorie', side: 'right' },
        { at: 'Murree', side: 'right' },
      ],
      media: ['kasauli'],
      notes:
        'Murree is now in Pakistan; its brewery was founded in 1860. Dyer\'s company later became Mohan Meakin, which still ' +
        'brews at Solan. Ask: why would a brewer before fridges want to be in the hills? (Yeast for lager works best when ' +
        'it is cool, and hot beer spoils quickly.) Compare with the relief map.',
    },
    {
      id: 'barley-in-india-today',
      title: 'Barley in India today',
      caption:
        'Barley is a <b>rabi</b> crop: sown in winter and cut in spring. It needs less water than wheat and puts up with poor, ' +
        'salty soil, so it suits <b>Rajasthan</b>, which grows the most. It also grows high in the Himalaya, in Ladakh and ' +
        'Spiti. Most of India\'s barley feeds people and animals; some is turned into <b>malt</b> for beer.',
      year: null,
      view: { bbox: [67, 20, 90, 37] },
      relief: false,
      clear: true,
      showStates: true,
      highlightLabels: false,
      states: {
        Rajasthan: '#8a6a1f', 'Uttar Pradesh': '#c9a54a', 'Madhya Pradesh': '#e3cd8b', Haryana: '#e3cd8b', Punjab: '#e3cd8b',
        Ladakh: '#efe2b8', 'Himachal Pradesh': '#efe2b8',
      },
      labels: [
        { at: [73.6, 26.4], text: 'Rajasthan: over 40%', color: '#4a3708' },
        { at: [80.8, 27.0], text: 'Uttar Pradesh', color: '#4a3708', size: 'small' },
      ],
      markers: [{ at: 'Kaza', label: 'Spiti', side: 'right', media: 'barley-spiti' }],
      media: ['barley-spiti', 'barley'],
      notes:
        'Share from Ministry of Agriculture figures, rounded; it changes from year to year. Hops hardly grow in India and ' +
        'are mostly brought in from abroad; Lahaul in Himachal tried growing them. In Ladakh and Spiti roasted barley ' +
        'flour (tsampa) is an everyday food. Link to the crops map: which other crops are rabi?',
    },
    {
      id: 'how-beer-is-made',
      title: 'How beer is made',
      caption:
        '<b>Malt:</b> barley is wetted, let sprout, then dried. <b>Mash:</b> the crushed malt soaks in hot water and its ' +
        'starch turns into sugar. <b>Boil:</b> the sweet liquid boils with hops. <b>Ferment:</b> once it cools, yeast eats ' +
        'the sugar for a week or two. <b>Bengaluru</b> has more brewpubs, which brew beer right where it is served, than ' +
        'any other city in India.',
      view: { bbox: [73.5, 10.5, 80.5, 15.5] },
      clear: true,
      states: null,
      highlightLabels: false,
      markers: [{ at: 'Bengaluru', icon: '🍺', label: 'Bengaluru', side: 'right', media: 'fermenting' }],
      media: ['malting', 'brewhouse', 'fermenting'],
      notes:
        'Ask Challa to talk the kids through a brew day. Sprouting wakes up enzymes in the grain that later turn starch into ' +
        'sugar during the mash; the sweet liquid is called wort. Bengaluru\'s first brewpubs opened around 2011, and the ' +
        'city now has dozens. Press ↓ to move through malt, boil and ferment (a short clip).',
    },
    {
      id: 'beer-around-the-world',
      title: 'Beer around the world',
      caption:
        'Today beer is brewed almost everywhere. <b>China</b> brews the most, then the <b>United States</b>, <b>Brazil</b>, ' +
        '<b>Mexico</b> and <b>Germany</b>. Nearly all of it is golden lager: a great-great-grandchild of the beer from Pilsen.',
      view: 'world',
      clear: true,
      showStates: false,
      highlightLabels: true,
      countries: { China: '#8a6a1f', 'United States': '#b08a2e', Brazil: '#c9a54a', Mexico: '#c9a54a', Germany: '#d4b45c' },
      notes:
        'Order from the Barth-Haas Group\'s yearly beer reports (about 2023); the countries near the top swap places ' +
        'from year to year, and Russia is close behind. India brews far less. Ask: which of these grow their own barley?',
    },
  ],
});
