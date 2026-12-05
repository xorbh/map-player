// Where the maps come from (README, "Maps on the server").
//   'files'   the scenario files: each <script src="scenarios/…"> line in index.html adds its map
//             as the page loads. This is how it has always worked.
//   'server'  the map server, which keeps the maps in D1: one request brings every live map, the
//             places they add and the Meanwhile links. Any maps the files added are replaced.
// ?maps=server or ?maps=files in the address overrides the setting, to try the other one:
//   index.html?maps=server#coffee
// The switch is the one line below. Loaded after js/places.js and before the scenario files.
(function () {
  const A = window.Atlas;
  A.mapsFrom = 'server';  // since 5 Dec 2026; the scenario files are the fallback while their <script> lines stay

  const asked = new URLSearchParams(location.search).get('maps');
  if (asked === 'server' || asked === 'files') A.mapsFrom = asked;

  const builtIn = { ...A.places };  // js/places.js, before any map adds its own
  // The map server is the voice server (js/voices-config.js, loaded just before this file), unless
  // Atlas.mapServer says otherwise; a local test server set for the voices is used for maps too
  // (localStorage 'map-voices:server', README "Trying it on your computer"). The request starts
  // now, while the rest of the page loads.
  let request = null;
  const start = () => {
    if (request || A.mapsFrom !== 'server') return request;
    let test = null;
    try { test = localStorage.getItem('map-voices:server'); } catch { /* storage switched off */ }
    const server = (A.mapServer || test || A.voiceServer || '').replace(/\/+$/, '');
    request = !server
      ? Promise.reject(new Error('no map server is set (Atlas.voiceServer in js/voices-config.js)'))
      : fetch(server + '/atlas').then((r) => {
        if (!r.ok) throw new Error(`the map server answered ${r.status}`);
        return r.json();
      });
    request.catch(() => {});  // reported by loadMaps
    return request;
  };
  start();

  // The player (and the voice notes, and admin.html) wait for this before using Atlas.scenarios.
  // Call it only after every scenario file has run: it replaces what they added.
  let done = null;
  A.loadMaps = function () {
    if (done) return done;
    if (A.mapsFrom !== 'server') return (done = Promise.resolve());
    done = start().then((d) => {
      A.scenarios.length = 0;
      A.scenarios.push(...d.scenarios);
      A.links.length = 0;
      A.links.push(...d.links);
      for (const k of Object.keys(A.places)) delete A.places[k];
      Object.assign(A.places, builtIn, d.places);
      A.mapsVersion = d.version;
    }).catch((err) => {
      A.mapsError = `Could not load the maps from the map server: ${err.message}.`;
      console.error('[map-player]', A.mapsError, A.scenarios.length ? 'Showing the maps from the files instead.' : '');
    });
    return done;
  };
})();
