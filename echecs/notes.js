/* Mes notes sur l'échiquier. Neuf outils : la couleur (une pièce, la mienne ou la sienne, ou une case), case libre, zone en danger, pièce en danger, cible, numéro, et les trois flèches (attaque, protège, idée). Quelques mots par position. « Vérifier » : Einstein regarde mes repères.
   Avec une flèche, toucher une pièce trace tous ses coups ; la toucher encore, ceux de toutes les pièces pareilles. La gomme n'efface que ce qu'elle touche. « Geler » met de côté ce qui est dessiné : on continue par-dessus.
   Chaque position garde ses notes : B.rq = { d: les flèches et les cases de couleur, n: leur jugement, r: les repères { e4l: 1 }, nu: les cases numérotées, dans l'ordre, g: les couches gelées [{ d, r, nu, v: visible }] }. Dans une partie, elles restent enregistrées avec elle (o.garde = la partie, dans .no).
   L'outil « Couleur » peint une pièce ou une case (S.npq : 1, la case, même sous une pièce). Une case colorée le reste d'un coup à l'autre, jusqu'à ce qu'on l'efface : la position suivante en hérite (heriter).
   Une pièce colorée le reste quand elle bouge : B.tp = { case: couleur } suit les coups, en avant comme en arrière. La partie garde les dernières : P.nc = [position, { case: couleur }].
   Les mots sont gardés par position : S.ndp = { position: [mes mots, l'heure, la position entière] } */
