// The road to freedom, 1857–1947: from the great uprising to independence and Partition.
// Historical borders come from data/history-modern-india.js (1880, 1938). That dataset draws British
// India as one shape, with no princely states, so the notes say where the map is rough.
// Pictures and their credits: media/freedom-struggle/CREDITS.md
Atlas.addPlaces({
  'Meerut': [77.71, 28.98],
  'Jhansi': [78.57, 25.45],
  'Barrackpore': [88.38, 22.76],
  'Chauri Chaura': [83.58, 26.64], // near Gorakhpur
  'Sabarmati Ashram': [72.58, 23.06], // Ahmedabad
  'Dandi': [72.80, 20.89],
  'Satara': [74.00, 17.68],
  'Ballia': [84.15, 25.76],
  'Tamluk': [87.92, 22.30],
  'Peshawar': [71.58, 34.01],
  'Johannesburg': [28.05, -26.20],
  'Port Blair': [92.73, 11.62], // Sri Vijaya Puram since 2024
  'Sabang': [95.32, 5.89], // Weh island, northern tip of Sumatra
  'Kiel': [10.14, 54.32],
  'Kurukshetra': [76.88, 29.97],
});

Atlas.addScenario({
  id: 'freedom-struggle',
  title: 'The road to freedom, 1857–1947',
  group: 'History',
  color: 'saffron', // this map's colour in Meanwhile lists
  description: 'From the uprising of 1857 to the Salt March, Quit India and the freedom and Partition of 1947.',
  projection: 'equalEarth',
  center: 80,
  showStates: false,
  view: { bbox: [62, 6, 100, 37] },
  media: {
    lakshmibai: {
      image: 'media/freedom-struggle/lakshmibai.jpg',
      title: 'Rani Lakshmibai of Jhansi',
      caption: 'Painted in Central India around 1860, soon after her death. She rides with a sword, a spear and a gun, the way people remembered her.',
      credit: 'Unknown Indian artist, c. 1860 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Equestrian_painting_of_Lakshmibai,_the_Rani_of_Jhansi,_Central_India,_perhaps_Jhansi,_ca.1860.jpg',
    },
    'lucknow-residency': {
      image: 'media/freedom-struggle/lucknow-residency.jpg',
      title: 'The Residency at Lucknow, 1858',
      caption: 'The British were besieged here for almost five months in 1857. Look for the holes left by cannon balls and bullets.',
      credit: 'Photo: Felice Beato, 1858 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Felice_Beato_(British,_born_Italy_-_(Ruins_of_the_Residency)_-_Google_Art_Project.jpg',
    },
    'congress-1885': {
      image: 'media/freedom-struggle/congress-1885.jpg',
      title: 'The first Indian National Congress, Bombay, 1885',
      caption: '72 delegates from all over India met in Bombay in December 1885. Can you spot any women? (The first women delegates came a few years later.)',
      credit: 'Photographer unknown, 1885 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:First_meeting_session_of_the_Indian_National_Congress_in_Bombay,_1885.jpg',
    },
    'gandhi-1906': {
      image: 'media/freedom-struggle/gandhi-1906.jpg',
      title: 'Gandhi the lawyer, South Africa, 1906',
      caption: 'Gandhi in a jacket and tie, aged about 37. Compare this with how he dressed in India later on.',
      credit: 'Photographer unknown, 1906 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Mohandas_K._Gandhi_in_South_Africa,_1906.jpg',
    },
    jallianwala: {
      image: 'media/freedom-struggle/jallianwala.jpg',
      title: 'Bullet marks at Jallianwala Bagh',
      caption: 'A wall of the garden today. The holes left by the bullets fired in 1919 are marked with white squares and kept as a memorial.',
      credit: 'Photo: Rktaxali, 2010 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:JallianWallBaghBulletMarks.JPG',
    },
    'salt-march': {
      image: 'media/freedom-struggle/salt-march.jpg',
      title: 'On the road to Dandi',
      caption: 'Gandhi (in the middle, with no shirt) leads the marchers in March 1930. They walked about 16 km a day.',
      credit: 'Photographer unknown, 1930 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Gandhi_during_the_Salt_March.jpg',
    },
    'dandi-salt': {
      image: 'media/freedom-struggle/dandi-salt.jpg',
      title: 'Picking up salt at Dandi',
      caption: 'A frame from an old filmstrip. On the morning of 6 April 1930 Gandhi bent down, picked up a lump of natural salt on the shore, and broke the salt law.',
      credit: 'Photographer unknown, 1930 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Gandhi_picking_up_salt_at_Dandi.JPG',
    },
    bose: {
      image: 'media/freedom-struggle/bose.jpg',
      title: 'Subhas Chandra Bose',
      caption: 'In the uniform of the Indian National Army, November 1943. People called him <i>Netaji</i>, "respected leader".',
      credit: 'Photographer unknown, 1943 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Subash_Chandra_Bose_standing_in_Indian_National_Army_uniform.jpg',
    },
    tryst: {
      image: 'media/freedom-struggle/tryst.jpg',
      title: '"A tryst with destiny"',
      caption: 'Jawaharlal Nehru speaks to the Constituent Assembly in Delhi at midnight, 14–15 August 1947. Spot the microphones: the speech went out on the radio.',
      credit: 'Photographer unknown, 1947 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Jawaharlal_Nehru_delivering_his_%22tryst_with_destiny%22_speech.jpg',
    },
    'refugee-train': {
      image: 'media/freedom-struggle/partition-punjab.jpg',
      title: 'A refugee train, Punjab, 1947',
      caption: 'Trains were so full that people rode on the roofs, with whatever they could carry.',
      credit: 'Photographer unknown, 1947 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Partition_of_Punjab,_India_1947.jpg',
    },
  },
  steps: [
    {
      id: 'great-uprising',
      year: 1857,
      title: 'The great uprising of 1857',
      caption:
        'Indian soldiers of the East India Company, called <b>sepoys</b>, rise up at <b>Meerut</b> and ride to Delhi. ' +
        'They ask the old Mughal emperor to lead them. The revolt spreads to <b>Kanpur</b>, <b>Lucknow</b> and ' +
        '<b>Jhansi</b>, where <b>Rani Lakshmibai</b> fights to keep her kingdom.',
      history: null,
      view: { bbox: [74, 21.5, 89.5, 30] },
      showStates: true,
      arrows: [{ from: 'Meerut', to: 'Delhi', token: '🐎', color: 'red', curve: 0.5 }],
      markers: [
        { at: 'Barrackpore', label: 'Barrackpore: Mangal Pandey, March', side: 'left' },
        { at: 'Meerut', label: 'Meerut, 10 May', side: 'right' },
        { at: 'Delhi', kind: 'capital', label: 'Delhi: Bahadur Shah Zafar', side: 'left' },
        { at: 'Kanpur', label: 'Kanpur: Nana Sahib', side: 'below' },
        { at: 'Lucknow', label: 'Lucknow: Begum Hazrat Mahal', side: 'right', media: 'lucknow-residency' },
        { at: 'Jhansi', icon: '🐎', label: 'Jhansi: Rani Lakshmibai', side: 'left', media: 'lakshmibai' },
        { at: 'Gwalior', label: 'Gwalior', side: 'left' },
      ],
      media: ['lakshmibai', 'lucknow-residency'],
      notes:
        'The spark was a rumour that the cartridges for the new Enfield rifle were greased with cow and pig fat, which ' +
        'offended both Hindu and Muslim soldiers. Behind it lay years of anger: high land taxes, and kingdoms taken over by ' +
        'the Company, such as Jhansi (1854) and Awadh (1856). The British took Delhi back in September 1857 and the fighting ' +
        'was over by 1859; both sides killed many people, and the British punishment afterwards was very harsh. Rani ' +
        'Lakshmibai died fighting near Gwalior in June 1858. Other leaders were Tantia Tope and, in Bihar, Kunwar Singh. ' +
        'Names differ: British books called it the "Mutiny"; V. D. Savarkar (1909) called it the First War of Independence; ' +
        'many historians say "the revolt" or "the uprising of 1857". Ask: why might the same event get such different names?',
    },
    {
      id: 'crown-and-congress',
      year: '1858–1885',
      when: [1858, 1885],
      title: 'The Crown, and the Congress',
      caption:
        'After 1857 the British government takes India from the Company, and <b>Queen Victoria</b> rules it from London. ' +
        'About two-fifths of the land is still ruled by Indian kings, the <b>princely states</b>. In <b>1885</b> Indians ' +
        'start the <b>Indian National Congress</b> in Bombay to speak for the country.',
      clear: true,
      view: { bbox: [62, 6, 100, 37] },
      showStates: false,
      history: { year: 1880, colors: { 'British Raj': 'pink' }, names: { 'British Raj': 'British India and the princely states' } },
      markers: [
        { at: 'Prayagraj', label: 'Allahabad: Queen\'s Proclamation, 1858', side: 'above' },
        { at: 'Mumbai', icon: '🏛️', label: 'Bombay: first Congress, 1885', side: 'left', media: 'congress-1885' },
        { at: 'Delhi', label: 'Delhi', side: 'left' },
        { at: 'Kolkata', kind: 'capital', label: 'Calcutta: the capital', side: 'right' },
      ],
      media: ['congress-1885'],
      notes:
        'The Government of India Act (August 1858) ended Company rule; the Queen\'s Proclamation was read at Allahabad on ' +
        '1 November 1858. The Governor-General became the Viceroy, and in 1877 Victoria took the title Empress of India. ' +
        'The map is rough: this dataset draws British India and the 500-plus princely states as one shape (it also takes in ' +
        'all of Burma, though the British only took Upper Burma in 1885). The princely states, like Hyderabad, Mysore and Kashmir, ' +
        'covered about 40% of the land. The first Congress met on 28–31 December 1885 with 72 delegates, presided over by ' +
        'W. C. Bonnerjee; a retired British official, A. O. Hume, helped to organise it. Dadabhai Naoroji, an early leader, ' +
        'showed how wealth was being "drained" from India to Britain. Ask: why would people from all over India want one ' +
        'meeting place?',
    },
    {
      id: 'partition-of-bengal',
      year: 1905,
      title: 'Bengal is cut in two',
      caption:
        'Lord Curzon splits the big province of <b>Bengal</b> in two. Many Bengalis see it as a way to divide and weaken ' +
        'them. They answer with <b>Swadeshi</b>: buy Indian-made things and burn British cloth.',
      clear: true,
      history: null,
      view: { bbox: [78, 18.5, 97.5, 29] },
      states: {
        'West Bengal': 'gold', Bihar: 'gold', Jharkhand: 'gold', Odisha: 'gold',
        Assam: 'teal', Meghalaya: 'teal', Tripura: 'teal', Nagaland: 'teal', Mizoram: 'teal', Manipur: 'teal',
      },
      countries: { Bangladesh: 'teal' },
      highlightLabels: false,
      showStates: true,
      labels: [
        { at: [85.6, 23.2], text: 'Bengal', style: 'region' },
        { at: [91.4, 25.6], text: 'Eastern Bengal and Assam', style: 'region' },
      ],
      markers: [
        { at: 'Kolkata', kind: 'capital', label: 'Calcutta', side: 'left' },
        { at: 'Dhaka', kind: 'capital', label: 'Dacca', side: 'right' },
      ],
      notes:
        'The partition came into force on 16 October 1905. The new eastern province had Dacca as its capital. The ' +
        'official reason was that Bengal (then also Bihar and Orissa, about 78 million people) was too big to govern; many ' +
        'saw it as "divide and rule", since the east had more Muslims and the west more Hindus. ' +
        'People tied ' +
        'rakhis on each other as a sign of unity, an idea of Rabindranath Tagore, who wrote "Amar Sonar Bangla" that year ' +
        '(today Bangladesh\'s national anthem). Leaders called Lal, Bal and Pal (Lala Lajpat Rai, Bal Gangadhar Tilak, Bipin ' +
        'Chandra Pal) spread Swadeshi beyond Bengal. In 1911 the partition was undone, and the capital moved from Calcutta to ' +
        'Delhi. The colours use today\'s state borders, so they are only rough: the real line did not follow them exactly. ' +
        'Ask: if you wanted to protest without fighting, what could you stop buying?',
    },
    {
      id: 'gandhi-in-south-africa',
      year: '1893–1915',
      when: [1893, 1915],
      title: 'Gandhi in South Africa',
      caption:
        'A young lawyer, <b>Mohandas Gandhi</b>, sails to South Africa for work. Thrown off a train because he is not white, ' +
        'he stays for 21 years to fight unfair laws, with a new way: <b>satyagraha</b>, holding on to truth without violence. ' +
        'In 1915 he comes home to India.',
      clear: true,
      history: null,
      states: null,
      countries: null,
      showStates: false,
      view: { bbox: [-20, -38, 82, 56] },
      arrows: [
        { from: 'Mumbai', via: ['Mombasa', 'Zanzibar', [41.5, -15.5], [36.6, -25.5]], to: 'Durban', label: '1893', token: '🚢', color: 'blue', labelAt: 0.3 },
        { from: 'Cape Town', via: [[-2, -15], [-20, 10], [-14, 32], [-10, 45]], to: 'London', label: '1914', color: 'grey', delay: 1500 },
        { from: 'London', via: [[-11, 43], [-10.5, 37], [-6, 35.9], [12, 37.5], [32.3, 31.4], [33.5, 27], [39, 18], [43.4, 12.6], [55, 14]], to: 'Mumbai', label: 'home, 9 January 1915', token: '🚢', color: 'saffron', delay: 3000, labelAt: 0.75 },
      ],
      markers: [
        { at: 'Durban', label: 'Durban', side: 'right' },
        { at: 'Pietermaritzburg', label: 'Pietermaritzburg: off the train', side: 'left' },
        { at: 'Johannesburg', label: 'Johannesburg', side: 'right', media: 'gandhi-1906' },
        { at: 'Mumbai', label: 'Bombay', side: 'right' },
      ],
      media: ['gandhi-1906'],
      notes:
        'Gandhi went to Durban in 1893 for an Indian merchant\'s court case. On 7 June 1893 he was put off a first-class ' +
        'carriage at Pietermaritzburg station. He started the Natal Indian Congress (1894), and in 1906 in Johannesburg he ' +
        'led Indians in refusing to obey an unfair law that made them register and carry passes: the start of satyagraha. He went to jail several times. He ' +
        'left in July 1914, stayed in London when the First World War began, and reached Bombay on 9 January 1915 (now ' +
        'Pravasi Bharatiya Divas, a day for Indians living abroad). Ask: what is brave about refusing to fight back?',
    },
    {
      id: 'champaran',
      year: 1917,
      title: 'Champaran: the indigo farmers',
      caption:
        'In <b>Champaran</b>, Bihar, farmers are forced to grow <b>indigo</b> (a blue dye) for British planters. Gandhi goes ' +
        'there to listen. Ordered to leave, he politely refuses, and the government has to give way.',
      clear: true,
      view: { bbox: [69, 19, 90, 30.5] },
      states: { Bihar: 'blue' },
      showStates: true,
      highlightLabels: false,
      arrows: [{ from: 'Patna', to: 'Motihari', color: 'blue', curve: -0.2 }],
      markers: [
        { at: 'Motihari', icon: '🌿', label: 'Champaran, April 1917', side: 'right' },
        { at: 'Patna', label: 'Patna', side: 'below' },
        { at: 'Sabarmati Ashram', icon: '🏡', label: 'Sabarmati Ashram, Ahmedabad', side: 'left' },
      ],
      notes:
        'A farmer called Raj Kumar Shukla kept asking Gandhi to come. Under the "tinkathia" system tenants had to grow ' +
        'indigo on 3 of every 20 parts of their land. Gandhi and helpers such as Rajendra Prasad (later India\'s first ' +
        'President) wrote down thousands of farmers\' stories. A law of 1918 ended the system. The same year Gandhi led ' +
        'the farmers of Kheda in Gujarat and the mill workers of Ahmedabad. His ashram moved to the banks of the Sabarmati ' +
        'in 1917. Ask: why might listening to people be a powerful first step?',
    },
    {
      id: 'jallianwala-bagh',
      year: 1919,
      title: 'Jallianwala Bagh, Amritsar',
      caption:
        'On 13 April 1919, a festival day, thousands of people gather in a walled garden in <b>Amritsar</b>. A British ' +
        'general, <b>Dyer</b>, orders his soldiers to fire on the unarmed crowd. Hundreds are killed, and all of India is ' +
        'shocked.',
      clear: true,
      states: null,
      showStates: false,
      view: { bbox: [70.5, 27, 80, 34.5] },
      history: { year: 1914, colors: { 'British Raj': 'pink' }, names: { 'British Raj': 'British India' } },
      labels: [{ at: [73.4, 30.6], text: 'Punjab', style: 'region' }],
      markers: [
        { at: 'Amritsar', icon: '🕯️', label: 'Amritsar: Jallianwala Bagh', side: 'right', media: 'jallianwala' },
        { at: 'Lahore', label: 'Lahore', side: 'left' },
        { at: 'Delhi', label: 'Delhi', side: 'right' },
      ],
      media: ['jallianwala'],
      notes:
        'People had come for Baisakhi, and some to protest peacefully against the Rowlatt Act, a law that let the ' +
        'government jail people without trial. The garden had walls all round and only a few narrow ways out. The official count was 379 dead; Indian ' +
        'estimates were about 1,000, with many more wounded. Rabindranath Tagore gave back his British knighthood in protest. ' +
        'The garden is now a memorial; bullet marks can still be seen on its walls. This is a hard story: let the children ' +
        'ask questions, and talk about how it changed many people\'s minds about British rule. Ask: why did this make even ' +
        'people who had trusted the British want freedom?',
    },
    {
      id: 'non-cooperation',
      history: { year: 1914, colors: { 'British Raj': 'pink' }, names: { 'British Raj': 'British India' } },
      year: '1920–1922',
      title: 'Non-cooperation',
      caption:
        'Gandhi asks Indians to stop helping the British rule them: leave British schools, courts and jobs, and <b>spin ' +
        'your own cloth</b>. Millions join in. When a crowd at <b>Chauri Chaura</b> turns violent in 1922, Gandhi calls it off.',
      clear: true,
      view: { bbox: [64, 7, 97, 36] },
      markers: [
        { at: 'Nagpur', label: 'Nagpur: Congress agrees, 1920', side: 'right' },
        { at: 'Mumbai', icon: '🔥', label: 'Bombay: foreign cloth burned, 1921', side: 'left' },
        { at: 'Chauri Chaura', icon: '⛔', label: 'Chauri Chaura, 1922', side: 'right' },
      ],
      notes:
        'Congress approved non-cooperation in 1920 (Calcutta in September, Nagpur in December). It joined hands with the ' +
        'Khilafat movement of Indian Muslims, so Hindus and Muslims protested together. The charkha (spinning wheel) and ' +
        'khadi became symbols of freedom. On 5 February 1922 a crowd at Chauri Chaura set fire to a police station and ' +
        '22 policemen died; Gandhi stopped the movement, saying people were not yet ready for non-violence. Some leaders ' +
        'were unhappy with that. The borders shown are from the 1914 dataset, with the princely states not drawn ' +
        'separately. Ask: was Gandhi right to stop?',
    },
    {
      id: 'salt-march',
      year: 1930,
      title: 'The Salt March',
      caption:
        'British law says only the government may make <b>salt</b>, and everyone pays a tax on it. Gandhi walks from ' +
        '<b>Sabarmati Ashram</b> to the sea at <b>Dandi</b>: about <b>385 km in 24 days</b>. There he picks up a lump of ' +
        'natural salt, breaking the law, and the whole world watches.',
      clear: true,
      history: null,
      showStates: true,
      view: { bbox: [71.2, 20.4, 74.4, 23.5] },
      arrows: [
        {
          from: 'Sabarmati Ashram',
          // Ahmedabad → Nadiad → Anand → Borsad → Jambusar → across the Narmada → Ankleshwar → Surat → Navsari → Dandi
          via: [[72.86, 22.69], [72.95, 22.56], [72.90, 22.41], [72.81, 22.05], [73.00, 21.63], 'Surat', [72.92, 20.95]],
          to: 'Dandi',
          label: '12 March – 6 April 1930',
          token: '🚶',
          color: 'saffron',
          width: 5,
          curve: 0,
          duration: 6000,
          labelAt: 0.35,
        },
      ],
      markers: [
        { at: 'Sabarmati Ashram', icon: '🏡', label: 'Sabarmati Ashram', side: 'left' },
        { at: [72.86, 22.69], label: 'Nadiad', side: 'right' },
        { at: [72.81, 22.05], label: 'Jambusar', side: 'left' },
        { at: 'Surat', side: 'right' },
        { at: 'Dandi', icon: '🧂', label: 'Dandi, 6 April', side: 'left', media: 'dandi-salt' },
      ],
      media: ['salt-march', 'dandi-salt'],
      notes:
        'Gandhi, aged 60, set out with 78 chosen marchers (the youngest was 16), and crowds joined along the way. At Dandi ' +
        'on the morning of 6 April he picked up salt left by the sea. Across India people made salt, and tens of thousands ' +
        'were jailed, Gandhi too (in May). At the Dharasana salt works nearby, marchers led by Sarojini Naidu were beaten but ' +
        'did not hit back, and a US reporter told the world. The route on the map is simplified through a few of the ' +
        'towns it passed. Ask: why was salt such a clever thing to protest about? (Everyone needs it, rich or poor.)',
    },
    {
      id: 'quit-india',
      year: 1942,
      title: 'Quit India',
      caption:
        'In the middle of the Second World War, Congress tells the British: <b>Quit India</b>! Gandhi\'s words are ' +
        '"<b>Do or die</b>." The next morning the leaders are jailed, but people all over India go on protesting.',
      clear: true,
      showStates: false,
      view: { bbox: [64, 7, 97, 36] },
      history: { year: 1938, colors: { 'British Raj': 'pink' }, names: { 'British Raj': 'British India' } },
      markers: [
        { at: 'Mumbai', icon: '📣', label: 'Bombay, 8 August', side: 'left' },
        { at: 'Pune', label: 'Pune: Gandhi held at the Aga Khan Palace', side: 'right' },
        { at: 'Satara', label: 'Satara', side: 'right' },
        { at: 'Ballia', label: 'Ballia', side: 'right' },
        { at: 'Tamluk', label: 'Tamluk', side: 'right' },
      ],
      notes:
        'The resolution was passed at Gowalia Tank Maidan in Bombay (now August Kranti Maidan) on 8 August 1942. Gandhi, ' +
        'Nehru, Patel, Maulana Azad and others were arrested on 9 August. Younger leaders such as Aruna Asaf Ali, who ' +
        'raised the flag at the meeting ground, and Jayaprakash Narayan carried on; Usha Mehta ran a secret radio. In ' +
        'Ballia, Satara and Tamluk people set up their own governments for a while. Some protests turned violent, and ' +
        'about 100,000 people were arrested. Gandhi\'s wife Kasturba died in prison at the Aga Khan Palace in 1944. ' +
        'The 1938 dataset still includes Burma in British India, though it was separated in 1937. ' +
        'Ask: why might the British have found 1942 a hard time to let go?',
    },
    {
      id: 'bose-and-the-ina',
      year: '1941–1945',
      when: [1941, 1945],
      title: 'Subhas Chandra Bose and the INA',
      caption:
        '<b>Subhas Chandra Bose</b> believes India must fight for freedom. He escapes from Calcutta to Germany, then goes ' +
        'by submarine to Asia. There he leads the <b>Indian National Army</b>, which marches with Japan towards India: ' +
        '"<b>Delhi chalo!</b>"',
      clear: true,
      history: null,
      view: { bbox: [0, -40, 112, 58] },
      arrows: [
        { from: 'Kolkata', via: ['Peshawar', 'Kabul', 'Samarkand', 'Moscow'], to: 'Berlin', label: '1941', color: 'grey', dash: true },
        { from: 'Kiel', via: [[3, 59], [-15, 50], [-22, 15], [-8, -15], [15, -40], [52, -32], [80, -8]], to: 'Sabang', label: 'by submarine, 1943', token: '🚢', color: 'blue', delay: 1500, labelAt: 0.82 },
        { from: 'Sabang', to: 'Singapore', color: 'blue', delay: 4500 },
        { from: 'Singapore', via: ['Yangon'], to: 'Imphal', label: '1944', token: '🥾', color: 'green', delay: 5500 },
      ],
      markers: [
        { at: 'Berlin', label: 'Berlin', side: 'right' },
        { at: 'Singapore', icon: '🚩', label: 'Singapore: Azad Hind, 1943', side: 'below', media: 'bose' },
        { at: 'Port Blair', label: 'Port Blair', side: 'left' },
        { at: 'Imphal', icon: '⚔️', label: 'Imphal and Kohima, 1944', side: 'right' },
      ],
      media: ['bose'],
      notes:
        'Bose was Congress president in 1938 and 1939 but disagreed with Gandhi about non-violence. In January 1941 he ' +
        'slipped out of house arrest in Calcutta in disguise and reached Berlin through Kabul and Moscow. In 1943 a German ' +
        'submarine took him round Africa; south of Madagascar he moved to a Japanese one. In Singapore he took charge of ' +
        'the INA, set up the Azad Hind government (21 October 1943), and raised its flag at Port Blair. The INA included ' +
        'a women\'s regiment named after Rani Lakshmibai, led by Lakshmi Sahgal. The attack on Imphal and Kohima in 1944 ' +
        'failed. Bose is believed to have died after a plane crash in Taiwan on 18 August 1945; some people still doubt ' +
        'it, and Indian inquiries have disagreed. The trials of INA officers at the Red Fort (1945–46) stirred the whole ' +
        'country. Ask: Gandhi and Bose wanted the same thing. How were their ways different?',
    },
    {
      id: 'freedom-at-midnight',
      year: 1947,
      title: 'Freedom at midnight',
      caption:
        'At midnight on <b>15 August 1947</b> India becomes free. Jawaharlal Nehru, the first Prime Minister, says India ' +
        'will "awake to life and freedom". But British India is split in two: a new country, <b>Pakistan</b>, is born ' +
        'on 14 August, in two parts, west and east.',
      clear: true,
      history: null,
      view: { bbox: [60, 6, 100, 37] },
      countries: { India: 'saffron', Pakistan: 'green', Bangladesh: 'green' },
      highlightLabels: false,
      labels: [
        { at: [79, 22.5], text: 'India', style: 'region' },
        { at: [68.5, 28.5], text: 'Pakistan', style: 'region' },
        { at: [90.3, 24.2], text: 'East Pakistan', style: 'region', size: 'small' },
      ],
      markers: [
        { at: 'Delhi', kind: 'capital', label: 'Delhi', side: 'left', media: 'tryst' },
        { at: 'Karachi', kind: 'capital', label: 'Karachi', side: 'left' },
        { at: 'Kolkata', label: 'Calcutta: Gandhi works for peace', side: 'left' },
      ],
      media: ['tryst'],
      notes:
        'Nehru gave his "Tryst with Destiny" speech in the Constituent Assembly just before midnight. Pakistan became ' +
        'independent on 14 August, with Muhammad Ali Jinnah as its leader and Karachi as its first capital. The plan to ' +
        'divide was announced on 3 June 1947; the Muslim League had asked for a separate country for Muslims since 1940, ' +
        'and the talks between leaders had failed. The exact border, drawn by Cyril Radcliffe, was only made public on ' +
        '17 August. Gandhi did not celebrate: he was in Calcutta, fasting and praying for peace. More than 500 princely ' +
        'states then had to choose a country; Jammu and Kashmir joined India in October 1947. The map shows today\'s ' +
        'borders as India draws them. East Pakistan became Bangladesh in 1971. Ask: why do you think Gandhi did not ' +
        'celebrate?',
    },
    {
      id: 'partition',
      year: 1947,
      title: 'Partition: millions on the move',
      caption:
        'The new border cuts <b>Punjab</b> and <b>Bengal</b> in two. Fearing for their safety, about <b>15 million</b> people ' +
        'leave their homes to cross it, one of the biggest movements of people ever. In the fighting very many people ' +
        'die; others protect neighbours of a different faith.',
      clear: true,
      view: { bbox: [66, 21, 95, 35] },
      countries: { India: 'saffron', Pakistan: 'green', Bangladesh: 'green' },
      highlightLabels: false,
      showStates: false,
      labels: [
        { at: [90.3, 24.2], text: 'East Pakistan', style: 'region', size: 'small' },
        { at: [69.5, 27.5], text: 'Pakistan', style: 'region' },
        { at: [82.5, 31.3], text: 'Hindus and Sikhs moved east', color: 'blue' },
        { at: [69.2, 30.7], text: 'Muslims moved west', color: 'teal' },
      ],
      arrows: [
        { from: 'Lahore', to: 'Delhi', color: 'blue', curve: 0.3, token: '🧳' },
        { from: 'Delhi', to: 'Lahore', color: 'teal', curve: 0.3, token: '🧳', delay: 800 },
        { from: 'Dhaka', to: 'Kolkata', color: 'blue', curve: 0.3, token: '🧳', delay: 1600 },
        { from: 'Kolkata', to: 'Dhaka', color: 'teal', curve: 0.3, token: '🧳', delay: 2400 },
      ],
      markers: [
        { at: 'Lahore', label: 'Lahore', side: 'left' },
        { at: 'Amritsar', label: 'Amritsar', side: 'above' },
        { at: 'Kurukshetra', label: 'Kurukshetra: refugee camp', side: 'right' },
        { at: 'Delhi', label: 'Delhi', side: 'below' },
        { at: 'Kolkata', label: 'Calcutta', side: 'left' },
        { at: 'Dhaka', label: 'Dacca', side: 'right' },
      ],
      media: ['refugee-train'],
      notes:
        'Handle this gently. Families on both sides lost homes, land and people they loved, and many Indian, Pakistani and ' +
        'Bangladeshi families still tell these stories. Numbers are uncertain: about 10 to 20 million people moved, and ' +
        'estimates of the dead run from about 200,000 to 2 million. Violence came from people of every community, and ' +
        'many people of every community hid and saved their neighbours. Refugee trains crossed the border full; ' +
        'Kurukshetra held one of the biggest camps, with about 300,000 people. Many Sindhis came to Bombay by sea. In ' +
        'Bengal people kept moving for years afterwards. Gandhi fasted in Calcutta (September 1947) and Delhi (January ' +
        '1948) to stop the killing; he was shot on 30 January 1948. Ask: does anyone in our family, or a friend\'s, have a ' +
        'story from 1947?',
    },
  ],
});
