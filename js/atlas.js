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
};
