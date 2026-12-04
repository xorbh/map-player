// "Meanwhile" links: steps of different maps that happened at the same time.
// Each link shows on both steps: press T (or click the clock next to the year) to see them.
//
//   { a: 'map-id/step-id', b: 'map-id/step-id', note: 'One line shown with the link, on both sides' }
//   noteB: '…'   (optional) different words when the link is seen from step b
//
// A map's id is at the top of its file; each step's id is its first line. The player also adds
// matches of its own, by year, under "Also around this time": only write the links worth a sentence.
Atlas.addLinks([
  {
    a: 'coffee/seven-beans', b: 'mughal-empire/aurangzeb',
    note: 'Who was emperor when the seven beans arrived?',
  },
  {
    a: 'coffee/coffee-houses', b: 'mughal-empire/akbar',
    note: 'Istanbul’s first coffee house opened in about 1554, two years before Akbar became emperor.',
  },
  {
    a: 'coffee/from-india-to-the-world', b: 'mughal-empire/aurangzeb',
    note: 'Dutch ships carried Indian coffee to Java while old Aurangzeb was still fighting in the Deccan.',
  },
  {
    a: 'coffee/planters-arrive', b: 'mughal-empire/last-emperor',
    note: 'British planters were clearing the coffee hills when the last Mughal emperor lost his throne.',
  },
  {
    a: 'silk-road/number-for-nothing', b: 'ideas-travel/xuanzang-walks-to-nalanda',
    note: 'Brahmagupta wrote his rules for zero in 628. The next year Xuanzang set out on his walk to India.',
  },
  {
    a: 'indus-valley/ships-to-meluhha', b: 'beer/sumer',
    note: 'The Sumerians who drank beer through straws also bought red carnelian beads from the Indus cities.',
  },
  {
    a: 'indus-valley/great-bath', b: 'beer/egypt',
    note: 'Around the time Mohenjo-daro was being built, Egyptians were building the pyramids of Giza.',
  },
  {
    a: 'indus-valley/before-the-cities', b: 'beer/where-barley-began',
    note: 'Barley was first farmed in the Fertile Crescent; not long after, farmers at Mehrgarh were growing it too.',
  },
  {
    a: 'indus-valley/cities-on-the-indus', b: 'rivers-beyond-borders/indus-gave-india-its-name',
    note: 'The river the first cities grew along, and that later gave India its name.',
  },
  {
    a: 'ashoka/dhamma', b: 'ideas-travel/ashoka-sends-out-teachers',
    note: 'Follow Ashoka\'s messengers south: his son Mahinda takes the Buddha\'s teaching to Sri Lanka.',
  },
  {
    a: 'ashoka/empire-breaks-up', b: 'silk-road/silk-from-china',
    note: 'Soon after the Mauryan empire broke up, China\'s Han emperors began opening the routes that became the Silk Road.',
  },
  {
    a: 'vijayanagara/city-of-victory', b: 'mughal-empire/before-the-mughals',
    note: 'The same year on two maps: the big empire in the south is Vijayanagara at its height.',
  },
  {
    a: 'vijayanagara/krishnadevaraya', b: 'mughal-empire/first-battle-of-panipat',
    note: 'Babur won at Panipat while Krishnadevaraya ruled the south. Babur wrote that the king of Vijayanagara had the biggest lands and army of the rulers he had not conquered.',
  },
  {
    a: 'vijayanagara/talikota', b: 'mughal-empire/akbar',
    note: 'In 1565, the year of Talikota, the young Akbar began building the great fort at Agra.',
  },
  {
    a: 'europeans-in-india/calicut', b: 'mughal-empire/before-the-mughals',
    note: 'When Vasco da Gama landed, the Delhi Sultanate and Vijayanagara ruled much of India, and Babur was a teenage king in Central Asia.',
  },
  {
    a: 'europeans-in-india/the-english', b: 'mughal-empire/shah-jahan',
    note: 'While the English were building Fort St George in Madras, Shah Jahan was building the Taj Mahal.',
  },
  {
    a: 'europeans-in-india/the-dutch', b: 'coffee/from-india-to-the-world',
    note: 'The same Dutch company later carried coffee plants from India to Java.',
  },
  {
    a: 'europeans-in-india/plassey', b: 'mughal-empire/company-takes-over',
    note: 'The same story seen from the Mughal side: the empire shrinks as the Company grows.',
  },
  {
    a: 'marathas/crowned-at-raigad', b: 'coffee/seven-beans',
    note: 'Around the time Shivaji was crowned, the story says, seven coffee beans were planted in the hills of Karnataka.',
  },
  {
    a: 'marathas/war-with-aurangzeb', b: 'mughal-empire/aurangzeb',
    note: 'The same long war in the Deccan, seen from the Mughal side.',
  },
  {
    a: 'marathas/peshwas-ride-north', b: 'mughal-empire/nadir-shah-raids-delhi',
    note: 'Two years after Bajirao’s horsemen reached Delhi, Nadir Shah of Persia looted it.',
  },
  {
    a: 'marathas/confederacy', b: 'mughal-empire/company-takes-over',
    note: 'The same years: the Marathas are the biggest power, and the emperor rules little more than Delhi.',
  },
  {
    a: 'freedom-struggle/great-uprising', b: 'mughal-empire/last-emperor',
    note: 'The rebels of 1857 made the old Mughal emperor their leader; when they lost, he was sent away to Rangoon.',
  },
  {
    a: 'freedom-struggle/champaran', b: 'railways/gandhi-third-class',
    note: 'Gandhi reached Champaran by train, travelling third class like most Indians.',
  },
  {
    a: 'freedom-struggle/partition', b: 'railways/partition',
    note: 'Many of the millions who crossed the new border went by crowded trains.',
  },
  {
    a: 'freedom-struggle/partition', b: 'rivers-beyond-borders/punjab',
    note: 'The 1947 border cut Punjab, the land of five rivers, in two.',
  },
  {
    a: 'freedom-struggle/freedom-at-midnight', b: 'making-of-states/india-in-1947',
    note: 'Free India began as a patchwork of provinces and more than 560 princely states.',
  },
  {
    a: 'making-of-states/bombay-splits', b: 'rivers-beyond-borders/sharing-the-water',
    note: 'In 1960 Bombay State split in two in May, and India and Pakistan signed the Indus Waters Treaty in September.',
  },
  {
    a: 'storytelling/yakshagana', b: 'vijayanagara/talikota',
    note: 'The stone that first mentions Yakshagana was carved near Hampi in 1556, nine years before Vijayanagara fell.',
  },
  {
    a: 'storytelling/kathakali', b: 'mughal-empire/aurangzeb',
    note: 'Kathakali took shape in Kerala in the 1600s, far to the south of Aurangzeb\'s wars.',
  },
  {
    a: 'storytelling/opera-and-the-stage', b: 'railways/first-train',
    note: 'Bombay, 1853: the first train and the first Parsi theatre company in the same year. Soon the actors toured by rail.',
  },
  {
    a: 'storytelling/print-and-film', b: 'freedom-struggle/salt-march',
    note: 'India\'s first talking film came out in March 1931, a year after the Salt March.',
  },
  {
    a: 'humayun/thrown-out', b: 'mughal-empire/humayun-loses-everything',
    note: 'The same flight on the whole Mughal story: this map follows Humayun all the way there and back.',
  },
  {
    a: 'humayun/forgotten-diamonds', b: 'mughal-empire/nadir-shah-raids-delhi',
    note: 'The diamond Humayun left on a river bank may be the Koh-i-Noor that Nadir Shah carried off 200 years later.',
  },
  {
    a: 'humayun/library-in-delhi', b: 'coffee/coffee-houses',
    note: 'Istanbul\'s first coffee houses opened in about 1554, the year Humayun set out to win Delhi back.',
  },
  {
    a: 'humayun/the-staircase', b: 'mughal-empire/akbar',
    note: 'The 13-year-old who became emperor when his father fell: what Akbar did next.',
  },
  {
    a: 'humayun/humayuns-tomb', b: 'mughal-empire/shah-jahan',
    note: 'Humayun\'s tomb was the first draft; Shah Jahan\'s Taj Mahal, 60 years later, is the finished copy in white marble.',
  },
]);
