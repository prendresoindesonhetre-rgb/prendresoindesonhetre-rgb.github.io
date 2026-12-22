/* Reconnaît la tactique contenue dans un coup. Utilisé par la page, par les tests et par le générateur. */
(function (root) {
'use strict';
const C = typeof module !== 'undefined' && module.exports ? require('./engine.js') : root.Chess, { Game, from, to, promo, sqOf } = C;
const V = [0, 1, 3, 3, 5, 9, 50], RAYS = [-17, -15, 15, 17, -16, -1, 1, 16], diag = d => Math.abs(d) === 15 || Math.abs(d) === 17;
/* Pièces du camp adverse alignées derrière la pièce glissante en q : [[devant, derrière], …] */
function alignes(g, q) {
  const o = [], p = Math.abs(g.b[q]), c = Math.sign(g.b[q]); if (p < 3 || p > 5) return o;
  for (const d of RAYS) { if (p === 3 && !diag(d) || p === 4 && diag(d)) continue; let f = -1; for (let s = q + d; !(s & 136); s += d) { const v = g.b[s]; if (!v) continue; if (v * c > 0) break; if (f < 0) f = s; else { o.push([f, s]); break; } } }
  return o;
}
function motif(fen, u) { // { th, cib : cases visées }
  const g = new Game(fen), m = g.find(u); if (!m) return null; const a = from(m), q = to(m), c = g.t; if (promo(m)) return { th: 'Promotion', cib: [q] };
  const prises = () => { const h = new Game(g.fen()); h.t = c; h.e = -1; return h.gen(true); }, avant = new Set(prises().map(x => from(x) * 128 + to(x)));
  g.make(m); const cib = [], dec = [];
  for (const x of prises()) { const f = from(x), t = to(x), b = Math.abs(g.b[t]); if (b < 2) continue; if (!(b === 6 || V[b] > V[Math.abs(g.b[f])] || !g.att(t, -c))) continue; if (f === q) { if (!cib.includes(t)) cib.push(t); } else if (!avant.has(f * 128 + t) && !dec.includes(t)) dec.push(t); }
  if (dec.length) return { th: 'Découverte', cib: [...new Set([...dec, ...cib])] };
  for (const [f, w] of alignes(g, q)) {
    const F = Math.abs(g.b[f]), W = Math.abs(g.b[w]); if (F < 2 || W < 2) continue;
    if (V[W] > V[F] && F !== 6) { if (cib.length < 2) return { th: 'Clouage', cib: [f, w] }; } else if (V[F] > V[W] && (F === 6 || V[F] > V[Math.abs(g.b[q])])) return { th: 'Enfilade', cib: [f, w] };
  }
  if (cib.length > 1) return { th: 'Fourchette', cib };
  return { th: 'Combinaison', cib };
}
/* La suite confirme-t-elle la tactique ? (le coup suivant doit ramasser une des cibles) */
function confirme(fen, l) {
  const r = motif(fen, l[0]); if (!r) return 'Combinaison'; if (r.th === 'Promotion' || r.th === 'Combinaison') return r.th; if (l.length < 3) return 'Combinaison';
  const g = new Game(fen); g.make(g.find(l[0])); const d = g.find(l[1]); if (!d) return 'Combinaison'; let cib = r.cib.slice(); if (cib.includes(from(d))) cib.push(to(d)); g.make(d); const m = g.find(l[2]); return m && g.b[to(m)] && cib.includes(to(m)) ? r.th : 'Combinaison';
}
const api = { motif, confirme, alignes, V }; if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Themes = api;
})(typeof self !== 'undefined' ? self : this);
