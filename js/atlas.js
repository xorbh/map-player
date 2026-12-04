// The shared registry. Loaded first, so data packs and scenario files can call it as
// they load:  Atlas.addData(name, topojson)  and  Atlas.addScenario({...}).
window.Atlas = {
  data: {},
  scenarios: [],
  places: {},
  addData(name, topology) {
    this.data[name] = topology;
  },
  addScenario(scenario) {
    if (!scenario || !scenario.id || !Array.isArray(scenario.steps)) {
      console.error('Atlas.addScenario: a scenario needs an id and a steps array', scenario);
      return;
    }
    this.scenarios.push(scenario);
  },
  addPlaces(places) {
    Object.assign(this.places, places);
  },

  // The icon library (data/icons.js): a meaning, such as 'rock.fire' or 'crop.rice', names a picture
  // and a label, so every map draws the same idea the same way. A marker's  icon: 'rock.fire'  uses it.
  //   Atlas.addIcons({ 'rock.fire': { file: 'icons/rock/fire.png', label: 'fire rock', topic: 'Rocks' } })
  icons: {},
  addIcons(icons) {
    Object.assign(this.icons, icons);
  },

  // Named routes (data/routes.js) that any map can draw as an arrow:  arrows: [{ route: 'silk-road' }].
  //   Atlas.addRoutes({ 'silk-road': { from: "Xi'an", via: ['Samarkand'], to: 'Istanbul', label: 'silk', color: 'gold' } })
  routes: {},
  addRoutes(routes) {
    Object.assign(this.routes, routes);
  },

  // "Meanwhile" links between steps of different maps (scenarios/links.js):
  //   Atlas.addLinks([{ a: 'coffee/seven-beans', b: 'mughal-empire/aurangzeb', note: '…' }])
  links: [],
  addLinks(list) {
    this.links.push(...[].concat(list || []));
  },

  // A step's year as a range of years, for matching steps of different maps that happened at the
  // same time:  1700 → [1700, 1700],  'c. 1670' → [1670, 1670],  '1696–1720s' → [1696, 1729],
  // '1500s–1600s' → [1500, 1699],  'c. 450 BCE' → [-450, -450],  '1st century' → [1, 100].
  // A step can give its own with  when: 1670  or  when: [1858, 1947].  'Today' and text without a
  // year (or a date like '1 June') give null: those steps are not matched.
  yearRange(y) {
    if (y == null || y === '' || y === false) return null;
    if (typeof y === 'number') return [y, y];
    if (Array.isArray(y)) return y.length ? [Math.min(...y), Math.max(...y)] : null;
    const s = String(y);
    if (/\b(today|now)\b/i.test(s)) return null;
    // A date in the year ('1 June', 'December'), as the monsoon map uses: not a year.
    if (/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b/i.test(s)) return null;
    const bce = /\bBCE?\b/.test(s);
    const century = s.match(/(\d+)(st|nd|rd|th)\s+century/i);
    if (century) {
      const c = +century[1];
      return bce ? [-c * 100, -(c * 100 - 99)] : [c * 100 - 99, c * 100];
    }
    const nums = [...s.matchAll(/(\d{1,4})(s?)(?!\d)/g)].map((m) => {
      const n = +m[1];
      const span = m[2] ? (n % 100 === 0 ? 99 : 9) : 0;
      return bce ? [-n, -n] : [n, n + span];
    });
    if (!nums.length) return null;
    const lo = Math.min(...nums.map((r) => r[0]));
    const hi = Math.max(...nums.map((r) => r[1]));
    return [lo, hi];
  },
};
