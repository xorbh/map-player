// The Mughal Empire, 1500–1857. Uses the historical borders in data/history-south-asia.js,
// which exist for 1500, 1530, 1600, 1650, 1700, 1715, 1783 and 1800. A step can show any
// year in its caption; its borders come from the nearest snapshot (the chip says which).
Atlas.addScenario({
  id: 'mughal-empire',
  title: 'The Mughal Empire, 1526–1857',
  group: 'History',
  color: 'red', // this map's colour in Meanwhile lists
  description: 'From Babur at Panipat to Bahadur Shah Zafar in exile: how the empire grew, peaked and shrank.',
  projection: 'equalEarth',
  center: 80,
  view: { bbox: [56, 6, 98, 42] },
  // Pictures, used by steps and markers below. Credits and sources: media/mughal/CREDITS.md
  media: {
    babur: {
      image: 'media/mughal/babur-qunduz.jpg',
      title: "Babur",
      caption: "Babur at Qunduz in 1511. Babur wrote his own life story, the <i>Baburnama</i>. This copy of it was painted around 1598, for his grandson Akbar.",
      credit: "Baburnama, c. 1598 · Public domain",
      link: "https://commons.wikimedia.org/wiki/File:Babur_at_Qunduz_in_January_1511_(portrait_noted_for_its_likeness_to_Babur)._Baburnama_of_1598.jpg",
    },
    "babur-kabul": {
      image: 'media/mughal/babur-kabul.jpg',
      title: "Babur rides into Kabul",
      caption: "Kabul was Babur's home base for more than 20 years before he turned to India.",
      credit: "Baburnama, late 1500s · Public domain",
      link: "https://commons.wikimedia.org/wiki/File:Babur_entering_Kabul,_from_Illuminated_manuscript_Baburnama.jpg",
    },
    "babur-garden": {
      image: 'media/mughal/babur-garden.jpg',
      title: "Babur plans a garden",
      caption: "Babur loved gardens. Here he lays out the Garden of Fidelity, split into four parts by water channels. The Taj Mahal's garden follows the same plan.",
      credit: "Baburnama, c. 1590 · Public domain",
      link: "https://commons.wikimedia.org/wiki/File:Babur_supervising_the_laying_out_of_the_Garden_of_Fidelity_in_Kabul_(facing_double_page).jpg",
    },
    "panipat-1526": {
      image: 'media/mughal/panipat-1526.jpg',
      title: "The first battle of Panipat, 1526",
      caption: "Painted for the <i>Baburnama</i> across two pages. Can you find the guns? Babur tied carts together to make a wall for his gunners.",
      credit: "Baburnama, c. 1598 · Public domain",
      link: "https://commons.wikimedia.org/wiki/File:Battle_of_Panipat_(20_April_1526)._Baburnama_of_1598.jpg",
    },
    humayun: {
      image: 'media/mughal/humayun.jpg',
      title: "Humayun",
      caption: "Painted in Kabul around 1550–55 by Abd al-Samad, a Persian artist who joined Humayun during his exile.",
      credit: "Abd al-Samad, c. 1550–55 · Public domain",
      link: "https://commons.wikimedia.org/wiki/File:Contemporary_Humayun_portrait_in_Kabul_(1550-56).jpg",
    },
    "sher-shah": {
      image: 'media/mughal/sher-shah-rohtas.jpg',
      title: "Sher Shah Suri takes Rohtas fort",
      caption: "Sher Shah, who drove Humayun out of India, capturing the fort of Rohtasgarh in Bihar. Painted for the <i>Akbarnama</i>, the history of Akbar's reign.",
      credit: "Akbarnama, c. 1595–1600 · Public domain",
      link: "https://commons.wikimedia.org/wiki/File:Sher_Shah_Suri%27s_capture_of_Rohtasgarh_fort.png",
    },
    akbar: {
      image: 'media/mughal/akbar-aged.jpg',
      title: "Akbar",
      caption: "Akbar in old age, painted by Govardhan around 1635, after Akbar had died. He ruled for almost 50 years (1556–1605).",
      credit: "Govardhan, c. 1635 · CC0",
      link: "https://commons.wikimedia.org/wiki/File:Govardhan_-_Portrait_of_the_Aged_Akbar_-_1971.78_-_Cleveland_Museum_of_Art.tif",
    },
    "panipat-1556": {
      image: 'media/mughal/panipat-1556.jpg',
      title: "Hemu is captured, 1556",
      caption: "At the second battle of Panipat, Hemu was hit by an arrow and captured. The win made the 13-year-old Akbar safe on his throne.",
      credit: "Akbarnama, c. 1595–1600 · Public domain",
      link: "https://commons.wikimedia.org/wiki/File:The_defeat_of_Hemu,_Akbarnama.jpg",
    },
    fatehpur: {
      image: 'media/mughal/fatehpur-sikri.jpg',
      title: "Fatehpur Sikri",
      caption: "The red sandstone city Akbar built in the 1570s. It was the capital for only about 14 years.",
      credit: "Photo: A. Savin, 2016 · FAL",
      link: "https://commons.wikimedia.org/wiki/File:Fatehpur_Sikri_near_Agra_2016-03_img08.jpg",
    },
    "shah-jahan": {
      image: 'media/mughal/shah-jahan-throne.jpg',
      title: "Shah Jahan on the Peacock Throne",
      caption: "Painted by Govardhan around 1635. The real throne was covered in gold and jewels; Nadir Shah carried it off to Persia in 1739.",
      credit: "Govardhan, c. 1635 · Public domain",
      link: "https://commons.wikimedia.org/wiki/File:Shah_Jahan_on_The_Peacock_Throne_(alt,_original_upload).jpg",
    },
    taj: {
      image: 'media/mughal/taj-mahal.jpg',
      title: "The Taj Mahal",
      caption: "Built between 1632 and 1653 by Shah Jahan as a tomb for his wife Mumtaz Mahal.",
      credit: "Photo: Yann (edited by King of Hearts), 2010 · CC BY-SA 4.0",
      link: "https://commons.wikimedia.org/wiki/File:Taj_Mahal,_Agra,_India_edit2.jpg",
    },
    aurangzeb: {
      image: 'media/mughal/aurangzeb.jpg',
      title: "Aurangzeb",
      caption: "Shah Jahan's son. He ruled for 49 years (1658–1707), longer than any other Mughal except Akbar.",
      credit: "Mughal painting, 17th century · CC0",
      link: "https://commons.wikimedia.org/wiki/File:Portrait_of_the_Emperor_Aurangzeb_MET_136889.jpg",
    },
    shivaji: {
      image: 'media/mughal/shivaji.jpg',
      title: "Shivaji",
      caption: "Painted in about 1675–85, close to Shivaji's own lifetime. It was collected by Nicolaes Witsen, a Dutch mayor of Amsterdam.",
      credit: "Witsen album, c. 1675–85 · Public domain",
      link: "https://commons.wikimedia.org/wiki/File:Shivaji_Witsen46.jpg",
    },
    "nadir-shah": {
      image: 'media/mughal/nadir-shah.jpg',
      title: "Nadir Shah",
      caption: "Painted in 1740, a year after he looted Delhi.",
      credit: "Muhammad Pana, 1740 · Public domain",
      link: "https://commons.wikimedia.org/wiki/File:Nadir_Shah,_Victoria_%26_Albert.jpg",
    },
    plassey: {
      image: 'media/mughal/clive-mir-jafar.jpg',
      title: "Clive meets Mir Jafar after Plassey",
      caption: "Painted around 1760 by the English artist Francis Hayman. 👀 Whose picture? It was made to be shown in London.",
      credit: "Francis Hayman, c. 1760 · Public domain",
      link: "https://commons.wikimedia.org/wiki/File:Lord_Clive_meeting_with_Mir_Jafar_after_the_Battle_of_Plassey.jpg",
    },
    zafar: {
      image: 'media/mughal/bahadur-shah-zafar.jpg',
      title: "Bahadur Shah Zafar",
      caption: "The last Mughal emperor, photographed in May 1858, aged 82, before he was sent away to Rangoon. He was also a fine Urdu poet.",
      credit: "Photo: Robert Tytler and Charles Shepherd, 1858 · Public domain",
      link: "https://commons.wikimedia.org/wiki/File:Bahadur_Shah_Zafar.jpg",
    },
  },
  steps: [
    {
      id: 'before-the-mughals',
      year: 1500,
      title: 'Before the Mughals',
      caption:
        'The <b>Delhi Sultanate</b> rules the north. In the south is the great <b>Vijayanagara</b> empire. ' +
        'Far to the north-west, in the Fergana valley, lives a young prince called <b>Babur</b>.',
      history: {
        year: 1500,
        colors: { 'Sultanate of Delhi': 'blue', Vijayanagara: 'green', 'Timurid Emirates': 'purple' },
      },
      markers: [{ at: 'Andijan', label: 'Andijan: Babur born 1483', kind: 'city' }],
      media: ['babur'],
      notes:
        "Babur's father's family went back to Timur, and his mother's to Genghis Khan. Find Uzbekistan on the globe.",
    },
    {
      id: 'babur-takes-kabul',
      year: 1504,
      title: 'Babur takes Kabul',
      caption: 'Pushed out of his homeland, Babur crosses the mountains and makes <b>Kabul</b> his base.',
      arrows: [{ from: 'Andijan', to: 'Kabul', label: '1504', token: '🐎', color: 'purple' }],
      markers: [{ at: 'Kabul', kind: 'capital', media: 'babur-kabul' }],
      media: ['babur-kabul', 'babur-garden'],
    },
    {
      id: 'first-battle-of-panipat',
      year: 1526,
      title: 'The first battle of Panipat',
      caption:
        'Babur marches into India and beats Sultan Ibrahim Lodi at <b>Panipat</b>. ' +
        'His army has cannons, new to north India. The <b>Mughal Empire</b> begins.',
      history: { year: 1530, colors: { 'Mughal Empire': 'red', Vijayanagara: 'green', Rajputana: 'gold' } },
      arrows: [{ from: 'Kabul', via: ['Lahore'], to: 'Panipat', token: '🐎', color: 'purple' }],
      markers: [{ at: 'Panipat', icon: '⚔️', label: 'Panipat 1526', side: 'left', media: 'panipat-1526' }],
      media: ['panipat-1526'],
      notes:
        "A year later Babur beat the Rajput king Rana Sanga at Khanwa (1527). Ask: Babur had 12,000 soldiers and Ibrahim " +
        'Lodi perhaps 100,000. Why might the smaller army win? (Cannons, tactics, horses.)',
    },
    {
      id: 'humayun-loses-everything',
      year: 1540,
      title: 'Humayun loses everything',
      caption:
        "Babur's son <b>Humayun</b> is beaten by <b>Sher Shah Suri</b> and flees west to Persia. " +
        'On the way, his son <b>Akbar</b> is born in the desert at Umerkot (1542).',
      history: { year: 1530, colors: { 'Mughal Empire': 'grey', 'Safavid Empire': 'teal' } },
      arrows: [{ from: 'Agra', via: ['Lahore', 'Umerkot', 'Kandahar'], to: 'Qazvin', label: 'Humayun flees to Persia', color: 'grey', curve: 0 }],
      markers: [{ at: 'Umerkot', label: 'Umerkot: Akbar born', kind: 'city', side: 'below' }],
      media: ['humayun', 'sher-shah'],
      notes:
        'Sher Shah Suri ruled only 5 years but built the road we now call the Grand Trunk Road, and started the rupee coin.',
    },
    {
      id: 'akbar',
      year: 1556,
      title: 'Akbar',
      caption:
        'Humayun wins Delhi back in 1555 and dies a year later. <b>Akbar</b>, aged 13, wins the second battle of ' +
        'Panipat. By 1600 he rules most of the north.',
      history: { year: 1600, colors: { 'Mughal Empire': 'red', Vijayanagara: 'green' } },
      arrows: [{ from: 'Qazvin', via: ['Kandahar', 'Kabul'], to: 'Delhi', label: '1555: Humayun returns', color: 'red', labelAt: 0.35 }],
      markers: [
        { at: 'Panipat', icon: '⚔️', label: 'Panipat 1556', side: 'left', media: 'panipat-1556' },
        { at: 'Fatehpur Sikri', label: 'Fatehpur Sikri', kind: 'capital', side: 'below', media: 'fatehpur' },
      ],
      media: ['akbar', 'panipat-1556', 'fatehpur'],
      notes: 'Akbar was 13. What would you do first if you were made emperor at 13?',
    },
    {
      id: 'shah-jahan',
      year: 1650,
      title: 'Shah Jahan, the builder',
      caption: "Akbar's grandson <b>Shah Jahan</b> builds the <b>Taj Mahal</b> in Agra and a new city in Delhi, Shahjahanabad.",
      clear: true,
      history: { year: 1650, colors: { 'Mughal Empire': 'red' } },
      markers: [
        { at: 'Agra', icon: '🕌', label: 'Taj Mahal', side: 'right', media: 'taj' },
        { at: 'Delhi', label: 'Shahjahanabad (Old Delhi)', kind: 'capital', side: 'left', media: 'shah-jahan' },
      ],
      media: ['shah-jahan', 'taj'],
      notes: 'Order of emperors so far: Babur → Humayun → Akbar → Jahangir → Shah Jahan. Can they say it back?',
    },
    {
      id: 'aurangzeb',
      year: 1700,
      title: 'Aurangzeb: the biggest it ever got',
      caption:
        '<b>Aurangzeb</b> conquers Bijapur (1686) and Golconda (1687). The empire now reaches far into the south, ' +
        'but the <b>Marathas</b> under Shivaji and his sons keep fighting back.',
      history: { year: 1700, colors: { 'Mughal Empire': 'red' } },
      markers: [
        { at: 'Bijapur', icon: '⚔️', label: 'Bijapur 1686', side: 'left' },
        { at: 'Golconda', icon: '⚔️', label: 'Golconda 1687', side: 'right' },
        { at: 'Raigad', icon: '👑', label: 'Raigad: Shivaji crowned 1674', side: 'left', media: 'shivaji' },
      ],
      media: ['aurangzeb', 'shivaji'],
      notes:
        'Aurangzeb spent his last 25 years fighting in the Deccan and died there in 1707. ' +
        'Ask: why might a very big empire be harder to hold together?',
    },
    {
      id: 'marathas-rise',
      year: 1715,
      title: 'The Marathas rise',
      caption: 'After Aurangzeb dies in 1707, the empire starts to break up. The <b>Marathas</b> grow stronger every year.',
      history: { year: 1715, colors: { 'Mughal Empire': 'red', Maratha: 'saffron' } },
    },
    {
      id: 'nadir-shah-raids-delhi',
      year: 1739,
      title: 'Nadir Shah raids Delhi',
      caption:
        "<b>Nadir Shah</b> of Persia defeats the Mughals at Karnal and loots Delhi. He carries off the " +
        '<b>Peacock Throne</b> and the <b>Koh-i-Noor</b> diamond.',
      arrows: [{ from: 'Mashhad', via: ['Kabul', 'Lahore'], to: 'Karnal', label: 'Nadir Shah 1739', token: '🐎', color: 'teal' }],
      markers: [{ at: 'Karnal', icon: '⚔️', label: 'Karnal', side: 'left', media: 'nadir-shah' }],
      media: ['nadir-shah', 'shah-jahan'],
      notes: 'Where is the Koh-i-Noor today? (In the British Crown Jewels in London.) 👀 Whose map: who should own it?',
    },
    {
      id: 'company-takes-over',
      year: 1783,
      title: 'A company takes over',
      caption:
        'The Mughal emperor now rules little more than Delhi. The <b>Marathas</b> are the biggest power, and the British ' +
        '<b>East India Company</b> has taken Bengal after winning at Plassey (1757).',
      clear: true,
      history: {
        year: 1783,
        colors: { 'British East India Company': 'pink', 'Maratha Confederacy': 'saffron', 'Mahratta states': 'saffron', Mysore: 'green' },
        // The dataset calls one Company territory "India"; relabel so the map doesn't confuse.
        names: { India: 'East India Company', Bengal: 'Bengal (Company)', Madras: 'Madras (Company)', 'Mahratta states': 'Maratha states' },
      },
      markers: [{ at: 'Plassey', icon: '⚔️', label: 'Plassey 1757', side: 'right', media: 'plassey' }],
      media: ['plassey'],
      notes:
        'A trading company with its own army! A good link to the age of European sea voyages. ' +
        'The third battle of Panipat (1761) was Marathas against Ahmad Shah Abdali from Afghanistan.',
    },
    {
      id: 'last-emperor',
      year: 1857,
      title: 'The last emperor',
      caption:
        'After the great uprising of <b>1857</b>, the British send the last Mughal emperor, <b>Bahadur Shah Zafar</b>, ' +
        'into exile in Rangoon (Yangon). He dies there in 1862. The empire lasted 331 years.',
      history: null,
      clear: true,
      countries: { India: 'pink', Pakistan: 'pink', Bangladesh: 'pink' },
      highlightLabels: false,
      view: { bbox: [62, 6, 102, 38] },
      arrows: [{ from: 'Delhi', to: 'Yangon', label: 'Exiled 1858', color: 'red' }],
      markers: [{ at: 'Delhi', kind: 'capital' }, { at: 'Yangon', kind: 'city', media: 'zafar' }],
      media: ['zafar'],
      notes:
        'Today\'s borders are shown here: the British ruled what is now India, Pakistan and Bangladesh. ' +
        '1526 to 1857 is 331 years. Ask: about how many generations is that?',
    },
  ],
});
