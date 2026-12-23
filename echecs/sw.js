/* Garde le jeu dans l'ordi pour qu'il marche sans Internet. La progression n'est pas concernée. */
const V = 'echecs-902ce64379db', F = ["./", "app.js", "brillants.js", "calcul.js", "champions.js", "couronne.js", "data.js", "dessins.js", "devine.js", "engine.js", "enligne.js", "finales.js", "fines.js", "icone-192.png", "icone-512.png", "idee.js", "lecon.js", "look.js", "maj.js", "manifest.webmanifest", "meute.js", "ouvertures.js", "parties.js", "phrases.js", "pieces.js", "plan.js", "planche.js", "pourquoi.js", "problemes.js", "progres.js", "puzzles.js", "rappel.js", "raz.js", "reglages.js", "repertoire.js", "reunir.js", "rival.js", "sacrifice.js", "seance.js", "signes.js", "stockfish-19.js", "stockfish-19.wasm", "strategie.js", "suite.js", "synchro.js", "themes.js", "titre.woff2", "traits.js", "univers.js", "version.js", "voix.js"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(F.map(f => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('echecs-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(async c => (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? await c.match('./') : null) || fetch(e.request)));
});
