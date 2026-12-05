// Where the voice server is (see "Voice notes" in README.md). Leave it empty and the maps
// play without voices. The admin page (admin.html) reads this too.
// It is the site's own /api (site/worker.js hands it to the server), so the site and its server
// share one address. The server's own address, https://map-voices.abhinav-c1f.workers.dev, works too.
window.Atlas.voiceServer = 'https://walkthemap.app/api';
