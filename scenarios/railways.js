// India's railways, 1853 to today: the first train from Bombay, the climb over the Western Ghats,
// the trunk lines, the hill railways, Gandhi's third-class journeys, Partition, the Konkan Railway,
// metros and fast trains. Rail lines are arrows with  head: false  and a 🚂 riding them.
// Places used only by this map:
Atlas.addPlaces({
  'Bori Bunder': [72.835, 18.940], // today's Chhatrapati Shivaji Maharaj Terminus, Mumbai
  'Thane': [72.975, 19.186],
  'Kalyan': [73.13, 19.24],
  'Karjat': [73.33, 18.91],
  'Khandala': [73.38, 18.76],
  'Kasara': [73.47, 19.64],
  'Igatpuri': [73.56, 19.70],
  'Howrah': [88.342, 22.584],
  'Hooghly': [88.39, 22.90], // Hooghly-Chinsurah
  'Royapuram': [80.295, 13.113], // Madras's first station
  'Arcot': [79.32, 12.905],
  'Bhusawal': [75.78, 21.05],
  'Itarsi': [77.76, 22.61],
  'Jabalpur': [79.93, 23.18],
  'Mughalsarai': [83.12, 25.28],
  'Solapur': [75.91, 17.66],
  'Arakkonam': [79.67, 13.08],
  'Siliguri': [88.43, 26.71],
  'Kalka': [76.94, 30.84],
  'Mettupalayam': [76.94, 11.30],
  'Roha': [73.12, 18.44],
  'Ratnagiri': [73.31, 16.99],
  'Madgaon': [73.96, 15.27],
  'Karwar': [74.13, 14.81],
  'Udupi': [74.75, 13.34],
  'Chenab Bridge': [74.88, 33.15], // near Kauri, Reasi district
});