window.NOTES = (() => {
const { $, S, ic, bi, prof, app, on, cap0, esc } = EIN, { CRAY, enPrise } = EIN.outils, { Game, from, to, name, sqOf } = Chess;
/* chaque couleur : pour une pièce blanche, pour une pièce noire. On reconnaît toujours à qui elle est */
const COULS = [['Rouge', '#ff6b5e', '#b3231a'], ['Orange', '#ffa63d', '#b85c00'], ['Jaune', '#ffe04a', '#9c7c00'], ['Vert', '#5fd872', '#14753a'], ['Bleu', '#5cb0ff', '#1c57b5'], ['Violet', '#b78bff', '#6a2fb5'], ['Rose', '#ff86c3', '#b32677']], coul = () => COULS[S.npc] ? S.npc : 0, quoi = () => S.npq ? 1 : 0;
const ROUGE = '#d9483b', OUT = [
  ['w', 'Couleur', 'Touche les pièces à colorer.'],
  ['l', 'Case libre', 'Touche une case. Ou une pièce : toutes ses cases s’allument.'],
  ['z', 'Zone en danger', 'Touche ou glisse. Sur une de ses pièces : tout ce qu’elle attaque.'],
  ['p', 'Pièce en danger', 'Touche la pièce qui risque d’être prise.'],
  ['c', 'Cible', 'Ce que tu veux attaquer, ou la case que tu veux occuper.'],
  ['n', 'Numéro', 'L’ordre de tes coups : touche les cases une par une.'],
  [0, 'Attaque', 'Glisse : une flèche. Touche une pièce : tout ce qu’elle vise.'], [1, 'Protège', 'Glisse : un bouclier. Touche une pièce : tout ce qu’elle protège.'], [2, 'Ton idée', 'Glisse : ton coup. Touche un pion : tous ses coups. Encore : tous tes pions.'],
  ['k', 'Gomme', 'Touche un trait : il s’efface, lui seul.']];

/* ---------- Les dessins ; une case = 1 ---------- */
const HACHE = `<defs><pattern id="hz" width=".2" height=".2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width=".2" height=".2" fill="#f58d7f" fill-opacity=".42"/><path d="M.05 0v.2" stroke="#c93a2c" stroke-width=".085" stroke-opacity=".78"/></pattern></defs>`;
const F = {
  w: (x, y, k) => `<rect x="${x + .03}" y="${y + .03}" width=".94" height=".94" rx=".1" fill="${COULS[k][1]}" fill-opacity=".8" stroke="${COULS[k][2]}" stroke-width=".035" stroke-opacity=".8"/>`,
  z: (x, y) => `<rect x="${x + .03}" y="${y + .03}" width=".94" height=".94" rx=".1" fill="url(#hz)" stroke="#c93a2c" stroke-width=".03" stroke-opacity=".7"/>`,
  l: (x, y, pris) => pris ? `<circle cx="${x + .5}" cy="${y + .5}" r=".43" fill="none" stroke="#2b7d59" stroke-width=".13"/><circle cx="${x + .5}" cy="${y + .5}" r=".43" fill="none" stroke="#5fd3a0" stroke-width=".075"/>` : `<circle cx="${x + .5}" cy="${y + .5}" r=".2" fill="#5fd3a0" stroke="#2b7d59" stroke-width=".045"/>`,
  c: (x, y) => `<g fill="none" stroke-linecap="round"><circle cx="${x + .5}" cy="${y + .5}" r=".4" stroke="#a9651a" stroke-width=".125"/><circle cx="${x + .5}" cy="${y + .5}" r=".4" stroke="#ffb04d" stroke-width=".08"/><path d="M${x + .5} ${y + .02}v.2M${x + .5} ${y + .98}v-.2M${x + .02} ${y + .5}h.2M${x + .98} ${y + .5}h-.2" stroke="#a9651a" stroke-width=".085"/></g><circle cx="${x + .5}" cy="${y + .5}" r=".075" fill="#ffb04d" stroke="#a9651a" stroke-width=".035"/>`,
  p: (x, y) => `<circle cx="${x + .5}" cy="${y + .5}" r=".44" fill="none" stroke="#fff" stroke-width=".125"/><circle cx="${x + .5}" cy="${y + .5}" r=".44" fill="none" stroke="${ROUGE}" stroke-width=".085"/><circle cx="${x + .81}" cy="${y + .19}" r=".17" fill="${ROUGE}" stroke="#fff" stroke-width=".035"/><path d="M${x + .81} ${y + .1}v.095M${x + .81} ${y + .275}v.002" stroke="#fff" stroke-width=".058" stroke-linecap="round"/>`,
  n: (x, y, k) => `<circle cx="${x + .2}" cy="${y + .2}" r=".185" fill="#6b4fb3" stroke="#fff" stroke-width=".035"/><text x="${x + .2}" y="${y + .29}" text-anchor="middle" font-size=".26" font-weight="800" font-family="system-ui,sans-serif" fill="#fff">${k}</text>`,
  v: (x, y, k) => `<circle cx="${x + .82}" cy="${y + .82}" r=".165" fill="${['#c93a2c', '#1d7a4d', '#c97a12'][k]}" stroke="#fff" stroke-width=".035"/><path d="${k === 1 ? `M${x + .745} ${y + .825}l.055.06.1-.12` : k ? `M${x + .82} ${y + .73}v.1M${x + .82} ${y + .905}v.002` : `M${x + .76} ${y + .76}l.12.12M${x + .88} ${y + .76}l-.12.12`}" fill="none" stroke="#fff" stroke-width=".05" stroke-linecap="round" stroke-linejoin="round"/>`,
  m: (x, y) => `<circle class="nmq" cx="${x + .5}" cy="${y + .5}" r=".44" fill="none" stroke="${ROUGE}" stroke-width=".09" stroke-dasharray=".16 .115" stroke-linecap="round"/>`
};
const PION = '<path d="M.5 .2a.115.115 0 0 1 .075.2c.05.03.07.06.07.1H.6c.02.1.07.16.12.22V.8H.28V.72C.33.66.38.6.4.5H.355c0-.04.02-.07.07-.1A.115.115 0 0 1 .5.2z"';
const peinte = (q, c, dx) => `<rect width="1" height="1" rx=".13" fill="${q ? COULS[c][1] : '#e4ecef'}"/><g transform="translate(${dx} -.12) scale(1.2)">${PION} fill="${q ? '#fff' : COULS[c][1]}" stroke="${COULS[c][2]}" stroke-width=".05" stroke-linejoin="round"/></g>`; // q : 0, la pièce est peinte ; 1, sa case
const icone = k => k === 'w' ? `<svg viewBox="0 0 1 1" aria-hidden="true">${peinte(quoi(), coul(), -.225)}${[0, 2, 4].map((c, i) => `<circle cx=".82" cy="${.24 + i * .26}" r=".1" fill="${COULS[c][1]}" stroke="${COULS[c][2]}" stroke-width=".035"/>`).join('')}</svg>` : k === 0 ? `<svg viewBox="0 0 1 1" aria-hidden="true"><g fill="none"><circle cx=".74" cy=".26" r=".19" stroke="#a9651a" stroke-width=".125"/><circle cx=".74" cy=".26" r=".19" stroke="#ffb04d" stroke-width=".075"/></g><path d="${TRAITS.fleche(.06, .94, .7, .3, { k: 1.25 })}" fill="#ffc271" stroke="#a9651a" stroke-width=".045" stroke-linejoin="round"/></svg>` : typeof k === 'number' ? TRAITS.crayon(k) : `<svg viewBox="0 0 1 1" aria-hidden="true">${k === 'z' ? HACHE.replace('id="hz"', 'id="hzi"') + F.z(0, 0).replace('#hz', '#hzi') : `<rect width="1" height="1" rx=".13" fill="#e4ecef"/>${k === 'p' ? PION + ' fill="#31504a"/>' : ''}${k === 'n' ? '<circle cx=".5" cy=".5" r=".33" fill="#6b4fb3"/><path d="M.42 .41L.53 .32V.69" fill="none" stroke="#fff" stroke-width=".085" stroke-linecap="round" stroke-linejoin="round"/>' : F[k](0, 0)}`}</svg>`;

/* ---------- Sur l'échiquier : une couche sous les pièces, une couche dessus ---------- */
const svg = h => h ? `<svg viewBox="0 0 8 8">${h}</svg>` : '';
const TEINTE = [['#ffd096', '#a9651a'], ['#bcd8ff', '#3a67b4'], ['#d8c8fa', '#6b4fb3']];
function couches(B) {
  if (!B.cp) return; if (!B.nb || B.nb.parentNode !== B.el) { B.nb = document.createElement('div'); B.nb.className = 'nb'; B.el.insertBefore(B.nb, B.cp); B.nh = document.createElement('div'); B.nh.className = 'nb'; B.cp.after(B.nh); B.nb0 = B.nh0 = ''; }
  const q = B.rq || {}, V = B.vf && B.vf.f === B.fd ? B.vf : null, P = s => { const p = B.xy(s); return [p[0], p[1]]; }; let a = '', b = '';
  const une = (r, nu) => { let u = '', o = ''; for (const k in r || {}) { const s = sqOf(k.slice(0, 2)), t = k[2], [x, y] = P(s); if (/\d/.test(t)) u = F.w(x, y, +t) + u; else if (t === 'p') o += F.p(x, y); else if (t === 'z') u = F.z(x, y) + u; else u += t === 'l' ? F.l(x, y, B.g.b[s]) : F.c(x, y); } (nu || []).forEach((c, i) => { const [x, y] = P(sqOf(c)); o += F.n(x, y, i + 1); }); return [u, o]; };
  for (const c of q.g || []) if (c.v !== 0) { const [u, o] = une(c.r, c.nu); let t = ''; for (const k in c.d) if (k.length === 2) { const [x, y] = P(sqOf(k)), [f, l] = TEINTE[c.d[k]] || TEINTE[2]; t += `<rect x="${x + .04}" y="${y + .04}" width=".92" height=".92" rx=".1" fill="${f}" stroke="${l}" stroke-width=".04"/>`; } const fl = TRAITS.dessus({ g: B.g, marks: {}, xy: s => B.xy(s) }, c.d).h.replace(/^<svg[^>]*>|<\/svg>$/g, ''); if (t || u) a += `<g opacity=".5">${t}${u}</g>`; if (fl || o) b += `<g opacity=".48">${fl}${o}</g>`; } // gelé : plus pâle, sous le reste
  { const [u, o] = une(q.r, q.nu); a += u; b += o; } if (V) { for (const s of V.m) b += F.m(...P(s)); for (const [s, k] of V.v) b += F.v(...P(s), k); }
  a = svg(a && (a.includes('#hz') ? HACHE : '') + a); b = svg(b); if (a !== B.nb0) { B.nb0 = a; B.nb.innerHTML = a; } if (b !== B.nh0) { B.nh0 = b; B.nh.innerHTML = b; } mots(B);
}
/* ---------- Les pièces colorées : la couleur suit la pièce, coup après coup ; si on recule, elle revient avec elle ---------- */
const photo = g => { const b = {}; for (let s = 0; s < 120; s++) if (!(s & 136) && g.b[s]) b[s] = g.b[s]; return b; }, loin = (a, z) => Math.abs((a & 7) - (z & 7)) + Math.abs((a >> 4) - (z >> 4));
function reporter(B, g, m) { // B.tb : les pièces de la position d'avant ; B.tv : change à chaque coup de pinceau ; B.tf : les couleurs de chaque position déjà vue
  const P = B.o.garde; if (!B.tb) { if (!P || !P.nc) return; B.tb = photo(new Game(P.nc[0] + ' w - - 0 1')); B.tp = { ...P.nc[1] }; B.tv = 1; B.tf = new Map(); }
  const f = g.fen(), b = photo(g), V = B.tb, T = B.tp, c = B.tf.get(f); let N = {}; B.tb = b;
  if (c && c[0] === B.tv) N = c[1]; else {
    const K = new Set([...Object.keys(V), ...Object.keys(b)].map(Number)), change = [...K].filter(s => V[s] !== b[s]), pareil = K.size - change.length;
    if (change.length < 13 && pareil * 2 >= Math.max(Object.keys(V).length, Object.keys(b).length)) {
      for (const s in T) if (V[s] === b[s]) N[s] = T[s]; const part = change.filter(s => V[s]), vers = change.filter(s => b[s]), L = [], pris = new Set(), fait = new Set();
      for (const p of part) for (const q of vers) if (V[p] === b[q]) L.push([p, q, loin(p, q)]); else if (m && from(m) === p && to(m) === q && Math.abs(V[p]) === 1 && V[p] * b[q] > 0) L.push([p, q, -1]); /* le pion devenu dame */ L.sort((x, y) => x[2] - y[2]);
      for (const [p, q] of L) { if (pris.has(p) || fait.has(q)) continue; pris.add(p); fait.add(q); if (T[p] !== undefined) N[q] = T[p]; } // de proche en proche : qui est parti, qui est arrivé
      if (c) for (const q of vers) if (!fait.has(q) && c[1][q] !== undefined) N[q] = c[1][q]; // prise, puis revenue
    }
    B.tf.set(f, [B.tv, N]); if (B.tf.size > 400) B.tf.delete(B.tf.keys().next().value);
  }
  B.tp = N; retenir(B, g);
}
const retenir = (B, g) => { const P = B.o.garde; if (!P) return; if (B.tp && Object.keys(B.tp).length) P.nc = [g.fen().split(' ')[0], B.tp]; else delete P.nc; };
const changer = (B, T) => { B.tb = B.tb || photo(B.g); B.tf = B.tf || new Map(); B.tv = (B.tv || 0) + 1; B.tp = T; B.tf.set(B.fd, [B.tv, T]); retenir(B, B.g); };
function teindre(B, s, k) { const T = { ...B.tp }; if (k < 0) delete T[s]; else T[s] = k; changer(B, T); }
function peindre(B) { // la pièce elle-même est redessinée dans sa couleur
  const T = B.tp || {}; for (const s in B.pm) { const e = B.pm[s], k = COULS[T[s]] ? T[s] : -1, v = k + e.c + e.st; if (e.tv === v || k < 0 && !(e.tk >= 0)) continue; if (k >= 0 || e.tk >= 0) e.innerHTML = window.dessinPiece(e.c, k < 0 ? '' : COULS[k][e.c[0] === 'w' ? 1 : 2]); e.tv = v; e.tk = k; }
}
/* Une case colorée suit la partie : quand un coup est joué, la nouvelle position garde les cases peintes de celle d'avant. Une position déjà vue garde les siennes, même effacées */
function heriter(B, g) {
  const q = B.rq, f = g.fen(); if (!q || !B.fd || f === B.fd || B.parPos[f] || B.o.garde && clef(f) in (B.o.garde.no || {}) || window.SUITE && SUITE.en) return; const C = Object.keys(q.r || {}).filter(k => /\d/.test(k[2])); if (!C.length) return;
  const a = photo(new Game(B.fd)), b = photo(g); let n = 0; for (const s of new Set([...Object.keys(a), ...Object.keys(b)])) if (a[s] !== b[s]) n++; if (!n || n > 8) return; B.parPos[f] = { d: {}, n: {}, r: Object.fromEntries(C.map(k => [k, 1])), nu: [], g: [] }; garde1 = 1; // une autre partie, un autre problème : rien
}
let garde1 = 0;
const ota = (r, c) => { for (const k in r) if (k.slice(0, 2) === c && /\d/.test(k[2])) delete r[k]; };
{ const Q = EIN.Board.prototype, draw0 = Q.draw, trait0 = Q.trait, tracer0 = Q.tracer, set0 = Q.set;
  Q.set = function (g, m, ...a) { garde1 = 0; if (!this.o.sans) { reporter(this, g, m); heriter(this, g); } const h = garde1, r = set0.call(this, g, m, ...a); if (h) garder(this); return r; };
  Q.draw = function (...a) { const t = this.tr; if (t && /^[lzw]$/.test(t.c) && (t.z !== t.a || this.peint)) { if (!this.peint) { memo(this); this.peint = new Set(); etale(this, t.a, t.c); } etale(this, t.z, t.c); } const r = draw0.apply(this, a); couches(this); peindre(this); return r; }; // le doigt glisse : il peint les cases
  Q.trait = function (e) { const c = this.el.getBoundingClientRect(); this.pt = [(e.clientX - c.left) / c.width * 8, (e.clientY - c.top) / c.height * 8]; const vieux = this.peint; this.peint = null; const r = trait0.call(this, e); if (!r) this.peint = vieux; return r; };
  Q.tracer = function (a, z, c) { if (typeof c === 'number' && !(a === z && this.g.b[a] && eventail(this, a, c))) { if (a !== z || !this.g.b[a]) { memo(this); tracer0.call(this, a, z, c); } } else if (typeof c !== 'number') poser(this, a, z, c); garder(this); };
  Q.effacer = function () { memo(this); const q = this.rq; q.d = this.des = {}; q.n = this.notes = {}; q.r = {}; q.nu = []; if (this.tb) { this.tf = new Map(); changer(this, {}); } this.draw(); if (this.o.efface) this.o.efface(); garder(this); };
}
const etale = (B, s, t) => { if (s < 0 || B.peint.has(s)) return; B.peint.add(s); if (t === 'w') { const p = !quoi() && !!B.g.b[[...B.peint][0]], r = B.rq.r = B.rq.r || {}; if (!quoi() && !!B.g.b[s] !== p) return; /* parti d'une pièce, le doigt ne colore que des pièces ; parti d'une case, que des cases */ if (p) teindre(B, s, coul()); else { ota(r, name(s)); r[name(s) + coul()] = 1; } return; } (B.rq.r = B.rq.r || {})[name(s) + t] = 1; };
const camp = B => B.o.ori || B.ori || 1;
/* où cette pièce peut aller ; ce qu'elle attaque */
function cases(g, s) { const c = Math.sign(g.b[s]), h = new Game(g.fen()); if (h.t !== c) { h.t = c; h.e = -1; } return [...new Set(h.moves().filter(m => from(m) === s).map(to))].filter(q => Math.abs(g.b[q]) !== 6); }
function attaque(g, s) { const L = []; for (let q = 0; q < 120; q++) if (!(q & 136) && q !== s && SIGNES.voit(g, s, q) === 1) L.push(q); return L; }
function bascule(r, L, t) { const tous = L.every(q => r[name(q) + t]); for (const q of L) if (tous) delete r[name(q) + t]; else r[name(q) + t] = 1; }
/* Toutes les flèches d'une pièce, puis de toutes les pièces pareilles, puis plus rien. Attaque : ce qu'elle vise ; protège : ce qu'elle défend ; idée : ses coups, et les prises en orange */
function rayons(g, s, c) {
  const p = Math.sign(g.b[s]); if (c === 1) return attaque(g, s).filter(q => g.b[q] * p > 0 && Math.abs(g.b[q]) !== 6).map(q => [name(s) + name(q), 1]); if (c === 0) return attaque(g, s).filter(q => g.b[q] * p <= 0).map(q => [name(s) + name(q), 0]);
  return cases(g, s).map(q => [name(s) + name(q), g.b[q] ? 0 : 2]);
}
function eventail(B, s, c) {
  const g = B.g, D = B.des, v = g.b[s], un = rayons(g, s, c), tous = []; for (let q = 0; q < 120; q++) if (!(q & 136) && g.b[q] === v) tous.push(...rayons(g, q, c)); if (!tous.length) { dire(c === 1 ? 'Elle ne protège rien ici.' : c ? 'Aucun coup possible pour cette pièce.' : 'Elle ne vise rien ici.'); return true; }
  const la = L => L.length && L.every(([k, x]) => D[k] === x); memo(B); if (la(tous)) for (const [k] of tous) { delete D[k]; delete B.notes[k]; } else for (const [k, x] of un.length && !la(un) ? un : tous) D[k] = x; B.draw(); return true;
}
/* La gomme : ce que le doigt touche, et rien d'autre. Une flèche d'abord, puis ce qui est posé sur la case */
function gommer(B, s) {
  const q = B.rq, [x, y] = B.pt || [0, 0], centre = c => { const p = B.xy(sqOf(c)); return [p[0] + .5, p[1] + .5]; }; let mieux = null, d0 = .27; for (const k in q.d) if (k.length === 4) { const [ax, ay] = centre(k.slice(0, 2)), [zx, zy] = centre(k.slice(2)), L = (zx - ax) ** 2 + (zy - ay) ** 2, t = Math.max(.12, Math.min(1, ((x - ax) * (zx - ax) + (y - ay) * (zy - ay)) / L)), d = Math.hypot(ax + (zx - ax) * t - x, ay + (zy - ay) * t - y); if (d < d0) { d0 = d; mieux = k; } }
  const c = name(s), i = (q.nu || []).indexOf(c), r = q.r || {}, tp = B.tp && B.tp[s] !== undefined, t = ['p', 'c', 'l', ...(tp ? [] : ['z', 0, 1, 2, 3, 4, 5, 6])].find(t => r[c + t]); if (!mieux && i < 0 && t === undefined && !tp && !(c in q.d)) return dire((q.g || []).some(z => z.v !== 0) ? 'Rien à effacer ici. Les couches gelées ne bougent pas.' : 'Rien à effacer ici.');
  memo(B); if (mieux) { delete q.d[mieux]; delete B.notes[mieux]; } else if (i >= 0) q.nu.splice(i, 1); else if (t !== undefined) delete r[c + t]; else if (tp) teindre(B, s, -1); else delete q.d[c]; B.draw(); if (mieux && B.o.efface) B.o.efface();
}
/* Geler : ce qui est dessiné passe dessous, plus pâle, à l'abri de la gomme */
const vide = q => !Object.keys(q.d || {}).length && !Object.keys(q.r || {}).length && !(q.nu || []).length;
function geler(B) { const q = B.rq; if (vide(q)) return dire(B.tp && Object.keys(B.tp).length ? 'Tes pièces gardent leur couleur. Dessine un trait ou une case, puis gèle.' : 'Rien à geler pour l’instant. Dessine d’abord.'); if ((q.g || []).length > 4) return dire('Cinq couches, c’est le maximum. Reprends-en une.'); memo(B); (q.g = q.g || []).push({ d: q.d, r: q.r || {}, nu: q.nu || [], v: 1 }); q.d = B.des = {}; q.n = B.notes = {}; q.r = {}; q.nu = []; B.draw(); if (B.o.efface) B.o.efface(); garder(B); rangs(B); dire('Gelé ! Dessine la suite par-dessus.'); }
function reprendre(B, i) { const q = B.rq, c = q.g[i]; if (!c) return; memo(B); if (!vide(q)) q.g.push({ d: q.d, r: q.r || {}, nu: q.nu || [], v: 1 }); q.g.splice(i, 1); q.d = B.des = { ...c.d }; q.n = B.notes = {}; q.r = { ...c.r }; q.nu = [...c.nu]; B.draw(); garder(B); rangs(B); dire('Tu as repris cette couche. Les autres restent gelées.'); }
let ouverte = -1; function rangs(B) { // une pastille par couche gelée
  const z = $('.nopc'); if (!z) return; const G = (B.rq || {}).g || []; if (ouverte >= G.length) ouverte = -1; z.hidden = !G.length; z.innerHTML = G.map((c, i) => `<button data-ca="${i}" class="${c.v === 0 ? 'non' : ''}" aria-pressed="${i === ouverte}" aria-label="Couche ${i + 1}${c.v === 0 ? ', cachée' : ''}">${ic('flocon')}${i + 1}</button>`).join('') + `<span>${ic('trait')}par-dessus</span>`;
}
function couche(B, i) { // que faire de cette couche ?
  ouverte = ouverte === i ? -1 : i; rangs(B); const z = $('.nopt'), c = ((B.rq || {}).g || [])[i]; if (ouverte < 0 || !c) return titre(); clearTimeout(dt); z.innerHTML = `<b class="nopg">Couche ${i + 1}</b><button data-cb="v">${c.v === 0 ? 'Montrer' : 'Cacher'}</button><button data-cb="r">Reprendre</button><button data-cb="x">Effacer</button>`;
}
function agir(B, k) { const G = B.rq.g || [], i = ouverte, c = G[i]; if (!c) return; if (k === 'v') { c.v = c.v === 0 ? 1 : 0; ouverte = -1; } else if (k === 'x') { memo(B); G.splice(i, 1); ouverte = -1; } else { ouverte = -1; return reprendre(B, i); } B.draw(); garder(B); rangs(B); titre(); }
function poser(B, a, z, t) {
  if (t === 'k') { B.peint = null; return gommer(B, a); }
  const g = B.g, q = B.rq, r = q.r = q.r || {}, nu = q.nu = q.nu || []; if (B.peint && B.peint.size > 1) { B.peint = null; return B.draw(); } B.peint = null; const s = a, v = g.b[s];
  if (t === 'w') { const k = coul(), c = name(s); memo(B); if (v && !quoi()) teindre(B, s, B.tp && B.tp[s] === k ? -1 : k); else { const y = r[c + k]; ota(r, c); if (!y) r[c + k] = 1; } return B.draw(); } // la même couleur une deuxième fois : elle s'en va
  if (t === 'p' && !v) return dire('Ici, il n’y a pas de pièce. Touche une pièce.'); let L = null; if (t === 'l' && v) { L = cases(g, s); if (!L.length) return dire('Cette pièce ne peut aller nulle part.'); } if (t === 'z' && v && Math.sign(v) !== camp(B)) L = attaque(g, s);
  memo(B); if (L) bascule(r, L, t); else if (t === 'n') { const i = nu.indexOf(name(s)); if (i >= 0) nu.splice(i, 1); else if (nu.length < 9) nu.push(name(s)); } else if (r[name(s) + t]) delete r[name(s) + t]; else r[name(s) + t] = 1; B.draw();
}
/* revenir en arrière, un trait à la fois */
function memo(B) { B.vf = null; const q = B.rq; if (!q) return; (B.hi = B.hi || []).push([B.fd, JSON.stringify([q.d || {}, q.r || {}, q.nu || [], q.g || [], B.tp || {}])]); if (B.hi.length > 60) B.hi.shift(); }
function defaire(B) { const H = B.hi || []; while (H.length && H[H.length - 1][0] !== B.fd) H.pop(); const x = H.pop(); if (!x) return dire('Rien à retirer.'); const [d, r, nu, G, T] = JSON.parse(x[1]), q = B.rq; if (B.tb) changer(B, T); q.d = B.des = d; q.r = r; q.nu = nu; q.g = G; rangs(B); for (const k in B.notes) if (!(k in d)) delete B.notes[k]; B.vf = null; B.draw(); if (B.o.efface) B.o.efface(); garder(B); }

/* ---------- Garder ---------- */
const clef = f => f.split(' ').slice(0, 2).join(' ');
function garder(B) { const P = B.o.garde, q = B.rq; if (!P || !q) return; const N = P.no = P.no || {}, k = clef(B.fd), plein = !vide(q) || (q.g || []).length; if (plein) N[k] = [q.d || {}, q.r || {}, q.nu || [], q.g || []]; else if (k in N) N[k] = 0; if (P.u && S.partie === P) EIN.save(); }
const lire = (B, f) => { const N = B.o.garde && B.o.garde.no, x = N && N[clef(f)]; return x ? { d: { ...x[0] }, n: {}, r: { ...x[1] }, nu: [...x[2]], g: JSON.parse(JSON.stringify(x[3] || [])) } : null; };
const texte = f => { const x = (S.ndp || {})[clef(f)]; return x && x[0] || ''; }, liste = () => Object.values(S.ndp || {}).filter(x => x && x[0] && x[2]).sort((a, b) => b[1] - a[1]);
function ecrire(f, t) { const N = S.ndp = S.ndp || {}, k = clef(f); if (t) N[k] = [t, Date.now(), f]; else if (N[k]) N[k] = [0, Date.now()]; const L = Object.keys(N).sort((a, b) => N[b][1] - N[a][1]); for (const x of L.slice(60)) delete N[x]; EIN.save(); }

/* ---------- Quelques mots ---------- */
function mots(B) { // ma note, sous la bulle, dès que la position a la sienne
  if (B.el !== $('#ech')) return; const z = $('.cote'); if (!z) return; const t = B.o.mots === 0 ? '' : texte(B.fd); let n = $('.mno'); if (!t) { if (n) n.remove(); return; } if (!n) { n = document.createElement('button'); n.className = 'mno'; $('.bas').after(n); } if (n.dataset.t !== t) { n.dataset.t = t; n.innerHTML = `${ic('plume')}<span>${esc(t)}</span>`; } n.onclick = () => noter(B);
}
function noter(B) {
  const f = B.fd, d = EIN.fenetre('Ma note', `<p class="info" style="margin-bottom:14px">Sur cette position : ton plan, ce que tu surveilles, ce qu’il faut retenir. Tu la retrouveras ici, et dans « Mon carnet », sur l’accueil.</p><textarea id="ntx" rows="5" maxlength="500" aria-label="Ma note" placeholder="Mon plan : …">${esc(texte(f))}</textarea><button class="btn" id="nto" style="width:100%">C’est noté</button>`);
  d.querySelector('#nto').onclick = () => { ecrire(f, d.querySelector('#ntx').value.trim()); d.querySelector('#lx').click(); B.draw(); }; if (matchMedia('(pointer:fine)').matches) d.querySelector('#ntx').focus();
}
/* Mon carnet : toutes mes notes, avec leur position */
const tuile = () => { const n = liste().length; return n ? ['carn', 'plume', 'Mon carnet', `${n} note${n > 1 ? 's' : ''}`] : 0; };
function carnet() {
  const L = liste(); if (!L.length) return EIN.show('cours'); EIN.passe(); EIN.sub = true; document.body.classList.remove('jeu'); scrollTo(0, 0);
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Mon carnet</h2></div><div class="carnl">${L.map((x, i) => `<div class="cnt"><button data-i="${i}" aria-label="Ouvrir cette position"><canvas></canvas></button><div><p>${esc(x[0])}</p><small>${new Date(x[1]).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}</small><span><button class="btn" data-i="${i}">Jouer de là</button><button class="ico" data-s="${i}" aria-label="Effacer cette note">${ic('gomme')}</button></span></div></div>`).join('')}</div>`;
  $('#ret').onclick = () => EIN.show('cours'); app.querySelectorAll('.cnt canvas').forEach((c, i) => { const g = new Game(L[i][2]); PLANCHE.poser(c, { g, ori: g.t }); });
  app.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const x = L[+b.dataset.i], g = new Game(x[2]); if (!g.moves().length) return; EIN.partie({ start: x[2], u: [], c: g.t, elo: EIN.conseil(), ev: {}, ess: carnet, mot: `<b>Ta note :</b> ${esc(x[0])}` }); });
  app.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { if (!b.dataset.ok) { b.dataset.ok = 1; b.classList.add('on'); b.setAttribute('aria-label', 'Touche encore pour effacer'); b.closest('.cnt').querySelector('small').textContent = 'Touche encore la gomme pour effacer.'; return; } ecrire(L[+b.dataset.s][2], ''); carnet(); });
}

/* ---------- La palette et sa barre ---------- */
let dt = 0, avant0 = 0; const dire = t => { const z = $('.nopt'); if (!z) return; z.innerHTML = `<b>${t}</b>`; clearTimeout(dt); dt = setTimeout(titre, 2600); };
const titre = () => { const z = $('.nopt'), o = OUT.find(x => x[0] === CRAY.c) || OUT.find(x => x[0] === 0); if (z) z.innerHTML = `<span class="nopx"><b>${o[1]}.</b> ${o[0] === 'w' && quoi() ? 'Touche une case, vide ou occupée.' : o[2]}</span>${o[0] === 'k' ? ' <button data-cr="x">Tout effacer</button>' : ''}${o[0] === 'w' ? `<span class="nopk" role="group" aria-label="Que colorer, et de quelle couleur ?">${['Une pièce', 'Une case'].map((t, i) => `<button class="nopq" data-cq="${i}" aria-label="${t}" title="${t}" aria-pressed="${i === quoi()}"><svg viewBox="0 0 1 1" aria-hidden="true">${peinte(i, coul(), -.1)}</svg></button>`).join('')}${COULS.map((c, i) => `<button data-co="${i}" aria-label="${c[0]}" title="${c[0]}" aria-pressed="${i === coul()}" style="--k:${c[1]};--l:${c[2]}"></button>`).join('')}</span>` : ''}`; };
function palette(B) { // B : l'échiquier, ou rien pour ranger
  const vieux = $('.nop'); if (vieux) vieux.remove(); if (!B) { if (B === null) return; const z = ($('#ech') || {}).board; if (z && z.vf) { z.vf = null; z.draw(); } return; } const bas = $('.bas'), z = $('.cote>.outils'); if (!bas || !z) return;
  if (CRAY.c === 'k') CRAY.c = avant0; /* on rouvre avec le dernier outil de dessin, pas avec la gomme */ const p = document.createElement('div'); p.className = 'nop'; p.innerHTML = `<p class="nopt" aria-live="polite"></p><div class="nopc" role="group" aria-label="Les couches gelées" hidden></div><div class="nopo" role="group" aria-label="Que veux-tu poser ?">${OUT.slice(0, 9).map(([k, t]) => `<button class="cr" data-cr="${k}" aria-label="${t}" title="${t}">${icone(k)}</button>`).join('')}</div>`; ($('.mno') || bas).after(p);
  let c = z.querySelector('.crayb'); if (!c) { c = document.createElement('div'); c.className = 'crayb'; z.append(c); }
  const enq = () => window.QUEST && QUEST.en, sim = () => { const m = $('#monid'); return m && !m.hidden && window.IDEE && !enq(); }, choix = () => { [...p.querySelectorAll('.cr'), ...c.querySelectorAll('[data-cr=k]')].forEach(b => b.setAttribute('aria-pressed', b.dataset.cr === String(CRAY.c))); ouverte = -1; rangs(B); titre(); };
  c.innerHTML = `<button class="ico" data-cr="u" aria-label="Retirer le dernier trait" title="Retirer le dernier trait">${ic('undo')}</button><button class="ico" data-cr="k" aria-label="Gomme : un seul trait" title="Gomme : un seul trait">${ic('gomme')}</button><button class="ico" data-cr="g" aria-label="Geler ces traits, et dessiner par-dessus" title="Geler ces traits, et dessiner par-dessus">${ic('flocon')}</button><button class="ico" data-cr="m" aria-label="Écrire quelques mots" title="Écrire quelques mots">${ic('plume')}</button>${enq() ? '' : '<button class="btn alt" data-cr="v">Vérifier</button>'}${sim() ? '<button class="btn alt" data-cr="s">Simuler</button>' : ''}<button class="btn" data-cr="f">Fini</button>`;
  const f = e => { const cq = e.target.closest('[data-cq]'); if (cq) { S.npq = +cq.dataset.cq; EIN.save(1); clearTimeout(dt); p.querySelector('[data-cr=w]').innerHTML = icone('w'); return titre(); } const co = e.target.closest('[data-co]'); if (co) { S.npc = +co.dataset.co; EIN.save(1); clearTimeout(dt); p.querySelector('[data-cr=w]').innerHTML = icone('w'); return titre(); } const ca = e.target.closest('[data-ca]'), cb = e.target.closest('[data-cb]'); if (ca) return couche(B, +ca.dataset.ca); if (cb) return agir(B, cb.dataset.cb); const k = (e.target.closest('[data-cr]') || { dataset: {} }).dataset.cr; if (!k) return; if (k === 'g') return geler(B); if (k === 'f') return EIN.outils.crayon(0); if (k === 's') { IDEE.prep = Object.keys(B.des).filter(x => x.length === 4); $('#monid').click(); return; } /* mes flèches deviennent les premiers coups de la simulation */ if (k === 'x') return B.effacer(); if (k === 'u') return defaire(B); if (k === 'm') return noter(B); if (k === 'v') return verifier(B); CRAY.c = k === 'k' && CRAY.c === 'k' ? avant0 : /^\d$/.test(k) ? +k : k; if (CRAY.c !== 'k') avant0 = CRAY.c; choix(); };
  c.onclick = p.onclick = f; choix();
}

/* ---------- Einstein regarde mes repères ---------- */
const nomP = (g, s, C) => `${g.b[s] * C > 0 ? Math.abs(g.b[s]) > 3 && Math.abs(g.b[s]) < 6 ? 'ta' : 'ton' : Math.abs(g.b[s]) > 3 && Math.abs(g.b[s]) < 6 ? 'sa' : 'son'} ${['', 'pion', 'cavalier', 'fou', 'tour', 'dame', 'roi'][Math.abs(g.b[s])]} ${name(s)}`, fem = (g, s) => Math.abs(g.b[s]) > 3 && Math.abs(g.b[s]) < 6;
const contre = (g, s, c) => { const L = []; for (let q = 0; q < 120; q++) if (!(q & 136) && g.b[q] * c > 0 && SIGNES.voit(g, q, s) === 1) L.push(q); return L.sort((a, b) => Math.abs(g.b[a]) - Math.abs(g.b[b])); }; // les pièces du camp c qui visent cette case, de la moins chère à la plus chère
function verifier(B) {
  const g = B.g, C = camp(B), r = Object.assign({}, ...((B.rq || {}).g || []).filter(c => c.v !== 0).map(c => c.r), (B.rq || {}).r || {}), prend = t => Object.keys(r).filter(k => k[2] === t).map(k => sqOf(k.slice(0, 2))), P = prend('p'), Z = prend('z'), Lb = prend('l'), v = [], m = [], bien = [], non = [], att = []; if (B.o.aide) B.o.aide();
  if (!P.length && !Z.length && !Lb.length) return prof('<b>Pose d’abord tes repères.</b> Les pièces en danger, les zones qu’il surveille, tes cases libres. Ensuite, je regarde !', 'joie');
  for (const s of P) { if (!g.b[s]) continue; if (enPrise(g, s)) { v.push([s, 1]); bien.push(nomP(g, s, C)); continue; } const A = contre(g, s, -Math.sign(g.b[s])); v.push([s, 0]); non.push(A.length ? `${nomP(g, s, C)} est ${fem(g, s) ? 'attaquée, mais bien protégée' : 'attaqué, mais bien protégé'}` : `${nomP(g, s, C)} ne risque rien : personne ne l’attaque`); }
  if (P.length || !Z.length && !Lb.length) for (let s = 0; s < 120; s++) if (!(s & 136) && g.b[s] * C > 0 && Math.abs(g.b[s]) < 6 && !P.includes(s) && enPrise(g, s)) m.push(s);
  for (const s of Z) if (g.att(s, -C)) v.push([s, 1]); else { v.push([s, 0]); non.push(`${name(s)} n’est pas en danger : aucune de ses pièces ne la vise`); }
  const mienne = s => contre(g, s, C).length || g.moves().some(x => to(x) === s && g.b[from(x)] * C > 0); for (const s of Lb) { if (g.b[s] * C > 0 || !mienne(s)) continue; const A = contre(g, s, -C); if (A.length) { v.push([s, 2]); att.push([s, `${name(s)} est surveillée par ${nomP(g, A[0], C)}`]); } else v.push([s, 1]); }
  const deux = L => L.slice(0, 2).join(' ; '), et = L => L.length > 1 ? `${L.slice(0, -1).join(', ')} et ${L[L.length - 1]}` : L[0], net = !non.length && !m.length && !att.length;
  let t = net ? `${BLAGUES.mot('fort')}<b>Tout est juste.</b> ${bien.length ? `${cap0(et(bien))} : en danger, c’est bien vu.` : Z.length ? 'Tu vois tout ce qu’il surveille.' : 'Ces cases sont vraiment libres.'}` : '';
  if (!net) { if (bien.length) t += `<b>Bien vu :</b> ${et(bien)}, en danger. `; if (m.length) t += `${bien.length ? '<br>' : ''}<b>Il t’en manque ${m.length > 1 ? m.length : 'une'} :</b> ${et(m.slice(0, 3).map(s => { const A = contre(g, s, -C); return nomP(g, s, C) + (A.length ? `, que vise ${nomP(g, A[0], C)}` : ''); }))}. `; if (non.length) t += `${t ? '<br>' : ''}<b>À revoir :</b> ${deux(non)}. `; if (att.length) t += `${t ? '<br>' : ''}<b>Attention :</b> ${deux(att.map(x => x[1]))}. `; }
  prof(t, net ? 'fou' : m.length ? 'severe' : non.length ? 'clin' : 'pense'); const b = $('.bulle'), z = $('.bas'); if (b && z && b.offsetHeight > z.clientHeight - 6) EIN.outils.crayon(0); /* petit écran : la palette laisse la place à sa réponse */ z.scrollTop = 0; B.vf = { f: B.fd, v, m }; B.draw();
}
return { geler, gommer, eventail, reprendre, palette, lire, garder, noter, texte, tuile, carnet, verifier, defaire, cases, attaque, OUT, icone, COULS };
})();
