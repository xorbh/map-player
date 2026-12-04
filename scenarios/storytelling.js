// Storytellers: how India carried its stories before they were written down, and what happened
// when new tools arrived. The line through the map runs from picture to performance: a scroll and a
// song (Bengal), a painted cloth lit by a lamp (Rajasthan), the story acted all night (Karnataka),
// actors who never speak (Kerala); then the curtained stage and opera, the printing press, film,
// television and the phone. The dates of the old traditions are rough: the notes say how rough.
Atlas.addPlaces({
  'Naya': [87.6, 22.26],            // the scroll painters' village in Pingla, Paschim Medinipur
  'Shahpura': [74.92, 25.62],       // GeoNames (CC BY 4.0)
  'Jodhpur': [73.02, 26.24],        // same as the deserts map
  'Udupi': [74.75, 13.34],          // same as the railways map
  'Kurugodu': [76.83, 15.35],       // Ballari district: the 1556 inscription
  'Kottarakkara': [76.77, 9.0],
  'Cheruthuruthy': [76.28, 10.75],  // Kerala Kalamandalam
  'Florence': [11.25, 43.77],
  'YouTube, California': [-122.4, 37.6],
});

Atlas.addScenario({
  id: 'storytelling',
  title: 'Storytellers: from painted scrolls to phone screens',
  group: 'History',
  color: 'purple',
  description: 'How stories were carried before books: a scroll and a song in Bengal, a lamp-lit cloth in Rajasthan, all-night plays in Karnataka and Kerala; then the stage, the press, films, TV and the phone.',
  contributor: { name: 'Sneha', photo: 'media/storytelling/contributor-sneha.jpg' },
  cover: 'media/storytelling/yakshagana.jpg',
  projection: 'equalEarth',
  center: 80,
  media: {
    'patua-scroll': {
      image: 'media/storytelling/patua-scroll.jpg',
      title: 'Unrolling a scroll',
      caption: 'A scroll painter in Pingla shows her scroll. Each box is one moment of the story, and each has its own verse of the song.',
      credit: 'Photo: Contact Base (WB) · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Patachitra_attracting_tourists.jpg',
    },
    'patua-painting': {
      image: 'media/storytelling/patua-painting.jpg',
      title: 'Learning to paint',
      caption: 'The painting is learnt at home, parent to child. Even the walls of the village are painted.',
      credit: 'Photo: Ghoshavijit21 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Pattachitra,_Art_Of_Bengal.jpg',
    },
    'pabuji-phad': {
      image: 'media/storytelling/pabuji-phad.jpg',
      title: 'A phad of Pabuji',
      caption: 'Part of a phad in the National Museum, New Delhi. The hero sits large in the middle; around him are the scenes of his story. How many horses can you find?',
      credit: 'Photo: Nomu420 · CC BY-SA 3.0',
      link: 'https://commons.wikimedia.org/wiki/File:Pabuji_ka_phad_01.JPG',
    },
    bhopa: {
      image: 'media/storytelling/bhopa.jpg',
      title: 'The Bhopa and his fiddle',
      caption: 'A museum model of a Bhopa in his red robe, playing the ravanhatta in front of the phad.',
      credit: 'Photo: Yann Forget, Bharatiya Lok Kala Museum, Udaipur · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Bhopa,_folk_art,_Bharatiya_Lok_Kala_Museum,_Udaipur,_India.jpg',
    },
    yakshagana: {
      image: 'media/storytelling/yakshagana.jpg',
      title: 'A Yakshagana actor',
      caption: 'The headdress, the jewellery and the painted face tell you who this is before a word is said.',
      credit: 'Photo: Vinay.hegde2 · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Yakshagana_Performance.jpg',
    },
    'kathakali-stage': {
      image: 'media/storytelling/kathakali-stage.jpg',
      title: 'Kathakali at a temple festival',
      caption: 'Find the two actors, the drummers and the singers. Who is telling the story? Kottayam, 2023.',
      credit: 'Photo: Vis M · CC0',
      link: 'https://commons.wikimedia.org/wiki/File:Kathakali_performance_(2023)_02.jpg',
    },
    'kathakali-makeup': {
      image: 'media/storytelling/kathakali-makeup.jpg',
      title: 'Painting the face',
      caption: 'An actor paints his own face before the play. The colour tells the audience what kind of character is coming.',
      credit: 'Photo: Sujith Sam · CC BY-SA 4.0',
      link: 'https://commons.wikimedia.org/wiki/File:Chuttikuthal_(makeup)_for_Kathakali_dance_(India,_2022)_07.jpg',
    },
    kalighat: {
      image: 'media/storytelling/kalighat.jpg',
      title: 'A Kalighat picture, about 1880',
      caption: 'Ravana fights Hanuman. Scroll painters who moved to Calcutta painted single pictures like this, quickly, to sell to pilgrims.',
      credit: 'Kalighat school, about 1880 · Public domain (scan: Will, CC BY 2.0)',
      link: 'https://commons.wikimedia.org/wiki/File:The_demon_ravana_fighting_with_the_ape_hanuman,_1880,_kalighat_school.jpg',
    },
    'ravi-varma-print': {
      image: 'media/storytelling/ravi-varma-print.jpg',
      title: 'A print from the Ravi Varma Press',
      caption: 'Bhima with his mace. A press could make thousands of copies, cheap enough for any home.',
      credit: 'Ravi Varma Press · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Vintage_Bhim_oleograph_litho_Ravi_Varma_Press_B.jpg',
    },
    'raja-harishchandra': {
      image: 'media/storytelling/raja-harishchandra.jpg',
      title: 'Raja Harishchandra, 1913',
      caption: 'A scene from India\'s first feature film. It had no sound: someone read the words out, and musicians played in the hall.',
      credit: 'Dadasaheb Phalke, 1913 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:A_scene_from_film,_Raja_Harishchandra_(1913).jpg',
    },
    'alam-ara': {
      image: 'media/storytelling/alam-ara.jpg',
      title: 'Alam Ara, 1931',
      caption: 'Read the poster: "All talking, singing and dancing". India\'s first film with sound had seven songs.',
      credit: 'Poster, 1931 · Public domain',
      link: 'https://commons.wikimedia.org/wiki/File:Alam_Ara_poster,_1931.jpg',
    },
  },
  steps: [
    {
      id: 'stories-before-writing',
      title: 'Stories before writing',
      caption:
        'Long before most people could read, India\'s great stories were <b>carried in people\'s heads</b>. ' +
        'How do you remember a story that lasts all night? You <b>paint</b> it, <b>sing</b> it or <b>act</b> it. ' +
        'Every region mixed the three in its own way.',
      view: { bbox: [46, 5, 99, 37] }, // extra sea on the left: the caption box sits there
      showStates: true,
      states: { 'West Bengal': 'red', Rajasthan: 'saffron', Karnataka: 'gold', Kerala: 'green' },
      key: [
        { icon: 'art.painting', label: 'a picture' },
        { icon: 'art.music', label: 'song and music' },
        { icon: 'art.theatre', label: 'acting' },
      ],
      notes:
        'This map was suggested by Sneha. Her idea: before written history there was oral history, and each region ' +
        'passed it on with its own mix of picture, music and performance. The four coloured states are the four ' +
        'stops. They run from "the picture leads" to "the body leads", and (roughly) from older to newer. ' +
        'Ask first: how would you remember a very long story with no book?',
    },
    {
      id: 'patachitra',
      year: 'c. 1200s',
      title: 'Bengal: a scroll and a song',
      caption:
        'A <b>Patua</b> paints a story down a long scroll, box by box, like a comic strip. Then the Patua walks ' +
        'from village to village, unrolls it one picture at a time and <b>sings</b> what is happening in each. ' +
        'This is <b>Patachitra</b>: pata is cloth, chitra is picture.',
      view: { bbox: [83.5, 20.3, 91.5, 27.6] },
      clear: true,
      key: null,
      markers: [
        { at: 'Naya', icon: 'art.painting', label: 'Naya, the painters\' village', side: 'left', media: 'patua-scroll' },
        { at: 'Kolkata', kind: 'city', side: 'right' },
      ],
      media: ['patua-scroll', 'patua-painting'],
      notes:
        'The date is rough. The Patuas (also called Chitrakars, "picture makers") are usually traced to about the ' +
        '13th century, but nobody knows when they began; a 7th-century book, the Harshacharita, already describes ' +
        'a showman telling a story from a painted cloth. The song is called pater gaan. Many Patuas are Muslims who ' +
        'paint and sing Hindu stories such as the Ramayana and the snake goddess Manasa. They also make new ' +
        'scrolls about news: floods, the 2004 tsunami, health. Odisha has its own Pattachitra, a temple painting ' +
        'tradition around Puri: related name, different art.',
    },
    {
      id: 'phad',
      year: 'c. 1300s',
      title: 'Rajasthan: a painted cloth lit by a lamp',
      caption:
        'A <b>phad</b> is a painted cloth about five metres long with a hero\'s whole life on it. At night the ' +
        '<b>Bhopa</b> sings the story and plays his fiddle, and the <b>Bhopi</b> holds a lamp to the scene they ' +
        'have reached. Picture, music and two performers.',
      view: { bbox: [68.5, 22.8, 79.5, 30.6] },
      clear: true,
      markers: [
        { at: 'Shahpura', icon: 'art.painting', label: 'Shahpura: the phad painters', side: 'right', media: 'pabuji-phad' },
        { at: 'Jodhpur', kind: 'city', side: 'left' },
      ],
      labels: [{ at: [72.4, 27.3], text: 'Marwar', style: 'region' }],
      media: ['pabuji-phad', 'bhopa'],
      notes:
        'The best-known phad tells of Pabuji, a Rathore hero of Marwar said to have lived in the 14th century; ' +
        'another, twice as long, tells of Devnarayan. The cloth is treated as a travelling temple: it is set up ' +
        'at dusk, the story is sung through the night and the phad is rolled up before dawn. The Bhopa\'s fiddle ' +
        'is the ravanhatta, which he makes himself. Phads are painted by Joshi families of Shahpura and Bhilwara. ' +
        'Dates: a British officer described a phad ceremony in 1819 and the oldest dated phad is from 1867, but ' +
        'cloth does not last, so the tradition is older than the cloths that survive. Compare with Bengal: the ' +
        'scroll is unrolled a box at a time; the phad hangs open and the lamp does the choosing.',
    },
    {
      id: 'yakshagana',
      year: '1500s',
      title: 'Karnataka: the story steps off the cloth',
      caption:
        'On the Karnataka coast there is no painting. The <b>actors are the picture</b>, in great headdresses ' +
        'and painted faces. A singer, the <b>Bhagavata</b>, tells the story; drums drive it on; the actors dance ' +
        'and make up their own words, often all night. This is <b>Yakshagana</b>.',
      view: { bbox: [70.5, 11, 79.5, 18.6] },
      clear: true,
      areas: [{
        polygon: [[74.1, 14.8], [74.5, 13.8], [74.75, 13.0], [74.95, 12.4], [75.45, 12.4], [75.2, 13.0], [75.0, 13.8], [74.7, 14.8]],
        color: 'purple', label: 'Yakshagana coast', labelAt: [72.9, 13.9], opacity: 0.45,
      }],
      markers: [
        { at: 'Udupi', icon: 'art.theatre', label: 'Udupi', side: 'right', media: 'yakshagana' },
        { at: 'Kurugodu', icon: 'history.scroll', label: 'Kurugodu: carved in stone, 1556', side: 'right' },
      ],
      media: ['yakshagana'],
      notes:
        'The date comes from a stone inscription of 1556 at a temple in Kurugodu (Ballari district, near Hampi) ' +
        'recording land given to performers; the art itself is older. The singer directs the whole play and is ' +
        'called its "first actor". The drums are the chande and the maddale. The songs are fixed, but the actors ' +
        'make up their spoken lines as they go, so no two nights are the same. About thirty professional troupes ' +
        '(melas) tour from November to May, when the rain has stopped. What changed from the phad: the picture ' +
        'is gone, and people have become the picture.',
    },
    {
      id: 'kathakali',
      year: '1600s',
      title: 'Kerala: the actors never speak',
      caption:
        'In <b>Kathakali</b> the actors do not say a word. Singers stand behind them and sing the story; the ' +
        'actors tell it with their <b>hands, eyes and faces</b>. The face paint is a code: <b>green</b> is a ' +
        'hero, and a red "knife" moustache on green is a proud villain.',
      view: { bbox: [72.3, 7.8, 80.3, 13.3] },
      clear: true,
      areas: null,
      markers: [
        { at: 'Kottarakkara', icon: 'art.theatre', label: 'Kottarakkara: where it began', side: 'right', media: 'kathakali-stage' },
        { at: 'Cheruthuruthy', icon: 'place.school', label: 'Kalamandalam school, 1930', side: 'right' },
      ],
      media: ['kathakali-stage', 'kathakali-makeup'],
      notes:
        'Katha is story, kali is play. Kathakali took shape in the 1600s. Tradition says the ruler of Kottarakkara ' +
        'wrote eight plays on the Ramayana (Ramanattam), to be acted one a night, and Kathakali grew from them; ' +
        'its roots in older temple theatre go back much further. There are 24 main hand signs (mudras). The drums ' +
        'are the chenda and the maddalam. A play ran from dusk to dawn. Kerala Kalamandalam, the school founded ' +
        'by the poet Vallathol in 1930, kept the art alive when its royal patrons were gone. The arc so far: ' +
        'picture with song, picture with song and lamp, actors with their own words, actors with no words at all.',
    },
    {
      id: 'opera-and-the-stage',
      year: 1853,
      title: 'Opera and the stage with a curtain',
      caption:
        'Europe had sung stories too. <b>Opera</b> began in Florence in 1598, just as Kathakali was taking shape. ' +
        'The British brought the indoor stage with a curtain to Bombay and Calcutta. From 1853 <b>Parsi theatre</b> ' +
        'companies filled that stage with Indian stories and dozens of songs.',
      view: { bbox: [-15, 0, 100, 60] },
      clear: true,
      showStates: false,
      states: null,
      countries: { India: 'purple' },
      markers: [
        { at: 'Florence', icon: 'art.music', label: 'Florence: first opera, 1598', side: 'right' },
        { at: 'London', kind: 'city', side: 'left' },
        { at: 'Mumbai', icon: 'art.theatre', label: 'Bombay: Parsi theatre, 1853', side: 'left' },
        { at: 'Kolkata', kind: 'city', label: 'Calcutta', side: 'right' },
      ],
      arrows: [{ from: 'London', to: 'Mumbai', color: 'purple', dash: true, label: 'the stage with a curtain', curve: -0.18 }],
      notes:
        'The first opera we know of is Dafne by Jacopo Peri, sung in Florence in 1598; its music is mostly lost. ' +
        'Like Kathakali it is a whole story told in song, with costume and an orchestra. The old Indian forms ' +
        'were played in the open, with the audience all around; the new stage was indoors, with a frame, a ' +
        'curtain, painted scenery and tickets. The first Parsi company played in Bombay in 1853 (the year of ' +
        'India\'s first train) and by 1860 there were more than twenty; they toured the country by rail. They ' +
        'started with Shakespeare, added songs, then turned to Indian epics and legends. The same year in Lucknow ' +
        'Inder Sabha, a play sung all the way through, was first staged. Bombay\'s Royal Opera House opened in ' +
        '1911 and is India\'s only opera house still standing. This was a mixing, not a replacing.',
    },
    {
      id: 'print-and-film',
      year: '1894–1931',
      title: 'Pictures that print, pictures that move',
      caption:
        'In 1894 <b>Ravi Varma</b>\'s press in Bombay began printing gods and heroes for every wall. In 1896 the ' +
        'first <b>films</b> were shown in the city. In 1913 Phalke made India\'s first feature film, from an old ' +
        'story, and in 1931 films began to talk and to <b>sing</b>.',
      view: { countries: 'India', pad: 1.06 },
      clear: true,
      markers: [
        { at: 'Mumbai', icon: 'art.film', label: 'Bombay: press 1894, films 1896', side: 'left', media: 'raja-harishchandra' },
        { at: 'Kolkata', icon: 'art.painting', label: 'Calcutta: Kalighat pictures', side: 'right', media: 'kalighat' },
      ],
      media: ['kalighat', 'ravi-varma-print', 'raja-harishchandra', 'alam-ara'],
      notes:
        'Print first: in the 1800s scroll painters settled by the Kali temple in Calcutta and painted single ' +
        'sheets for pilgrims, a story picture that no longer needed its singer. Ravi Varma\'s press (1894) made ' +
        'thousands of copies; cheap prints then put the Kalighat painters out of work. Film: the Lumière ' +
        'brothers\' films were shown at Watson\'s Hotel, Bombay, on 7 July 1896. Dadasaheb Phalke, who had worked ' +
        'in printing (he is said to have worked at Ravi Varma\'s press), made Raja Harishchandra in 1913; men ' +
        'played the women\'s parts, as on the old stages. Alam Ara (1931) came from the Parsi theatre world and ' +
        'had seven songs; a film of Inder Sabha the next year had about seventy. Ask: why do Indian films sing? ' +
        'Because Indian stories always did. No copy of Alam Ara survives.',
    },
    {
      id: 'tv-and-the-phone',
      year: '1959–2005',
      title: 'The story comes home, then into your hand',
      caption:
        'In 1959 <b>television</b> began in Delhi. When the <b>Ramayan</b> was shown on Sunday mornings in 1987, ' +
        'streets emptied and neighbours crowded round one set. In 2005 <b>YouTube</b> began in California. Now ' +
        'anyone with a phone can tell a story to the world.',
      view: 'world',
      clear: true,
      markers: [
        { at: 'Delhi', icon: 'art.tv', label: 'Delhi: television, 1959', side: 'left' },
        { at: 'YouTube, California', icon: 'art.phone', label: 'California: YouTube, 2005', side: 'left' },
      ],
      notes:
        'Doordarshan began as an experiment on 15 September 1959; daily programmes came in 1965 and colour and a ' +
        'national channel in 1982. Ramayan ran from January 1987 to July 1988, with an estimated 80 to 100 ' +
        'million viewers; the BBC reported deserted streets and people garlanding their sets. It is the same ' +
        'epic the Patua, the Bhopa and the Kathakali actor tell. Something to do: Patuas, Yakshagana troupes ' +
        'and Kathakali schools now post their own performances, so find one of each and watch a few minutes. ' +
        'And notice the ending: a lit picture in the dark with a voice telling the story is where the phad began.',
    },
    ...Atlas.steps.quiz({
      id: 'who-tells-it-how',
      title: 'Who tells it how?',
      caption:
        'The tools changed: scroll, lamp, stage, press, camera, phone. The stories and the singing stayed. ' +
        'Which way of telling lives where? Say it out loud, then <b>click the icon</b> to see.',
      view: { bbox: [46, 5, 99, 37] }, // extra sea on the left: the caption box sits there
      markers: [
        { at: 'Naya', icon: 'art.painting', label: 'Patachitra: a scroll and a song', side: 'right' },
        { at: 'Shahpura', icon: 'art.lamp', label: 'Phad: a cloth lit by a lamp', side: 'right' },
        { at: 'Udupi', icon: 'art.drum', label: 'Yakshagana: acted all night', side: 'right' },
        { at: 'Kottarakkara', icon: 'art.theatre', label: 'Kathakali: actors who never speak', side: 'right' },
      ],
    }).map((st) => ({
      ...st,
      year: null,
      countries: null,
      showStates: true,
      states: { 'West Bengal': 'red', Rajasthan: 'saffron', Karnataka: 'gold', Kerala: 'green' },
      notes:
        'Press 0 to hide the answers again. To try at home: pick one short story and tell it twice, once as a ' +
        'paper scroll you unroll and sing, once as a one-minute video. What did each tool make easy, and what ' +
        'did it leave out? More traditions will be added to this map as we learn them.',
    })),
  ],
});