Atlas.addScenario({
  id: 'railways',
  title: "India's railways",
  group: 'History',
  color: '#37474f', // this map's colour in Meanwhile lists (engine grey)
  description: 'From the first train out of Bombay in 1853 to the hill railways, Partition, the Konkan line, metros and Vande Bharat.',
  projection: 'equalEarth',
  center: 80,
  // Pictures. Credits and sources: media/railways/CREDITS.md
  media: {
    'bori-bunder': {
      image: 'media/railways/bori-bunder.jpg',
      title: 'Bori Bunder station, 1854',
      caption: 'Bombay\'s first station, drawn a year after the first train left from here. Look for the horse carriage on the right. A grand new station, Victoria Terminus, was later built on this spot.',
      credit: 'W. H. Stanley, 1854 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:W._H._Stanley%27s_Bori_Bunder_station,_1854.jpg',
    },
    ghats: {
      image: 'media/railways/ghats.jpg',
      title: 'Climbing the ghats',
      caption: 'A long goods train steams up the ghat inclines behind Bombay, about 100 years ago. See how the line curves along the hillside to keep the slope gentle.',
      credit: 'Great Indian Peninsula Railway, c. 1924 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Great_Indian_Peninsula_Railway_-_Climbing_the_Ghaut_Inclines.jpg',
    },
    darjeeling: {
      image: 'media/railways/darjeeling.jpg',
      title: 'The Darjeeling toy train',
      caption: 'A little steam engine of the Darjeeling Himalayan Railway. The track is only 2 feet (61 cm) wide, and it runs right beside the road through the town.',
      credit: 'Photo: Vyacheslav Argenberg, 2009 · CC BY 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Darjeeling,_India,_Darjeeling_Himalayan_Railway,_Mountain_railways_of_India.jpg',
    },
    'kalka-shimla': {
      image: 'media/railways/kalka-shimla.jpg',
      title: 'A Kalka–Shimla bridge',
      caption: 'Stone arches stacked on stone arches, among the pine trees. The line to Shimla has more than 800 bridges and about 100 tunnels.',
      credit: 'Photo: Chris j wood, 2019 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Kalka%E2%80%93Shimla_railway_bridge_2019-10-18_10.09.13.jpg',
    },
    nilgiri: {
      image: 'media/railways/nilgiri.jpg',
      title: 'The Nilgiri Mountain Railway',
      caption: 'The blue train crosses a bridge on its way up to Ooty, with a tunnel waiting ahead. On the steepest part a toothed wheel under the engine grips a toothed rail.',
      credit: 'Photo: Stephan Niewolik, 2010 · CC BY 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Nilgiri_Mountain_Railway_on_Bridge,_May_2010.JPG',
    },
    'gandhi-train': {
      image: 'media/railways/gandhi-train.jpg',
      title: 'Gandhi steps off a train',
      caption: 'Wherever Gandhi\'s train stopped, crowds came to see him. This photo was taken years after his first journeys round India.',
      credit: 'Photo Division, Government of India · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Crowd_greets_Gandhi_as_he_exits_a_train_at_a_station.jpg',
    },
    'refugee-train': {
      image: 'media/railways/refugee-train.jpg',
      title: 'Trains full of people, 1947',
      caption: 'So many families had to leave their homes that people rode on the roofs of the carriages, carrying what they could.',
      credit: 'Unknown photographer, c. 1947 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Emergency_trains_crowded_with_desperate_refugees.jpg',
    },
    konkan: {
      image: 'media/railways/konkan.jpg',
      title: 'A Konkan Railway bridge',
      caption: 'One of the long bridges that carry the Konkan Railway across the wide rivers flowing down from the Western Ghats to the sea.',
      credit: 'Photo: Amey Hegde, 2005 · CC BY 2.0',
      link: 'https://commons.wikimedia.org/wiki/File:Konkan_railway_bridge.jpg',
    },
    'vande-bharat': {
      image: 'media/railways/vande-bharat.jpg',
      title: 'A Vande Bharat Express',
      caption: 'A Vande Bharat train speeds past a goods train. It has no separate engine: motors under the coaches drive it, so it speeds up quickly.',
      credit: 'Photo: Saiphani02, 2025 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Bhubaneswar%E2%80%93Visakhapatnam_Vande_Bharat_Express.jpg',
    },
  },
  steps: [
    {
      id: 'first-train',
      year: 1853,
      title: 'The first train',
      caption:
        'On <b>16 April 1853</b> the first passenger train in India puffed out of <b>Bori Bunder</b> in Bombay. ' +
        'It carried about 400 guests to <b>Thane</b>, 34 km away, pulled by three engines called Sahib, Sindh and Sultan.',
      view: { bbox: [72.45, 18.75, 73.45, 19.45] },
      showStates: false,
      arrows: [{ from: 'Bori Bunder', via: [[72.86, 19.02], [72.89, 19.07], [72.93, 19.13]], to: 'Thane', curve: 0,
        head: false, token: '🚂', color: 'brown', width: 6, label: '34 km', labelAt: 0.5, duration: 4000 }],
      markers: [
        { at: 'Bori Bunder', label: 'Bori Bunder, Bombay', kind: 'city', side: 'left' },
        { at: 'Thane', label: 'Thane', kind: 'city', side: 'right' },
      ],
      labels: [{ at: [72.6, 19.2], text: 'Arabian Sea', style: 'ocean' }],
      media: ['bori-bunder'],
      notes:
        'The line was built by the Great Indian Peninsula Railway, a private British company. 14 carriages; a 21-gun salute; ' +
        'the day was a public holiday in Bombay. Sources give the journey time as 57 minutes or about an hour and a quarter. ' +
        'Bombay is Mumbai today, and Bori Bunder became Victoria Terminus, now Chhatrapati Shivaji Maharaj Terminus. ' +
        'Earlier rail lines carried only stone and earth: the Red Hill Railway near Madras (1837) and a line for building ' +
        'the Ganga Canal at Roorkee (1851). The anniversary is still celebrated every April. ' +
        'Ask: before trains, how would you have got from Bombay to Thane? (Walk, horse, bullock cart, boat.)',
    },
    {
      id: 'calcutta-and-madras',
      clear: true,
      year: '1854–1856',
      title: 'Calcutta and Madras follow',
      caption:
        'In <b>1854</b> a train ran from <b>Howrah</b>, across the river from Calcutta, to <b>Hooghly</b>. ' +
        'In <b>1856</b> Madras got its first line, from <b>Royapuram</b> to <b>Arcot</b>. ' +
        'Now the three biggest port cities each had a railway.',
      view: { bbox: [66, 8, 94, 30] },
      showStates: true,
      arrows: [
        { from: 'Howrah', to: 'Hooghly', curve: 0, head: false, token: '🚂', color: 'brown', width: 6, label: '1854', delay: 300 },
        { from: 'Royapuram', via: ['Arakkonam'], to: 'Arcot', curve: 0, head: false, token: '🚂', color: 'brown', width: 6,
          label: '1856', delay: 1300 },
      ],
      markers: [
        { at: 'Bori Bunder', label: 'Bombay', kind: 'city', side: 'left' },
        { at: 'Howrah', label: 'Calcutta (Howrah)', kind: 'city', side: 'below' },
        { at: 'Royapuram', label: 'Madras', kind: 'city', side: 'right' },
      ],
      notes:
        'Howrah to Hooghly is about 39 km; the East Indian Railway opened it on 15 August 1854. The Madras Railway opened ' +
        'Royapuram to Wallajah Road, near Arcot (about 100 km), on 1 July 1856. Calcutta is Kolkata today and Madras is ' +
        'Chennai. Ask: why did all three first lines start at a port?',
    },
    {
      id: 'why-railways',
      year: '1850s–1860s',
      title: 'Why build railways?',
      caption:
        'The British built railways mostly for <b>trade</b>: to bring <b>cotton</b> and other raw materials quickly to the ' +
        'ports, and ship them to factories in Britain. Trains also moved <b>soldiers</b> fast, and carried <b>people</b> ' +
        'and the <b>post</b>.',
      clear: true,
      view: { bbox: [56, 8, 92, 32] },
      arrows: [
        { from: [77.75, 20.93], via: ['Bhusawal', 'Igatpuri', 'Kalyan'], to: 'Bori Bunder', curve: 0, head: false,
          token: '📦', color: 'brown', width: 6, label: 'cotton', labelAt: 0.3 },
        { from: 'Bori Bunder', via: [[68, 17], [62, 14]], to: [57, 13], color: 'blue', token: '🚢', label: 'to Britain',
          dash: true, delay: 2200 },
        { from: 'Howrah', via: ['Patna', 'Mughalsarai', 'Prayagraj', 'Kanpur'], to: 'Delhi', curve: 0, head: false,
          token: '💂', color: 'red', width: 6, label: 'soldiers', labelAt: 0.5, delay: 1200 },
      ],
      markers: [
        { at: [77.75, 20.93], label: 'cotton fields of Berar', icon: '🌱', side: 'right' },
        { at: 'Bori Bunder', label: 'Bombay', kind: 'city', side: 'left' },
        { at: 'Howrah', label: 'Calcutta', kind: 'city', side: 'below' },
        { at: 'Delhi', kind: 'city', side: 'left' },
      ],
      notes:
        'Lord Dalhousie, the Governor-General, argued for railways in his "railway minute" of 1853: for trade, for moving ' +
        'troops and for ruling a big country. After the uprising of 1857 the British were even keener to move soldiers ' +
        'quickly. British investors were promised 5% a year whatever the line earned (the "guarantee"), paid from Indian ' +
        'taxes, and engines, rails and steel came from Britain. Indian leaders such as Dadabhai Naoroji later said this ' +
        'drained money out of India. When the American Civil War (1861–65) cut off American cotton, Indian cotton from ' +
        'Berar and Gujarat poured into Bombay by train. Ask: who gained most from the first railways? Who else gained?',
    },
    {
      id: 'western-ghats',
      year: '1863–1865',
      title: 'Climbing the Western Ghats',
      caption:
        'Behind Bombay stand the steep <b>Western Ghats</b>. Engineers built zig-zag lines up two slopes: the ' +
        '<b>Bhor Ghat</b> towards Pune (1863) and the <b>Thal Ghat</b> towards Nashik (1865), with dozens of tunnels and bridges.',
      clear: true,
      view: { bbox: [72.55, 18.35, 74.15, 19.95] },
      relief: true,
      showStates: false,
      arrows: [
        { from: 'Bori Bunder', via: [[72.89, 19.07], 'Thane'], to: 'Kalyan', curve: 0, head: false, color: 'brown', width: 5 },
        { from: 'Kalyan', via: ['Karjat', [73.37, 18.82]], to: 'Khandala', curve: 0, head: false, token: '🚂', color: 'brown',
          width: 6, label: 'Bhor Ghat 1863', labelAt: 0.75, delay: 800 },
        { from: 'Khandala', via: [[73.6, 18.68]], to: 'Pune', curve: 0, head: false, color: 'brown', width: 5, delay: 2200 },
        { from: 'Kalyan', via: [[73.3, 19.43]], to: 'Kasara', curve: 0, head: false, color: 'brown', width: 5, delay: 2400 },
        { from: 'Kasara', via: [[73.52, 19.68]], to: 'Igatpuri', curve: 0, head: false, token: '🚂', color: 'brown', width: 6,
          label: 'Thal Ghat 1865', delay: 3000 },
      ],
      markers: [
        { at: 'Bori Bunder', label: 'Bombay', kind: 'city', side: 'left' },
        { at: 'Kalyan', kind: 'city', side: 'left' },
        { at: 'Khandala', kind: 'city', side: 'left' },
        { at: 'Pune', label: 'Poona (Pune)', kind: 'city', side: 'right' },
        { at: 'Igatpuri', kind: 'city', side: 'below' },
      ],
      labels: [{ at: [73.62, 19.15], text: 'Western Ghats', style: 'range', angle: -80 }],
      media: ['ghats'],
      notes:
        'The Bhor Ghat incline (Palasdari to Khandala, about 21 km) climbs about 550 m; it opened on 21 April 1863. Trains ' +
        'had to stop at a "reversing station" and back up the next stretch. The Thal Ghat (Kasara to Igatpuri, about 15 km) ' +
        'climbs about 300 m at up to 1 in 37 and opened on 1 January 1865. Tens of thousands of Indian labourers built them ' +
        'by hand; tens of thousands also died, many from cholera and accidents (estimates vary a lot, and some say up to ' +
        '25,000 on the Bhor Ghat alone). When the first contractor, Solomon Tredwell, died soon after arriving, his widow ' +
        'Alice Tredwell took over the contract and finished it. Ask: why can\'t a train just go straight up a hill? ' +
        '(Steel wheels on steel rails slip: trains need gentle slopes.)',
    },
    {
      id: 'trunk-lines',
      year: '1866–1871',
      title: 'Joining up the big cities',
      caption:
        'Long <b>trunk lines</b> soon joined India\'s big cities. Trains ran from Calcutta to <b>Delhi</b> by 1866, from ' +
        '<b>Bombay to Calcutta</b> in 1870, and from <b>Bombay to Madras</b> in 1871.',
      clear: true,
      view: { bbox: [64, 7, 94, 32] },
      relief: false,
      showStates: true,
      history: { year: 1880, colors: { 'British Raj': 'pink' }, names: { 'British Raj': 'British India' } },
      arrows: [
        { from: 'Howrah', via: [[87.86, 23.23], [87.64, 25.24], [86.49, 25.31], 'Patna', 'Mughalsarai', 'Prayagraj', 'Kanpur',
          [78.08, 27.88]], to: 'Delhi', curve: 0, head: false, token: '🚂', color: 'brown', width: 6, label: '1866', labelAt: 0.85,
          duration: 3500 },
        { from: 'Bori Bunder', via: ['Kalyan', 'Igatpuri', 'Bhusawal', 'Itarsi', 'Jabalpur'], to: 'Prayagraj', curve: 0,
          head: false, token: '🚂', color: 'brown', width: 6, label: '1870', labelAt: 0.6, delay: 2500, duration: 3500 },
        { from: 'Kalyan', via: ['Pune', 'Solapur', 'Raichur', [77.64, 15.11], [78.82, 14.47], [79.51, 13.64], 'Arakkonam'],
          to: 'Chennai', curve: 0, head: false, token: '🚂', color: 'brown', width: 6, label: '1871', labelAt: 0.45,
          delay: 5000, duration: 3500 },
      ],
      markers: [
        { at: 'Bori Bunder', label: 'Bombay', kind: 'city', side: 'left' },
        { at: 'Howrah', label: 'Calcutta', kind: 'city', side: 'right' },
        { at: 'Chennai', label: 'Madras', kind: 'city', side: 'right' },
        { at: 'Delhi', kind: 'city', side: 'left' },
        { at: 'Jabalpur', kind: 'city', side: 'below' },
        { at: 'Raichur', kind: 'city', side: 'left' },
      ],
      notes:
        'The Bombay line (Great Indian Peninsula Railway) met the East Indian Railway\'s branch from Allahabad at Jabalpur; ' +
        'the through route opened on 7 March 1870. The Bombay and Madras lines met at Raichur in 1871. The line to Delhi ' +
        'reached the Yamuna in 1864; the bridge into the city opened in 1866. Lines are drawn roughly along the old routes. ' +
        'The pink is the British Raj on the 1880 borders, which do not show the princely states (such as Hyderabad and ' +
        'Mysore) separately. Fun fact: Jules Verne\'s "Around the World in Eighty Days" (1872) has Phileas Fogg cross India ' +
        'by this new railway. Ask: how long do you think the trip from Bombay to Calcutta took by bullock cart?',
    },
    {
      id: 'hill-railways',
      year: '1881–1908',
      title: 'Trains that climb mountains',
      caption:
        'Little <b>toy trains</b> were built to climb to cool hill towns: to <b>Darjeeling</b> (1881), <b>Shimla</b> (1903) and ' +
        '<b>Ooty</b> (1908). They loop, zig-zag and even use a toothed rail. Today they are <b>UNESCO World Heritage</b>.',
      clear: true,
      history: null,
      view: { bbox: [68, 8, 94, 34] },
      relief: true,
      arrows: [
        { from: 'Siliguri', via: [[88.32, 26.88]], to: 'Darjeeling', curve: 0, head: false, token: '🚂', color: 'brown', width: 6 },
        { from: 'Kalka', via: [[77.05, 30.95]], to: 'Shimla', curve: 0, head: false, token: '🚂', color: 'brown', width: 6, delay: 1000 },
        { from: 'Mettupalayam', via: [[76.80, 11.35]], to: 'Ooty', curve: 0, head: false, token: '🚂', color: 'brown', width: 6, delay: 2000 },
      ],
      markers: [
        { at: 'Darjeeling', label: 'Darjeeling Himalayan Railway, 1881', icon: '🚂', side: 'right', media: 'darjeeling' },
        { at: 'Shimla', label: 'Kalka–Shimla Railway, 1903', icon: '🚂', side: 'right', media: 'kalka-shimla' },
        { at: 'Ooty', label: 'Nilgiri Mountain Railway, 1908', icon: '🚂', side: 'right', media: 'nilgiri' },
      ],
      media: ['darjeeling', 'kalka-shimla', 'nilgiri'],
      notes:
        'Darjeeling Himalayan Railway: Siliguri to Darjeeling, finished in 1881, track only 2 feet (610 mm) wide, with loops ' +
        'and zig-zags; highest station Ghum, about 2,258 m. UNESCO 1999. Kalka–Shimla: opened 1903, 96 km, 102 tunnels in use ' +
        'and over 800 bridges, to Shimla, the British summer capital. UNESCO 2008. Nilgiri Mountain Railway: reached Coonoor ' +
        'in 1899 and Ooty in 1908; India\'s only rack railway, where a toothed wheel grips a toothed rail on the steepest part. ' +
        'UNESCO 2005. The three are listed together as the "Mountain Railways of India". Ask: why did the British want to ' +
        'reach hill towns in summer?',
    },
    {
      id: 'gandhi-third-class',
      year: '1915–1917',
      title: 'Gandhi travels third class',
      caption:
        'Trains brought Indians from every corner together, and helped ideas of <b>freedom</b> spread. When <b>Gandhi</b> came ' +
        'home in 1915, he crossed India by train in crowded <b>third class</b>, to see how ordinary people lived. In 1917 a ' +
        'train took him to the indigo farmers of <b>Champaran</b>.',
      clear: true,
      view: { bbox: [66, 14, 92, 31] },
      relief: false,
      arrows: [
        { from: 'Howrah', via: [[87.64, 25.24], 'Patna', [85.39, 26.12]], to: 'Motihari', curve: 0, head: false, token: '🚂',
          color: 'brown', width: 6, label: 'to Champaran, 1917', labelAt: 0.4 },
      ],
      markers: [
        { at: 'Bori Bunder', label: 'Bombay: Gandhi lands, 1915', kind: 'city', side: 'left' },
        { at: 'Ahmedabad', label: 'Ahmedabad: his ashram', kind: 'city', side: 'left' },
        { at: 'Motihari', label: 'Champaran', icon: '🌿', side: 'right' },
        { at: 'Howrah', label: 'Calcutta', kind: 'city', side: 'below' },
      ],
      media: ['gandhi-train'],
      notes:
        'Gandhi had spent about 20 years in South Africa, where in 1893 he was thrown off a first-class carriage at ' +
        'Pietermaritzburg because of the colour of his skin. Back in India, his political guide Gokhale asked him to spend a ' +
        'year travelling and listening first. In 1917 he wrote a short piece, "Third Class in Indian Railways", about the ' +
        'dirt and crowding ordinary passengers put up with. Railways also carried leaders and delegates to Congress meetings, ' +
        'and newspapers across the country; later, railway workers held big strikes. In Champaran (Bihar) farmers were forced ' +
        'to grow indigo for British planters; Gandhi\'s inquiry there was his first big campaign in India. ' +
        'Ask: why might travelling third class teach Gandhi more than travelling first class?',
    },
    {
      id: 'partition',
      year: 1947,
      title: 'Partition and the trains',
      caption:
        'In <b>1947</b> India became free, and was split into <b>India</b> and <b>Pakistan</b>. Millions of people crossed the new ' +
        'borders, many of them in <b>packed trains</b>. It was a time of great fear and loss: many people on both sides were killed.',
      clear: true,
      view: { bbox: [62, 15, 96, 37] },
      countries: { India: 'saffron', Pakistan: 'green', Bangladesh: 'green' },
      highlightLabels: false,
      arrows: [
        { from: 'Lahore', to: 'Amritsar', curve: 0.5, head: false, token: '🚂', color: 'brown', width: 6 },
        { from: 'Amritsar', to: 'Lahore', curve: 0.5, head: false, token: '🚂', color: 'brown', width: 6, delay: 600 },
        { from: 'Kolkata', to: 'Dhaka', curve: 0.4, head: false, token: '🚂', color: 'brown', width: 6, delay: 1200 },
        { from: 'Dhaka', to: 'Kolkata', curve: 0.4, head: false, token: '🚂', color: 'brown', width: 6, delay: 1800 },
      ],
      markers: [
        { at: 'Lahore', kind: 'city', side: 'left' },
        { at: 'Amritsar', kind: 'city', side: 'right' },
        { at: 'Delhi', kind: 'capital', side: 'right' },
        { at: 'Kolkata', kind: 'city', side: 'left' },
        { at: 'Dhaka', kind: 'city', side: 'right' },
      ],
      labels: [
        { at: [69.5, 28.5], text: 'Pakistan (West)', style: 'region' },
        { at: [90.3, 24.6], text: 'East Pakistan', style: 'region' },
        { at: [79, 22], text: 'India', style: 'region' },
      ],
      media: ['refugee-train'],
      notes:
        'Today\'s borders are shown. East Pakistan became Bangladesh in 1971. Somewhere between 12 and 20 million people were ' +
        'uprooted, the biggest such movement of the twentieth century; estimates of the dead run from about 200,000 to two ' +
        'million. Hindus and Sikhs moved east into India, Muslims west into Pakistan, and people of all communities both ' +
        'suffered and helped each other. Trains carrying refugees were attacked in both directions, which is why the ' +
        '"refugee trains" are remembered with such sorrow. The railways themselves were split too, with engines, wagons ' +
        'and staff divided. Ask, gently: does anyone in the family have a story from 1947? (Go carefully; this can be painful.)',
    },
    {
      id: 'metros',
      year: 1984,
      title: 'Metros under the cities',
      caption:
        'In <b>1984</b> India\'s first <b>metro</b> opened in <b>Kolkata</b>, running in a tunnel under the busy streets. ' +
        'Delhi followed in 2002. Today more than <b>20 cities</b> have metros.',
      clear: true,
      countries: null,
      highlightLabels: true,
      view: { bbox: [66, 7, 94, 32] },
      markers: [
        { at: 'Kolkata', label: 'Kolkata 1984', icon: '🚇', side: 'right' },
        { at: 'Delhi', label: 'Delhi 2002', icon: '🚇', side: 'right' },
        { at: 'Bengaluru', label: 'Bengaluru 2011', icon: '🚇', side: 'left' },
        { at: 'Mumbai', label: 'Mumbai 2014', icon: '🚇', side: 'left' },
        { at: 'Chennai', label: 'Chennai 2015', icon: '🚇', side: 'right' },
        { at: 'Jaipur', label: 'Jaipur 2015', icon: '🚇', side: 'left' },
        { at: 'Hyderabad', label: 'Hyderabad 2017', icon: '🚇', side: 'right' },
        { at: 'Kochi', label: 'Kochi 2017', icon: '🚇', side: 'left' },
        { at: 'Lucknow', label: 'Lucknow 2017', icon: '🚇', side: 'right' },
        { at: 'Ahmedabad', label: 'Ahmedabad 2019', icon: '🚇', side: 'left' },
      ],
      notes:
        'Kolkata\'s first stretch, 24 October 1984, was about 3.4 km with five stations, Esplanade to Bhowanipur (now ' +
        'Netaji Bhavan). Delhi Metro opened on 24 December 2002. Before metros, big cities had suburban trains: Bombay\'s ' +
        'first electric train ran in 1925. By late 2026 India had roughly 1,150–1,200 km of metro in about 26 cities, one of ' +
        'the biggest networks in the world, and many more lines are being built; the count changes often. ' +
        'Ask: why build a railway underground?',
    },
    {
      id: 'konkan-railway',
      year: 1998,
      title: 'The Konkan Railway',
      caption:
        'For years no train ran down the <b>Konkan coast</b>: too many rivers, hills and cliffs. In <b>1998</b> the ' +
        '<b>Konkan Railway</b> opened, joining Mumbai to Goa and Mangaluru with about <b>2,000 bridges</b> and <b>90 tunnels</b>.',
      clear: true,
      view: { bbox: [71.2, 12.4, 76.4, 19.4] },
      arrows: [
        { from: 'Roha', via: [[73.35, 17.75], 'Ratnagiri', [73.71, 16.27], 'Madgaon', 'Karwar', [74.43, 14.42], [74.56, 13.98], 'Udupi'],
          to: 'Mangaluru', curve: 0, head: false, token: '🚂', color: 'brown', width: 6, duration: 5000 },
      ],
      markers: [
        { at: 'Mumbai', label: 'Mumbai', kind: 'city', side: 'left' },
        { at: 'Roha', kind: 'city', side: 'left' },
        { at: 'Ratnagiri', kind: 'city', side: 'left' },
        { at: 'Madgaon', label: 'Madgaon, Goa', kind: 'city', side: 'left' },
        { at: 'Karwar', kind: 'city', side: 'left' },
        { at: 'Udupi', kind: 'city', side: 'left' },
        { at: 'Mangaluru', kind: 'city', side: 'left' },
      ],
      labels: [{ at: [74.75, 16.6], text: 'Western Ghats', style: 'range', angle: -75 }],
      media: ['konkan'],
      notes:
        'The line runs about 740 km from Roha (south of Mumbai) to Thokur near Mangaluru. Through trains began on 26 January ' +
        '1998, and Mumbai–Mangaluru services that May. Counts differ: over 2,000 bridges and 91–92 tunnels; the longest, ' +
        'Karbude near Ratnagiri, is about 6.5 km. It was led by the engineer E. Sreedharan, who later built the Delhi Metro. ' +
        'Monsoon landslides are still a problem every year. Ask: why is it hard to build a railway along this coast? ' +
        '(Count the rivers running down from the Ghats to the sea.)',
    },
    {
      id: 'fast-trains-today',
      year: 2019,
      title: 'Fast trains and a giant network',
      caption:
        'Today India has almost <b>70,000 km</b> of railway routes, one of the <b>biggest networks in the world</b>, carrying ' +
        'millions of people every day. Since <b>2019</b> fast <b>Vande Bharat</b> trains, made in India, have zipped between cities.',
      clear: true,
      view: { bbox: [64, 7, 96, 36] },
      arrows: [
        { from: 'Delhi', via: ['Kanpur', 'Prayagraj'], to: 'Varanasi', curve: 0, head: false, token: '🚄', color: 'blue',
          width: 6, label: 'first Vande Bharat, 2019', labelAt: 0.4 },
        { from: [74.86, 32.73], via: [[74.93, 32.99], 'Chenab Bridge'], to: 'Srinagar', curve: 0, head: false, token: '🚄',
          color: 'blue', width: 6, delay: 1500 },
        { from: 'Mumbai', via: [[72.9, 21.2]], to: 'Ahmedabad', curve: 0, head: false, color: 'purple', width: 5, dash: true,
          label: 'bullet train (being built)', delay: 3000 },
      ],
      markers: [
        { at: 'Chenab Bridge', label: 'Chenab Bridge', icon: '🌉', side: 'left' },
        { at: 'Delhi', kind: 'capital', side: 'left' },
        { at: 'Varanasi', kind: 'city', side: 'right' },
        { at: 'Srinagar', kind: 'city', side: 'right' },
      ],
      media: ['vande-bharat'],
      notes:
        'Route length was 69,181 km on 31 March 2024 and grows each year; only the USA, China and Russia have bigger ' +
        'networks. About 6.9 billion journeys were made in 2023–24, and Indian Railways employs about 1.2 million people. ' +
        'Nearly all broad-gauge lines are now electric. The first Vande Bharat ran New Delhi–Varanasi on 15 February 2019; ' +
        'it can run at 160 km/h, built at the Integral Coach Factory in Chennai. The Chenab Bridge (2025) in Jammu and Kashmir ' +
        'is the highest railway bridge in the world, about 359 m above the river, and trains now run to Srinagar. The ' +
        'Mumbai–Ahmedabad high-speed line is being built with Japan\'s help; its opening date keeps moving, so check before ' +
        'teaching. Ask: 1853 to today: how many years? (Over 170.)',
    },
  ],
});
