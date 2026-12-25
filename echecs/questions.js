/* Einstein te guide par des questions : il demande, tu montres une pièce sur l'échiquier, et sa réponse dépend de celle que tu as touchée.
   Il ne donne la solution que si tu la réclames. Rien n'est écrit d'avance : tout vient de la position (qui attaque, qui protège, ce qui se passe si l'on prend).
   Une question : { t : la question ; rien : 1 si « Aucune » est proposé ; n : combien de cases à trouver ; piece : 1 si c'est la dernière, « quelle pièce joues-tu ? » ;
                    juge(s, vus) → { ok, t : ce qu'il répond, m : ce que l'échiquier montre } ; indice, voir : { t, m }, donnés seulement si tu les demandes } */
window.QUEST = (() => {
const { Game, MATE, from, to, promo, flag, name } = Chess, { $, S, save, prof, ask, PTS, cases, nc, cap0, perte, bilanMat, pick, liste } = EIN, { attq, fuites, cloues, retourne, crayon, CRAY } = EIN.outils, { TON, SON } = SUITE, { butin, premiere, gros, pris, echec, sorte, LAQ } = SUITE.lire;
const P = (g, s) => Math.abs(g.b[s]), F = p => p === 4 || p === 5, e = p => F(p) ? 'e' : '', il = p => F(p) ? 'elle' : 'il', si = p => F(p) ? 'si elle' : 's’il', le = p => F(p) ? 'la' : 'le', lui = p => F(p) ? 'elle' : 'lui';
const ton = (g, s) => `${TON[P(g, s)]} ${name(s)}`, son = (g, s) => `${SON[P(g, s)]} ${name(s)}`, qui = (g, s, c) => g.b[s] * c > 0 ? ton(g, s) : son(g, s), plu = (n, m) => `${n === 1 && m === 'point' ? 'un' : nb(n)} ${m}${n > 1 ? 's' : ''}`, NB = ['zéro', 'une', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'], nb = n => NB[n] || n, UNE = ['', 'un pion', 'un cavalier', 'un fou', 'une tour', 'une dame', 'un roi'];
const OUI = ['Oui.', 'Exact.', 'Bien vu.', 'C’est ça.'];
/* ce que l'échiquier montre : ronds, flèches, cases allumées */
const dessin = (...L) => { const s = { o: [], f: [], x: [], q: [] }; for (const x of L) if (x) for (const k in x) s[k].push(...x[k]); return s; }, fl = (a, z, w, t) => ({ f: [[a, z, w, 0, t]] }), rond = (s, w) => ({ o: [[s, w]] }), lampe = (L, w) => ({ q: L.map(z => [z, w]) }), tous = L => L.reduce((a, b) => { for (const k in b) a[k] = [...(a[k] || []), ...b[k]]; return a; }, {});

/* ---------- Lire la position ---------- */
const gainPrise = (h, m) => { const v = PTS[P(h, pris(h, m))] || 0; h.make(m); const r = v - EIN.echange(h, to(m)); h.undo(); return r; }; // ce que rapporte cette prise, une fois les reprises faites
const prises = h => h.moves().filter(m => h.b[pris(h, m)] && !(promo(m) && promo(m) !== 5)).map(m => ({ m, a: from(m), z: pris(h, m), n: gainPrise(h, m) })).sort((x, y) => y.n - x.n || P(h, x.a) - P(h, y.a));
const portee = (g, s) => { const h = new Game(g.fen()); h.t = Math.sign(g.b[s]); h.e = -1; return [...new Set(h.gen().filter(m => from(m) === s && flag(m) !== 2).map(to))]; };
const VOIT = ['', 'un pion prend en diagonale, une seule case devant lui', 'un cavalier saute de deux cases, puis d’une sur le côté', 'un fou ne voit que ses diagonales', 'une tour ne voit que sa colonne et sa rangée', 'une dame ne voit qu’en ligne droite ou en diagonale', 'un roi ne touche que les cases autour de lui'];
function obstacle(g, a, z) { // pourquoi la pièce en a n'atteint pas z : { loin } elle n'est pas sur ses lignes, { s } une pièce est entre les deux, {} elle l'atteint
  const p = P(g, a), r = (z >> 4) - (a >> 4), f = (z & 7) - (a & 7), dg = Math.abs(r) === Math.abs(f), dr = !r || !f; if (p < 3 || p > 5) return attq(g, z, Math.sign(g.b[a])).includes(a) ? {} : { loin: 1 };
  if (!(p === 3 ? dg : p === 4 ? dr : dg || dr)) return { loin: 1 }; const d = Math.sign(r) * 16 + Math.sign(f); for (let s = a + d; s !== z; s += d) if (g.b[s]) return { s }; return {};
}
const garde = (g, z, c) => attq(g, z, c), noms = (g, L, f) => liste(L.slice(0, 2).map(q => f(g, q)));
/* mes coups dont la pièce qui bouge attaque ensuite la case s */
function approches(g, s, c) { const o = []; for (const m of g.moves()) { g.make(m); if (attq(g, s, c).includes(to(m))) o.push(m); g.undo(); } return o; }
const parti = p => p === 1 ? 'un seul point' : plu(p, 'point'), seuls = (g, d) => `Seul${d.every(q => F(P(g, q))) ? 'e' : ''}${d.length > 1 ? 's' : ''}`;

/* Sa pièce en s ne menace rien : ce qu'elle fait vraiment. h : la position, comme si c'était à lui */
function sansDanger(g, h, s, c) {
  const p = P(g, s), L = prises(h).filter(x => x.a === s), N = h.moves().filter(m => from(m) === s), S1 = cap0(son(g, s));
  if (p === 6) return { t: 'Son roi ? Il ne touche que les cases autour de lui, et aucune de tes pièces n’y est à prendre.', m: dessin(rond(s, -1)) };
  if (L.length) { // elle touche une de mes pièces, mais n'y gagnerait rien
    const x = L[0], D = garde(g, x.z, c), z = P(g, x.z), v = PTS[p] - PTS[z]; return { t: `${S1} touche bien ${ton(g, x.z)}, mais ${noms(g, D, ton)} ${le(z)} protège${D.length > 1 ? 'nt' : ''}. ${cap0(si(p))} prend, tu reprends : ${UNE[p]} contre ${UNE[z]}, ${v > 0 ? 'c’est toi qui y gagnes' : 'personne n’y gagne'}.`, m: dessin(rond(s, -1), fl(s, x.z, -1, 'att'), tous(D.slice(0, 2).map(q => fl(q, x.z, 1, 'def')))) };
  }
  if (cloues(g, -c).includes(s)) return { t: `${S1} est cloué${e(p)} devant son roi : ${il(p)} ne peut pas t’attaquer.`, m: dessin(rond(s, -1)) }; if (!N.length) return { t: `${S1} ? ${cap0(il(p))} est encore bloqué${e(p)} : ${il(p)} n’a aucun coup possible.`, m: dessin(rond(s, -1)) };
  const Z = [...new Set(N.map(to))]; return { t: `${S1} ? ${cap0(il(p))} ne touche aucune de tes pièces. ${Z.length > 1 ? `Voilà les cases où ${il(p)} peut aller` : `Voilà la seule case où ${il(p)} peut aller`} : ${Z.length > 1 ? 'elles sont vides' : 'elle est vide'}.`, m: dessin(rond(s, -1), lampe(Z, -1)) };
}
/* Pourquoi cette prise rapporte : a prend z, une pièce du camp c */
function raison(g, a, z, c, moi) { const p = P(g, z), q = P(g, a); return !garde(g, z, c).length ? `personne ne ${le(p)} protège` : PTS[q] < PTS[p] ? `${il(p)} vaut plus cher que ${(moi ? TON : SON)[q]}` : `${il(p)} est plus attaqué${e(p)} que protégé${e(p)}`; }

/* ---------- 1. « Laquelle de ses pièces te menace ? » ---------- */
async function lireMenace(g, v = 0) { // sa vraie menace, et toutes ses prises qui rapportent
  const c = g.t, [h, x] = await SUITE.menace(g), M = prises(h).filter(y => y.n > 0), R = { h, x, M, a: -1, z: -1, n: 0 }; if (!x) return R; const y = premiere(butin(h, (x.pv || [x.uci]).slice(0, 6))), m = h.find(x.uci);
  if (x.v > 29000) { R.mat = Math.max(1, Math.ceil((MATE - x.v) / 2)); R.z = g.k[c > 0 ? 0 : 1]; } else if (x.v + v > 130 && y && y.net > 1) { R.n = y.net; R.z = y.pion ? -1 : y.s; R.pion = y.pion ? y.s : undefined; } else return R; R.reel = 1; R.a = R.pion !== undefined ? R.pion : from(m); R.k = to(m); return R;
}
const bilanMenace = R => { const L = R.M.filter(x => x.n > 1); return R.reel ? new Set([R.a, ...(R.mat ? [] : L.map(x => x.a))]) : new Set((L.length ? L : R.M).map(x => x.a)); };
function qMenace(g, c, R, tait) { // tait : la question suivante est « que vise-t-elle ? », il ne le dit donc pas ici
  const B = bilanMenace(R), z0 = R.reel && R.z >= 0 ? R.z : R.M.length ? R.M[0].z : -1, coup = R.x ? R.h.find(R.x.uci) : 0;
  const oui = s => {
    const p = P(g, s), S1 = cap0(son(g, s)), x = R.M.find(y => y.a === s); if (tait) return { t: `${S1}.`, m: dessin(rond(s, -1)) }; if (R.mat && s === R.a) return { t: R.mat > 1 ? `${S1} mène l’attaque : ${R.vite ? '' : 'si tu ne fais rien, '}il te mate en ${nb(R.mat)} coups.` : `${S1} ${R.vite ? 'te mate' : 'veut te mater'} en ${name(R.k)}.`, m: dessin(rond(s, -1), fl(s, R.k, -1, 'att'), rond(R.z, 1)) };
    if (R.pion === s) { const n = c > 0 ? s >> 4 : 7 - (s >> 4); return { t: `${S1} veut devenir une dame. Il n’est plus qu’à ${plu(n, 'case')} du bout.`, m: dessin(rond(s, -1)) }; }
    if (x) return { t: `${S1} peut prendre ${ton(g, x.z)} : ${raison(g, s, x.z, c)}.`, m: dessin(rond(s, -1), fl(s, x.z, -1, 'att')) };
    const T = Themes.motif(R.h.fen(), R.x.uci), C = T ? [...new Set(T.cib)].filter(q => g.b[q] * c > 0) : []; return C.length ? { t: `${S1} veut aller en ${name(R.k)}. De là, ${il(p)} attaquerait ${noms(g, C, ton)}.`, m: dessin(rond(s, -1), { f: [[s, R.k, -1, 1, 'va']] }, tous(C.slice(0, 2).map(q => rond(q, 1)))) } : { t: `${S1} prépare ${nc(R.h.san(coup, 1))}.`, m: dessin(rond(s, -1), { f: [[s, R.k, -1, 1, 'va']] }) };
  };
  const juge = s => {
    if (s < 0) return !B.size ? { ok: 1, t: 'Aucune de ses pièces ne peut prendre une des tiennes avec profit. Tu as les mains libres.', m: dessin() } : { t: R.mat ? 'Regarde mieux : c’est ton roi qui est en danger.' : z0 >= 0 ? `Regarde mieux : ${ton(g, z0)} est en danger.` : 'Regarde mieux : un de ses pions avance.', m: z0 >= 0 ? dessin(rond(z0, 1)) : dessin() };
    const v = g.b[s]; if (!v) return { t: R.reel && s === R.k ? 'C’est bien là qu’il veut aller. Mais avec quelle pièce ?' : `Il n’y a personne en ${name(s)}. Touche une de ses pièces.` };
    if (v * c > 0) { const vis = R.reel && s === R.z || R.M.some(x => x.z === s); return { t: vis ? `Oui, ${ton(g, s)} est en danger. Mais laquelle de ses pièces ${le(P(g, s))} vise ?` : `Ça, c’est ${ton(g, s)}. Touche une pièce à lui.`, m: dessin(rond(s, 1)) }; }
    if (B.has(s)) return { ok: 1, ...oui(s) }; const x = R.M.find(y => y.a === s); if (x) return { t: `C’est vrai, ${son(g, s)} peut prendre ${ton(g, x.z)}. Mais il y a plus grave ailleurs.`, m: dessin(rond(s, -1), fl(s, x.z, -1, 'att')) }; return sansDanger(g, R.h, s, c);
  };
  const s1 = [...B][0]; return { id: 'menace', t: 'Laquelle de ses pièces te menace ?', rien: 1, juge, indice: B.size ? { t: R.mat ? `Regarde ton roi en ${name(R.z)} : qui peut s’en approcher ?` : z0 >= 0 ? `Regarde ${ton(g, z0)} : qui peut ${le(P(g, z0))} prendre ?` : 'Regarde ses pions : l’un d’eux est presque au bout.', m: z0 >= 0 ? dessin(rond(z0, 1)) : dessin() } : { t: 'Passe ses pièces en revue, une par une. Est-ce que l’une d’elles arrive sur une des tiennes ?' }, voir: () => B.size ? oui(s1) : { t: 'Aucune : il ne menace rien pour l’instant.', m: dessin() } };
}
/* « Et que vise-t-elle ? » */
function qVise(g, c, a, R) {
  const p = P(g, a), L = prises(R.h).filter(x => x.a === a), n = L.length ? L[0].n : 0, B = new Set(R.reel && R.z >= 0 && !L.some(x => x.n > 0) ? [R.z] : L.filter(x => x.n > 0 && x.n >= n - 1).map(x => x.z));
  const oui = z => ({ t: `${cap0(ton(g, z))} : ${raison(g, a, z, c)}.`, m: dessin(rond(z, 1), fl(a, z, -1, 'att')) });
  const juge = s => {
    const v = s < 0 ? 0 : g.b[s]; if (!v) return { t: 'Cette case est vide. Je cherche une de tes pièces.' }; if (v * c < 0) return { t: `Ça, c’est à lui. Je cherche une pièce à toi, celle que ${son(g, a)} veut prendre.` }; if (B.has(s)) return { ok: 1, ...oui(s) };
    const o = obstacle(g, a, s), m = dessin(rond(a, -1), lampe(portee(g, a), -1), rond(s, 1)); if (o.loin) return { t: `Non, ${il(p)} n’atteint pas ${ton(g, s)} : ${VOIT[p]}.`, m }; if (o.s !== undefined) return { t: `Non, ${qui(g, o.s, c)} est entre les deux : ${il(p)} ne peut pas atteindre ${ton(g, s)}.`, m };
    const D = garde(g, s, c); return { t: D.length ? `${cap0(il(p))} ${le(P(g, s))} voit, oui. Mais ${noms(g, D, ton)} ${le(P(g, s))} protège${D.length > 1 ? 'nt' : ''} : ${il(p)} n’y gagnerait rien.` : `${cap0(il(p))} ${le(P(g, s))} voit, oui. Mais ce n’est pas ce qu’il y a de plus grave.`, m: dessin(rond(s, 1), fl(a, s, -1, 'att'), tous(D.slice(0, 2).map(q => fl(q, s, 1, 'def')))) };
  };
  return { id: 'vise', t: `Et que vise-t-${il(p)} ?`, juge, indice: { t: `Suis ses cases allumées : ${il(p)} arrive sur une de tes pièces.`, m: dessin(rond(a, -1), lampe(portee(g, a), -1)) }, voir: () => oui([...B][0]) };
}

/* ---------- 2. Ton roi est en échec ---------- */
function qEchec(g, c) {
  const { A, k } = echec(g), oui = s => ({ t: `${cap0(son(g, s))} attaque ton roi${A.length > 1 ? `, et ${son(g, A.find(x => x !== s))} aussi` : ''}.`, m: dessin(rond(s, -1), fl(s, k, -1, 'att')) });
  const juge = s => { const v = s < 0 ? 0 : g.b[s]; if (!v) return { t: 'Cette case est vide. Touche la pièce qui attaque ton roi.' }; if (v * c > 0) return { t: `Ça, c’est ${ton(g, s)}. Je cherche la pièce qui attaque ton roi.` }; if (A.includes(s)) return { ok: 1, ...oui(s) }; const o = obstacle(g, s, k), p = P(g, s), m = dessin(rond(s, -1), rond(k, 1)); return { t: o.s !== undefined ? `Non : ${qui(g, o.s, c)} est entre ${son(g, s)} et ton roi.` : `Non, ${son(g, s)} n’atteint pas ton roi : ${VOIT[p]}.`, m }; };
  return { id: 'echec', t: 'Ton roi est en échec. Laquelle de ses pièces l’attaque ?', juge, indice: { t: `Pars de ton roi, en ${name(k)}, et regarde le long des lignes, des diagonales, puis les sauts de cavalier.`, m: dessin(rond(k, 1)) }, voir: () => oui(A[0]) };
}

/* ---------- 3. Son roi : où peut-il fuir, et qui peut faire échec ? ---------- */
function qFuites(g, c) {
  const k = g.k[c > 0 ? 1 : 0], f = fuites(g, -c).libre, L = f.map(x => Chess.sqOf(x)), N = L.length, m = V => dessin(rond(k, -1), lampe(V, -1));
  const juge = (s, vus) => {
    if (s < 0) return N ? { t: N > 1 ? 'Si, il lui reste des cases. Cherche autour de lui.' : 'Si, il lui en reste une. Cherche autour de lui.', m: m(vus) } : { ok: 1, t: 'Il est déjà enfermé : un échec qu’il ne peut ni prendre ni bloquer, et c’est mat.', m: dessin(rond(k, -1)) };
    if (vus.includes(s)) return { t: 'Celle-là, tu l’as déjà trouvée.', m: m(vus) }; const n = name(s); if (L.includes(s)) { const r = N - vus.length - 1; return { ok: 1, t: `Il peut fuir en ${n}.${r ? r > 1 ? ` Il en reste ${nb(r)}.` : ' Il en reste une.' : N > 1 ? ' Voilà toutes ses sorties : il faut l’attaquer en les lui fermant.' : ' C’est sa seule sortie : il faut l’attaquer en la lui fermant.'}`, m: m([...vus, s]) }; }
    if (s === k) return { t: 'Il y est déjà. Cherche autour de lui.', m: m(vus) }; if (Math.max(Math.abs((s >> 4) - (k >> 4)), Math.abs((s & 7) - (k & 7))) > 1) return { t: 'Trop loin : un roi n’avance que d’une case.', m: m(vus) };
    const v = g.b[s]; if (v * c < 0) return { t: `En ${n}, il y a ${son(g, s).replace(/ ..$/, '')} : la place est prise.`, m: { ...m(vus), o: [[k, -1], [s, -1]] } }; let A = attq(g, s, c); if (!A.length) { const h = new Game(g.fen()); h.b[k] = 0; A = attq(h, s, c); }
    return { t: v ? `En ${n}, il y a ${ton(g, s).replace(/ ..$/, '')}, et ${noms(g, A, ton)} ${le(P(g, s))} protège${A.length > 1 ? 'nt' : ''} : il ne peut pas prendre.` : `Non, ${noms(g, A, ton)} surveille${A.length > 1 ? 'nt' : ''} ${n}.`, m: dessin(rond(k, -1), tous(A.slice(0, 2).map(q => fl(q, s, 1, v ? 'def' : 'coup')))) };
  };
  return { id: 'fuites', t: N > 1 ? 'Son roi veut s’enfuir. Où peut-il encore aller ? Touche les cases.' : 'Son roi peut-il encore s’enfuir ? Touche la case, ou dis « Aucune ».', rien: 1, n: Math.max(1, N), juge, indice: { t: 'Regarde les cases autour de lui. Enlève celles où il y a ses pièces, puis celles que tu surveilles.', m: dessin(rond(k, -1)) }, voir: () => ({ t: N ? `Il peut fuir en ${liste(f)}. Il faut l’attaquer en lui fermant ${N > 1 ? 'ces cases' : 'cette case'}.` : 'Il n’a plus aucune case : un échec qu’il ne peut ni prendre ni bloquer suffit.', m: m(L) }) };
}

/* ---------- 4. Ses pièces à gagner ---------- */
/* Pourquoi sa pièce en s n'est pas la bonne cible */
function fragile(g, s, c) {
  const p = P(g, s), S1 = cap0(son(g, s)), A = attq(g, s, c), D = garde(g, s, -c); if (p === 6) return { t: 'Un roi ne se prend pas. Cherche une pièce que tu pourrais gagner.', m: dessin(rond(s, -1)) };
  const x = prises(g).find(y => y.z === s); if (x && x.n > 0) return { t: `Tu peux ${le(p)} prendre, oui, et gagner ${parti(x.n)}. Mais il y a mieux.`, m: dessin(rond(s, -1), fl(x.a, s, 1, 'att')) };
  if (x) { const q = P(g, x.a), v = PTS[q] - PTS[p], d = D[0]; return { t: `Si tu ${le(p)} prends avec ${ton(g, x.a)}, ${d === undefined ? 'il reprend' : `${son(g, d)} reprend`} : ${UNE[q]} contre ${UNE[p]}, ${v > 0 ? 'c’est toi qui y perds' : 'personne n’y gagne'}.`, m: dessin(rond(s, -1), fl(x.a, s, 1, 'att'), d === undefined ? null : fl(d, s, -1, 'def')) }; }
  const N = approches(g, s, c), m = dessin(rond(s, -1), tous(D.slice(0, 2).map(q => fl(q, s, -1, 'def')))); return { t: D.length ? `${S1} ? ${cap0(noms(g, D, son))} ${le(p)} protège${D.length > 1 ? 'nt' : ''}, et rien ne l’attaque pour l’instant.` : N.length ? `${S1} n’est protégé${e(p)} par personne, c’est vrai. Mais si tu l’attaques, il a le temps de réagir. Il y a mieux.` : `${S1} n’est protégé${e(p)} par personne, c’est vrai. Mais aucune de tes pièces ne peut l’attaquer au prochain coup.`, m };
}
const pasUneCible = (g, s, c) => { const v = s < 0 ? 0 : g.b[s]; return !v ? { t: 'Cette case est vide. Touche une de ses pièces.' } : v * c > 0 ? { t: `Ça, c’est ${ton(g, s)}. Je cherche une pièce à lui.` } : null; };
/* deux cibles attaquées d'un seul coup */
function qDeux(g, c, C, a) {
  const juge = (s, vus) => { const w = pasUneCible(g, s, c); if (w) return w; const m = dessin(tous([...vus, s].map(q => rond(q, -1)))); if (vus.includes(s)) return { t: 'Celle-là, tu l’as déjà. Il m’en faut une autre.', m }; if (C.includes(s)) return { ok: 1, t: `${cap0(son(g, s))}${vus.length ? ` et ${son(g, vus[0])} : une seule de tes pièces peut les attaquer ensemble.` : '. Et l’autre ?'}`, m };
    const N = approches(g, s, c); return { t: !N.length ? `${cap0(son(g, s))} ? Aucune de tes pièces ne peut ${P(g, s) === 6 ? 'lui faire échec' : `l’attaquer`} au prochain coup.` : `${cap0(son(g, s))} ? Tu peux l’attaquer, mais rien d’assez gros en même temps.`, m: dessin(rond(s, -1), tous(vus.map(q => rond(q, -1)))) }; };
  return { id: 'deux', t: 'D’un seul coup, une de tes pièces peut en attaquer deux à la fois. Lesquelles ? Touches-en deux.', n: 2, juge, indice: { t: `L’une des deux, c’est ${son(g, C[0])}. Cherche l’autre.`, m: dessin(rond(C[0], -1)) }, voir: () => ({ t: `${cap0(noms(g, C, son))}. Une seule de tes pièces peut les attaquer ensemble.`, m: dessin(tous(C.slice(0, 2).map(q => rond(q, -1)))) }) };
}
/* deux pièces sur la même ligne : clouage ou enfilade */
function qLigne(g, c, f, w, cloue) {
  const p = P(g, f), oui = { t: `Derrière ${lui(p)}, il y a ${son(g, w)}. ${cloue ? `Attaque-${le(p)} : ${il(p)} ne pourra plus bouger.` : `Attaque-${le(p)} : ${il(p)} devra s’écarter, et l’autre tombera.`}`, m: dessin(rond(f, -1), rond(w, -1), { f: [[f, w, 0, 0, 'voie']] }) };
  const juge = s => { const v = pasUneCible(g, s, c); if (v) return v; if (s === f) return { ok: 1, t: `${cap0(son(g, f))}. ${oui.t}`, m: oui.m }; if (s === w) return { t: `Tu y es presque : ${son(g, w)}, c’est celle de derrière. Laquelle est devant ?`, m: dessin(rond(w, -1)) }; return fragile(g, s, c); };
  return { id: 'ligne', t: 'Deux de ses pièces sont sur la même ligne, l’une derrière l’autre. Touche celle de devant.', juge, indice: { t: `Celle de derrière, c’est ${son(g, w)}. Pars d’elle, et suis ses lignes.`, m: dessin(rond(w, -1)) }, voir: () => ({ t: `C’est ${son(g, f)}. ${oui.t}`, m: oui.m }) };
}
/* une prise possible tout de suite, parmi plusieurs */
function qPrendre(g, c, z, Z) {
  const p = P(g, z), juge = s => { const w = pasUneCible(g, s, c); if (w) return w; if (s === z) return { ok: 1, t: `${cap0(son(g, z))} est à prendre.`, m: dessin(rond(z, -1)) }; return Z.includes(s) || P(g, s) === 6 ? fragile(g, s, c) : { t: `${cap0(son(g, s))} ? Aucune de tes pièces ne peut ${le(P(g, s))} prendre maintenant.`, m: dessin(rond(s, -1)) }; };
  return { id: 'prendre', t: `Tu peux prendre ${nb(Z.length)} pièces. Laquelle rapporte vraiment ?`, juge, indice: { t: 'Pour chacune, compte ce que tu prends, puis ce qu’il reprend.', m: dessin(lampe(Z, -1)) }, voir: () => ({ t: `C’est ${son(g, z)}.`, m: dessin(rond(z, -1)) }) };
}
/* une pièce qui va tomber un peu plus tard */
function qProie(g, c, z, t0, B = [z]) {
  const p = P(g, z), D = garde(g, z, -c), oui = s => { const d = garde(g, s, -c), q = P(g, s); return { t: `${cap0(son(g, s))}. ${!d.length ? `Personne ne ${le(q)} protège.` : d.length > 2 ? `${cap0(il(q))} a ${nb(d.length)} défenseurs, mais ça ne suffira pas.` : `${seuls(g, d)} ${noms(g, d, son)} ${le(q)} protège${d.length > 1 ? 'nt' : ''}.`}`, m: dessin(rond(s, -1), tous(d.slice(0, 2).map(q => fl(q, s, -1, 'def')))) }; };
  const juge = s => pasUneCible(g, s, c) || (B.includes(s) ? { ok: 1, ...oui(s) } : fragile(g, s, c)); return { id: 'proie', t: t0 || 'Une de ses pièces peut tomber bientôt. Laquelle est la plus fragile ?', juge, indice: { t: `Regarde ${D.length ? 'celles qui sont mal protégées' : 'celles que personne ne protège'}, et pense à ses plus grosses pièces.` }, voir: () => ({ t: `C’est ${oui(z).t.charAt(0).toLowerCase()}${oui(z).t.slice(1)}`, m: oui(z).m }) };
}
/* une pièce qui n'a presque plus de cases */
function qEnfermee(g, c, z) {
  const h = new Game(retourne(g)), sures = s => [...new Set(h.moves().filter(m => from(m) === s).filter(m => { h.make(m); const r = EIN.echange(h, to(m)); h.undo(); return r <= 0; }).map(to))], juge = s => { const w = pasUneCible(g, s, c); if (w) return w; const Z = sures(s), p = P(g, s); if (s === z) return { ok: 1, t: `${cap0(son(g, z))} ${Z.length ? `n’a plus ${Z.length > 1 ? `que ${nb(Z.length)} cases sûres` : 'qu’une case sûre'}` : 'n’a plus aucune case sûre'}.`, m: dessin(rond(z, -1), lampe(Z, -1)) }; return p === 6 ? fragile(g, s, c) : { t: Z.length ? `${cap0(son(g, s))} a encore ${plu(Z.length, 'case')} sûre${Z.length > 1 ? 's' : ''}. Cherche plus serré.` : `${cap0(son(g, s))} ne peut pas bouger, c’est vrai. Mais tu ne peux pas ${le(p)} gagner tout de suite.`, m: dessin(rond(s, -1), lampe(Z, -1)) }; };
  return { id: 'enfermee', t: 'Une de ses pièces n’a presque plus de cases où aller. Laquelle ?', juge, indice: { t: 'Pour chacune, compte les cases où elle ne serait pas prise.' }, voir: () => ({ t: `C’est ${son(g, z)}.`, m: dessin(rond(z, -1), lampe(sures(z), -1)) }) };
}
/* « Et qui la protège ? » */
function qGardien(g, c, z, d, t0) {
  const p = P(g, z), D = garde(g, z, -c), juge = s => { const w = pasUneCible(g, s, c); if (w) return w; if (D.includes(s)) return { ok: 1, t: s === d ? `${cap0(son(g, s))}. ${D.length > 1 ? `C’est ${lui(P(g, s))} qu’on va déranger.` : `S${F(P(g, s)) ? 'i elle' : '’il'} s’en va, ${son(g, z)} est à toi.`}` : `${cap0(son(g, s))} ${le(p)} protège, oui. Mais c’est surtout ${son(g, d)} qui compte ici.`, m: dessin(rond(z, -1), fl(s, z, -1, 'def')) }; const o = obstacle(g, s, z), q = P(g, s); return { t: s === z ? `Oui, c’est ${lui(p)} qu’on vise. Mais qui ${le(p)} protège ?` : o.s !== undefined ? `Non : ${qui(g, o.s, c)} est entre les deux.` : `Non, ${son(g, s)} ne ${le(p)} protège pas : ${VOIT[q]}.`, m: dessin(rond(s, -1), rond(z, -1)) }; };
  return { id: 'gardien', t: t0 || `Et qui ${le(p)} protège ?`, juge, indice: { t: `Pars de ${son(g, z)} et regarde qui pourrait reprendre à sa place.`, m: dessin(rond(z, -1)) }, voir: () => ({ t: `C’est ${son(g, d)}.`, m: dessin(rond(z, -1), fl(d, z, -1, 'def')) }) };
}
/* une de ses pièces à attirer sur une mauvaise case : z, où l'on frappe ensuite */
function qAttire(g, c, d, z, g2, m2, C2) {
  const p = P(g, d), n = name(z), A = C2.filter(q => q !== z && g2.b[q] * c < 0), b = from(m2), oui = { t: `${cap0(son(g, d))}. En ${n}, ${A.length ? `${il(p)} serait attaqué${e(p)} en même temps que ${son(g2, A[0])}` : p === 6 ? 'il serait à découvert' : `${il(p)} serait à portée de ${ton(g2, b)}`}.`, m: dessin(rond(d, -1), { f: [[d, z, -1, 1, 'va']] }) };
  const juge = s => pasUneCible(g, s, c) || (s === d ? { ok: 1, ...oui } : { t: `${cap0(son(g, s))} ? ${F(P(g, s)) ? 'Celle-là' : 'Celui-là'} peut rester où ${il(P(g, s))} est.`, m: dessin(rond(s, -1)) }); return { id: 'attire', t: 'Tu peux attirer une de ses pièces sur une mauvaise case. Laquelle ?', juge, indice: { t: `La mauvaise case, c’est ${n}. Laquelle de ses pièces pourrait y reprendre ?`, m: dessin(lampe([z], -1)) }, voir: () => ({ ...oui, t: `C’est ${oui.t.charAt(0).toLowerCase()}${oui.t.slice(1)}` }) };
}
/* une de mes pièces en cache une autre */
function qCache(g, c, a, C) {
  const tireurs = cases(s => g.b[s] * c > 2 && P(g, s) < 6 && s !== a), derriere = (s, z) => tireurs.concat(a).filter(t => t !== s && obstacle(g, t, z).s === s && (() => { const h = new Game(g.fen()); h.b[s] = 0; return obstacle(h, t, z).s === undefined && !obstacle(h, t, z).loin; })()), t0 = derriere(a, C[0])[0], oui = { t: t0 === undefined ? `Quand ${il(P(g, a))} s’en va, ${il(P(g, a))} ouvre la vue à la pièce de derrière.` : `Derrière ${lui(P(g, a))}, ${ton(g, t0)} vise ${son(g, C[0])}.`, m: dessin(rond(a, 1), t0 === undefined ? null : { f: [[t0, C[0], 1, 1, 'voie']] }, rond(C[0], -1)) };
  const juge = s => { const v = s < 0 ? 0 : g.b[s]; if (!v) return { t: 'Cette case est vide. Touche une de tes pièces.' }; if (v * c < 0) return { t: `Ça, c’est à lui. Je cherche une de tes pièces, celle qui gêne.` }; if (s === a) return { ok: 1, t: `${cap0(ton(g, a))}. ${oui.t}`, m: oui.m }; if (s === t0) return { t: `${cap0(ton(g, s))} attend derrière, prêt${e(P(g, s))} à tirer. Et laquelle ${le(P(g, s))} gêne ?`, m: dessin(rond(s, 1)) };
    const E = cases(z => g.b[z] * c < 0 && derriere(s, z).length); return { t: E.length ? `Derrière ${ton(g, s)}, ${ton(g, derriere(s, E[0])[0])} vise ${son(g, E[0])}, c’est vrai. Mais il y a mieux.` : `Derrière ${ton(g, s)}, aucune de tes pièces n’attend pour tirer.`, m: dessin(rond(s, 1)) }; };
  return { id: 'cache', piece: 1, a, t: 'Une de tes pièces bouche la vue d’une autre. Laquelle ?', juge, indice: { t: t0 === undefined ? 'Regarde tes fous, tes tours et ta dame : l’une d’elles est cachée par une autre.' : `Regarde ${ton(g, t0)} : qu’est-ce qui l’empêche de voir ${son(g, C[0])} ?`, m: t0 === undefined ? dessin() : dessin(rond(t0, 1), rond(C[0], -1)) }, voir: () => ({ t: `C’est ${ton(g, a)}. ${oui.t}`, m: oui.m }) };
}
/* le pion qui va au bout */
function qPion(g, c, z) {
  const n = s => c > 0 ? 7 - (s >> 4) : s >> 4, juge = s => { const v = s < 0 ? 0 : g.b[s]; if (!v) return { t: 'Cette case est vide. Touche un de tes pions.' }; if (v !== c) return { t: v * c > 0 ? `${cap0(ton(g, s))} ne se transforme pas. Je cherche un pion.` : 'Ça, c’est à lui. Je cherche un de tes pions.' }; return s === z ? { ok: 1, t: `Il n’est qu’à ${plu(n(z), 'case')} du bout, où il devient une dame.`, m: dessin(rond(z, 1)) } : { t: `${cap0(ton(g, s))} est encore à ${plu(n(s), 'case')} du bout. Un autre arrivera le premier.`, m: dessin(rond(s, 1)) }; };
  return { id: 'pion', t: 'Un de tes pions peut aller jusqu’au bout. Lequel ?', juge, indice: { t: 'Cherche celui qui n’a plus personne pour l’arrêter, ou presque.' }, voir: () => ({ t: `C’est ${ton(g, z)}.`, m: dessin(rond(z, 1)) }) };
}

/* ---------- 5. « Quelle pièce vas-tu jouer ? », puis « où ? » ---------- */
/* E : tous mes coups, du meilleur au moins bon */
let MS = 900; const tousMesCoups = g => ask({ start: g.fen(), u: [] }, { ms: MS, multi: 60, pv: 1 }).then(r => r.list), dit = (g, m) => LECON.enMots(g, m), LEQ = (g, m) => { const t = dit(g, m).replace(/, échec( et mat)?$/, ''); return /roque/.test(t) ? 'le ' + t : t; };
function mais(g, c, X, but) { // ce qui cloche avec ce coup, en quelques mots
  const l = X.pv && X.pv.length ? X.pv : [X.uci], h = new Game(g.fen()), a = from(g.find(X.uci)); h.make(h.find(X.uci)); const o = h.over(); if (o && o !== 'mat') return 'la partie serait nulle'; if (X.v < -29000) { const n = Math.max(1, Math.ceil((MATE + X.v) / 2)); return n > 1 ? `il te materait en ${nb(n)} coups` : 'il te materait tout de suite'; }
  const y = l[1] ? h.find(l[1]) : 0, rep = y ? LEQ(h, y) : '', SA = y ? SON[P(h, from(y))] : 'il', sur = y && pris(h, y) === to(g.find(X.uci)), r = SUITE.solde(g, l, c, { faute: 1 }), B = butin(g, l.slice(0, 9)).filter(x => !x.moi && !x.pion), p = B.length ? gros(B) : null;
  if (r < 0 && p) return p.i < 2 ? `${SA} ${p.s === a ? le(P(g, a)) + ' prendrait' : `prendrait ${ton(g, p.s)}`}` : p.s === a ? `il finirait par ${le(P(g, a))} prendre` : `il finirait par prendre ${ton(g, p.s)}`; if (but === 'm') return !y ? 'son roi s’en sortirait' : sur ? `${SA} ${le(P(g, a))} prendrait` : P(h, from(y)) === 6 && !h.b[to(y)] && flag(y) !== 2 ? `son roi s’échapperait en ${name(to(y))}` : `il répondrait ${rep}, et son roi s’en sortirait`;
  if (but === 'd') return rep ? `il répondrait ${rep}, et le danger serait toujours là` : 'le danger serait toujours là'; if (r > 0) return 'tu gagnerais moins qu’avec le bon coup'; return rep ? `il répondrait ${rep}, et tu n’aurais rien ${but === 'p' ? 'amélioré' : 'gagné'}` : `tu n’aurais rien ${but === 'p' ? 'amélioré' : 'gagné'}`;
}
const suiteDe = (g, X, a, z) => { const h = new Game(g.fen()); h.make(h.find(X.uci)); const r = X.pv && X.pv[1] ? h.find(X.pv[1]) : 0; return dessin(rond(a, 1), fl(a, z, 1, 'coup'), r ? fl(from(r), to(r), -1, 'coup') : null); }, mate = X => !!X && X.v >= MATE - 1;
/* o : { t, a : la pièce de la solution (ou rien, dans une partie), but : m d t p, E : la liste, à venir, cib : la case visée, ou : la question d'après, sur la case, indice, tol, vrai : le coup à donner s'il le demande } */
function qPiece(g, c, o) {
  const Eq = o.E || tousMesCoups(g), le1 = (E, s) => E.find(x => from(g.find(x.uci)) === s), bon = async s => { if (s === o.a) return true; const E = await Eq, X = le1(E, s); return o.a !== undefined ? o.but === 'm' && mate(X) : !!X && perte(E[0].v, X.v) < (o.tol || .05); };
  const oui = s => ({ t: `${cap0(ton(g, s))}.`, m: dessin(rond(s, 1), ...[...new Set([o.cib, ...(o.cibs || [])])].filter(q => q !== undefined && q !== s).map(q => rond(q, g.b[q] * c > 0 ? 1 : -1))) });
  const juge = async s => {
    const v = s < 0 ? 0 : g.b[s]; if (!v) return { t: o.sol && s === to(g.find(o.sol)) ? 'Cette case compte, oui. Mais quelle pièce peut y aller ?' : `Il n’y a personne en ${name(s)}. Touche une de tes pièces.` }; if (v * c < 0) return { t: s === o.cib ? `C’est bien ${lui(P(g, s))} qu’on vise. Mais avec quelle pièce à toi ?` : `Ça, c’est ${son(g, s)}. Touche une de tes pièces.` };
    if (await bon(s)) return { ok: 1, ...oui(s) }; const p = P(g, s), T = cap0(ton(g, s)), E = await Eq, X = le1(E, s), N = g.moves().filter(m => from(m) === s);
    if (!N.length) return { t: cloues(g, c).includes(s) ? `${T} est cloué${e(p)} : derrière ${lui(p)}, il y a ton roi.` : g.check() ? `${T} ? ${cap0(il(p))} ne peut ni prendre l’attaquant, ni se mettre entre les deux.` : `${T} ? ${cap0(il(p))} n’a aucun coup possible en ce moment.`, m: dessin(rond(s, 1)) }; if (!X) return { t: `${T} ? Je n’y vois rien de fort en ce moment.`, m: dessin(rond(s, 1)) };
    const m = g.find(X.uci), n = LEQ(g, m); if (perte(E[0].v, X.v) < .05) return { t: `${T} a un bon coup, <b>${n}</b>. Mais il y a plus fort avec une autre pièce.`, m: dessin(rond(s, 1), fl(s, to(m), 1, 'coup')) }; return { t: `${T} ? Son meilleur coup serait <b>${n}</b>, mais ${mais(g, c, X, o.but)}.`, m: suiteDe(g, X, s, to(m)) };
  };
  return { id: 'piece', piece: 1, t: o.t, juge, prep: () => Eq, indice: o.indice, voir: async () => { const s = o.a !== undefined ? o.a : from(g.find(o.vrai || (await Eq)[0].uci)); return { ...oui(s), t: `C’est ${ton(g, s)}.`, a: s }; } };
}
/* La dernière question : où va cette pièce ? */
const MARCHE = ['', 'un pion avance tout droit, et prend en diagonale', 'un cavalier saute de deux cases, puis d’une sur le côté', 'un fou ne va qu’en diagonale', 'une tour ne va que tout droit', 'une dame va tout droit ou en diagonale', 'un roi n’avance que d’une case'];
function qCase(g, c, a, o) {
  const p = P(g, a), N = g.moves().filter(m => from(m) === a), Eq = o.E || tousMesCoups(g), sol = o.sol && from(g.find(o.sol)) === a ? g.find(o.sol) : 0, Z = [...new Set(N.map(to))], IL = cap0(il(p)), dela = dessin(rond(a, 1), lampe(Z, 1)), oui = (m, t) => ({ ok: 1, coup: m, t, m: dessin(rond(a, 1), fl(a, to(m), 1, 'coup')) }), nomDe = m => cap0(dit(g, m)) + '.';
  const juge = async s => {
    if (s < 0) return { t: 'Touche la case.' }; if (p === 6 && g.b[s] === 4 * c) { const r = N.find(m => flag(m) === 2 && Math.sign(to(m) - a) === Math.sign(s - a)); if (r) s = to(r); /* pour roquer, on peut montrer la tour */ } if (s === a) return { t: `${IL} y est déjà. Touche la case où ${il(p)} va.`, m: dela }; if (sol && s === to(sol)) return oui(sol, nomDe(sol)); const n = name(s), L = N.filter(m => to(m) === s), E = await Eq;
    if (!L.length) {
      if (g.b[s] * c > 0) return { t: `En ${n}, il y a déjà ${ton(g, s).replace(/ ..$/, '')}.`, m: dela }; const h = new Game(g.fen()); if (h.gen().some(m => from(m) === a && to(m) === s)) return { t: g.check() ? `En ${n} ? Ton roi serait toujours en échec.` : p === 6 ? `En ${n} ? ${cap0(son(g, attq(g, s, -c)[0]))} surveille cette case.` : `${IL} ne peut pas aller en ${n} : ${il(p)} protège ton roi, et ne doit pas quitter la ligne.`, m: dela };
      const b = p > 2 && p < 6 ? obstacle(g, a, s) : { loin: 1 }; return { t: b.s === undefined ? `${IL} ne peut pas aller en ${n} : ${MARCHE[p]}.` : `${IL} ne peut pas aller en ${n} : ${qui(g, b.s, c)} lui barre la route.`, m: dela };
    }
    const X = E.find(x => L.includes(g.find(x.uci))), d = X ? perte(E[0].v, X.v) : 1; if (o.but === 'm' && mate(X) || !sol && X && d < (o.tol || .05)) return oui(g.find(X.uci), nomDe(g.find(X.uci))); if (!X) return { t: `En ${n} ? Ce n’est pas assez fort.`, m: dela };
    return d < .05 ? { t: `En ${n}, c’est un bon coup aussi. Mais il y a plus fort.`, m: dessin(rond(a, 1), fl(a, s, 1, 'coup')) } : { t: `En ${n} ? ${cap0(mais(g, c, X, o.but))}.`, m: suiteDe(g, X, a, s) };
  };
  return { id: 'case', t: o.ou || `Où va-t-${il(p)} ?`, juge, prep: () => Eq, indice: { t: `Voilà toutes ses cases. ${o.ind || 'Pour chacune, demande-toi ce qu’il répondrait.'}`, m: dela }, voir: async () => { const v0 = o.vrai && g.find(o.vrai), m = sol || (v0 && from(v0) === a ? v0 : g.find((await Eq).find(x => from(g.find(x.uci)) === a).uci)); const z = to(m); return { ...oui(m), ok: 0, t: flag(m) === 2 ? 'C’est le <b>roque</b> : ton roi va se mettre à l’abri.' : `C’est en <b>${name(z)}</b>${g.b[z] ? `, où ${il(p)} prend ${son(g, z).replace(/ ..$/, '')}` : ''}.` }; } };
}
const jouer = (g, c, o) => [qPiece(g, c, o), s => qCase(g, c, s, o)];
/* « Laquelle de tes pièces donne l'échec qui marche ? » */
function qEchecs(g, c, a, E, but = 'm') {
  const ech = new Map(); for (const m of g.moves()) { g.make(m); if (g.check()) ech.set(from(m), (ech.get(from(m)) || []).concat(m)); g.undo(); } const Eq = E || tousMesCoups(g), n = ech.size, oui = s => ({ ok: 1, t: `${cap0(ton(g, s))}.${new Set(ech.get(s).map(to)).size > 1 ? ` Mais attention : ${il(P(g, s))} a ${nb(new Set(ech.get(s).map(to)).size)} échecs possibles.` : ''}`, m: dessin(rond(s, 1)) });
  const juge = async s => {
    const v = s < 0 ? 0 : g.b[s]; if (!v) return { t: 'Cette case est vide. Touche une de tes pièces.' }; if (v * c < 0) return { t: `Ça, c’est ${son(g, s)}. Touche une de tes pièces.` }; const T = cap0(ton(g, s)), p = P(g, s); if (s === a) return oui(s);
    if (!ech.has(s)) return { t: `${T} ? D’ici, ${il(p)} ne peut pas faire échec.`, m: dessin(rond(s, 1), lampe([...new Set(g.moves().filter(m => from(m) === s).map(to))], 1)) }; const X = (await Eq).find(x => ech.get(s).includes(g.find(x.uci))); if (but === 'm' && mate(X)) return oui(s); if (!X) return { t: `${T} peut faire échec, oui. Mais ça ne donne rien.`, m: dessin(rond(s, 1)) };
    const m = g.find(X.uci); return { t: `${T} peut faire échec en ${name(to(m))}, oui. Mais ${mais(g, c, X, but)}.`, m: suiteDe(g, X, s, to(m)) };
  };
  return { id: 'echecs', piece: 1, t: n > 1 ? `${cap0(nb(n))} de tes pièces peuvent faire échec. Laquelle donne le bon ?` : 'Une seule de tes pièces peut faire échec. Laquelle ?', juge, prep: () => Eq, indice: { t: but === 'm' ? 'Pour chaque échec, demande-toi : peut-il prendre ? peut-il se mettre entre ? son roi peut-il fuir ?' : 'Pour chaque échec, demande-toi où ira son roi, et ce que tu pourras prendre ensuite.', m: dessin(tous([...ech.keys()].map(s => rond(s, 1)))) }, voir: () => ({ t: `C’est ${ton(g, a)}.`, m: dessin(rond(a, 1)), a }) };
}

/* ---------- Quelles questions, dans quel ordre ? ---------- */
function gain(g, l, th, E) { // une pièce à gagner : la cible, puis la pièce qui joue, puis la case
  const c = g.t, m = g.find(l[0]), a = from(m), z = to(m), T = Themes.motif(g.fen(), l[0]), ok = T && Themes.confirme(g.fen(), l), C = T ? [...new Set(T.cib)].filter(s => g.b[s] * c < 0) : [], w = pris(g, m), prise = !!g.b[w], B = butin(g, l), G = B.filter(x => x.moi), X = bilanMat(g, l) > 0 && G.length ? gros(G) : null, p = P(g, a);
  const base = { E, a, sol: l[0], but: 't', indice: { t: sorte(g, m), m: dessin() } }, ou = p === 2 ? 'Sur quelle case saute-t-il ?' : `Sur quelle case va-t-${il(p)} ?`, Q = [], pion = X && X.pion ? X.s : g.b[a] === c && th === 'Promotion' ? a : -1;
  if (pion >= 0) return pion === a ? [qPion(g, c, pion), s => qCase(g, c, s, { ...base, ou: 'Où va-t-il ?' })] : [qPion(g, c, pion), ...jouer(g, c, { ...base, t: 'Que vas-tu jouer pour l’aider ? Touche ta pièce.', ou })];
  if (ok === 'Découverte' && C.length) return [qCache(g, c, a, C), s => qCase(g, c, s, { ...base, ou: prise ? `Et que prend-${il(p)} ?` : ou, ind: `Choisis celle où ${il(p)} fait le plus mal.` })];
  if (ok === 'Fourchette' && C.length > 1) return [qDeux(g, c, C, a), ...jouer(g, c, { ...base, t: 'Quelle pièce peut les attaquer d’un seul coup ?', cib: C[0], cibs: C.slice(0, 3), ou: `De quelle case touche-t-${il(p)} les deux ?`, ind: 'De laquelle en attaque-t-on deux ?' })];
  if ((ok === 'Clouage' || ok === 'Enfilade') && C.length > 1) return [qLigne(g, c, C[0], C[1], ok === 'Clouage'), ...jouer(g, c, { ...base, t: `Quelle pièce peut attaquer ${son(g, C[0])} sur cette ligne ?`, cib: C[0], ou })];
  const don = p > 1 && (() => { g.make(m); const r = EIN.echange(g, z); g.undo(); return r > (prise ? PTS[P(g, w)] : 0); })(), h = new Game(g.fen()); h.make(h.find(l[0])); const y = l[1] ? h.find(l[1]) : 0, rep = don && y && to(y) === z ? from(y) : -1; // rep : sa pièce qui prend celle que je donne
  if (rep >= 0 && l[2]) { h.make(y); const m2 = h.find(l[2]), T2 = m2 ? Themes.motif(h.fen(), l[2]) : null, C2 = T2 ? [...new Set(T2.cib)] : []; if (C2.includes(z) && P(g, rep) > 1) return [qAttire(g, c, rep, z, h, m2, C2), ...jouer(g, c, { ...base, t: 'Que donnes-tu pour l’attirer ? Touche ta pièce.', ou: prise ? `Et que prend-${il(p)} ?` : 'Où l’envoies-tu ?' })]; }
  if (X && X.i && !X.pion) {
    const D = garde(g, X.s, -c), k = prise && D.includes(w) && (D.length < 2 || don) ? w : D.includes(rep) ? rep : -1, B2 = [...new Set(G.filter(x => !x.pion && PTS[x.p] >= PTS[X.p]).map(x => x.s))]; if (k >= 0) return [qProie(g, c, X.s, D.length < 2 ? 'Une de ses pièces ne tient qu’à un seul défenseur. Laquelle ?' : 'Une de ses pièces va perdre son défenseur. Laquelle vises-tu ?', B2), ...(B2.length > 1 ? [] : [qGardien(g, c, X.s, k)]), ...jouer(g, c, { ...base, t: k === w ? `Comment faire disparaître ${son(g, w)} ? Touche ta pièce.` : `Comment obliger ${son(g, k)} à partir ? Tu peux donner une pièce.`, cib: k, ou: k === w ? `Prends-${le(P(g, w))}.` : prise ? `Et que prend-${il(p)} ?` : 'Où l’envoies-tu ?' })];
    if (don && X.i > 1) return [qProie(g, c, X.s, 'Tu vas donner une pièce pour en gagner une plus grosse. Laquelle vises-tu ?', B2), ...jouer(g, c, { ...base, t: 'Et que donnes-tu pour l’avoir ? Touche ta pièce.', ou: prise ? `Et que prend-${il(p)} ?` : 'Où l’envoies-tu ?' })];
  }
  if (don) return jouer(g, c, { ...base, t: 'Tu vas donner une pièce, et recevoir plus ensuite. Laquelle vas-tu donner ?', ou: prise ? `Et que prend-${il(p)} ?` : 'Où l’envoies-tu ?' });
  if (X && X.i === 0) { const Z = [...new Set(g.moves().map(y => pris(g, y)).filter(s => g.b[s]))], A = g.moves().filter(y => pris(g, y) === w), o = { ...base, t: Z.length > 1 ? `Avec quelle pièce ${le(P(g, w))} prends-tu ?` : 'Tu peux prendre une de ses pièces. Avec laquelle des tiennes ?', cib: w, indice: { t: A.length > 1 ? `Tu as ${nb(A.length)} façons de prendre. Que reprend-il après chacune ?` : `Une seule de tes pièces peut ${le(P(g, w))} prendre.`, m: dessin(rond(w, -1)) }, ou: Z.length > 1 ? `Prends-${le(P(g, w))}.` : `Et que prend-${il(p)} ?` }; return [...(Z.length > 1 ? [qPrendre(g, c, w, Z)] : []), ...jouer(g, c, o)]; }
  if (X && X.i) {
    if (th === 'Pièce enfermée' && P(g, X.s) < 6) Q.push(qEnfermee(g, c, X.s)); else Q.push(qProie(g, c, X.s, '', [...new Set(G.filter(x => !x.pion && PTS[x.p] >= PTS[X.p]).map(x => x.s))]));
    return [...Q, ...jouer(g, c, { ...base, t: `Quelle pièce vas-tu jouer pour ${le(P(g, X.s))} gagner ?`, cib: X.s, ou: prise ? `Et que prend-${il(p)} ?` : ou })];
  }
  const ech = (() => { g.make(m); const r = g.check(); g.undo(); return r; })(); if (ech && !LAQ[th]) return [qEchecs(g, c, a, E, 't'), s => qCase(g, c, s, { ...base, ou: prise ? `Et que prend-${il(P(g, s))} ?` : `D’où fait-${il(P(g, s))} échec ?` })]; // rien de plus précis à montrer : les échecs d'abord
  return jouer(g, c, { ...base, t: `${LAQ[th] ? LAQ[th] + ' ' : ''}Quelle pièce vas-tu jouer ?`, ou: prise ? `Et que prend-${il(p)} ?` : ou });
}
function mat(g, l, E) { // d'abord les sorties de son roi, puis l'échec
  const c = g.t, m = g.find(l[0]), a = from(m), N = fuites(g, -c).libre.length, Q = N < 5 ? [qFuites(g, c)] : [], p = P(g, a); g.make(m); const ech = g.check(); g.undo(); const o = { E, a, sol: l[0], but: 'm', ind: 'De laquelle son roi ne peut-il plus s’échapper ?' };
  return [...Q, ...(ech ? [qEchecs(g, c, a, E), s => qCase(g, c, s, { ...o, ou: g.b[to(m)] ? `Et que prend-${il(P(g, s))} ?` : `D’où fait-${il(P(g, s))} échec ?` })] : jouer(g, c, { ...o, t: 'Le bon coup n’est pas encore un échec : il prépare le filet. Quelle pièce joues-tu ?', ou: `Où va-t-${il(p)} ?`, indice: { t: sorte(g, m), m: dessin() } }))];
}
function parer(g, c, l, E, t, v) { // répondre à une menace
  const m = l && g.find(l[0]); return jouer(g, c, { E, ...(m && v === undefined ? { a: from(m), sol: l[0] } : { tol: .06, vrai: l && l[0] }), but: 'd', t, ou: 'Et où ?', indice: { t: g.check() ? sorte(g, m) : 'Trois idées : déplacer la pièce visée, la protéger, ou prendre l’attaquant.', m: dessin() } });
}
const direct = R => !!R.reel && !R.mat && R.pion === undefined && bilanMenace(R).size === 1 && R.M.some(x => x.a === R.a); // une seule pièce menace, et elle prend tout de suite
const danger = (g, c, R) => { const d = direct(R); return [qMenace(g, c, R, d), ...(d ? [qVise(g, c, R.a, R)] : [])]; }, enEchec = (g, c, l, E, k, v) => { const { R } = echec(g), F = [R[0] && 't’écarter', R[1] && 'prendre l’attaquant', R[2] && 'te mettre entre les deux'].filter(Boolean), q = parer(g, c, l, E, `${F.length > 1 ? `Tu peux ${F.length > 2 ? F[0] + ', ' + F[1] + ' ou ' + F[2] : F.join(' ou ')}. ` : F[0] ? `Tu peux seulement ${F[0]}. ` : ''}Quelle pièce joues-tu ?`, v); return [qEchec(g, c), ...q]; };
/* Un problème : g, la position ; l, la solution qui reste ; k : m… (mat), d (défense), t (gain) ; th : le thème */
async function probleme(g, l, k, th) {
  const c = g.t; if (g.check()) return enEchec(g, c, l, tousMesCoups(g), k); if (k[0] === 'm') return mat(g, l, tousMesCoups(g));
  if (k === 'd' || th === 'Défense') { const R = await lireMenace(g); if (R.reel) return [...danger(g, c, R), ...parer(g, c, l, tousMesCoups(g), 'Comment réponds-tu ? Touche la pièce que tu vas jouer.')]; }
  const E = tousMesCoups(g); if (l.length < 3) { const x = (await E).find(y => y.uci === l[0]); if (x && x.pv && x.pv.length > l.length) l = x.pv; } return gain(g, l, th, E); // un seul coup est donné : la suite probable dit à quoi il sert
}
/* Dans une partie : L, les meilleurs coups connus. Ici, plusieurs réponses peuvent être bonnes */
async function partie(g, L) {
  const c = g.t, v = L[0].v, l = L[0].pv && L[0].pv.length ? L[0].pv : [L[0].uci]; if (g.check()) return enEchec(g, c, l, tousMesCoups(g), '', v); if (v > 29000) return mat(g, l, tousMesCoups(g));
  const R = await lireMenace(g, v), E = tousMesCoups(g), Q = danger(g, c, R); if (R.reel && !(bilanMat(g, l) > 2 && !R.mat)) return [...Q, ...parer(g, c, l, E, 'Comment réponds-tu ? Touche la pièce que tu vas jouer.', v)];
  if (bilanMat(g, l) > 1) return [...Q, ...gain(g, l, '', E)]; const dort = SEANCE.aides.maison(g, c), prend = !!g.b[pris(g, g.find(l[0]))], neuf = !prend && g.full < 13 && dort.length, fin = cases(s => P(g, s) > 1 && P(g, s) < 6).length < 5, petit = R.M.some(x => x.n > 0);
  const o = { E, tol: .045, vrai: l[0], but: 'p', t: petit ? 'Tu peux y répondre, ou faire mieux ailleurs. Quelle pièce joues-tu ?' : `${prend ? 'Rien ne se gagne tout seul ici, mais une prise t’arrange. Avec quelle pièce ?' : 'Rien à gagner tout de suite.'} ${prend ? '' : neuf ? 'Sortir une pièce, prendre le centre ou roquer : que choisis-tu ? Touche ta pièce.' : fin ? 'Il reste peu de pièces : ton roi peut sortir et aider. Que joues-tu ?' : 'Laquelle de tes pièces peut trouver une meilleure place ?'}`.trim(), ou: 'Où l’envoies-tu ?', indice: { t: petit ? 'Protéger, écarter, prendre… ou créer une menace plus grosse que la sienne.' : prend ? 'Regarde tes prises une par une : que reprend-il, et qui est le mieux placé après ?' : neuf ? 'Voilà tes pièces encore à la maison. Laquelle a une bonne case où aller ? Et ton roi, est-il à l’abri ?' : fin ? 'Pense à ton roi, à tes pions qui peuvent avancer, et à tes tours.' : 'Cherche celle qui a le moins de cases, ou qui ne sert à rien là où elle est.', m: neuf && !petit ? dessin(tous(dort.map(s => rond(s, 1)))) : dessin() } }, [q, q2] = jouer(g, c, o), j0 = q.juge;
  q.juge = async s => { const r = await j0(s); if (r.ok || s < 0 || !neuf || petit || g.b[s] * c <= 0) return r; const p = P(g, s), T = cap0(ton(g, s)); if (p === 5) return { t: `${T} ? Trop tôt : il la chasserait en sortant ses pièces, et tu perdrais du temps.`, m: dessin(rond(s, 1)) }; if ((p === 2 || p === 3) && !dort.includes(s) && !/prendrait|prendre/.test(r.t)) return { t: `${T} est déjà en jeu. Au début, une pièce, un coup : fais-en sortir une autre.`, m: dessin(rond(s, 1), tous(dort.map(x => rond(x, 1)))) }; return r; }; return [...Q, q, q2];
}
/* Avec le coach : la menace seule, ou la pièce à gagner seule. Il s'arrête là, et tu joues */
const menace = async (g, v) => { const R = await lireMenace(g, v); return R.reel ? danger(g, g.t, R) : null; };
function cible(g, l, s) { const Q = gain(g, l, '', Promise.resolve([])).filter(q => typeof q !== 'function' && !q.piece); return Q.length ? Q : [qProie(g, g.t, s, 'Laquelle de ses pièces peux-tu gagner, tout de suite ou bientôt ?')]; }
/* Après une erreur : ce qu'il peut faire maintenant, ou ce que tu as laissé passer. e : le coup jugé. Rend { h : la position à montrer, m : le coup joué, q } ou rien */
function faute(g0, u, e) {
  const c = g0.t, h = new Game(g0.fen()), m = h.find(u); if (!m) return null; h.make(m); if (h.over() || !e.rl || !e.rl.length) return null; const x = h.find(e.rl[0]); if (!x) return null; const g = new Game(retourne(h)), M = prises(h).filter(y => y.n > 0), r = SUITE.solde(g0, [u, ...e.rl], c, { faute: 1 });
  if (e.rv > 29000) { const a = from(x), k = h.k[c > 0 ? 0 : 1], n = Math.max(1, Math.ceil((MATE - e.rv) / 2)), R = { h, x: { uci: e.rl[0], v: e.rv, pv: e.rl }, M, a, k: to(x), z: k, n: 0, mat: n, reel: 1, vite: 1 }, q = qMenace(g, c, R); return { h, m, q: { ...q, rien: 0, t: n > 1 ? 'Après ton coup, il peut te mater. Quelle pièce va mener l’attaque ?' : 'Après ton coup, il peut te mater tout de suite. Avec quelle pièce ?' } }; }
  const y0 = premiere(butin(h, e.rl.slice(0, 7))), y = y0 && !y0.pion && y0.i < 3 && g.b[y0.s] * c > 0 ? y0 : M.length && M[0].n > 1 ? { s: M[0].z, i: 0 } : null; if (y && (r < 0 || e.rv + e.bv > 150)) {
    const Z = new Set([y.s, ...M.filter(w => w.n > 1).map(w => w.z)]), oui = s => { const w = M.find(q => q.z === s), a = w ? w.a : from(x); return { t: `${cap0(ton(h, s))}. ${w ? `${cap0(son(h, a))} peut ${le(P(h, s))} prendre : ${raison(h, a, s, c)}` : `Il ${le(P(h, s))} gagne en ${nb(Math.floor(y.i / 2) + 1)} coup${y.i > 1 ? 's' : ''}`}.`, m: dessin(rond(s, 1), w ? fl(a, s, -1, 'att') : fl(from(x), to(x), -1, 'coup')) }; };
    const juge = s => { const v = s < 0 ? 0 : g.b[s]; if (!v) return { t: 'Cette case est vide. Touche une de tes pièces.' }; if (v * c < 0) return { t: `Ça, c’est ${son(h, s)}. Je cherche une pièce à toi, celle qui est en danger.` }; if (Z.has(s)) return { ok: 1, ...oui(s) }; const A = attq(h, s, -c), D = garde(g, s, c), p = P(h, s), w = M.find(q => q.z === s); return { t: w ? `Oui, ${ton(h, s)} peut être pris${F(p) ? 'e' : ''}. Mais il y a plus cher.` : !A.length ? `${cap0(ton(h, s))} ? Rien ne l’attaque.` : p === 6 ? 'Ton roi est attaqué, mais ce n’est pas lui qu’il va prendre.' : D.length ? `${cap0(ton(h, s))} est attaqué${F(p) ? 'e' : ''} par ${noms(h, A, son)}, mais ${noms(h, D, ton)} ${le(p)} protège${D.length > 1 ? 'nt' : ''}.` : `${cap0(ton(h, s))} est attaqué${F(p) ? 'e' : ''}, mais il y a plus grave.`, m: dessin(rond(s, 1), tous(A.slice(0, 2).map(q => fl(q, s, -1, 'att'))), tous(D.slice(0, 2).map(q => fl(q, s, 1, 'def')))) }; };
    return { h, m, q: { id: 'danger', t: 'Regarde la position après ton coup. Laquelle de tes pièces est en danger ?', juge, indice: { t: 'Regarde chacune de ses pièces : sur quoi arrive-t-elle ?' }, voir: () => oui(y.s) } };
  }
  const B = butin(g0, e.bl || []).filter(w => w.moi && !w.pion), X = bilanMat(g0, e.bl || []) > 1 && B.length ? gros(B) : null; if (r >= 0 && X && !X.pion && g0.b[X.s] * c < 0) return { h: g0, m: 0, avant: 1, q: { ...qProie(g0, c, X.s, 'Voilà la position avant ton coup. Tu pouvais gagner une de ses pièces. Laquelle ?', [...new Set(B.filter(w => PTS[w.p] >= PTS[X.p]).map(w => w.s))]) } }; return null;
}

/* ---------- La conversation ---------- */
let en = null;
/* Q : les questions, ou une fonction qui reçoit la dernière case trouvée et donne la question. o : { c : mon camp, k : les médailles à garder, debut : ce qu'il dit d'abord, humeur, passe : le mot du bouton qui arrête,
   explique() : « Explique-moi », quand tu préfères l'explication ; jouer(m) : tu as fait glisser une pièce, donc tu joues ; fin({ t, m, coup, donne, net }) : c'est fini, net : 1 si tu as tout trouvé seul ; quitte() : tu arrêtes ; donne(q) : il a donné cette réponse } */
function ouvrir(B, Q, o = {}) {
  if (en) en.fermer(); if (SUITE.en) SUITE.en.fermer(); if (window.IDEE && IDEE.en) IDEE.en.fermer(); if (CRAY.on) crayon(0); const z = $('.cote>.outils'), Z = $('.prof'), V = EIN.vue; if (!z || !Z || !Q || !Q.length) return null;
  const av = { can: B.o.can, tap: B.o.tap, trace: B.o.trace, efface: B.o.efface }, barre = document.createElement('div'), pts = document.createElement('div'); let i = -1, q = null, faux = 0, aide = 0, vus = [], occ = 0, s0 = -1, der = -1, net = 1;
  const csg = REPETE.la; barre.className = 'questb'; pts.className = 'questr'; pts.setAttribute('aria-hidden', 'true'); z.style.minHeight = z.offsetHeight + 'px'; z.append(barre); Z.after(pts); document.body.classList.add('questm'); const moi = { fermer, quitter: () => { fermer(); if (o.quitte) o.quitte(); } }, vif = () => en === moi && V === EIN.vue; en = moi;
  function fermer() { if (en !== moi) return; en = null; document.body.classList.remove('questm'); REPETE.consigne(csg); barre.remove(); pts.remove(); z.style.minHeight = ''; delete B.down; delete B.up; Object.assign(B.o, av); if (V === EIN.vue) { B.marks = o.k ? { k: o.k } : {}; B.draw(); } }
  const montrer = m => { B.marks = { ...(m ? { s: m } : {}), ...(o.k ? { k: o.k } : {}) }; B.draw(); };
  function boutons() {
    barre.innerHTML = `${EIN.boutonCrayon('qcr')}<button class="btn alt" id="qns">${aide ? 'Dis-le-moi' : 'Un indice'}</button>${o.explique ? '<button class="btn alt" id="qex">Explique-moi</button>' : ''}<button class="btn" id="qtr">${o.passe || 'J’ai trouvé'}</button>`; if ($('#qcr')) $('#qcr').onclick = () => EIN.outils.crayon(1); $('#qns').onclick = sais; $('#qtr').onclick = moi.quitter; if (o.explique) $('#qex').onclick = () => { fermer(); o.explique(); };
    pts.innerHTML = Q.length > 1 ? Q.map((_, j) => `<i class="${j < i ? 'ok' : j === i ? 'ici' : ''}"></i>`).join('') : '';
  }
  const parler = (t, m, nouvelle, h) => { montrer(m); const A = q.rien ? '<button class="auc" id="qau" type="button">Aucune</button>' : ''; prof(nouvelle ? `${t ? t + '<br>' : ''}<b>${q.t}</b>${A && '<br>' + A}` : `${t}<div class="dj"><small>${q.t}</small></div>${A}`, h || 'pense'); if (nouvelle) REPETE.consigne(`<b>${q.t}</b>`); if (A) $('#qau').onclick = () => repondre(-1); };
  function suivante(t, m) { i++; if (i >= Q.length) return bout({ t, m }); q = typeof Q[i] === 'function' ? Q[i](der) : Q[i]; faux = aide = 0; vus = []; boutons(); parler(t, m, 1, i ? 'joie' : o.humeur || 'pense'); if (q.prep) q.prep(); }
  function bout(r) { fermer(); if (o.fin) o.fin({ ...r, s: der, net }); }
  async function repondre(s) {
    if (occ || !q) return; occ = 1; const q0 = q; let r = null; const att = setTimeout(() => { if (vif() && occ && s >= 0) montrer(dessin(rond(s, B.g.b[s] * o.c < 0 ? -1 : 1))); }, 60); try { r = await q.juge(s, vus); } catch (x) { r = null; } clearTimeout(att); occ = 0; if (!vif() || q !== q0) return; if (!r) return suivante('', null);
    if (r.ok) { if (s >= 0) der = s; vus.push(s); const t = `<b>${pick(OUI)}</b> ${r.t}`; if (r.coup) return bout({ t, m: r.m, coup: r.coup }); if (q.n > 1 && s >= 0 && vus.length < q.n) return parler(t, r.m, 0, 'joie'); return suivante(t, r.m); }
    faux++; net = 0; if (faux > 2 && !aide && q.indice) { aide = 1; boutons(); return parler(`${r.t}<br><b>Un indice :</b> ${q.indice.t}`, r.m, 0, 'pense'); } parler(r.t, r.m, 0, 'pense');
  }
  async function sais() { // un indice d'abord, la réponse ensuite
    if (occ || !q) return; net = 0; if (!aide && q.indice) { aide = 1; boutons(); return parler(`<b>Un indice.</b> ${q.indice.t}`, q.indice.m || null, 0, 'pense'); } occ = 1; const q0 = q; let r = null; try { r = await q.voir(); } catch (x) {} occ = 0; if (!vif() || q !== q0) return; if (!r) return suivante('', null); if (o.donne) o.donne(q); if (r.a !== undefined) der = r.a; else if (q.a !== undefined) der = q.a; if (r.coup) return bout({ t: r.t, m: r.m, coup: r.coup, donne: 1 }); suivante(r.t, r.m);
  }
  B.sel = -1; Object.assign(B.o, { can: () => false, tap: null, trace: null, efface: null }); B.down = ev => { s0 = B.at(ev); }; B.up = ev => { // un toucher : c'est ta réponse ; une de tes pièces que tu fais glisser : tu as trouvé, on joue
    const s = B.at(ev), a = s0; s0 = -1; if (a < 0 || occ) return; if (s >= 0 && s !== a && o.jouer) { const m = B.g.moves().find(x => from(x) === a && to(x) === s && (!promo(x) || promo(x) === 5)); if (m) { fermer(); return o.jouer(m); } } repondre(s >= 0 ? s : a); };
  suivante(o.debut || '', null); return moi;
}
return { ouvrir, probleme, partie, menace, cible, faute, lireMenace, prises, outils: { sansDanger, fragile, obstacle, mais, raison, tousMesCoups, set ms(x) { MS = x; } }, get en() { return en; }, couper: () => { if (en) { en = null; document.body.classList.remove('questm'); } } };
})();
