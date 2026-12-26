/* Les règles d'or : vingt-quatre principes. Chacun a ses deux images (le mauvais coup, le bon), ce qui arrive si on l'oublie, quand on peut faire autrement, puis deux exercices.
   Le contenu est dans regles.js, fabriqué depuis contenu/regles_or.py. Ici :
   1. deux : les deux échiquiers côte à côte ; duo : l'écran qui ouvre chaque leçon ;
   2. page : le chapitre, en images, par groupes ;
   3. oubliee : dans une partie, la règle que je viens d'oublier. Seulement quand c'est sûr. Elle est nommée dans la bulle, et « La règle d'or » la montre sans quitter la partie (voir).
   S.rgo : { numéro de la règle : combien de fois je l'ai oubliée en partie }. P.rgo : { numéro du coup : sa règle, ou -1 } ; P.rgl : celles de toute la partie, même les coups repris. */
window.REGLES = (() => {
const { $, S, app, save, ic, bi, on, box, chev, prof, ecran, fenetre, lid, pos, echange, bilanMat, cases, PTS } = EIN, { Game, from, to, flag, MATE } = Chess, ab = Math.abs;
EIN.I.regle = '<path d="M3.500 20V9.500a4.100 4.100 0 0 1 8.200 0V20zM12.300 20V9.500a4.100 4.100 0 0 1 8.200 0V20zM6 11h3.200M6 14h3.200M14.800 11H18M14.800 14H18"/>';
const colle = t => t.replace(/ ([:?!;])/g, '\u00a0$1').replace(/[\wÀ-ÿ’]+-[\wÀ-ÿ]+/g, '<span class="inb">$&</span>'), /* rien ne se coupe au mauvais endroit */ C = COURS.find(c => c.id === 'or'), G = C.g, lu = i => !!S.les[lid(C, i)], min1 = t => t.charAt(0).toLowerCase() + t.slice(1), fois = n => n === 1 ? 'une fois' : n === 2 ? 'deux fois' : `${n} fois`;

/* ---------- Les deux images ---------- */
function deux(z, D) { // D : [le mauvais, le bon] ; toucher une image l'agrandit, la toucher encore la remet à sa place
  z.innerHTML = D.map((d, k) => `<figure role="button" tabindex="0" aria-label="${d.t}. Agrandir"><div></div><figcaption><i class="od ${d.c || (k ? 'oui' : 'non')}">${ic(d.i || (k ? 'ok' : 'croix'))}</i><span>${colle(d.t)}</span></figcaption></figure>`).join('');
  const F = [...z.children]; F.forEach((f, k) => {
    const B = new EIN.Board(f.firstChild, { can: () => false, play() {}, sans: 1, ori: D[k].o || 1 }); B.marks = { s: { o: [], f: [], x: [], q: [], ...D[k].m } }; B.set(new Game(D[k].f));
    f.onclick = () => { const g = f.classList.contains('grand'); F.forEach(x => x.classList.remove('grand')); f.classList.toggle('grand', !g); z.classList.toggle('loupe', !g); };
  });
}
function duo(c, i, e = 0) { // la première page d'une règle
  const L = c.l[i], s = L.s[e], el = ecran(L.t, '<button class="btn" id="suiv">Continuer</button>', `<p class="info" id="et">Étape ${e + 1} sur ${L.s.length}, règle ${i + 1} sur ${c.l.length}</p>`, 1); EIN.tab = 'cours'; EIN.nav();
  el.className = 'duo2'; el.innerHTML = `<div class="dz"><div class="d2"></div><p class="devise">${colle(L.m)}</p></div>`; deux(el.querySelector('.d2'), s.duo); prof(`<span class="vh">${L.m} </span>${s.x}`, 'pense'); if (window.REPETE) REPETE.consigne('');
  $('#ret').onclick = () => finir(i) || page(); on('suiv', () => EIN.lecon(c, i, e + 1));
}

/* ---------- Le chapitre ---------- */
let ouv = -1; // le groupe ouvert
const image = L => { const d = L.s[0].duo[1]; return { g: new Game(d.f), ori: 1, F: d.m.f || [], o: d.m.o || [], q: d.m.q || [] }; };
const carte = (i, x = '') => `<button class="plc orc ${lu(i) ? 'fait' : ''}" data-or="${i}"><canvas aria-hidden="true"></canvas><b>${box(lu(i))}<span>${C.l[i].t}</span></b>${x ? `<small>${x}</small>` : ''}</button>`;
const peindre = z => z.querySelectorAll('[data-or]').forEach(b => PLANCHE.poser(b.querySelector('canvas'), image(C.l[b.dataset.or])));
function page(g) {
  RET = null; EIN.show('cours'); EIN.sub = true; scrollTo(0, 0); const N = C.l.length, nx = C.l.findIndex((_, i) => !lu(i)), f = C.l.filter((_, i) => lu(i)).length; if (g !== undefined) ouv = g; else if (ouv < 0 || nx >= 0 && C.l.every((l, i) => l.g !== ouv || lu(i))) ouv = nx < 0 ? 0 : C.l[nx].g; const O = S.rgo || {};
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>${C.t}</h2></div><div class="prof" style="max-width:760px;margin:4px 0 12px"></div>${G.map(([t, d], k) => { const L = C.l.map((l, i) => i).filter(i => C.l[i].g === k), n = L.filter(lu).length; return `<details name="org" class="org" data-g="${k}" ${k === ouv ? 'open' : ''}><summary><span><h3>${t}</h3><small>${d}, ${n} sur ${L.length}</small></span>${chev}</summary><div class="plg orl">${L.map(i => carte(i, O[i] > 1 ? `Oubliée ${fois(O[i])} en partie` : '').replace('class="plc orc', `class="plc orc ${i === nx ? 'choisi' : ''}`)).join('')}</div></details>`; }).join('')}<p style="margin-top:14px"><button class="btn ${nx < 0 ? '' : 'alt'}" id="exa" style="width:100%">${S.exam.or ? 'Examen réussi, le repasser' : 'Passer l’examen des règles d’or'}</button></p>`;
  prof(nx < 0 ? S.exam.or ? 'Tu les connais toutes, et l’examen est réussi. Quand tu en oublies une en partie, je te le dis.' : 'Tu les as toutes vues. Passe l’examen : huit questions, sans indice.' : f ? `Tu en connais ${f} sur ${N}. La suivante est entourée.` : '<b>Vingt-quatre règles, vingt-quatre images.</b> Pour chacune : le mauvais coup, le bon, pourquoi, et quand tu peux faire autrement. Ensuite, tu joues.', 'joie');
  peindre(app); $('#ret').onclick = () => EIN.show('cours'); on('exa', () => EIN.examen(C)); app.querySelectorAll('[data-or]').forEach(b => b.onclick = () => EIN.lecon(C, +b.dataset.or));
  app.querySelectorAll('.org').forEach(d => d.addEventListener('toggle', () => { if (d.open) ouv = +d.dataset.g; }));
}

/* ---------- Depuis une partie : la règle dans une fenêtre, et l'exercice si je veux. Ensuite, on revient tout seul à la partie ---------- */
let RET = null; const partieOuverte = () => !!(EIN.jeu && S.partie && !EIN.jeu.fini());
function finir(i) { const r = RET; if (!r || r.i !== i) return false; RET = null; if (r.P && r.P === S.partie) { const v = $('.revp'); if (v) v.remove(); EIN.partie(S.partie); } else page(C.l[i].g); return true; }
function voir(i) {
  const L = C.l[i], P = partieOuverte() ? S.partie : null, d = fenetre(colle(L.t), `<div class="d2"></div><p class="devise">${colle(L.m)}</p><p>${L.s[0].x}</p><div class="bcb"><button class="btn" id="orf">${P ? 'Reprendre ma partie' : 'C’est noté'}</button><button class="btn alt" id="ore">M’exercer</button></div>`);
  d.classList.add('orw'); deux(d.querySelector('.d2'), L.s[0].duo); d.querySelector('#orf').onclick = () => window.lexFermer(); d.querySelector('#ore').onclick = () => { window.lexFermer(); EIN.lecon(C, i, 1); RET = { i, P }; };
}

/* ---------- Quelle règle ai-je oubliée ? ---------- */
const val = v => PTS[ab(v)] || 0, prise = (g, m) => flag(m) === 1 ? 1 : val(g.b[to(m)]), gagne = (g, m) => { const p = prise(g, m); if (!p) return 0; g.make(m); const r = p - (g.over() === 'mat' ? 0 : Math.max(0, echange(g, to(m)))); g.undo(); return r; }, col = s => s & 7, rg = (s, c) => c > 0 ? s >> 4 : 7 - (s >> 4);
const mate1 = g => g.moves().find(m => { g.make(m); const r = g.over() === 'mat'; g.undo(); return r; }) || 0, autour = g => { const h = new Game(g.fen()); if (h.check()) return null; h.t = -h.t; h.e = -1; return h; }; // la même position, à lui de jouer
const passe = (g, s) => { const c = Math.sign(g.b[s]); return !cases(q => g.b[q] === -c && ab(col(q) - col(s)) < 2 && rg(q, c) > rg(s, c)).length; }, vide = (g, s) => !cases(q => ab(g.b[q]) === 1 && col(q) === col(s)).length;
const milieu = s => Math.min(col(s), 7 - col(s)); // 0 au bord, 3 au milieu
function couloir(g) { // g : son mat. Mon roi est au fond, derrière ses propres pions
  const c = g.t, k = g.k[c > 0 ? 0 : 1]; if (rg(k, c)) return false; const A = cases(s => g.b[s] * c < 0 && (ab(g.b[s]) === 4 || ab(g.b[s]) === 5) && s >> 4 === k >> 4), D = [-1, 0, 1].map(d => k + 16 * c + d).filter(s => !(s & 136)); return A.length > 0 && D.filter(s => g.b[s] * c > 0).length >= Math.min(2, D.length);
}
const maison = (t, s, c) => rg(s, c) === 0 && (t === 2 ? col(s) === 1 || col(s) === 6 : t === 3 ? col(s) === 2 || col(s) === 5 : t === 5 && col(s) === 3), sort = (g, m) => { const t = ab(g.b[from(m)]); return (t === 2 || t === 3) && maison(t, from(m), g.t) && rg(to(m), g.t) > 0; };
function oubliee(P, n) { // le numéro de la règle, ou -1
  const e = P.ev[n], c = P.c; if (!e || (e.c || c) !== c || !'im er ga mi'.includes(e.k) || !e.bl || !e.bl.length || e.bl[0] === P.u[n]) return -1; const h = pos(P, n)[0], m = h.find(P.u[n]), b = h.find(e.bl[0]); if (!m || !b || h.t !== c) return -1;
  const a = from(m), z = to(m), t = ab(h.b[a]), pr = prise(h, m), tb = ab(h.b[from(b)]), zb = to(b), g = new Game(h.fen()); g.make(m); const o = g.over(); if (o === 'pat') return e.bv > 150 ? 23 : -1; if (o) return -1;
  const roi = h.k[c > 0 ? 0 : 1], roque = rg(roi, c) === 0 && (col(roi) > 5 || col(roi) < 3), H = autour(h), r = e.rl && e.rl[0] ? g.find(e.rl[0]) : 0, grave = 'er ga mi'.includes(e.k), mur = roque ? ab(col(a) - col(roi)) < 2 : col(a) === 5 || col(a) === 6; // mur : la colonne d'un pion qui garde mon roi, ou qui le gardera après le roque
  /* 1. Il fait mat tout de suite */
  const M = mate1(g); if (M) { const q = new Game(g.fen()); q.make(M); if (couloir(q)) return 11; if (H && mate1(H)) return 6; return t === 1 && mur ? 5 : 6; }
  /* 2. Il y avait un mat, ou quelque chose à prendre */
  const rate = () => { if (!grave) return false; const q = new Game(h.fen()); q.make(b); return q.over() === 'mat' || gagne(h, b) >= (e.d >= .1 ? 1 : 2) || (prise(h, b) || q.check()) && e.bv < MATE - 999 && bilanMat(h, e.bl) > 1; }; if (e.k === 'mi' && rate()) return 8;
  /* 3. Je perds quelque chose au coup suivant */
  if (grave && r) {
    const w = to(r), x = prise(g, r) ? gagne(g, r) : 0; if (x > 1 && w === z) { if (!pr) return 7; return h.moves().some(y => to(y) === z && val(h.b[from(y)]) < val(h.b[a]) && gagne(h, y) > -1) ? 10 : 9; }
    if (x >= 1 && w !== z) { if (H && H.moves().some(y => to(y) === w && gagne(H, y) >= 1)) return 6; if (h.att(w, c) && !g.att(w, c)) return 7; }
    if (H && H.find(e.rl[0]) && bilanMat(g, e.rl) > 1) return 6; // son coup était déjà possible : je ne l'ai pas regardé
  }
  if (rate()) return 8;
  /* 4. Reprendre avec le mauvais pion */
  if (pr && t === 1 && tb === 1 && z === zb && a !== from(b) && milieu(z) > milieu(from(b)) && milieu(z) < milieu(a)) return 17;
  /* 5. La finale */
  if (!cases(s => ab(h.b[s]) === 5).length && cases(s => ab(h.b[s]) > 1 && ab(h.b[s]) < 6).reduce((x, s) => x + val(h.b[s]), 0) < 17) { if (tb === 1 && t !== 1 && !prise(h, b) && passe(h, from(b)) && rg(from(b), c) > 3) return 22; if (tb === 6 && t !== 6 && !h.check() && milieu(zb) + Math.min(zb >> 4, 7 - (zb >> 4)) > milieu(roi) + Math.min(roi >> 4, 7 - (roi >> 4))) return 21; }
  if (e.d >= .2) return -1; // une vraie gaffe a une vraie raison : ce qui suit, ce sont des habitudes
  /* 6. Le début */
  if (h.full < 13 && cases(s => ab(h.b[s]) === 5).length === 2) {
    const centre = tb === 1 && milieu(from(b)) === 3 && !prise(h, b); if (flag(b) === 2) return 4; if (t === 5 && maison(5, a, c) && !pr && tb !== 5 && h.full < 9 && rg(z, c) > 1) return 3;
    if (t === 2 && !milieu(z) && !pr && !(tb === 2 && !milieu(zb))) return 2; if (t === 1 && !pr && milieu(a) < 3 && centre && h.full < 9) return 0;
    if (t === 1 && !pr && (roque ? mur && (ab(z - a) > 16 || milieu(a) > 0) : h.full < 9 && col(a) === 5) && !(tb === 1 && col(zb) === col(z))) return 5; // un petit pas du pion du bord : c'est permis
    if ((t === 2 || t === 3) && !maison(t, a, c) && !pr && !(H && H.moves().some(y => to(y) === a && gagne(H, y) > 0)) && sort(h, b)) return 1;
    if (sort(h, b) && !pr && t < 5 && !sort(h, m) && !(t === 1 && milieu(a) === 3)) return 1;
  }
  /* 7. Les tours, puis la pièce qui dort */
  if (tb === 4 && !prise(h, b) && t !== 4) { if (rg(zb, c) === 6) return 14; if (rg(zb, c) === 0 && rg(from(b), c) === 0 && vide(h, zb) && !vide(h, from(b))) return 13; } if (h.full > 9 && sort(h, b) && !sort(h, m) && !pr && t !== 6) return 15; return -1;
}
function noter(P, n, Q) { // une fois par coup joué ; rend le numéro de la règle, ou -1. Q : la même partie, avec un coup que je voulais jouer
  const R = P.rgo = P.rgo || {}, k = n + (Q || P).u[n]; if (R[k] !== undefined) return R[k]; if (!(Q || P).ev[n]) return -1; let i = -1; try { i = oubliee(Q || P, n); } catch (e) {} R[k] = i; if (i >= 0 && !P.res) { (P.rgl = P.rgl || []).push(i); const O = S.rgo = S.rgo || {}; O[i] = (O[i] || 0) + 1; } return i;
}
const mot = (P, n, Q) => { const i = noter(P, n, Q); return i < 0 ? '' : `<br><b>Règle d’or :</b> ${min1(C.l[i].t).replace(/([^?!.])$/, '$1.')} <button class="exq ror" type="button" data-ror="${i}">${ic('regle')}<span><span class="rox">La </span>règle d’or</span></button>`; };
document.addEventListener('click', e => { const b = e.target.closest('.ror'); if (b) voir(+b.dataset.ror); });
const lien = (P, n) => { const i = noter(P, n); return i < 0 ? null : ['La règle d’or', () => voir(i)]; };
const liste = P => { const N = {}; for (const i of P.rgl || []) N[i] = (N[i] || 0) + 1; return Object.entries(N).sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, 4).map(([i, n]) => [+i, n]); };
const bilan = P => { const L = liste(P); return L.length ? `<details class="orb" open><summary><span><h3>Tes règles d’or</h3><small>${L.length > 1 ? 'Celles que tu as oubliées' : 'Celle que tu as oubliée'}, touche pour revoir</small></span>${chev}</summary><div class="plg plfa">${L.map(([i, n]) => carte(i, `Oubliée ${fois(n)}`)).join('')}</div></details>` : ''; };
const montrer = z => { peindre(z); z.querySelectorAll('[data-or]').forEach(b => b.onclick = e => { e.stopPropagation(); voir(+b.dataset.or); }); };
const entree = () => { const f = C.l.filter((_, i) => lu(i)).length; return `<button class="rgca oren" id="oren">${ic('regle')}<span><b>${C.t}</b><small>Le mauvais coup, le bon. ${f} sur ${C.l.length}</small></span>${ic('next')}</button>`; };
const suite = i => RET && RET.i === i ? RET.P ? 'Reprendre ma partie' : 'Terminer' : window.QUOTI && QUOTI.en === 'or' ? 'La suite' : i < C.l.length - 1 ? 'Règle suivante' : 'Terminer';
return { image, duo, deux, page, entree, voir, finir, suite, oubliee, noter, mot, lien, liste, bilan, montrer, nom: i => C.l[i].t, C };
})();
