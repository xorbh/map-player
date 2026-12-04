// Humayun's long road back, 1540–1556: thrown out of India, across the desert to Persia, and home again.
// The story follows the telling in the podcast Empire (William Dalrymple and Anita Anand), episode 208,
// "Humayun Reconquers India". Each step's notes give the minute of the episode it comes from.
// Drawn on today's borders (the 1530 and 1600 border snapshots don't fit the years in between); Persia is shaded as today's Iran.
Atlas.addPlaces({
  'Chausa': [83.90, 25.51], // on the Ganga near Buxar
  'Bhakkar': [68.86, 27.70], // island fort in the Indus between Sukkur and Rohri; Sukkur from GeoNames (CC BY 4.0)
  'Sehwan': [67.86, 26.42], // GeoNames (CC BY 4.0)
  'Jodhpur': [73.02, 26.24],
  'Mastung': [66.85, 29.80], // GeoNames (CC BY 4.0)
  'Sistan': [61.86, 30.96], // at Zaranj, GeoNames (CC BY 4.0)
  'Herat': [62.20, 34.35], // GeoNames (CC BY 4.0)
  'Soltaniyeh': [48.80, 36.43],
  'Tabriz': [46.29, 38.08], // GeoNames (CC BY 4.0)
  'Ardabil': [48.29, 38.25],
  'Rohtas Fort': [73.59, 32.96], // near Jhelum, Pakistan (not Rohtasgarh in Bihar)
  'Kalinjar': [80.48, 25.00],
  'Jalalabad': [70.45, 34.43],
  'Peshawar': [71.58, 34.01],
  'Sirhind': [76.38, 30.64], // GeoNames (CC BY 4.0)
  'Kalanaur': [75.15, 32.01],
});

