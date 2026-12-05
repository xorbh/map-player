// Rocks and gems of India: the three kinds of rock and the rock cycle, then India's rocks from the
// oldest to the youngest (cratons, banded iron, gold veins, the Aravallis and Vindhyas, diamond pipes,
// Gondwana coal, Jaisalmer's sea, dinosaur nests, the Deccan lava and its geodes, Lonar, laterite)
// and the gems squeezed out of the Himalayan crash. Each treasure is told through how its rock formed.
// Craton and basin names are labels at rough positions: the map has no outlines for them.
Atlas.addPlaces({
  'Lalbagh Rock': [77.585, 12.948], // Peninsular Gneiss, Bengaluru: a National Geological Monument
  'Hampi': [76.46, 15.335], // boulders of the Closepet Granite
  'Mahabaleshwar': [73.66, 17.92], // the Deccan lava pile in the Western Ghats (same as india-journey-north)
  'Jodhpur': [73.02, 26.24], // Mehrangarh fort stands on rhyolite
  'Badami': [75.68, 15.92], // cave temples cut into red sandstone
  'Ellora': [75.18, 20.03], // the Kailasa temple, carved down into the basalt
  'Kota': [75.83, 25.18], // Kota stone, a limestone for floors
  'Silathoranam': [79.35, 13.69], // a natural arch of quartzite at Tirumala
  'Bhimbetka': [77.61, 22.94], // sandstone rock shelters with paintings
  'Bhedaghat': [79.80, 23.13], // the Marble Rocks gorge of the Narmada, near Jabalpur
  'Kangra slate quarries': [76.32, 32.22], // Khanyara, near Dharamshala
  'Konark': [86.09, 19.89], // the Sun Temple, built of khondalite
  'Rajmahal Hills': [87.75, 24.95], // the Rajmahal Traps: lava older than the Deccan's
  'Barren Island': [93.86, 12.28], // Andaman Sea: India's only active volcano
  'Champua': [85.67, 22.07], // Singhbhum craton, Odisha: some of India's oldest rocks
  'Jhamarkotra': [73.87, 24.47], // stromatolite park near Udaipur
  'Kudremukh': [75.27, 13.13],
  'Sandur': [76.55, 15.08], // iron ore hills near Hampi
  'Bailadila': [81.21, 18.70],
  'Noamundi': [85.47, 22.15],
  'Kolar Gold Fields': [78.27, 12.95],
  'Hutti': [76.66, 16.20],
  'Makrana': [74.72, 27.04],
  'Guru Shikhar': [72.78, 24.65], // highest point of the Aravallis, Mount Abu
  'Chunar': [82.88, 25.13], // sandstone of Ashoka's pillars
  'Jharia': [86.41, 23.75],
  'Raniganj': [87.13, 23.62],
  'Talcher': [85.23, 20.95],
  'Singareni': [80.62, 17.55], // Kothagudem, Telangana
  'Majhgawan': [80.04, 24.69], // the diamond pipe near Panna
  'Wajrakarur': [77.38, 15.02],
  'Kollur mine': [80.05, 16.72], // approximate: the old diamond diggings on the Krishna
  'Akal Fossil Park': [70.80, 26.82],
  'Raiyoli': [73.37, 22.93], // near Balasinor: dinosaur eggs
  'Jabalpur': [79.93, 23.18], // (same as railways)
  'Gilbert Hill': [72.84, 19.12], // Andheri, Mumbai: basalt columns
  'Wagholi': [74.00, 18.58], // zeolite quarries near Pune
  'Ratanpur agate mines': [73.27, 21.73], // approximate: Rajpipla hills
  'Khambhat': [72.62, 22.31],
  'Lonar': [76.51, 19.98],
  'Angadipuram': [76.20, 10.98], // laterite named here, 1807
  'Panchpatmali': [82.93, 18.83], // bauxite, Koraput
  'Padar': [76.45, 33.42], // Kishtwar: the Kashmir sapphire mine at Sumjam
  'Ratnapura': [80.40, 6.68],
  'Mogok': [96.50, 22.92],
});

