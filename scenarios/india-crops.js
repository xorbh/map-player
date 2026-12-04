// India's crops: the three seasons and where the main crops grow (NCERT Class 10, "Agriculture").
// Coloured states are the main growers. A darker shade marks the biggest grower, only where
// that is clear year after year; for rice the order changes, so all rice states share one colour.
Atlas.addScenario({
  id: 'india-crops',
  title: 'India: what grows where',
  group: 'Food and farming',
  description: 'Kharif, rabi and zaid, then where rice, wheat, millets, pulses, sugarcane, oilseeds, cotton, jute, tea and spices grow.',
  projection: 'equalEarth',
  center: 80,
  contributor: { name: 'Sam', photo: 'media/coffee/contributor-sam.jpg' },
  view: { countries: 'India', pad: 1.06 },
  // Pictures, used by steps and markers below. Credits and sources: media/crops/CREDITS.md
  media: {
    'crop-calendar': {
      image: 'media/crops/crop-calendar.svg',
      title: 'The farming year',
      caption: 'Each row is one crop season, from sowing to harvest. Kharif grows in the monsoon rains; rabi grows through the winter and is cut in spring; zaid fits into the hot months in between. Which month are we in now?',
      credit: 'Drawn for this map, from NCERT Class 10 Geography',
    },
    'kharif-paddy': {
      image: 'media/crops/kharif-paddy.jpg',
      title: 'Kharif: a paddy field in the monsoon',
      caption: 'Kerala in the rains. Rice is the biggest kharif crop: it is sown when the monsoon comes and cut after it ends.',
      credit: 'Shagil Kannur · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Paddy_field_in_Kerala.jpg',
    },
    'rabi-mustard': {
      image: 'media/crops/rabi-mustard.jpg',
      title: 'Rabi: mustard in winter',
      caption: 'Mustard flowers turn the fields yellow in winter, here in Nadia, West Bengal. The seeds are crushed for mustard oil.',
      credit: 'Abhijit Kar Gupta · CC BY 2.0',
      link: 'https://commons.wikimedia.org/wiki/File:Mustard_field_(31948407540).jpg',
    },
    'zaid-watermelon': {
      image: 'media/crops/zaid-watermelon.jpg',
      title: 'Zaid: watermelons in summer',
      caption: 'Melons grow fast in the hot months between the rabi harvest and the monsoon. Just right for a hot day!',
      credit: 'rajaraman sundaram · CC BY 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Juicy_watermelons_-_panoramio.jpg',
    },
    'rice-transplanting': {
      image: 'media/crops/rice-transplanting.jpg',
      title: 'Planting rice by hand',
      caption: 'In Tamil Nadu, young rice plants from a nursery are pushed one by one into a flooded field. Rice stands in water for much of its life.',
      credit: 'Thamizhpparithi Maari · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:%22Paddy_transplantation_in_Tamil_Nadu%22.jpg',
    },
    'rice-apatani': {
      image: 'media/crops/rice-apatani.jpg',
      title: 'Rice and fish together',
      caption: 'In the Ziro valley of Arunachal Pradesh, the Apatani people raise fish in their flooded rice fields. The fish eat pests and their droppings feed the rice.',
      credit: 'Kuntal Narayan Chaudhuri · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Apatani_Rice_Paddies.jpg',
    },
    'wheat-haryana': {
      image: 'media/crops/wheat-haryana.jpg',
      title: 'A wheat field in Haryana',
      caption: 'Wheat is sown after the monsoon and grows through the cool winter. By March the ears are full of grain.',
      credit: 'Aman Rania · CC0',
      link: 'https://commons.wikimedia.org/wiki/File:Wheat_fields_IN_Haryana.jpg',
    },
    'wheat-harvest': {
      image: 'media/crops/wheat-harvest.jpg',
      title: 'Harvest time',
      caption: 'Cutting wheat by hand in Madhya Pradesh in spring. In Punjab and Haryana, most wheat is now cut by big machines called combine harvesters.',
      credit: 'Yann Forget · CC BY-SA 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Woman_harvesting_wheat,_Raisen_district,_Madhya_Pradesh,_India_ggia_version.jpg',
    },
    'bajra': {
      image: 'media/crops/bajra.jpg',
      title: 'Bajra (pearl millet)',
      caption: 'Tiny grey grains that grow even in the dry Thar. Ground into flour, they make bajra roti.',
      credit: 'Vis M · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Bajra_-_pearl_millet.jpg',
    },
    'jowar': {
      image: 'media/crops/jowar.jpg',
      title: 'Jowar (sorghum)',
      caption: 'A tall plant with a big head of grain, here in Nanded, Maharashtra. Jowar bhakri is an everyday bread there.',
      credit: 'MGB CEE · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:%E0%A4%A6%E0%A4%97%E0%A4%A1%E0%A5%80_%E0%A4%9C%E0%A5%8D%E0%A4%B5%E0%A4%BE%E0%A4%B0%E0%A5%80_Dagadi_Jowar_(Sorghum_bicolor).jpg',
    },
    'ragi-mudde': {
      image: 'media/crops/ragi-mudde.jpg',
      title: 'Ragi mudde',
      caption: 'A ball of finger-millet dough with a dal curry, an everyday meal in southern Karnataka. Ragi is rich in calcium.',
      credit: 'Jagisnowjughead · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Traditional_south_Indian_(South_Karnataka)_specialitate_made_of_red_finger_millet_called_Ragi_mudde_with_pulses_gravy.jpg',
    },
    'pulses-market': {
      image: 'media/crops/pulses-market.jpg',
      title: 'Pulses for sale',
      caption: 'Sacks of dal and beans in a market in Darjeeling. How many can you name?',
      credit: 'Adam Jones · CC BY-SA 2.0',
      link: 'https://commons.wikimedia.org/wiki/File:Pulses_for_Sale_in_Market_-_Darjeeling_-_West_Bengal_-_India_(12431603075).jpg',
    },
    'sugarcane': {
      image: 'media/crops/sugarcane.jpg',
      title: 'Sugarcane',
      caption: 'A field near Srirangapatna, Karnataka, with coconut palms behind. Sugarcane is a giant grass, often taller than a grown-up.',
      credit: 'Timothy A. Gonsalves · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Sugarcane_Field_Srirangapatna_Karnataka_Jul22_R16_06192.jpg',
    },
    'jaggery': {
      image: 'media/crops/jaggery.jpg',
      title: 'Making gur',
      caption: 'Sugarcane juice is boiled in a wide pan until it turns thick and golden, then sets as gur (jaggery). This is in Punjab.',
      credit: 'Amarvirbilkhu · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Making_Jaggery_(Gur)_in_Punjab.jpg',
    },
    'groundnut': {
      image: 'media/crops/groundnut.jpg',
      title: 'Groundnuts',
      caption: 'The nuts grow underground! After the flowers fade, the plant pushes their stalks into the soil, and the pods form there.',
      credit: 'Abhay iari · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Groundnut_Harvest.jpg',
    },
    'coconut': {
      image: 'media/crops/coconut.jpg',
      title: 'Coconut palms in Kerala',
      caption: 'Many say Kerala is named after <i>kera</i>, the coconut palm. It gives oil, food, coir rope and leaves for roofs.',
      credit: 'Athayyil · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Coconut_Tree_in_Kerala.jpg',
    },
    'cotton': {
      image: 'media/crops/cotton.jpg',
      title: 'Cotton bolls',
      caption: 'When the seed pod (the boll) is ripe, it bursts open and the soft cotton comes out. Raichur, Karnataka. It is picked, spun into thread and woven into cloth.',
      credit: 'Nanditha Gogate, WELL Labs · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Mature_cotton_boll_in_Raichur,_Karnataka.jpg',
    },
    'jute': {
      image: 'media/crops/jute.jpg',
      title: 'Getting the jute out',
      caption: 'Jute stems are soaked in water for a few weeks until the fibres come loose, then stripped off by hand. Nadia, West Bengal.',
      credit: 'Susantab · CC BY-SA 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Jute_fibre_extraction.jpg',
    },
    'tea-assam': {
      image: 'media/crops/tea-assam.jpg',
      title: 'Plucking tea in Assam',
      caption: 'Workers pick the top two leaves and a bud from each bush, in Dibrugarh district. The tall trees give the bushes shade.',
      credit: 'Nayan j Nath · CC0',
      link: 'https://commons.wikimedia.org/wiki/File:Tea_workers.jpg',
    },
    'tea-darjeeling': {
      image: 'media/crops/tea-darjeeling.jpg',
      title: 'Darjeeling\'s tea gardens',
      caption: 'Rows of tea bushes on the steep, often cloudy slopes of the Happy Valley estate. The cool hills give Darjeeling tea its taste.',
      credit: 'Debapriya Hore · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Happy_Valley_Tea_Estate,_Darjeeling,_India.jpg',
    },
    'coffee': {
      image: 'media/crops/coffee.jpg',
      title: 'Coffee cherries',
      caption: 'Coffee beans are the seeds inside these red fruits, here near Chikmagalur. They are picked, dried and roasted.',
      credit: 'L. Shyamal · CC BY-SA 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:CoffeaRobustaBerries1.jpg',
    },
    'rubber': {
      image: 'media/crops/rubber.jpg',
      title: 'Tapping rubber',
      caption: 'A thin cut in the bark lets milky latex drip into a coconut-shell cup. The latex becomes rubber for tyres and slippers. Kerala.',
      credit: 'shankar s. · CC BY 2.0',
      link: 'https://commons.wikimedia.org/wiki/File:Rubber_tapping_in_Kerala_(28277995030).jpg',
    },
    'pepper': {
      image: 'media/crops/pepper.jpg',
      title: 'Black pepper',
      caption: 'Pepper is a vine that climbs trees, here a jackfruit tree in Kerala. Its dried berries are peppercorns. Roman ships sailed to Kerala for it.',
      credit: 'Varghese K James · CC BY 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Black_Pepper_on_Jackfruit_Tree_-_Kerala_-_IMG_3623.jpg',
    },
    'gazetteer-1931': {
      image: 'media/crops/gazetteer-1931.jpg',
      title: 'A crop map from 1931',
      caption: 'From the <i>Imperial Gazetteer of India</i>: where rice, barley, wheat and jowar grew, darker where more was grown. It shows British India, which also included today\'s Pakistan, Bangladesh and Myanmar. What has changed?',
      credit: 'Imperial Gazetteer of India, 1931 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Maps_of_agricultural_products_of_India,_specifically_rice,_barley,_wheat,_and_jowar,_published_in_the_%27Imperial_Gazetteer_of_India%27_(Vol._XXVI,_Atlas;_1931_revised_edition;_plate_no._17).jpg',
    },
  },
  steps: [
    {
      id: 'what-grows-where',
      title: 'What grows where?',
      caption:
        'Nearly half of India\'s workers grow food. What a farmer can grow depends on <b>rain</b>, ' +
        '<b>soil</b>, <b>warmth</b> and the <b>season</b>.',
      political: 'states',
      notes:
        'This map was contributed by Sam. ' +
        'Start in the kitchen: bring rice, atta, dal, sugar, oil and tea to the lesson. ' +
        'Ask where each one was grown, then find out as you go through the map.',
    },
    {
      id: 'three-seasons',
      title: 'Three seasons',
      caption:
        'Indian farmers have three crop seasons: <b>kharif</b> in the monsoon, <b>rabi</b> in winter and <b>zaid</b> ' +
        'in the hot months between. Press ↓ for a photo of each.',
      political: false,
      media: ['crop-calendar', 'kharif-paddy', 'rabi-mustard', 'zaid-watermelon'],
      notes:
        'Kharif comes from the Arabic for autumn, rabi from the Arabic for spring: the season of the harvest. ' +
        'Ask: which season are we in now? What would the farmers near us be sowing?',
    },
    {
      id: 'rice',
      title: 'Rice',
      caption:
        'Rice needs heat and a lot of water: over 100 cm of rain, or canals. It grows in the wet east, the ' +
        'river <b>deltas</b> and the coasts, and in Punjab and Haryana thanks to canals and tubewells.',
      states: {
        'West Bengal': 'green', 'Uttar Pradesh': 'green', Punjab: 'green', Haryana: 'green', Telangana: 'green',
        'Andhra Pradesh': 'green', Odisha: 'green', Chhattisgarh: 'green', 'Tamil Nadu': 'green', Bihar: 'green', Assam: 'green',
      },
      rivers: ['Ganga', 'Brahmaputra', 'Mahanadi', 'Godavari', 'Krishna', 'Kaveri'],
      media: ['rice-transplanting', 'rice-apatani'],
      markers: [{ at: [93.83, 27.55], icon: '🐟', label: 'Ziro', side: 'right', media: 'rice-apatani' }],
      notes:
        'A kharif crop. West Bengal, Uttar Pradesh, Punjab and Telangana are usually near the top, but the order ' +
        'changes from year to year. Punjab grows rice with so much groundwater that its water table is falling: ' +
        'a good question for older children.',
    },
    {
      id: 'wheat',
      title: 'Wheat',
      caption:
        'Wheat likes a <b>cool winter</b> and 50–75 cm of rain spread over its growing season. It grows on the ' +
        'plains of the north-west and in the black soil of the Deccan. Darker = grows the most.',
      states: {
        'Uttar Pradesh': '#9a6f00', 'Madhya Pradesh': 'gold', Punjab: 'gold', Haryana: 'gold',
        Rajasthan: 'gold', Bihar: 'gold', Gujarat: 'gold',
      },
      rivers: false,
      clear: true,
      media: ['wheat-haryana', 'wheat-harvest'],
      notes:
        'A rabi crop, so it grows in winter. Uttar Pradesh grows the most wheat. Punjab and Haryana are called ' +
        "India's granary: the Green Revolution of the 1960s began there.",
    },
    {
      id: 'millets',
      title: 'Millets',
      caption:
        'Millets grow where it is too dry or the soil too poor for rice and wheat. They are full of iron and fibre. ' +
        'The world kept <b>2023 as the Year of Millets</b>, on India\'s suggestion.',
      states: { Rajasthan: 'saffron', Maharashtra: 'brown', Karnataka: 'red' },
      highlightLabels: false,
      markers: [
        { at: 'Rajasthan', icon: '🌾', label: 'Bajra (pearl millet)', side: 'below', media: 'bajra' },
        { at: 'Maharashtra', icon: '🌾', label: 'Jowar (sorghum)', side: 'below', media: 'jowar' },
        { at: [76.9, 15.3], icon: '🌾', label: 'Ragi (finger millet)', side: 'right', media: 'ragi-mudde' },
      ],
      media: ['bajra', 'jowar', 'ragi-mudde'],
      notes:
        'The biggest grower of each: Rajasthan for bajra, Maharashtra for jowar, Karnataka for ragi. ' +
        'Ask who has eaten bajra roti, jowar bhakri or ragi mudde.',
    },
    {
      id: 'pulses',
      clear: true,
      title: 'Pulses',
      caption:
        'Dal! India grows and eats more pulses than any other country. Pulses also put <b>nitrogen</b> back into ' +
        'the soil, so farmers grow them in turn with other crops. Darker = grows the most.',
      states: {
        'Madhya Pradesh': '#4b2a7a', Maharashtra: 'purple', Rajasthan: 'purple', 'Uttar Pradesh': 'purple', Karnataka: 'purple',
      },
      highlightLabels: true,
      media: ['pulses-market'],
      notes:
        'Tur (arhar), urad and moong are kharif pulses; gram (chana), masur and peas are rabi pulses. ' +
        'Madhya Pradesh grows the most. Ask which dal they ate this week.',
    },
    {
      id: 'sugarcane',
      title: 'Sugarcane',
      caption:
        'A tall grass that needs heat, lots of water and a whole year to grow. India grows more of it than any ' +
        'country except Brazil. It gives us sugar, <b>gur</b> (jaggery) and khandsari. Darker = grows the most.',
      states: {
        'Uttar Pradesh': '#145a4f', Maharashtra: 'teal', Karnataka: 'teal', 'Tamil Nadu': 'teal', Bihar: 'teal',
      },
      media: ['sugarcane', 'jaggery'],
      notes: 'Uttar Pradesh grows the most sugarcane, then Maharashtra.',
    },
    {
      id: 'oilseeds',
      title: 'Oilseeds',
      caption:
        'Our cooking oil comes from seeds and nuts: <b>groundnut, mustard, soybean, sesame (til)</b>, sunflower and coconut.',
      states: { Gujarat: 'saffron', Rajasthan: 'gold', 'Madhya Pradesh': 'green', Maharashtra: 'green', Kerala: 'brown' },
      highlightLabels: false,
      markers: [
        { at: 'Gujarat', icon: '🥜', label: 'Groundnut', side: 'below', media: 'groundnut' },
        { at: 'Rajasthan', icon: '🌼', label: 'Mustard', side: 'below', media: 'rabi-mustard' },
        { at: 'Madhya Pradesh', icon: '🫘', label: 'Soybean', side: 'below' },
        { at: [76.4, 10.2], icon: '🥥', label: 'Coconut', side: 'right', media: 'coconut' },
      ],
      media: ['groundnut', 'rabi-mustard', 'coconut'],
      notes:
        'Gujarat grows the most groundnut and Rajasthan the most mustard. Madhya Pradesh and Maharashtra grow most of ' +
        'the soybean. Coconut grows all along the southern coasts, in Kerala, Tamil Nadu and Karnataka. ' +
        'Check the oil bottle at home: which seed is it from?',
    },
    {
      id: 'fibres',
      clear: true,
      title: 'Fibres: cotton and jute',
      caption:
        '<b>Cotton</b> loves the black soil of the Deccan, which holds water. <b>Jute</b>, the "golden fibre", ' +
        'grows in the wet, flooded plains of the east and makes sacks, ropes and mats.',
      states: {
        Gujarat: '#1f4f8a', Maharashtra: '#1f4f8a', Telangana: '#7aa5d6', 'Madhya Pradesh': '#7aa5d6',
        Karnataka: '#7aa5d6', Rajasthan: '#7aa5d6', Haryana: '#7aa5d6',
        'West Bengal': '#8a5a2b', Bihar: '#c49a6c', Assam: '#c49a6c', Odisha: '#c49a6c',
      },
      highlightLabels: true,
      markers: [
        { at: [73.9, 20.6], icon: '☁️', label: 'Cotton', side: 'left', media: 'cotton' },
        { at: [88.3, 23.6], icon: '🧵', label: 'Jute', side: 'right', media: 'jute' },
      ],
      media: ['cotton', 'jute'],
      notes:
        'Blue = cotton, brown = jute; darker = grows the most. Gujarat and Maharashtra grow the most cotton; ' +
        'West Bengal grows most of the jute. India may be the first home of cotton cloth: the Harappan cities ' +
        'wove it 4,500 years ago. Jute rots away, so a jute bag can replace a plastic one.',
    },
    {
      id: 'tea',
      clear: true,
      title: 'Tea',
      caption:
        'Tea needs warmth, rain spread through the year, and soil where the water <b>drains away fast</b>: ' +
        'the hill slopes of Darjeeling, or the gently sloping land of the Assam valley. The shading shows the hills.',
      view: { bbox: [84, 21.5, 97.5, 29.5] },
      states: null,
      relief: 'shade',
      rivers: ['Brahmaputra'],
      markers: [
        { at: [94.6, 27.2], icon: '🍵', label: 'Assam tea', side: 'below', media: 'tea-assam' },
        { at: [88.26, 27.04], icon: '🍵', label: 'Darjeeling tea', side: 'left', media: 'tea-darjeeling' },
      ],
      media: ['tea-assam', 'tea-darjeeling'],
      notes:
        'Assam grows about half of India\'s tea. Wild tea grew in Assam, and the Singpho people drank it long before ' +
        'the British set up tea gardens there in the 1830s. Tea is grown on big farms called plantations, where the ' +
        'leaves are picked by hand.',
    },
    {
      id: 'coffee',
      relief: 'shade',
      clear: true,
      title: 'Coffee, rubber and spices',
      caption:
        'The wet hills of the south grow <b>coffee</b>, <b>rubber</b>, tea and the spices that brought traders ' +
        'across the sea: <b>pepper</b> and <b>cardamom</b>.',
      view: { bbox: [72, 7.5, 80.5, 15.5] },
      rivers: false,
      markers: [
        { at: [75.77, 13.32], icon: '☕', label: 'Coffee, Chikmagalur', side: 'right', media: 'coffee' },
        { at: [76.7, 11.4], icon: '🍵', label: 'Nilgiri tea', side: 'right' },
        { at: [76.55, 9.6], icon: '🌳', label: 'Rubber', side: 'left', media: 'rubber' },
        { at: [77.1, 9.85], icon: '🌿', label: 'Cardamom, pepper', side: 'right', media: 'pepper' },
      ],
      media: ['coffee', 'rubber', 'pepper'],
      notes:
        'Karnataka grows most of India\'s coffee: the story goes that Baba Budan brought seven beans from Yemen in the ' +
        '1600s and planted them near Chikmagalur (the coffee map tells the whole story). Kerala grows most of the rubber. Pepper and cardamom from these hills ' +
        'drew Roman, Arab and later European traders to the Malabar coast.',
    },
    {
      id: 'which-crop-would-you-grow',
      clear: true,
      title: 'Which crop would you grow?',
      caption:
        'Point to a good place for <b>rice</b>, <b>wheat</b>, <b>tea</b>, <b>cotton</b> and <b>jute</b>, and say why: ' +
        'rain, soil, warmth or hills?',
      view: { countries: 'India', pad: 1.06 },
      relief: false,
      political: 'states',
      media: ['gazetteer-1931'],
      notes:
        'Quiz step. For a harder version, turn on the monsoon map first and ask how the rain explains the crops. ' +
        'Click a state to show its name.',
    },
  ],
});
