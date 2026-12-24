/* La voix d'Einstein, « Gustave » : on la télécharge une fois, elle reste sur l'appareil et marche sans Internet.
   Le calcul est dans gustave-ouvrier.js et gustave.wasm. Modèle : Pocket TTS, de Kyutai (CC BY 4.0). Voix toute prête, qui n'imite personne. */
/* L'accent d'Einstein : le texte est écrit comme il le prononce, juste avant d'être dit. n : 0 léger (rien ne change), 1 marqué, 2 très marqué.
   Ce qu'il faut comprendre du premier coup ne bouge pas : les cases (« cé six »), les nombres, le nom des pièces, les couleurs, « jouer », « bouger », « piège », et les mots qu'on prendrait pour un autre (« fous » et « vous », « rouge » et « ruche »). */
{
const GARDE = /^(?:(?:re)?jou(?!r|jou)\p{L}*|jeux?|bouge\p{L}*|bougé\p{L}*|pièg\p{L}*|piég\p{L}*|génies?|géniale?s?|gé|gens|juillet|juin|jeudi|gin|sages?|pages?|caves?|neuves?|vides?|monde|aides?|cases?|bases?|phases?|roses?|rouges?|jaunes?|oranges?|rangées?|graves?|nage|cage|juge\p{L}*|jugé\p{L}*|gilet|giuoco|blancs?|blanches?|deux|douze|quatorze|quinze|treize|seize|onze)$/iu;
const F1 = /^(?:re)?voilà$|^vois$|^voit$|^voyons$|^voyez$|^vraiment$|^avec$|^mauvaise?s?$|^souvent$|^avantage|^avance|^merveill|^vieux$|^vieille$|^savant|^invent|^cheveux$|^novembre$|^vitesse$|^victoire/i; // v → f
const F2 = /^(?:vrai|veux|veut|viens|vient|venir|vite|cavalier|ouvert|ouvr|trouv|arriv|rêv|valeur|travail|savoi|pouvoi|devant|devin|suivant|couvert|découvr|nouve|laver|sauv|grav|vis|vol|voisin|avou|avan)/i;
const P2 = /^(?:bien|bons?|bonnes?|bonjour|bonsoir|bravo|beau|belles?|beaux|brill|bras|bruit|bizarre)/i, T2 = /^(?:danger|défen|diagonal|difficile|doucement|dommage|dernier|dormir|dormi|diable)/i, K2 = /^(?:gagn|grand|gard|gros|goût|gauche|glisse)/i;
const CAS = '(?:A|bé|cé|dé|E|èf|gé|ache) (?:un|deux|trois|quatre|cinq|six|sept|huit)';
window.ACCENT = (t, n) => {
  if (!n) return t;
  if (n > 1) t = t.replace(/(?<![\wÀ-ÿœ])c(?='(?:est|était)(?![\wÀ-ÿœ]))/gi, m => m === 'C' ? 'Z' : 'z').replace(/(?<![\wÀ-ÿœ])(?:ç|Ç)a(?![\wÀ-ÿœ])/g, m => m[0] === 'Ç' ? 'Za' : 'za'); // c'est → z'est, ça → za
  return t.replace(new RegExp(`(?<![\\wÀ-ÿœ])${CAS}(?![\\wÀ-ÿœ])|[\\wÀ-ÿœ]+`, 'gi'), w => {
    if (/ /.test(w) || GARDE.test(w)) return w; let x = w.toLowerCase(); const u = x;
    x = x.replace(/ge(?=[aoâôu])/g, 'ch').replace(/gg(?=[eéèêëiîïy])/g, 'gch').replace(/g(?=[eéèêëiîïy])/g, 'ch').replace(/j/g, 'ch'); // je → che, bonjour → bonchour, échange → échanche, protège → protèche
    if (x.length > 4) x = x.replace(/(?<=[aiouyrn])de(?=s?$)/, 'te'); // regarde → regarte, grande → grante
    x = x.replace(/(?<=[aeiouéèêyr])ve(?=s?$|nt$)/, 'fe'); // arrive → arrife
    if (x.length > 4 && !/^(?:vis|crois)/.test(x)) x = x.replace(/(?<=[aiouéè])se(?=s?$|nt$)/, 'sse'); // chose → chosse
    if (F1.test(u) || n > 1 && F2.test(u)) x = x.replace(/v/g, 'f'); // voilà → foilà
    if (n > 1) { if (P2.test(u)) x = x.replace(/^b/, 'p'); if (T2.test(u)) x = x.replace(/^d/, 't'); if (K2.test(u)) x = x.replace(/^g/, 'k'); } // bien → pien, danger → tancher, gagner → kagner
    return w[0] === w[0].toLowerCase() ? x : x[0].toUpperCase() + x.slice(1);
  });
};
}
window.GUSTAVE = (() => {
  const V = 'g1', BOITE = 'voix-einstein-' + V, CLE = 'echestein-gustave', hote = location.hostname, APPLI = hote === 'echecs.local', TAILLE = { lm: 92339008, mimi: 12177088 };
  const P = [ // nom, taille à recevoir, taille ouverte, empreinte
    ['lm-0.bin', 7600719, 11542376, '562e39324c0a6cd270a943c0520d362b62dc82334f5f83798fbc79adcff8a16f'],
    ['lm-1.bin', 8650534, 11542376, '0a3485d880738ef2192014b4e7bda4741c01983ce6d3044cc095bc606767e220'],
    ['lm-2.bin', 9172491, 11542376, 'baca0315d05aad17b424591e28d88a84028194c7f5ceecb519ffd142b09e1da5'],
    ['lm-3.bin', 9106734, 11542376, '79c97e2eb355a88fb49aa3fe559bb15f0b240fbe1097a199c25c169bcdba3fd7'],
    ['lm-4.bin', 9083988, 11542376, 'd0c76110153e68618fe72d69a6bdcce601f2a80417ef5dfbcce03717612d3bb0'],
    ['lm-5.bin', 9090588, 11542376, '3898fe1e4d89b672709d74aa063a056ba2a562cae87f5cc4ab03e1c77fd09eaa'],
    ['lm-6.bin', 9518412, 11542376, 'b6ba6ef1ea1fb31a19dc555673f65e1904f86d8e7cb840aa54d5c79912e2255d'],
    ['lm-7.bin', 9427323, 11542376, '84c34afde6c1971a54e4f7050d2e1128f86a1a10876ded4101a5721d3fb712fc'],
    ['mimi-0.bin', 9555529, 12177088, 'e8c91e3163cb68b6d5d16704111fef16d70032be402f2a6368e0cc800cb9032d']
  ];
  const ICI = APPLI || /\.github\.io$|(^|\.)echestein\.(vercel\.app|fr)$/.test(hote) || hote === 'localhost' || hote === '127.0.0.1', SUPA = window.SERVEUR && SERVEUR.url ? `${SERVEUR.url}/storage/v1/object/public/voix-einstein/${V}/` : '', SOURCES = (APPLI ? [SUPA] : [`https://prendresoindesonhetre-rgb.github.io/voix-einstein/${V}/`, SUPA]).filter(Boolean);
  const possible = !!(ICI && SOURCES.length && window.caches && window.Worker && window.WebAssembly && window.DecompressionStream && window.AudioWorkletNode && window.crypto && crypto.subtle), TOTAL = P.reduce((s, p) => s + p[1], 0), cle = n => `/voix-einstein/${V}/${n}`, Mo = n => String(Math.round(n / 1e6));
  let R = { ok: '', vite: 1.5 }; try { R = { ...R, ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch (e) {} const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(R)); } catch (e) {} };
  let etat = possible && R.ok === V ? 'prete' : '', recu = P.map(() => 0), arret = null, faute = ''; const dit = () => window.dispatchEvent(new Event('gustave'));

  /* ---------- 1. La télécharger ---------- */
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), attendre = (ms, s) => new Promise(f => { const t = setTimeout(f, ms); if (s) s.addEventListener('abort', () => { clearTimeout(t); f(); }, { once: true }); });
  async function prendre(boite, i, stop) { // un morceau : reçu, vérifié, ouvert, rangé
    const [nom, t, brut, emp] = P[i], la = await boite.match(cle(nom)); if (la && +la.headers.get('X-Taille') === brut) { recu[i] = t; return dit(); } let err;
    for (let k = 0; k < 7; k++) {
      if (stop.aborted) throw Error('arrêt'); if (k) await attendre(Math.min(15000, 1000 * 2 ** (k - 1)), stop); const c = new AbortController(), non = () => c.abort(); stop.addEventListener('abort', non); let garde = setTimeout(non, 30000);
      try {
        const r = await fetch(SOURCES[k % SOURCES.length] + nom, { signal: c.signal, credentials: 'omit' }); if (!r.ok) throw Error('réponse ' + r.status);
        const l = r.body.getReader(), z = new Uint8Array(t); let n = 0; for (;;) { const { done, value } = await l.read(); if (done) break; if (n + value.length > t) throw Error('taille'); z.set(value, n); n += value.length; recu[i] = n; dit(); clearTimeout(garde); garde = setTimeout(non, 30000); }
        if (n !== t || hex(await crypto.subtle.digest('SHA-256', z)) !== emp) throw Error('morceau abîmé');
        const b = await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); if (b.byteLength !== brut) throw Error('taille');
        return await boite.put(cle(nom), new Response(b, { headers: { 'Content-Type': 'application/octet-stream', 'X-Taille': String(brut) } }));
      } catch (e) { recu[i] = 0; dit(); err = e; if (e && e.name === 'QuotaExceededError') throw e; } finally { clearTimeout(garde); stop.removeEventListener('abort', non); }
    }
    throw err;
  }
  async function telecharger() {
    if (!possible || etat === 'charge' || etat === 'prete') return etat === 'prete'; etat = 'charge'; faute = ''; R.encours = 1; garder(); arret = new AbortController(); recu = P.map(() => 0); dit(); const s = arret.signal, file = P.map((_, i) => i).reverse();
    try {
      for (const k of await caches.keys()) if (k.startsWith('voix-einstein-') && k !== BOITE) await caches.delete(k);
      const e = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate().catch(() => null) : null; if (e && e.quota && e.quota - e.usage < 6e7) throw Object.assign(Error('place'), { name: 'QuotaExceededError' });
      if (navigator.storage && navigator.storage.persist && !/firefox/i.test(navigator.userAgent)) navigator.storage.persist().catch(() => {}); // qu'elle ne soit pas effacée toute seule
      const boite = await caches.open(BOITE), un = async () => { while (file.length) await prendre(boite, file.pop(), s); }; await Promise.all([un(), un()]); if (s.aborted) throw Error('arrêt'); R.ok = V; R.encours = 0; garder(); etat = 'prete'; dit(); return true;
    } catch (e) { const voulu = s.aborted && !faute; arret.abort(); if (voulu) { R.encours = 0; garder(); } etat = ''; faute = voulu ? '' : e && e.name === 'QuotaExceededError' ? 'place' : 'reseau'; dit(); return false; }
  }
  const arreter = () => { if (arret) arret.abort(); };
  async function effacer() { arreter(); eteindre(); R.ok = ''; R.encours = 0; garder(); etat = ''; faute = ''; dit(); await caches.delete(BOITE).catch(() => {}); }

  /* ---------- 2. La réveiller ---------- */
  let ctx = null, noeud = null, W = [], A = null, B = null, pret = null, n = 0, ev = null, repos = 0, veille = 0, lent = 1; const temoin = [];
  const contexte = () => { if (!ctx) { ctx = new AudioContext({ sampleRate: 24000, latencyHint: 'balanced' }); } return ctx; };
  function debloquer() { // les navigateurs ne laissent sortir le son qu'après un premier geste
    if (etat !== 'prete') return; const c = contexte(); if (c.state !== 'running') c.resume().catch(() => {});
  }
  function eteindre() { W.forEach(w => w.terminate()); W = []; A = B = null; pret = null; const e = ev; ev = null; n++; if (noeud) noeud.port.postMessage({ stop: n }); if (e && e.fini) e.fini(); }
  function reveiller() {
    if (etat !== 'prete') return Promise.reject(Error('absente')); if (pret) return pret;
    const moi = pret = (async () => {
      const lire = async f => { const r = await fetch(f); if (!r.ok) throw Error(f); return r; }, motsP = lire('gustave-mots.json').then(r => r.json());
      let module; try { module = await WebAssembly.compile(await (await lire('gustave-r.wasm')).arrayBuffer()); } catch (e) { module = await WebAssembly.compile(await (await lire('gustave.wasm')).arrayBuffer()); } // le plus rapide que l'appareil comprenne
      const mots = await motsP; contexte(); if (!noeud) { await ctx.audioWorklet.addModule('gustave-sortie.js'); noeud = new AudioWorkletNode(ctx, 'gustave', { numberOfInputs: 0, outputChannelCount: [1] }); noeud.connect(ctx.destination); noeud.port.onmessage = sorti; }
      if (pret !== moi) throw Error('éteinte'); const c1 = new MessageChannel(), c2 = new MessageChannel(), c3 = new MessageChannel(); noeud.port.postMessage({ port: c2.port2 }, [c2.port2]);
      const naitre = (d, T, q) => new Promise((ok, non) => { const w = new Worker('gustave-ouvrier.js'), rate = m => { non(Error(m)); if (W.includes(w)) panne(m); }; W.push(w); w.onerror = e => { e.preventDefault && e.preventDefault(); rate(e.message || 'ouvrier'); }; w.onmessage = ({ data: m }) => { if (m.pret) ok(w); else if (m.erreur) rate(m.erreur); else if (m.vite) { R.vite = Math.round(m.vite * 100) / 100; garder(); } }; w.postMessage({ ...d, module, boite: BOITE, taille: TAILLE[q], morceaux: P.filter(p => p[0].startsWith(q + '-')).map(p => cle(p[0])) }, T); });
      const [a, , b] = await Promise.all([naitre({ role: 'parole', port: c1.port1, mots }, [c1.port1], 'lm'), naitre({ role: 'bas', port: c1.port2, sortie: c3.port1 }, [c1.port2, c3.port1], 'mimi'), naitre({ role: 'haut', port: c3.port2, sortie: c2.port1, vite: R.vite }, [c3.port2, c2.port1], 'mimi')]); if (pret !== moi) throw Error('éteinte'); A = a; B = b; if (n) W.forEach(w => w.postMessage({ stop: n }));
    })(); moi.catch(() => { if (pret === moi) eteindre(); }); return moi;
  }
  function panne(m) { // un morceau a disparu, ou la mémoire manque : l'appareil reprend la parole
    const e = ev; ev = null; eteindre(); if (/^manque|abîmée/.test(m)) { R.ok = ''; garder(); etat = ''; faute = 'effacee'; dit(); } if (e && e.rate) e.rate(m);
  }

  /* ---------- 3. La faire parler ---------- */
  function sorti({ data: d }) { if (d.son) return temoin.push(d.son); if (d.trou) { api.trous++; return; } if (d.marque !== undefined) { if (ev && ev.n === d.n && ev.marque) ev.marque(ev.S[d.marque]); return; } if (!ev || ev.n !== (d.debut || d.fini)) return; if (d.debut) { ev.parti = 1; if (ev.debut) ev.debut(); } else { const e = ev; ev = null; if (e.fini) e.fini(); clearTimeout(repos); repos = setTimeout(() => { if (!ev && ctx.state === 'running') ctx.suspend(); }, 5000); } }
  function dire(S, o = {}) { // S : des morceaux { t, … } ; o : { lent, acc : son accent, suite, fois, debut(), marque(morceau), fini(), rate() }
    if (!(o.suite && ev)) { taire(); ev = { ...o, n, S: [] }; } const moi = ev, i0 = moi.S.length; moi.S.push(...S); clearTimeout(repos); clearTimeout(veille); veille = setTimeout(() => { if (ev !== moi || moi.parti) return; taire(); if (ctx && ctx.state === 'running') { if (moi.rate) moi.rate('muette'); } else if (moi.fini) moi.fini(); }, 45000); debloquer();
    reveiller().then(() => { if (ev !== moi) return; const v = o.lent ? .84 : 1; if (v !== lent) { lent = v; B.postMessage({ lent: v }); } A.postMessage({ n: moi.n, L: S.map((s, i) => [ACCENT(s.t, o.acc), i0 + i]), temp: .45, pas: 2, fois: o.fois || 0 }); }, e => { if (ev === moi) { ev = null; if (o.rate) o.rate(String(e)); } });
  }
  function taire() { n++; ev = null; if (A) W.forEach(w => w.postMessage({ stop: n })); if (noeud) noeud.port.postMessage({ stop: n }); }
  if (possible && !etat) caches.has(BOITE).then(h => h ? caches.open(BOITE).then(c => c.keys()) : []).then(k => { if (k.length && !etat && !faute) { faute = 'reste'; dit(); } }).catch(() => {}); // commencé, jamais fini
  if (possible) { let part = 0; document.addEventListener('visibilitychange', () => { clearTimeout(part); if (document.hidden) part = setTimeout(eteindre, 90000); }); } // rendre la mémoire quand le jeu n'est plus à l'écran
  const cher = () => { const c = navigator.connection; return !!(c && c.type === 'cellular'); }; // pas de reprise toute seule sur le forfait
  const api = { possible, get enCours() { return possible && !etat && !!R.encours && !cher(); }, telecharger, arreter, effacer, reveiller, debloquer, dire, taire, trous: 0, temoin, ecouter: () => noeud.port.postMessage({ temoin: 1 }), get prete() { return etat === 'prete'; }, get etat() { return etat; }, get faute() { return faute; }, get part() { return recu.reduce((a, b) => a + b, 0) / TOTAL; }, get recu() { return Mo(recu.reduce((a, b) => a + b, 0)); }, total: Mo(TOTAL), get vite() { return R.vite; }, get actif() { return !!ev; } }; return api;
})();
