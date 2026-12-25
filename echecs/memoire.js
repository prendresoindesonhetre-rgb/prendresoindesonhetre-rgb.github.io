/* Les jeux de mémoire. « La photo » : un vrai morceau de partie, les pièces disparaissent, tu les remets. « Qui a bougé ? » : il vient de jouer, tu montres la pièce. « Refais le mat » : tu le regardes une fois, puis tu le joues.
   Chaque jeu se règle tout seul : tout juste, un palier de plus ; trop dur, un palier de moins. Toutes les positions viennent de vraies parties.
   S.tete : ph, bo (le palier de chaque jeu), phr (le plus de pièces remises sans une faute), rm (les mats refaits sans faute) */
window.MEMO = (() => {
const { $, S, save, auj, pick, prof, Board, ecran, show, chipsPb, wirePb, PZ, nivPb, monNiv, cases, cap0, lire, mots, attendre } = EIN, { Game, name, from, to, flag, promo } = Chess, { TON, SON } = SUITE, { attq, fuites, retourne, PRINC } = EIN.outils;
Object.assign(EIN.I, {
  photo: '<path d="M4 8.500h3.500L9 6h6l1.500 2.500H20v10.500H4zM12 16.500a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400z"/>', oeil: '<path d="M2.500 12s3.600-6.500 9.500-6.500 9.500 6.500 9.500 6.500-3.600 6.500-9.500 6.500S2.500 12 2.500 12zM12 14.800a2.800 2.800 0 1 0 0-5.600 2.800 2.800 0 0 0 0 5.600z"/>',
  bouge: '<path d="M3.500 13.500h7v7h-7zM13.500 3.500h7v7h-7zM7 10V7h3.500M8.500 9L7 10.500 5.500 9" transform="matrix(1 0 0 1 0 0)"/>', mat: '<path d="M5 18.500l-1-9 4.500 3.500L12 6l3.500 7L20 9.500l-1 9z"/>', refaire: '<path d="M5 12a7 7 0 1 1 2.200 5.100M5 7.500V12h4.500"/>'
});
const T = () => S.tete = S.tete || {}, val = (k, max) => Math.max(1, Math.min(max, +T()[k] || 1)), P = (g, s) => Math.abs(g.b[s]), F = p => p === 4 || p === 5, NB = ['zéro', 'une', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze'], CH = typeof CHAMP === 'undefined' ? [] : CHAMP, LU = {}, coups = X => LU[X.i] = LU[X.i] || lire(X.m).u;
const nu = () => { const v = new Game(); v.b.fill(0); v.check = () => false; return v; } /* un échiquier vide : pas de roi, donc jamais d'échec */, nb = g => cases(s => g.b[s]).length, jouee = (U, n) => { const g = new Game(); for (const u of U.slice(0, n)) g.make(g.find(u)); return g; }, dit = (g, s, c) => `${(g.b[s] * c > 0 ? TON : SON)[P(g, s)]} ${name(s)}`, OUI = ['Oui !', 'Exact !', 'Bien vu !', 'C’est ça !', 'Quel œil !'];

/* ---------- Le décor commun ---------- */
/* C : le café { titre, n, habille, passe, fini(juste, sur) → [mot du bouton, suite] } ; sans lui, on joue pour le plaisir */
function decor(nom, N, C, outils) {
  const el = ecran(C ? C.titre : nom, `<button class="btn alt" id="pas" hidden>Je passe</button><button class="btn alt" id="arr" hidden>Revoir</button>${outils || ''}<button class="btn" id="suiv">Départ</button>`, `<div class="orp" id="orp" aria-hidden="true" style="grid-template-columns:repeat(${N},1fr)"></div>${C ? '' : chipsPb()}<p class="info" id="pali"></p>`, 1);
  if (outils === undefined) $('.cote').insertAdjacentHTML('beforeend', '<div class="mmt" id="plt"></div>'); if (C) { EIN.sub = true; C.habille(); const b = $('#pas'); b.hidden = false; b.onclick = C.passe; } else { EIN.sub = false; wirePb(); } $('#ret').onclick = () => show('cours'); return el;
}
const points = (R, N) => { $('#orp').innerHTML = Array.from({ length: N }, (_, i) => `<i class="${i < R.length ? R[i] === 1 ? 'ok' : R[i] ? 'mi' : 'non' : i === R.length ? 'ici' : ''}"></i>`).join(''); }, minuteur = s => { $('#plt').innerHTML = `<div class="fltm"><i style="animation-duration:${s}s"></i></div>`; }, bouton = (t, f, alt) => { const b = $('#suiv'); b.hidden = b.disabled = false; b.className = `btn${alt ? ' alt' : ''}`; b.textContent = t; const t0 = Date.now(); b.onclick = alt ? () => { if (Date.now() - t0 > 700) f(); } : f; };
function vraie(a, z, vus) { // une vraie position, de a à z pièces, sans échec
  for (let i = 0; i < 400; i++) { let g, id; if (CH.length && Math.random() < (z > 14 ? .7 : .3)) { const X = pick(CH), U = coups(X), n = 8 + Math.floor(Math.random() * (U.length - 9)); g = jouee(U, n); id = X.i + '/' + n; } else { const q = pick(PZ); g = new Game(q.f); id = q.i; } const n = nb(g); if (n >= a && n <= z && !vus.includes(id) && !g.check()) return { g, id }; }
  return { g: new Game(PZ[0].f), id: '' };
}

/* ---------- La photo ---------- */
/* [pièces montrées, pièces qui disparaissent, secondes]. Jusqu'à huit pièces : le coin d'un roi. Ensuite : tout l'échiquier, et on ne sait pas ce qui va disparaître */
const PHO = [[4, 4, 5], [5, 5, 6], [6, 6, 7], [7, 7, 9], [8, 8, 10], [12, 6, 10], [16, 7, 12], [20, 8, 14], [26, 9, 16], [22, 12, 20]];
const loin = (k, s) => { const x = Math.abs((s & 7) - (k & 7)), y = Math.abs((s >> 4) - (k >> 4)); return Math.max(x, y) + Math.hypot(x, y) / 9; };
function morceau(p, vus) {
  const [n, h] = PHO[p - 1], tout = n > 8; for (let i = 0; i < 120; i++) {
    const { g, id } = vraie(tout ? n - 4 : 12, tout ? n + 4 : 32, vus), c = g.t, v = nu(), A = cases(s => g.b[s]), k = tout ? pick(A) : g.k[(Math.random() < .7 ? c : -c) > 0 ? 0 : 1], L = A.slice().sort((a, b) => loin(k, a) - loin(k, b)), X = tout ? A : L.slice(0, n);
    if (!tout && (loin(k, X[n - 1]) > 3.4 || X.filter(s => P(g, s) > 1).length < 2)) continue; for (const s of X) v.b[s] = g.b[s]; vus.push(id); return { g, v, c, H: tout ? L.slice(0, h) : X };
  }
}
/* Les groupes que les bons joueurs retiennent d'un seul coup d'œil : le roque, le fou dans son nid, l'escalier de pions, une pièce et son gardien */
function dessins(v, c) {
  const R = [], ca = (f, r) => f < 0 || f > 7 || r < 0 || r > 7 ? -1 : r * 16 + f; for (const d of [c, -c]) {
    const u = d > 0 ? 1 : -1, y = n => (d > 0 ? 0 : 7) + u * n, est = (f, n, p) => { const s = ca(f, y(n)); return s >= 0 && v.b[s] === p * d; }, N = d === c ? TON : SON, nom = (f, n) => `${N[P(v, ca(f, y(n)))]} ${name(ca(f, y(n)))}`, mur = L => L.filter(f => est(f, 1, 1)).map(f => ca(f, y(1))), pi = n => n > 2 ? 'trois pions' : 'deux pions', M = mur([5, 6, 7]), G = mur([0, 1, 2]);
    if (est(6, 0, 6) && est(5, 0, 4) && M.length > 1) R.push({ s: [ca(6, y(0)), ca(5, y(0)), ...M], t: `le petit roque. ${cap0(nom(6, 0))}, ${nom(5, 0)}, et ${pi(M.length)} devant` }); else for (const f of [6, 7]) if (est(f, 0, 6) && M.length > 1) R.push({ s: [ca(f, y(0)), ...M], t: `${nom(f, 0)} derrière ${pi(M.length)}, comme derrière un mur` });
    for (const f of [2, 1]) if (est(f, 0, 6) && G.length > 1) R.push({ s: [ca(f, y(0)), ...(est(3, 0, 4) ? [ca(3, y(0))] : []), ...G], t: `le grand roque. ${cap0(nom(f, 0))} derrière ${pi(G.length)}${est(3, 0, 4) ? `, et ${nom(3, 0)} à côté` : ''}` });
    for (const [f, A] of [[6, [5, 7]], [1, [0, 2]]]) if (est(f, 1, 3) && est(f, 2, 1)) { const L = A.filter(x => est(x, 1, 1)).map(x => ca(x, y(1))); if (L.length) R.push({ s: [ca(f, y(1)), ca(f, y(2)), ...L], t: `${nom(f, 1)} dans son nid, avec ${pi(L.length + 1)} autour de lui` }); }
    for (const s of cases(s => v.b[s] === d)) for (const w of [15, 17]) { const E = [s]; let q = s; while (!((q += w * u) & 136) && v.b[q] === d) E.push(q); const av = s - w * u; if (E.length > 2 && ((av & 136) || v.b[av] !== d)) R.push({ s: E, t: `un escalier de ${NB[E.length] || E.length} pions, de ${name(E[0])} à ${name(E[E.length - 1])}` }); }
    for (const s of cases(s => v.b[s] * d > 1 && P(v, s) < 5)) { const q = [15, 17].map(w => s - w * u).find(q => !(q & 136) && v.b[q] === d); if (q !== undefined && q >= 0) R.push({ s: [s, q], petit: 1, t: `${N[P(v, s)]} ${name(s)}, gardé${F(P(v, s)) ? 'e' : ''} par ${N[1]} ${name(q)}` }); }
  } return R;
}
function photo(C) {
  const N = C ? C.n : 4, el = decor('La photo', N, C), V = EIN.vue, B = new Board(el, { mat: 0, sans: 1, can: () => false, play() {} }); let res = [], X = null, v = nu(), phase = 'debut', revu = 0, tmr = 0, vus = [], mis = {}, reste = {}, sel = 0, leve = -1, bons = 0, tot = 0, pal = val('ph', PHO.length); const info = () => { const r = +T().phr || 0; $('#pali').innerHTML = `Palier ${pal} sur ${PHO.length} : ${NB[PHO[pal - 1][1]]} pièces à remettre.${r ? ` Ton record : <b>${r} pièces</b> sans une faute.` : ''}`; };
  B.set(nu()); points(res, N); info(); prof(`<b>La photo.</b> Je te montre ${pal < 6 ? 'un coin' : 'une vraie position'} de partie. Puis ${pal < 6 ? 'les pièces disparaissent' : 'une partie des pièces disparaît'}, et tu les remets, <b>de mémoire</b>.<br>Ne retiens pas des pièces une par une : retiens un dessin.`, 'joie'); $('#suiv').onclick = () => suivante();
  function suivante() { if (V !== EIN.vue) return; pal = val('ph', PHO.length); X = morceau(pal, vus); revu = 0; mis = {}; points(res, N); info(); montrer(); }
  function montrer(bref) { // le temps de regarder ; « C'est bon » si l'on est prêt avant
    phase = 'vue'; if (window.VOIX) VOIX.taire(); B.ori = X.c; B.marks = {}; B.set(X.v); const s = bref ? 4 : PHO[pal - 1][2]; $('#pas').hidden = $('#arr').hidden = true; minuteur(s); prof(`<b>Regarde bien.</b> ${pal < 6 ? cap0(NB[X.H.length]) + ' pièces.' : 'Tout l’échiquier. Une partie va disparaître.'} Tu as les ${X.c > 0 ? 'Blancs' : 'Noirs'}, en bas.`, 'pense'); bouton('C’est bon', cacher); clearTimeout(tmr); tmr = setTimeout(cacher, s * 1000);
  }
  function cacher() { // les pièces s'en vont, elles arrivent dans le plateau
    clearTimeout(tmr); if (V !== EIN.vue || phase !== 'vue') return; phase = 'pose'; v = nu(); for (const s of cases(s => X.v.b[s])) if (!X.H.includes(s)) v.b[s] = X.v.b[s]; for (const s in mis) if (!v.b[s]) v.b[s] = mis[s]; reste = {}; for (const s of X.H) reste[X.v.b[s]] = (reste[X.v.b[s]] || 0) + 1; for (const s in mis) reste[mis[s]]--; sel = premier(); B.set(v); plateau();
    const a = $('#arr'); a.hidden = !!revu; a.onclick = () => { revu = 1; montrer(1); }; prof(res.length ? '<i class="afr"></i><b>À toi, remets-les.</b>' : '<i class="afr"></i><b>À toi, remets-les.</b> Touche une pièce sous l’échiquier, puis sa case. Tu t’es trompé ? Touche-la pour la reprendre.', 'joie');
  }
  const ordre = () => [6, 5, 4, 3, 2, 1].map(p => p * X.c).concat([6, 5, 4, 3, 2, 1].map(p => -p * X.c)).filter(p => p in reste), premier = () => ordre().find(p => reste[p] > 0) || 0, code = p => (p > 0 ? 'w' : 'b') + 'PNBRQK'[Math.abs(p) - 1];
  function plateau() { // les pièces à remettre, rangées par sorte ; toutes les cases du plateau restent en place
    const O = ordre(), pose = Object.keys(mis).length; $('#plt').innerHTML = `<div class="mmp" role="group" aria-label="Les pièces à remettre">${O.map(p => `<button data-p="${p}" aria-pressed="${p === sel}" class="${p > 0 ? 'cla' : 'fon'}" ${reste[p] ? '' : 'disabled'} aria-label="${['', 'pion', 'cavalier', 'fou', 'tour', 'dame', 'roi'][Math.abs(p)]} ${p > 0 ? 'blanc' : 'noir'}, reste ${reste[p]}">${window.dessinPiece(code(p))}${reste[p] > 1 ? `<b>${reste[p]}</b>` : ''}</button>`).join('')}</div>`;
    $('#plt').querySelectorAll('[data-p]').forEach(b => b.onpointerdown = e => glisser(e, +b.dataset.p, b)); bouton(pose ? 'Vérifier' : 'Je ne sais plus', verifier, !pose); $('#suiv').classList.toggle('pret', !premier());
  }
  function glisser(e, p, b) { // toucher choisit la pièce ; on peut aussi la glisser jusqu'à sa case
    if (phase !== 'pose' || !reste[p]) return; e.preventDefault(); sel = p; b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); let o = null; const x0 = e.clientX, y0 = e.clientY, t = B.el.clientWidth / 8;
    const va = f => { if (!o && Math.hypot(f.clientX - x0, f.clientY - y0) > 9) { o = document.createElement('div'); o.className = 'mmg'; o.style.width = o.style.height = t * 1.25 + 'px'; o.innerHTML = window.dessinPiece(code(p)); document.body.append(o); } if (o) { o.style.left = f.clientX + 'px'; o.style.top = f.clientY - t * .35 + 'px'; } };
    const fin = f => { b.removeEventListener('pointermove', va); b.removeEventListener('pointerup', fin); b.removeEventListener('pointercancel', fin); if (o) o.remove(); if (o && f.type === 'pointerup' && phase === 'pose') { const s = B.at({ clientX: f.clientX, clientY: f.clientY - t * .35 }); if (s >= 0 && !v.b[s]) poser(s); } };
    try { b.setPointerCapture(e.pointerId); } catch (x) {} b.addEventListener('pointermove', va); b.addEventListener('pointerup', fin); b.addEventListener('pointercancel', fin);
  }
  function poser(s) { mis[s] = sel; v.b[s] = sel; reste[sel]--; if (!reste[sel]) sel = premier(); B.draw(); plateau(); }
  B.down = e => { if (phase !== 'pose') return; const s = B.at(e); leve = -1; if (s < 0) return; if (mis[s]) { sel = mis[s]; reste[sel]++; delete mis[s]; v.b[s] = 0; leve = s; B.draw(); plateau(); } else if (!v.b[s] && sel) poser(s); };
  B.up = e => { const a = leve; leve = -1; if (phase !== 'pose' || a < 0) return; const s = B.at(e); if (s >= 0 && s !== a && !v.b[s]) poser(s); };
  function verifier() {
    if (phase !== 'pose') return; phase = 'vu'; REPETE.consigne(''); const G = X.v, ok = X.H.filter(s => mis[s] === G.b[s]), manque = X.H.filter(s => mis[s] !== G.b[s]), faux = Object.keys(mis).map(Number).filter(s => mis[s] !== G.b[s]), Q = ok.map(s => [s, 1]), f = [], n = X.H.length, plein = ok.length === n; let mot = '';
    const L = manque.slice(); for (const w of faux) { const i = L.map((s, j) => [G.b[s] === mis[w] ? loin(w, s) : 99, j]).sort((a, b) => a[0] - b[0])[0]; if (!G.b[w]) Q.push([w, -1]); if (i && i[0] < 99) { const s = L.splice(i[1], 1)[0]; f.push([w, s, 0, 0, 'coup']); if (!mot) mot = `${cap0(dit(G, s, X.c))} : tu l’avais mis${F(P(G, s)) ? 'e' : ''} en ${name(w)}.`; } } for (const s of manque) Q.push([s, 0]); if (!mot && manque.length) mot = `Il manquait ${dit(G, manque[0], X.c)}.`;
    B.marks = { s: { o: [], f, x: [], q: Q } }; B.set(G); res.push(plein ? revu ? .5 : 1 : ok.length >= n * .6 ? .5 : 0); bons += ok.length; tot += n; points(res, N); $('#arr').hidden = true; $('#plt').innerHTML = `<p class="mmr">${plein ? '' : ''}<b>${ok.length}</b> sur ${n}</p>`;
    const monte = plein && !revu && pal < PHO.length, baisse = ok.length < n / 2 && pal > 1, rec = plein && !revu && n > (+T().phr || 0); if (rec) T().phr = n; if (monte) T().ph = pal + 1; else if (baisse) T().ph = pal - 1; save();
    const D = plein ? [] : dessins(G, X.c).filter(d => d.s.some(s => manque.includes(s))).sort((a, b) => (a.petit || 0) - (b.petit || 0) || b.s.length - a.s.length), d = D[0];
    prof(plein ? `<b>${pick(OUI)}</b> ${cap0(NB[n])} pièces, ${NB[n]} bonnes places.${rec && n > 4 ? ' <b>C’est ton record.</b>' : ''}${monte ? ` La prochaine sera plus dure.` : ''}` : `<b>${ok.length} sur ${n}.</b> ${mot}${d ? `<br><b>Le dessin à retenir :</b> ${window.PHR ? PHR.t(d.t + '.', { f: X.g.fen(), u: '', c: X.c }) : d.t + '.'}` : ''}`, plein ? 'rire' : 'pense');
    if (res.length < N) return bouton('Photo suivante', suivante); auj().p++; save(); if (C) { const q = C.fini(bons, tot); return bouton(q[0], q[1]); } bouton('Voir mon résultat', bilan);
  }
  function bilan() { phase = 'fin'; $('#plt').innerHTML = ''; B.marks = {}; B.set(nu()); const p = val('ph', PHO.length); prof(`<b>${bons} pièces sur ${tot}.</b> ${bons === tot ? 'Une mémoire d’éléphant ! Et l’éléphant prend des notes.' : bons > tot * .75 ? 'Ton œil commence à voir des dessins, plus des pièces.' : 'C’est normal au début : l’œil apprend un peu chaque jour.'} Palier ${p} sur ${PHO.length}.`, bons > tot * .75 ? 'joie' : 'pense'); bouton('Encore', () => photo()); }
}

/* ---------- Qui a bougé ? ---------- */
/* [de, à (combien de pièces), secondes, pièces qui bougent] */
const BOU = [[4, 9, 5], [8, 13, 6], [12, 18, 7], [18, 24, 8], [24, 32, 9], [9, 16, 9, 2], [16, 32, 11, 2]];
function coup(p, vus) { // une position, et le vrai coup qui l'a suivie. C'est toujours lui qui joue en dernier
  const [a, z, , k = 1] = BOU[p - 1]; for (let i = 0; i < 500; i++) {
    let g, U, id; if (CH.length && Math.random() < (a > 8 ? .75 : .3)) { const X = pick(CH), L = coups(X), n = 6 + Math.floor(Math.random() * Math.max(1, L.length - 7 - k)); g = jouee(L, n); U = L.slice(n, n + k); id = X.i + '/' + n; } else { const q = pick(PZ); if (q.s.length < 3) continue; g = new Game(q.f); if (k < 2) g.make(g.find(q.s[0])); U = q.s.slice(2 - k, 2); id = q.i; }
    const n = nb(g); if (n < a || n > z || U.length < k || vus.includes(id) || g.check()) continue; const h = new Game(g.fen()), M = []; for (const u of U) { const m = h.find(u); if (!m) break; M.push([m, h.t, h.fen(), u]); h.make(m); } if (M.length < k || M.some(([m]) => promo(m) || k > 1 && flag(m)) || h.over() || k > 1 && to(M[0][0]) === to(M[1][0])) continue; vus.push(id); return { g, h: new Game(h.fen()), M, c: -M[k - 1][1] };
  }
}
/* ce que son coup change pour moi : une menace si elle est réelle, sinon la raison du coup */
function apres(X) {
  const [m, , f, u] = X.M[X.M.length - 1], h = X.h, c = X.c, z = to(m), g0 = new Game(f), pris = Math.abs(g0.b[z]) || (flag(m) === 1 ? 1 : 0), rep = pris && h.moves().some(y => to(y) === z), P0 = `${pris ? `Il t’a pris ${['', 'un pion', 'un cavalier', 'un fou', 'une tour', 'ta dame'][pris]}. ` : ''}`; if (h.check()) return { t: `${P0}Et il te met en échec !`, o: [[h.k[c > 0 ? 0 : 1], 1]], f: [] };
  const L = QUEST.prises(new Game(retourne(h))).filter(x => x.n > 1).sort((a, b) => b.n - a.n), x = L.find(y => y.a === z) || L[0]; if (x) return { t: `${P0}Attention : ${dit(h, x.a, c)} peut prendre ${dit(h, x.z, c)}, ${QUEST.outils.raison(h, x.a, x.z, c)}.`, o: [], f: [[x.a, x.z, -1, 0, 'att']] };
  if (pris) return { t: `${P0}${rep ? 'Regarde qui peut reprendre.' : 'Et rien ne peut reprendre.'}`, o: [], f: [] };
  const R = EIN.raisons(g0, u, [u], 0, -1).filter(r => /^il (attaque|occupe|sort|contrôle|vise|pénètre|fait avancer|met|libère|s’installe|prend le centre|cloue|protège|active|démasque)/.test(r)), V = cases(s => h.b[s] * c > 0 && attq(h, s, -c).includes(z) && !attq(g0, s, -c).includes(from(m))), W = cases(s => s !== z && h.b[s] * c < 0 && P(h, s) < 6 && attq(h, s, -c).includes(z) && !attq(g0, s, -c).includes(from(m))), E = F(P(h, z)) ? 'Elle' : 'Il';
  return { t: R[0] ? cap0(R[0]) + '.' : V.length ? `${E} regarde maintenant ${EIN.liste(V.slice(0, 2).map(s => dit(h, s, c)))}.` : W.length ? `${E} garde maintenant ${EIN.liste(W.slice(0, 2).map(s => dit(h, s, c)))}.` : '', o: [], f: V.slice(0, 2).map(s => [z, s, -1, 0, 'att']) };
}
function bouge(C) {
  const N = C ? C.n : 5, el = decor('Qui a bougé ?', N, C), V = EIN.vue, B = new Board(el, { mat: 0, sans: 1, can: () => false, play() {} }); let res = [], X = null, phase = 'debut', revu = 0, faux = 0, tmr = 0, vus = [], vu = [], pal = val('bo', BOU.length); const deux = () => X.M.length > 1, info = () => { const [a, z, , k] = BOU[pal - 1]; $('#pali').innerHTML = `Palier ${pal} sur ${BOU.length} : ${a} à ${z} pièces${k ? ', et deux qui bougent' : ''}.`; };
  B.set(nu()); points(res, N); info(); prof(`<b>Qui a bougé ?</b> Regarde la position. Il joue pendant que tu clignes des yeux. Tu touches la pièce qui a bougé.<br>C’est le regard le plus utile du jeu : <b>qu’est-ce que son coup a changé ?</b>`, 'joie'); $('#suiv').onclick = () => suivante();
  function suivante() { if (V !== EIN.vue) return; pal = val('bo', BOU.length); X = coup(pal, vus); revu = faux = 0; vu = []; points(res, N); info(); montrer(); }
  function montrer(bref) { phase = 'vue'; if (window.VOIX) VOIX.taire(); B.ori = X.c; B.marks = {}; B.set(X.g); const s = bref ? 4 : BOU[pal - 1][2]; $('#pas').hidden = $('#arr').hidden = true; minuteur(s); prof(`<b>Regarde bien.</b> Tu as les ${X.c > 0 ? 'Blancs' : 'Noirs'}, en bas. Où sont ses pièces, et que regardent-elles ?`, 'pense'); bouton('C’est bon', cligner); clearTimeout(tmr); tmr = setTimeout(cligner, s * 1000); }
  async function cligner() { // un battement de paupières, pour qu'on ne voie pas la pièce glisser
    clearTimeout(tmr); if (V !== EIN.vue || phase !== 'vue') return; phase = 'noir'; $('#plt').innerHTML = ''; B.set(nu()); await attendre(650); if (V !== EIN.vue || phase !== 'noir') return; phase = 'question'; B.set(X.h); const a = $('#arr'); a.hidden = !!revu; a.onclick = () => { if (phase !== 'question') return; revu = 1; montrer(1); };
    bouton('Je ne sais pas', () => reveler(0), 1); prof(deux() ? '<i class="afr"></i><b>Deux pièces ont bougé :</b> une à toi, une à lui. Touche-les.' : '<i class="afr"></i><b>Il vient de jouer. Quelle pièce a bougé ?</b> Touche-la.', 'pense');
  }
  B.down = e => {
    if (phase !== 'question') return; const s = B.at(e); if (s < 0) return; const i = X.M.findIndex(([m], j) => !vu.includes(j) && (s === to(m) || s === from(m) || flag(m) === 2 && (s === to(m) + 1 || s === to(m) - 1 || s === to(m) - 2) && P(X.h, s) === 4)); if (i >= 0) { vu.push(i); if (vu.length === X.M.length) return reveler(1); B.marks = { s: { o: [[to(X.M[i][0]), X.M[i][1] * X.c]], f: [], x: [], q: [] } }; B.draw(); return prof(`<b>${pick(OUI)}</b> Et l’autre ?`, 'joie'); }
    if (vu.some(j => s === to(X.M[j][0]))) return; faux++; if (faux > 1) return reveler(0); prof(X.h.b[s] ? `Non, ${dit(X.h, s, X.c)} n’a pas bougé. Encore un essai.` : 'Cette case est vide. Touche une pièce.', 'severe'); if (!X.h.b[s]) faux--;
  };
  function comparer(M) { // la même position, avant et après son coup
    const z = $('#plt'); z.innerHTML = '<div class="tabs mma" role="group" aria-label="Comparer"><button data-av="1" aria-pressed="false">Avant</button><button data-av="0" aria-pressed="true">Après</button></div>'; z.querySelectorAll('button').forEach(b => b.onclick = () => { if (phase !== 'vu') return; const a = +b.dataset.av; z.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); B.marks = a ? { s: { o: X.M.map(([m, t]) => [from(m), t * X.c]), f: [], x: [], q: [] } } : M; B.set(a ? X.g : X.h); });
  }
  function reveler(ok) {
    phase = 'vu'; REPETE.consigne(''); const A = apres(X), f = X.M.map(([m, t]) => [from(m), to(m), t * X.c, 0, 'coup']), dire = ([m, t, , ]) => flag(m) === 2 ? `il a fait le ${to(m) > from(m) ? 'petit' : 'grand'} roque` : `${(t === X.c ? TON : SON)[P(X.h, to(m))]}, de ${name(from(m))} à ${name(to(m))}`; B.marks = { s: { w: X.M.flatMap(([m, t, f0]) => { const p = new Game(f0).b[to(m)]; return p ? [[to(m), p, -t * X.c]] : []; }), o: A.o, f: [...f, ...A.f], x: [], q: X.M.flatMap(([m, t]) => [[from(m), t * X.c], [to(m), t * X.c]]) } }; B.set(X.h); res.push(ok ? faux || revu ? .5 : 1 : 0); points(res, N); $('#arr').hidden = true; comparer(B.marks);
    prof(`<b>${ok ? pick(OUI) : 'Regarde.'}</b> ${cap0(X.M.map(dire).join(', et '))}. ${A.t}`, ok ? 'joie' : 'pense'); if (res.length < N) return bouton('Suivante', suivante);
    const n = res.filter(x => x === 1).length, t = res.reduce((a, b) => a + b, 0); if (t >= N - .5 && pal < BOU.length) T().bo = pal + 1; else if (t < N / 2 && pal > 1) T().bo = pal - 1; auj().p++; save(); if (C) { const q = C.fini(n, N); return bouton(q[0], q[1]); } bouton('Voir mon résultat', () => { phase = 'fin'; B.marks = {}; B.set(nu()); prof(`<b>${n} sur ${N} du premier coup.</b> ${n === N ? 'Rien ne t’échappe. Même Sherlock prend des notes.' : n > N / 2 ? 'Tu vois de mieux en mieux ce que son coup change.' : 'Regarde d’abord ses pièces, une par une : c’est lui qui va bouger.'} Palier ${val('bo', BOU.length)} sur ${BOU.length}.`, n > N / 2 ? 'joie' : 'pense'); bouton('Encore', () => bouge()); });
  }
}

/* ---------- Refais le mat ---------- */
function coince(g, c) { // le roi maté : ses cases gardées sont barrées, et on dit ce qui le bouche
  const e = fuites(g, -c), k = g.k[c > 0 ? 1 : 0], A = attq(g, k, c), sq = Chess.sqOf; return { t: `Son roi ne peut plus bouger${e.ctrl.length ? ` : tes pièces gardent ${e.ctrl.length > 1 ? `les ${NB[e.ctrl.length] || e.ctrl.length} cases barrées` : 'la case barrée'}` : ''}${e.bloc.length ? `${e.ctrl.length ? ', et' : ' :'} ses propres ${e.bloc.every(n => P(g, sq(n)) === 1) ? 'pions' : 'pièces'} lui bouchent la route` : ''}.`, m: { o: [[k, -1]], f: A.slice(0, 2).map(a => [a, k, 1, 0, 'att']), x: e.ctrl.map(sq), q: [] } };
}
function choisirMat() { // à ton niveau, un mat qui porte un nom de préférence, et pas un que tu viens de voir
  const c = T(), vus = c.rv = c.rv || [], r = Math.max(700, monNiv().r - 60), L = PZ.filter(z => (z.k === 'm2' || z.k === 'm3' && r > 1250) && z.s.length < 6 && !vus.includes(z.i)).map(z => [Math.abs(nivPb(z) - r) - (PRINC[z.th] && z.th.startsWith('Mat') ? 130 : 0) + Math.random() * 90, z]).sort((a, b) => a[0] - b[0]).slice(0, 10), z = (pick(L) || [0, PZ.find(q => q.k === 'm2')])[1]; vus.push(z.i); while (vus.length > 40) vus.shift(); save(); return z;
}
function refais(C) {
  const N = C ? C.n : 1, el = decor('Refais le mat', N, C, '<button class="btn alt" id="ind" hidden>Un indice</button>'), V = EIN.vue; let z = choisirMat(), g = new Game(z.f), c = g.t, n = 0, phase = 'voir', tour = 0, faute = 0, tot = 0, res = [], la = 0; const vif = t => V === EIN.vue && t === tour, pose = (m, w) => ({ o: [[to(m), w]], f: [], x: [], q: [[from(m), w], [to(m), w]] });
  const B = new Board(el, { ori: c, sans: 1, can: t => phase === 'refaire' && t === c && g.t === c && n < z.s.length, play: jouer, tap: () => { if (phase !== 'voir') return false; refaire(); return true; } }), depart = () => { g = new Game(z.f); n = 0; B.ori = c; B.marks = {}; B.set(g, z.lm ? EIN.coupVu(z.lm) : 0); }, avance = m => { const w = g.t * c; g.make(m); n++; B.marks = phase === 'voir' ? { s: pose(m, w) } : {}; B.set(g, m, 1); };
  const voix = async ms => { await attendre(ms); for (let i = 0; i < 90 && (document.body.classList.contains('parle') || document.body.classList.contains('souffle')); i++) await attendre(150); }, barre = () => { $('#ind').hidden = phase !== 'refaire'; $('#pas').hidden = !C || phase === 'fin'; const a = $('#arr'); a.hidden = phase !== 'refaire'; a.onclick = () => { faute++; regarder(); }; if (phase === 'refaire') $('#suiv').hidden = true; else if (phase === 'voir') bouton('À moi', refaire); };
  const mots1 = (g0, m) => { // ce que ce coup force, en une phrase
    const h = new Game(g0.fen()); h.make(h.find(g0.uci(m))); const R = h.moves(), r = z.s[n + 1], pris = r && Chess.sqOf(r.slice(2, 4)) === to(m), p = P(h, to(m)); if (h.over() === 'mat') return ''; if (pris && p > 1) return `Tu donnes ${TON[p]} exprès${R.length < 2 ? ' : il est obligé de la prendre'.replace('la', F(p) ? 'la' : 'le') : ''} !`; return R.length === 1 ? 'Il n’a qu’une seule réponse.' : R.length < 4 ? `Il n’a que ${NB[R.length]} réponses.` : h.check() ? '' : 'Pas d’échec, mais la menace est terrible.';
  };
  async function regarder() {
    const t = ++tour; phase = 'voir'; la = 0; depart(); barre(); points(res, N); $('#pali').textContent = `Mat en ${z.k[1]}. Tu as les ${c > 0 ? 'Blancs' : 'Noirs'}.`; prof(`<b>Refais le mat.</b> Je te le montre une fois. Regarde le dessin final, puis tu le joues, <b>de mémoire</b>.`, 'joie'); await voix(2800);
    for (const u of z.s) { if (!vif(t)) return; const m = g.find(u), moi = g.t === c, nom = LECON.enMots(g, m), x = moi ? mots1(g, m) : ''; avance(m); if (g.over() === 'mat') { const K = coince(g, c); B.marks = { s: K.m }; B.draw(); prof(`<b>${cap0(nom)} !</b> ${K.t}`, 'rire'); await voix(3600); } else { prof(`<b>${moi ? 'Toi' : 'Lui'} : ${nom}.</b> ${x}`, moi ? 'joie' : 'pense'); await voix(moi ? 2300 : 1500); } } if (vif(t)) refaire();
  }
  let des = 0; function refaire() { des = Date.now(); tour++; phase = 'refaire'; la = 0; depart(); barre(); prof(`<i class="afr"></i><b>À toi : refais-le.</b> Tu as les ${c > 0 ? 'Blancs' : 'Noirs'}. Je joue ses réponses.`, 'joie'); }
  function aide() { faute++; la = Math.min(2, la + 1); const m = g.find(z.s[n]); B.marks = { s: la < 2 ? { o: [[from(m), 1]], f: [], x: [], q: [] } : EIN.coupMontre(g, m, 1) }; B.draw(); return la < 2 ? `C’est ${TON[P(g, from(m))]} ${name(from(m))} qui bouge.` : `<b>${cap0(LECON.enMots(g, m))}.</b> Joue-le.`; }
  function jouer(m) { const u = g.uci(m), h = new Game(g.fen()); h.make(h.find(u)); if (u !== z.s[n] && h.over() !== 'mat') { B.draw(); return prof(`Pas celui-là. ${aide()}`, 'pense'); } la = 0; avance(m); if (g.over() === 'mat' || n >= z.s.length) return fini(); prof(`<b>${pick(OUI)}</b>`, 'joie'); const t = tour; setTimeout(() => { if (vif(t) && phase === 'refaire' && g.t !== c) avance(g.find(z.s[n])); }, 560); }
  $('#ind').onclick = () => { if (phase === 'refaire' && g.t === c && Date.now() - des > 900) prof(`<b>Un indice.</b> ${aide()}`, 'pense'); };
  function fini() {
    phase = 'fin'; REPETE.consigne(''); barre(); const K = coince(g, c), x = PRINC[z.th] && z.th.startsWith('Mat') ? PRINC[z.th] : null; B.marks = { s: K.m }; B.draw(); res.push(faute ? .5 : 1); if (!faute) { T().rm = (+T().rm || 0) + 1; tot++; } auj().p++; save(); points(res, N);
    prof(`<b>${faute ? 'Échec et mat ! Tu l’as.' : 'Échec et mat, de mémoire !'}</b> ${K.t}${x ? `<br><b>Son nom : ${x.t.charAt(0).toLowerCase() + x.t.slice(1)}.</b> ${x.d.split(/(?<=\.) /)[0]}` : ''}`, 'rire'); if (res.length < N) return bouton('Un autre mat', nouveau); if (C) { const q = C.fini(tot, N); return bouton(q[0], q[1]); } bouton('Un autre mat', () => refais());
  }
  function nouveau() { z = choisirMat(); c = new Game(z.f).t; faute = 0; regarder(); }
  regarder();
}
if (window.TETE) Object.assign(TETE, { photo: () => photo(), bouge: () => bouge(), refais: () => refais() });
return { photo, bouge, refais, niveaux: () => [val('ph', PHO.length), PHO.length, val('bo', BOU.length), BOU.length, +T().phr || 0, +T().rm || 0], essai: { PHO, BOU, morceau, coup, dessins, apres, coince, choisirMat, nu } };
})();
