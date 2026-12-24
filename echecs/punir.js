/* « Comment le punir ? » : l'adversaire vient de se tromper.
   Premier toucher : ce que son coup a laissé de fragile s'allume, et je cherche encore. Deuxième : le coup, pourquoi, et la suite sur l'échiquier. */
window.PUNIR = (() => {
const { Game, from, to, name } = Chess, { ic, prof, ask, cap0, nc, liste, coupMontre } = EIN, { attq } = EIN.outils, VAL = [0, 1, 3, 3, 5, 9, 99], son = (g, s) => `${SUITE.SON[Math.abs(g.b[s])]} ${name(s)}`, ton = (g, s) => `${SUITE.TON[Math.abs(g.b[s])]} ${name(s)}`, F = p => p === 4 || p === 5;
let A = null, no = 0;
/* A : { B, C, ok() toujours au même endroit, h() la position avant son coup, g() maintenant, e() son coup jugé, u(), best(), franc() une confirmation est-elle nécessaire ?, aide(), k() les icônes, poser(bouton) } */
const pilule = (t, k) => ` <button class="exq pun" type="button" data-pun="${k}">${ic('cible')}${t}</button>`;
function bouton(a) { A = a; return pilule('Comment le punir ?', 1); }
document.addEventListener('click', e => { const b = e.target.closest('.pun'); if (b && A) (b.dataset.pun === '1' ? montrer : donner)(A); });
/* Ce qui cloche chez lui : { t : la phrase, o : les pièces à entourer, f : les flèches }. On dit où regarder et ce qu'il faut chercher, jamais le coup */
const but0 = (g, l, v) => { /* le but du bon coup, sans le nommer : « attaquer son cavalier g4 » */
  const R = EIN.raisons(g, l[0], l, v, 1).filter(x => !/^il (gagne|prend|reprend)|^la suite|mat /.test(x)), t = R.map(x => SUITE.fallait(x)).find(Boolean); return t ? t.replace(/\s*:\s.*$/, '').replace(/[.\s]+$/, '') : '';
};
function faiblesse(g, x, C) {
  const l = x.pv && x.pv.length ? x.pv : [x.uci], v = x.v, m = g.find(l[0]), a0 = from(m), z0 = to(m), T = window.Themes ? Themes.confirme(g.fen(), l) : '', M = window.Themes ? Themes.motif(g.fen(), l[0]) : null, roi = g.k[C > 0 ? 1 : 0], gain = EIN.bilanMat(g, l), pris = SUITE.lire.pris(g, m), h = new Game(g.fen()); h.make(h.find(l[0]));
  if (v > 29000) { const n = Math.ceil((Chess.MATE - v) / 2); return { t: `${n > 1 ? `Son roi ${name(roi)} peut être mat en ${n} coups.` : `Son roi ${name(roi)} peut être mat tout de suite.`} Regarde tous tes échecs, l’un après l’autre.`, o: [[roi, -1]], f: [] }; }
  const le = s => F(Math.abs(g.b[s])) ? 'la' : 'le', il = s => F(Math.abs(g.b[s])) ? 'elle' : 'il', acc = s => F(Math.abs(g.b[s])) ? 'e' : '', mot = { Fourchette: 'Une seule de tes pièces peut en attaquer deux à la fois', Clouage: 'Une de ses pièces peut être clouée', Enfilade: 'Deux de ses pièces sont sur la même ligne', Découverte: 'Une de tes pièces peut s’écarter et en démasquer une autre' }[T], CB = M ? [...new Set(M.cib)].filter(s => g.b[s] * C < 0) : [];
  /* le bon coup prend quelque chose */
  if (g.b[pris] * C < 0) {
    const s = pris, p = Math.abs(g.b[s]), a = attq(g, s, C), d = attq(g, s, -C), pt = a.find(q => VAL[Math.abs(g.b[q])] < VAL[p]);
    if (!d.length) return { t: `Regarde ${son(g, s)}. ${cap0(ton(g, a[0]))} ${le(s)[0]}’attaque, et rien ne ${le(s)} protège.`, o: [[s, -1], [a[0], 1]], f: [[a[0], s, 1, 0, 'att']] };
    if (pt !== undefined) return { t: `Regarde ${son(g, s)}. ${cap0(ton(g, pt))} l’attaque, et vaut moins cher : l’échange est pour toi.`, o: [[s, -1], [pt, 1]], f: [[pt, s, 1, 0, 'att']] };
    if (mot && CB.length) return { t: `${mot}. Regarde ${liste(CB.slice(0, 2).map(q => son(g, q)))}.`, o: CB.slice(0, 2).map(q => [q, -1]), f: [] };
    if (a.length > d.length) return { t: `Regarde ${son(g, s)}. Tu l’attaques ${a.length} fois, et ${il(s)} n’est protégé${acc(s)} que ${d.length} fois.`, o: [[s, -1], ...a.slice(0, 3).map(q => [q, 1])], f: a.slice(0, 3).map(q => [q, s, 1, 0, 'att']) };
    return { t: `Regarde ${son(g, s)}. Tu peux ${le(s)} prendre : imagine ce qui se passe juste après.`, o: [[s, -1]], f: [] };
  }
  if (mot && CB.length) return { t: `${mot}. Regarde ${liste(CB.slice(0, 2).map(q => son(g, q)))}.`, o: CB.slice(0, 2).map(q => [q, -1]), f: [] };
  /* il attaque une pièce, ou prépare un gain */
  const V = EIN.outils.vise(h, z0).filter(q => Math.abs(h.b[q]) < 6 && g.b[q] === h.b[q]), B = gain > 1 ? SUITE.cible(g, l) : null, s = V.length ? V[0] : B && g.b[B.s] * C < 0 ? B.s : -1;
  if (h.check()) return { t: `Commence par regarder tes échecs : l’un d’eux l’oblige à répondre.`, o: [[roi, -1]], f: [] };
  if (V.length) { const d = attq(g, s, -C); return { t: `Regarde ${son(g, s)}. ${d.length ? `${cap0(il(s))} est protégé${acc(s)}, mais une pièce moins chère peut ${le(s)[0]}’attaquer.` : `Rien ne ${le(s)} protège.`} Quel coup l’attaque tout de suite ?`, o: [[s, -1]], f: [] }; }
  const w = but0(g, l, v); if (s >= 0) return { t: `La pièce à gagner, c’est ${son(g, s)}. ${w ? `Prépare-le : cherche un coup pour ${w}.` : 'Quel coup le prépare ?'}`, o: [[s, -1]], f: [] };
  return { t: w ? `${/sécurité|abri|^(protéger|sauver|parer|empêcher|interdire)/.test(w) ? 'Rien à prendre tout de suite. Profites-en pour te mettre bien' : 'Rien à prendre tout de suite, mais tu peux gagner du terrain'}. Cherche un coup pour ${w}.` : 'Rien à prendre tout de suite. Quelle est ta pièce la moins utile ? Donne-lui une meilleure place.', o: [], f: [] };
}
/* Les meilleurs coups arrivent peut-être encore */
async function attendre(a) { const n = ++no; for (let i = 0; i < 40; i++) { if (n !== no || !a.ok()) return null; const L = a.best(); if (L && L.length) return L[0]; if (!i) prof('Je regarde comment en profiter…', 'pense'); await EIN.attendre(150); } return null; }
async function montrer(a) {
  if (!a.ok()) return; const x = await attendre(a); if (!x) return; const g = a.g(), h = a.h(), e = a.e(), u = a.u(), C = a.C;
  const p = SUITE.parts(h.fen(), u, e.rl || [], { c: C, faute: 1, vj: -(e.rv || 0), b: e.bl, bv: e.bv, peut: 1 })[0].replace(/\.? ?Il valait mieux [^]*$/, '').replace(/[.\s]+$/, ''), vague = /^(?:il ne menace rien|il y avait|il rapporte|il laisse passer)|pas le plus utile/.test(p), W = faiblesse(g, x, C), K = { f: h.fen(), u, l: [x.uci], c: C };
  const S0 = window.SIGNES && !vague ? SIGNES.lire(h, h.find(u), EIN.mots(p), C, { l: x.pv || [x.uci] }) : { o: [], f: [], x: [], q: [] }, S1 = window.SIGNES ? SIGNES.lire(g, 0, EIN.mots(W.t), C) : { o: [], f: [], x: [], q: [] }, O = new Map([...S0.o, ...S1.o, ...W.o]), FL = W.f.slice(); for (const y of [...S1.f, ...S0.f]) if (!FL.some(q => q[0] === y[0] && q[1] === y[1])) FL.push(y);
  a.B.marks = { s: { o: [...O], f: FL, x: [...(S0.x || []), ...(S1.x || [])], q: S1.q || [] }, k: a.k() }; a.B.draw(); A = a;
  prof(`${vague ? '' : `<b>Son erreur :</b> ${window.PHR ? PHR.t(cap0(p) + '.', K) : cap0(p) + '.'}<br>`}<b>Comment le punir :</b> ${W.t}<br><b>Cherche le coup.</b>${pilule('Montre-moi le coup', 2)}`, 'joie');
}
async function donner(a) {
  if (!a.ok() || a.franc()) return; const x = await attendre(a); if (!x) return; a.aide(); const g = a.g(), l = x.pv && x.pv.length ? x.pv : [x.uci], m = g.find(l[0]), C = a.C; if (!m) return;
  a.B.marks = { s: coupMontre(g, m, 1), k: a.k() }; a.B.sel = from(m); a.B.draw(); prof(`<b>Le coup : ${nc(g.san(m, 1))}.</b><br>${SUITE.explique(g.fen(), l[0], l.slice(1), { c: C, vj: x.v })}<br><b>À toi de le jouer.</b>`, 'joie'); a.poser(SUITE.bouton(a.B, g.fen(), l, { c: C, v: x.v }));
}
return { bouton, faiblesse, get A() { return A; } };
})();
