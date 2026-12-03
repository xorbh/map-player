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
]);