Atlas.addScenario({
  id: 'humayun',
  title: "Humayun's long road back, 1540–1556",
  group: 'History',
  color: 'purple',
  description:
    'Thrown out of India, the second Mughal emperor crosses the desert with two camels of books, ' +
    'nearly loses his diamonds, finds help in Persia and wins Delhi back.',
  cover: 'media/humayun/tree-house.jpg',
  projection: 'equalEarth',
  center: 80,
  view: { bbox: [58, 20, 88, 37] },
  // Pictures. Credits and sources: media/humayun/CREDITS.md
  media: {
    wedding: {
      image: 'media/humayun/wedding.jpg',
      title: 'Humayun marries Hamida, 1541',
      caption:
        'The wedding in Sindh, painted about fifty years later for their son Akbar. Look for the trays of gifts and the musicians.',
      credit: 'Mughal painting, c. 1595 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Wedding_between_Humayun_and_Hamida_in_1541.jpg',
    },
    tahmasp: {
      image: 'media/humayun/tahmasp.jpg',
      title: 'Shah Tahmasp welcomes Humayun',
      caption:
        'A wall painting in the Chehel Sotoun palace in Isfahan, made about a hundred years later. ' +
        'The Shah sits on the right, Humayun on the left. 👀 Whose picture? Persia painted it, so who looks grander?',
      credit: 'Wall painting, c. 1647 · Photo: Muhammad Mahdi Karim, 2012 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Tahmasp,_Humayun_Meeting.jpg',
    },
    soltaniyeh: {
      image: 'media/humayun/soltaniyeh.jpg',
      title: 'The great dome at Soltaniyeh',
      caption:
        'The tomb of the Mongol ruler Öljaitü, finished in 1312. Humayun saw it on his way through Persia. Remember its shape for the last step.',
      credit: 'Photo: Mohsen Asadi Samani, 2017 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:%C3%96ljait%C3%BC_tomb.jpg',
    },
    'tree-house': {
      image: 'media/humayun/tree-house.jpg',
      title: 'Akbar shows his father a painting',
      caption:
        'Painted in Kabul by Abd al-Samad, one of the two Persian painters who joined Humayun. ' +
        'Up in the tree house, young Akbar hands Humayun a tiny picture: it shows this very scene.',
      credit: 'Abd al-Samad, c. 1550–56 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Akbar_and_Humayun_in_a_tree_house,_Kabul_(1550-56).jpg',
    },
    kamran: {
      image: 'media/humayun/kamran.jpg',
      title: 'Kamran says sorry',
      caption:
        'Humayun hugs his brother Kamran and forgives him, under a red tent. Painted for the <i>Akbarnama</i>. Kamran did not stay sorry for long.',
      credit: 'Manohar, Akbarnama, 1602–03 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Manohar._Mirza_Kamran_submits_to_Humayun._Akbarnama,_1602-3,_fol._129r,_British_Lib._Or.12988.jpg',
    },
    rohtas: {
      image: 'media/humayun/rohtas-fort.jpg',
      title: 'Rohtas Fort',
      caption:
        'Sher Shah built this fort on the road from Kabul to stop Humayun coming back. Its walls run for about 4 km.',
      credit: 'Photo: Mhtoori, 2022 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Rohtas_Fort_Jhelum_Punjab_Pakistan.jpg',
    },
    'sher-mandal': {
      image: 'media/humayun/sher-mandal.jpg',
      title: 'The Sher Mandal, Delhi',
      caption:
        "Humayun's library in the Purana Qila, the Old Fort. The steep stone stairs he fell down are inside.",
      credit: 'Photo: Moheen Reeyad, 2016 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Sher_Mandal,_Purana_Qila_(01).jpg',
    },
    tomb: {
      image: 'media/humayun/humayun-tomb.jpg',
      title: "Humayun's tomb, Delhi",
      caption:
        'Finished in 1572: a great dome in a garden cut in four by water. Sixty years later the Taj Mahal took the same plan, in white marble.',
      credit: 'Photo: Jakub Hałun, 2019 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:20191205_Grobowiec_Humajuna_w_Delhi_1055_6794.jpg',
    },
  },
  steps: [
    {
      id: 'thrown-out',
      year: 1540,
      title: 'Thrown out of India',
      caption:
        "Babur's son <b>Humayun</b> has lost two battles to <b>Sher Shah</b>, whose name means the Lion King. " +
        'Sher Shah takes Agra and Delhi. Humayun rides away to the west with his family.',
      areas: [{ countries: ['Iran'], color: 'teal', label: 'Persia', opacity: 0.35 }],
      countryLabels: ['India', 'Pakistan', 'Afghanistan'],
      markers: [
        { at: 'Chausa', icon: 'history.battle', label: 'Chausa 1539', side: 'below' },
        { at: 'Kannauj', icon: 'history.battle', label: 'Kannauj 1540', side: 'right' },
        { at: 'Agra', kind: 'capital', label: 'Agra: Sher Shah rules now', side: 'below' },
        { at: 'Lahore', kind: 'city', side: 'left' },
      ],
      arrows: [{ from: 'Agra', via: ['Delhi'], to: 'Lahore', label: '1540', labelAt: 0.7, token: '🐎', color: 'purple', curve: 0 }],
      media: ['mughal-empire/humayun', 'mughal-empire/sher-shah'],
      notes:
        'Empire ep. 208, 00:10. Humayun had promised his dying father never to harm his three brothers, Kamran, Askari ' +
        'and Hindal, however badly they behaved. Keep count of how often that promise is tested. ' +
        "The map shows today's countries: Sher Shah now held north India from Bengal to the Indus.",
    },
    {
      id: 'library-camels',
      year: 1541,
      title: 'Two camels full of books',
      caption:
        'In the deserts of <b>Sindh</b> Humayun has almost nothing left. But he still has a painter, his poems, and ' +
        'two <b>library camels</b> loaded with books. Here he marries <b>Hamida</b>, who is 14.',
      view: { bbox: [60, 20, 84, 34] },
      arrows: [{ from: 'Lahore', to: 'Bhakkar', token: '🐫', color: 'purple', curve: 0.1 }],
      markers: [{ at: 'Bhakkar', icon: 'history.book', label: 'Sindh: the library camels', side: 'left', media: 'wedding' }],
      media: ['wedding'],
      notes:
        'Empire ep. 208, 01:07–03:55. Ask: if you had to run away and could fill two camels, what would you load? ' +
        "One of the books was probably his father's own life story, the Baburnama.",
    },
    {
      id: 'akbar-is-born',
      year: 1542,
      title: 'A baby in the desert',
      caption:
        'A Rajput king shelters the family in the fort of <b>Umerkot</b>. There, in October 1542, Hamida has a son: ' +
        '<b>Akbar</b>. His father is an emperor with no empire.',
      arrows: [{ from: 'Bhakkar', via: ['Jodhpur', 'Jaisalmer'], to: 'Umerkot', color: 'purple', curve: 0, label: 'across the Thar' }],
      markers: [{ at: 'Umerkot', icon: 'history.king', label: 'Umerkot: Akbar born', side: 'below' }],
      deserts: { 'Thar Desert': 'sand' },
      notes:
        'Empire ep. 208, 03:55. Humayun went towards Jodhpur hoping for help, found none, and turned back across the Thar. ' +
        'The episode says he loved Hamida and Akbar so much because they came to him when he had nothing.',
    },
    {
      id: 'horse-in-a-helmet',
      year: 1543,
      title: 'Horse stew in a helmet',
      caption:
        'Winter. Humayun heads for the mountains, but his brother <b>Askari</b> rides out to catch him. Stuck in the snow ' +
        'with no pots, his men cook horse meat in a <b>helmet</b>. Baby Akbar is left behind, and Askari takes him to Kandahar.',
      view: { bbox: [56, 22, 78, 36] },
      deserts: false,
      arrows: [{ from: 'Umerkot', via: ['Sehwan'], to: 'Mastung', color: 'purple', curve: 0 }],
      markers: [
        { at: 'Mastung', icon: 'land.snow-mountain', label: 'snow, and a helmet for a pot', side: 'right' },
        { at: 'Kandahar', kind: 'city', side: 'right' },
        { at: 'Kabul', kind: 'city', side: 'right' },
      ],
      notes:
        'Empire ep. 208, 03:55–05:54 and 07:52. Kamran had taken Kabul for himself and gave Humayun no help. ' +
        'Even now Humayun had his painter with him: when a pretty bird flew into the tent he had it painted.',
    },
    {
      id: 'forgotten-diamonds',
      year: 1544,
      title: 'The forgotten diamonds',
      caption:
        "Humayun still has one treasure: a purse of huge diamonds, among them his father's <b>Babur diamond</b>. " +
        'One morning he washes at a river and rides off without it! A servant boy, <b>Jauhar</b>, spots the green purse and gallops after him.',
      arrows: [{ from: 'Mastung', to: 'Sistan', color: 'purple', curve: 0.1 }],
      markers: [{ at: 'Sistan', icon: 'rock.gem', label: 'the purse on the river bank', side: 'below' }],
      notes:
        'Empire ep. 208, 08:51–12:52. Humayun said: "Oh my boy, you have done me the greatest possible favour." ' +
        'He gave Jauhar the purse to look after, and Jauhar later wrote a book about his master, which is how we know. ' +
        'Some think the Babur diamond is the Koh-i-Noor; nobody can prove it. Exactly which river it was is not known.',
    },
    {
      id: 'shah-of-persia',
      year: 1544,
      title: 'The Shah of Persia',
      caption:
        '<b>Shah Tahmasp</b> is not pleased to see him at first. Then Humayun sends a tray of jewels with the biggest diamond ' +
        "in a mother-of-pearl box. The Shah's jewellers say it is beyond any price. He lends Humayun <b>12,000 horsemen</b>.",
      view: { bbox: [42, 24, 74, 42] },
      arrows: [{ from: 'Sistan', via: ['Herat', 'Mashhad'], to: 'Qazvin', token: '🐎', color: 'purple', curve: 0 }],
      markers: [
        { at: 'Herat', kind: 'city', side: 'below' },
        { at: 'Qazvin', icon: 'history.king', label: 'Qazvin: Shah Tahmasp', side: 'below', media: 'tahmasp' },
        { at: 'Soltaniyeh', icon: 'place.monument', label: 'Soltaniyeh', side: 'left', media: 'soltaniyeh' },
        { at: 'Tabriz', kind: 'city', side: 'left' },
        { at: 'Ardabil', kind: 'city', side: 'right' },
      ],
      media: ['tahmasp', 'soltaniyeh'],
      notes:
        'Empire ep. 208, 12:52–16:49. The Shah was a Shia Muslim and Humayun a Sunni, so Humayun had to show great interest ' +
        "in the Shah's faith to win his help. Babur had asked Persia for help in the same way. " +
        'The buildings Humayun saw on this tour, at Herat and Soltaniyeh, stayed in his mind.',
    },
    {
      id: 'kandahar',
      year: 1545,
      title: 'Turning east again',
      caption:
        'For the first time in years Humayun rides <b>east</b>. With the Persian horsemen he takes <b>Kandahar</b> from his ' +
        'brother Askari, and leaves his friend <b>Bairam Khan</b> to hold it.',
      view: { bbox: [46, 24, 78, 40] },
      arrows: [{ from: 'Qazvin', via: ['Mashhad', 'Herat'], to: 'Kandahar', label: '12,000 horsemen', token: '🐎', color: 'red', curve: 0 }],
      notes: 'Empire ep. 208, 16:49–17:47. Remember Bairam Khan: he will guard the young Akbar later.',
    },
    {
      id: 'kabul',
      year: 1545,
      title: 'Kabul, and a little boy',
      caption:
        'On the road, horse traders lend him <b>1,000 horses</b> for a written promise to pay. Many of Kamran\'s men change sides, ' +
        'and Kamran runs. In November Humayun enters <b>Kabul</b> and sees <b>Akbar</b> again: the baby is now three.',
      view: { bbox: [58, 26, 80, 38] },
      arrows: [{ from: 'Kandahar', to: 'Kabul', token: '🐎', color: 'red', curve: 0.1 }],
      media: ['tree-house'],
      notes:
        'Empire ep. 208, 17:47–20:45. Ask: why would soldiers leave Kamran for Humayun? ' +
        '(The episode: people do not easily forgive a man who betrays his own brother.)',
    },
    {
      id: 'akbar-skips-lessons',
      year: '1545–1553',
      title: 'Akbar skips his lessons',
      caption:
        'Teachers try to make Akbar read, and fail. He would rather fly <b>pigeons</b>, race dogs and hunt. ' +
        'He never did learn to read, and still grew into one of the most curious emperors of all.',
      markers: [{ at: 'Kabul', icon: 'animal.bird', label: 'pigeons, not books', side: 'left' }],
      media: ['tree-house'],
      notes:
        'Empire ep. 208, 21:44–24:39. His first teacher was sent away, blamed for liking pigeons more than teaching. ' +
        'Some historians think Akbar may have been dyslexic. He had books read aloud to him all his life.',
    },
    {
      id: 'kamran',
      year: '1545–1553',
      title: 'The brother who would not stop',
      caption:
        '<b>Kamran</b> attacks again and again. Humayun forgives him, in tears, and Kamran runs off to raise another army. ' +
        'Humayun is wounded, the library camels go missing, and loyal young <b>Hindal</b> is killed. At last the army has had enough of Kamran.',
      media: ['kamran'],
      notes:
        'Empire ep. 208, 25:35–30:18. For older children: the soldiers blinded Kamran so he could never rule, and Humayun, ' +
        'keeping his promise not to kill him, sent him to Mecca. The camels wandered back with every book. ' +
        'The episode also tells of a white pet rooster that crowed on Humayun\'s shoulder before a battle, taken as a lucky sign.',
    },
    {
      id: 'sher-shahs-wall',
      year: '1545–1554',
      title: "Sher Shah's great fort",
      caption:
        'To keep Humayun out, Sher Shah has built the huge <b>Rohtas Fort</b> on the road from Kabul. ' +
        'But Sher Shah dies in 1545, and his son in 1554. Their empire falls into quarrels, and the fort is left empty.',
      view: { bbox: [62, 22, 84, 37] },
      markers: [
        { at: 'Rohtas Fort', icon: 'place.fort', label: 'Rohtas Fort', side: 'right', media: 'rohtas' },
        { at: 'Kalinjar', icon: 'history.fire', label: 'Kalinjar: Sher Shah dies 1545', side: 'left' },
      ],
      media: ['rohtas', 'mughal-empire/sher-shah'],
      notes:
        'Empire ep. 208, 30:18–32:18. Sher Shah was killed by a gunpowder blast while attacking Kalinjar fort. ' +
        'In five years he had built roads, rest houses and the silver rupee. Ask: what did Humayun do right by waiting?',
    },
    {
      id: 'back-to-delhi',
      year: 1555,
      title: 'Back to Delhi',
      caption:
        'November 1554, the best month for marching. <b>Akbar</b>, aged 12, rides at the front of the army, while Humayun, who loves boats, ' +
        'floats down the <b>Kabul River</b>. Lahore in February, a battle at Sirhind, and on 23 July 1555 he sits on the throne in <b>Delhi</b>.',
      clear: true,
      rivers: ['Indus'],
      arrows: [
        { from: 'Kabul', via: ['Jalalabad'], to: 'Peshawar', label: 'by boat', token: '⛵', color: 'blue', curve: 0, seconds: 3 },
        { from: 'Peshawar', via: ['Rohtas Fort', 'Lahore', 'Sirhind'], to: 'Delhi', token: '🐎', color: 'red', curve: 0, after: 3, seconds: 4 },
      ],
      markers: [
        { at: 'Kabul', kind: 'city', side: 'left' },
        { at: 'Lahore', kind: 'city', label: 'Lahore, Feb 1555', side: 'left' },
        { at: 'Sirhind', icon: 'history.battle', label: 'Sirhind, June 1555', side: 'right' },
        { at: 'Delhi', icon: 'history.king', label: 'Delhi, 23 July 1555', side: 'right', media: 'sher-mandal' },
      ],
      notes:
        'Empire ep. 208, 32:18–35:11. Fifteen years after he was thrown out. He no longer needed the Persian horsemen: ' +
        'Kabul and Kandahar gave him an army of his own. The episode puts the last big battle near Lahore; most histories place it at Sirhind.',
    },
    {
      id: 'library-in-delhi',
      year: 1555,
      title: 'First, a library',
      caption:
        'In his fort in Delhi the first thing Humayun wants is a <b>library</b>: the Sher Mandal. The camels walk in with the books. ' +
        'Two great <b>Persian painters</b> set up a workshop and teach Indian artists. Mughal painting begins here.',
      rivers: false,
      view: { bbox: [70, 24, 84, 35] },
      media: ['sher-mandal', 'tree-house'],
      notes:
        'Empire ep. 208, 35:11–43:53. The painters were Mir Sayyid Ali and Abd al-Samad, who painted the tree-house picture. ' +
        'Humayun also took up an Indian custom: being weighed against gold that was then given to the poor. ' +
        'A shipwrecked Turkish admiral, Sidi Ali Reis, came to his court and told of his adventures at sea.',
    },
    {
      id: 'the-staircase',
      year: 1556,
      title: 'The staircase',
      caption:
        'One January evening Humayun is on the library roof when the call to prayer sounds. He turns on the steep steps, ' +
        'his foot catches in his long robe, and he falls. Three days later he dies. <b>Akbar</b>, 13, is emperor.',
      markers: [{ at: 'Kalanaur', icon: 'history.king', label: 'Kalanaur: Akbar crowned', side: 'right' }],
      media: ['sher-mandal', 'mughal-empire/akbar'],
      notes:
        'Empire ep. 208, 43:53–46:46. He had ruled Delhi again for only six months, and was 47. ' +
        'The episode reads a letter sent to Akbar saying the fall was only a bruise and not to worry. ' +
        'Akbar was away in the Punjab with Bairam Khan, and was crowned in a garden at Kalanaur.',
    },
    {
      id: 'humayuns-tomb',
      year: 1572,
      title: 'What the journey left behind',
      caption:
        "<b>Humayun's tomb</b> in Delhi: a great dome in a four-part garden. Its ideas came from what he saw on the run, " +
        'at Herat and Soltaniyeh. Sixty years later it became the pattern for the <b>Taj Mahal</b>.',
      clear: true,
      areas: null,
      countryLabels: false,
      view: { bbox: [42, 20, 84, 42] },
      arrows: [
        { from: 'Soltaniyeh', to: 'Delhi', label: 'the idea of a great dome', color: 'gold', dash: true, curve: -0.15, seconds: 4 },
        { from: 'Delhi', to: 'Agra', color: 'gold', dash: true, after: 4 },
      ],
      markers: [
        { at: 'Soltaniyeh', icon: 'place.monument', label: 'Soltaniyeh, 1312', side: 'below', media: 'soltaniyeh' },
        { at: 'Delhi', icon: 'place.monument', label: "Humayun's tomb, 1572", side: 'left', media: 'tomb' },
        { at: 'Agra', icon: 'place.monument', label: 'Taj Mahal, 1653', side: 'right', media: 'mughal-empire/taj' },
      ],
      media: ['tomb', 'soltaniyeh', 'mughal-empire/taj'],
      notes:
        "Empire ep. 208, 46:46–48:44. The tomb was built from 1565 for his widow Bega Begum, by a Persian architect. " +
        'The episode follows the historian Ebba Koch, who thinks Humayun planned much of it himself. ' +
        'Put the three pictures side by side: what is the same? Ask: would the Taj Mahal look as it does if Humayun had never lost his throne?',
    },
  ],
});
