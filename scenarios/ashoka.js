// The Mauryan Empire and Ashoka's edicts, c. 321–185 BCE, and how the edicts were read again.
// Uses the historical borders for 323 BCE and 200 BCE (data/history-ancient-india.js), which are rough.
Atlas.addPlaces({
  // Rock edicts
  'Girnar': [70.48, 21.52], // the edict rock at the foot of Girnar hill, Junagadh
  'Kalsi': [77.85, 30.53],
  'Shahbazgarhi': [72.17, 34.24],
  'Mansehra': [73.17, 34.33],
  'Sopara': [72.86, 19.42], // Nala Sopara, north of Mumbai
  'Dhauli': [85.84, 20.19],
  'Jaugada': [84.83, 19.52],
  'Yerragudi': [77.60, 15.17], // Erragudi, near Gooty
  'Maski': [76.65, 15.96],
  // Pillars and other places
  'Topra': [77.16, 30.13], // Topra Kalan, Haryana: where the Delhi-Topra pillar first stood
  'Lauriya Nandangarh': [84.41, 27.00],
  'Lauriya Araraj': [84.65, 26.55],
  'Rampurva': [84.50, 27.27],
  'Sanchi': [77.74, 23.48],
  'Chunar': [82.90, 25.13], // the sandstone quarries for the pillars
  'Shravanabelagola': [76.49, 12.86],
  'Seleucia': [44.52, 33.10], // Seleucia on the Tigris, near Baghdad
  'Pella': [22.52, 40.75], // Macedonia
  'Cyrene': [21.86, 32.82], // Libya
});

