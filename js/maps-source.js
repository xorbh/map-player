// Where the maps come from: the map server, which keeps them in D1 (README, "Maps on the server").
// One request brings every live map, the places they add and the Meanwhile links.
//
// The live site asks the live server (Atlas.voiceServer, js/voices-config.js). A copy on this
// computer (localhost, or index.html opened from disk) asks the local test server instead,
// http://127.0.0.1:8795 (npm run dev in server/), so a map can be tried before it goes live.
//   ?server=live    a copy on this computer asks the live server
//   ?server=local   any copy asks the local test server
(function () {
  const A = window.Atlas;
  const LOCAL = 'http://127.0.0.1:8795';
  const onThisComputer = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const asked = new URLSearchParams(location.search).get('server');
  A.mapsLocal = asked === 'local' || asked === 'live' ? asked === 'local' : onThisComputer;
  A.mapServer = (A.mapsLocal ? LOCAL : A.voiceServer || '').replace(/\/+$/, '');

  // The request starts now, while the rest of the page loads.
  const request = (A.mapServer
    ? fetch(A.mapServer + '/atlas').then((r) => {
      if (!r.ok) throw new Error(`it answered ${r.status}`);
      return r.json();
    })
    : Promise.reject(new Error('no address is set (Atlas.voiceServer in js/voices-config.js)')));
  request.catch(() => {});  // reported by loadMaps

  // The player, the voice notes and admin.html wait for this before using Atlas.scenarios.
  let done = null;
  A.loadMaps = function () {
    done = done || request.then((d) => {
      A.scenarios.push(...d.scenarios);
      A.links.push(...d.links);
      Object.assign(A.places, d.places);
      A.mapsVersion = d.version;
    }).catch((err) => {
      A.mapsError = A.mapsLocal
        ? `Could not load the maps from the local test server (${LOCAL}): ${err.message}. Start it with  npm run dev  in server/, or add ?server=live to the address.`
        : `Could not load the maps: ${err.message}. Check the internet connection and reload.`;
      console.error('[map-player]', A.mapsError);
    });
    return done;
  };
})();
