// How India got its states, 1947 to today. The base map has today's states, so older states are
// shown by colouring today's states that made them up; the borders are only roughly right (see notes).
Atlas.addPlaces({
  'Junagadh': [70.46, 21.52],
  'Mysuru': [76.64, 12.30],
  'Kurnool': [78.04, 15.83],
  'Shillong': [91.88, 25.58],
  'Agartala': [91.28, 23.83],
  'Aizawl': [92.72, 23.73],
  'Itanagar': [93.62, 27.08],
  'Raipur': [81.63, 21.25],
  'Dehradun': [78.03, 30.32],
});

(() => {
  // Soft colours for the states of 1956, painted onto today's states that made each one up.
  const UT = '#d9d4cc';
  const S1956 = {
    'Jammu and Kashmir': '#b9c7ec', Ladakh: '#b9c7ec',
    Punjab: '#f2c48d', Haryana: '#f2c48d', Chandigarh: '#f2c48d',
    Rajasthan: '#e9d78a',
    'Uttar Pradesh': '#a9d39e', Uttarakhand: '#a9d39e',
    Bihar: '#cdb4e0', Jharkhand: '#cdb4e0',
    'West Bengal': '#f4a7a0',
    Assam: '#9fd6cf', Meghalaya: '#9fd6cf', Nagaland: '#9fd6cf', Mizoram: '#9fd6cf', 'Arunachal Pradesh': '#9fd6cf',
    'Madhya Pradesh': '#f4a7a0', Chhattisgarh: '#f4a7a0',
    Maharashtra: '#b9c7ec', Gujarat: '#b9c7ec',
    Odisha: '#a9d39e',
    'Andhra Pradesh': '#e9d78a', Telangana: '#e9d78a',
    Karnataka: '#f2c48d',
    'Tamil Nadu': '#cdb4e0',
    Kerala: '#9fd6cf',
    Delhi: UT, 'Himachal Pradesh': UT, Manipur: UT, Tripura: UT, Lakshadweep: UT, 'Andaman and Nicobar': UT,
  };
  const after = (base, changes) => ({ ...base, ...changes });
  const S1960 = after(S1956, { Maharashtra: '#f2c48d', Gujarat: '#a9d39e' });
  const S1966 = after(S1960, { Nagaland: '#e9d78a', Haryana: '#cdb4e0', Chandigarh: UT });
  const S1972 = after(S1966, {
    'Himachal Pradesh': '#a9d39e', Meghalaya: '#f2c48d', Manipur: '#b9c7ec', Tripura: '#f2c48d',
    Mizoram: UT, 'Arunachal Pradesh': UT,
  });
  const S1975 = after(S1972, { Sikkim: '#cdb4e0', Puducherry: UT, Goa: UT, 'Dadra and Nagar Haveli and Daman and Diu': UT });
  const S1987 = after(S1975, { Mizoram: '#e9d78a', 'Arunachal Pradesh': '#e9d78a', Goa: '#e9d78a' });

  // Today: 28 states in one colour, 8 union territories in another.
  const UTS_TODAY = ['Andaman and Nicobar', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi',
    'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'];
  const TODAY = {};
  for (const n of Object.keys(S1987)) TODAY[n] = '#f2c48d';
  for (const n of ['Chhattisgarh', 'Uttarakhand', 'Jharkhand', 'Telangana']) TODAY[n] = '#f2c48d';
  for (const n of UTS_TODAY) TODAY[n] = 'blue';

  const INDIA = { bbox: [66, 6, 98, 37.5] };

  Atlas.addScenario({
    id: 'making-of-states',
    title: 'How India got its states',
    group: 'India',
    color: 'teal',
    description: 'From 1947\'s provinces and 560 princely states to the 28 states and 8 union territories of today.',
    projection: 'equalEarth',
    center: 80,
    view: INDIA,
    // Pictures. Credits and sources: media/making-of-states/CREDITS.md
    media: {
      patel: {
        image: 'media/making-of-states/patel.jpg',
        title: 'Sardar Vallabhbhai Patel',
        caption: "India's first Deputy Prime Minister and Home Minister. He led the work of bringing the princely states into India.",
        credit: 'Government of India, c. 1949 · Public domain',
        link: 'https://commons.wikimedia.org/wiki/File:Sardar_patel_(cropped).jpg',
      },
      accession: {
        image: 'media/making-of-states/accession-jk.jpg',
        title: 'An Instrument of Accession',
        caption: 'The one signed for Jammu and Kashmir by Maharaja Hari Singh in October 1947. The rulers of the other princely states signed forms like this.',
        credit: '1947, copy from the National Archives of India · Public domain',
        link: 'https://commons.wikimedia.org/wiki/File:Instrument_of_Accession_and_Standstill_Agreement_of_Jammu_and_Kashmir_to_Dominion_of_India.pdf',
      },
      constitution: {
        image: 'media/making-of-states/constitution.jpg',
        title: 'The Constitution of India',
        caption: 'The Preamble, its first page. It was written out by hand by Prem Behari Narain Raizada and decorated by Beohar Rammanohar Sinha. Can you find the animals in the border?',
        credit: 'Beohar Rammanohar Sinha and Prem Behari Narain Raizada, 1949 · Public domain',
        link: 'https://commons.wikimedia.org/wiki/File:Constitution_of_India.jpg',
      },
      sriramulu: {
        image: 'media/making-of-states/sriramulu.jpg',
        title: 'Potti Sriramulu',
        caption: 'He fasted for a Telugu-speaking state and died in December 1952. In Andhra Pradesh he is remembered as Amarajeevi, "the immortal one".',
        credit: 'Unknown photographer · Public domain',
        link: 'https://commons.wikimedia.org/wiki/File:Potti_Sreeramulu.png',
      },
      hutatma: {
        image: 'media/making-of-states/hutatma.jpg',
        title: 'Hutatma Chowk, Mumbai',
        caption: 'A memorial to the people who died in the protests for Samyukta Maharashtra: one Marathi-speaking state, with Bombay as its capital.',
        credit: 'Photo: AroundTheGlobe · CC0',
        link: 'https://commons.wikimedia.org/wiki/File:Maharashtra_State_memorial_at_Hutatma_Chowk.jpg',
      },
      chandigarh: {
        image: 'media/making-of-states/chandigarh.jpg',
        title: "Chandigarh's Palace of Assembly",
        caption: 'Designed by the architect Le Corbusier. Both Punjab and Haryana hold their state assemblies in this one building.',
        credit: 'Photo: UnpetitproleX, 2021 · CC BY-SA 4.0',
        link: 'https://commons.wikimedia.org/wiki/File:Palace_of_Assembly_Chandigarh.jpg',
      },
      sikkim: {
        image: 'media/making-of-states/sikkim-1971.jpg',
        title: 'The Chogyal of Sikkim, 1971',
        caption: "Sikkim's last king, Palden Thondup Namgyal, with Queen Hope Cooke and their daughter at a celebration in Gangtok, four years before the kingdom ended.",
        credit: 'Photo: Alice S. Kandell, 1971 · Public domain (Library of Congress)',
        link: 'https://commons.wikimedia.org/wiki/File:King_and_Queen_of_Sikkim_and_their_daughter_watch_birthday_celebrations,_Gangtok,_Sikkim_(LOC_ppmsca.30171).jpg',
      },
    },
    steps: [
      {
        id: 'india-in-1947',
        year: 1947,
        title: 'India in 1947: a patchwork',
        caption:
          'In 1947 India was a patchwork. Some parts were <b>provinces</b> ruled by the British. ' +
          'The rest was over <b>560 princely states</b>, ruled by kings, nawabs and maharajas.',
        view: INDIA,
        showStates: false,
        countries: { India: '#f6e2c4' },
        highlightLabels: false,
        markers: [
          { at: 'Srinagar', icon: '👑', label: 'Jammu and Kashmir', side: 'right' },
          { at: 'Junagadh', icon: '👑', label: 'Junagadh', side: 'left' },
          { at: 'Vadodara', icon: '👑', label: 'Baroda', side: 'above' },
          { at: 'Gwalior', icon: '👑', label: 'Gwalior', side: 'right' },
          { at: 'Bhopal', icon: '👑', label: 'Bhopal', side: 'below' },
          { at: 'Hyderabad', icon: '👑', label: 'Hyderabad', side: 'right' },
          { at: 'Mysuru', icon: '👑', label: 'Mysore', side: 'right' },
          { at: 'Thiruvananthapuram', icon: '👑', label: 'Travancore', side: 'right' },
        ],
        labels: [
          { at: [73.3, 26.6], text: 'Rajputana states', style: 'region', size: 'small' },
          { at: [80.6, 27.4], text: 'United Provinces', style: 'region', size: 'small' },
          { at: [81.0, 13.2], text: 'Madras', style: 'region', size: 'small' },
          { at: [74.6, 18.2], text: 'Bombay', style: 'region', size: 'small' },
          { at: [87.9, 23.0], text: 'West Bengal', style: 'region', size: 'small' },
        ],
        notes:
          'On 15 August 1947 British India was split into India and Pakistan. The Indian side had nine ' +
          'governors\' provinces (Madras, Bombay, the United Provinces, Bihar, the Central Provinces and Berar, ' +
          'Orissa, Assam, West Bengal and East Punjab) and a few small ones run from Delhi. The princely states ' +
          '(the count is usually given as 562 or 565) covered about two-fifths of the land. Some were huge, like ' +
          'Hyderabad and Jammu and Kashmir; some were only a few villages. The crowns mark a few big ones. ' +
          'Ask: if you were a king in 1947, what would you want before joining a new country?',
      },
      {
        id: 'princely-states-join',
        year: '1947–1949',
        title: 'Joining the princely states',
        media: ['patel', 'accession'],
        caption:
          '<b>Sardar Patel</b> and <b>V. P. Menon</b> asked the rulers to join India. Almost all signed. ' +
          '<b>Junagadh</b>, <b>Hyderabad</b> and <b>Kashmir</b> took longer.',
        clear: true,
        markers: [
          { at: 'Delhi', kind: 'capital', label: 'Delhi: Patel and Menon', side: 'right' },
          { at: 'Junagadh', icon: '👑', label: 'Junagadh: joined 1948', side: 'below' },
          { at: 'Hyderabad', icon: '👑', label: 'Hyderabad: joined 1948', side: 'right' },
          { at: 'Srinagar', icon: '👑', label: 'Jammu and Kashmir: joined Oct 1947', side: 'right' },
        ],
        notes:
          'Patel was the minister in charge of the princely states and Menon was his secretary. Each ruler signed an ' +
          '"Instrument of Accession", giving India defence, foreign affairs and communications; most then merged ' +
          'their states into India fully by 1949. Junagadh: its Nawab joined Pakistan in 1947, but most of his people ' +
          'were Hindu and the state was surrounded by India; Indian officials took over in November 1947 and a vote ' +
          'in February 1948 went almost entirely for India. Hyderabad: the Nizam wanted to stay independent; in ' +
          'September 1948 the Indian Army moved in (Operation Polo, called a "police action") and within five days ' +
          'the Nizam agreed to join. Many people died in the violence around it; the numbers are disputed. ' +
          'Jammu and Kashmir: after raiders from Pakistan invaded, Maharaja Hari Singh signed the Instrument of ' +
          'Accession on 26 October 1947 and Indian troops were flown in. India\'s official position is that the ' +
          'whole of the former state is part of India; parts of it are held by Pakistan and China, and maps made ' +
          'there draw it differently. Ask: why might a ruler have been afraid to give up his kingdom?',
      },
      {
        id: 'constitution',
        year: 1950,
        title: 'The Constitution: Parts A, B, C and D',
        media: ['constitution'],
        caption:
          'On <b>26 January 1950</b> India became a republic. Its states came in four kinds: ' +
          '<b>A</b> (old provinces, orange), <b>B</b> (princely states joined together, green), ' +
          '<b>C</b> (small states run from Delhi, blue) and <b>D</b> (the Andaman and Nicobar Islands).',
        clear: true,
        showStates: true,
        countries: null,
        highlightLabels: false,
        states: {
          'Uttar Pradesh': 'saffron', Uttarakhand: 'saffron', Bihar: 'saffron', Jharkhand: 'saffron',
          'West Bengal': 'saffron', Odisha: 'saffron', Assam: 'saffron', Meghalaya: 'saffron', Nagaland: 'saffron',
          Mizoram: 'saffron', 'Arunachal Pradesh': 'saffron', Maharashtra: 'saffron', Chhattisgarh: 'saffron',
          'Tamil Nadu': 'saffron', 'Andhra Pradesh': 'saffron', Haryana: 'saffron', Chandigarh: 'saffron',
          Lakshadweep: 'saffron',
          'Jammu and Kashmir': 'green', Ladakh: 'green', Rajasthan: 'green', Telangana: 'green', Kerala: 'green',
          Karnataka: 'green',
          Gujarat: '#c9d6a0', 'Madhya Pradesh': '#c9d6a0', Punjab: '#c9d6a0',
          Delhi: 'blue', 'Himachal Pradesh': 'blue', Manipur: 'blue', Tripura: 'blue',
          'Andaman and Nicobar': 'purple',
        },
        labels: [
          { at: [75.8, 34.0], text: 'Jammu and Kashmir', size: 'small' },
          { at: [75.9, 30.2], text: 'PEPSU', size: 'small' },
          { at: [73.6, 26.6], text: 'Rajasthan', size: 'small' },
          { at: [70.9, 21.9], text: 'Saurashtra', size: 'small' },
          { at: [76.4, 24.2], text: 'Madhya Bharat', size: 'small' },
          { at: [78.5, 17.9], text: 'Hyderabad', size: 'small' },
          { at: [76.3, 13.2], text: 'Mysore', size: 'small' },
          { at: [77.3, 9.0], text: 'Travancore-Cochin', size: 'small' },
        ],
        notes:
          'The names on the map are the eight Part B states. In 1950 there were 9 Part A states (Assam, Bihar, Bombay, ' +
          'Madhya Pradesh, Madras, Orissa, Punjab, Uttar Pradesh, West Bengal), 8 Part B, 10 Part C (Ajmer, Bhopal, ' +
          'Bilaspur, Coorg, Delhi, Himachal Pradesh, Kutch, Manipur, Tripura, Vindhya Pradesh) and one Part D. ' +
          'The colours are painted on today\'s states, so they are rough: pale green states (Gujarat, Madhya Pradesh, ' +
          'Punjab) were a mix of A, B and C, and Karnataka and Kerala each had a piece of Part A Madras or Bombay. ' +
          'Goa, Puducherry, Dadra and Nagar Haveli, Daman and Diu were still Portuguese or French, and Sikkim was a ' +
          'separate kingdom under India\'s protection. The far north-east (then the North-East Frontier Agency) ' +
          'was run for Delhi by the governor of Assam. Ask: why might it be unfair for states to be of different kinds?',
      },
      {
        id: 'andhra-state',
        year: '1952–1953',
        title: 'Potti Sriramulu and Andhra State',
        media: ['sriramulu'],
        caption:
          'Telugu speakers wanted a state of their own. <b>Potti Sriramulu</b> fasted for it in Madras and died after ' +
          'almost two months. In <b>1953</b> the new <b>Andhra State</b> was made, with its capital at Kurnool.',
        clear: true,
        view: { bbox: [72, 7.5, 86, 21] },
        states: { 'Andhra Pradesh': 'saffron', 'Tamil Nadu': '#cdb4e0', Telangana: '#a9d39e' },
        markers: [
          { at: 'Chennai', kind: 'city', label: 'Madras: the fast', side: 'right' },
          { at: 'Kurnool', kind: 'capital', label: 'Kurnool', side: 'left' },
        ],
        labels: [
          { at: [80.6, 15.6], text: 'Andhra State 1953', color: 'saffron' },
          { at: [78.6, 11.2], text: 'Madras State', size: 'small' },
          { at: [78.7, 18.2], text: 'Hyderabad State', size: 'small' },
        ],
        notes:
          'Potti Sriramulu, a follower of Gandhi, began his fast on 19 October 1952 and died on 15 December 1952 ' +
          '(about 58 days; accounts count it slightly differently). ' +
          'Riots followed, and a few days later Prime Minister Nehru announced the new state. Andhra State was made on ' +
          '1 October 1953 from the Telugu-speaking north of Madras State (today\'s coastal Andhra and Rayalaseema). ' +
          'Its shape was close to today\'s Andhra Pradesh. Hyderabad State (in green) also had many Telugu speakers. ' +
          'Ask: why do people care so much about the language their state works in?',
      },
      {
        id: 'by-language',
        year: 1956,
        title: 'States drawn by language',
        caption:
          'A commission travelled the country and listened to people. In <b>1956</b> the <b>States Reorganisation Act</b> ' +
          'redrew the map, mostly by <b>language</b>: 14 states and 6 union territories.',
        clear: true,
        view: INDIA,
        states: S1956,
        labels: [
          { at: [75.8, 34.0], text: 'Jammu and Kashmir', size: 'small' },
          { at: [75.6, 30.3], text: 'Punjab', size: 'small' },
          { at: [73.6, 26.6], text: 'Rajasthan', size: 'small' },
          { at: [80.4, 27.0], text: 'Uttar Pradesh', size: 'small' },
          { at: [85.6, 24.6], text: 'Bihar', size: 'small' },
          { at: [87.9, 23.2], text: 'W. Bengal', size: 'small' },
          { at: [93.0, 26.6], text: 'Assam', size: 'small' },
          { at: [79.6, 22.8], text: 'Madhya Pradesh', size: 'small' },
          { at: [74.3, 20.6], text: 'Bombay', size: 'small' },
          { at: [84.3, 20.4], text: 'Orissa', size: 'small' },
          { at: [79.3, 16.6], text: 'Andhra Pradesh', size: 'small' },
          { at: [75.9, 14.6], text: 'Mysore', size: 'small' },
          { at: [78.4, 11.0], text: 'Madras', size: 'small' },
          { at: [76.0, 9.6], text: 'Kerala', size: 'small' },
        ],
        notes:
          'The States Reorganisation Commission (Fazl Ali, K. M. Panikkar and H. N. Kunzru) reported in 1955; the ' +
          'new states began on 1 November 1956. Andhra joined the Telugu part of Hyderabad to make Andhra Pradesh; ' +
          'Kerala joined Travancore-Cochin and Malabar; Mysore gathered Kannada speakers from four states. ' +
          'It was not all by language: Bombay stayed a state of Marathi and Gujarati speakers, and Punjab was not ' +
          'divided. Grey: the union territories (Delhi, Himachal Pradesh, Manipur, Tripura, the Andamans, the ' +
          'Laccadive islands). The colours are painted on today\'s states, so some borders, such as Himachal\'s, are rough. ' +
          'Ask: which 1956 state became the most states today?',
      },
      {
        id: 'bombay-splits',
        year: 1960,
        title: 'Bombay splits in two',
        media: ['hutatma'],
        caption:
          'Marathi and Gujarati speakers both marched for their own states. On <b>1 May 1960</b> Bombay State split into ' +
          '<b>Maharashtra</b> and <b>Gujarat</b>.',
        clear: true,
        states: S1960,
        stateLabels: ['Maharashtra', 'Gujarat'],
        markers: [
          { at: 'Mumbai', kind: 'capital', label: 'Bombay', side: 'left', media: 'hutatma' },
          { at: 'Ahmedabad', kind: 'capital', label: 'Ahmedabad', side: 'left' },
        ],
        notes:
          'The Samyukta Maharashtra and Mahagujarat movements had protests and some deaths in 1956–60. Bombay city, ' +
          'which both wanted, went to Maharashtra; Gujarat\'s capital was Ahmedabad until Gandhinagar was ready (1970). ' +
          '1 May is still Maharashtra Day and Gujarat Day. In December 1961 India took Goa, Daman and Diu from ' +
          'Portugal, and in 1962 Puducherry was formally handed over by France. Ask: why did both sides want Bombay city?',
      },
      {
        id: 'punjab-haryana',
        year: 1966,
        title: 'Punjab, Haryana and Himachal',
        media: ['chandigarh'],
        caption:
          'In <b>1966</b> Punjab was split by language: <b>Punjabi</b>-speaking Punjab, <b>Hindi</b>-speaking ' +
          '<b>Haryana</b>, and hill areas that went to <b>Himachal Pradesh</b>. Chandigarh became the capital of both.',
        clear: true,
        view: { bbox: [72, 26.5, 81, 34] },
        states: after(S1966, { Punjab: 'saffron', Haryana: 'green', 'Himachal Pradesh': 'teal', Chandigarh: 'blue' }),
        stateLabels: ['Punjab', 'Haryana', 'Himachal Pradesh'],
        markers: [{ at: 'Chandigarh', kind: 'capital', label: 'Chandigarh', side: 'left', media: 'chandigarh' }],
        notes:
          'The Punjab Reorganisation Act took effect on 1 November 1966, after a long Punjabi Suba movement. ' +
          'Chandigarh became a union territory and the capital of both states, as it still is. Himachal Pradesh grew ' +
          'with Kangra, Kullu and Shimla, and became a full state in 1971. Punjab had already been split once, in ' +
          '1947, between India and Pakistan. Ask: how can one city be the capital of two states?',
      },
      {
        id: 'north-east',
        year: '1963–1972',
        title: 'New states in the north-east',
        caption:
          '<b>Nagaland</b> became a state in <b>1963</b>. In <b>1972</b> <b>Meghalaya</b>, <b>Manipur</b> and ' +
          '<b>Tripura</b> became states too. Mizoram and Arunachal Pradesh became union territories.',
        clear: true,
        view: { bbox: [88.5, 21, 97.5, 29.5] },
        states: after(S1972, { Nagaland: 'saffron', Meghalaya: 'red', Manipur: 'red', Tripura: 'red',
          Mizoram: '#8fb0de', 'Arunachal Pradesh': '#8fb0de' }),
        stateLabels: ['Assam', 'Nagaland', 'Meghalaya', 'Manipur', 'Tripura', 'Mizoram', 'Arunachal Pradesh'],
        markers: [
          { at: 'Kohima', kind: 'capital', label: 'Kohima 1963', side: 'right' },
          { at: 'Shillong', kind: 'capital', label: 'Shillong', side: 'below' },
          { at: 'Imphal', kind: 'capital', label: 'Imphal', side: 'right' },
          { at: 'Agartala', kind: 'capital', label: 'Agartala', side: 'left' },
        ],
        notes:
          'Most of the north-east had been one big Assam, with Manipur and Tripura (former princely states) as union ' +
          'territories. Nagaland was carved out of Assam on 1 December 1963, after years of conflict and an agreement ' +
          'with Naga leaders. The North-Eastern Areas (Reorganisation) Act made Meghalaya, Manipur and Tripura states on ' +
          '21 January 1972; Meghalaya had been a self-governing part of Assam since 1970. Shillong had been Assam\'s ' +
          'capital too; Assam later moved its capital to Dispur. Ask: why would hill peoples with their own languages ' +
          'want their own states?',
      },
      {
        id: 'sikkim-joins-india',
        year: 1975,
        title: 'Sikkim joins India',
        media: ['sikkim'],
        caption:
          '<b>Sikkim</b> was a small kingdom in the Himalayas, under India\'s protection. In <b>1975</b> its people voted ' +
          'to end the kingdom, and Sikkim became India\'s <b>22nd state</b>.',
        clear: true,
        view: { bbox: [84.5, 24.5, 92.5, 30] },
        states: after(S1975, { Sikkim: 'saffron' }),
        stateLabels: ['Sikkim', 'West Bengal'],
        countryLabels: ['Nepal', 'Bhutan', 'China'],
        markers: [{ at: 'Gangtok', kind: 'capital', label: 'Gangtok', side: 'right', media: 'sikkim' }],
        notes:
          'Sikkim was ruled by a king, the Chogyal, and was an Indian protectorate from 1950. After protests against ' +
          'the king, a referendum in April 1975 voted to abolish the monarchy and join India, and Sikkim became a state ' +
          'on 16 May 1975. Some people in Sikkim and abroad criticised how quickly it happened. ' +
          'Ask: Sikkim touches three countries. Which?',
      },
      {
        id: 'mizoram-arunachal-goa',
        year: 1987,
        title: '1987: Mizoram, Arunachal and Goa',
        caption:
          'In <b>1987</b> three union territories became states: <b>Mizoram</b> and <b>Arunachal Pradesh</b> in the ' +
          'north-east, and <b>Goa</b> on the west coast.',
        clear: true,
        view: INDIA,
        countryLabels: false,
        states: after(S1987, { Mizoram: 'saffron', 'Arunachal Pradesh': 'saffron', Goa: 'saffron' }),
        stateLabels: ['Mizoram', 'Arunachal Pradesh', 'Goa'],
        markers: [
          { at: 'Aizawl', kind: 'capital', label: 'Aizawl', side: 'below' },
          { at: 'Itanagar', kind: 'capital', label: 'Itanagar', side: 'above' },
          { at: 'Panaji', kind: 'capital', label: 'Panaji', side: 'left' },
        ],
        notes:
          'Mizoram: the Mizo Peace Accord of 1986 ended 20 years of insurgency, and Mizoram became a state on ' +
          '20 February 1987, the same day as Arunachal Pradesh (until 1972 the North-East Frontier Agency). ' +
          'Goa: Portuguese for about 450 years until December 1961; in 1967 its people voted not to join Maharashtra, ' +
          'and it became the 25th state on 30 May 1987, with Konkani as its language. Daman and Diu stayed a union ' +
          'territory. Ask: which of these three is the smallest state in India?',
      },
      {
        id: 'new-states-2000-2014',
        year: '2000–2014',
        title: 'Four new states: 2000 and 2014',
        caption:
          'In <b>2000</b> three big states were split: <b>Chhattisgarh</b>, <b>Uttarakhand</b> and <b>Jharkhand</b>. ' +
          'In <b>2014</b> <b>Telangana</b> split from Andhra Pradesh. This time the reason was not language.',
        clear: true,
        states: after(S1987, { Chhattisgarh: 'saffron', Uttarakhand: 'saffron', Jharkhand: 'saffron', Telangana: 'saffron' }),
        stateLabels: ['Chhattisgarh', 'Uttarakhand', 'Jharkhand', 'Telangana', 'Madhya Pradesh', 'Uttar Pradesh', 'Bihar',
          'Andhra Pradesh'],
        markers: [
          { at: 'Dehradun', kind: 'capital', label: 'Dehradun', side: 'left' },
          { at: 'Ranchi', kind: 'capital', label: 'Ranchi', side: 'right' },
          { at: 'Raipur', kind: 'capital', label: 'Raipur', side: 'below' },
          { at: 'Hyderabad', kind: 'capital', label: 'Hyderabad', side: 'left' },
        ],
        notes:
          'Each new state came out of an older one: Chhattisgarh from Madhya Pradesh (1 November 2000), Uttarakhand from ' +
          'Uttar Pradesh (9 November 2000; first called Uttaranchal, renamed in 2007) and Jharkhand from Bihar ' +
          '(15 November 2000). Hill people in Uttarakhand, and forest and tribal regions in Jharkhand and Chhattisgarh, ' +
          'felt far from their capitals and left behind. Telangana is roughly the Telugu part of the old Hyderabad State, ' +
          'joined to Andhra in 1956; a movement for a separate state ran on and off for decades and became India\'s ' +
          '29th state on 2 June 2014. Hyderabad was the shared capital of both states for ten years, until 2024. ' +
          'Ask: both Telangana and Andhra Pradesh speak Telugu, so why split? Is a smaller state easier to run?',
      },
      {
        id: 'today',
        year: 2019,
        title: 'Today: 28 states and 8 union territories',
        caption:
          'In <b>2019</b> the state of Jammu and Kashmir became two union territories: <b>Jammu and Kashmir</b> and ' +
          '<b>Ladakh</b>. Today India has <b>28 states</b> (orange) and <b>8 union territories</b> (blue).',
        clear: true,
        view: INDIA,
        states: TODAY,
        stateLabels: true,
        markers: [{ at: 'Delhi', kind: 'capital', side: 'right' }],
        notes:
          'In August 2019 Parliament ended the special status of Jammu and Kashmir under Article 370 and passed the ' +
          'Jammu and Kashmir Reorganisation Act; the two union territories began on 31 October 2019. The Supreme Court ' +
          'upheld the change in December 2023, and the government has said statehood will be restored: check the news. ' +
          'In January 2020 Dadra and Nagar Haveli and Daman and Diu were joined into one union territory, giving ' +
          'today\'s count of 8. Union territories are run more directly from Delhi; Delhi, Puducherry and Jammu and ' +
          'Kashmir also have elected assemblies. Ask: count the states that are older than you, your parents and ' +
          'your grandparents.',
      },
    ],
  });
})();