Atlas.addScenario({
  id: 'ashoka',
  title: "The Mauryas and Ashoka's edicts",
  group: 'History',
  color: 'saffron',
  description: "Chandragupta and Chanakya, Ashoka's war and change of heart, his words carved across India, and how they were read again.",
  projection: 'equalEarth',
  center: 80,
  view: { bbox: [60, 8, 97, 38] },
  borders: false,
  showStates: false,
  // Pictures, used by steps and markers below. Credits and sources: media/ashoka/CREDITS.md
  media: {
    kumhrar: {
      image: 'media/ashoka/kumhrar.jpg',
      title: 'A pillar from a Mauryan hall, Patna',
      caption: 'At Kumhrar, in Patna, diggers found the remains of a great hall that once stood on about 80 polished stone pillars. This is one of them.',
      credit: 'Photo: Manoj nav · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Mauryan_Hall_pillar.jpg',
    },
    dhauli: {
      image: 'media/ashoka/dhauli.jpg',
      title: 'The elephant of Dhauli',
      caption: 'An elephant carved out of the rock at Dhauli, near Bhubaneswar, just above Ashoka\'s edicts. It is one of the oldest rock-cut sculptures in India.',
      credit: 'Photo: Duraionly, 2013 · CC BY-SA 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Rock_inscription_of_the_edicts_of_Asoka_and_the_sculpture_of_elephant_N-OR-59.jpg',
    },
    kalsi: {
      image: 'media/ashoka/kalsi.jpg',
      title: 'The edict rock at Kalsi',
      caption: 'A big boulder near the Yamuna in the Himalayan foothills (Uttarakhand), covered with all 14 rock edicts. Today it has a little house of its own to protect it.',
      credit: 'Photo: Ms Sarah Welch, 2023 · CC0',
      link: 'https://commons.wikimedia.org/wiki/File:0051823_Major_rock_edict_of_Asoka,_Kalsi_Uttarakhand_017.jpg',
    },
    kandahar: {
      image: 'media/ashoka/kandahar.jpg',
      title: 'Greek and Aramaic at Kandahar',
      caption: 'Ashoka\'s message in two languages on one rock in Kandahar, Afghanistan: Greek letters above, Aramaic below. It was found in 1958.',
      credit: 'Photo: पाटलिपुत्र (Wikimedia Commons user) · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:AsokaKandahar.jpg',
    },
    lauriya: {
      image: 'media/ashoka/lauriya.jpg',
      title: 'The pillar at Lauriya Nandangarh',
      caption: 'In Bihar, this pillar still stands where Ashoka put it, with its lion on top. It is about 12 m tall and is one piece of stone.',
      credit: 'Photo: M. Vidyut Prakash Maurya, 2018 · CC BY 2.0',
      link: 'https://commons.wikimedia.org/wiki/File:Lauria_Nandangarh_pillar_of_Ashoka.jpg',
    },
    topra: {
      image: 'media/ashoka/topra.jpg',
      title: 'The Topra pillar in Delhi',
      caption: 'Firuz Shah Tughlaq set Ashoka\'s pillar on top of his palace, Feroz Shah Kotla, in Delhi. It has stood there for more than 650 years.',
      credit: 'Photo: IshiSenpai, 2021 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Ashoka_Pillar_at_Feroz_Shah_Kotla_-_Wide_View.jpg',
    },
    prinsep: {
      image: 'media/ashoka/prinsep.jpg',
      title: 'James Prinsep',
      caption: 'Prinsep in his chair, with copies of inscriptions in his hand and at his feet. He signed as Secretary of the Asiatic Society.',
      credit: 'Drawing: Colesworthey Grant, c. 1838 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:JamesPrinsep.jpg',
    },
    'brahmi-chart': {
      image: 'media/ashoka/brahmi-chart.jpg',
      title: "Prinsep's chart of the letters",
      caption: 'Prinsep\'s chart from 1838. The top rows are Brahmi; going down, the same letters change over the centuries until they become Devanagari.',
      credit: 'James Prinsep, 1838 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Brahmi_alphabet_and_evolution_down_to_Devanagari_by_James_Prinsep_March_1838.jpg',
    },
    'lion-capital': {
      image: 'media/ashoka/lion-capital.jpg',
      title: 'The lion capital of Sarnath',
      caption: 'Four lions back to back, and below them a horse, a bull, an elephant and a lion, each between wheels. It is in the museum at Sarnath.',
      credit: 'Photo: lisa bat, 2020 (cropped) · CC BY 2.0',
      link: 'https://commons.wikimedia.org/wiki/File:Lion_capital_of_Ashoka,_Sarnath.jpg',
    },
  },
  steps: [
    {
      id: 'chandragupta',
      year: 'c. 321 BCE',
      title: 'Chandragupta and Chanakya',
      caption:
        'About 2,300 years ago the rich kingdom of <b>Magadha</b> was ruled by the Nanda kings. A young man, ' +
        '<b>Chandragupta Maurya</b>, helped by a clever teacher, <b>Chanakya</b>, overthrew them. The <b>Mauryan ' +
        'Empire</b> began, with its capital at <b>Pataliputra</b>, today\'s Patna.',
      history: {
        year: 'bc323',
        colors: { Magadha: 'saffron', 'Empire of Alexander': 'purple' },
        names: { 'Empire of Alexander': "Alexander's empire" },
      },
      rivers: ['Ganga', 'Indus', 'Beas'],
      markers: [
        { at: 'Pataliputra', kind: 'capital', label: 'Pataliputra', side: 'below' },
        { at: 'Taxila', label: 'Taxila', side: 'left' },
        { at: [75.29, 31.52], icon: '⛺', label: "Beas: Alexander's army turns back, 326 BCE", side: 'right' },
      ],
      notes:
        'The date is uncertain: between about 324 and 321 BCE. A few years before, Alexander of Macedon had crossed ' +
        'the Indus, but his tired army refused to go further than the Beas river and turned back (326 BCE). Greek ' +
        'writers call Chandragupta "Sandrokottos". The stories about Chanakya (also called Kautilya) come from much ' +
        'later books and plays, and differ; tradition says he taught at Taxila. The Arthashastra, a book on how to run ' +
        'a kingdom, is credited to him, but many scholars think it was added to over several centuries. ' +
        'The borders here are for 323 BCE and are rough. Ask: why might a king need a clever adviser?',
    },
    {
      id: 'seleucus-and-megasthenes',
      year: 'c. 300 BCE',
      title: 'Elephants for land, and a Greek visitor',
      caption:
        'The Greek general <b>Seleucus</b>, who ruled the eastern part of Alexander\'s empire, made peace with ' +
        'Chandragupta. He gave up land in today\'s Afghanistan and got <b>500 war elephants</b>. Then he sent an ' +
        'envoy, <b>Megasthenes</b>, to Chandragupta\'s court at Pataliputra, and he wrote a book about India.',
      view: { bbox: [40, 12, 92, 40] },
      history: {
        year: 'bc200',
        colors: { 'Mauryan Empire': 'saffron', 'Seleucid Kingdom': 'teal' },
        names: { 'Seleucid Kingdom': 'Kingdom of Seleucus' },
      },
      rivers: false,
      arrows: [
        { from: 'Taxila', via: ['Kandahar'], to: 'Seleucia', color: 'saffron', token: '🐘', label: '500 elephants', curve: 0.1 },
        { from: 'Kandahar', via: ['Taxila'], to: 'Pataliputra', color: 'teal', token: '🚶', label: 'Megasthenes',
          labelAt: 0.75, delay: 1500, duration: 4000 },
      ],
      markers: [
        { at: 'Pataliputra', kind: 'capital', label: 'Pataliputra', side: 'below', media: 'kumhrar' },
        { at: 'Seleucia', kind: 'capital', label: 'Seleucia', side: 'left' },
        { at: 'Kandahar', side: 'below' },
      ],
      media: ['kumhrar'],
      notes:
        'The treaty was about 305–303 BCE. Seleucus used the elephants to win the battle of Ipsus (301 BCE) in ' +
        'today\'s Turkey. Greek writers say Megasthenes stayed with the governor of Arachosia (around Kandahar) and ' +
        'visited Chandragupta often; how long he spent in Pataliputra is not known. He wrote that Pataliputra was ' +
        'about 15 km long, with a wooden wall, 570 towers and 64 gates. His book, the Indica, is lost: we know it ' +
        'only from later Greek writers who quoted it, and some of what he wrote is wrong (he says India had no slaves, and tells of gold-digging ants). Diggers in ' +
        'Patna have found remains of the wooden wall and of a great pillared hall at Kumhrar. ' +
        'The coloured empire is from the 200 BCE borders: roughly its largest size, under Ashoka. Under Chandragupta it ' +
        'already reached from Afghanistan to Bengal; how far south is not known. ' +
        'Ask: if you were sent to live in a far-off country, what would you write home about?',
    },
    {
      id: 'ashoka-becomes-emperor',
      year: 'c. 268 BCE',
      title: 'Ashoka becomes emperor',
      caption:
        'Chandragupta\'s son <b>Bindusara</b> pushed the empire south. His son <b>Ashoka</b> had been a governor ' +
        'at <b>Ujjain</b>, and became emperor in about 268 BCE. Now one empire stretched from Afghanistan to ' +
        'Bengal, but the coast of <b>Kalinga</b> was still free.',
      view: { bbox: [60, 6, 97, 38] },
      history: { year: 'bc200', colors: { 'Mauryan Empire': 'saffron' } },
      markers: [
        { at: 'Pataliputra', kind: 'capital', label: 'Pataliputra', side: 'below' },
        { at: 'Ujjain', label: 'Ujjain: Ashoka governor', side: 'left' },
        { at: 'Shravanabelagola', icon: '⛰️', label: "Shravanabelagola: Chandragupta's last days", side: 'right' },
      ],
      labels: [
        { at: [84.6, 19.9], text: 'Kalinga', style: 'region' },
        { at: [78.4, 9.6], text: 'Tamil kingdoms', style: 'region', size: 'small' },
      ],
      notes:
        'Ashoka ruled from about 268 to 232 BCE; some books say he came to the throne in about 272 and was crowned ' +
        'four years later. Buddhist legends written centuries later say he killed many brothers to win the throne; ' +
        'historians do not trust that story. The same stories say he was governor at Ujjain (and was sent to calm ' +
        'a revolt at Taxila). In his own inscriptions he usually calls himself "Devanampiya Piyadasi", ' +
        'Beloved of the Gods, of gracious looks. Jain tradition says Chandragupta gave up his throne, became a Jain ' +
        'monk and died at Shravanabelagola in Karnataka. The far south (Cholas, Pandyas, Cheras) and Sri Lanka were ' +
        'never part of the empire: Ashoka names them as neighbours. The 200 BCE borders are rough and reach a little ' +
        'too far south.',
    },
    {
      id: 'kalinga-war',
      history: { year: 'bc200', colors: { 'Mauryan Empire': 'saffron' } },
      year: 'c. 261 BCE',
      title: 'The Kalinga war',
      caption:
        'Eight years after he was crowned, Ashoka attacked <b>Kalinga</b>, on the coast of today\'s Odisha. He won. ' +
        'But his own words say <b>100,000 people were killed</b> and 150,000 were carried away, and Ashoka was ' +
        'filled with <b>sorrow</b>.',
      view: { bbox: [77, 15, 93, 28] },
      clear: true,
      rivers: ['Ganga', 'Mahanadi'],
      arrows: [{ from: 'Pataliputra', to: 'Dhauli', color: 'red', token: '⚔️', label: 'Kalinga war', curve: 0.15 }],
      markers: [
        { at: 'Pataliputra', kind: 'capital', label: 'Pataliputra', side: 'right' },
        { at: 'Dhauli', icon: '🐘', label: 'Dhauli', side: 'right', media: 'dhauli' },
        { at: 'Jaugada', label: 'Jaugada', side: 'left' },
      ],
      media: ['dhauli'],
      labels: [{ at: [84.4, 20.6], text: 'Kalinga', style: 'region' }],
      notes:
        'The numbers come from Ashoka\'s 13th rock edict, written a few years later; they may be rounded or ' +
        'exaggerated, but they are his own words of regret, which is very rare for a king. Strangely, that edict is ' +
        'left out at Dhauli and Jaugada, in Kalinga itself: there two special edicts tell officials to treat the ' +
        'people fairly and kindly, "all men are my children". The story that the battle was fought at Dhauli, by the ' +
        'Daya river, is a later local tradition. Ask: why would the winner of a war feel sorry?',
    },
    {
      id: 'dhamma',
      year: 'c. 260 BCE',
      title: 'Dhamma: a new way to rule',
      caption:
        'After Kalinga, Ashoka followed the Buddha\'s teaching and what he called <b>dhamma</b>: be kind to people ' +
        'and animals, respect parents and teachers, and <b>respect every religion</b>. He sent messengers with ' +
        'this message as far as <b>Sri Lanka</b> and the lands of <b>five Greek kings</b>.',
      view: { bbox: [16, 4, 96, 44] },
      clear: true,
      history: { year: 'bc200', colors: { 'Mauryan Empire': 'saffron' } },
      rivers: false,
      arrows: [
        { from: 'Pataliputra', via: ['Taxila', 'Kandahar', 'Seleucia'], to: 'Antioch', color: 'saffron', token: '📜',
          label: 'messengers of dhamma', labelAt: 0.55, duration: 4000 },
        { from: 'Antioch', to: 'Alexandria', color: 'saffron', curve: 0.2, delay: 3800 },
        { from: 'Antioch', to: 'Pella', color: 'saffron', curve: 0.2, delay: 3800 },
        { from: 'Alexandria', to: 'Cyrene', color: 'saffron', curve: -0.2, delay: 4600 },
        { from: 'Pataliputra', to: 'Anuradhapura', color: 'saffron', curve: 0.2, delay: 600 },
      ],
      markers: [
        { at: 'Pataliputra', kind: 'capital', label: 'Pataliputra', side: 'right' },
        { at: 'Antioch', label: 'Antioch: Antiochus', side: 'right' },
        { at: 'Alexandria', label: 'Alexandria: Ptolemy', side: 'below' },
        { at: 'Pella', label: 'Pella: Antigonus', side: 'left' },
        { at: 'Cyrene', label: 'Cyrene: Magas', side: 'left' },
        { at: 'Anuradhapura', label: 'Sri Lanka', side: 'right' },
      ],
      notes:
        'Dhamma (Sanskrit dharma) here means good conduct, not one religion: Ashoka became a Buddhist, but he also ' +
        'gave caves to Ajivika monks and asked people to honour Brahmins and monks of every sect. His edicts say he ' +
        'had wells dug, rest-houses built and banyan and mango trees planted along roads, grew medicinal plants for ' +
        'people and animals, and cut the animals killed for the royal kitchen down to two peacocks and a deer a day, ' +
        'meaning to stop that too. The 13th rock edict names the Greek kings: Antiochus II (Syria), Ptolemy II (Egypt), ' +
        'Antigonus (Macedonia), Magas (Cyrene) and an Alexander (of Epirus or Corinth). No Greek writer mentions the ' +
        'messengers, so we do not know if they arrived. The ideas-travel map follows the mission to Sri Lanka. ' +
        'Ask: which of Ashoka\'s rules would you keep in our home?',
    },
    {
      id: 'rock-edicts',
      year: 'c. 257 BCE',
      title: 'Messages carved in rock',
      caption:
        'Ashoka had his messages carved on big <b>rocks</b> near roads and towns, to be read out to the people. ' +
        'Where they are found shows how far his empire reached: from <b>Afghanistan</b> to <b>Odisha</b>, and from ' +
        'the Himalayas to <b>Karnataka</b>.',
      view: { bbox: [60, 9, 92, 37] },
      clear: true,
      history: { year: 'bc200', colors: { 'Mauryan Empire': 'saffron' } },
      markers: [
        { at: 'Kandahar', icon: '🪨', label: 'Kandahar', side: 'left' },
        { at: 'Shahbazgarhi', icon: '🪨', label: 'Shahbazgarhi', side: 'left' },
        { at: 'Mansehra', icon: '🪨', label: 'Mansehra', side: 'right' },
        { at: 'Kalsi', icon: '🪨', label: 'Kalsi', side: 'right', media: 'kalsi' },
        { at: 'Girnar', icon: '🪨', label: 'Girnar', side: 'left' },
        { at: 'Sopara', icon: '🪨', label: 'Sopara', side: 'left' },
        { at: 'Dhauli', icon: '🪨', label: 'Dhauli', side: 'right', media: 'dhauli' },
        { at: 'Jaugada', icon: '🪨', label: 'Jaugada', side: 'right' },
        { at: 'Maski', icon: '🪨', label: 'Maski', side: 'left' },
        { at: 'Yerragudi', icon: '🪨', label: 'Yerragudi', side: 'right' },
        { at: 'Pataliputra', kind: 'capital', label: 'Pataliputra', side: 'right' },
      ],
      media: ['kalsi'],
      notes:
        'The 14 "Major Rock Edicts" were carved in about 257–256 BCE, twelve years after Ashoka was crowned; the ' +
        'shorter "Minor Rock Edicts", such as Maski, a little earlier. Only a few people could read, so officials ' +
        'read them aloud on festival days. New ones are still being found: Sannati in Karnataka was found in 1989. ' +
        'Most are near old trade roads and at the edges of the empire; the forests in the middle may hardly have ' +
        'been ruled at all. The rough 200 BCE borders stop just short of Kandahar, but the edicts there show that ' +
        'Ashoka\'s rule reached it. Ask: why carve on rock instead of writing on palm leaves?',
    },
    {
      id: 'scripts',
      year: 'c. 257 BCE',
      title: 'One message, four ways of writing',
      caption:
        'Most edicts are in <b>Prakrit</b>, the everyday language, written in the <b>Brahmi</b> script from left to ' +
        'right. In the far north-west they used <b>Kharosthi</b>, written right to left. At <b>Kandahar</b> they were ' +
        'put into <b>Greek</b> and <b>Aramaic</b>, so the people there could read them.',
      view: { bbox: [60, 18, 88, 37] },
      clear: true,
      history: { year: 'bc200', colors: { 'Mauryan Empire': 'saffron' } },
      markers: [
        { at: 'Kandahar', color: 'blue', label: 'Kandahar: Greek and Aramaic', side: 'below', media: 'kandahar' },
        { at: 'Shahbazgarhi', color: 'purple', label: 'Shahbazgarhi: Kharosthi', side: 'left' },
        { at: 'Mansehra', color: 'purple', label: 'Mansehra: Kharosthi', side: 'right' },
        { at: 'Kalsi', color: 'saffron', label: 'Kalsi: Brahmi', side: 'right' },
        { at: 'Girnar', color: 'saffron', label: 'Girnar: Brahmi', side: 'right' },
        { at: 'Pataliputra', color: 'saffron', label: 'Pataliputra: Brahmi', side: 'right' },
      ],
      media: ['kandahar'],
      notes:
        'Brahmi is the parent of almost every script used in India today (Devanagari, Bengali, Gurmukhi, Gujarati, ' +
        'Odia, Tamil, Telugu, Kannada, Malayalam) and of Sinhala, Tibetan, Thai and Khmer. Whether it was used before ' +
        'Ashoka is debated: some pottery from Sri Lanka and Tamil Nadu with Brahmi letters may be older. Kharosthi grew ' +
        'out of Aramaic, the script of the old Persian empire\'s offices, which had once ruled the north-west. At ' +
        'Kandahar the Greek text is not a word-for-word copy: it explains dhamma in words Greek readers knew. ' +
        'Ask: can you write your name with a Brahmi chart?',
    },
    {
      id: 'pillar-edicts',
      year: 'c. 243 BCE',
      title: 'Pillars of polished stone',
      caption:
        'Late in his reign Ashoka set up tall <b>stone pillars</b>, each cut from one block of sandstone, polished ' +
        'till it shone and topped with an animal. Some carry his messages. The one at <b>Lumbini</b> says Ashoka ' +
        'came to worship where the Buddha was born.',
      view: { bbox: [74, 22, 89, 31] },
      clear: true,
      history: { year: 'bc200', colors: { 'Mauryan Empire': 'saffron' } },
      rivers: ['Ganga', 'Yamuna', 'Gandak'],
      markers: [
        { at: 'Topra', icon: '🗿', label: 'Topra (now in Delhi)', side: 'right' },
        { at: 'Lauriya Nandangarh', icon: '🦁', label: 'Lauriya Nandangarh', side: 'left', media: 'lauriya' },
        { at: 'Rampurva', icon: '🐂', label: 'Rampurva', side: 'right' },
        { at: 'Lauriya Araraj', icon: '🗿', label: 'Lauriya Araraj', side: 'right' },
        { at: 'Lumbini', icon: '🗿', label: 'Lumbini', side: 'above' },
        { at: 'Sarnath', icon: '🦁', label: 'Sarnath', side: 'left', media: 'lion-capital' },
        { at: 'Sanchi', icon: '🦁', label: 'Sanchi', side: 'right' },
        { at: 'Chunar', icon: '⛏️', label: 'Chunar: the stone', side: 'below' },
        { at: 'Pataliputra', kind: 'capital', label: 'Pataliputra', side: 'below' },
      ],
      media: ['lauriya'],
      notes:
        'The seven "Pillar Edicts" date from about 243–242 BCE, 26–27 years after Ashoka was crowned; only the ' +
        'Delhi-Topra pillar has all seven. The pillars are about 12–15 m tall and the biggest weigh about 50 tonnes. ' +
        'Most of the stone came from the Chunar quarries near Varanasi; nobody knows exactly how it was moved or how ' +
        'it was polished so finely. The Lumbini pillar says Ashoka came there in his 20th year (about 249 BCE) and ' +
        'lowered the village\'s tax to one-eighth. At Lauriya Nandangarh the lion is still on top. Some scholars think ' +
        'a few pillars are older than Ashoka and he only had words added. ' +
        'Ask: how would you move a 50-tonne pillar without lorries? (Rivers, rafts, rollers, elephants.)',
    },
    {
      id: 'empire-breaks-up',
      year: 'c. 185 BCE',
      title: 'The empire breaks up',
      caption:
        'Ashoka died in about <b>232 BCE</b>. The kings after him were weaker, and parts of the empire broke away. ' +
        'In about <b>185 BCE</b> the last Mauryan king was killed by his own general, <b>Pushyamitra Shunga</b>.',
      view: { bbox: [60, 8, 97, 38] },
      clear: true,
      history: {
        year: 'bc200',
        colors: { 'Mauryan Empire': 'grey', Bactria: 'purple' },
        names: { 'Mauryan Empire': 'Mauryan lands', Bactria: 'Bactria (Greek kings)' },
      },
      markers: [{ at: 'Pataliputra', kind: 'capital', label: 'Pataliputra: the Shungas', side: 'below' }],
      labels: [
        { at: [71.5, 32.2], text: 'Indo-Greeks', style: 'region' },
        { at: [85, 20.4], text: 'Kalinga', style: 'region' },
        { at: [76.5, 18.2], text: 'Satavahanas', style: 'region' },
      ],
      notes:
        'The empire lasted about 137 years. After Ashoka it may have been split between his heirs; the dates and names ' +
        'of the later kings differ from book to book. Greek kings from Bactria moved into the north-west from about ' +
        '180 BCE; Kalinga became strong again under Kharavela (2nd or 1st century BCE); the Satavahanas rose in ' +
        'the Deccan (when exactly is debated). The 200 BCE borders still show one big empire, which is too generous: ' +
        'by then it was already much smaller. Ask: why do big empires often break up after a strong ruler? ' +
        '(Compare the Mughals after Aurangzeb.)',
    },
    {
      id: 'script-forgotten',
      year: 'c. 1356',
      title: 'Nobody can read the words',
      caption:
        'Over the centuries the letters slowly changed shape, and people forgot how to read <b>Brahmi</b>. ' +
        'Sultan <b>Firuz Shah Tughlaq</b> had an Ashoka pillar carried from <b>Topra</b> to his new city in ' +
        '<b>Delhi</b>, but no one could read its words.',
      view: { bbox: [74.5, 26.5, 80.5, 31.5] },
      clear: true,
      history: null,
      showStates: true,
      rivers: ['Yamuna'],
      arrows: [{ from: 'Topra', to: 'Delhi', color: 'brown', token: '🛶', label: 'down the Yamuna', curve: -0.15 }],
      markers: [
        { at: 'Topra', label: 'Topra', side: 'right' },
        { at: 'Delhi', label: 'Feroz Shah Kotla, Delhi', side: 'left', media: 'topra' },
      ],
      media: ['topra'],
      notes:
        'Firuz Shah\'s court historian describes it: the pillar was wrapped in silk-cotton and reeds, pulled on a cart ' +
        'with 42 wheels by thousands of men, and floated down the Yamuna on boats. It still stands on top of his ' +
        'palace, Feroz Shah Kotla. He moved a second pillar from Meerut too. Brahmi had not vanished: it had slowly ' +
        'turned into newer scripts, so the old letters no longer looked familiar. The year is given as 1356 or a ' +
        'little later. Ask: how do our letters today look different from old handwriting?',
    },
    {
      id: 'prinsep-reads-brahmi',
      year: 1837,
      title: 'James Prinsep reads Brahmi',
      caption:
        'In <b>Calcutta</b> (Kolkata), <b>James Prinsep</b>, who worked at the mint, collected copies of old ' +
        'inscriptions from all over India. Short notes on the railings at <b>Sanchi</b> gave him the clue, and in ' +
        '<b>1837</b> he could read Brahmi. The pillars spoke again: "<b>Devanampiya Piyadasi</b>", the Beloved of ' +
        'the Gods.',
      view: { bbox: [66, 12, 92, 32] },
      clear: true,
      history: null,
      showStates: false,
      rivers: false,
      arrows: [
        { from: 'Delhi', to: 'Kolkata', color: 'blue', token: '📜', curve: -0.15, dash: true },
        { from: 'Sanchi', to: 'Kolkata', color: 'blue', token: '📜', curve: 0.05, dash: true, delay: 600 },
        { from: 'Girnar', to: 'Kolkata', color: 'blue', token: '📜', curve: 0.2, dash: true, delay: 1200 },
        { from: 'Dhauli', to: 'Kolkata', color: 'blue', token: '📜', curve: 0.2, dash: true, delay: 1800 },
      ],
      markers: [
        { at: 'Kolkata', kind: 'city', label: 'Calcutta: Prinsep', side: 'right', media: 'prinsep' },
        { at: 'Sanchi', label: 'Sanchi: the clue', side: 'below' },
        { at: 'Delhi', label: 'Delhi pillar', side: 'left' },
        { at: 'Girnar', label: 'Girnar', side: 'left' },
        { at: 'Dhauli', label: 'Dhauli', side: 'below' },
        { at: 'Maski', label: 'Maski: "Ashoka" found, 1915', side: 'right' },
      ],
      media: ['prinsep', 'brahmi-chart'],
      notes:
        'Prinsep was the assay master at the Calcutta Mint and secretary of the Asiatic Society. Many short Sanchi ' +
        'inscriptions ended with the same two letters; he guessed they meant "danam", a gift, and the rest followed. ' +
        'He built on the work of others, and in 1838 he and others also read Kharosthi, using coins with Greek on one ' +
        'side. But who was Piyadasi? A Sri Lankan chronicle, translated by George Turnour, gave Piyadasi as a name ' +
        'of Ashoka. Proof came only in 1915, when an edict at Maski was found that says "Devanampiya Asoka". Prinsep ' +
        'died in 1840, aged 40; Prinsep Ghat in Kolkata is named after him. Ask: how is reading a lost script like ' +
        'solving a puzzle?',
    },
    {
      id: 'lion-capital',
      year: 1950,
      title: 'From Sarnath to the flag',
      caption:
        'At <b>Sarnath</b>, where the Buddha first taught, Ashoka\'s pillar was topped by <b>four lions</b> back to ' +
        'back, above a <b>wheel</b> with 24 spokes. When India became a republic on <b>26 January 1950</b>, the lions ' +
        'became its <b>national emblem</b>. The wheel was already on the flag, since 1947.',
      view: { bbox: [66, 6, 98, 37] },
      clear: true,
      history: null,
      borders: true,
      countries: { India: 'saffron' },
      highlightLabels: false,
      markers: [{ at: 'Sarnath', icon: '🦁', label: 'Sarnath', side: 'right', media: 'lion-capital' }],
      media: ['lion-capital'],
      notes:
        'The lion capital was dug up at Sarnath in 1905 and is in the Sarnath Museum. The animals round its side are ' +
        'an elephant, a bull, a horse and a lion, with a wheel between each; a big wheel once stood on the lions\' ' +
        'heads. On the emblem you see three lions (the fourth is hidden behind), and below it "Satyameva Jayate", ' +
        '"Truth alone triumphs", from the Mundaka Upanishad. The Constituent Assembly chose the flag on 22 July 1947, ' +
        'with the Ashoka Chakra in place of the spinning wheel of the older Congress flag. ' +
        'Ask: find the lions on a coin, a note or a passport at home.',
    },
  ],
});
