/* La course : trois minutes, autant de problèmes que possible, du plus facile au plus dur. Trois erreurs et c'est fini.
   Ici, et seulement ici, les problèmes s'enchaînent tout seuls : c'est une course. Rien n'est expliqué pendant ; à la fin, on revoit ce qui a été raté, tranquillement.
   S.crs : { b : le record, n : combien de courses, h : [[jour, score, le plus dur réussi], …] (les trente dernières), v : les problèmes déjà vus en course (les cent derniers) } */
window.COURSE = (() => {
const { $, app, S, save, auj, ic, bi, on, prof, pick, show, ecran, Board, PZ, PZI, nivPb, monNiv, noterPb, reviser, coupVu, JOUR, dateFr } = EIN, { Game, from, to } = Chess;
const DUREE = 180, VIES = 3, SERIE = 5, BONUS = 5, nb = x => +x || 0, pl = (n, m) => `${n} ${m}${n > 1 ? 's' : ''}`, CR = () => S.crs = S.crs || { b: 0, n: 0, h: [], v: [] };
EIN.I.course = '<path d="M12 21a7.500 7.500 0 1 0 0-15 7.500 7.500 0 0 0 0 15zM12 9.500v4.200l2.600 1.800M9.500 2.800h5M12 2.800V6M18.300 6.200l1.500 1.500"/>'; EIN.I.coeur = '<path d="M12 20S4 15 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300C20 15 12 20 12 20z"/>';

/* ---------- Le problème suivant : un cran plus dur à chaque réussite ---------- */
const court = z => z.i[0] === 'L' && z.s.length <= (nivPb(z) < 1350 ? 3 : 5) && z.k !== 'd'; // des problèmes à une seule solution, à la difficulté mesurée ; deux coups à trouver, trois quand ça devient difficile : on n'a pas le temps d'un roman
const depart = () => Math.max(450, Math.min(1700, monNiv().r - 320)), cran = k => depart() + 30 * Math.min(k, 14) + 48 * Math.max(0, k - 14);
function tirer(k, pris) {
  const V = new Set([...(CR().v || []), ...pris]), c = cran(k); for (const large of [45, 90, 160, 320, 9999]) { const L = PZ.filter(z => court(z) && !V.has(z.i) && Math.abs(nivPb(z) - c) <= large); if (L.length > 5) return pick(L); } return pick(PZ);
}

/* ---------- La page : mon record, partir, et ce que j'ai raté la dernière fois ---------- */
const courbe = () => { const L = CR().h.slice(-12), m = Math.max(5, ...L.map(x => x[1])); return L.length > 1 ? `<section class="pad2 ctp"><h3>Mes dernières courses</h3><div class="crb" role="img" aria-label="${L.map(x => x[1]).join(', ')}">${L.map((x, i) => `<span class="${x[1] === CR().b ? 'rec' : ''} ${i === L.length - 1 ? 'ici' : ''}"><b>${x[1]}</b><i style="height:${Math.max(5, 100 * x[1] / m)}%"></i></span>`).join('')}</div></section>` : ''; };
let dou = 'pb'; // d'où je viens : l'accueil ou « Problèmes », on y retourne
let der = null; // la course qui vient de finir : { n : réussis, X : [[position, mon coup]], h : le plus dur, r : c'est un record, a : le record d'avant }
const vide = z => { const h = new Game(z.f), m = h.find(z.s[0]); return { g: h, ori: h.t, m }; };
function carte([i, u], j) { const z = PZI.get(i); if (!z) return ''; return `<button class="plc" data-er="${j}"><canvas aria-hidden="true"></canvas><b>${u ? 'Pas ce coup' : 'Pas eu le temps'}</b><small>Touche pour comprendre</small></button>`; }
function page(neuf) {
  if (app.querySelector('#crk, #crsb')) dou = app.querySelector('#crsb') ? 'pb' : 'cours'; show(dou); EIN.sub = true; document.body.classList.remove('jeu'); scrollTo(0, 0); const c = CR(), D = neuf ? der : null, X = D ? D.X.filter(x => PZI.get(x[0])) : [];
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>La course</h2></div><div class="prof" style="max-width:700px;margin-bottom:14px"></div>
${D || c.b ? `<section class="crp ${D && D.r ? 'rec' : ''}">${D ? `<div><b>${D.n}</b><small>${D.n > 1 ? 'problèmes réussis' : 'problème réussi'}</small></div>` : ''}<div><b>${c.b || '–'}</b><small>${D && D.r ? 'nouveau record' : 'ton record'}</small></div>${D && D.h ? `<div><b>${D.h}</b><small>le plus dur, en Elo</small></div>` : ''}</section>` : ''}${D ? '' : `<ul class="crr3"><li><span>${ic('course')}</span><b>3 minutes</b></li><li><span>${ic('coeur').repeat(VIES)}</span><b>${VIES} vies</b></li><li><span class="crc">${'<i class="on"></i>'.repeat(SERIE)}</span><b>+${BONUS} secondes</b></li></ul>`}
<button class="btn" id="crg" style="width:100%;max-width:700px;margin:12px 0 16px">${D ? 'Encore une course' : 'Partir'}</button>
${X.length ? `<h2 class="t2">${X.length > 1 ? 'Ce que tu as raté' : 'Celui que tu as raté'}</h2><div class="plg crx">${X.map(carte).join('')}</div>${X.length > 1 ? `<button class="btn alt" id="crr" style="width:100%;max-width:700px;margin-bottom:16px">Comprendre mes ${X.length} erreurs</button>` : ''}` : ''}${courbe()}`;
  prof(D ? mot(D) : c.n ? `<b>Trois minutes, trois erreurs au plus.</b> ${c.b ? `Ton record : ${pl(c.b, 'problème')}. ` : ''}Cinq réussis d’affilée te rendent cinq secondes. Prêt ?` : '<b>Trois minutes. Autant de problèmes que tu peux.</b> Ils sont faciles au début, puis de plus en plus durs. À la troisième erreur, c’est fini. On regardera les ratés ensemble, après, au calme.', D ? D.r || D.n > 7 ? 'joie' : 'clin' : 'joie');
  X.forEach(([i, u], j) => { const z = PZI.get(i), { g, m } = vide(z), w = u && g.find(u); PLANCHE.poser(app.querySelector(`[data-er="${j}"] canvas`), { g, ori: g.t, F: [...(w ? [[from(w), to(w), -1]] : []), [from(m), to(m), 1]] }); });
  if (D && D.r && !D.f) { D.f = 1; QUOTI.pluie(); }
  const revoir = L => { const r = () => page(neuf); r.titre = 'La course'; r.libre = 1; reviser(L.map(x => 'p' + x[0]), r); }; $('#ret').onclick = () => show(dou); on('crg', partir); on('crr', () => revoir(X)); app.querySelectorAll('[data-er]').forEach(b => b.onclick = () => revoir([X[+b.dataset.er]]));
}
const BRAVO = ['Tes neurones ont fait la course avec la lumière. Match nul !', 'Quelle vitesse ! Même ma moustache a pris le vent.', 'Tu vas si vite que le temps ralentit. Je l’avais dit !'], DOUX = ['La vitesse vient toute seule, après la justesse. On regarde les ratés ?', 'Vite et bien, c’est difficile. Bien d’abord, vite ensuite.', 'Chaque raté est un cadeau : maintenant, tu sais où regarder.'];
const mot = D => D.r ? `<b>${D.n} ! Nouveau record !</b> ${D.a ? `L’ancien était de ${D.a}. ` : ''}${pick(BRAVO)}` : D.n && D.n === CR().b ? `<b>${D.n}. Tu égales ton record !</b> Encore un petit effort, et il tombe.` : `<b>${D.n ? pl(D.n, 'problème') + ' en trois minutes' : 'Celle-là ne comptait pas, je n’ai rien vu'}.</b> ${D.n && CR().b - D.n < 4 ? `À ${CR().b - D.n} de ton record ! ` : ''}${pick(D.n > 7 ? BRAVO : DOUX)}`;

/* ---------- La course ---------- */
function partir() {
  const el = ecran('La course', '<button class="btn alt" id="stop">Arrêter</button>', `<div class="crz"><div class="crt"><b id="crt">3:00</b><span class="crv" id="crv" role="img"></span></div><div class="crj"><i></i></div><div class="crs"><span><b id="crn">0</b><small id="crb"></small></span><span class="crs5" aria-hidden="true"><span class="crc" id="crc"></span>+${BONUS} s</span></div><p class="crq" id="crq"></p></div>`, 1), V = EIN.vue; document.body.classList.add('course'); EIN.sub = true;
  const X = [], vus = []; let n = 0, serie = 0, reste = DUREE * 1000, t0 = 0, marche = false, fini = false, dur = 0, z = null, g = null, k = 0, camp = 1, bloc = true, tm = 0, tq = 0; const la = () => V === EIN.vue;
  const B = new Board(el, { ori: 1, sans: 1, can: t => marche && !bloc && !fini && t === camp, play }), nom = document.createElement('div'), voile = c => { el.append(nom); nom.className = 'cr3' + c; }; /* l'échiquier se redessine quand il se retourne : le voile est reposé à chaque fois */
  const temps = () => marche ? reste - (performance.now() - t0) : reste;
  function affiche() { const t = Math.max(0, temps()), s = Math.ceil(t / 1000), e = $('#crt'); if (!e) return; e.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; e.parentNode.classList.toggle('urg', s <= 20); $('.crj i').style.width = Math.min(100, t / (DUREE * 10)) + '%'; }
  function points() { $('#crn').textContent = n; const b = CR().b; $('#crb').textContent = !b ? n > 1 ? 'réussis' : 'réussi' : n > b ? 'record battu !' : `record : ${b}`; $('#crn').parentNode.classList.toggle('rec', !!b && n > b); const v = $('#crv'); v.innerHTML = Array.from({ length: VIES }, (_, i) => `<i class="${i < VIES - X.length ? '' : 'non'}">${ic('coeur')}</i>`).join(''); v.setAttribute('aria-label', `${pl(VIES - X.length, 'vie')}`); $('#crc').innerHTML = Array.from({ length: SERIE }, (_, i) => `<i class="${i < serie % SERIE || serie && serie % SERIE === 0 ? 'on' : ''}"></i>`).join(''); }
  function suivant() { z = tirer(n, vus); vus.push(z.i); g = new Game(z.f); camp = g.t; k = 0; B.ori = camp; B.marks = {}; B.set(g, z.lm ? coupVu(z.lm) : 0); bloc = false; $('#crq').innerHTML = `Tu as les <b>${camp > 0 ? 'Blancs' : 'Noirs'}</b>`; }
  const eclat = c => { el.classList.remove('crok', 'crko'); void el.offsetWidth; el.classList.add(c); };
  function play(m) {
    const u = g.uci(m); g.make(m); const mat = g.over() === 'mat'; B.set(g, m); if (u !== z.s[k] && !mat) return rate(u); k++;
    if (!mat && k < z.s.length) { bloc = true; setTimeout(() => { if (!la() || fini) return; const r = g.find(z.s[k++]); g.make(r); B.set(g, r, 1); bloc = false; }, 260); return; }
    bloc = true; n++; serie++; dur = Math.max(dur, Math.round(nivPb(z) / 10) * 10); eclat('crok'); if (serie % SERIE === 0) { reste += BONUS * 1000; const e = $('#crt'); e.insertAdjacentHTML('afterend', `<em class="crp5">+${BONUS} s</em>`); setTimeout(() => { const q = $('.crp5'); if (q) q.remove(); }, 1300); } points(); affiche(); setTimeout(() => { if (la() && !fini) suivant(); }, 230);
  }
  function rate(u) { bloc = true; X.push([z.i, u]); serie = 0; eclat('crko'); points(); if (X.length >= VIES) return setTimeout(() => la() && finir(), 650); setTimeout(() => { if (la() && !fini) suivant(); }, 520); }
  function finir(tot) { // tot : j'ai arrêté moi-même
    if (fini) return; fini = true; clearInterval(tm); clearInterval(tq); document.removeEventListener('visibilitychange', cache); document.body.classList.remove('course'); if (!vus.length || tot && !n && !X.length) return show(dou); const c = CR(), a = c.b; if (!bloc && X.length < VIES && !tot) X.push([z.i, '']); // celui qu'on cherchait quand le temps s'est arrêté
    c.n = nb(c.n) + 1; c.b = Math.max(nb(c.b), n); c.h = [...(c.h || []), [JOUR(), n, dur]].slice(-30); c.v = [...(c.v || []), ...vus].slice(-100); for (const [i] of X) { const y = PZI.get(i); if (y && !S.miss.includes(i)) S.miss.push(i); if (y) noterPb(y); } auj().p += n; auj().cr = nb(auj().cr) + 1; save(); der = { n, X, h: dur, r: n > a && n > 0, a }; page(1);
  }
  const lancer = () => { if (!la() || fini) return; nom.textContent = ''; voile(''); t0 = performance.now(); marche = true; if (!z) suivant(); };
  const cache = () => { if (!la() || fini) return document.removeEventListener('visibilitychange', cache); if (document.hidden && marche) { reste = temps(); marche = false; nom.innerHTML = '<button class="btn">Reprendre la course</button>'; voile(' pa'); nom.firstChild.onclick = compter; } }; // un appel, un autre écran : le temps s'arrête
  function compter() { let i = 3; voile(' on'); nom.textContent = i; clearInterval(tq); tq = setInterval(() => { if (!la()) return clearInterval(tq); if (--i) { nom.textContent = i; nom.classList.remove('on'); void nom.offsetWidth; nom.classList.add('on'); return; } clearInterval(tq); lancer(); }, 700); }
  document.addEventListener('visibilitychange', cache); tm = setInterval(() => { if (!la()) { clearInterval(tm); document.body.classList.remove('course'); return; } affiche(); if (marche && temps() <= 0) finir(); }, 100);
  $('#ret').onclick = () => finir(1); on('stop', () => finir(1)); points(); affiche(); $('#crq').textContent = 'Prêt ?'; compter();
}
/* Sur l'accueil et dans « Problèmes » */
const sous = () => CR().b ? `Ton record : ${CR().b}` : 'Trois minutes, trois vies', entree = id => `<button class="rgca bre" id="${id}">${ic('course')}<span><b>La course</b><small>${sous()}</small></span>${ic('next')}</button>`;
return { page, partir, entree, sous, tirer, cran, get dernier() { return der; } };
})();
