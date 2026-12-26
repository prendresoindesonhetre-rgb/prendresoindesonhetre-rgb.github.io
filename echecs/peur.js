/* « J'ai peur de ce coup » : dans mes notes, je trace le coup de l'autre qui m'inquiète, et Einstein le joue devant moi.
   Pas dangereux : ma réponse, et ce qui arrive au bout. Dangereux : ce que j'y perds, comment l'empêcher, et ce qui se passe s'il le joue quand même.
   On part du coup qu'il vient de me conseiller, s'il y en a un (conseil), ou du mien, si je le trace d'abord. Sinon, de la position telle qu'elle est, comme si je ne faisais rien. */
window.PEUR = (() => {
const { $, ask, perte, raisons, listeR, cap0, coupMontre } = EIN, { Game, from, to, name, promo } = Chess, { crayon, CRAY, retourne } = EIN.outils;
EIN.I.peur = '<path d="M5 20.500V11a7 7 0 0 1 14 0v9.500l-2.400-2-2.300 2-2.300-2-2.300 2-2.300-2z"/><path d="M9.500 10.500v.6M14.500 10.500v.6M10.300 14.800c1-1 2.400-1 3.400 0"/>';
const cle = f => f.split(' ').slice(0, 4).join(' '), CO = new Map(), NOMP = ['', 'pion', 'cavalier', 'fou', 'tour', 'dame', 'roi'], camp = B => B.o.ori || B.ori || 1; let E = null, veut = 0;
/* Einstein vient de conseiller ce coup, dans cette position */
function conseil(f, u) { if (!f || !u) return; const k = cle(f); CO.delete(k); CO.set(k, u); if (CO.size > 40) CO.delete(CO.keys().next().value); }

/* ---------- Je montre le coup. E : { B, f : la position, C : mon camp, M : mon coup d'abord, con : c'est un conseil, a : la pièce que je viens de toucher, k : les traits qu'il y avait } ---------- */
function commencer(B) { quitter(); const g = B.g, C = camp(B), u = g.t === C ? CO.get(cle(g.fen())) : ''; E = { B, f: g.fen(), C, M: u && g.find(u) ? u : '', con: 1, a: -1, k: B.marks }; veut = 0; montrer(); }
function quitter() { const e = E; E = null; if (e && e.B.el.isConnected && e.B.g.fen() === e.f && e.B.marks === e.m) { e.B.marks = e.k || {}; e.B.draw(); } }
function montrer() { const { B, M, a, k } = E, g = B.g, s = M ? coupMontre(g, g.find(M), 1) : { o: [], f: [], x: [] }; if (a >= 0) s.o = [...s.o, [a, g.b[a] * E.C > 0 ? 1 : -1]]; B.marks = E.m = { ...(k && k.k ? { k: k.k } : {}), s }; B.draw(); }
const mot = () => !E ? '' : E.a >= 0 ? `<b>${E.B.g.b[E.a] * E.C > 0 ? 'Ton' : 'Son'} coup.</b> <span class="nopx">Touche la case où ${/^(tour|dame)$/.test(NOMP[Math.abs(E.B.g.b[E.a])]) ? 'elle' : 'il'} va.</span>` : E.M ? `<b>${E.con ? 'Je pars de mon conseil' : 'Tu joues'} : ${LECON.enMots(E.B.g, E.B.g.find(E.M))}.</b> <span class="nopx">Et lui, quel coup te fait peur ? Glisse sa pièce.</span>` : '<b>Quel coup te fait peur ?</b> <span class="nopx">Glisse sa pièce jusqu’à sa case. Ou d’abord la tienne, puis la sienne.</span>';
const dire = t => { const z = $('.nopt'); if (z) z.innerHTML = t; };
function trace(B, a, z) { // un doigt a glissé de a à z, ou il a touché a
  if (!E || E.f !== B.g.fen()) commencer(B); if (E.occ) return; const g = B.g, d = E.a; if (a === z) { // toucher : une pièce, puis sa case
    if (d >= 0 && d !== a && !(g.b[a] * g.b[d] > 0)) { E.a = -1; return aller(d, a); } E.a = g.b[a] && d !== a ? a : -1; montrer(); return dire(mot()); }
  E.a = -1; aller(a, z);
}
function aller(a, z) {
  const { B, C } = E, g = B.g, p = g.b[a]; if (!p) { montrer(); return dire('<b>Pars d’une pièce.</b> Une des siennes, jusqu’à la case qui t’inquiète.'); }
  if (p * C > 0) { const L = g.t === C ? g.moves().filter(m => from(m) === a && to(m) === z) : [], m = L.find(m => promo(m) === 5) || L[0]; if (!m) { montrer(); return dire(g.t === C ? '<b>Ce coup-là, tu ne peux pas le jouer.</b> Essaie encore.' : '<b>C’est à lui de jouer.</b> Montre-moi son coup.'); } E.M = g.uci(m); E.con = 0; montrer(); return dire(mot()); }
  juger(a, z);
}
/* Pourquoi sa pièce ne peut pas aller là */
function impossible(b, a, z, M) {
  const p = b.b[a]; if (!p || p * b.t < 0) return '<b>Cette pièce ne sera plus là.</b> Ton coup vient de la prendre !'; if (b.gen().some(m => from(m) === a && to(m) === z)) return '<b>Il ne peut pas.</b> Ce coup laisserait son roi en échec.'; const o = QUEST.outils.obstacle(b, a, z), n = NOMP[Math.abs(p)];
  const qui = q => { const t = Math.abs(b.b[q]), fe = t === 4 || t === 5; return `${b.b[q] * p < 0 ? fe ? 'Ta' : 'Ton' : fe ? 'Sa' : 'Son'} ${NOMP[t]} ${name(q)}`; };
  if (b.b[z] * p > 0) return '<b>Il ne peut pas.</b> Une de ses pièces est déjà sur cette case.'; if (o && o.s !== undefined) return `<b>Il ne peut pas.</b> ${qui(o.s)} lui barre la route.`;
  return `<b>Il ne peut pas.</b> ${/^(tour|dame)$/.test(n) ? 'Une' : 'Un'} ${n} ne va pas là.${M ? '' : ' Montre-moi un autre coup.'}`;
}

/* ---------- Et si ce coup arrivait ? ---------- */
async function juger(a, z) {
  const { B, C, M } = E, con = E.con, g = new Game(B.g.fen()), f = g.fen(), V = EIN.vue, lui = g.t !== C, pb = !$('.tirm #cp'), moi = E; /* pb : pas une partie, mais un exercice : je ne donne jamais la solution */ if (!lui && !M && g.check()) return dire('<b>Tu es en échec.</b> Trace d’abord ton coup, puis le sien.');
  const b = new Game(M || lui ? f : retourne(g)); if (M) b.make(b.find(M)); const L = b.moves().filter(m => from(m) === a && to(m) === z), r = L.find(m => promo(m) === 5) || L[0]; if (!r) { montrer(); return dire(impossible(b, a, z, M)); }
  const bf = b.fen(), R = b.uci(r), deb = M ? f : bf, U = M ? [M] : [], h = new Game(bf); h.make(h.find(R)); if (B.o.aide) B.o.aide(); moi.occ = 1; dire('<b>Je le joue dans ma tête…</b>'); const vif = () => { if (V === EIN.vue && B.el.isConnected && B.g.fen() === f && E === moi) return true; if (E === moi && V === EIN.vue && B.el.isConnected) { commencer(B); dire('<b>Il vient de jouer.</b> ' + mot()); } return false; }; /* il a joué pendant que je cherchais : on repart de là */
  const fin = h.over(), un = async (s, u, ms, multi = 1) => (await ask({ start: s, u }, { ms, multi, pv: 1 })).list, A1 = fin ? [] : await un(bf, [R], 650); if (!vif()) return; const A2 = lui ? null : await un(f, [], 550, 2); if (!vif()) return; const A0 = await un(bf, [], 400); if (!vif()) return;
  const w = fin ? fin === 'mat' ? -Chess.MATE : 0 : A1[0].v, pv = fin ? [] : A1[0].pv && A1[0].pv.length ? A1[0].pv : [A1[0].uci], vA = A2 && A2[0] ? A2[0].v : A0[0] ? -A0[0].v : w, pts = fin === 'mat' ? -99 : M ? SUITE.solde(g, [M, R, ...pv], C, {}) : SUITE.solde(b, [R, ...pv], C, {}), mal = w < -29000 ? vA > -29000 : w < 29000 && (perte(vA, w) > .09 && w < vA - 70 || pts <= -2 && w < -120);
  /* de quoi remplir les cartes */
  const PH = (t, p, u, plus) => PHR.t(t, { f: p, u: u || '', c: C, ...plus }), W = fin === 'mat' ? [] : raisons(b, R, [R, ...pv], -w, -1).slice(0, 2), J = BRANCHE.joue(b, r).replace(', échec et mat', ''), K = [], X = pv[0] ? h.find(pv[0]) : 0, le = (g, m) => LECON.enMots(g, m).replace(/^(petit|grand) roque/, 'le $1 roque'), va = [...U, R];
  K.push({ n: 'Ta peur', f: deb, u: va, t: `${M ? `Tu joues ${le(g, g.find(M))}.<br>` : ''}${PH(`<b>${M ? 'Et là' : 'Ta peur'}${M ? ', ' : ' : '}il ${J}.</b>${W.length ? ' ' + cap0(listeR(W)) + '.' : ''}`, bf, R, { l: pv })}`, h: 'pense' });
  const reponse = (av, n = 'Ta réponse') => { const t = raisons(h, pv[0], pv, w, 1).slice(0, 2); return { n, f: deb, u: va, s: coupMontre(h, X, 1), t: PH(`<b>${av} ${le(h, X)}.</b>${t.length ? ' ' + cap0(listeR(t)) + '.' : ''}`, h.fen(), pv[0], { av: 1 }), h: 'joie' }; };
  if (!mal) {
    if (fin) K.push({ n: 'Au bout', f: deb, u: va, t: '<b>La partie serait nulle.</b> Personne ne gagne.', h: 'pense' });
    else {
      K.push(reponse('Pas de panique ! Tu réponds')); const p1 = n => `${n} point${n > 1 ? 's' : ''}`;
      K.push({ n: 'Au bout', f: deb, u: [...va, pv[0]], h: pts > 0 || w > 29000 ? 'fou' : 'joie', t: `<b>Et au bout du compte ?</b> ${w > 29000 ? 'C’est lui qui se fait mater ! Ce coup-là, espère-le.' : pts > 0 ? `C’est toi qui gagnes ${p1(pts)}. Ce coup serait un cadeau !` : pts < 0 ? w > -60 ? `Il gagne ${p1(-pts)}, mais tes pièces sont mieux placées : tu n’es pas plus mal.` : `Il gagne ${p1(-pts)}. Ta position était déjà difficile, et ce coup n’y change pas grand-chose.` : lui || M ? 'Personne ne perd de pièce. Il fait du bruit, rien de plus.' : 'Personne ne perd de pièce. Tu n’as pas besoin de t’en occuper maintenant : joue ton idée.'}` });
      const y = A0[0], s = y && y.uci !== R && y.uci.slice(0, 4) !== R.slice(0, 4) && w - -y.v > 90 && w < 29000 ? b.find(y.uci) : 0; if (s && !pb) { const t = raisons(b, y.uci, y.pv || [y.uci], y.v, -1).slice(0, 2), Y = y.pv && y.pv.length ? y.pv : [y.uci], cher = (M ? SUITE.solde(g, [M, ...Y], C, {}) : SUITE.solde(b, Y, C, {})) < 0; K.push({ n: cher ? 'Méfie-toi' : 'Son bon coup', f: deb, u: U, s: { o: [[from(s), -1]], f: [[from(s), to(s), -1, 0, 'coup']], x: [] }, t: PH(`<b>${cher ? 'Par contre, méfie-toi de celui-ci' : 'S’il joue bien, il choisira plutôt celui-ci'} : il ${BRANCHE.joue(b, s)}.</b>${t.length ? ' ' + cap0(listeR(t)) + '.' : ''}`, bf, '', {}), h: cher ? 'severe' : 'pense' }); }
    }
  } else {
    const c = fin === 'mat' ? '' : SUITE.parts(bf, R, pv, { c: C, vj: -w })[1]; K.push({ n: 'Le danger', f: deb, u: va, t: PH(fin === 'mat' ? '<b>Tu as raison de te méfier : c’est échec et mat !</b> Ton roi n’a plus une seule case sûre.' : `<b>Tu as raison de te méfier.</b> ${c ? cap0(c) + '.' : ''}`, bf, R, { l: pv }), h: 'severe' });
    if (lui) { if (X) K.push(reponse('S’il le voit, réponds')); }
    else if (pb) K.push({ n: 'À toi', f: f, u: [], t: `<b>${M ? 'Ton coup ne l’empêche pas.' : 'Voilà ce qu’il prépare.'}</b> À toi de trouver comment l’en empêcher.`, h: 'pense' });
    else if (A2 && A2[0] && A2[0].uci !== M) {
      const N = A2[0], m = g.find(N.uci), t = raisons(g, N.uci, N.pv || [N.uci], N.v, 1).slice(0, 2), h2 = new Game(f); h2.make(h2.find(N.uci)); const L2 = h2.over() ? [] : h2.moves().filter(m => from(m) === a && to(m) === z), r2 = L2.find(m => promo(m) === 5) || L2[0]; conseil(f, N.uci);
      K.push({ n: 'L’empêcher', f, u: [], s: coupMontre(g, m, 1), t: PH(`<b>${M ? 'Alors joue plutôt' : 'Pour l’empêcher, joue'} ${le(g, m)}.</b>${t.length ? ' ' + cap0(listeR(t)) + '.' : ''}`, f, N.uci, { av: 1 }), h: 'joie' });
      if (!r2) K.push({ n: 'Et après ?', f, u: [N.uci], t: '<b>Et maintenant ?</b> Son coup n’est plus possible.', h: 'fou' });
      else { const u2 = h2.uci(r2), q = new Game(h2.fen()); q.make(q.find(u2)); const A3 = q.over() ? [] : await un(f, [N.uci, u2], 450); if (!vif()) return; if (A3[0]) { const x = q.find(A3[0].uci), t2 = raisons(q, A3[0].uci, A3[0].pv || [A3[0].uci], A3[0].v, 1).slice(0, 2); K.push({ n: 'S’il insiste', f, u: [N.uci, u2], s: coupMontre(q, x, 1), t: PH(`<b>Et s’il le joue quand même ?</b> Tu réponds ${le(q, x)}.${t2.length ? ' ' + cap0(listeR(t2)) + '.' : ''}`, q.fen(), A3[0].uci, { av: 1 }), h: 'joie' }); } }
    } else if (X) K.push(reponse('Ta meilleure réponse :'));
  }
  quitter(); crayon(0); SUITE.cartes(B, deb, K, { c: C, fin: 'J’ai compris', passer: 'Fermer', encore: ['Un autre coup', () => ouvrir(B)], liens: pv.length > 1 ? [['Voir la suite', () => SUITE.film(B, deb, [...va, ...pv], { c: C, v: w, fin: 'Fermer' })]] : null });
}
/* Ouvrir mes notes, directement sur cet outil */
function ouvrir(B) { if (CRAY.on) crayon(0); CRAY.c = 'j'; veut = 1; crayon(1); }
return { conseil, commencer, quitter, trace, mot, ouvrir, juger: (B, a, z, M) => { E = { B, f: B.g.fen(), C: camp(B), M: M || '', con: 0, a: -1 }; return juger(a, z); }, get en() { return E; }, get veut() { return veut; } };
})();
