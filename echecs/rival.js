/* Des adversaires qui se trompent comme des humains : ils ne jouent pas au hasard. Ils oublient de regarder ta réponse,
   ils laissent passer une occasion, ils préfèrent les coups qui sautent aux yeux. Plus ils sont forts, plus c'est rare. */
(function (root) {
const C = typeof Chess !== 'undefined' ? Chess : require('./engine.js'), { from, to, flag, promo, name } = C;
const VAL = [0, 100, 300, 320, 500, 900, 2000];
/* [Elo, profondeur, hésitation (centipions), part de coups joués sans regarder la réponse, part d'occasions manquées, oublie même la case d'arrivée] */
const H = [[400, 1, 218, .66, .885, .775], [600, 1, 156, .365, .68, .42], [800, 1, 116, .205, .48, .184], [1000, 2, 88, .115, .33, .06], [1200, 2, 58, .056, .19, .01], [1400, 3, 42, .032, .12, 0], [1600, 4, 28, .018, .07, 0], [1800, 5, 17, .009, .035, 0], [2000, 6, 6, .003, .012, 0], [2200, 40, 0, 0, 0, 0]];
function reglage(e, R = Math.random) { // entre deux paliers, on glisse de l'un à l'autre
  e = Math.max(H[0][0], Math.min(H[H.length - 1][0], e)); let i = 0; while (i < H.length - 2 && H[i + 1][0] <= e) i++; const a = H[i], b = H[i + 1], t = (e - a[0]) / (b[0] - a[0]), m = k => a[k] + (b[k] - a[k]) * t, p = R() < t ? b[1] : a[1];
  return { e, prof: p, flou: m(2), oubli: m(3), rate: m(4), aveugle: m(5), multi: m(2) ? p > 3 ? 8 : 60 : 1 };
}
const rg = (c, s) => c > 0 ? s >> 4 : 7 - (s >> 4);
function reprise(g, z) { // ce que le camp au trait gagne en prenant en z, reprises comprises
  const v = VAL[Math.abs(g.b[z])]; if (!v || v > 1500) return 0; let L = null; for (const m of g.moves()) if (to(m) === z && (!L || VAL[Math.abs(g.b[from(m)])] < VAL[Math.abs(g.b[from(L)])])) L = m; if (!L) return 0; g.make(L); const r = v - reprise(g, z); g.undo(); return Math.max(0, r);
}
/* Ce qui attire l'oeil : prises, échecs, pièces qui sortent… et, selon son caractère, ce que ce loup préfère */
function attrait(g, m, st) {
  const c = g.t, a = from(m), z = to(m), p = Math.abs(g.b[a]), q = flag(m) === 1 ? 1 : Math.abs(g.b[z]), f = z & 7, n = g.full, k = g.k[c > 0 ? 1 : 0], pres = s => Math.max(Math.abs((s & 7) - (k & 7)), Math.abs((s >> 4) - (k >> 4))); let x = 0;
  g.make(m); const ech = g.check(); g.undo();
  if (q) { x += 25 + (st.prise || 0); if (st.troc && Math.abs(VAL[q] - VAL[p]) < 60) x += st.troc; } if (ech) x += 25 + (st.echec || 0); if (flag(m) === 2) x += 60; if (promo(m)) x += 200;
  if ((p === 2 || p === 3) && rg(c, a) === 0 && n < 16) x += 35; if (p === 1) { if (f > 2 && f < 5 && n < 10) x += 25; else if ((f < 1 || f > 6) && n < 14) x -= 15; x += st.pion || 0; }
  if (p === 5 && n < 9 && !q) x += st.dame || -30; if (p === 4 && n < 12 && !q) x -= 25; if (p === 6 && flag(m) !== 2 && g.b.some(y => Math.abs(y) === 5)) x -= 50; if (p > 1 && !q && rg(c, z) < rg(c, a)) x -= 15;
  if (st.roi && p > 1 && p < 6 && pres(z) < pres(a) && pres(z) < 4) x += st.roi; return x;
}
/* L : les coups classés par le moteur [{uci, v}] ; der : la case où une pièce vient d'être prise */
function choisir(g, L, r, st = {}, der = -1, R = Math.random) {
  const M = L.map(x => { const m = g.find(x.uci); return m ? { u: x.uci, v: x.v, m, q: flag(m) === 1 ? 1 : Math.abs(g.b[to(m)]) } : null; }).filter(Boolean); if (M.length < 2 || !r.flou) return M.length ? M[0].u : null;
  const vu = x => x.v >= C.MATE - 2 ? r.e > 850 : to(x.m) === der || x.q > 1 && !g.att(to(x.m), -g.t); // mat en un, reprise, pièce sans défense : ça se voit
  const top = M[0]; if (M[0].v - M[1].v > 130 && R() < r.rate * (vu(M[0]) ? .3 : 1)) M.shift(); // il passe à côté de l'occasion
  const haut = M[0].v, mou = r.e < 1400 ? .5 : .25; let b = -1e9, x = M[0];
  if (R() < r.oubli) { // il joue ce qui lui plaît, sans se demander ce que tu vas répondre
    const seuil = Math.max(260, 2100 - 1.35 * r.e), voit = R() >= r.aveugle;
    for (const y of M) { if (haut - y.v > seuil && !(y.v < -29000 && r.e < 1100)) continue; let s = VAL[y.q] + 1.4 * attrait(g, y.m, st) + R() * 70; if (voit) { g.make(y.m); s -= reprise(g, to(y.m)); g.undo(); } if (s > b) { b = s; x = y; } } return x.u;
  }
  for (const y of M) { if (haut - y.v > 60 + r.flou * 2) continue; const s = y.v + mou * attrait(g, y.m, st) + R() * r.flou; if (s > b) { b = s; x = y; } } return x.u;
}
const api = { H, reglage, choisir, attrait, reprise };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.RIVAL = api;
})(this);
