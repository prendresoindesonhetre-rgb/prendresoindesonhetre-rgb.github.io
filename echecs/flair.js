/* Le flair : reconnaître un bon joueur d'un mauvais, d'après ses coups, et adapter mon jeu.
   Tout vient de la partie elle-même : ce qu'il a laissé sans défense, ce qu'il n'a pas vu, comment il a commencé. Chaque signe se montre au moment où il s'est produit.
   « Adversaire mystère » : son niveau est caché. Je le devine quand je veux, ou à la fin. P.mys : 1, caché ; 2, deviné. S.flr = { n : devinés, ok : justes } */
window.FLAIR = (() => {
const { $, S, save, ic, on, pos, fenetre, theorie } = EIN, { START, from, to, name } = Chess, { SON, TON } = SUITE, { maison } = SEANCE.aides;
EIN.I.flair = '<path d="M10.500 17.500a7 7 0 1 1 0-14 7 7 0 0 1 0 14zM15.600 15.600l5.400 5.400M7.500 11.800c1.800 1.700 4.200 1.700 6 0M8.300 8.300v.4M12.700 8.300v.4"/>';
/* n : son nom, e : d'où à où, q : à quoi on le reconnaît, c : comment jouer contre lui */
const BANDE = [
  { n: 'Il découvre le jeu', un: 'quelqu’un qui découvre le jeu', e: [400, 650], q: 'Il oublie de regarder ta réponse, et il laisse des pièces sans défense.', c: 'Joue simple. À chaque coup, cherche ce qu’il a laissé sans défense, et prends-le. Pas besoin d’une grande attaque : protège tes pièces, et attends son cadeau.' },
  { n: 'Débutant', un: 'un débutant', e: [750, 950], q: 'Il voit les menaces simples, mais pas celles qui sont à deux coups.', c: 'Sors toutes tes pièces, roque, puis attaque deux choses à la fois. Il pare une menace, rarement deux.' },
  { n: 'Bon joueur', un: 'un bon joueur', e: [1100, 1500], q: 'Il connaît ses débuts, et il punit une pièce sans défense.', c: 'Ne compte plus sur un cadeau. Avant chaque coup, demande-toi ce qu’il va répondre. Et quand tu as plus de pièces, échange.' },
  { n: 'Très fort', un: 'un joueur très fort', e: [1650, 2000], q: 'Il ne donne presque rien, et ses pièces travaillent ensemble.', c: 'Joue solide : toutes tes pièces protégées, ton roi à l’abri. Améliore ta pièce la moins utile, et tiens le plus longtemps possible.' }
], bande = e => e < 700 ? 0 : e < 1050 ? 1 : e < 1600 ? 2 : 3, rond = e => Math.round(e / 50) * 50, le = e => String(rond(e)).replace(/(\d)(\d{3})$/, '$1 $2') + ' Elo', num = i => Math.floor(i / 2) + 1, eme = n => n === 1 ? '1er' : n + 'e';
const siens = (P, C, n) => { const L = []; for (let i = 0; i < n; i++) { const e = P.ev[i]; if (e && (e.c || C) === -C) L.push([i, e]); } return L; };

/* ---------- Les signes : { w : du côté d'un débutant (moins) ou d'un bon joueur (plus), t, i : le moment, o : les pièces à entourer, f : la flèche } ---------- */
function signes(P, C, n = P.u.length) {
  const R = [], L = siens(P, C, n), N = L.length, deb = P.start === START, M = L.slice(0, 12).map(([i]) => { const g = pos(P, i)[0], m = g.find(P.u[i]); return { i, m, p: Math.abs(g.b[from(m)]), cap: !!g.b[to(m)] }; });
  const G = L.filter(([, e]) => 'er ga'.includes(e.k) && e.rl && e.rl[0]).map(([i, e]) => { const g = pos(P, i + 1)[0], m = g.find(e.rl[0]), p = m ? Math.abs(g.b[to(m)]) : 0; return p > 1 && SUITE.solde(pos(P, i)[0], [P.u[i], ...e.rl], C, {}) > 1 ? { i, z: to(m), a: from(m), p } : null; }).filter(Boolean);
  if (G.length) { const x = G.slice().sort((a, b) => b.p - a.p)[0]; R.push({ w: G.length < 2 && N > 18 ? -1.200 : -3 - Math.min(2, G.length - 1), i: x.i + 1, o: [[x.z, -1]], f: [[x.a, x.z, 1, 0, 'att']], t: `Au coup ${num(x.i)}, il a laissé ${SON[x.p]} ${name(x.z)} sans vraie défense.${G.length > 1 ? ` Et ce n’est pas la seule fois : ${G.length} en tout.` : ''}` }); }
  const V = L.filter(([, e]) => e.k === 'mi' && e.bl && e.bl[0]).map(([i, e]) => { const g = pos(P, i)[0], m = g.find(e.bl[0]), p = m ? Math.abs(g.b[to(m)]) : 0; return p > 1 && p < 6 ? { i, z: to(m), a: from(m), p } : null; }).filter(Boolean)[0]; if (V) R.push({ w: N > 18 ? -1.300 : -2.500, i: V.i, o: [[V.z, 1]], f: [[V.a, V.z, -1, 0, 'coup']], t: `Au coup ${num(V.i)}, il pouvait prendre ${TON[V.p]} ${name(V.z)}. Il ne l’a pas vu.` });
  if (deb) {
    const D = M.findIndex(x => x.p === 5 && !x.cap); if (D >= 0 && D < 4) R.push({ w: -1.500, i: M[D].i + 1, o: [[to(M[D].m), -1]], f: [[from(M[D].m), to(M[D].m), -1, 0, 'coup']], t: `Il a sorti sa dame dès son ${eme(D + 1)} coup. Un bon joueur attend : une dame sortie trop tôt se fait chasser.` });
    if (N > 5) { const W = {}, Z = M.slice(0, 7); let top = null; for (const x of Z) { const k = W[from(x.m)] || { n: 0, p: x.p }; delete W[from(x.m)]; if (!x.cap) k.n++; k.z = to(x.m); k.i = x.i; W[to(x.m)] = k; if (x.p > 1 && k.n > 2 && (!top || k.n > top.n)) top = k; } if (top) R.push({ w: -1.500, i: top.i + 1, o: [[top.z, -1]], f: [], t: `Au début, il a joué ${top.n} fois ${SON[top.p]}. Pendant ce temps, les autres dormaient.` });
      const b = Z.filter(x => x.p === 1 && !x.cap && [0, 7].includes(from(x.m) & 7)); if (b.length > 1) R.push({ w: -1.400, i: b[1].i + 1, o: b.slice(0, 2).map(x => [to(x.m), -1]), f: [], t: 'Au début, il a poussé ses pions du bord au lieu de sortir ses pièces.' }); }
    const n10 = L.filter(([i]) => i < 20); if (n10.length > 8) { const i = Math.min(n, 20), g = pos(P, i)[0], X = maison(g, -C), k = g.k[-C > 0 ? 0 : 1], abri = (k & 7) > 5 || (k & 7) < 3; if (X.length > 2) R.push({ w: -1.200, i, o: X.map(s => [s, -1]), f: [], t: `Au 10e coup, ${X.length} de ses pièces dormaient encore à la maison.` }); else if (!X.length && abri) R.push({ w: .800, i, o: [[k, -1]], f: [], t: 'Au 10e coup, toutes ses pièces étaient sorties, et son roi à l’abri.' }); }
    let k = 0, u = []; for (let i = 0; i < Math.min(n, 24); i++) { u.push(P.u[i]); if (!theorie(u) && !(window.TECHN && (TECHN.index().get(TECHN.cle(pos(P, i + 1)[0])) || []).length)) break; if ((i % 2 ? -1 : 1) === -C) k++; } if (k > 4) R.push({ w: 1.600, i: Math.min(n, k * 2), o: [], f: [], t: `Il connaît cette ouverture : ses ${k} premiers coups sont dans le livre.` });
  }
  if (N > 7 && !G.length && !V && !L.some(([, e]) => 'er ga mi'.includes(e.k))) R.push({ w: 2, i: n, o: [], f: [], t: `En ${N} coups, il n’a rien laissé sans défense, et il n’a raté aucune occasion.` });
  if (N > 9) { const b = L.filter(([, e]) => 'me ex gr br th fo'.includes(e.k)).length; if (b / N >= .8) R.push({ w: 1.300, i: n, o: [], f: [], t: `Il trouve souvent un très bon coup : ${b} fois sur ${N}.` }); else if (b / N <= .45) R.push({ w: -1.300, i: n, o: [], f: [], t: `Il trouve rarement le bon coup : ${b} fois sur ${N}.` }); }
  return R.sort((a, b) => Math.abs(b.w) - Math.abs(a.w));
}
/* ---------- Les cartes : deux ou trois signes, chacun à son moment, puis comment jouer contre lui ---------- */
const carte = (P, x, nom) => ({ n: nom, t: `<b>${x.w < 0 ? 'Un signe de faiblesse.' : 'Un signe de force.'}</b> ${x.t}`, u: P.u.slice(0, x.i), s: { o: x.o, f: x.f, x: [] }, h: x.w < 0 ? 'clin' : 'severe' });
const contre = (P, k, n, tete) => ({ n: 'Contre lui', t: `<b>${tete}</b> ${BANDE[k].c}`, u: P.u.slice(0, n), s: { o: [], f: [], x: [] }, h: 'joie' });
function choisis(P, C, n, k) { const S1 = signes(P, C, n), sens = k < 2 ? -1 : 1, A = S1.filter(x => x.w * sens > 0), B = S1.filter(x => x.w * sens < 0); return [...A.slice(0, 2), ...(A.length < 2 ? B.slice(0, 1) : [])]; } // d'abord ceux qui vont dans le sens de son niveau
function cartes(P, C, k, n = P.u.length) { const X = choisis(P, C, n, k); return [...X.map((x, i) => carte(P, x, i ? 'Et aussi' : 'Un signe')), contre(P, k, n, X.length ? 'Alors, comment jouer contre lui ?' : `${BANDE[k].q} Alors, contre lui :`)]; }
/* Une seule carte, à la fin de « Quelle technique ? » : ce que ses coups disent de lui, et ce que ça change pour moi. Son niveau est caché ? Le signe seul, sans rien trahir */
function enPartie(P, C, n) {
  if (siens(P, C, n).length < 5) return null; const S1 = signes(P, C, n), h = { u: P.u.slice(0, n), s: { o: [], f: [], x: [] }, h: 'clin' }; if (P.mys === 1) return S1[0] ? { ...h, n: 'Ce joueur', t: `<b>Et ce joueur-là ?</b> ${S1[0].t} Alors, plutôt faible ou plutôt fort ?`, u: P.u.slice(0, S1[0].i), s: { o: S1[0].o, f: S1[0].f, x: [] } } : null;
  const k = bande(P.elo), x = S1.find(x => k < 2 ? x.w < 0 : x.w > 0); return { ...h, n: 'Ce joueur', t: `<b>Et ce joueur-là ?</b> ${BANDE[k].c}`, ...(x ? { t: `<b>Et ce joueur-là ?</b> ${x.t}<br>${BANDE[k].c}`, u: P.u.slice(0, x.i), s: { o: x.o, f: x.f, x: [] } } : {}) };
}

/* ---------- L'adversaire mystère ---------- */
function tirer() { const n = S.nivE || S.elo || 800, L = n < 1000 ? [0, 1, 2] : [0, 1, 2, 3], [a, b] = BANDE[L[Math.floor(Math.random() * L.length)]].e; return rond(a + Math.random() * (b - a)); }
/* B : l'échiquier ; la question, puis la réponse et ses signes */
function deviner(B, P, C, apres) {
  const N = siens(P, C, P.u.length).length, tot = N < 5, d = fenetre('Qui est en face ?', `<p>${tot ? 'Il n’a pas encore joué assez de coups pour se trahir. Attends un peu, ou tente ta chance !' : 'Rappelle-toi ses coups : a-t-il laissé des pièces, raté des occasions ? A-t-il bien commencé ?'}</p><div class="flq">${BANDE.map((b, i) => `<button class="btn alt" data-b="${i}">${b.n}<small>${b.e[0]} à ${b.e[1]}</small></button>`).join('')}</div>${tot ? '' : '<button class="lien" id="fls1">Montre-moi les signes d’abord</button>'}`);
  const f = d.querySelector('#fls1'); if (f) f.onclick = () => { window.lexFermer(); const X = signes(P, C); SUITE.cartes(B, P.start, X.length ? X.slice(0, 3).map((x, i) => carte(P, x, i ? 'Et aussi' : 'Un signe')) : [{ n: 'Rien encore', t: '<b>Rien ne le trahit pour l’instant.</b> Ni cadeau, ni grande force. Continue, et surveille ce qu’il laisse sans défense.', u: P.u.slice(), h: 'pense' }], { c: C, fin: 'Fermer', passer: 'Fermer', encore: ['Je devine', () => deviner(B, P, C, apres)] }); };
  d.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { window.lexFermer(); P.mys = 2; const k = bande(P.elo), ok = +b.dataset.b === k, F = S.flr = S.flr || { n: 0, ok: 0 }; F.n++; if (ok) F.ok++; P.dev = ok ? 1 : 0; save(); if (apres) apres(); const K = cartes(P, C, k); K[0] = { ...K[0], t: `<b>${ok ? 'Quel flair !' : Math.abs(+b.dataset.b - k) < 2 ? 'Tout près !' : 'Il t’a bien eu !'} C’est ${BANDE[k].un}, ${le(P.elo)}.</b><br>${K[0].t}`, h: ok ? 'fou' : 'clin' }; SUITE.cartes(B, P.start, K, { c: C, fin: 'J’ai compris', passer: 'Fermer' }); });
}
const mot = () => { const F = S.flr; return F && F.n ? `Ton flair : ${F.ok} sur ${F.n}.` : 'Je te cache son niveau. À toi de le deviner, d’après ses coups.'; };
/* À la fin d'une partie : qui était en face, et à quoi ça se voyait */
function bilan(z, B, P, C) {
  if (siens(P, C, P.u.length).length < 6) return; const k = bande(P.elo), x = choisis(P, C, P.u.length, k)[0], cache = P.mys === 1, b = document.createElement('div'); b.className = 'nouv regm flb'; b.innerHTML = `${ic('flair')}<div><p><b>${cache ? 'Qui était en face ?' : `En face : ${le(P.elo)}, ${EIN.rang(P.elo)}`}</b><br>${cache ? 'À toi de deviner son niveau, d’après ses coups.' : x ? x.t : BANDE[k].q}</p><button class="btn alt" id="flv">${cache ? 'Je devine' : 'À quoi ça se voit'}</button></div>`; z.prepend(b);
  b.querySelector('#flv').onclick = () => cache ? deviner(B, P, C, () => { b.remove(); bilan(z, B, P, C); }) : SUITE.cartes(B, P.start, cartes(P, C, k), { c: C, fin: 'Fermer', passer: 'Fermer' });
}
return { BANDE, bande, signes, cartes, enPartie, tirer, deviner, bilan, mot };
})();
