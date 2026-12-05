// Where the maps come from: the map server, which keeps them in D1 (README, "Maps on the server").
// One request brings every live map, the places they add and the Meanwhile links.
//
// The live site asks the live server (Atlas.voiceServer, js/voices-config.js). The site on this
// computer (npm run dev-site, http://127.0.0.1:8790) asks its own /api, which has the local test
// database, so a map can be tried before it goes live.
//   ?server=live    ask the live server, wherever the page is
(function () {
  const A = window.Atlas;
  const LOCAL_SITE = 'http://127.0.0.1:8790';
  const onThisComputer = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const live = new URLSearchParams(location.search).get('server') === 'live';
  A.mapsLocal = onThisComputer && !live;
  A.mapServer = (A.mapsLocal ? (location.protocol === 'file:' ? '' : location.origin + '/api') : A.voiceServer || '').replace(/\/+$/, '');

  // The request starts now, while the rest of the page loads.
  const request = (A.mapServer
    ? fetch(A.mapServer + '/atlas').then((r) => {
      if (!r.ok) throw new Error(`it answered ${r.status}`);
      return r.json();
    })
    : Promise.reject(new Error(A.mapsLocal ? 'a page opened from disk has no map server' : 'no address is set (Atlas.voiceServer in js/voices-config.js)')));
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
        ? `Could not load the maps on this computer: ${err.message}. Run  npm run dev-site  and open ${LOCAL_SITE}, or add ?server=live to the address.`
        : `Could not load the maps: ${err.message}. Check the internet connection and reload.`;
      console.error('[map-player]', A.mapsError);
    });
    return done;
  };
})();
