/* Dans les problèmes : une aide précise dès le premier toucher, tirée de la position elle-même.
   Partout : « Montre-moi la suite », les coups les plus probables rejoués un par un, avec ce que chacun rapporte ou coûte. */
window.SUITE = (() => {
const { Game, from, to, promo, flag, name } = Chess, { $, ic, bi, on, nc, prof, ask, cases, PTS, NOM, bilanMat, raisons, listeR, liste, cap0, defauts, pasApas, bandeau } = EIN, { calme, enPrise, attq, fuites, cloues, retourne, mobi, vise, ACC, PRINC, inventaire, total, enPoints, crayon, CRAY, figurine, flotter } = EIN.outils;
const SON = ['', 'son pion', 'son cavalier', 'son fou', 'sa tour', 'sa dame', 'son roi'], TON = ['', 'ton pion', 'ton cavalier', 'ton fou', 'ta tour', 'ta dame', 'ton roi'];
const son = (g, s) => `${SON[Math.abs(g.b[s])]} ${name(s)}`, ton = (g, s) => `${TON[Math.abs(g.b[s])]} ${name(s)}`, plu = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;
const il = p => ACC(p) ? 'elle' : 'il', le = p => ACC(p) ? 'la' : 'le', cle = L => [...new Set(L)].map(name).join(' ');

/* ---------- Lire la position ---------- */
/* Qui prend quoi dans une suite : { p: pièce prise, s: sa case au début, i: numéro du demi-coup, moi: prise par le camp qui commence, pion: promotion } */
function butin(g0, l) {
  const g = new Game(g0.fen()), c = g.t, ou = {}, O = []; for (const s of cases(s => g.b[s])) ou[s] = s;
  for (let i = 0; i < l.length; i++) {
    const m = g.find(l[i]); if (!m) break; const a = from(m), z = to(m), v = flag(m) === 1 ? z - 16 * g.t : z;
    if (g.b[v]) O.push({ p: Math.abs(g.b[v]), s: ou[v], i, moi: g.t === c }); if (promo(m)) O.push({ p: promo(m), s: ou[a], i, moi: g.t === c, pion: 1 });
    if (flag(m) === 2) { const [t, x] = z > a ? [a + 3, a + 1] : [a - 4, a - 1]; ou[x] = ou[t]; delete ou[t]; }
    delete ou[v]; ou[z] = ou[a]; delete ou[a]; g.make(m);
  }
  return O;
}
const retard = g => total(inventaire(g, -g.t)) - total(inventaire(g, g.t)); // points que l'autre a de plus
const gros = L => L.slice().sort((a, b) => PTS[b.p] - PTS[a.p] || b.i - a.i)[0], gain = L => L.reduce((t, x) => t + (x.moi ? 1 : -1) * (PTS[x.p] - (x.pion ? 1 : 0)), 0);
function premiere(B) { // la prise qui explique l'essentiel du gain, la plus proche possible
  const G = gain(B); let t = 0; for (let j = 0; j < B.length; j++) { const x = B[j]; t += (x.moi ? 1 : -1) * (PTS[x.p] - (x.pion ? 1 : 0)); const y = B[j + 1], apres = y && !y.moi && y.i === x.i + 1 ? t - PTS[y.p] : t; if (x.moi && apres > 0 && apres >= G / 2) return { ...x, net: apres }; } return G > 0 ? { ...gros(B.filter(x => x.moi)), net: G } : null;
}
const pris = (g, m) => flag(m) === 1 ? to(m) - 16 * g.t : to(m);
const autour = k => [15, 16, 17, -1, 1, -15, -16, -17].map(d => k + d).filter(q => !(q & 136));
function proches(g, k, c) { const n = {}; for (const q of autour(k)) for (const s of attq(g, q, c)) n[s] = (n[s] || 0) + 1; return Object.keys(n).map(Number).sort((x, y) => n[y] - n[x]); } // pièces du camp c qui visent autour du roi
const entre = (a, b) => { const r = (b >> 4) - (a >> 4), f = (b & 7) - (a & 7), o = []; if (r && f && Math.abs(r) !== Math.abs(f)) return o; const d = Math.sign(r) * 16 + Math.sign(f); for (let s = a + d; s !== b; s += d) o.push(s); return o; };
/* De quelle sorte est le bon coup, et combien y en a-t-il de cette sorte ? */
function sorte(g, m) {
  const cle2 = x => from(x) * 128 + to(x), E = new Set(), P = new Set(); for (const x of g.moves()) { if (g.b[pris(g, x)]) P.add(cle2(x)); g.make(x); if (g.check()) E.add(cle2(x)); g.undo(); }
  const k = cle2(m), e = E.has(k), p = P.has(k), D = [...E].filter(x => P.has(x)).length, n = (N, un, plus) => N === 1 ? un : plus.replace('#', `<b>${N}</b>`);
  if (promo(m)) return 'Le bon coup est une promotion.'; if (flag(m) === 2) return 'Le bon coup met ton roi à l’abri.';
  if (e && p) return n(D, 'Le bon coup prend une pièce <b>avec échec</b>, et un seul coup fait les deux.', 'Le bon coup prend une pièce <b>avec échec</b>. Tu en as # comme ça.');
  if (e) return n(E.size, 'Le bon coup est <b>un échec</b>, et tu n’en as qu’un.', 'Le bon coup est <b>un échec</b>. Tu en as # : essaie-les un par un dans ta tête.');
  if (p) return n(P.size, 'Le bon coup est <b>une prise</b>, et tu n’en as qu’une.', 'Le bon coup est <b>une prise</b>. Tu en as # : regarde ce qu’il reprend après chacune.');
  return 'Le bon coup n’est <b>ni un échec ni une prise</b> : il prépare la suite tranquillement.';
}

/* ---------- Le danger ---------- */
const MEM = {}; async function menace(g) { // ce qu'il jouerait si c'était à lui
  const f = g.fen(); if (MEM.f !== f) { const nf = retourne(g), r = await ask({ start: nf, u: [] }, { ms: 600, pv: 1 }); if (r.vieux) return [new Game(nf), r.list[0]]; MEM.f = f; MEM.x = r.list[0]; MEM.g = nf; } return [new Game(MEM.g), MEM.x];
}
function echec(g) { // qui attaque le roi, et les trois façons d'y répondre
  const c = g.t, k = g.k[c > 0 ? 0 : 1], h = new Game(g.fen()), R = [0, 0, 0]; h.t = -c; h.e = -1; const A = [...new Set(h.gen().filter(x => to(x) === k).map(from))];
  for (const x of g.moves()) R[A.includes(pris(g, x)) ? 1 : from(x) === k ? 0 : 2]++; return { A, R, k };
}
function danger(g, h, x, m) { // aide 1 : ce qui est menacé, sans dire comment
  const c = g.t, pv = x.pv || [x.uci], k = g.k[c > 0 ? 0 : 1], reste = retard(g);
  if (x.v > 29000) { const n = Math.ceil((Chess.MATE - x.v) / 2), f = fuites(g, c).libre; return [`il menace de <b>te mater${n > 1 ? ` en ${n} coups` : ' tout de suite'}</b>. Ton roi est en ${name(k)}, ${f.length ? `et il ne peut fuir qu’en ${liste(f)}` : 'et il n’a aucune case pour fuir'}. Que vas-tu faire pour lui ?`, { h: [name(k), ...f].join(' ') }]; }
  if (m && g.b[pris(g, m)] && reste > 0 && Math.abs(reste - PTS[Math.abs(g.b[pris(g, m)])]) < 2) { const Z = [...new Set(g.moves().map(y => pris(g, y)).filter(s => g.b[s]))]; return [`compte les pièces : il a <b>${plu(reste, 'point')} de plus</b> que toi. Il faut te rattraper tout de suite. Tu peux prendre ${liste(Z.map(s => son(g, s)))}.`, { h: cle(Z) }]; }
  const y = premiere(butin(h, pv.slice(0, 6)));
  if (y && y.pion) return [`${son(g, y.s)} veut <b>devenir une dame</b>. Il est à ${plu(c > 0 ? y.s >> 4 : 7 - (y.s >> 4), 'case')} du bout.`, { h: name(y.s) }];
  if (y && y.i < 2) {
    const s = y.s, p = Math.abs(g.b[s]), A = attq(g, s, -c), D = attq(g, s, c), moins = A.some(q => PTS[Math.abs(g.b[q])] < PTS[p]);
    return [`il menace de prendre <b>${ton(g, s)}</b>. ${cap0(il(p))} est attaqué${ACC(p)} par ${liste(A.slice(0, 3).map(q => son(g, q)))}${D.length ? `, et protégé${ACC(p)} par ${liste(D.slice(0, 3).map(q => ton(g, q)))}${moins ? ', mais ce qui l’attaque vaut moins cher' : A.length > D.length ? ', mais cela ne suffit pas' : ''}` : `, et rien ne ${le(p)} protège`}.`, { h: name(s) }];
  }
  const t = Themes.confirme(h.fen(), pv), T = Themes.motif(h.fen(), x.uci), CB = T ? [...new Set(T.cib)].filter(s => g.b[s] * c > 0) : [], mot = { Fourchette: 'une fourchette', Clouage: 'un clouage', Enfilade: 'une enfilade', Découverte: 'une attaque à la découverte' }[t];
  if (mot && CB.length) return [`il prépare <b>${mot}</b> contre ${liste(CB.slice(0, 3).map(s => ton(g, s)))}. Rien n’est encore pris : c’est maintenant qu’il faut l’empêcher.`, { h: cle(CB.slice(0, 3)) }];
  if (y) return [`rien n’est pris tout de suite, mais en ${Math.floor(y.i / 2) + 1} coups il peut gagner <b>${ton(g, y.s)}</b>.`, { h: name(y.s) }];
  const D = cases(s => g.b[s] * c > 1 && enPrise(g, s)); if (D.length) return [`${liste(D.slice(0, 2).map(s => ton(g, s)))} ${D.length > 1 ? 'sont attaqués' : `est attaqué${ACC(Math.abs(g.b[D[0]]))}`} par ${liste(attq(g, D[0], -c).slice(0, 2).map(s => son(g, s)))}.`, { h: cle(D.slice(0, 2)) }];
  const w = pris(h, h.find(x.uci)); if (g.b[w]) return [`il vise <b>${ton(g, w)}</b>. S’il ${le(Math.abs(g.b[w]))} prend, la suite l’arrange, même si tu reprends.`, { h: name(w) }];
  const R = raisons(h, x.uci, pv, x.v, -1); return [R.length ? `rien n’est attaqué de front, mais s’il pouvait rejouer, son coup serait fort : ${listeR(R.slice(0, 2))}.` : 'rien n’est attaqué de front : c’est ta position qui peut s’abîmer d’un coup. Cherche le coup le plus solide.', { h: '' }];
}
function parade(g, m, x) { // de quelle façon le bon coup répond à la menace x
  const c = g.t, a = from(m), z = to(m), h = new Game(g.fen()), A = from(x), C = to(x), p = Math.abs(g.b[a]), k0 = fuites(g, c).libre.length; h.make(h.find(g.uci(m)));
  if (pris(g, m) === A && g.b[A]) return 'prends la pièce qui menace.'; if (h.check()) return 'réponds par un échec. Il devra s’en occuper avant d’attaquer.';
  if (a === C) return p === 1 ? 'avance le pion qu’il vise.' : 'mets la pièce visée à l’abri.'; if (entre(A, C).includes(z)) return 'coupe-lui la route : mets une pièce entre les deux.';
  if (g.b[pris(g, m)]) return 'contre-attaque : prends quelque chose, toi aussi.'; if (p === 6) return 'écarte ton roi avant qu’il ne frappe.'; if (attq(h, C, c).length > attq(g, C, c).length) return 'protège la case qu’il vise.';
  if (fuites(h, c).libre.length > k0) return 'donne une case de fuite à ton roi.'; const v = vise(h, z); if (v.length && !enPrise(h, z)) return `contre-attaque : vise ${son(g, v[0])}, qui vaut au moins autant.`; return 'change la position pour que son coup ne marche plus.';
}

/* ---------- L'aide en quatre étapes : où regarder, l'idée, la pièce, le coup ---------- */
const LAQ = { Déviation: 'Une de ses pièces garde quelque chose de vital. Oblige-la à partir.', Attraction: 'Attire son roi ou sa dame sur une mauvaise case, même en donnant une pièce.', 'Défenseur éliminé': 'Supprime la pièce qui protège ta cible.', Interception: 'Mets-toi entre la pièce qui protège et ce qu’elle protège.', 'Coup intermédiaire': 'Ne reprends pas par réflexe : un coup plus urgent passe avant.', Dégagement: 'Une de tes propres pièces gêne. Fais-la partir en créant une menace.', 'Rayons X': 'Regarde ce que voient ta tour, ton fou ou ta dame derrière la première pièce rencontrée.', 'Pièce enfermée': 'Cette pièce n’a presque plus de cases : enlève-lui les dernières.', 'Échec double': 'Écarte une pièce en donnant échec, pendant que celle de derrière donne échec aussi.', Sacrifice: 'Tu vas donner une pièce, et recevoir plus ensuite.', 'Coup tranquille': 'Ni échec ni prise : un coup calme qu’il ne pourra pas parer.', Zugzwang: 'S’il pouvait passer son tour, tout irait bien pour lui. Oblige-le à jouer.', 'Roi exposé': 'Son roi est à découvert. Choisis l’échec qui lui laisse le moins de cases.', 'Pièce en prise': 'Son dernier coup vient de laisser une pièce mal protégée.', Pions: 'Compte les coups jusqu’à la dernière rangée, pour toi puis pour lui.', Tours: 'Ta tour peut passer derrière un pion, couper le roi, ou donner échec par le côté.', Fous: 'Regarde la couleur des cases importantes.', Cavaliers: 'Cherche l’échec de cavalier qui te fait gagner un temps.', Dames: 'Cherche l’échec qui rapproche ta dame, ou qui force l’échange des dames.' };
const PISTE = [[/sort une nouvelle pièce/, 'une de tes pièces n’a pas encore joué. C’est elle qui t’aidera.'], [/met le roi à l’abri/, 'ton roi est encore au milieu. Est-il en sécurité ?'], [/colonne ouverte/, 'regarde les colonnes sans aucun pion : une tour y serait bien.'], [/7e rangée/, 'regarde l’avant-dernière rangée, là où sont ses pions.'], [/pion passé/, 'un de tes pions n’a plus aucun pion adverse devant lui.'], [/active le roi/, 'il reste peu de pièces : ton roi peut venir aider.'], [/centre|contrôle/, 'regarde les quatre cases du milieu : qui les tient ?'], [/libère le petit roque/, 'qu’est-ce qui empêche encore ton roi de roquer ?']];
function regarder(g, l, v, seuil = 1) { // aide 1 d'un gain : la cible, et qui la protège
  const c = g.t, B = butin(g, l), M = B.filter(x => x.moi), x = bilanMat(g, l) >= seuil ? gros(M) : null, u = l[0];
  if (x && x.pion) { const n = c > 0 ? 7 - (x.s >> 4) : x.s >> 4; return [`${ton(g, x.s)}. Il est à <b>${plu(n, 'case')}</b> du bout, où il devient une dame. Comment lui ouvrir la route ?`, { h: name(x.s) }]; }
  { const a = from(g.find(u)), n = c > 0 ? 7 - (a >> 4) : a >> 4; if (g.b[a] === c && n < 4 && /pion passé/.test(raisons(g, u, l, v).join(' '))) return [`${ton(g, a)}. Plus aucun pion ne lui barre la route, et il n’est qu’à <b>${plu(n, 'case')}</b> du bout, où il devient une dame.`, { h: name(a) }]; }
  if (x && x.i) {
    const p = Math.abs(g.b[x.s]), D = attq(g, x.s, -c), K = cloues(g, -c), libres = D.filter(s => !K.includes(s)), A = attq(g, x.s, c);
    return [`ta cible est <b>${son(g, x.s)}</b>. ${!D.length ? `Personne ne ${le(p)} protège.` : libres.length ? `${cap0(il(p))} est protégé${ACC(p)} par ${liste(D.slice(0, 3).map(s => son(g, s)))}.` : `${cap0(son(g, D[0]))} a l’air de ${le(p)} protéger, mais il est cloué devant son roi.`} ${A.length ? `Tu l’attaques déjà avec ${liste(A.slice(0, 2).map(s => ton(g, s)))}.` : 'Aucune de tes pièces ne l’attaque encore.'} Comment ${le(p)} gagner ?`, { h: name(x.s) }];
  }
  if (x) { const Z = [...new Set(g.moves().map(y => pris(g, y)).filter(s => g.b[s]))]; return [Z.length > 1 ? `tu peux prendre <b>${plu(Z.length, 'pièce')}</b> : ${liste(Z.map(s => son(g, s)))}. Pour chacune, compte ce que tu prends, puis ce qu’il reprend.` : `tu ne peux prendre qu’une seule pièce : ${son(g, Z[0])}. Regarde bien ce qui se passe juste après.`, { h: cle(Z) }]; }
  const D = cases(s => g.b[s] * c > 1 && enPrise(g, s)); if (D.length) return [`${ton(g, D[0])}. ${cap0(il(Math.abs(g.b[D[0]])))} est en danger, attaqué${ACC(Math.abs(g.b[D[0]]))} par ${liste(attq(g, D[0], -c).slice(0, 2).map(s => son(g, s)))}.`, { h: name(D[0]) }];
  const R = raisons(g, u, l, v).join(' '), q = PISTE.find(y => y[0].test(R)); if (q) return [q[1], {}]; const pl = EIN.plan(g, c); if (pl.length) return [`rien à gagner tout de suite, il te faut un plan. Par exemple, ${pl[0]}.`, {}];
  const F = cases(s => g.b[s] * c < -1 && Math.abs(g.b[s]) < 6 && !g.att(s, -c)); if (F.length) return [`${liste(F.slice(0, 3).map(s => son(g, s)))} ${F.length > 1 ? 'ne sont protégés par personne' : 'n’est protégé' + ACC(Math.abs(g.b[F[0]])) + ' par personne'}.`, { h: cle(F.slice(0, 3)) }];
  return ['rien n’est à prendre pour l’instant. Cherche ta pièce la moins utile, et une meilleure case pour elle.', {}];
}
function idee(g, l, th, seul) { // seul : l'aide 1 parlait d'autre chose, on peut dire ici où regarder
  // aide 2 : le mécanisme, avec les pièces concernées
  const m = g.find(l[0]), c = g.t, T = Themes.motif(g.fen(), l[0]), ok = T && Themes.confirme(g.fen(), l), h = new Game(g.fen()), z = to(m), C = T ? [...new Set(T.cib)].filter(s => g.b[s] * c < 0) : []; h.make(h.find(l[0])); let t = '', k = [];
  if (ok === 'Fourchette' && C.length > 1) { k = C.slice(0, 3); t = `d’un seul coup, une de tes pièces peut attaquer <b>${liste(k.map(s => son(g, s)))}</b>.`; }
  else if (ok === 'Clouage' && C.length > 1) { k = C.slice(0, 2); const p = Math.abs(g.b[k[0]]); t = `${son(g, k[0])} est juste devant ${son(g, k[1])}, sur la même ligne. Attaque-${le(p)} : ${il(p)} ne pourra plus bouger.`; }
  else if (ok === 'Enfilade' && C.length > 1) { k = C.slice(0, 2); t = `${son(g, k[0])} est devant ${son(g, k[1])}, sur la même ligne. Attaque la pièce de devant : elle s’écarte, et tu prends l’autre.`; }
  else if (ok === 'Découverte' && C.length) { k = C.slice(0, 1); t = `une de tes pièces bouche la vue d’une autre, qui vise ${son(g, k[0])}. Écarte-la en créant une deuxième menace.`; }
  else if (LAQ[th]) t = LAQ[th];
  if (!t && seul && !g.b[pris(g, m)] && !h.check()) { const R = raisons(g, l[0], l, 0).join(' '), q = PISTE.find(y => y[0].test(R)); if (q) t = q[1]; }
  if (!t && !g.b[pris(g, m)] && !h.check() && !promo(m) && flag(m) !== 2) { const R = raisons(g, l[0], l, 0, 1).filter(x => /^il /.test(x)); if (R.length) return [`Le bon coup ${R[0].slice(3)}. Ce n’est ni un échec ni une prise.`, { h: '' }]; }
  const p = Math.abs(g.b[from(m)]), pr = g.b[pris(g, m)] ? PTS[Math.abs(g.b[pris(g, m)])] : 0, don = h.over() !== 'mat' && p > 1 && p < 6 && enPrise(h, z) && PTS[p] > pr;
  return [`${t ? cap0(t) + ' ' : ''}${sorte(g, m)}${don && th !== 'Sacrifice' ? ' Ta pièce pourra être prise : c’est voulu.' : ''}`, { h: cle(k) }];
}
/* g : la position ; l : le bon coup et sa suite ; n : l'étape ; k : m1…m5 (mat), d (défense) ou t (gain) ; faute : le coup raté dans une de ses parties */
async function aider(g, l, n, k, th, faute, val = 0, seuil = 1) { // val : l'évaluation en ce moment ; seuil : à partir de combien de points une prise est une cible
  const u = l[0], m = g.find(u), a = from(m), c = g.t, p = Math.abs(g.b[a]), v = k[0] === 'm' ? Chess.MATE - l.length : k === 'd' ? 0 : 200;
  if (n === 3) { const N = g.moves().filter(x => from(x) === a).length; return [`<b>La pièce à jouer :</b> ${ton(g, a)}. ${N > 1 ? `${cap0(il(p))} a ${N} coups possibles. Lequel fait ce que tu cherches ?` : `${cap0(il(p))} n’a qu’un seul coup possible.`}`, { h: name(a) }]; }
  if (n === 4) { const R = raisons(g, u, l, v, 1); return [`<b>Le coup :</b> ${nc(g.san(m, 1))}${R.length ? ` : ${listeR(R.slice(0, 2))}` : ''}. Joue-le, puis regarde la suite.`, { a: name(a) + name(to(m)) }]; }
  if (n === 1 && faute) { // une position de ses parties : on part de ce qui n'allait pas
    const h = new Game(g.fen()), q = (await ask({ start: g.fen(), u: [faute] }, { ms: 400, pv: 1 })).list[0], D = q ? defauts(h, faute, q.pv || [q.uci], [], v, q.v, 1) : []; if (D.length) return [`<b>Ce qui n’allait pas avec ${nc(g.san(g.find(faute), 1))} :</b> ${D[0][0]}. Trouve un coup qui n’a pas ce défaut.`, { h: '' }];
  }
  if (g.check()) { // en échec, quel que soit le problème : on commence par là
    const { A, R, k: r } = echec(g); if (n === 1) return [`<b>Le danger :</b> ton roi est en échec, attaqué par ${liste(A.map(s => son(g, s)))}. Tu peux ${liste([R[0] && `t’écarter (${plu(R[0], 'case')})`, R[1] && `prendre l’attaquant (${plu(R[1], 'façon')})`, R[2] && `te mettre entre les deux (${plu(R[2], 'façon')})`].filter(Boolean)).replace(/ et (?=[^,]*$)/, ' ou ')}.`, { h: cle([r, ...A]) }];
    let plus = ''; if (k[0] === 'm') { const f = fuites(g, -c).libre; plus = ` Et ta réponse prépare déjà le mat : son roi, en ${name(g.k[c > 0 ? 1 : 0])}, ${f.length ? `ne peut fuir qu’en ${liste(f)}` : 'n’a plus aucune case pour fuir'}.`; }
    else if (k !== 'd' && bilanMat(g, l) >= seuil) { const x = gros(butin(g, l).filter(x => x.moi)); if (x && !x.pion && x.i) plus = ` Et garde en vue ${son(g, x.s)}, que tu peux gagner ensuite.`; }
    return [`<b>La parade :</b> ${A.includes(pris(g, m)) ? 'prends la pièce qui donne échec.' : a === r ? `écarte ton roi.${R[0] > 1 ? ' Toutes les cases ne se valent pas : regarde ce qu’il peut faire après chacune.' : ''}` : 'mets une pièce entre l’attaquant et ton roi.'}${plus}`, { h: cle(A) }];
  }
  if (k === 'd') {
    const [h, x] = await menace(g); if (!x) return ['<b>Le danger :</b> cherche quelle pièce est la moins bien protégée chez toi.', {}];
    if (x.v + val < 130 && !(n === 1 && g.b[pris(g, m)] && retard(g) > 0)) { // aucune vraie menace : le bon coup saisit une occasion qui ne se représentera pas
      const q = (await ask({ start: g.fen(), u: [u] }, { ms: 450, pv: 1 })).list[0], L = q ? [u, ...(q.pv || [q.uci])] : l; if (n === 2) { const [t, M] = idee(g, L, th); return [`<b>L’idée :</b> ${t.replace(' : il prépare la suite tranquillement', ' : c’est un coup calme, qui remet tout en ordre')}`, M]; }
      const [t, M] = regarder(g, L, v); return [`<b>Où regarder :</b> ${/^(ta cible|tu peux prendre)/.test(t) ? 'il ne menace rien tout de suite, mais c’est maintenant qu’il faut agir. ' + cap0(t) : t}`, M];
    }
    if (n === 1) { const [t, M] = danger(g, h, x, m); return [`<b>Le danger :</b> ${t}`, M]; }
    const y = h.find(x.uci), G = (premiere(butin(h, (x.pv || [x.uci]).slice(0, 6))) || { net: 0 }).net, R = raisons(h, x.uci, x.pv || [x.uci], x.v, -1), N = Math.ceil((Chess.MATE - x.v) / 2); return [`<b>Sa menace :</b> ${nc(h.san(y, 1))}${x.v > 29000 ? N > 1 ? `, et ce serait mat en ${N} coups` : '' : G > 0 ? `, et tu perdrais ${points(G)}` : R.length ? ', car ' + listeR(R.slice(0, 2)) : ''}. <b>Ta parade :</b> ${parade(g, m, y)}`, { b: x.uci.slice(0, 4) }];
  }
  if (k[0] === 'm') {
    const r = g.k[c > 0 ? 1 : 0], f = fuites(g, -c).libre; if (n === 1) return [`<b>Où regarder :</b> son roi, en ${name(r)}. ${f.length ? `Il peut encore fuir en <b>${liste(f)}</b> : il faut l’attaquer et lui prendre ${f.length > 1 ? 'ces cases' : 'cette case'}.` : 'Il n’a <b>plus aucune case</b> pour fuir : un échec qu’il ne peut ni prendre ni bloquer suffit.'}`, { h: [name(r), ...f].join(' ') }];
    const Q = proches(g, r, c).slice(0, 3), [t] = idee(g, l, '');
    return [`<b>L’idée :</b> ${t}${Q.length ? ` Tes pièces qui visent déjà près de lui : ${liste(Q.map(s => ton(g, s)))}.` : ''}${PRINC[th] && th !== 'mat' ? ` Pense à ceci : ${PRINC[th].d.split('. ')[0].replace(/\.$/, '').replace(/^./, x => x.toLowerCase())}.` : ''}`, { h: cle(Q) }];
  }
  if (n === 1) { const [t, M] = regarder(g, l, v, seuil); return [`<b>Où regarder :</b> ${t}`, M]; }
  const [t, M] = idee(g, l, th, faute); return [`<b>L’idée :</b> ${t}`, M];
}

const vises = (x, c) => cases(s => x.b[s] * c < 0 && Math.abs(x.b[s]) < 6 && enPrise(x, s)); // pièces que le camp c peut prendre avec profit
async function reelle(g, v) { // sa vraie menace en ce moment, ou rien ; v : mon évaluation si je joue bien
  const [h, x] = await menace(g); if (!x) return null; const y = premiere(butin(h, (x.pv || [x.uci]).slice(0, 6))); if (!(x.v > 29000 || x.v + v > 130 && y && y.net > 1)) return null; const [t, M] = danger(g, h, x, null); return [`<b>Le danger :</b> ${t}`, M];
}
/* Le conseil pendant une partie : où regarder, puis l'idée et la pièce. v : l'évaluation avec le meilleur coup */
async function conseil(g, l, n, v) {
  let k = 't'; if (v > 29000) k = 'm' + Math.ceil((Chess.MATE - v) / 2); else if (g.check()) k = 'd'; else if (bilanMat(g, l) < 2) { const [h, x] = await menace(g), y = x && premiere(butin(h, (x.pv || [x.uci]).slice(0, 6))); if (x && (x.v > 29000 || x.v + v > 130 && y && y.net > 1)) k = 'd'; }
  const [t, M] = await aider(g, l, n, k, '', '', v, 2); if (n < 2) return [t, M]; const a = from(g.find(l[0])); return [`${t} Regarde du côté de <b>${ton(g, a)}</b>.`, { ...M, h: name(a) }];
}

/* ---------- « Montre-moi la suite » ---------- */
const VAL = { 1: 'un pion', 2: 'deux pions', 3: 'un cavalier ou d’un fou', 5: 'une tour', 9: 'une dame' }, points = n => `${plu(n, 'point')}${VAL[n] ? `, la valeur d’${VAL[n]}` .replace('d’deux', 'de deux') : ''}`;
function couper(O, g0, o) { // s'arrêter quand le compte est bon : ni trop tôt, ni des coups sans rapport
  let n = O.length, min = o.faute ? 3 : 2; if (n <= min || O[n - 1].mat) return O; const s = i => O[i].s, g = new Game(g0.fen()); let k = -1; O.forEach((x, i) => { g.make(g.find(x.u)); if (calme(g)) k = i; });
  if (k >= min) n = k + 1; let f = s(n - 1); if (Math.abs(f) < 2 && !s(min)) { f = 0; for (let i = n - 1; i >= min; i--) if (!s(i)) { n = i + 1; break; } } // un pion grappillé très loin n'explique rien : on s'arrête quand le compte est à zéro
  if (!f && !o.faute && !o.def) min = Math.min(5, n - 1); // un coup de plan se comprend sur plusieurs coups
  const ecart = Math.abs(f) / 4, juste = i => Math.abs(s(i) - f) <= ecart, pres = i => Math.abs(s(i) - f) <= Math.max(1, ecart); // on finit sur le vrai compte ; ensuite, les prises aussitôt rendues ne comptent pas
  for (let i = min; i < n; i++) { let bon = juste(i); for (let j = i + 1; bon && j < n; j++) if (!pres(j) && (j + 1 >= n || !pres(j + 1))) bon = false; if (bon) return O.slice(0, i + 1); } return O.slice(0, n);
}
function etat(g, c) { // ce qui ne va pas dans la position finale, pour le camp c
  const R = [], D = cases(s => g.b[s] * c > 1 && enPrise(g, s)), n = q => Object.values(mobi(g, q)).reduce((a, b) => a + b, 0), A = n(c), E = n(-c); if (g.t === c && g.check()) R.push('ton roi est en échec');
  if (D.length) R.push(`${liste(D.slice(0, 2).map(s => ton(g, s)))} ${D.length > 1 ? 'restent attaqués' : 'reste attaqué' + ACC(Math.abs(g.b[D[0]]))}`); if (E - A > 11) R.push(`ses pièces ont ${E} coups possibles, les tiennes seulement ${A}`); return R;
}
function bilan(O, g, o, sg) { // la phrase de fin
  const f = O[O.length - 1], d = f.s * sg, c = o.c, moi = f.w === c; if (f.mat) return moi ? '<b>Échec et mat.</b> Voilà où mène ce coup.' : '<b>Échec et mat.</b> Voilà pourquoi ce coup perd la partie.';
  if (d < 0 && o.def) return `<b>Résultat : tu perds seulement ${points(-d)}.</b> Tous les autres coups te coûtaient bien plus cher.`;
  if (d === -1 && !o.faute && o.v > -60) return `<b>Résultat : un pion de moins pour l’instant.</b> ${o.v > 40 ? 'Mais tu es mieux placé que lui, et cela vaut plus.' : 'Mais tes pièces sont assez bien placées pour compenser.'}`; if (d < 0) return `<b>Résultat : tu perds ${points(-d)}.</b>${o.mieux ? ' ' + o.mieux : o.faute ? '' : o.v > 29000 ? ' Mais ensuite, tu fais échec et mat : c’est voulu.' : o.v > 250 ? ' Mais ta position vaut bien plus que ça : tu restes gagnant.' : o.v > 40 ? ' Mais tes pièces sont si bien placées que tu restes mieux que lui.' : ' C’était inévitable : tous les autres coups te coûtaient encore plus cher.'}`;
  if (d > 0 && !o.faute) return `<b>Résultat : tu gagnes ${points(d)}.</b>${o.v < -29000 ? ' Mais il garde une attaque de mat : la partie reste très difficile.' : o.v < -120 ? ' Mais il avait déjà pris de l’avance : tu reviens un peu.' : o.v < 40 && d > 1 ? ' Mais il a de quoi les reprendre : la partie reste équilibrée.' : ''}`;
  if (o.faute) { const E = o.v < -100 ? etat(g, c) : []; return `<b>Résultat : ${d > 0 ? `tu gagnes ${points(d)}` : 'personne ne gagne de pièce'}.</b>${E.length ? ` Mais ${liste(E.slice(0, 2))}.` : ''}${o.mieux ? ' ' + o.mieux : o.v < -100 ? ' Et c’est lui qui est mieux placé.' : ''}`; }
  return o.def ? '<b>Résultat : tu n’as rien perdu.</b> Le danger est passé.' : `<b>Résultat : personne n’a perdu de pièce.</b> ${o.v > 29000 ? 'Et tu vas faire mat.' : o.v > 120 ? 'Mais tu es nettement mieux placé : c’est lui qui doit se défendre.' : o.v > 40 ? 'Tu es un peu mieux placé que lui.' : o.v > -40 ? 'La partie est équilibrée, et tes pièces sont bien placées.' : 'Il reste un peu mieux placé, mais tous les autres coups étaient moins bons.'}`;
}

/* ---------- Pourquoi, puis conséquence : la même présentation partout ---------- */
const UNE = ['', 'un pion', 'un cavalier', 'un fou', 'une tour', 'une dame'], quand = i => { const k = Math.ceil(i / 2); return k < 1 ? '' : k === 1 ? 'au coup suivant, ' : `en ${k} coups, `; }, chances = v => Math.round(100 * EIN.cote(v)), pts = d => `${enPoints(d)} point${Math.abs(d) > 1 ? 's' : ''}`;
const pieces = (L, de) => { const n = {}; if (de !== UNE && L.length < 4 && new Set(L.map(x => x.p)).size === L.length) return L.slice().sort((a, b) => a.i - b.i).map(x => de[x.p]).join(', puis '); // dans l'ordre où elles tombent
  for (const x of L) n[x.p] = (n[x.p] || 0) + 1; return liste(Object.entries(n).sort((a, b) => PTS[b[0]] - PTS[a[0]]).map(([p, k]) => k > 1 ? `${k} ${NOM[p]}s` : de[p])); }; // « ta tour et 2 pions »
function apport(g0, u, c, L, v) { // ce qu'un bon coup change tout de suite pour toi
  const g = new Game(g0.fen()), m = g.find(u), z = to(m), a = from(m), somme = (x, q) => Object.values(mobi(x, q)).reduce((p, q) => p + q, 0), vises = x => cases(s => x.b[s] * c < 0 && Math.abs(x.b[s]) < 6 && enPrise(x, s)), faibles = x => cases(s => x.b[s] * c > 1 && Math.abs(x.b[s]) < 6 && enPrise(x, s));
  const V0 = vises(g), F0 = faibles(g), n0 = somme(g, c), e0 = somme(g, -c), roque = x => { const h = new Game(retourne(x)); return h.moves().some(q => flag(q) === 2); }, r0 = !g.check() && g.moves().some(q => flag(q) === 2); const e = window.FINES && L ? FINES.ensuite(g0, L, v) : ''; g.make(m); if (flag(m) === 2) return e || 'le milieu peut s’ouvrir sans danger pour ton roi';
  const N = vises(g).filter(s => !V0.includes(s)).sort((p, q) => Math.abs(g.b[q]) - Math.abs(g.b[p])).slice(0, 2), t = N.length ? `tu menaces de prendre ${liste(N.map(s => son(g, s)))}` : '';
  if (g.check()) { const n = g.moves().length; return `son roi est en échec, et il n’a ${n > 1 ? `que ${n} réponses` : 'qu’une réponse'}${t ? `. En plus, ${t}` : e ? `. ${e.charAt(0).toUpperCase()}${e.slice(1)}` : ''}`; } if (t) return t;
  const S = F0.filter(s => s === a ? !enPrise(g, z) : !enPrise(g, s)); if (S.length) return `${S[0] === a ? ton(g, z).replace(/ ..$/, '') : ton(g, S[0])} n’est plus en danger`; if (!r0 && g.c & (c > 0 ? 3 : 12) && roque(g)) return 'tu peux maintenant roquer';
  if (e) return e; const n1 = somme(g, c), e1 = somme(g, -c); if (n1 - n0 > 3) return `tes pièces ont ${n1 - n0} coups possibles de plus qu’avant`; if (e0 - e1 > 3) return `ses pièces ont ${e0 - e1} coups possibles de moins qu’avant`; return 'rien n’est affaibli chez toi, et c’est à lui de trouver un plan';
}
const solde = (g0, L, c, o) => { const O = couper(pasApas(g0, L, 20), g0, o), f = O[O.length - 1]; return !f ? 0 : f.mat ? f.w === c ? 99 : -99 : f.s * (g0.t === c ? 1 : -1); }; // ce que je gagne ou perds au bout
/* Où mène une suite, en une phrase. c : mon camp ; o : { faute, def, v: évaluation pour moi après le coup, av: avant, G: points que rapportait le bon coup, peut: au conditionnel } */
function consequence(g0, L, c, o) {
  const O = couper(pasApas(g0, o.faute || o.pb ? L : L.slice(0, 7), 14), g0, o); if (!O.length) return ''; const deb = g0.t === c, f = O[O.length - 1], k = i => quand(i), manque = o.G > 1 ? `alors que tu pouvais gagner ${points(o.G)}` : '';
  if (f.mat) { const t = k(O.length - 1); return f.w === c ? t ? `${t}tu fais échec et mat` : 'la partie est gagnée' : t ? `${t}il te fait échec et mat` : 'la partie est perdue'; }
  if (Math.abs(o.v || 0) > 29000) { const n = Math.max(1, Math.ceil((Chess.MATE - Math.abs(o.v)) / 2)), t = n > 1 ? `en ${n} coups` : 'au coup suivant'; return o.v > 0 ? `tu fais échec et mat ${t}` : `il ${o.peut ? 'peut te faire' : 'te fait'} échec et mat ${t}`; }
  const B = butin(g0, O.map(x => x.u)), M = B.filter(x => x.moi === deb), P = B.filter(x => x.moi !== deb), d0 = f.s * (deb ? 1 : -1), d = !o.faute && deb && !o.pb && (d0 === -1 || d0 === 1 && !B.some(x => !x.i)) ? 0 : d0, // un pion qui change de mains plus loin n'est pas la conséquence d'un bon coup
    somme = X => X.reduce((t, x) => t + PTS[x.p] - (x.pion ? 1 : 0), 0);
  for (const x of P.slice()) { const y = M.find(q => !q.pion === !x.pion && PTS[q.p] === PTS[x.p]); if (y) { M.splice(M.indexOf(y), 1); P.splice(P.indexOf(x), 1); } } // ce qui s'échange à égalité ne compte pas
  if (d < 0 && !o.faute && !o.def && !o.pb && deb && (o.v || 0) > 150) return `un peu plus loin, tu rendras ${points(-d)}, mais ta position vaut bien plus que ça`;
  if (d && !(d < 0 && o.pb) && somme(M) - somme(P) !== d) return d < 0 ? `tu perds ${points(-d)}` : `tu gagnes ${points(d)}${o.faute && manque ? ', ' + manque : ''}`;
  if (d && !(d < 0 && o.pb && !o.def)) {
    const [X, Y, qui, de] = d < 0 ? [P, M, 'il', TON] : [M, P, 'tu', SON], pion = X.filter(x => x.pion), X2 = X.filter(x => !x.pion), t = k(Math.min(...X.map(x => x.i))), verbe = o.peut && Math.min(...X.map(x => x.i)) ? d < 0 ? 'peut prendre' : 'peux prendre' : d < 0 ? 'prend' : 'prends', T = [];
    if (X2.length) T.push(`${qui} ${verbe} ${pieces(X2, de)}`); if (pion.length) T.push(`${d < 0 ? 'son' : 'ton'} pion devient ${UNE[pion[0].p]}`);
    return `${d < 0 && !o.faute && !o.def && deb ? 'même avec ce bon coup, ' : ''}${t}${T.join(' et ')}${Y.length ? ` contre ${pieces(Y, UNE)}` : ''}, ${pts(d)}${d < 0 && o.def ? '. C’est le moins cher : tous les autres coups coûtaient plus' : d > 0 && o.faute && manque ? ', ' + manque : ''}`;
  }
  if (o.pb && !o.def) return 'même sans prendre de pièce, tu prends un avantage décisif';
  const g = new Game(g0.fen()); for (const x of O) g.make(g.find(x.u)); if (o.def) return 'sa menace ne marche plus, et tu ne perds rien'; const eg = B.some(x => x.p > 1) ? 'les échanges s’équilibrent' : 'personne ne perd de pièce';
  if (!deb && !o.faute && window.FINES) { const e = FINES.ensuite(g0, L, -(o.v || 0), -1); if (e) return `${eg}, mais ${e}`; } if (o.faute || !deb) { if (manque) return `tu ne gagnes rien, ${manque}`; const E = (o.v || 0) < -60 ? etat(g, c) : [], x = chances(o.av || 0), y = chances(o.v || 0); return `${eg}${o.av !== undefined && Math.abs(x - y) > 1 ? `, mais tes chances passent de ${x} % à ${y} %` : ''}${E.length ? `${/%$/.test(eg) || o.av !== undefined ? ' : ' : ', mais '}${E[0]}` : ''}`; }
  const t = apport(g0, L[0], c, L, o.v); return eg[0] === 'p' || /menaces|échec/.test(t) ? t : /^rien/.test(t) ? 'les échanges s’équilibrent, et la partie continue' : `${eg}, et ${t}`;
}
const INF = { sort: 'sortir', met: 'mettre', prend: 'prendre', gagne: 'gagner', échange: 'échanger', attaque: 'attaquer', donne: 'donner', enfile: 'attaquer ensemble', démasque: 'démasquer', retire: 'retirer', protège: 'protéger', cloue: 'clouer', vise: 'viser', contrôle: 'contrôler', libère: 'libérer', occupe: 'occuper', pénètre: 'entrer', fait: 'faire', active: 'activer', reprend: 'reprendre', pare: 'parer', force: 'forcer', soutient: 'soutenir', renforce: 'renforcer', relie: 'relier', écarte: 'écarter', menace: 'menacer', ajoute: 'ajouter', ouvre: 'ouvrir', double: 'doubler', place: 'placer', interdit: 'interdire', installe: 'installer', bloque: 'bloquer', empêche: 'empêcher', approche: 'approcher', surveille: 'surveiller', élimine: 'éliminer' };
const fallait = t => { if (/^c’est échec/.test(t)) return 'faire échec et mat'; if (/^il s’installe/.test(t)) return 't’installer au centre'; if (/^la suite/.test(t)) return 'jouer la suite qui gagne des pièces'; if (/^(le|ton|son) pion se/.test(t)) return 'pousser ton pion jusqu’à la dernière rangée'; const m = t.match(/^il (\S+)(.*)$/); return m && INF[m[1]] ? INF[m[1]] + m[2].replace(/( :|, même|, une vraie|, un échange| et l’échange| dans de bonnes| et garde l’| et active).*$/, '').replace(/ le roi(?= à l’abri|$)/, ' ton roi') : ''; }; // « il sort une nouvelle pièce » → « sortir une nouvelle pièce »
/* Un coup, dit comme un conseil : « mettre ton cavalier en d5 », « prendre son fou c5 avec ta dame ». q : 1 ma pièce, −1 la sienne */
const apres = t => t ? '. ' + t : '', NEUTRE = ['', 'le pion', 'le cavalier', 'le fou', 'la tour', 'la dame', 'le roi'], VOY = /^[aeéèêiouyh]/i;
function faireCoup(g, u, q, abri) {
  const m = g.find(u); if (!m) return ''; const a = from(m), z = to(m), p = Math.abs(g.b[a]), [MI, EN] = q > 0 ? [TON, SON] : q < 0 ? [SON, TON] : [NEUTRE, NEUTRE], v = pris(g, m), c = flag(m) === 2 ? 0 : Math.abs(g.b[v]);
  if (flag(m) === 2) return `faire le ${z > a ? 'petit' : 'grand'} roque`; const qui = MI[p] + (p === 6 || cases(s => g.b[s] === g.b[a]).length < 2 ? '' : ' ' + name(a)); // deux cavaliers : on dit lequel
  if (promo(m)) return `${c ? `prendre ${EN[c]} ${name(v)}` : `avancer ${MI[1]} en ${name(z)}`} et faire une ${promo(m) === 5 ? 'dame' : 'autre pièce'}`; if (c) return `prendre ${EN[c]} ${name(v)} avec ${qui}`;
  return p === 1 ? `pousser ${MI[1]} en ${name(z)}` : `mettre ${qui}${abri ? ' à l’abri' : ''} en ${name(z)}`;
}
function mieux(g, o, qui, deja = []) { // le conseil complet, avec son but ; o.b : la meilleure suite
  const u = o.b && o.b[0], m = u && g.find(u); if (!m) return ''; const a = from(m), z = to(m), p = Math.abs(g.b[a]), MI = qui > 0 ? TON : qui < 0 ? SON : NEUTRE, cap = flag(m) !== 2 && !!g.b[pris(g, m)], q = new Game(g.fen()), F = x => 'Il valait mieux ' + faireCoup(g, u, qui, x); q.make(q.find(u));
  if (q.over() === 'mat') return F() + ' : échec et mat'; if (promo(m)) return F();
  const B = raisons(g, u, o.b, o.bv || 0, qui), L = [...B.filter(x => !deja.includes(x)), ...B, cause(g, u, o.b.slice(1), { c: o.c, vj: o.bv })].map(x => /^il attaque deux cibles à la fois : /.test(x) ? `attaquer ${x.slice(35)} en même temps` : /^la suite/.test(x) ? 'gagner des pièces un peu plus tard' : /^il sert à /.test(x) ? x.slice(10).replace(/ : .*$/, '') : fallait(x)).filter(Boolean);
  const EN = qui > 0 ? SON : qui < 0 ? TON : NEUTRE, prise = butin(g, o.b).find(x => x.i > 0 && x.moi && !x.pion && PTS[x.p] > 0), but = L.find(t => !(cap && /^(?:gagner|prendre|reprendre|échanger)/.test(t)) && !/^(?:mieux placer|gagner des pièces un peu)/.test(t)) || (prise && PTS[prise.p] > 1 ? `prendre ensuite ${EN[prise.p]} ${name(prise.s)}` : '');
  if (!but) { const d = window.LECON && LECON.depuis ? LECON.depuis(g, m, o.c || g.t) : ''; return d ? `${F()} : ${d.t.replace(/^Depuis [a-h][1-8], /, '').slice(0, -1)}` : F(); } let k; // rien de spécial à en dire : ce que la pièce fait depuis cette case
  if ((k = but.match(/^écarter (?:ton|ta|son|sa|le|la) \S+(?: [a-h][1-8])?, que (.+?) attaquait/))) return `${F(1)} : ${k[1]} l’attaque`; if (/^mettre (?:ton|ta|son|sa|le|la) \S+ en sécurité/.test(but) && but.startsWith('mettre ' + MI[p])) return F(1);
  if ((k = but.match(/^installer [^,]+, (où .+)$/))) return `${F()}, ${k[1]}`; if (/^faire avancer un pion passé/.test(but)) return `${F()} : plus aucun pion ne peut l’arrêter`;
  return `${F()}, pour ${flag(m) === 2 || p === 1 ? but : but.replace(new RegExp(`^(\\S+) ${MI[p]}(?: (?:en )?(?:${name(z)}|${name(a)}))?(?! (?:en )?[a-h][1-8])(?![\\wÀ-ÿ])`), (_, v) => (VOY.test(v) ? 'l’' : ACC(p) ? 'la ' : 'le ') + v)}`;
}
function cause(g, u, l, o) { // pourquoi ce coup est bon ou mauvais ; o.vj : évaluation après lui, pour celui qui l'a joué
  const qui = o.c ? g.t === o.c ? 1 : -1 : 0; if (!o.faute) { const k = o.c && window.LECON ? LECON.mot(g, u, o.c) : ''; if (k) return k; const R = raisons(g, u, [u, ...l], o.vj || 0, qui); R.sort((a, b) => /^la suite/.test(a) - /^la suite/.test(b)); if (R.length) return listeR(R.slice(0, 2)); const t = window.SEANCE ? SEANCE.mot(g, g.find(u), l[0] || '', -1, qui < 0 ? -1 : 1) : ''; const d = o.c && window.LECON && (!t || /^mieux placer/.test(t)) ? LECON.depuis(g, g.find(u), o.c) : ''; return t && t !== 'avancer un pion' ? `il sert à ${t}${d ? ` : ${d.t.charAt(0).toLowerCase()}${d.t.slice(1, -1)}` : ''}` : 'il améliore la position sans rien laisser en danger'; }
  if (o.G > 1 && (o.vj || 0) > -29000 && solde(g, [u, ...l], g.t, { faute: 1 }) >= 0) return `il laisse passer une occasion de gagner ${points(o.G)}${apres(mieux(g, o, qui))}`; const D = defauts(g, u, l, [], 0, -(o.vj || 0), qui); if (D.length) return D[0][0]; const h = new Game(g.fen()); h.make(h.find(u)); if (l[0] && solde(g, [u, ...l], g.t, { faute: 1 }) < 0) { const x = raisons(h, l[0], l, o.vj || 0, -qui).filter(t => /^il (?!pare|force|contrôle|améliore)/.test(t))[0]; const y = x && x.replace(/^il /, '').replace(/ : .*$/, ''); return `il n’empêche pas ${nc(h.san(h.find(l[0]), 1))}${!x ? ', son meilleur coup' : /, qu/.test(y) ? ` : ce coup ${y}` : `, qui ${y}`}`; } if (o.G > 1) return `il laisse passer une occasion de gagner ${points(o.G)}${apres(mieux(g, o, qui))}`;
  const deja = raisons(g, u, [u], 0, qui), utile = deja.find(x => /^il (attaque|menace|cloue|enfile|démasque|donne échec|protège|renforce|soutient)/.test(x)), gagne = solde(g, [u, ...l], g.t, { faute: 1 }) > 0; const M = mieux(g, o, qui, deja); return M ? `${gagne ? 'il rapporte moins que le meilleur coup' : utile ? `${utile.replace(/( :| et garde).*$/, '')}, mais ce n’est pas le plus utile ici` : 'il ne menace rien d’important'}. ${M}` : 'il y avait un coup nettement plus utile';
}
/* k : de quoi parlent ces phrases, pour pouvoir les toucher (voir phrases.js) */
const deux = (p, q, k) => { const f = x => k && window.PHR ? PHR.t(x, k) : x, g = k && k.faute && k.b && k.b[0] && k.b[0] !== k.u && !/valait mieux/.test(p) ? new Game(k.f) : null, M = g ? mieux(g, k, k.c ? g.t === k.c ? 1 : -1 : 0) : ''; return `<b>Pourquoi :</b> ${f(p + '.')}${q ? `<br><b>Conséquence :</b> ${f(q + '.')}` : ''}${M ? `<br>${f(M + '.')}` : ''}`; }; // une faute : il finit par ce qu'il fallait jouer
/* u : le coup, l : la suite probable après lui ; o : { c: mon camp, vj, b, bv: la meilleure suite et son évaluation pour celui qui joue, faute, def, peut } */
function parts(fen, u, l, o) { // [pourquoi, conséquence]
  const g = new Game(fen), deb = g.t === o.c, L = [u, ...l], G = o.faute && deb && o.b ? Math.max(0, bilanMat(g, o.b) - Math.max(0, bilanMat(g, L))) : 0, q = { ...o, G, v: (deb ? 1 : -1) * (o.vj || 0), av: o.bv === undefined ? undefined : (deb ? 1 : -1) * o.bv };
  const p = cause(g, u, l, q), r = consequence(g, L, o.c, q); if (!/^il laisse passer une occasion/.test(p) || !/^tu ne gagnes rien, alors que/.test(r) || !l[0]) return [p, r]; const h = new Game(fen); h.make(h.find(u)); const y = h.find(l[0]); return [p, y ? `il répond ${nc(h.san(y, 1))}, et l’occasion est passée` : r];
}
const explique = (fen, u, l, o) => deux(...parts(fen, u, l, o), { f: fen, u, l, c: o.c, b: o.b });
/* Un coup refusé dans un problème : pourquoi, la conséquence, la suite qui le montre. sol : le bon coup et sa suite ; k : le type de problème */
async function refus(fen, u, sol, k) {
  const g = new Game(fen), h = new Game(fen), c = g.t, nom = `<b>${cap0(EIN.mots(nc(g.san(g.find(u), 1))))} ?</b><br>`; h.make(h.find(u)); const o = h.over(); if (o) return { t: nom + deux(o === 'pat' ? 'c’est pat, il ne peut plus jouer' : 'la partie s’arrête là', 'la partie est nulle, tu ne gagnes rien') };
  const x = (await ask({ start: fen, u: [u] }, { ms: 450, pv: 1 })).list[0]; if (!x) return null; const l = x.pv || [x.uci], rep = nc(h.san(h.find(x.uci), 1)), mat = k[0] === 'm', N = Math.ceil(sol.length / 2), perd = solde(g, [u, ...l], c, { faute: 1 }) < 0 && x.v > -60 || x.v > 29000, R = retard(g), y = h.find(x.uci), a = from(y), p = Math.abs(h.b[a]);
  const fuit = p > 1 && p < 6 && enPrise(h, a) && (() => { const q = new Game(h.fen()); q.make(q.find(x.uci)); return !enPrise(q, to(y)); })(), D = x.v > 60 ? defauts(new Game(fen), u, l, [], 0, x.v, 1) : [];
  let G = 0; if (!mat) { let S1 = sol; if (sol.length < 3) { const z = (await ask({ start: fen, u: sol.slice(0, 1) }, { ms: 250, pv: 1 })).list[0]; if (z) S1 = [sol[0], ...(z.pv || [z.uci]).slice(0, 7)]; G = Math.max(0, bilanMat(g, S1)); if (G < 2) G = 0; } else G = Math.max(0, gain(butin(g, sol))); }
  const vite = N > 1 ? `en ${N} coups` : 'tout de suite', gagne = G ? `, alors que tu pouvais gagner ${points(G)}` : ''; let t, q;
  const suite1 = () => { const w = raisons(h, x.uci, l, x.v, -1).filter(t => /^il (?!pare|force|contrôle|améliore)/.test(t))[0], y = w && w.replace(/^il /, '').replace(/ : .*$/, ''); return !w ? ', son meilleur coup' : /, qu/.test(y) ? ` : ce coup ${y}` : `, qui ${y}`; };
  if (perd) { t = D.length ? D[0][0] : `il n’empêche pas ${rep}${suite1()}`; if (mat) t = `ce n’est pas mat, et ${t}`; q = consequence(g, [u, ...l], c, { faute: 1, v: -x.v }); }
  else if (x.v < -29000) { const n = Math.ceil((Chess.MATE + x.v) / 2) + 1; t = 'il gagne aussi, mais moins vite'; q = mat && n > N ? `tu ferais mat en ${n} coups au lieu de ${N}` : `tu ferais mat en ${n} coups`; }
  else if (mat) { t = `ce n’est pas mat${N > 1 ? ' à temps' : ''}, il peut répondre ${rep}`; q = `son roi s’en sort, alors que tu pouvais faire mat ${vite}`; }
  else if (fuit) { t = `il laisse à ${son(h, a)}, que tu attaquais, le temps de partir`; q = `il répond ${rep}, et tu ne gagnes plus rien${gagne}`; }
  else if (x.v > 60 && R > 0) { t = `il a déjà ${plu(R, 'point')} de plus que toi, et ce coup ne ${R > 1 ? 'les' : 'le'} rattrape pas`; q = `après ${rep}, il garde son avance${gagne}`; }
  else if (x.v > 60) { t = D.length ? D[0][0] : 'il ne répond pas au vrai danger'; const E = etat((() => { const z = new Game(h.fen()); for (const w of l.slice(0, 4)) { const m = z.find(w); if (!m) break; z.make(m); } return z; })(), c); q = `il répond ${rep}, et ${E.length ? E[0] : 'c’est lui qui mène le jeu'}${gagne}`; }
  else if (x.v < -150) { t = 'il est correct, mais il laisse passer bien plus fort'; q = `après ${rep}, tu gardes l’avantage${gagne}`; }
  else { t = 'il ne menace rien d’assez fort'; q = `il répond ${rep}, et tu n’as rien gagné${gagne}`; }
  return { t: nom + deux(t, q, { f: fen, u, l, c }), l: [u, ...l], v: -x.v, mieux: mat ? `Le bon coup, lui, fait mat ${vite}.` : G ? `Le bon coup, lui, te fait gagner ${points(G)}.` : perd ? 'Un autre coup évite ça.' : 'Un autre coup te laisse une position solide.' };
}
let F = null; // lecture en cours
/* B : l'échiquier ; fen, l : la position et les coups ; o : { c: mon camp, faute: le premier coup est une erreur, v: évaluation finale pour moi, mieux: ce que rapportait le bon coup, def, fin: texte du dernier bouton } */
function film(B, fen, l, o) {
  if (F) F.fermer(); if (CRAY.on) crayon(0); const z = $('.cote>.outils'), bas = $('.bas'), P = $('.prof'), g0 = new Game(fen), sg = g0.t === o.c ? 1 : -1, O = couper(pasApas(g0, l, 20, sg), g0, o), V = EIN.vue; if (!O.length || !z || !P) return;
  const av = { g: B.g, m: B.lastm, k: B.marks, o: { can: B.o.can, tap: B.o.tap, trace: B.o.trace, efface: B.o.efface }, p: PAGES.garder(P), haut: bas.scrollTop }, barre = document.createElement('div'), ruban = document.createElement('div'), q0 = new Game(fen), fig = O.map(x => { const m = q0.find(x.u), t = figurine(q0.san(m, 1), q0.t > 0); q0.make(m); return t; }); let n = 0, tf = 0; const J0 = REPR.jeu(), direct0 = J0 && !J0.revue(), enPause = !!J0 && document.body.classList.contains('pause') && !!$('#pzc'), dansJeu = !!J0 && !o.fin && !o.jouer && !(window.IDEE && IDEE.en), n0 = J0 ? J0.n() : 0;
  barre.className = 'filmb'; ruban.className = 'filmr'; z.style.minHeight = z.offsetHeight + 'px'; z.append(barre); P.after(ruban); document.body.classList.add('film');
  const seul = () => EIN.S.fauto !== 0 && window.VOIX && VOIX.on, chaine = x => { if (seul()) VOIX.apres(() => setTimeout(() => { if (F === lui && n === x && seul()) aller(x + 1, 1); }, 750)); }, puce = () => window.VOIX && VOIX.on ? `<button data-auto class="autof" aria-pressed="${EIN.S.fauto !== 0}">${ic(EIN.S.fauto !== 0 ? 'pause' : 'film')}${EIN.S.fauto !== 0 ? 'Pause' : 'Tout seul'}</button>` : ''; // avec la voix, la suite s'enchaîne : le coup suivant part quand il a fini de parler
  const basculer = () => { EIN.S.fauto = EIN.S.fauto !== 0 ? 0 : 1; EIN.save(1); const b = ruban.querySelector('[data-auto]'); if (b) b.outerHTML = puce(); if (EIN.S.fauto !== 0) aller(n + 1, 1); };
  function aller(x, an) {
    x = Math.max(1, Math.min(O.length, x)); if (x === n) return; const suit = x === n + 1; n = x; const q = new Game(fen); let m = 0, d0 = 0; for (const y of O.slice(0, n)) { m = q.find(y.u); q.make(m); } if (n > 1) d0 = O[n - 2].s;
    const y = O[n - 1], moi = y.w === o.c, d = y.s * sg, fin = n === O.length; const avt = new Game(fen); for (const w of O.slice(0, n - 1)) avt.make(avt.find(w.u)); const RS = l.slice(n), SG = window.SIGNES ? SIGNES.lire(avt, m, EIN.mots(y.t), o.c, { l: RS }) : null, PH = x => window.PHR ? PHR.t(x, { f: avt.fen(), u: y.u, l: RS, c: o.c }) : x; if (SG) SG.coup = 1; B.marks = SG ? { s: SG } : {}; B.el.querySelectorAll('.plus').forEach(e => e.remove()); B.set(q, m, an && suit); if (an && suit) flotter(B, (y.s - d0) * sg, to(m)); if ($('#mat')) bandeau(q, o.c);
    prof(`<b>${o.tete && n === 1 ? o.tete : `${moi ? 'Toi' : 'Lui'} : ${y.san}`}.</b> ${PH(o.faute && n === 1 ? y.t.replace(/([Ee])n acceptant d’être capturée?/, (x, e) => (e === 'E' ? 'M' : 'm') + 'ais cette pièce peut être prise') : y.t)}${fin ? '<br>' + bilan(O, q, o, sg) : ''}`, fin ? (d < 0 || (y.mat && !moi) ? 'severe' : o.faute ? 'pense' : 'joie') : 'pense'); if (!fin) chaine(n);
    ruban.innerHTML = `${$('#mat') ? '' : `<span class="pts ${d > 0 ? 'av' : d < 0 ? 're' : ''}" title="Points gagnés ou perdus depuis le début de la suite">${enPoints(d) || '='}</span>`}${fig.map((t, i) => `<button data-f="${i + 1}" class="${i + 1 === n ? 'on' : i < n ? 'vu' : ''}" aria-label="Coup ${i + 1}">${t}</button>`).join('')}${fin ? '' : puce()}`;
    /* reculer, avancer, et le bouton jaune qui rend la main : toujours au même endroit, à droite */
    barre.innerHTML = `${bi('flp', 'prev', 'Coup précédent', n < 2 ? 'disabled' : '')}<button class="btn alt" id="fls">${!fin ? 'Coup suivant' : o.jouer ? o.autre || 'Revoir' : enPause && dansJeu ? 'Rejouer ce coup' : o.encore ? o.encore[0] : 'Revoir'}</button><button class="btn" id="flr">${o.jouer ? fin ? o.fin : 'Fermer' : o.fin || 'Reprendre'}</button>`;
    on('flp', () => aller(n - 1)); on('flr', () => { if (!o.jouer) return sortir(); fermer(); if (fin) o.jouer(); });
    on('fls', () => { if (!fin) return aller(n + 1, 1); if (o.jouer && o.autre) return fermer(); if (enPause && dansJeu) { fermer(); const b = $('#pzr'); if (b) b.click(); return; } if (o.encore) { fermer(); return o.encore[1](); } n = 0; REPR.stop(); depart(); });
    REPR.stop(); REPR.mot(fin ? `Touche pour ${o.jouer ? 'comparer' : dansJeu ? 'reprendre' : 'revenir'}` : 'Il te montre la suite'); tf = fin ? Date.now() : 0; if (fin && dansJeu && !enPause) REPR.bientot($('#flr'), sortir);
  }
  function sortir() { /* on rend la main : la partie reprend là où elle en était */
    fermer(); if (!dansJeu || V !== EIN.vue) return; if (enPause) { const b = $('#pzc'); if (b) b.click(); return; } if (J0.revue() || J0.n() !== n0) J0.reprendre();
  }
  const lui = { fermer, suivant: () => aller(n + 1, 1), avant: () => aller(n - 1), couper: () => { F = null; document.body.classList.remove('film'); REPR.passe(); } };
  function fermer() { // on retrouve l'exercice exactement comme il était
    if (F !== lui) return; lui.couper(); if (J0 && V === EIN.vue) J0.mot(); barre.remove(); ruban.remove(); z.style.minHeight = ''; if (window.VOIX) VOIX.taire(); if (V !== EIN.vue) return;
    Object.assign(B.o, av.o); B.marks = av.k; B.set(av.g, av.m); if ($('#mat')) bandeau(av.g, o.c); PAGES.rendre(P, av.p); bas.scrollTop = av.haut; if (window.VOIX && VOIX.possible) VOIX.note((P.querySelector('.bulle') || P).innerHTML, 1); if (o.apres) o.apres(); if (direct0 && J0.n() !== n0) J0.reprendre(); /* il a joué pendant le film */
  }
  const depart = () => { B.marks = {}; B.set(new Game(fen), 0); setTimeout(() => { if (F === lui && !n) aller(1, 1); }, 380); };
  Object.assign(B.o, { can: () => false, trace: null, efface: null, tap: e => { const r = B.el.getBoundingClientRect(), recule = e.clientX < r.left + r.width / 3; if (tf && (!recule || n < 2)) { if (Date.now() - tf > 700) { if (o.jouer) fermer(); else sortir(); } return true; } aller(recule ? n - 1 : n + 1, 1); return true; } }); /* à la fin, toucher l'échiquier rend la main */
  ruban.onclick = e => { if (e.target.closest('[data-auto]')) return basculer(); const b = e.target.closest('[data-f]'); if (b) aller(+b.dataset.f); }; F = lui; bas.scrollTop = 0; depart();
}
/* Une explication en plusieurs cartes, chacune avec sa phrase, sa position et son dessin.
   K : [{ n: étiquette, t: phrase, s: dessin, u: coups joués depuis fen, h: humeur }] ; o : { c: mon camp, fin: dernier bouton, passer: bouton pour sortir, apres } */
function cartes(B, fen, K, o = {}) {
  if (F) F.fermer(); if (CRAY.on) crayon(0); const z = $('.cote>.outils'), bas = $('.bas'), P = $('.prof'), V = EIN.vue; if (!K.length || !z || !P) return;
  const av = { g: B.g, m: B.lastm, k: B.marks, o: { can: B.o.can, tap: B.o.tap, trace: B.o.trace, efface: B.o.efface }, p: PAGES.garder(P), haut: bas.scrollTop }, barre = document.createElement('div'), ruban = document.createElement('div'); let n = -1, tf = 0; const J0 = REPR.jeu(), direct0 = J0 && !J0.revue(), n0 = J0 ? J0.n() : 0, enPause = !!J0 && document.body.classList.contains('pause') && !!$('#pzc');
  barre.className = 'filmb'; ruban.className = 'filmr cartes'; z.style.minHeight = z.offsetHeight + 'px'; z.append(barre); P.after(ruban); document.body.classList.add('film');
  const seul = () => EIN.S.fauto !== 0 && window.VOIX && VOIX.on, chaine = x => { if (seul()) VOIX.apres(() => setTimeout(() => { if (F === lui && n === x && seul()) aller(x + 1); }, 750)); }, puce = () => window.VOIX && VOIX.on ? `<button data-auto class="autof" aria-pressed="${EIN.S.fauto !== 0}">${ic(EIN.S.fauto !== 0 ? 'pause' : 'film')}${EIN.S.fauto !== 0 ? 'Pause' : 'Tout seul'}</button>` : ''; // avec la voix, la suite s'enchaîne : le coup suivant part quand il a fini de parler
  const basculer = () => { EIN.S.fauto = EIN.S.fauto !== 0 ? 0 : 1; EIN.save(1); const b = ruban.querySelector('[data-auto]'); if (b) b.outerHTML = puce(); if (EIN.S.fauto !== 0) aller(n + 1); };
  function aller(x) {
    x = Math.max(0, Math.min(K.length - 1, x)); if (x === n) return; const k = K[x], U = k.u || [], F0 = k.f || fen, suit = x === n + 1 && U.length && (n < 0 || (K[n].f || fen) === F0 && U.join() !== (K[n].u || []).join()); n = x; const q = new Game(F0); let m = 0; for (const u of U) { const y = q.find(u); if (!y) break; m = y; q.make(y); }
    B.marks = { s: k.s || null }; B.set(q, m, suit); if ($('#mat')) bandeau(q, o.c); { const a = new Game(F0); for (const u of U.slice(0, -1)) a.make(a.find(u)); prof(window.PHR && !k.nu ? PHR.parmi(k.t, [{ f: q.fen(), u: '', c: o.c || q.t }, ...(U.length ? [{ f: a.fen(), u: U[U.length - 1], c: o.c || q.t, l: [] }] : [])]) : k.t, k.h || 'pense'); } if (o.tout || o.liens || k.liens) { const z = $('.prof .bulle'), d = document.createElement('div'), lien = ([t, f]) => { const b = document.createElement('button'); b.className = 'pgt'; b.type = 'button'; b.textContent = t; b.onclick = e => { e.stopPropagation(); fermer(); f(); }; d.append(b); }; d.className = 'pgn pgc'; if (o.essai) lien(o.essai); (k.liens || o.liens || []).forEach(lien); if (o.tout) lien(['Tout lire', o.tout]); z.append(d); } bas.scrollTop = 0; if (n < K.length - 1 && !k.halte) chaine(n); cadre();
  }
  function cadre() { // les étiquettes et les boutons
    const fin = n === K.length - 1;
    ruban.innerHTML = K.map((y, i) => `<button data-f="${i}" class="${i === n ? 'on' : i < n ? 'vu' : ''}">${y.n}</button>`).join('') + (fin ? '' : puce());
    barre.innerHTML = `${bi('flp', 'prev', 'Revenir', n ? '' : 'disabled')}<button class="btn alt" id="fls">${!fin ? 'Suivant' : o.encore ? o.encore[0] : 'Revoir'}</button><button class="btn" id="flr">${fin ? o.fin || 'Reprendre' : o.passer || 'Reprendre'}</button>`;
    on('flp', () => aller(n - 1)); on('flr', sortir); on('fls', () => { if (!fin) return aller(n + 1); if (o.encore) { fermer(); return o.encore[1](); } n = -1; aller(0); });
    REPR.stop(); REPR.mot(fin ? J0 ? 'Touche pour jouer' : 'Touche pour continuer' : 'Il t’explique'); tf = fin ? Date.now() : 0; if (fin && J0 && !enPause) REPR.bientot($('#flr'), sortir);
  }
  const lui = { fermer, suivant: () => aller(n + 1), avant: () => aller(n - 1), inserer: (k, i) => { if (F !== lui) return; K.splice(Math.max(n + 1, Math.min(K.length, i)), 0, k); cadre(); if (n === K.length - 2) chaine(n); }, get n() { return K.length; }, couper: () => { F = null; document.body.classList.remove('film'); REPR.passe(); } };
  function sortir() { fermer(); if (o.fin || !J0 || V !== EIN.vue) return; if (enPause) { const b = $('#pzc'); if (b) b.click(); } else if (J0.revue()) J0.reprendre(); } /* on rend la main à la partie */
  function fermer() { // on retrouve l'écran exactement comme il était
    if (F !== lui) return; lui.couper(); if (J0 && V === EIN.vue) J0.mot(); barre.remove(); ruban.remove(); z.style.minHeight = ''; if (window.VOIX) VOIX.taire(); if (V !== EIN.vue) return;
    Object.assign(B.o, av.o); B.marks = av.k; B.set(av.g, av.m); if ($('#mat')) bandeau(av.g, o.c); PAGES.rendre(P, av.p); bas.scrollTop = av.haut; if (o.apres) o.apres(); if (direct0 && J0.n() !== n0) J0.reprendre();
  }
  Object.assign(B.o, { can: () => false, trace: null, efface: null, tap: e => { const r = B.el.getBoundingClientRect(), recule = e.clientX < r.left + r.width / 3; if (tf && (!recule || !n)) { if (Date.now() - tf > 700) sortir(); return true; } aller(recule ? n - 1 : n + 1); return true; } });
  ruban.onclick = e => { const b = e.target.closest('[data-f]'); if (b) aller(+b.dataset.f); }; F = lui; aller(0);
}
/* On prolonge une suite jusqu'à une position calme, où le compte est bon. q.v est mis à jour ; vif : la page est toujours là */
async function prolonger(fen, l, q, vif) {
  const g = new Game(fen), L = []; for (const u of l) { const m = g.find(u); if (!m) break; g.make(m); L.push(u); }
  const sg = new Game(fen).t === q.c ? 1 : -1, compte = () => { const O = pasApas(new Game(fen), L, 24); return O.length ? O[O.length - 1].s * sg : 0; }, bancal = () => { if (q.faute) return false; const s = compte(); return Math.abs(q.v || 0) < 900 && Math.abs(s) === 1 || s < -1 && q.v > -60 || s > 1 && q.v < 40; }; // un compte qui ne colle pas avec la position : on attend de voir ce qui l'explique
  for (let i = 0; i < 7 && !g.over() && (L.length < 6 || L.length < 12 && !calme(g) || L.length < 18 && bancal() || L.length < 20 && !q.faute && q.v > 29000); i++) {
    const x = (await ask({ start: fen, u: L }, { ms: 450, pv: 1 })).list[0]; if (!vif()) return null; if (!x) break;
    q.v = x.v * (g.t === q.c ? 1 : -1); for (const u of (x.pv || [x.uci]).slice(0, q.v > 29000 ? 20 : L.length > 2 ? 3 : 7)) { const m = g.find(u); if (!m) break; g.make(m); L.push(u); }
  } return L;
}
/* Un bouton qui lance la suite. l : les coups connus ; la suite est calculée au moment où on la demande */
function bouton(B, fen, l, o, t = 'Montre-moi la suite') {
  const b = document.createElement('button'); b.className = 'btn alt voirs'; b.innerHTML = `${ic('film')}<span>${t}</span>`;
  b.onclick = async () => {
    if (b.disabled) return; const V = EIN.vue, q = { ...(typeof o === 'function' ? o() : o) }, tm = setTimeout(() => { b.lastChild.textContent = 'Je calcule la suite…'; }, 60); b.disabled = true;
    const L = await prolonger(fen, typeof l === 'function' ? l() : l, q, () => V === EIN.vue && b.isConnected); clearTimeout(tm); b.disabled = false; b.lastChild.textContent = t; if (L && V === EIN.vue && b.isConnected) film(B, fen, L, q);
  }; return b;
}
/* Le grand bouton sous la bulle ; sur téléphone, un petit dans la bulle aussi, pour ne pas avoir à défiler */
function poser(Z, b, mot = 'La suite', icone = 'film') { Z.append(b); const t = $('.bulle>div'); if (t && !t.querySelector('.voirb') && !$('#rga>.voirb')) { t.insertAdjacentHTML('beforeend', ` <button class="voirb${icone === 'film' ? '' : ' trait'}">${ic(icone)}${mot}</button>`); EIN.actions(); } }
document.addEventListener('click', e => { const q = e.target.closest('.voirb'); if (!q) return; const b = document.querySelectorAll('#cq>.voirs')[+q.dataset.v || 0] || $('#exp>.voirs') || $('.appro>.voirs') || document.querySelectorAll('.mtr>.voirs')[+q.dataset.v || 0]; if (b) b.click(); });
return { lire: { butin, premiere, gros, pris, echec, sorte, LAQ }, TON, SON, solde, vises, reelle, fallait, faireCoup, mieux, etat, cible: (g, l) => gros(butin(g, l).filter(x => x.moi && !x.pion)), poser, prolonger, aider, conseil, refus, explique, parts, deux, film, cartes, bouton, gain: (g, l) => gain(butin(g, l)), menace, get en() { return F; }, couper: () => { if (F) F.couper(); document.body.classList.remove('pause'); } };
})();
