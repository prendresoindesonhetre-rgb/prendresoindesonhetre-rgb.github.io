/* Un sacrifice expliqué de A à Z : ce qui est donné, ce qui arrive s'il le prend, s'il refuse, et pourquoi ça marche. */
window.SACR = (() => {
const { ask, nc, cap0, liste, PTS, cases, bilanMat, eclat, echange } = EIN, { Game, from, to, flag, promo, name, MATE } = Chess, { cloues, vise } = EIN.outils;
const NOM = ['', 'pion', 'cavalier', 'fou', 'tour', 'dame', 'roi'], F = p => p === 4 || p === 5, lela = p => F(p) ? 'la' : 'le', pts = n => `${n} point${n > 1 ? 's' : ''}`, sg = Math.sign, ab = Math.abs;
const est = (g0, u) => { const m = g0.find(u); return !!m && eclat(g0, u); };
/* La pièce donnée : celle qui vient de bouger, sinon la plus chère laissée en prise */
function donnee(g0, m, g1) { const z = to(m), c = g0.t, pr = flag(m) === 1 ? 1 : PTS[ab(g0.b[z])]; if (ab(g1.b[z]) < 6 && PTS[ab(g1.b[z])] - pr > 1 && echange(g1, z) > pr) return z; const L = cases(s => s !== z && g1.b[s] * c > 1 && ab(g1.b[s]) < 6 && echange(g1, s) - pr > 1).sort((a, b) => echange(g1, b) - echange(g1, a)); return L.length ? L[0] : -1; }
const garde = (g, s, z) => { const h = new Game(g.fen()), c = sg(g.b[s]); if (s === z || !c) return false; h.b[z] = -c; h.t = c; h.e = -1; return h.gen().some(m => from(m) === s && to(m) === z); }; // la pièce en s surveille-t-elle z ?
const chemin = (a, z) => { const f = (z & 7) - (a & 7), r = (z >> 4) - (a >> 4), L = []; if (f && r && ab(f) !== ab(r)) return L; const d = sg(f) + 16 * sg(r); for (let s = a + d; s !== z; s += d) L.push(s); return L; }, ligne = (a, z) => (a & 7) === (z & 7) ? `la colonne ${'abcdefgh'[a & 7]}` : a >> 4 === z >> 4 ? `la ${(a >> 4) + 1}${a >> 4 ? 'e' : 're'} rangée` : 'la diagonale';
/* Ce qui compense quand les points ne reviennent pas : l'état de son roi et de ses pièces. c : le camp qui a donné */
function compense(g, c, E, moi, pv) {
  const R = [], k = cases(s => g.b[s] === -6 * c)[0], f = k & 7, r = c > 0 ? k >> 4 : 7 - (k >> 4), son = moi ? 'son' : 'ton', D = [-17, -16, -15, -1, 1, 15, 16, 17].map(d => k + d).filter(s => !(s & 136)); // r : 7 quand le roi est chez lui
  const att = cases(s => g.b[s] * c > 1 && ab(g.b[s]) < 6 && [k, ...D].some(q => garde(g, s, q))).length, def = cases(s => g.b[s] * c < -1 && ab(g.b[s]) < 6 && D.some(q => garde(g, s, q) || q === s)).length;
  const home = (q, S) => S.filter(([s, p]) => g.b[s] === q * p).length, L = o => [[1, 2], [6, 2], [2, 3], [5, 3]].map(([x, p]) => [x + 16 * o, p]), hE = home(-c, L(c > 0 ? 7 : 0)), hM = home(c, L(c > 0 ? 0 : 7));
  if (r === 7 && f > 1 && f < 6 && matos(g) > 24) R.push(`${son} roi est resté au centre`); else if (r < 6) R.push(`${son} roi est sorti de sa cachette`);
  if (hE - hM > 1) R.push(moi ? `${hE} de ses pièces ne sont pas encore sorties` : `${hE} de tes pièces ne sont pas encore sorties`);
  if (att > 1 && att > def) R.push(`${att} pièces attaquent ${son} roi, et ${def ? def + ' seulement ' + (def > 1 ? 'le défendent' : 'le défend') : 'aucune ne le défend'}`);
  const P = D.filter(s => g.b[s] === -c).length; if (matos(g) > 16 && P < 2 && !(r === 7 && f > 1 && f < 6)) R.push(P ? `${son} roi n’a plus qu’un pion près de lui` : `${son} roi n’a plus aucun pion près de lui`);
  { const q = new Game(g.fen()); let n = 0, i = 0; for (const u of (pv || []).slice(0, 7)) { const m = q.find(u); if (!m) break; q.make(m); if (!(i++ % 2) && q.check()) n++; } if (n > 2) R.push(moi ? 'tes échecs s’enchaînent sans lui laisser le temps de souffler' : 'ses échecs s’enchaînent sans te laisser le temps de souffler'); }
  const pp = cases(s => g.b[s] === c && (c > 0 ? s >> 4 : 7 - (s >> 4)) > 4 && !cases(q => g.b[q] === -c && Math.abs((q & 7) - (s & 7)) < 2 && (c > 0 ? q >> 4 > s >> 4 : q >> 4 < s >> 4)).length); if (pp.length) R.push(`${moi ? 'ton' : 'son'} pion ${name(pp[0])} est tout près de devenir une dame`);
  const cl = cloues(g, -c); if (cl.length) R.push(`${moi ? F(ab(g.b[cl[0]])) ? 'sa' : 'son' : F(ab(g.b[cl[0]])) ? 'ta' : 'ton'} ${NOM[ab(g.b[cl[0]])]} ${name(cl[0])} est cloué${F(ab(g.b[cl[0]])) ? 'e' : ''}`);
  return R.slice(0, 3);
}
const matos = EIN.matos;
/* g0 : la position avant, u : le coup, suite : ce que l'ordinateur prévoit ensuite, v : l'évaluation pour celui qui donne, c : mon camp, sure : la suite est celle d'un problème */
async function voir(g0, u, suite, v, c, sure) {
  const m = g0.find(u), C = g0.t, moi = C === c, fen = g0.fen(), g1 = new Game(fen); if (!m || v < -60) return null; g1.make(g1.find(u)); if (g1.over()) return null; const z = donnee(g0, m, g1); if (z < 0) return null;
  const M = p => moi ? (F(p) ? 'ta ' : 'ton ') + NOM[p] : (F(p) ? 'sa ' : 'son ') + NOM[p], E = p => moi ? (F(p) ? 'sa ' : 'son ') + NOM[p] : (F(p) ? 'ta ' : 'ton ') + NOM[p], p0 = ab(g1.b[z]), ici = z === to(m), pr = flag(m) === 1 ? 1 : ab(g0.b[to(m)]), prv = PTS[pr] || 0;
  const mot = (g, x, qui) => { const p = ab(g.b[from(x)]), q = flag(x) === 1 ? 1 : ab(g.b[to(x)]), h = new Game(g.fen()); h.make(h.find(g.uci(x))); const N = qui ? M : E, A = qui ? E : M, e = h.over() === 'mat' ? ' : échec et mat' : h.check() ? ', échec' : ''; return flag(x) === 2 ? `${qui === moi ? 'tu roques' : 'il roque'}${e}` : `${N(p)} ${q ? `prend ${A(q)} en` : 'va en'} ${name(to(x))}${promo(x) ? ` et devient une ${promo(x) === 5 ? 'dame' : NOM[promo(x)]}`.replace('une cavalier', 'un cavalier').replace('une fou', 'un fou') : ''}${e}`; };
  let X = g1.moves().filter(x => to(x) === z); if (!X.length) return null; const tous = g1.moves().length, su = sure && suite[0] && X.find(x => g1.uci(x) === suite[0]); if (su) X = [su]; else X = X.sort((a, b) => PTS[ab(g1.b[from(a)])] - PTS[ab(g1.b[from(b)])]).filter((x, i, L) => i < 4 && L.findIndex(y => from(y) === from(x)) === i);
  let b = null; for (const x of X) { const w = g1.uci(x), g2 = new Game(g1.fen()); g2.make(g2.find(w)); let r; if (g2.over()) r = { v: 0, pv: [] }; else { r = (await ask({ start: fen, u: [u, w] }, { ms: X.length > 1 ? 260 : 420, pv: 1 })).list[0]; if (!r) return null; } if (!b || r.v < b.v) b = { x, w, v: r.v, pv: r.pv || [r.uci], g: g2 }; }
  if (su && suite[1] && b.pv[0] !== suite[1] && b.v < 29000) b.pv = suite.slice(1); const g2 = b.g, m2 = b.pv[0] && g2.find(b.pv[0]); if (!m2 || b.v < -60) return null;
  const net = bilanMat(g2, b.pv), tot = prv - PTS[p0] + net, k = ab(g1.b[from(b.x)]), s0 = from(b.x), le = lela(p0), T = [];
  /* 1. ce qui est donné */
  T.push(ici ? `<b>${moi ? 'Tu donnes' : 'Il donne'} ${M(p0)}</b> (${pts(PTS[p0])})${prv ? ` contre ${E(pr)}` : ''}.` : `<b>${moi ? 'Tu laisses' : 'Il laisse'} ${M(p0)} en prise</b>, exprès${prv ? `, et ${moi ? 'tu prends' : 'il prend'} ${E(pr)}` : ''}.`);
  /* 2. s'il la prend */
  const force = X.length && g1.moves().every(x => to(x) === z), si = force ? moi ? `Il est obligé de ${le} prendre.` : `Tu es obligé de ${le} prendre.` : moi ? `S’il ${le} prend :` : `Si tu ${le} prends :`, joue = mot(g2, m2, true); let N = b.v > 29000 ? Math.ceil((MATE - b.v) / 2) : 0, comp = []; if (N > 6) N = 0;
  if (N) T.push(`${si} ${force ? cap0(joue) : joue}${N > 1 ? `, et c’est mat en ${N} coups` : ''}.`);
  else {
    const g = new Game(g2.fen()); let gros = 0, gz = 0, i = 0, d = 0, best = 0; for (const w of b.pv) { const x = g.find(w); if (!x) break; const q = flag(x) === 1 ? 1 : ab(g.b[to(x)]); if (g.t === C && PTS[q] > PTS[gros] && q < 6) { gros = q; gz = i; } g.make(x); i++; if (i > 9) break; }
    const plus = gros && gz && PTS[gros] > 2 && tot > -2 ? `, puis ${moi ? 'tu gagnes' : 'il gagne'} ${E(gros)}` : ''; T.push(`${si} ${force ? cap0(joue) : joue}${plus}.`);
    if (tot > 0) T.push(`Au bout, ${moi ? 'tu as' : 'il a'} <b>${pts(tot)} de plus</b>.`); else { comp = compense(g2, C, E, moi, b.pv); T.push(tot ? `Il ${moi ? 'te' : 'lui'} manque ${pts(-tot)}, mais ${comp.length ? `${liste(comp)}.` : `${moi ? 'tes' : 'ses'} pièces sont bien mieux placées, et la suite ${moi ? 'te' : 'lui'} donne l’avantage.`} ${b.v > 150 ? 'Ça vaut plus que la pièce.' : 'Ça vaut bien la pièce.'}` : `${moi ? 'Tu récupères' : 'Il récupère'} tous ${moi ? 'tes' : 'ses'} points${comp.length ? `. En plus, ${liste(comp.slice(0, 2))}` : ''}.`); }
  }
  /* 3. pourquoi ça marche : ce que la prise a changé */
  const a2 = from(m2), z2 = to(m2), glisse = [3, 4, 5].includes(ab(g2.b[a2])) ? chemin(a2, z2) : []; let p = '';
  if (k === 6) { const h = new Game(g2.fen()); h.make(h.find(b.pv[0])); const cib = vise(h, z2).filter(s => ab(h.b[s]) < 6); p = h.check() && cib.length && h.over() !== 'mat' ? `${moi ? 'Son' : 'Ton'} roi est attiré en ${name(z)}, juste là où ${M(ab(g2.b[a2]))} l’attaque en même temps que ${E(ab(h.b[cib[0]]))}.` : promo(m2) || ab(g2.b[a2]) === 1 && !h.check() ? `L’idée : éloigner ${moi ? 'son' : 'ton'} roi ${moi ? 'de ton' : 'de son'} pion.` : `L’idée : attirer ${moi ? 'son' : 'ton'} roi en ${name(z)}.`; }
  else if (z2 !== z && garde(g1, s0, z2) && !garde(g2, z, z2)) p = `L’idée : en prenant, ${E(k)} ne garde plus ${name(z2)}.`;
  else if (glisse.includes(from(m)) && ici) p = `L’idée : libérer ${ligne(a2, z2)} pour ${M(ab(g2.b[a2]))}.`;
  else if (glisse.includes(s0)) p = `L’idée : en prenant, ${E(k)} ouvre ${ligne(a2, z2)} à ${M(ab(g2.b[a2]))}.`;
  if (p) T.push(p);
  /* 4. et s'il refuse */
  const r0 = suite[0] && g1.find(suite[0]); if (r0 && to(r0) !== z && !force) { const n = bilanMat(g0, [u, ...suite]); T.push(v > 29000 ? `S${moi ? '’il' : 'i tu'} refuse${moi ? '' : 's'}, c’est mat quand même.` : n > 0 ? `S${moi ? '’il' : 'i tu'} refuse${moi ? '' : 's'}, ${moi ? 'tu gagnes' : 'il gagne'} quand même ${pts(n)}.` : `S${moi ? '’il' : 'i tu'} refuse${moi ? '' : 's'}, ${M(p0)} reste là et la menace aussi.`); }
  const q = moi ? 1 : -1; return { t: T.join(' '), s: { o: [[z, q], [s0, -q]], f: [[s0, z, -q, 0], [a2, z2, q, 1]], x: [] }, l: [u, b.w, ...b.pv], v: b.v, mat: N, tot };
}
return { est, voir };
})();
