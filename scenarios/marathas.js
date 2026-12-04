// Shivaji and the Maratha forts, 1630–1818. Uses the historical borders for 1650, 1700, 1715,
// 1783 and 1815 (approximate: the parent notes say where they are rough), and the relief for the
// Sahyadri hills. Pictures and their credits: media/marathas/CREDITS.md
Atlas.addPlaces({
  'Shivneri': [73.86, 19.20], // hill fort above Junnar
  'Torna': [73.62, 18.28],
  'Rajgad': [73.68, 18.25],
  'Pratapgad': [73.58, 17.94],
  'Sindhudurg': [73.46, 16.04], // island fort off Malvan
  'Vijaydurg': [73.33, 16.56],
  'Kolaba': [72.86, 18.63], // sea fort off Alibag
  'Janjira': [72.96, 18.30],
  'Aurangabad': [75.34, 19.88],
  'Indore': [75.86, 22.72],
  'Attock': [72.24, 33.89], // Attock fort on the Indus
  'Bithoor': [80.27, 26.61],
});

Atlas.addScenario({
  id: 'marathas',
  title: 'Shivaji and the Maratha forts',
  group: 'History',
  color: 'saffron',
  description: 'From Shivaji’s hill forts in the Sahyadri to a power that reached Attock, Panipat and its fall in 1818.',
  projection: 'equalEarth',
  center: 80,
  view: { bbox: [66, 12, 88, 30] },
  // Pictures: media/marathas/CREDITS.md. Shivaji and Aurangzeb reuse the Mughal map's pictures
  // (credits in media/mughal/CREDITS.md).
  media: {
    shivneri: {
      image: 'media/marathas/shivneri.jpg',
      title: 'Shivneri hill',
      caption: 'The cliffs of Shivneri, photographed in 1919. Shivaji was born in the fort on top.',
      credit: 'Photo, 1919 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Shivneri_Hill.jpg',
    },
    rajgad: {
      image: 'media/marathas/rajgad.jpg',
      title: 'Rajgad',
      caption: 'The top of Rajgad, the Bale Killa, sits on a rocky peak. Walls run along the edges of the cliffs.',
      credit: 'Photo: Cj.samson, 2012 · CC BY 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Bali_Khila_Rajgad_Maharashtra.jpg',
    },
    pratapgad: {
      image: 'media/marathas/pratapgad.jpg',
      title: 'Pratapgad in the monsoon',
      caption: 'Mist, rain and steep paths. Imagine bringing a big army with elephants up here.',
      credit: 'Photo: Rizka, 2018 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Pratapgad_fort_during_the_rainy_season.jpg',
    },
    shivaji: {
      image: 'media/mughal/shivaji.jpg',
      title: 'Shivaji',
      caption: 'Painted in about 1675–85, close to Shivaji\'s own lifetime. It was collected by Nicolaes Witsen, a Dutch mayor of Amsterdam.',
      credit: 'Witsen album, c. 1675–85 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Shivaji_Witsen46.jpg',
    },
    aurangzeb: {
      image: 'media/mughal/aurangzeb.jpg',
      title: 'Aurangzeb',
      caption: 'The Mughal emperor from 1658 to 1707. He spent his last 25 years fighting in the Deccan.',
      credit: 'Mughal painting, 17th century · CC0',
      link: 'https://commons.wikimedia.org/wiki/File:Portrait_of_the_Emperor_Aurangzeb_MET_136889.jpg',
    },
    raigad: {
      image: 'media/marathas/raigad.jpg',
      title: 'The Nagarkhana gate, Raigad',
      caption: 'This great gate faces the place where the throne stood. Drums (nagara) were played from it.',
      credit: 'Photo: Nilamgandhre, 2013 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Nagarkhana,_Raigad_Fort,_India.jpg',
    },
    sindhudurg: {
      image: 'media/marathas/sindhudurg.jpg',
      title: 'Sindhudurg',
      caption: 'The fort covers a rocky island off Malvan. Its walls rise straight out of the sea.',
      credit: 'Photo: Aparnavenugopal, 2012 · CC BY 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Sindhudurg_Fort,_Back_Wall.jpg',
    },
    vijaydurg: {
      image: 'media/marathas/vijaydurg.jpg',
      title: 'Vijaydurg',
      caption: 'Dark stone walls by the mouth of a creek. Kanhoji Angre\'s ships were based here.',
      credit: 'Photo: Ravi Vaidyanathan, 2007 · CC BY 2.0 (cropped)',
      link: 'https://commons.wikimedia.org/wiki/File:Vijaydurg_fort_1.jpg',
    },
    kanhoji: {
      image: 'media/marathas/kanhoji.jpg',
      title: 'Kanhoji Angre',
      caption: 'A modern statue of the admiral at Alibag, near his sea fort of Kolaba.',
      credit: 'Photo: Pratishkhedekar, 2013 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Kanhoji_Angre_statue,_Alibag.jpg',
    },
    'shaniwar-wada': {
      image: 'media/marathas/shaniwar-wada.jpg',
      title: 'Shaniwar Wada, Pune',
      caption: 'A carved wooden balcony at the Peshwas\' palace, built in the 1730s. Most of the palace burned down in 1828; its walls and gates still stand.',
      credit: 'Photo: Kshitij Charania, 2016 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Shaniwar_Wada_by_Kshitij.jpg',
    },
    'panipat-bhau': {
      image: 'media/marathas/panipat-bhau.jpg',
      title: 'Sadashivrao Bhau at Panipat',
      caption: 'A detail from a painting of the battle made in Faizabad (Awadh) within about ten years of it. The Maratha commander rides into battle.',
      credit: 'Faizabad painting, c. 1761–70 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Detail_of_Sadashiv_Rao_on_horseback_from_a_larger_Faizabad-style_painting_of_the_Third_Battle_of_Panipat,_Mughal,_ca.1761%E2%80%931770.jpg',
    },
    'panipat-abdali': {
      image: 'media/marathas/panipat-abdali.jpg',
      title: 'Ahmad Shah Abdali at Panipat',
      caption: 'From the same painting: Ahmad Shah, king of Afghanistan, on horseback.',
      credit: 'Faizabad painting, c. 1761–70 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Detail_of_Ahmad_Shah_Abdali_on_horseback_from_a_larger_Faizabad-style_painting_of_the_Third_Battle_of_Panipat,_Mughal,_ca.1761%E2%80%931770.jpg',
    },
    'peshwa-court': {
      image: 'media/marathas/peshwa-court.jpg',
      title: 'The Peshwa and Nana Fadnavis, 1792',
      caption: 'The young Peshwa Sawai Madhavrao with his minister Nana Fadnavis, painted in Pune by the Scottish artist James Wales.',
      credit: 'James Wales, 1792 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Madhav_Rao_Narayan,_the_Maratha_Peshwa_with_Nana_Fadnavis_and_Attendants.jpg',
    },
  },
  steps: [
    {
      id: 'born-at-shivneri',
      year: 1630,
      title: 'A boy born in a hill fort',
      caption:
        '<b>Shivaji</b> is born in 1630 in <b>Shivneri</b>, a fort on a steep hill. His father serves the sultans of the ' +
        'Deccan; his mother <b>Jijabai</b> brings him up near <b>Pune</b>. To the north is the mighty <b>Mughal Empire</b>.',
      view: { bbox: [69.5, 14.5, 81, 24] },
      history: {
        year: 1650,
        colors: { 'Mughal Empire': 'red', Ahmadnagar: 'blue', Bijapur: 'green', Golkonda: 'purple' },
      },
      markers: [
        { at: 'Shivneri', icon: '🏰', label: 'Shivneri: Shivaji born 1630', side: 'left', media: 'shivneri' },
        { at: 'Pune', kind: 'city', side: 'right' },
      ],
      media: ['shivneri'],
      notes:
        'The date 19 February 1630 is the one the Maharashtra government uses; an older tradition says 1627. ' +
        'His father Shahaji Bhonsle was a general for the Ahmadnagar sultans and then for Bijapur, and held land around Pune. ' +
        'Borders: these are from 1650. The Mughals ended the Ahmadnagar sultanate in 1636 and Bijapur got the Pune country, ' +
        'so the blue Ahmadnagar shape is right for 1630 but out of date by 1650. ' +
        'Ask: find Pune. Which big kingdoms are its neighbours?',
    },
    {
      id: 'sahyadri-hills',
      title: 'The Sahyadri hills',
      caption:
        'Here the land is coloured by height. The <b>Sahyadri</b> hills (the Western Ghats) rise like a wall between the ' +
        'narrow <b>Konkan</b> coast and the high <b>Deccan</b> plateau. Their flat tops and cliffs are perfect for <b>forts</b>.',
      year: null,
      clear: true,
      history: null,
      relief: true,
      view: { bbox: [71.6, 15.2, 77.2, 20.6] },
      labels: [
        { at: [73.95, 17.0], text: 'Sahyadri', style: 'range', angle: -80, size: 1.2 },
        { at: [73.2, 18.75], text: 'Konkan', style: 'region', angle: -80, size: 0.85 },
        { at: [75.9, 18.6], text: 'Deccan plateau', style: 'region', size: 1.1 },
        { at: [72.3, 18.6], text: 'Arabian Sea', style: 'ocean' },
      ],
      markers: [
        { at: 'Shivneri', icon: '🏰', label: 'Shivneri', side: 'right' },
        { at: 'Rajgad', icon: '🏰', label: 'Rajgad', side: 'right' },
        { at: 'Raigad', icon: '🏰', label: 'Raigad', side: 'left' },
        { at: 'Pratapgad', icon: '🏰', label: 'Pratapgad', side: 'left' },
      ],
      notes:
        'The hills are layers of old lava (the Deccan Traps, about 66 million years old) that wear away into flat-topped ' +
        'hills with sheer sides. A fort on top needed only a gate or two, rock-cut water tanks and grain stores. ' +
        'In the monsoon the paths turn to mud and the streams flood, so big armies with horses, elephants and heavy guns ' +
        'from the plains struggled, while local soldiers from the valleys (the Mavals) knew every path. Maharashtra has ' +
        'hundreds of forts; how many Shivaji held is counted differently (often "about 300"). ' +
        'Ask: what would you need on a hilltop to hold out for months?',
    },
    {
      id: 'torna-and-rajgad',
      relief: true,
      year: 'c. 1646',
      title: 'Torna and Rajgad',
      caption:
        'As a teenager, Shivaji and his friends take the hill fort of <b>Torna</b>. On the next hill he builds up ' +
        '<b>Rajgad</b>, the "king\'s fort". It is his capital for about 25 years.',
      view: { bbox: [72.4, 17.3, 75.1, 19.6] },
      clear: true,
      markers: [
        { at: 'Torna', icon: '🚩', label: 'Torna c. 1646', side: 'left' },
        { at: 'Rajgad', icon: '🏰', label: 'Rajgad', side: 'right', media: 'rajgad' },
        { at: 'Pune', kind: 'city', side: 'right' },
        { at: 'Shivneri', icon: '🏰', label: 'Shivneri', side: 'right' },
      ],
      media: ['rajgad'],
      notes:
        'Sources give 1645, 1646 or 1647 for Torna; Shivaji was about 16. A story says treasure found while repairing ' +
        'Torna paid for the work at Rajgad (then called Murumbdev). Several early forts changed hands by talks or by ' +
        'winning over their commanders more than by fighting, while Bijapur was busy elsewhere. ' +
        'Rajgad was the capital until the move to Raigad in the early 1670s. ' +
        'Ask: why put a capital on a hilltop and not in a town?',
    },
    {
      id: 'pratapgad',
      year: 1659,
      title: 'Afzal Khan at Pratapgad',
      caption:
        'Bijapur sends a big army under <b>Afzal Khan</b> to crush Shivaji. Shivaji waits in the forest fort of ' +
        '<b>Pratapgad</b>. The two leaders meet below the fort, a fight breaks out, Afzal Khan is killed, and his army is beaten.',
      clear: true,
      relief: false,
      history: { year: 1650, colors: { 'Mughal Empire': 'red', Bijapur: 'green', Golkonda: 'purple' } },
      view: { bbox: [70.5, 14.0, 79.5, 21.5] },
      arrows: [{ from: 'Bijapur', to: 'Pratapgad', label: 'Afzal Khan', token: '🐘', color: 'green', curve: 0.25 }],
      markers: [
        { at: 'Pratapgad', icon: '⚔️', label: 'Pratapgad 1659', side: 'left', media: 'pratapgad' },
        { at: 'Rajgad', icon: '🏰', label: 'Rajgad', side: 'left' },
      ],
      media: ['pratapgad'],
      notes:
        '10 November 1659. The two sides tell it differently: Maratha accounts say Afzal Khan seized Shivaji in an embrace ' +
        'and struck first with a dagger; Bijapur and Persian accounts blame Shivaji. Shivaji wore armour under his clothes ' +
        'and had "tiger claws" (wagh nakh) hidden in his hand. Afzal Khan\'s tomb is at the foot of the fort. ' +
        'Borders: the grey shape around Pune is the 1650 "Ahmadnagar" in this data, which by then was really split between ' +
        'Bijapur and the Mughals. Ask: why might the two sides tell the same story so differently?',
    },
    {
      id: 'agra-escape',
      year: 1666,
      title: 'Visit to Agra, and the escape',
      caption:
        'In 1665 a Mughal army forces Shivaji to give up many forts. He goes to <b>Agra</b> to meet Emperor ' +
        '<b>Aurangzeb</b>, feels insulted at court, and is kept under guard. Then he <b>escapes</b>, the story says hidden in ' +
        'baskets of sweets, and gets home in disguise.',
      view: { bbox: [67, 14.5, 85, 30.5] },
      history: { year: 1650, colors: { 'Mughal Empire': 'red', Bijapur: 'green', Golkonda: 'purple' } },
      clear: true,
      arrows: [
        { from: 'Rajgad', to: 'Agra', label: 'to Agra, 1666', labelAt: 0.6, token: '🐎', color: 'saffron', curve: 0.15 },
        { from: 'Agra', to: 'Rajgad', label: 'the escape', labelAt: 0.4, token: '🧺', color: 'saffron', dash: true, curve: 0.3, delay: 1800 },
      ],
      markers: [
        { at: 'Agra', kind: 'capital', label: 'Agra', side: 'right' },
        { at: 'Rajgad', icon: '🏰', label: 'Rajgad', side: 'left' },
      ],
      media: ['shivaji', 'aurangzeb'],
      notes:
        'Treaty of Purandar, June 1665, with the Mughal general Mirza Raja Jai Singh: Shivaji gave up 23 forts. ' +
        'At Agra (12 May 1666, the emperor\'s birthday court) he was made to stand among lower-ranked nobles, and protested. ' +
        'He got away in August 1666. The sweet-basket story is the famous one; historians accept the escape, but the details ' +
        'come from later chronicles. He reached Rajgad in disguise some weeks later (sources differ). By 1670 he had won ' +
        'back most of the forts, including Kondhana (Sinhagad). Ask: how would you get home 1,000 km without being recognised?',
    },
    {
      id: 'crowned-at-raigad',
      year: 1674,
      title: 'Crowned at Raigad',
      caption:
        'On <b>6 June 1674</b>, at the hill fort of <b>Raigad</b>, Shivaji is crowned <b>Chhatrapati</b>, a king in his own ' +
        'right. Now he can make treaties as an equal with any ruler.',
      clear: true,
      history: null,
      view: { bbox: [71.8, 16.6, 75.6, 19.8] },
      arrows: [{ from: 'Mumbai', to: 'Raigad', label: 'English envoy', token: '📜', color: 'pink', curve: 0.3 }],
      markers: [
        { at: 'Mumbai', kind: 'city', label: 'Bombay', side: 'right' },
        { at: 'Raigad', icon: '👑', label: 'Raigad 1674', side: 'left', media: 'raigad' },
        { at: 'Rajgad', icon: '🏰', label: 'Rajgad', side: 'right' },
        { at: 'Pune', kind: 'city', side: 'right' },
      ],
      media: ['raigad', 'shivaji'],
      notes:
        'The ceremony was led by Gaga Bhatt, a scholar from Varanasi; a second ceremony followed in September after ' +
        'Jijabai died, days after the first. The English at Bombay sent an envoy, Henry Oxenden, and signed a treaty. ' +
        'Shivaji ran his kingdom with a council of eight ministers (the Ashta Pradhan). He died at Raigad in April 1680. ' +
        'Ask: he already ruled a lot of land. Why would a crown still matter?',
    },
    {
      id: 'sea-forts',
      year: '1660s–1720s',
      title: 'Sea forts and a navy',
      caption:
        'Shivaji also builds a <b>navy</b> and <b>sea forts</b>, like <b>Sindhudurg</b> on an island off Malvan. Later the ' +
        'admiral <b>Kanhoji Angre</b> rules the coast from Kolaba and Vijaydurg, and makes ships pay to pass.',
      view: { bbox: [70.6, 14.6, 75.6, 20.2] },
      clear: true,
      markers: [
        { at: 'Sindhudurg', icon: '🏰', label: 'Sindhudurg', side: 'right', media: 'sindhudurg' },
        { at: 'Vijaydurg', icon: '⛵', label: 'Vijaydurg', side: 'left', media: 'vijaydurg' },
        { at: 'Kolaba', icon: '⛵', label: 'Kolaba (Alibag)', side: 'left' },
        { at: 'Janjira', icon: '🏰', label: 'Janjira (Siddis)', side: 'left' },
        { at: 'Mumbai', kind: 'city', label: 'Bombay (English)', side: 'right' },
        { at: 'Panaji', kind: 'city', label: 'Goa (Portuguese)', side: 'right' },
      ],
      media: ['sindhudurg', 'vijaydurg', 'kanhoji'],
      notes:
        'Sindhudurg was built 1664–67. Vijaydurg (Gheria) was an older fort that Shivaji took and made stronger. ' +
        'The coast was crowded: the Siddis of Janjira (allies of the Mughals; their island fort was never taken), the ' +
        'Portuguese in Goa and Bassein, the English in Bombay. Shivaji is often called the father of the Indian Navy. ' +
        'Kanhoji Angre (c. 1669–1729) was admiral (Sarkhel) from about 1698 and asked ships for passes and fees, as the ' +
        'Portuguese did with their own passes. The English called him a pirate. A naval base in Mumbai, INS Angre, is ' +
        'named after him. Ask: who would call him a pirate, and who an admiral?',
    },
    {
      id: 'war-with-aurangzeb',
      year: '1681–1707',
      title: 'The long war with Aurangzeb',
      caption:
        'Shivaji dies in 1680. <b>Aurangzeb</b> comes south himself with a huge army. He captures Shivaji\'s son ' +
        '<b>Sambhaji</b> and has him killed, but the Marathas fight on for over <b>25 years</b>, led by Rajaram and then ' +
        'Queen <b>Tarabai</b>.',
      clear: true,
      history: { year: 1700, colors: { 'Mughal Empire': 'red' } },
      view: { bbox: [66, 9, 90, 31] },
      arrows: [
        { from: [74.64, 26.45], to: 'Aurangabad', label: 'Aurangzeb 1681', token: '🐘', color: 'red', curve: 0.1 },
        { from: 'Raigad', to: 'Gingee', label: 'Rajaram 1689', color: 'saffron', dash: true, delay: 1500 },
      ],
      markers: [
        { at: 'Raigad', icon: '🏰', label: 'Raigad', side: 'left' },
        { at: 'Gingee', icon: '🏰', label: 'Gingee (Jinji)', side: 'right' },
        { at: 'Ahmednagar', icon: '⚱️', label: 'Aurangzeb dies 1707', side: 'right' },
        { at: 'Bijapur', icon: '⚔️', label: 'Bijapur 1686', side: 'left' },
        { at: 'Golconda', icon: '⚔️', label: 'Golconda 1687', side: 'right' },
      ],
      media: ['aurangzeb'],
      notes:
        'Aurangzeb left Ajmer in 1681, reached the Deccan in 1682 and never went back north. He took Bijapur (1686) and Golconda (1687). ' +
        'Sambhaji was captured in 1689 and put to death. Rajaram escaped to Gingee (Jinji) in Tamil Nadu, which held out ' +
        'for years. After Rajaram died in 1700 his widow Tarabai led the fight for her young son. Aurangzeb died near ' +
        'Ahmednagar in 1707 and is buried at Khuldabad. Borders: on this 1700 map the whole Deccan is Mughal. On paper ' +
        'it was, but Maratha bands raided far and wide and collected taxes. ' +
        'Ask: who wins a war when one side holds the cities and the other holds the hills?',
    },
    {
      id: 'peshwas-ride-north',
      year: '1720–1758',
      title: 'The Peshwas ride north',
      caption:
        'Shivaji\'s grandson <b>Shahu</b> is king at Satara, but his chief ministers, the <b>Peshwas</b>, run things from ' +
        '<b>Pune</b>. Their horsemen ride north: <b>Bajirao</b> reaches Delhi in 1737, and by <b>1758</b> Maratha armies stand ' +
        'at <b>Attock</b> on the Indus.',
      clear: true,
      history: { year: 1715, colors: { 'Mughal Empire': 'red', Maratha: 'saffron' }, names: { Maratha: 'Marathas' } },
      view: { bbox: [64, 13, 90, 36] },
      arrows: [
        { from: 'Pune', via: ['Indore'], to: 'Delhi', label: 'Bajirao 1737', token: '🐎', color: 'saffron', curve: 0 },
        { from: 'Delhi', via: ['Lahore'], to: 'Attock', label: '1758', token: '🚩', color: 'saffron', curve: 0, delay: 1800 },
      ],
      markers: [
        { at: 'Pune', kind: 'capital', label: 'Pune: the Peshwas', side: 'right', media: 'shaniwar-wada' },
        { at: 'Delhi', kind: 'city', side: 'right' },
        { at: 'Attock', icon: '🚩', label: 'Attock 1758', side: 'left' },
      ],
      media: ['shaniwar-wada'],
      notes:
        'Shahu was freed by the Mughals in 1707. Balaji Vishwanath became Peshwa in 1713; his son Bajirao I (Peshwa 1720–40) ' +
        'led the push north into Malwa and Bundelkhand and raided the edge of Delhi in 1737. The Marathas often collected ' +
        '"chauth" (a quarter of the land tax) rather than ruling directly. In 1758 Raghunathrao took Lahore and his men ' +
        'reached Attock (some went on to Peshawar). People later spoke of Maratha power "from Attock to Cuttack". ' +
        'Borders: the saffron is the small 1715 homeland, to show where they started; there are no borders for 1758 here. ' +
        'Ask: how far is it from Pune to Attock? (About 1,800 km in a straight line.)',
    },
    {
      id: 'panipat-1761',
      year: 1761,
      title: 'The third battle of Panipat',
      caption:
        '<b>Ahmad Shah Abdali</b>, king of Afghanistan, marches into India. On <b>14 January 1761</b> his army meets the ' +
        'Marathas at <b>Panipat</b>. It is one of the biggest battles of its century, and the Marathas lose terribly.',
      clear: true,
      history: null,
      view: { bbox: [61, 17, 84, 37] },
      arrows: [
        { from: 'Kandahar', via: ['Kabul', 'Lahore'], to: 'Panipat', label: 'Abdali', token: '🐎', color: 'teal', curve: 0 },
        { from: 'Pune', via: ['Gwalior', 'Delhi'], to: 'Panipat', label: 'Marathas', token: '🐎', color: 'saffron', curve: 0, labelAt: 0.3 },
      ],
      markers: [
        { at: 'Panipat', icon: '⚔️', label: 'Panipat 1761', side: 'left', media: 'panipat-bhau' },
        { at: 'Kandahar', kind: 'capital', side: 'left' },
        { at: 'Pune', kind: 'capital', side: 'right' },
        { at: 'Delhi', kind: 'city', side: 'right' },
      ],
      media: ['panipat-bhau', 'panipat-abdali'],
      notes:
        'Abdali (also called Durrani) was joined by Najib ud-Daula and by Shuja-ud-Daula of Awadh; the Marathas, led by ' +
        'Sadashivrao Bhau, had few allies. Cut off from food for weeks, they finally attacked. The Peshwa\'s son Vishwasrao ' +
        'and Sadashivrao were killed, and tens of thousands of soldiers and pilgrims with the army died; numbers vary a lot ' +
        'between sources. Abdali went home soon after, and in Punjab the Sikhs grew strong. The Marathas recovered within ' +
        'about ten years. Ask: Panipat saw great battles in 1526, 1556 and 1761. Why there? (Flat open ground on the road ' +
        'from the north-west to Delhi.)',
    },
    {
      id: 'confederacy',
      year: 1783,
      title: 'A confederacy of Maratha houses',
      caption:
        'After Panipat the Marathas rise again, now as a <b>confederacy</b>: the Peshwa in <b>Pune</b> and great families ' +
        'with their own lands: <b>Scindia</b> (Gwalior), <b>Holkar</b> (Indore), <b>Gaekwad</b> (Baroda) and <b>Bhonsle</b> (Nagpur).',
      clear: true,
      history: {
        year: 1783,
        colors: {
          'Maratha Confederacy': 'saffron', 'Mahratta states': 'saffron', 'British East India Company': 'pink',
          Mysore: 'green', Golconda: 'purple',
        },
        names: {
          'Mahratta states': 'Maratha lands (Scindia)', India: 'East India Company', Bengal: 'Bengal (Company)',
          Madras: 'Madras (Company)', Golconda: "Nizam's Hyderabad",
        },
      },
      // The region names would sit on top of Nagpur, so this step names the regions itself.
      highlightLabels: false,
      labels: [
        { at: [76.6, 19.4], text: 'Maratha Confederacy', style: 'region', size: 1.1 },
        { at: [75.6, 28.2], text: 'Maratha lands (Scindia)', style: 'region' },
        { at: [87.6, 24.6], text: 'East India Company', style: 'region' },
        { at: [78.3, 16.4], text: "Nizam's Hyderabad", style: 'region', size: 0.9 },
        { at: [76.3, 12.6], text: 'Mysore', style: 'region', size: 0.9 },
      ],
      view: { bbox: [65, 11, 92, 33] },
      markers: [
        { at: 'Pune', kind: 'capital', label: 'Pune: Peshwa', side: 'left', media: 'peshwa-court' },
        { at: 'Gwalior', kind: 'capital', label: 'Gwalior: Scindia', side: 'right' },
        { at: 'Indore', kind: 'capital', label: 'Indore: Holkar', side: 'right' },
        { at: 'Vadodara', kind: 'capital', label: 'Baroda: Gaekwad', side: 'left' },
        { at: 'Nagpur', kind: 'capital', label: 'Nagpur: Bhonsle', side: 'right' },
      ],
      media: ['peshwa-court'],
      notes:
        'A confederacy is a group of partners: they usually stood together against outsiders but often quarrelled. ' +
        'The cities are the capitals we know them by; the Scindias ruled from Ujjain until they moved to Gwalior in 1810, ' +
        'the Holkars from Maheshwar (under Queen Ahilyabai, 1767–95) until Indore became the capital in 1818, and the ' +
        'Gaekwads from Songadh before Baroda. ' +
        'Mahadji Scindia brought the Mughal emperor back to Delhi in 1772 and from 1784 was the real power there. The first ' +
        'war with the British (1775–82) ended in a draw at the Treaty of Salbai. Borders: the data splits Maratha land into ' +
        'two shapes; both are saffron. Ask: what is good and bad about many leaders instead of one?',
    },
    {
      id: 'company-wins',
      year: 1818,
      title: 'The Company wins',
      caption:
        'The British <b>East India Company</b> fights three wars with the Marathas. In <b>1818</b> the last Peshwa, ' +
        '<b>Bajirao II</b>, gives up and is sent far north to Bithoor. Scindia, Holkar and Gaekwad keep their thrones, ' +
        'but under the British.',
      clear: true,
      highlightLabels: true,
      history: { year: 1815, colors: { 'British East India Company': 'pink' }, names: { 'British East India Company': 'East India Company' } },
      view: { bbox: [65, 9, 92, 33] },
      arrows: [{ from: 'Pune', to: 'Bithoor', label: 'Bajirao II sent away', labelAt: 0.3, color: 'grey', dash: true, curve: 0.15 }],
      markers: [
        { at: 'Pune', icon: '⚔️', label: 'Pune 1817–18', side: 'left' },
        { at: 'Bithoor', kind: 'city', side: 'right' },
        { at: 'Gwalior', kind: 'city', side: 'left' },
        { at: 'Indore', kind: 'city', side: 'left' },
        { at: 'Vadodara', kind: 'city', label: 'Baroda', side: 'left' },
      ],
      notes:
        'The three Anglo-Maratha wars: 1775–82, 1803–05 (the Company took Delhi in 1803) and 1817–18. In the last, the ' +
        'Peshwa\'s army lost at Khadki near Pune in November 1817; Bajirao II surrendered in June 1818 and lived on a ' +
        'pension at Bithoor near Kanpur. His adopted son Nana Sahib was a leader of the 1857 uprising there. Gwalior, ' +
        'Indore and Baroda stayed princely states until they joined India after 1947. Borders: in this 1815 data the ' +
        '"Maratha Confederacy" shape wrongly spreads over Punjab, Sindh and Hyderabad, so only Company land is coloured. ' +
        'Ask: why might the Company win when the Maratha houses did not fight together?',
    },
  ],
});
