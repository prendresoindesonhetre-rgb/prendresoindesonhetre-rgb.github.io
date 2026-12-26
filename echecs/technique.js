/* « Quelle technique ? » : que jouer ici, selon ce qu'il vient de faire. Seulement quand je le demande.
   1. Au début : ses coups choisissent ma technique (carrefour). Dans une ouverture : où j'en suis, mon coup, ce qu'il peut répondre, et là où je veux arriver (chemin). S'il joue une ouverture à lui : son idée, et ma réponse (sienne).
   2. Quand l'un de nous deux sort du livre : le coup d'habitude, celui de cette fois, est-ce une faute, et ma mise en place marche-t-elle encore ? (sortie)
   3. Ensuite : la technique du moment. Un danger à parer, une tactique (et à quoi la reconnaître), ou un plan (moment).
   Et l'ordi : une ouverture jouée pour de vrai, du premier coup. Il la suit, ou prend une de ses variantes ; plus il est fort, plus il la suit longtemps (livre). P.liv : l'ouverture que je veux jouer. */
window.TECHN = (() => {
const { S, ic, prof, pos, ask, cap0, listeR, perte, bilanMat, raisons, coupMontre, defauts, cases } = EIN, { Game, START, from, to, flag, name, MATE } = Chess, { TON, SON } = SUITE;
EIN.I.technique = '<path d="M12 21.500V2.500M12 4.500h6.200l2.300 2.500-2.300 2.500H12M12 11.500H5.800L3.500 14l2.300 2.500H12M8.500 21.500h7"/>';

/* ---------- Le livre : chaque position de chaque ouverture ---------- */
const cle = g => g.fen().split(' ').slice(0, 2).join(' '), clef = o => ((window.QUAND || {})[o.n] || [2])[0], quand = o => ((window.QUAND || {})[o.n] || [0, o.i])[1]; // clef : combien de demi-coups avant celui qui fait l'ouverture
let IDX = null; function index() { // position → [{ o : l'ouverture, k : sa ligne (0 : le tronc), i : le coup, s : le coup suivant }]
  if (IDX) return IDX; IDX = new Map(); for (const o of OUV) for (const l of BRANCHE.lignes(o)) { const g = new Game(); for (let i = 0; i <= l.u.length; i++) { const c = cle(g), e = { o, k: l.k, i, s: l.u[i] || '' }; if (IDX.has(c)) IDX.get(c).push(e); else IDX.set(c, [e]); if (e.s) { const m = g.find(e.s); if (!m) break; g.make(m); } } } return IDX;
}
const au = g => (index().get(cle(g)) || []).filter(e => e.s && g.find(e.s));

/* ---------- Leurs noms, dans une phrase ---------- */
const le = n => /^(Gambit|Système|Dragon)/.test(n) ? 'le ' + n : /^(Attaque|Ouverture|Espagnole)/.test(n) ? 'l’' + n : 'la ' + n, pasDe = n => /^(Attaque|Ouverture|Espagnole)/.test(n) ? 'pas d’' + n : 'pas de ' + n, du = n => le(n).replace(/^le /, 'du ').replace(/^(la |l’)/, 'de $1');
const court = n => n === 'Attaque est-indienne' ? n : cap0(n.replace(/^(?:Partie (?:des )?|Défense (?:des )?|Système (?:de )?|Attaque |Ouverture |Espagnole, défense |Française, variante d’)/, ''));

/* ---------- Mes ouvertures, celles que je connais d'abord ---------- */
function rang(o, P) { if (P && P.liv === o.n) return -1; const i = (S.ovc || []).indexOf(o.n); return i >= 0 ? i / 20 + (REPERT.bien(o) ? 0 : .5) : S.ouv[o.n] ? 2 : REPERT.entamee(o) ? 3 : REPERT.libre(o) ? 4 + o.d / 10 + BRANCHE.BASE.indexOf(o.n) / 100 : 10 + o.d; }
const tri = (L, P) => { const T = [...new Set(L)].sort((a, b) => rang(a, P) - rang(b, P)), ok = T.filter(o => rang(o, P) < 10); return ok.length ? ok : T; };

/* ---------- Les morceaux d'une réponse. Une carte : { n, t, u : les coups depuis le début, s : ses traits, h } ---------- */
const PH = (t, f, u, C, plus) => PHR.t(t, { f, u: u || '', c: C, ...plus }), dernier = (P, n) => { const h = pos(P, n - 1)[0], m = h.find(P.u[n - 1]); return { h, m, u: P.u[n - 1] }; };
const pourquoi = (g, u, l, v, C) => { const t = BRANCHE.raison(g, u, C); if (t) return t; const R = raisons(g, u, l && l[0] === u ? l : [u], v || 0, g.t === C ? 1 : -1); if (R.length) return cap0(listeR(R.slice(0, 2))) + '.'; const x = g.t === C && l && l[0] === u ? SUITE.parts(g.fen(), u, l.slice(1), { c: C, vj: v || 0, peut: 1 })[0] : ''; return x ? cap0(x) + '.' : ''; }; // la raison écrite, sinon celle du calcul
function tonCoup(g, U, u, C, o = {}) { // la flèche du coup à jouer, et à quoi il sert
  const m = g.find(u); if (window.PEUR) PEUR.conseil(g.fen(), u); return { n: 'Ton coup', t: PH(`<b>${o.av || 'Ici, joue'} ${LECON.enMots(g, m).replace(/^(petit|grand) roque/, 'le $1 roque')}.</b> ${pourquoi(g, u, o.l, o.v, C)}${o.ap || ''}`.trim(), g.fen(), u, C, { av: 1 }), u: U, s: coupMontre(g, m, 1), h: 'joie', co: 1 }; // co : un coup que je conseille ; il peut faire peur
}
function sonCoup(P, n, C, titre, debut) { // ce qu'il vient de jouer, et pourquoi. debut : le titre, s'il y en a un
  const D = dernier(P, n), t = pourquoi(D.h, D.u, 0, 0, C), j = `Il ${BRANCHE.joue(D.h, D.m)}.`; return { n: titre, t: PH(`${debut ? `<b>${debut}</b><br>${j}` : `<b>${j}</b>`}${t ? ' ' + t : ''}`, D.h.fen(), D.u, C), u: P.u.slice(0, n), h: 'pense' };
}
function routes(g, U, u, L, C) { // après mon coup, ce qu'il joue d'habitude. L : les lignes que l'on suit
  const h = new Game(g.fen()); h.make(h.find(u)); const D = new Map(); for (const e of au(h)) if (L.includes(e.o) && !D.has(e.s)) D.set(e.s, e); const R = [...D.values()].sort((a, b) => a.k - b.k).slice(0, 3); if (!R.length) return null; const M = R.map(e => h.find(e.s)), J = M.map(m => BRANCHE.joue(h, m));
  return { n: 'Et lui ?', t: PH(R.length > 1 ? `<b>Et ensuite ?</b> Il a ${R.length > 2 ? 'trois' : 'deux'} routes. Il ${J.slice(0, -1).join(', il ')}, ou il ${J[J.length - 1]}.` : `<b>Et ensuite ?</b> D’habitude, il ${J[0]}.`, h.fen(), '', C), u: [...U, u], s: { o: M.map(m => [from(m), -1]), f: M.map((m, i) => [from(m), to(m), -1, i ? 2 : 0, 'coup']), x: [] }, h: 'pense' };
}
const vraies = (t, g, C) => { const L = t.split(/(?<=[.!?])\s+(?=[<A-ZÀ-Ü])/), V = L.filter(x => PHR.cites(x.replace(/<[^>]+>/g, '')).every(y => y.q < 0 || !y.n || !y.k || g.b[y.q] === y.n * y.k * C)); return (V.length ? V : L).join(' '); }; // seulement ce qui est encore vrai sur cette position-là
function arrivee(o, C, k = 0) { // là où je veux arriver : mes pièces à leur place, et le chemin de chacune. k : une variante, et ce qu'il faut en retenir
  const p = k && window.RETENIR ? (RETENIR.pages(o, 'v' + k) || []).find(p => p.fin) : null; if (p) { const x = RETENIR.carte(p, C, 'Le but'); return { ...x, t: '<b>Voilà où tu veux arriver.</b> ' + x.t }; }
  const T = BRANCHE.lignes(o)[0].u, A = LECON.placees({ start: START, u: T }, C), L = (window.LEC || {})[o.n], g = pos({ start: START, u: T }, T.length)[0]; return { n: 'Le but', t: PH(`<b>Voilà où tu veux arriver.</b> ${vraies(L ? L.i : o.i, g, C)}`, g.fen(), '', C), u: T, s: { o: A.map(a => [a[1], 1]), f: A.map(a => [a[0], a[1], 1, 1]), x: [] }, h: 'joie' };
}

/* ---------- 1. Dans le livre ---------- */
function manquee(P, n, C, G) { // une ouverture à moi que son dernier coup rend impossible : ce qu'elle attendait, et ce qu'il a joué
  if (!n || G[n - 1].t === C) return null; const g = G[n - 1], vit = new Set(au(G[n]).map(e => e.o)), E = au(g).filter(e => e.o.c === C && n - 1 <= clef(e.o) && !vit.has(e.o) && (P.liv === e.o.n || (S.ovc || []).includes(e.o.n))).sort((a, b) => rang(a.o, P) - rang(b.o, P) || a.k - b.k)[0]; if (!E) return null;
  const a = g.find(E.s), b = g.find(P.u[n - 1]), f = (m, p) => [from(m), to(m), -1, p, 'coup']; return { n: 'Pas cette fois', t: PH(`<b>${cap0(pasDe(E.o.n))} cette fois.</b> Il fallait qu’il joue ${LECON.enMots(g, a)}. Il a joué ${LECON.enMots(g, b)}.`, g.fen(), '', C), u: P.u.slice(0, n - 1), s: { o: [[from(b), -1]], f: [f(a, 2), f(b, 0)], x: [] }, h: 'pense' };
}
function carrefour(P, G, n, C, T) { // plusieurs techniques sont encore possibles. T : mes ouvertures qui passent par ici, la meilleure pour moi d'abord
  const g = G[n], U = P.u.slice(0, n), K = [], L = T.slice(0, 3), une = o => au(g).filter(e => e.o === o).sort((a, b) => a.k - b.k)[0], e0 = une(L[0]);
  const miennes = L.filter(o => rang(o, P) < 2), V = miennes.length ? miennes : L; // celles que je travaille ; sinon, les plus simples
  if (!n) K.push({ n: 'Tu choisis', t: PH(`<b>Tu as les Blancs : c’est toi qui choisis.</b> Ton premier coup annonce ta technique.`, g.fen(), '', C), u: U, s: { o: [], f: [...new Set(V.map(o => une(o).s))].map(s => g.find(s)).map((m, i) => [from(m), to(m), 1, i ? 2 : 0, 'coup']), x: [] }, h: 'joie' });
  else if (n === 1) { const D = dernier(P, 1); K.push({ n: 'Son coup', t: PH(`<b>Il commence par ${LECON.enMots(D.h, D.m)}.</b> Avec les Noirs, c’est son premier coup qui choisit ta technique.`, D.h.fen(), D.u, C), u: U, h: 'pense' }); }
  else { const x = miennes.length ? null : manquee(P, n, C, G); if (x) K.push(x); K.push(sonCoup(P, n, C, 'Son coup', '')); }
  for (const o of V) { const e = une(o), l = BRANCHE.lignes(o)[e.k].u.slice(n, Math.max(clef(o), n) + 1), F = [...U, ...l], h = pos({ start: START, u: F }, F.length - 1)[0]; K.push({ n: court(o.n), t: PH(`<b>${cap0(le(o.n))}.</b> ${quand(o)}`, h.fen(), F[F.length - 1], C), u: F, h: 'joie' }); }
  K.push(tonCoup(g, U, e0.s, C, { av: V.length > 1 || clef(V[0]) > n ? `Pour ${le(V[0].n)}, joue` : 'Joue' })); return K;
}
function chemin(P, G, n, C, o) { // je suis dans cette ouverture
  const g = G[n], U = P.u.slice(0, n), e = au(g).filter(e => e.o === o).sort((a, b) => a.k - b.k)[0], r = routes(g, U, e.s, [o], C); return [sonCoup(P, n, C, 'Où tu es', `Tu joues ${le(o.n)}.`), tonCoup(g, U, e.s, C), ...(r ? [r] : []), arrivee(o, C, e.k)];
}
function sienne(P, G, n, C, X) { // c'est lui qui a choisi l'ouverture : son idée, et ma réponse
  const g = G[n], U = P.u.slice(0, n), T = X.slice().sort((a, b) => a.k - b.k || a.o.d - b.o.d), N = T.filter(e => n > clef(e.o)), e = N[0] || T[0], x = manquee(P, n, C, G), r = routes(g, U, e.s, [e.o], C); return [...(x ? [x] : []), sonCoup(P, n, C, N.length ? 'Sa technique' : 'Son coup', N.length ? `C’est ${le(e.o.n)}, sa technique à lui.` : ''), tonCoup(g, U, e.s, C), ...(r ? [r] : [])];
}
function livresque(P, G, n, C) {
  const X = au(G[n]); if (!X.length) return null; const T = tri(X.filter(e => e.o.c === C).map(e => e.o), P), tronc = o => X.some(e => e.o === o && !e.k), D = T.filter(o => n > clef(o) || !tronc(o))[0], Q = T.filter(o => n <= clef(o) && tronc(o)); /* une variante quittée très tôt : on est déjà dedans, même avant le coup qui fait l'ouverture */
  return D && (D === T[0] || n > clef(D) || !Q.length) ? chemin(P, G, n, C, D) : Q.length ? carrefour(P, G, n, C, Q) : n ? sienne(P, G, n, C, X) : null;
}

/* ---------- 2. Il est sorti du livre, ou moi ---------- */
/* le coup d'habitude, en pâle, et celui de cette fois. j : le moment où l'un de nous deux a changé de route ; o : l'ouverture, s'il y en a une */
function ecart(P, j, o, C) {
  const h = pos(P, j)[0], q = h.t === C ? 1 : -1, b = h.find(P.u[j]), E = au(h).filter(e => o ? e.o === o : q < 0 || e.o.c === C).sort((a, b) => a.k - b.k || a.o.d - b.o.d)[0]; if (!b || !E) return null;
  const a = h.find(E.s), f = (m, p) => [from(m), to(m), q, p, 'coup'], tu = t => t.replace(/^(joue|reprend|prend)(?= )/, '$1s').replace(/^fait /, 'fais '), hab = BRANCHE.joue(h, a, q > 0), fait = BRANCHE.joue(h, b, q > 0);
  return { n: q < 0 ? 'Il change' : 'Tu changes', t: PH(q < 0 ? `<b>${o ? `Il quitte ${le(o.n)}` : 'Un coup rare'}.</b> D’habitude, il ${hab}. Cette fois, il ${fait}.` : `<b>${o ? `Tu as quitté ${le(o.n)}` : 'Tu as pris un autre chemin'}.</b> D’habitude, tu ${tu(hab)}. Cette fois, tu ${tu(fait)}.`, h.fen(), '', C), u: P.u.slice(0, j), s: { o: [[from(b), q]], f: [f(a, 2), f(b, 0)], x: [] }, h: 'pense' };
}
async function sortie(A, G) {
  const { P, C, n } = A, g = G[n], U = P.u.slice(0, n); let j = n - 1; while (j >= 0 && !au(G[j]).length) j--; if (j < 0 || n - j > 9) return null;
  const E = au(G[j]), q = G[j].t === C ? 1 : -1, T = tri(E.filter(e => e.o.c === C).map(e => e.o), P), o = T.find(o => j > clef(o)), L = await A.best(); if (!A.vif() || !L || !L.length) return []; const v = L[0].v, K = [], h = G[j], b = h.find(P.u[j]), ev = P.ev[j];
  /* ce que je peux encore jouer de ma mise en place : mes coups à venir dans cette ouverture, vérifiés un par un */
  let bon = null; if (o && !g.check() && v < 29000 && bilanMat(g, L[0].pv || [L[0].uci]) < 2) { const vus = new Set(); for (const l of BRANCHE.lignes(o)) { const w = new Game(); l.u.forEach((u, i) => { const m = w.find(u); if (i > j && w.t === C && !vus.has(u) && g.b[from(m)] === w.b[from(m)] && g.find(u) && !g.b[to(m)] === !w.b[to(m)]) vus.add(u); w.make(m); }); }
    for (const u of [...vus].slice(0, 5)) { const x = L.find(y => y.uci === u), w = x ? x.v : (r => r && -r.v)((await ask({ start: START, u: [...U, u] }, { ms: 220, pv: 1 })).list[0]); if (!A.vif()) return []; if (w !== undefined && perte(v, w) < .045) { bon = { u, v: w, l: x && x.pv }; break; } } }
  if (n - j > 3 && !bon) return null; // le livre est loin : la technique du moment
  if (n - j < 3) {
    const x = ecart(P, j, o, C); if (x) K.push(x);
    if (ev && ev.bl) { const mal = 'er ga mi'.includes(ev.k), F = mal ? defauts(h, P.u[j], ev.rl || [], ev.bl, ev.bv, ev.rv, q) : []; K.push({ n: 'Une faute ?', t: mal ? PH(`<b>${q < 0 ? 'Oui, il s’est trompé, et ça se punit !' : 'Oui, il y avait mieux.'}</b> ${F.length ? cap0(F[0][0]) + '.' : ''}`, h.fen(), P.u[j], C, { l: ev.rl, b: ev.bl }) : `<b>Non, ce n’est pas une faute.</b> ${o ? 'Ton idée reste la même.' : ''}`, u: P.u.slice(0, j + 1), h: mal ? q < 0 ? 'joie' : 'severe' : 'pense' }); }
    if (!o && q < 0 && !(ev && 'er ga mi'.includes(ev.k))) K.push({ n: 'Fais simple', t: PH('<b>Pas besoin d’une technique spéciale.</b> Contre un coup rare, fais simple : prends le centre, sors tes cavaliers et tes fous, puis roque.', g.fen(), '', C), u: U, h: 'joie' });
  } else K.push(sonCoup(P, n, C, 'Son coup', `Vous n’êtes plus dans le livre.${o ? ` Mais ${le(o.n)} continue.` : ''}`));
  const x = bon || { u: L[0].uci, v, l: L[0].pv }; K.push(tonCoup(g, U, x.u, C, { l: x.l, v: x.v, av: bon ? 'Ta mise en place marche toujours : joue' : o ? 'Cette fois, joue' : 'Joue' })); if (o) K.push(arrivee(o, C)); return K;
}

/* ---------- 3. La technique du moment. n : son nom, x : ce que c'est, q : à quoi la reconnaître, c : où regarder ---------- */
const TAC = {
  mat: { n: 'le mat', x: 'Son roi n’a presque plus de cases : tu peux finir la partie.', q: 'Quand son roi est enfermé, et que tes pièces le visent.', c: 'Regarde tous tes échecs, un par un.' },
  Fourchette: { n: 'la fourchette', x: 'Une seule de tes pièces en attaque deux à la fois. Il ne peut en sauver qu’une.', q: 'Quand deux de ses pièces peuvent être touchées du même coup.', c: 'Quelle pièce peut attaquer ces deux cibles à la fois ?' },
  Clouage: { n: 'le clouage', x: 'Tu vises une pièce qui n’ose plus bouger : derrière elle, il y en a une plus précieuse.', q: 'Quand deux de ses pièces sont sur la même ligne, la plus précieuse derrière.', c: 'Laquelle de tes pièces peut viser cette ligne ?' },
  Enfilade: { n: 'l’enfilade', x: 'C’est le contraire du clouage : la pièce précieuse est devant. Elle s’enfuit, et tu prends celle de derrière.', q: 'Quand son roi ou sa dame est devant une autre de ses pièces, sur la même ligne.', c: 'Laquelle de tes pièces peut viser cette ligne ?' },
  Découverte: { n: 'l’attaque à la découverte', x: 'Une de tes pièces s’écarte, et celle qui était cachée derrière attaque.', q: 'Quand une de tes pièces bouche la vue d’une autre.', c: 'Laquelle peut s’écarter en créant une menace ?' },
  Promotion: { n: 'la promotion', x: 'Ton pion arrive au bout, et il devient une dame.', q: 'Quand plus rien ne barre la route de ton pion.', c: 'Peut-il avancer tout de suite ?' },
  prise: { n: 'la pièce sans défense', x: 'Une de ses pièces n’est gardée par personne : elle est à toi.', q: 'À chaque coup, cherche ses pièces que rien ne protège.', c: 'Laquelle de tes pièces peut la prendre ?' },
  echange: { n: 'le bon échange', x: 'Tu prends une pièce qui vaut plus que ce que tu donnes.', q: 'Quand une petite pièce en attaque une plus grosse. Compte : pion 1, cavalier et fou 3, tour 5, dame 9.', c: 'Laquelle de tes pièces peut prendre plus gros qu’elle ?' },
  suite: { n: 'la suite forcée', x: 'Tes échecs et tes prises ne lui laissent pas le choix. Au bout, tu gagnes une pièce.', q: 'Quand son roi est mal gardé, ou quand plusieurs de ses pièces sont mal protégées.', c: 'Regarde d’abord tous tes échecs, puis toutes tes prises.' }
}, VAL = [0, 1, 3, 3, 5, 9, 99];
function tactique(g, l, v) { // celle que la meilleure suite emploie vraiment, et ses cibles
  if (v > 29000) { const k = g.k[g.t > 0 ? 1 : 0]; return ['mat', [k]]; } const m = g.find(l[0]), th = Themes.confirme(g.fen(), l), M = Themes.motif(g.fen(), l[0]); if (TAC[th]) return [th, th === 'Promotion' ? [from(m)] : (M && M.cib || []).slice(0, 2)];
  const p = Math.abs(g.b[from(m)]), c = Math.abs(g.b[to(m)]); if (c && !g.att(to(m), -g.t)) return ['prise', [to(m)]]; if (c && VAL[c] > VAL[p]) return ['echange', [to(m)]]; return ['suite', cases(s => g.b[s] * g.t < -1 && Math.abs(g.b[s]) < 6 && !g.att(s, -g.t)).slice(0, 3)];
}
async function moment(A, G) { const K = await moment1(A, G), x = K && K.length && window.FLAIR ? FLAIR.enPartie(A.P, A.C, A.n) : null; return x ? [...K, x] : K; } // et ce joueur-là : ce que ses coups disent de lui
async function moment1(A, G) {
  const { P, C, n } = A, g = G[n], U = P.u.slice(0, n), L = await A.best(); if (!A.vif() || !L || !L.length) return []; const v = L[0].v, l = L[0].pv && L[0].pv.length ? L[0].pv : [L[0].uci], gain = v > 29000 || bilanMat(g, l) > 1, R = g.check() ? await SUITE.aider(g, l, 1, 'd', '', '', v) : gain ? null : await SUITE.reelle(g, v); if (!A.vif()) return [];
  if (R) return [ // se défendre d'abord
    { n: g.check() ? 'Échec' : 'Le danger', t: `<b>La technique du moment : se défendre.</b><br>${R[0].replace('<b>Le danger :</b> ton roi est en échec, attaqué', '<b>Échec !</b> Ton roi est attaqué').replace('<b>Le danger :</b>', '<b>Ce qu’il prépare :</b>')}`, u: U, s: R[1], h: 'severe' },
    { n: 'Comment ?', t: g.check() ? '<b>Trois façons de parer un échec :</b> prendre la pièce qui attaque, mettre une pièce devant, ou partir. Regarde-les dans cet ordre.' : '<b>Cinq façons de se défendre :</b> prendre la pièce qui attaque, partir, protéger, mettre une pièce devant, ou attaquer plus fort que lui. Laquelle marche ici ?', u: U, s: R[1], h: 'pense', halte: 1 }, tonCoup(g, U, l[0], C, { l, v, av: 'Je jouerais' })];
  if (gain) { const [k, cib] = tactique(g, l, v), T = TAC[k], s = { o: cib.map(q => [q, g.b[q] * C > 0 ? 1 : -1]), f: [], x: [] }; return [
    { n: 'Technique', t: `<b>La technique du moment : ${T.n}.</b> ${T.x}`, u: U, s: { o: [], f: [], x: [] }, h: 'fou' }, { n: 'La reconnaître', t: `<b>À quoi la reconnaître ?</b> ${T.q}<br><b>Ici :</b> ${T.c.charAt(0).toLowerCase() + T.c.slice(1)}`, u: U, s, h: 'pense', halte: 1 }, tonCoup(g, U, l[0], C, { l, v, av: 'La réponse :' }) ]; }
  let x = null; try { x = SEANCE.plans(g, l, v)[0] || null; } catch (e) {} const deb = '<b>Rien à prendre, rien à craindre : c’est le moment d’un plan.</b><br>', K = PLAN.cartes(g, l, x, v, C, deb); K.forEach(k => { k.u = [...U, ...(k.u || [])]; }); // les cartes du plan partent de la position ; ici, du début de la partie
  return K;
}

/* ---------- L'ordi suit une ouverture. Un débutant en sort vite, un bon joueur la suit longtemps ---------- */
const SUIT = [[400, .45], [600, .55], [800, .65], [1000, .72], [1200, .8], [1500, .88], [1800, .94], [2000, .98]], suit = e => { let i = 0; while (i < SUIT.length - 1 && SUIT[i + 1][0] <= e) i++; const a = SUIT[i], b = SUIT[i + 1]; return b && e > a[0] ? a[1] + (b[1] - a[1]) * (e - a[0]) / (b[0] - a[0]) : a[1]; };
const POP = { '': { e2e4: 52, d2d4: 30, c2c4: 9, g1f3: 9 }, e2e4: { e7e5: 46, c7c5: 18, e7e6: 10, c7c6: 9, d7d5: 8, d7d6: 4, g8f6: 3, g7g6: 2 }, d2d4: { d7d5: 50, g8f6: 38, f7f5: 5, e7e6: 7 } }; // ce que jouent les gens, au premier coup
const tirer = L => { let r = Math.random() * L.reduce((t, x) => t + x[1], 0); for (const x of L) if ((r -= x[1]) < 0) return x[0]; return L[0][0]; };
/* Le coup du livre, '' s'il n'y en a pas ici, '-' s'il préfère jouer le sien. P.liv : l'ouverture que je veux jouer : il m'y amène toujours. P.mes : 1 s'il choisit parmi celles que je travaille */
function livre(P) {
  if (P.loup !== undefined) return MEUTE.livre(P); const n = P.u.length; if (P.start !== START || n > 24) return ''; const g = pos(P, n)[0], E = au(g), C = P.c; if (!E.length) return '';
  const somme = L => { const M = new Map(); for (const [e, w] of L) M.set(e.s, (M.get(e.s) || 0) + w); return [...M]; }, o = P.liv && OUV.find(x => x.n === P.liv), A = o ? E.filter(e => e.o === o) : [], jamais = e => e.k && !BRANCHE.etat(e.o, e.k) ? .5 : 0;
  if (A.length) return n < clef(o) + (P.coach ? 3 : 2) || Math.random() < (P.coach ? .96 : Math.min(.98, suit(P.elo) + .12)) ? tirer(somme(A.map(e => [e, e.k ? 1 + jamais(e) : 2.5]))) : '-'; /* avec le coach, on travaille l'ouverture : il en sort rarement avant la fin */ if (n > 1 && Math.random() > suit(P.elo)) return '-';
  if (P.mes === undefined) P.mes = Math.random() < .6 ? 1 : 0; const M = P.mes ? E.filter(e => e.o.c === C && (S.ovc || []).includes(e.o.n)) : []; if (M.length) return tirer(somme(M.map(e => [e, e.k ? 1 : 2])));
  const pop = POP[P.u.join(' ')]; if (pop) return tirer(Object.entries(pop).filter(([u]) => g.find(u))); const lim = P.elo < 1100 ? 1 : P.elo < 1500 ? 2 : 4; return tirer(somme(E.map(e => [e, (e.k ? .6 : 1.5) * (e.o.d <= lim ? 1 : .3)])));
}

/* ---------- La réponse. A : { B, P, C, n : le moment que je regarde, vif() : la page est toujours là, best() : ce que le moteur trouve ici } ---------- */
async function cartes(A) {
  const G = []; for (let i = 0; i <= A.n; i++) G.push(pos(A.P, i)[0]); const deb = A.P.start === START && A.n < 26; let K = deb ? livresque(A.P, G, A.n, A.C) : null; if (!K && deb && A.n) K = await sortie(A, G); return K || moment(A, G);
}
async function ouvrir(A) { const V = EIN.vue; A = { ...A, vif: () => V === EIN.vue && A0() }; const K = await cartes(A); if (K && window.PEUR) for (const k of K) if (k.co) k.liens = [['J’ai peur d’un coup', () => PEUR.ouvrir(A.B)]]; if (A.vif() && K && K.length) SUITE.cartes(A.B, A.P.start, K, { c: A.C, fin: A.jeu ? 'Je joue' : 'Fermer', passer: A.jeu ? 'Je joue' : 'Fermer' }); return K; function A0() { return !A.la || A.la(); } }

/* ---------- La page « Que jouer ? » : il joue ça, je réponds ça, en images. Une ligne par situation ; la toucher dit quand et pourquoi ---------- */
const REP = { e2e4: [['e7e5'], ['c7c5'], ['e7e6'], ['c7c6'], ['d7d5'], ['d7d6', 1], ['g8f6', 1], ['g7g6', 1]], d2d4: [['d7d5'], ['g8f6'], ['e7e6', 1], ['f7f5', 1]], c2c4: [['e7e5'], ['g8f6']], g1f3: [['d7d5'], ['g8f6']] }, AUTRE = 'b2b3'; // 1 : plus rare
let camp = 0, deb1 = '', ouvert = '', choisi = {}; // ce que montre la page : ma couleur, mon premier coup, la ligne ouverte, et la technique que je regarde pour chacune
const suitU = (U, u) => pos({ start: START, u: [...U, u] }, U.length + 1)[0];
function situation(U, C) { // { U, g, T : mes ouvertures possibles, o : celle que je regarde, X : l'ouverture à lui, s : mon coup }
  const g = pos({ start: START, u: U }, U.length)[0]; let E = au(g), av = 0; if (!E.length && C > 0) for (const u of ['e2e4', 'd2d4', 'c2c4', 'g1f3']) { if (!g.find(u)) continue; const Z = au(suitU(U, u)); if (Z.length) { E = Z.map(e => ({ ...e, s: u })); av = 1; break; } } /* av : la ligne connue commence après mon coup */ const T = tri(E.filter(e => e.o.c === C).map(e => e.o)).slice(0, 4), k = U.join(), o = T.find(o => o.n === choisi[k]) || T[0], y = E.filter(e => o ? e.o === o : e.o.c !== C).sort((a, b) => a.k - b.k || (U.length > clef(b.o)) - (U.length > clef(a.o)) || a.o.d - b.o.d)[0]; return { av, U, g, T, o, X: !o && y ? y.o : null, s: y ? y.s : g.find('d7d5') ? 'd7d5' : '', y };
}
function images(x, C) { // [sa position, avec la flèche de son coup], [la mienne, quand la technique se voit]
  const n = x.U.length, D = n ? pos({ start: START, u: x.U }, n - 1)[0] : null, m = n ? D.find(x.U[n - 1]) : 0, F = x.o ? x.av ? [...x.U, x.s, ...BRANCHE.lignes(x.o)[x.y.k].u.slice(x.y.i, Math.max(clef(x.o), x.y.i) + 1)] : [...x.U, ...BRANCHE.lignes(x.o)[x.y.k].u.slice(n, Math.max(clef(x.o), n) + 1)] : [...x.U, x.s], h = pos({ start: START, u: F }, F.length - 1)[0], z = h.find(F[F.length - 1]), a = { g: x.g, ori: C, F: m ? [[from(m), to(m), -1]] : [] }, g2 = new Game(h.fen()); g2.make(g2.find(F[F.length - 1])); return [a, { g: g2, ori: C, F: [[from(z), to(z), 1]] }];
}
const coups = (x, C, n = 3) => { if (!x.y || !(x.o || x.X)) return []; const L = BRANCHE.lignes(x.o || x.X)[x.y.k].u, g = pos({ start: START, u: x.U }, x.U.length)[0], R = []; if (x.av) { const m = g.find(x.s); R.push(LECON.enMots(g, m)); g.make(m); } for (let i = x.y.i; i < L.length && R.length < n; i++) { const m = g.find(L[i]); if (!m) break; if (g.t === C) R.push(LECON.enMots(g, m).replace(/^(petit|grand) roque/, 'le $1 roque')); g.make(m); } return R; };
function page(retour, c) {
  const { $, app, bi, on, box } = EIN; retour = retour || (() => EIN.show('ouv')); if (c) camp = c; if (!camp) camp = 1; const C = camp, M = OUV.filter(o => o.c > 0), P1 = ['e2e4', 'd2d4', 'c2c4', 'g1f3'], de = u => tri(M.filter(o => BRANCHE.lignes(o)[0].u[0] === u))[0]; if (!deb1) deb1 = P1.slice().sort((a, b) => rang(de(a)) - rang(de(b)))[0];
  EIN.tab = 'ouv'; EIN.passe(); EIN.sub = true; document.body.classList.remove('jeu'); scrollTo(0, 0);
  const L = C > 0 ? REP[deb1].map(([u, r]) => ({ ...situation([deb1, u], C), r })) : [...P1, AUTRE].map(u => ({ ...situation([u], C), r: 0, libre: u === AUTRE })), nom = x => x.libre ? 'Un autre coup' : `Il ${C > 0 ? 'répond' : 'joue'} ${dernierMot(x)}`, dernierMot = x => { const D = pos({ start: START, u: x.U }, x.U.length - 1)[0]; return LECON.enMots(D, D.find(x.U[x.U.length - 1])); };
  const titre = x => x.o ? x.o.n : x.X ? `Contre ${le(x.X.n)}` : 'Le centre, simplement', rep = x => LECON.enMots(x.g, x.g.find(x.s));
  const ligne = (x, i) => { const k = x.U.join(), ouv = k === ouvert; return `<div class="qj ${ouv ? 'ouv' : ''}"><button class="qjb" data-q="${i}" aria-expanded="${ouv}"><canvas data-a="${i}" aria-hidden="true"></canvas><i>${ic('next')}</i><canvas data-b="${i}" aria-hidden="true"></canvas><span><small>${nom(x)}</small><b>${titre(x)}</b><small class="qjr">Joue ${rep(x)}</small></span></button>${ouv ? detail(x, i) : ''}</div>`; };
  const detail = (x, i) => { const o = x.o, T = o && REPERT.tech(o), R = x.libre ? [] : coups(x, C), et = L => L.length > 1 ? L.slice(0, -1).join(', ') + ', puis ' + L[L.length - 1] : L[0] || ''; return `<div class="qjd">${o ? `<p><b>Quand la jouer ?</b> ${quand(o)}</p><p><b>Attention.</b> ${window.QUAND[o.n][2]}</p>${T ? `<p class="info">Sa technique : ${T.t.charAt(0).toLowerCase() + T.t.slice(1)}.</p>` : ''}` : x.libre ? '<p><b>Pas besoin d’une technique spéciale.</b> Prends le centre, sors tes cavaliers et tes fous, puis roque.</p>' : `<p>${x.X ? `<b>C’est son ouverture à lui.</b> ` : ''}${BRANCHE.raison(x.g, x.s, C)}</p>`}${R.length > 1 ? `<p><b>Tes premiers coups :</b> ${et(R)}.</p>` : ''}${x.T.length > 1 ? `<div class="chips qjc" role="group" aria-label="Les techniques possibles">${x.T.map(y => `<button data-t="${i}" data-n="${OUV.indexOf(y)}" aria-pressed="${y === o}">${court(y.n)}</button>`).join('')}</div>` : ''}${x.libre ? '' : `<div class="duo qjz"><button class="btn" data-jo="${i}">${o ? 'La jouer contre moi' : 'M’entraîner à y répondre'}</button>${o ? `<button class="btn alt" data-ap="${i}">${REPERT.entamee(o) ? 'Revoir la leçon' : 'L’apprendre'}</button>` : ''}</div>`}</div>`; };
  const frq = L.filter(x => !x.r), rare = L.filter(x => x.r);
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Que jouer ?</h2></div><div class="prof plp"></div><div class="tabs qjo" role="tablist"><button role="tab" data-c="1" aria-selected="${C > 0}">J’ai les Blancs</button><button role="tab" data-c="-1" aria-selected="${C < 0}">J’ai les Noirs</button></div>${C > 0 ? `<p class="qjt">Je commence par</p><div class="chips qjp" role="group" aria-label="Mon premier coup">${P1.map(u => `<button data-d="${u}" aria-pressed="${u === deb1}">${LECON.enMots(new Game(), new Game().find(u)).replace(' en ', ' ')}</button>`).join('')}</div>` : ''}<div class="qjl">${frq.map(x => ligne(x, L.indexOf(x))).join('')}</div>${rare.length ? `<h2 class="t2">Plus rare</h2><div class="qjl">${rare.map(x => ligne(x, L.indexOf(x))).join('')}</div>` : ''}`;
  const dessine = i => { const [a, b] = images(L[i], C); PLANCHE.poser(app.querySelector(`[data-a="${i}"]`), a); PLANCHE.poser(app.querySelector(`[data-b="${i}"]`), b); }; L.forEach((_, i) => dessine(i));
  const refaire = () => { const y = scrollY; page(retour); scrollTo(0, y); }, revenir = () => page(retour), rang1 = i => { const e = app.querySelector(`[data-q="${i}"]`).parentNode; e.outerHTML = ligne(L[i], i); dessine(i); }; $('#ret').onclick = retour; // rang1 : seule cette ligne change, le reste de la page ne bouge pas
  app.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { camp = +b.dataset.c; ouvert = ''; refaire(); }); app.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { deb1 = b.dataset.d; ouvert = ''; refaire(); });
  app.querySelectorAll('.qjl').forEach(z => z.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const D = b.dataset;
    if (D.q) { const i = +D.q, k = L[i].U.join(), v = L.findIndex(x => x.U.join() === ouvert); ouvert = ouvert === k ? '' : k; if (v >= 0 && v !== i) rang1(v); return rang1(i); }
    if (D.t) { const i = +D.t; choisi[L[i].U.join()] = OUV[D.n].n; L[i] = { ...L[i], ...situation(L[i].U, C) }; return rang1(i); }
    if (D.jo) { const x = L[+D.jo]; return SEANCE.avec(x.o || x.y.o, revenir, 0, C); }
    if (D.ap) { const o = L[+D.ap].o; if (!REPERT.libre(o)) { const T = S.ovs = S.ovs || {}; (T[o.n] = T[o.n] || {}).d = 1; EIN.save(); } LECON.ecran(o); $('#ret').onclick = revenir; }
  });
  prof(C > 0 ? '<b>Avec les Blancs, c’est toi qui choisis.</b> Ton premier coup annonce ta technique. Ensuite, regarde ce qu’il répond, et touche sa ligne.' : '<b>Avec les Noirs, c’est lui qui commence.</b> Regarde son premier coup : il choisit ta technique. Touche sa ligne pour savoir quand et pourquoi.', 'joie');
}
const entree = (id, x) => `<button class="rgca bre" id="${id}">${ic('technique')}<span><b>Que jouer ?</b><small>${x}</small></span>${ic('next')}</button>`;

return { page, entree, livre, suit, ecart, contre: n => 'contre ' + le(n), index, au, cle, clef, le, du, pasDe, court, rang, cartes, ouvrir, livresque, sortie, moment, TAC };
})();