Atlas.addScenario({
  id: 'rocks-and-gems',
  title: 'Rocks and gems of India',
  group: 'Earth and climate',
  color: 'purple',
  contributor: { name: 'Guttu', photo: 'media/rocks-and-gems/contributor-guttu.jpg' },
  cover: 'media/private/rocks-and-gems-cover.jpg',
  description: 'Fire, water and squeezed rocks; India\'s oldest ground, iron, gold, coal, diamonds, the Deccan lava, Lonar crater and the gems of the Himalayan crash.',
  projection: 'equalEarth',
  center: 80,
  showStates: false,
  // Pictures, used by steps and markers below. Credits and sources: media/rocks-and-gems/CREDITS.md
  // The Taj Mahal, the stone chariot, the Lauriya pillar, Glossopteris, the Deccan Traps and the Himalaya are shared with other maps.
  media: {
    'hampi': {
      image: 'media/rocks-and-gems/hampi.jpg',
      title: "Granite boulders at Hampi",
      caption: "Granite cooled slowly, deep underground. Over millions of years the rock above it wore away, and rain and heat cracked the granite into these huge <b>boulders</b>.",
      credit: "Photo: Vyacheslav Argenberg, 2011 · CC BY 4.0",
      link: "https://commons.wikimedia.org/wiki/File:Hampi,_India,_Rocky_landscape_of_Hampi,_Granite_rocks_of_Matanga_Hill.jpg",
    },
    'rock-cycle': {
      image: 'media/rocks-and-gems/rock-cycle.png',
      title: "The rock cycle",
      caption: "Follow the arrows: <b>igneous</b> (fire) rock is worn into sediment, pressed into <b>sedimentary</b> (water) rock, squeezed into <b>metamorphic</b> rock, and melted into <b>magma</b>, which cools into fire rock again.",
      credit: "Diagram: Carie Frantz · CC BY-SA 4.0",
      link: "https://commons.wikimedia.org/wiki/File:Rock_Cycle_with_labels.svg",
    },
    'ganga-delta': {
      image: 'media/rocks-and-gems/ganga-delta.jpg',
      title: "Mud on its way to the sea",
      caption: "The Ganga and Brahmaputra from space. The brown clouds in the <b>Bay of Bengal</b> are mud the rivers carry down from the Himalaya, the snowy line at the top.",
      credit: "Satellite image: Jacques Descloitres, MODIS Land Team, NASA, 2000 · Public domain",
      link: "https://commons.wikimedia.org/wiki/File:Ganges_satelliet.jpg",
    },
    'barren-island': {
      image: 'media/rocks-and-gems/barren-island.jpg',
      title: "Barren Island from space",
      caption: "India's only active volcano, in the Andaman Sea, in February 2019. Find the dark <b>crater</b> and the white puff of steam and ash.",
      credit: "Satellite image: SentinelHub, Copernicus Sentinel data, 2019 (cropped) · CC BY 2.0",
      link: "https://commons.wikimedia.org/wiki/File:Barren_Volcano,_Barren_Island,_Andaman_and_Nicobar_Islands,_India%E2%80%94Cropped.png",
    },
    'lalbagh-rock': {
      image: 'media/rocks-and-gems/lalbagh-rock.jpg',
      title: "The Lalbagh rock, Bengaluru",
      caption: "This rock is <b>gneiss</b>, about <b>3,000 million years</b> old. The little tower on top is about 450 years old.",
      credit: "Photo: Yercaud-elango · CC BY 4.0",
      link: "https://commons.wikimedia.org/wiki/File:Gneiss_Hillock-1-botanical_garden-lalbagh-bengaluru-India.jpg",
    },
    'stromatolites': {
      image: 'media/rocks-and-gems/stromatolites.jpg',
      title: "Stromatolites at Jhamarkotra",
      caption: "Wavy stone near Udaipur, built layer by layer by mats of tiny living things about <b>2,000 million years</b> ago.",
      credit: "Photo: Shyamal L., 2023 · CC BY 4.0",
      link: "https://commons.wikimedia.org/wiki/File:Stromatolite_Jhamarkotra_16.jpg",
    },
    'banded-iron': {
      image: 'media/rocks-and-gems/banded-iron.jpg',
      title: "Banded iron",
      caption: "Red, black and gold stripes laid down on an old sea floor more than 2,000 million years ago. This polished piece is from Australia; India's iron-ore hills are the same kind of rock.",
      credit: "Photo: Bramfab, 2023 · CC0",
      link: "https://commons.wikimedia.org/wiki/File:BIF_Banded_Iron_Formation.jpg",
    },
    'gold-quartz': {
      image: 'media/rocks-and-gems/gold-quartz.jpg',
      title: "Gold in quartz",
      caption: "Gold left behind in a white <b>quartz</b> vein by very hot water. This piece is from California; Kolar's gold sat in quartz veins like this.",
      credit: "Photo: James St. John, 2009 · CC BY 2.0",
      link: "https://commons.wikimedia.org/wiki/File:Gold-quartz_hydrothermal_vein_(Eagles_Nest_Mine,_Placer_County,_California,_USA)_(17035851812).jpg",
    },
    'kolar-headframe': {
      image: 'media/rocks-and-gems/kolar-headframe.jpg',
      title: "A Kolar mine shaft",
      caption: "The tower over the Champion Reef shaft at the Kolar Gold Fields. Lifts ran from here more than <b>3 km</b> down.",
      credit: "Photo: Adu65, 2007 · Public domain",
      link: "https://commons.wikimedia.org/wiki/File:Champion_Reef_Mine_shaft.jpg",
    },
    'jharia': {
      image: 'media/rocks-and-gems/jharia.jpg',
      title: "Coal at Jharia",
      caption: "An open coal mine at Jharia, Jharkhand. Some of the coal here has been burning underground for more than a hundred years.",
      credit: "Photo: International Accountability Project, 2013 · CC BY 2.0",
      link: "https://commons.wikimedia.org/wiki/File:Open_pit_mine_in_Jharia.jpg",
    },
    'diamond-kimberlite': {
      image: 'media/rocks-and-gems/diamond-kimberlite.jpg',
      title: "A diamond in its rock",
      caption: "Find the small shiny crystal: a <b>diamond</b> still stuck in <b>kimberlite</b>, the rock of the volcanic pipes. This one is from South Africa.",
      credit: "Photo: James St. John, 2019 · CC BY 2.0",
      link: "https://commons.wikimedia.org/wiki/File:Diamond_in_kimberlite_(Cretaceous%3B_Kimberley,_South_Africa)_1_(32832594347).jpg",
    },
    'majhgawan': {
      image: 'media/rocks-and-gems/majhgawan.jpg',
      title: "The Panna diamond mine",
      caption: "The mine at <b>Majhgawan</b> near Panna is a huge pit dug into the top of an old volcanic pipe.",
      credit: "Photo: Ajay Sud, 2019 · CC BY-SA 4.0",
      link: "https://commons.wikimedia.org/wiki/File:Majhgawan_Diamond_Mines_in_Panna,_MP,_India,_Asia%E2%80%99s_only_Diamond_mine._Is_is_a_centre_of_a_Volcano_that_erupted_millions_of_years_ago.jpg",
    },
    'koh-i-noor': {
      image: 'media/rocks-and-gems/koh-i-noor-crown.jpg',
      title: "The Koh-i-Noor today (a copy)",
      caption: "The <b>Koh-i-Noor</b>, probably dug from the Krishna gravels, now sits in the front cross of a British crown made in 1937. This is an exact copy; the real crown is in London.",
      credit: "Photo: AlinavdMeulen, 2013 · CC BY-SA 4.0",
      link: "https://commons.wikimedia.org/wiki/File:Crown_of_the_Queen_Mother_replica_at_Royal_Coster_Diamonds_exhibition.jpg",
    },
    'jewel-house': {
      image: 'media/rocks-and-gems/jewel-house.jpg',
      title: "The Jewel House, Tower of London",
      caption: "The real crown with the <b>Koh-i-Noor</b> is kept in a vault in this building at the Tower of London. Visitors may look but not take photos.",
      credit: "Photo: Oleg Yunakov, 2026 · CC BY-SA 4.0",
      link: "https://commons.wikimedia.org/wiki/File:Waterloo_Block_main_entrance_facade_at_the_Tower_of_London.jpg",
    },
    'jaisalmer-fort': {
      image: 'media/rocks-and-gems/jaisalmer-fort.jpg',
      title: "Jaisalmer Fort",
      caption: "The fort is built of yellow <b>limestone</b> that was once the floor of a shallow sea, full of shells.",
      credit: "Photo: Sreesarkar, 2017 · CC BY-SA 4.0",
      link: "https://commons.wikimedia.org/wiki/File:The_Golden_hue_of_Jaisalmer_Fort.jpg",
    },
    'dinosaur-eggs': {
      image: 'media/rocks-and-gems/dinosaur-eggs.jpg',
      title: "Dinosaur eggs from Raiyoli",
      caption: "Each round lump was a dinosaur egg, laid about <b>67 million years</b> ago. They are kept at the fossil park near Balasinor.",
      credit: "Photo: Harshit khunt18, 2021 · CC BY-SA 4.0",
      link: "https://commons.wikimedia.org/wiki/File:Dinosaur's_Egg_fossil_01.jpg",
    },
    'rajasaurus': {
      image: 'media/rocks-and-gems/rajasaurus.jpg',
      title: "Rajasaurus",
      caption: "How <b>Rajasaurus</b> may have looked: a meat-eater about 9 m long, from the rocks of Gujarat and the Narmada valley.",
      credit: "Drawing: Paleocolour, 2017 · CC BY-SA 3.0",
      link: "https://commons.wikimedia.org/wiki/File:Rajasaurus_restoration.jpg",
    },
    'gilbert-hill': {
      image: 'media/rocks-and-gems/gilbert-hill.jpg',
      title: "Gilbert Hill, Mumbai",
      caption: "About 60 m of black <b>basalt</b> columns, right in the middle of Andheri. The lava cracked into columns as it cooled.",
      credit: "Photo: Madhav Pai, 2008 · CC BY 2.0",
      link: "https://commons.wikimedia.org/wiki/File:Gilbert_Hill,_Andheri.jpg",
    },
    'amethyst-pune': {
      image: 'media/rocks-and-gems/amethyst-pune.jpg',
      title: "Amethyst from Pune",
      caption: "Purple quartz that grew inside a bubble in the Deccan lava, from Pune district.",
      credit: "Photo: Robert M. Lavinsky · CC BY-SA 3.0",
      link: "https://commons.wikimedia.org/wiki/File:Quartz-191794.jpg",
    },
    'cavansite': {
      image: 'media/rocks-and-gems/cavansite.jpg',
      title: "Cavansite from Wagholi",
      caption: "Rare blue <b>cavansite</b> on white stilbite, from a quarry at Wagholi near Pune. Some of the best in the world come from here.",
      credit: "Photo: Tony Hisgett, 2012 · CC BY 2.0",
      link: "https://commons.wikimedia.org/wiki/File:Cavansite_Wagholi_Pune_ROM.jpg",
    },
    'carnelian-beads': {
      image: 'media/rocks-and-gems/carnelian-beads.jpg',
      title: "Carnelian beads from the Indus",
      caption: "Decorated <b>carnelian</b> beads from Chanhu-daro, an Indus city, more than 4,000 years old.",
      credit: "Photo: unknown · Public domain",
      link: "https://commons.wikimedia.org/wiki/File:Chanhu-Daro_beads.jpg",
    },
    'lonar-space': {
      image: 'media/rocks-and-gems/lonar-space.jpg',
      title: "Lonar crater from space",
      caption: "The round dark lake in the middle of the Deccan farmland is the <b>crater</b>.",
      credit: "Satellite image: NASA, 2008 · Public domain",
      link: "https://commons.wikimedia.org/wiki/File:India,_Lonar_crater,_Meteorite_Impact,_Aerial_view.jpg",
    },
    'lonar-rim': {
      image: 'media/rocks-and-gems/lonar-rim.jpg',
      title: "Inside Lonar crater",
      caption: "Looking down from the rim. The lake at the bottom is salty.",
      credit: "Photo: Dhruva Punde, 2022 · CC BY-SA 4.0",
      link: "https://commons.wikimedia.org/wiki/File:Lonar_Crater_seen_from_above.jpg",
    },
    'laterite-quarry': {
      image: 'media/rocks-and-gems/laterite-quarry.jpg',
      title: "Cutting laterite",
      caption: "Cutting laterite bricks at <b>Angadipuram</b>, Kerala, where laterite was first named. Freshly dug it is soft enough to cut; in the air it hardens.",
      credit: "Photo: Werner Schellmann, 1982 · CC BY-SA 2.5",
      link: "https://commons.wikimedia.org/wiki/File:Laterite_quarry,_Angadipuram,_India._C_004.jpg",
    },
    'laterite-bricks': {
      image: 'media/rocks-and-gems/laterite-bricks.jpg',
      title: "Laterite bricks",
      caption: "Red laterite blocks waiting to build a house in Kerala.",
      credit: "Photo: Ramesh NG, 2011 · CC BY-SA 2.0",
      link: "https://commons.wikimedia.org/wiki/File:Red_Stones_-_Kerala-_Chenkallu2.jpg",
    },
    'cardinal-gems': {
      image: 'media/rocks-and-gems/cardinal-gems.jpg',
      title: "Five famous gems",
      caption: "Clockwise from the top: <b>sapphire</b>, <b>ruby</b>, emerald, amethyst and diamond. Sapphire and ruby are the same mineral in different colours.",
      credit: "Photo: Robert M. Lavinsky · CC BY-SA 3.0",
      link: "https://commons.wikimedia.org/wiki/File:Cardinal_gems.png",
    },
    'ruby-marble': {
      image: 'media/rocks-and-gems/ruby-marble.jpg',
      title: "A ruby in marble",
      caption: "A ruby crystal still sitting in the white <b>marble</b> it grew in. This one is from Afghanistan; Mogok's rubies grew in marble the same way.",
      credit: "Photo: Marcin Mlynczak · Public domain",
      link: "https://commons.wikimedia.org/wiki/File:Ruby-412882.jpg",
    },
    'gem-gravel': {
      image: 'media/rocks-and-gems/gem-gravel.jpg',
      title: "Looking for gems",
      caption: "Sorting washed river gravel by hand near <b>Ratnapura</b>, Sri Lanka. Heavy gems collect in the gravel.",
      credit: "Photo: Ilyes Makria / Joalys, 2026 · CC BY-SA 4.0",
      link: "https://commons.wikimedia.org/wiki/File:Hand-sorting_washed_gem_gravel,_Pelmadulla,_Sri_Lanka_(2026).jpg",
    },
    'taj': {
      image: 'media/mughal/taj-mahal.jpg',
      title: "Makrana marble: the Taj Mahal",
      caption: "The Taj Mahal is built of white <b>marble</b> from Makrana: limestone that was squeezed and cooked as the Aravallis rose.",
      credit: "Photo: Yann (edited by King of Hearts), 2010 · CC BY-SA 4.0",
      link: "https://commons.wikimedia.org/wiki/File:Taj_Mahal,_Agra,_India_edit2.jpg",
    },
    'limestone': {
      image: 'media/rocks-and-gems/limestone.jpg',
      title: "Limestone full of seashells",
      caption: "<b>Limestone</b> is a water rock made of shells, piled up on an old sea floor and pressed hard. Look closely: you can still see the shells. This piece is from the USA. The yellow stone of <b>Jaisalmer</b> was made the same way, in a sea that once covered the Thar.",
      credit: "Photo: James St. John, 2020 · CC BY 2.0",
      link: "https://commons.wikimedia.org/wiki/File:Brachiopods_in_fossiliferous_limestone_(Delaware_Limestone,_Middle_Devonian;_Olentangy_River_at_Lazarus_Run,_Delaware_County,_Ohio,_USA)_1.jpg",
    },
    'red-fort': {
      image: 'media/rocks-and-gems/red-fort.jpg',
      title: "The Red Fort, Delhi",
      caption: "Its walls are red <b>sandstone</b>: a water rock made of sand grains pressed together. That is where the fort gets its name.",
      credit: "Photo: Lucky181993, 2017 · CC BY-SA 4.0",
      link: "https://commons.wikimedia.org/wiki/File:Lahori_Gate_(Red_Fort),_Delhi,_India_(2017).jpg",
    },
    'mehrangarh': {
      image: 'media/rocks-and-gems/mehrangarh.jpg',
      title: "Mehrangarh, Jodhpur",
      caption: "The fort is built of <b>sandstone</b>, and it sits on a hill of <b>rhyolite</b>, a fire rock from volcanoes that erupted here long ago.",
      credit: "Photo: Knowledge Seeker, 2002 · Public domain",
      link: "https://commons.wikimedia.org/wiki/File:Mehrangarh_Fort.jpg",
    },
    'ellora-kailasa': {
      image: 'media/rocks-and-gems/ellora-kailasa.jpg',
      title: "The Kailasa temple, Ellora",
      caption: "Looking down from the top of the cliff. Nobody built this temple: workers <b>cut it out of one hill of basalt</b>, a fire rock, starting at the top and digging down.",
      credit: "Photo: Rohit Sharma, 2024 · CC BY-SA 4.0",
      link: "https://commons.wikimedia.org/wiki/File:View_from_the_Top_of_Cave_16,_Ellora_Caves,_Maharashtra,_India.jpg",
    },
    'badami-caves': {
      image: 'media/rocks-and-gems/badami-caves.jpg',
      title: "The Badami cave temples",
      caption: "Temples cut into the foot of a cliff of red <b>sandstone</b>, about 1,400 years ago.",
      credit: "Photo: Alende devasia, 2013 · CC BY-SA 3.0",
      link: "https://commons.wikimedia.org/wiki/File:Badami_Cave_Temples_(1).JPG",
    },
    'thanjavur-temple': {
      image: 'media/rocks-and-gems/thanjavur-temple.jpg',
      title: "The Big Temple, Thanjavur",
      caption: "A tower of <b>granite</b>, about 66 m tall, finished in 1010. There is no granite near Thanjavur, so every block was brought from far away.",
      credit: "Photo: Rasheed9497, 2019 · CC BY-SA 4.0",
      link: "https://commons.wikimedia.org/wiki/File:Thanjavur_brihadeeswara_temple_4.jpg",
    },
    'konark': {
      image: 'media/rocks-and-gems/konark.jpg',
      title: "A wheel of the Sun Temple, Konark",
      caption: "The temple is a giant stone chariot with 24 wheels like this one, carved in <b>khondalite</b>, a squeezed rock.",
      credit: "Photo: Ankur Panchbudhe, 2017 · CC BY 2.0",
      link: "https://commons.wikimedia.org/wiki/File:Konark_Sun_Temple_wheel.jpg",
    },
    'stone-chariot': {
      image: 'media/vijayanagara/stone-chariot.jpg',
      title: 'The stone chariot, Hampi',
      caption: 'Carved from the <b>granite</b> of Hampi about 500 years ago, to look like a temple chariot. It is on the back of the ₹50 note.',
      credit: 'Photo: Suraj S Rao, 2018 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Stone_Chariot_Vittala_Temple.jpg',
    },
    'lauriya': {
      image: 'media/ashoka/lauriya.jpg',
      title: "Ashoka's pillar at Lauriya Nandangarh",
      caption: "One piece of <b>Chunar sandstone</b> about 12 m tall, cut, carried and polished about 2,250 years ago.",
      credit: "Photo: M. Vidyut Prakash Maurya, 2018 · CC BY 2.0",
      link: "https://commons.wikimedia.org/wiki/File:Lauria_Nandangarh_pillar_of_Ashoka.jpg",
    },
    'glossopteris': {
      image: 'media/india-journey-north/glossopteris.jpg',
      title: "A <i>Glossopteris</i> leaf",
      caption: "A fossil leaf from the Gondwana forests, more than 250 million years old. This one was found in Antarctica; India's coal is full of them.",
      credit: "Photo: James St. John · CC BY 2.0",
      link: "https://commons.wikimedia.org/wiki/File:Glossopteris_sp._(fossil_leaf)_(Permian;_Antarctica)_2_(49062918518).jpg",
    },
    'deccan-traps': {
      image: 'media/india-journey-north/deccan-traps.jpg',
      title: "The Deccan Traps",
      caption: "Look for the <b>steps</b> in the hillsides of the Western Ghats. Each step is a layer of lava that flowed out and cooled.",
      credit: "Photo: Shyamal L., 2023 · CC0",
      link: "https://commons.wikimedia.org/wiki/File:Deccan_Trap.jpg",
    },
    'himalaya': {
      image: 'media/india-journey-north/himalaya-space.jpg',
      title: "The Himalaya from space",
      caption: "Mount Everest and its neighbours, photographed by astronauts. The rock at the very top of Everest is limestone made on an old sea floor.",
      credit: "NASA, labels by Jan Derk · Public domain",
      link: "https://commons.wikimedia.org/wiki/File:Himalaya_annotated.jpg",
    },
  },
  steps: [
    {
      id: 'every-rock-has-a-story',
      media: ['hampi', 'lalbagh-rock', 'limestone'],
      title: 'Every rock has a story',
      caption:
        'Pick up any rock and ask: <b>how was it made?</b> There are only three ways. <b>Fire rocks</b> cool from ' +
        'melted rock. <b>Water rocks</b> are layers of sand, mud or shells pressed hard. <b>Squeezed rocks</b> are ' +
        'old rocks cooked and crushed deep underground until they change into something new.',
      view: { bbox: [66, 8, 90, 33] },
      markers: [
        // Fire rocks
        { at: 'Mahabaleshwar', icon: 'rock.fire', label: 'basalt', side: 'left' },
        { at: 'Hampi', icon: 'rock.fire', label: 'granite', side: 'right', media: 'hampi' },
        { at: 'Guru Shikhar', icon: 'rock.fire', label: 'granite', side: 'left' },
        { at: 'Jodhpur', icon: 'rock.fire', label: 'rhyolite', side: 'below' },
        { at: 'Rajmahal Hills', icon: 'rock.fire', label: 'basalt', side: 'above' },
        // Water rocks
        { at: 'Jaisalmer', icon: 'rock.water', label: 'yellow limestone', side: 'left', media: 'limestone' },
        { at: 'Kota', icon: 'rock.water', label: 'limestone', side: 'right', media: 'limestone' },
        { at: 'Chunar', icon: 'rock.water', label: 'sandstone', side: 'below' },
        { at: 'Bhimbetka', icon: 'rock.water', label: 'sandstone', side: 'left' },
        { at: 'Jharia', icon: 'rock.water', label: 'coal', side: 'below' },
        // Squeezed rocks
        { at: 'Makrana', icon: 'rock.squeezed', label: 'marble', side: 'above' },
        { at: 'Bhedaghat', icon: 'rock.squeezed', label: 'marble', side: 'right' },
        { at: 'Lalbagh Rock', icon: 'rock.squeezed', label: 'gneiss', side: 'left', media: 'lalbagh-rock' },
        { at: 'Silathoranam', icon: 'rock.squeezed', label: 'quartzite', side: 'right' },
        { at: 'Kangra slate quarries', icon: 'rock.squeezed', label: 'slate', side: 'left' },
      ],
      key: true,
      // What the ground is made of in each big part of India
      labels: [
        { at: [81.8, 30.0], text: 'squeezed mountains', style: 'region', color: 'purple', angle: 20, size: 1.3 },
        { at: [81.6, 26.8], text: 'river mud', style: 'region', color: 'brown', size: 1.3 },
        { at: [76.6, 19.8], text: 'lava land', style: 'region', color: 'red', size: 1.5 },
        { at: [78.1, 11.0], text: 'very old rock', style: 'region', color: 'teal', size: 1.3 },
      ],
      notes:
        'Geologists call them igneous (fire), sedimentary (water) and metamorphic (squeezed). Granite and basalt ' +
        'are both fire rocks: granite cooled slowly deep underground, so its crystals grew big enough to see; basalt ' +
        'cooled fast on the surface, so its crystals are tiny. Rhyolite, around Jodhpur, is the ash and lava of old ' +
        "volcanoes; the Rajmahal Hills are lava older than the Deccan's. Coal is a water rock too: old forests buried " +
        'under sand and mud. Marble is squeezed limestone; gneiss (say "nice") is squeezed granite, with its minerals ' +
        'pressed into stripes; quartzite is squeezed sandstone, and at Silathoranam, near Tirumala, it makes a natural ' +
        'arch; slate is squeezed mud, split into flat sheets for the roofs of Kangra. At Bhedaghat the Narmada flows ' +
        "through a gorge of white marble. Bhimbetka's rock shelters, with some of India's oldest paintings, are in " +
        'sandstone. The coloured words show what the ground is made of: the Himalaya are rocks squeezed and pushed up; ' +
        'the Ganga plain is river mud too young to be rock yet; the Deccan is lava, layer on layer; the far south is ' +
        'some of the oldest rock on Earth. Ask: find a rock at home or in the park. Can you see crystals, layers or ' +
        'stripes?',
    },
    {
      id: 'rocks-people-build-with',
      media: ['taj', 'red-fort', 'jaisalmer-fort', 'mehrangarh', 'ellora-kailasa', 'badami-caves', 'stone-chariot', 'thanjavur-temple', 'konark'],
      title: 'Rocks people build with',
      caption:
        'People build with the rock they find nearby. The <b>Taj Mahal</b> is squeezed rock, the <b>Red Fort</b> is ' +
        'water rock, and the <b>Kailasa temple</b> at Ellora was carved down into a hill of fire rock. ' +
        '<b>Click a building</b> to see it.',
      clear: true,
      key: null,
      // Each building's own photo is its pin; photos that would overlap move apart on their own.
      markers: [
        { at: 'Delhi', icon: 'media/rocks-and-gems/red-fort.jpg', label: 'Red Fort: sandstone', side: 'above', media: 'red-fort' },
        { at: 'Agra', icon: 'media/mughal/taj-mahal.jpg', label: 'Taj Mahal: marble', side: 'right', media: 'taj' },
        { at: 'Jaisalmer', icon: 'media/rocks-and-gems/jaisalmer-fort.jpg', label: 'Jaisalmer Fort: limestone', side: 'above', media: 'jaisalmer-fort' },
        { at: 'Jodhpur', icon: 'media/rocks-and-gems/mehrangarh.jpg', label: 'Mehrangarh: sandstone', side: 'below', media: 'mehrangarh' },
        { at: 'Ellora', icon: 'media/rocks-and-gems/ellora-kailasa.jpg', label: 'Kailasa temple: basalt', side: 'left', media: 'ellora-kailasa' },
        { at: 'Badami', icon: 'media/rocks-and-gems/badami-caves.jpg', label: 'Badami caves: sandstone', side: 'left', media: 'badami-caves' },
        { at: 'Hampi', icon: 'media/vijayanagara/stone-chariot.jpg', label: 'stone chariot: granite', side: 'right', media: 'stone-chariot' },
        { at: 'Thanjavur', icon: 'media/rocks-and-gems/thanjavur-temple.jpg', label: 'Big Temple: granite', side: 'right', media: 'thanjavur-temple' },
        { at: 'Konark', icon: 'media/rocks-and-gems/konark.jpg', label: 'Sun Temple: khondalite', side: 'right', media: 'konark' },
      ],
      notes:
        'Stone is heavy, so builders used what was close. The Taj Mahal (finished about 1653) is white Makrana marble. ' +
        "The Red Fort in Delhi (1639–1648) is red sandstone, like Agra Fort and Fatehpur Sikri. Jaisalmer Fort (1156) is " +
        'the yellow stone of the old sea floor it stands on, and glows gold at sunset. Mehrangarh (1459) is sandstone, ' +
        'built on a hill of rhyolite. The Kailasa temple at Ellora (8th century) was not built at all: workers cut down ' +
        'into one basalt cliff from the top, removing about 200,000 tonnes of rock. Badami\'s cave temples (6th ' +
        'century) are cut into red sandstone cliffs. The stone chariot at Hampi (16th century) is granite. The Big ' +
        'Temple at Thanjavur (finished 1010, by Rajaraja Chola) is granite too, with a tower about 66 m tall, though ' +
        'there is no granite near Thanjavur: the blocks were brought from far away. The Sun Temple at Konark (13th ' +
        'century) is khondalite, a squeezed rock named after the Khond hills of Odisha, carved as a giant chariot with ' +
        '24 wheels. Ask: what is your school or house built of? Brick is baked mud: a rock made by people.',
    },
    {
      id: 'rocks-are-recycled',
      media: ['rock-cycle', 'ganga-delta', 'barren-island'],
      title: 'Rocks are recycled',
      caption:
        'Rocks do not last for ever. Rain, ice and rivers wear the <b>Himalaya</b> down, and the <b>Ganga</b> and ' +
        '<b>Brahmaputra</b> carry the sand and mud to the sea. There it piles up into the <b>biggest heap of mud on ' +
        'Earth</b>. Buried deep, it will one day be rock again. And at <b>Barren Island</b>, new fire rock is being ' +
        'made right now.',
      view: { bbox: [74, 4, 98, 32] },
      clear: true,
      rivers: ['Ganga', 'Brahmaputra'],
      labels: [
        { at: [83.5, 29.6], text: 'Himalaya', style: 'range', angle: 20, size: 1.2 },
        { at: [88.5, 14.5], text: 'Bengal Fan', style: 'region' },
        { at: [85, 18], text: 'Bay of Bengal', style: 'ocean', size: 0.8 },
      ],
      arrows: [
        { from: [80, 28.6], via: [[83, 26], [86.5, 25.2]], to: [88.6, 22.3], color: 'brown', flow: true, width: 4,
          curve: 0, label: 'sand and mud', labelAt: 0.4 },
        { from: [93, 27.3], via: [[90, 26]], to: [89.9, 22.5], color: 'brown', flow: true, width: 4, curve: 0, delay: 500 },
        { from: [89.3, 21.3], to: [88.4, 11], color: 'brown', flow: true, width: 5, curve: 0, delay: 1000 },
      ],
      markers: [{ at: 'Barren Island', icon: '🌋', label: 'Barren Island volcano', side: 'right', media: 'barren-island' }],
      notes:
        'The rock cycle: fire rock is worn into sand (water rock), buried and squeezed (squeezed rock), and if it goes ' +
        'deep enough it melts and comes up as fire rock again. Any rock can take any path; one turn of the cycle takes ' +
        'millions of years. The Ganga and Brahmaputra carry roughly a billion tonnes of sediment a year. Under the Bay ' +
        'of Bengal it has built the Bengal Fan: about 3,000 km long and in places more than 15 km thick, the largest ' +
        'pile of sediment on Earth. Barren Island, in the Andaman Sea, has erupted many times since 1991. ' +
        'Ask: where did the sand on a beach come from?',
    },
    {
      id: 'oldest-ground',
      media: ['lalbagh-rock'],
      rivers: false,
      year: '3,500–2,500 million years ago',
      meanwhile: false,
      title: 'The oldest ground in India',
      caption:
        'The Earth is about <b>4,600 million years</b> old. The oldest parts of India are hard, ancient blocks called ' +
        '<b>cratons</b>. The rock at <b>Lalbagh</b> in Bengaluru is about <b>3,000 million years</b> old, and some ' +
        'rocks in <b>Singhbhum</b> are even older. Most of India\'s metals and gems are found in these old blocks.',
      view: { bbox: [68, 7, 90, 30] },
      clear: true,
      relief: 'shade',
      labels: [
        { at: [76.4, 14.6], text: 'Dharwar', style: 'region', size: 1.1 },
        { at: [81.5, 19.8], text: 'Bastar', style: 'region' },
        { at: [85.8, 22.9], text: 'Singhbhum', style: 'region', size: 0.85 },
        { at: [79.3, 25.3], text: 'Bundelkhand', style: 'region', size: 0.85 },
        { at: [73.2, 25.8], text: 'Aravalli', style: 'region', size: 0.85 },
      ],
      markers: [
        { at: 'Lalbagh Rock', kind: 'city', label: 'Lalbagh rock', side: 'right', media: 'lalbagh-rock' },
        { at: 'Champua', kind: 'city', label: 'oldest rocks, Singhbhum', side: 'below' },
      ],
      notes:
        'A craton is the old, thick, stable heart of a continent. India\'s cratons were separate pieces that were ' +
        'welded together over hundreds of millions of years. The Lalbagh rock is Peninsular Gneiss, about 2,500–3,400 ' +
        'million years old, and a National Geological Monument. Rocks in the Singhbhum craton are about 3,400–3,500 ' +
        'million years old, and a 2021 study suggests it may have been some of the first land on Earth to rise above ' +
        'the sea. If the Earth\'s whole story were one day starting at midnight, the Lalbagh rock formed at about ' +
        '8 in the morning, and humans turn up in the last 6 seconds before the next midnight. ' +
        'Ask: why might the oldest rocks be in the middle of the plateau and not in the Himalaya?',
    },
    {
      id: 'when-the-oceans-rusted',
      media: ['stromatolites', 'banded-iron'],
      year: '3,000–2,000 million years ago',
      meanwhile: false,
      title: 'When the oceans rusted',
      caption:
        'Tiny living things in shallow seas began to make <b>oxygen</b>, the gas we breathe. Their layered mats ' +
        'turned to stone, called <b>stromatolites</b>, near Udaipur. The oceans were full of dissolved <b>iron</b>, ' +
        'and the oxygen made it <b>rust</b> and sink, layer after layer: red, black, red, black. Those striped rocks ' +
        'are now India\'s <b>iron ore</b> hills.',
      view: { bbox: [70, 10, 89, 27] },
      clear: true,
      relief: false,
      markers: [
        { at: 'Jhamarkotra', icon: '🦠', label: 'stromatolites, Jhamarkotra', side: 'right', media: 'stromatolites' },
        { at: 'Noamundi', icon: '⛏️', label: 'Noamundi', side: 'right' },
        { at: 'Bailadila', icon: '⛏️', label: 'Bailadila', side: 'right' },
        { at: 'Sandur', icon: '⛏️', label: 'Sandur, near Hampi', side: 'right' },
        { at: 'Baba Budangiri', icon: '⛏️', label: 'Bababudan hills', side: 'right' },
        { at: 'Kudremukh', icon: '⛏️', label: 'Kudremukh', side: 'below' },
      ],
      notes:
        'The striped rock is called banded iron formation; most of the world\'s iron ore comes from it, and India is ' +
        'one of the biggest producers. The tiny living things were cyanobacteria (blue-green algae); oxygen began to ' +
        'build up in the air about 2,400 million years ago. The Jhamarkotra stromatolites are about 1,800–2,000 million ' +
        'years old, younger than the oldest banded iron, but they show the kind of life that did the work; living ' +
        'stromatolites still grow at Shark Bay in Australia. Kudremukh ("horse face") was mined until 2005 and is now ' +
        'a national park. India\'s first big steel works opened in 1912 at Jamshedpur, near the Noamundi hills. ' +
        'Ask: what goes red when it rusts at home?',
    },
    {
      id: 'gold-in-the-cracks',
      media: ['gold-quartz', 'kolar-headframe'],
      year: 'c. 2,500 million years ago',
      meanwhile: false,
      title: 'Gold in the cracks',
      caption:
        'Deep underground, very <b>hot water</b> flowed through cracks in the old rocks, carrying tiny bits of ' +
        '<b>gold</b>. As it cooled, the gold was left behind in white <b>quartz</b> veins. At <b>Kolar</b>, miners ' +
        'followed the veins more than <b>3 km</b> down, one of the deepest mines in the world.',
      view: { bbox: [74, 11, 80.5, 17.5] },
      clear: true,
      rivers: ['Krishna', 'Tungabhadra'],
      markers: [
        { at: 'Kolar Gold Fields', icon: '⛏️', label: 'Kolar Gold Fields', side: 'right', media: 'kolar-headframe' },
        { at: 'Hutti', icon: '⛏️', label: 'Hutti (still mined)', side: 'left' },
        { at: 'Bengaluru', kind: 'city', side: 'left' },
        { at: 'Raichur', kind: 'city', side: 'right' },
      ],
      notes:
        'The gold sits in greenstone (schist) belts, strips of old volcanic rock about 2,500–2,700 million years old, ' +
        'squeezed between the gneiss. Kolar\'s Champion Reef mine went down about 3.2 km; the rock at the bottom was ' +
        'hot enough that the air had to be cooled. In 1902 Kolar got electric power from the Shivanasamudra falls on ' +
        'the Kaveri, among the first places in Asia. The mines closed in 2001. Physicists also used Kolar\'s deep ' +
        'shafts: in 1965 they caught some of the first signs of neutrinos made in the air above. Hutti, in the ' +
        'Raichur Doab that Vijayanagara and the Bahmani sultans fought over, is India\'s main working gold mine, with ' +
        'very old pits dug by earlier miners. Ask: why would gold end up in cracks?',
    },
    {
      id: 'worn-mountains-old-seas',
      media: ['taj', 'lauriya'],
      rivers: false,
      year: '1,800–600 million years ago',
      meanwhile: false,
      title: 'Worn-down mountains, old seas',
      caption:
        'The <b>Aravalli</b> hills are among the oldest mountains on Earth, now worn down to rounded stumps. As they ' +
        'were squeezed up, limestone was cooked into white <b>marble</b>: <b>Makrana</b> marble built the <b>Taj ' +
        'Mahal</b>. Beside them a shallow sea laid down layers of sand that became the red <b>Vindhyan sandstone</b> ' +
        'of the <b>Red Fort</b> and <b>Ashoka\'s pillars</b>.',
      view: { bbox: [69, 22, 84.5, 30] },
      clear: true,
      relief: true,
      labels: [
        { at: [72.9, 25.9], text: 'Aravalli', style: 'range', angle: -52 },
        { at: [78.6, 24.1], text: 'Vindhya', style: 'range', angle: -4 },
      ],
      markers: [
        { at: 'Makrana', icon: 'rock.squeezed', label: 'Makrana marble', side: 'right' },
        { at: 'Guru Shikhar', kind: 'peak', label: 'Guru Shikhar 1,722 m', side: 'right' },
        { at: 'Agra', kind: 'city', label: 'Taj Mahal', side: 'right', media: 'taj' },
        { at: 'Delhi', kind: 'city', label: 'Red Fort', side: 'right' },
        { at: 'Chunar', icon: '🏛️', label: 'Chunar sandstone', side: 'below', media: 'lauriya' },
      ],
      notes:
        'The Aravallis were pushed up roughly 1,800–1,000 million years ago, when two old blocks of India collided; ' +
        'nobody knows how high they once were. Their highest point now is Guru Shikhar at Mount Abu. Makrana marble ' +
        'also built the Victoria Memorial in Kolkata. The Vindhyan rocks were laid down between about 1,700 and 600 ' +
        'million years ago; some still show ripple marks, like the sand at a beach today. The Red Fort, Agra Fort and ' +
        'Fatehpur Sikri use red sandstone from this belt, and Ashoka\'s polished pillars were cut from sandstone at ' +
        'Chunar, near Varanasi (see the Ashoka map). Ask: why do very old mountains have round tops?',
    },
    {
      id: 'diamonds-from-deep-down',
      media: ['majhgawan', 'diamond-kimberlite', 'koh-i-noor', 'jewel-house'],
      year: 'c. 1,100 million years ago',
      meanwhile: false,
      title: 'Diamonds from deep down',
      caption:
        '<b>Diamonds</b> grow about <b>150 km</b> underground, where the heat and squeeze are strong enough to turn ' +
        'carbon into the hardest natural thing. Rare volcanoes shot them up through narrow <b>pipes</b>. Rivers like ' +
        'the <b>Krishna</b> then washed the diamonds into their gravels, and for about 2,000 years nearly all the ' +
        'world\'s diamonds came from India.',
      view: { bbox: [74, 14, 84, 26] },
      clear: true,
      relief: false,
      rivers: ['Krishna', 'Tungabhadra'],
      markers: [
        { at: 'Majhgawan', icon: '💎', label: 'Panna diamond pipe', side: 'right', media: 'majhgawan' },
        { at: 'Wajrakarur', icon: '💎', label: 'Wajrakarur pipes', side: 'left' },
        { at: 'Kollur mine', icon: '💎', label: 'Kollur gravels', side: 'right' },
        { at: 'Golconda', kind: 'city', label: 'Golconda (diamond market)', side: 'above' },
      ],
      arrows: [{ from: 'Kollur mine', to: 'Golconda', color: 'purple', token: '💎', curve: 0.2, delay: 800 }],
      notes:
        'The pipes are kimberlite or lamproite; India\'s are about 1,100 million years old, though the diamonds in ' +
        'them are older still. Diamond and pencil graphite are both pure carbon, packed differently. Until diamonds ' +
        'were found in Brazil in the 1720s, India was almost the only source. The Koh-i-Noor and the Hope diamond ' +
        'probably came from the Kollur diggings on the Krishna; the French traveller Tavernier saw thousands of people ' +
        'working there in the 1640s–60s, and the stones were traded at Golconda (the Koh-i-Noor\'s early story is ' +
        'uncertain). Majhgawan near Panna is India\'s only large diamond mine; its work has stopped and restarted over ' +
        'forest permissions, and people also rent small plots to dig the gravel. Ask: why would diamonds turn up in ' +
        'a river far from the pipe they came up in?',
    },
    {
      id: 'black-rock-from-old-forests',
      media: ['jharia', 'glossopteris'],
      year: '300–250 million years ago',
      meanwhile: false,
      title: 'Black rock from old forests',
      caption:
        'When India was part of <b>Gondwana</b>, swampy forests grew in long river valleys. Fallen trees were buried ' +
        'under sand and mud, then pressed and heated for millions of years until they became <b>coal</b>. Almost all ' +
        'of India\'s coal comes from these valleys.',
      view: { bbox: [76, 16, 89.5, 26] },
      clear: true,
      relief: false,
      rivers: ['Son', 'Mahanadi', 'Godavari', 'Wainganga'],
      labels: [{ at: [86.6, 24.15], text: 'Damodar valley', style: 'region', size: 0.75 }],
      markers: [
        { at: 'Jharia', icon: '⛏️', label: 'Jharia', side: 'left', media: 'jharia' },
        { at: 'Raniganj', icon: '⛏️', label: 'Raniganj', side: 'right' },
        { at: 'Talcher', icon: '⛏️', label: 'Talcher', side: 'right' },
        { at: 'Singareni', icon: '⛏️', label: 'Singareni', side: 'right' },
      ],
      notes:
        'The valleys were rifts, cracks where Gondwana was being stretched; today the Damodar, Son, Mahanadi and ' +
        'Godavari rivers flow along them. The coal is full of Glossopteris leaves, the same plant found in Antarctica ' +
        'and Australia (see India\'s journey north). Coal is a water rock made from plants. It still makes most of ' +
        'India\'s electricity; burning it puts back into the air the carbon those trees took out. Underground coal ' +
        'fires at Jharia have burnt for more than a hundred years. Ask: why can coal be called "old sunshine"?',
    },
    {
      id: 'a-sea-in-the-desert',
      media: ['jaisalmer-fort'],
      rivers: false,
      year: 'c. 180 million years ago',
      meanwhile: false,
      title: 'A sea in the desert',
      caption:
        'About <b>180 million years</b> ago, <b>Jaisalmer</b> was by the sea. Its golden stone is limestone full of ' +
        '<b>sea shells</b>, which is why the fort glows gold. Nearby lie the trunks of old trees that have turned ' +
        'to <b>stone</b>.',
      view: { bbox: [67, 24, 75, 29.5] },
      clear: true,
      showStates: true,
      labels: [{ at: [71.6, 27.9], text: 'Thar Desert', style: 'region' }],
      markers: [
        { at: 'Jaisalmer', icon: '🐚', label: 'Jaisalmer (golden limestone)', side: 'right', media: 'jaisalmer-fort' },
        { at: 'Akal Fossil Park', icon: '🪵', label: 'Akal stone trees', side: 'left' },
      ],
      notes:
        'This was the Jurassic, the time of the dinosaurs; India was still part of Gondwana, far to the south. The ' +
        'shells include ammonites, like the shaligrams of Nepal. At the Akal Wood Fossil Park, about 17 km from ' +
        'Jaisalmer, about 25 trunks lie in the ground. Wood turns to stone when water full of minerals soaks through ' +
        'a buried log and replaces it bit by bit, keeping its shape and even its rings. ' +
        'Ask: what does it tell us if we find sea shells in a desert?',
    },
    {
      id: 'dinosaur-nests',
      media: ['dinosaur-eggs', 'rajasaurus'],
      showStates: false,
      year: 'c. 67 million years ago',
      meanwhile: false,
      title: 'Dinosaur nests',
      caption:
        'Dinosaurs lived in India too. At <b>Raiyoli</b>, near Balasinor in Gujarat, people have found hundreds of ' +
        '<b>dinosaur eggs</b> in the sandy rocks of old river banks. India\'s first dinosaur bones were found at ' +
        '<b>Jabalpur</b> in 1828. Soon after the eggs were laid, the ground began to crack and pour out lava.',
      view: { bbox: [70, 19.5, 82.5, 26] },
      clear: true,
      rivers: ['Narmada', 'Mahi'],
      markers: [
        { at: 'Raiyoli', icon: '🥚', label: 'Raiyoli dinosaur eggs', side: 'left', media: 'dinosaur-eggs' },
        { at: 'Jabalpur', icon: '🦕', label: 'Jabalpur, 1828', side: 'right' },
      ],
      notes:
        'The rocks are called the Lameta beds; they lie just under the Deccan lava. Most eggs are from titanosaurs, ' +
        'long-necked plant-eaters; each egg is about 15–20 cm across. A meat-eater about 9 m long was named ' +
        'Rajasaurus narmadensis, "royal lizard of the Narmada", from bones found near Raiyoli. Nearby, a fossil snake ' +
        '(Sanajeh) was found coiled beside a nest, perhaps waiting for hatchlings. The dinosaurs died out about ' +
        '66 million years ago, when a huge space rock hit Mexico while the Deccan lava was pouring out; scientists ' +
        'still argue about how much each did. Ask: why are eggs more likely to be kept than a whole animal?',
    },
    {
      id: 'the-deccan-lava',
      media: ['gilbert-hill', 'deccan-traps'],
      rivers: false,
      year: '66 million years ago',
      meanwhile: false,
      title: 'The Deccan lava',
      caption:
        'The ground cracked open and <b>lava</b> flooded out, flow after flow, until it was <b>2 km</b> thick in ' +
        'places. It cooled into dark <b>basalt</b>, the rock of the <b>Deccan</b>. The hills look like giant ' +
        '<b>steps</b>; at <b>Gilbert Hill</b> in Mumbai the lava cracked into tall columns as it cooled. Basalt ' +
        'crumbles into rich <b>black soil</b>, good for cotton.',
      view: { bbox: [70, 14, 82, 24] },
      clear: true,
      relief: 'shade',
      labels: [{ at: [76, 18.9], text: 'Deccan Traps', style: 'region', size: 1.3 }],
      markers: [
        { at: 'Gilbert Hill', icon: '🔥', label: 'Gilbert Hill columns', side: 'left', media: 'gilbert-hill' },
        { at: 'Mahabaleshwar', kind: 'city', label: 'Mahabaleshwar: 2 km of lava', side: 'right', media: 'deccan-traps' },
      ],
      notes:
        'The Deccan Traps still cover about 500,000 km², and once covered much more. "Trap" comes from the Swedish ' +
        'word for stairs: each step on a hillside is a separate lava flow. The lava came up through cracks rather than ' +
        'one big volcano, as India passed over a hot spot (see India\'s journey north). Thick lava shrinks as it ' +
        'cools and cracks into columns, mostly six-sided, like mud drying in a puddle. Gilbert Hill is about 60 m of ' +
        'columns, a National Geological Monument. Black soil (regur) holds water and cracks open in summer; see ' +
        '"What grows where" for cotton. Ask: why six sides?',
    },
    {
      id: 'treasure-in-the-bubbles',
      media: ['amethyst-pune', 'cavansite', 'carnelian-beads'],
      year: null,
      meanwhile: false,
      title: 'Treasure in the bubbles',
      caption:
        'Lava is full of gas <b>bubbles</b>. Long after it cooled, warm water seeped in and slowly grew crystals ' +
        'inside them: purple <b>amethyst</b>, striped <b>agate</b> and the rare blue <b>cavansite</b>. Red agate, ' +
        'called <b>carnelian</b>, has been made into beads at <b>Khambhat</b> for more than 4,000 years.',
      view: { bbox: [70, 17.5, 77, 24] },
      clear: true,
      relief: false,
      markers: [
        { at: 'Wagholi', icon: '💎', label: 'crystal quarries, Pune', side: 'right', media: 'cavansite' },
        { at: 'Ratanpur agate mines', icon: '⛏️', label: 'agate mines, Rajpipla hills', side: 'right' },
        { at: 'Khambhat', icon: '📿', label: 'Khambhat bead makers', side: 'left', media: 'carnelian-beads' },
        { at: 'Lothal', kind: 'city', label: 'Lothal', side: 'left' },
      ],
      arrows: [{ from: 'Ratanpur agate mines', to: 'Khambhat', color: 'red', token: '📿', curve: 0.2, delay: 800 }],
      notes:
        'A hollow rock lined with crystals is a geode. The crystals in the Deccan bubbles include quartz, amethyst, ' +
        'agate and zeolites (such as stilbite and apophyllite); quarries near Pune and Nashik send them to museums ' +
        'all over the world, and Wagholi is famous for blue cavansite. The Rajpipla agates were washed out of the ' +
        'Deccan basalt into river gravels. Bead makers heat them in the sun and in fires to make them redder. ' +
        'Lothal had a bead factory, and Indus beads reached Mesopotamia (see the Indus Valley map). ' +
        'Ask: why do crystals grow inside a hole and not in solid rock?',
    },
    {
      id: 'a-rock-from-space',
      media: ['lonar-space', 'lonar-rim'],
      year: null,
      meanwhile: false,
      title: 'A rock from space',
      caption:
        'At <b>Lonar</b> a rock from space smashed into the Deccan lava and blasted out a bowl almost <b>2 km</b> ' +
        'wide. A salty green lake fills it now. Craters on the <b>Moon</b> and <b>Mars</b> are made the same way, ' +
        'in the same kind of rock, so scientists come here to study them.',
      view: { bbox: [72.5, 16.5, 80.5, 23] },
      clear: true,
      markers: [{ at: 'Lonar', icon: '☄️', label: 'Lonar crater', side: 'right', media: 'lonar-rim' }],
      notes:
        'The crater is about 1.8 km across and about 150 m deep. Its age is still argued about: older studies said ' +
        'about 50,000 years, a 2010 study about 570,000. It is one of very few impact craters in basalt, the same rock ' +
        'as the dark patches on the Moon. The lake water is salty and alkaline, and in June 2020 it turned pink for a ' +
        'while because of salt-loving microbes. Old temples stand around the rim. Ask: the Moon is covered in ' +
        'craters. Why does the Earth have so few? (Rain, rivers, plants and moving plates wipe them away.)',
    },
    {
      id: 'red-rock-made-by-rain',
      media: ['laterite-quarry', 'laterite-bricks'],
      year: null,
      meanwhile: false,
      title: 'Red rock made by rain',
      caption:
        'In hot, rainy places, rain soaks into rock for thousands of years and washes almost everything away, leaving ' +
        '<b>iron</b>, which makes it red, and <b>aluminium</b>. This red rock is <b>laterite</b>, first named in ' +
        '<b>Kerala</b>. It is soft when dug and hardens in air, so it is cut into bricks for houses along the west ' +
        'coast. Laterite rich in aluminium is <b>bauxite</b>: that is where aluminium comes from.',
      view: { bbox: [72, 8, 86, 21.5] },
      clear: true,
      relief: 'shade',
      labels: [
        { at: [74.4, 14.2], text: 'Western Ghats', style: 'range', angle: 74 },
        { at: [81.0, 16.9], text: 'Eastern Ghats', style: 'range', angle: -50 },
      ],
      markers: [
        { at: 'Angadipuram', icon: '🧱', label: 'Angadipuram: named here, 1807', side: 'right', media: 'laterite-quarry' },
        { at: 'Mangaluru', icon: '🧱', label: 'laterite houses', side: 'right', media: 'laterite-bricks' },
        { at: 'Panchpatmali', icon: '⛏️', label: 'Panchpatmali bauxite', side: 'right' },
      ],
      notes:
        'Laterite is not one of the three kinds made in the usual way: it is rock rotted in place by rain and heat. ' +
        'Francis Buchanan named it in 1807 from the Latin "later", a brick, after seeing it cut for building at ' +
        'Angadipuram; the spot is now a National Geological Monument. Laterite houses and walls are common in Kerala, ' +
        'coastal Karnataka, Goa and the Konkan. The bauxite of the Eastern Ghats in Odisha is refined at Damanjodi and ' +
        'smelted into aluminium for foil, cans and aeroplanes. Red and laterite soils are poorer than black soil. ' +
        'Ask: what colour is the soil where you live? Why might that be?',
    },
    {
      id: 'gems-from-squeezed-mountains',
      media: ['cardinal-gems', 'ruby-marble', 'gem-gravel', 'himalaya'],
      year: null,
      meanwhile: false,
      title: 'Gems from squeezed mountains',
      caption:
        'When India crashed into Asia, rocks deep under the growing mountains were squeezed and heated, and in a few ' +
        'places rare crystals grew: blue <b>sapphires</b> in <b>Kashmir</b> and red <b>rubies</b> at <b>Mogok</b> in ' +
        'Myanmar. In <b>Sri Lanka</b>, gems from much older squeezed rocks wash into the river gravels of ' +
        '<b>Ratnapura</b>, the "city of gems". And the top of <b>Everest</b> is old sea-floor limestone.',
      view: { bbox: [66, 5, 100, 37] },
      clear: true,
      relief: false,
      labels: [{ at: [83.5, 29.8], text: 'Himalaya', style: 'range', angle: 20, size: 1.2 }],
      markers: [
        { at: 'Padar', icon: '💎', label: 'Kashmir sapphires', side: 'left' },
        { at: 'Mogok', icon: '💎', label: 'Mogok rubies', side: 'right', media: 'ruby-marble' },
        { at: 'Ratnapura', icon: '💎', label: 'Ratnapura gem gravels', side: 'right', media: 'gem-gravel' },
        { at: 'Mount Everest', kind: 'peak', label: 'Everest: sea-floor limestone', side: 'right', media: 'himalaya' },
      ],
      notes:
        'Sapphire and ruby are the same mineral, corundum (aluminium and oxygen): a little chromium makes it red, ' +
        'iron and titanium make it blue. The Kashmir sapphires were uncovered by a landslide at Sumjam in Padar, ' +
        'Kishtwar, about 4,500 m up, around 1881; most were dug in the next few years, and their soft velvety blue ' +
        'is still among the most prized. Mogok\'s rubies grew in marble squeezed during the collision. Sri Lanka\'s ' +
        'gem rocks were squeezed about 550 million years ago; miners dig pits into the gravel and wash it in baskets. ' +
        'The limestone at Everest\'s summit is about 450 million years old and holds bits of sea creatures ' +
        '(see "Crash!" in India\'s journey north). Ask: why are gems found in rivers so often?',
    },
    {
      id: 'be-a-rock-detective',
      year: null,
      meanwhile: false,
      title: 'Be a rock detective',
      caption:
        'Point to each place and say: <b>fire</b>, <b>water</b> or <b>squeezed</b>? Then <b>click the ❓</b> to check. ' +
        'Pick one treasure and tell its story: how was its rock made, and how did people find it?',
      view: { bbox: [60, 6, 96, 32] },
      clear: true,
      quiz: true,
      key: true,
      markers: [
        { at: 'Gilbert Hill', ask: 'Gilbert Hill', icon: 'rock.fire', label: 'Gilbert Hill: basalt', side: 'right' },
        { at: 'Hampi', ask: 'Hampi', icon: 'rock.fire', label: 'Hampi: granite', side: 'right' },
        { at: 'Makrana', ask: 'Makrana', icon: 'rock.squeezed', label: 'Makrana: marble', side: 'right' },
        { at: 'Jaisalmer', ask: 'Jaisalmer', icon: 'rock.water', label: 'Jaisalmer: limestone', side: 'left' },
        { at: 'Lalbagh Rock', ask: 'Lalbagh rock', icon: 'rock.squeezed', label: 'Lalbagh rock: gneiss', side: 'right' },
        { at: 'Jharia', ask: 'Jharia', icon: 'rock.water', label: 'Jharia: coal', side: 'right' },
        { at: 'Barren Island', ask: 'Barren Island', icon: 'rock.fire', label: 'Barren Island: new lava', side: 'right' },
        { at: 'Chunar', ask: 'Chunar', icon: 'rock.water', label: 'Chunar: sandstone', side: 'right' },
      ],
      notes:
        'Answers: Gilbert Hill, basalt (fire). Hampi, granite (fire). Makrana, marble (squeezed). Jaisalmer, ' +
        'limestone (water). Lalbagh, gneiss (squeezed). Jharia, coal (water, made from plants). Barren Island, ' +
        'new lava (fire). Chunar, sandstone (water). Trick question for older ones: laterite? (None of the three: ' +
        'rock rotted by rain.) Treasures to retell: iron (rusted oceans), gold (hot water in cracks), diamonds (deep ' +
        'pipes, then rivers), agate (bubbles in lava), sapphire (squeezed mountains, then rivers). Press 0 to hide ' +
        'the answers again.',
    },
  ],
});
