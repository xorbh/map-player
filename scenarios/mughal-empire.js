// The Mughal Empire, 1500–1857. Uses the historical borders in data/history-south-asia.js,
// which exist for 1500, 1530, 1600, 1650, 1700, 1715, 1783 and 1800. A step can show any
// year in its caption; its borders come from the nearest snapshot (the chip says which).
Atlas.addScenario({
  id: 'mughal-empire',
  title: 'The Mughal Empire, 1526–1857',
  group: 'History',
  description: 'From Babur at Panipat to Bahadur Shah Zafar in exile: how the empire grew, peaked and shrank.',
  projection: 'equalEarth',
  center: 80,
  view: { bbox: [56, 6, 98, 42] },
  steps: [
    {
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
      notes:
        "Babur's father's family went back to Timur, and his mother's to Genghis Khan. Find Uzbekistan on the globe.",
    },
    {
      year: 1504,
      title: 'Babur takes Kabul',
      caption: 'Pushed out of his homeland, Babur crosses the mountains and makes <b>Kabul</b> his base.',
      arrows: [{ from: 'Andijan', to: 'Kabul', label: '1504', token: '🐎', color: 'purple' }],
      markers: [{ at: 'Kabul', kind: 'capital' }],
    },
    {
      year: 1526,
      title: 'The first battle of Panipat',
      caption:
        'Babur marches into India and beats Sultan Ibrahim Lodi at <b>Panipat</b>. ' +
        'His army has cannons, new to north India. The <b>Mughal Empire</b> begins.',
      history: { year: 1530, colors: { 'Mughal Empire': 'red', Vijayanagara: 'green', Rajputana: 'gold' } },
      arrows: [{ from: 'Kabul', via: ['Lahore'], to: 'Panipat', token: '🐎', color: 'purple' }],
      markers: [{ at: 'Panipat', icon: '⚔️', label: 'Panipat 1526', side: 'left' }],
      notes:
        "A year later Babur beat the Rajput king Rana Sanga at Khanwa (1527). Ask: Babur had 12,000 soldiers and Ibrahim " +
        'Lodi perhaps 100,000. Why might the smaller army win? (Cannons, tactics, horses.)',
    },
    {
      year: 1540,
      title: 'Humayun loses everything',
      caption:
        "Babur's son <b>Humayun</b> is beaten by <b>Sher Shah Suri</b> and flees west to Persia. " +
        'On the way, his son <b>Akbar</b> is born in the desert at Umerkot (1542).',
      history: { year: 1530, colors: { 'Mughal Empire': 'grey', 'Safavid Empire': 'teal' } },
      arrows: [{ from: 'Agra', via: ['Lahore', 'Umerkot', 'Kandahar'], to: 'Qazvin', label: 'Humayun flees to Persia', color: 'grey', curve: 0 }],
      markers: [{ at: 'Umerkot', label: 'Umerkot: Akbar born', kind: 'city', side: 'below' }],
      notes:
        'Sher Shah Suri ruled only 5 years but built the road we now call the Grand Trunk Road, and started the rupee coin.',
    },
    {
      year: 1556,
      title: 'Akbar',
      caption:
        'Humayun wins Delhi back in 1555 and dies a year later. <b>Akbar</b>, aged 13, wins the second battle of ' +
        'Panipat. By 1600 he rules most of the north.',
      history: { year: 1600, colors: { 'Mughal Empire': 'red', Vijayanagara: 'green' } },
      arrows: [{ from: 'Qazvin', via: ['Kandahar', 'Kabul'], to: 'Delhi', label: '1555: Humayun returns', color: 'red', labelAt: 0.35 }],
      markers: [
        { at: 'Panipat', icon: '⚔️', label: 'Panipat 1556', side: 'left' },
        { at: 'Fatehpur Sikri', label: 'Fatehpur Sikri', kind: 'capital', side: 'below' },
      ],
      notes: 'Akbar was 13. What would you do first if you were made emperor at 13?',
    },
    {
      year: 1650,
      title: 'Shah Jahan, the builder',
      caption: "Akbar's grandson <b>Shah Jahan</b> builds the <b>Taj Mahal</b> in Agra and a new city in Delhi, Shahjahanabad.",
      clear: true,
      history: { year: 1650, colors: { 'Mughal Empire': 'red' } },
      markers: [
        { at: 'Agra', icon: '🕌', label: 'Taj Mahal', side: 'right' },
        { at: 'Delhi', label: 'Shahjahanabad (Old Delhi)', kind: 'capital', side: 'left' },
      ],
      notes: 'Order of emperors so far: Babur → Humayun → Akbar → Jahangir → Shah Jahan. Can they say it back?',
    },
    {
      year: 1700,
      title: 'Aurangzeb: the biggest it ever got',
      caption:
        '<b>Aurangzeb</b> conquers Bijapur (1686) and Golconda (1687). The empire now reaches far into the south, ' +
        'but the <b>Marathas</b> under Shivaji and his sons keep fighting back.',
      history: { year: 1700, colors: { 'Mughal Empire': 'red' } },
      markers: [
        { at: 'Bijapur', icon: '⚔️', label: 'Bijapur 1686', side: 'left' },
        { at: 'Golconda', icon: '⚔️', label: 'Golconda 1687', side: 'right' },
        { at: 'Raigad', icon: '👑', label: 'Raigad: Shivaji crowned 1674', side: 'left' },
      ],
      notes:
        'Aurangzeb spent his last 25 years fighting in the Deccan and died there in 1707. ' +
        'Ask: why might a very big empire be harder to hold together?',
    },
    {
      year: 1715,
      title: 'The Marathas rise',
      caption: 'After Aurangzeb dies in 1707, the empire starts to break up. The <b>Marathas</b> grow stronger every year.',
      history: { year: 1715, colors: { 'Mughal Empire': 'red', Maratha: 'saffron' } },
    },
    {
      year: 1739,
      title: 'Nadir Shah raids Delhi',
      caption:
        "<b>Nadir Shah</b> of Persia defeats the Mughals at Karnal and loots Delhi. He carries off the " +
        '<b>Peacock Throne</b> and the <b>Koh-i-Noor</b> diamond.',
      arrows: [{ from: 'Mashhad', via: ['Kabul', 'Lahore'], to: 'Karnal', label: 'Nadir Shah 1739', token: '🐎', color: 'teal' }],
      markers: [{ at: 'Karnal', icon: '⚔️', label: 'Karnal', side: 'left' }],
      notes: 'Where is the Koh-i-Noor today? (In the British Crown Jewels in London.) 👀 Whose map: who should own it?',
    },
    {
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
      markers: [{ at: 'Plassey', icon: '⚔️', label: 'Plassey 1757', side: 'right' }],
      notes:
        'A trading company with its own army! A good link to the age of European sea voyages. ' +
        'The third battle of Panipat (1761) was Marathas against Ahmad Shah Abdali from Afghanistan.',
    },
    {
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
      markers: [{ at: 'Delhi', kind: 'capital' }, { at: 'Yangon', kind: 'city' }],
      notes:
        'Today\'s borders are shown here: the British ruled what is now India, Pakistan and Bangladesh. ' +
        '1526 to 1857 is 331 years. Ask: about how many generations is that?',
    },
  ],
});
