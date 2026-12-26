/* Mes notes sur l'échiquier. Douze outils : le dessin libre, au doigt, comme sur une feuille ; colorer une pièce (la mienne ou la sienne), colorer une case (même sous une pièce), case libre, zone en danger, pièce en danger, cible, numéro, les trois flèches (attaque, protège, idée), et la gomme. Quelques mots par position. « Vérifier » : Einstein regarde mes repères.
   Avec une flèche, toucher une pièce trace tous ses coups ; la toucher encore, ceux de toutes les pièces pareilles. La gomme : un toucher enlève une seule chose, frotter efface sous le doigt. « Geler » met de côté ce qui est dessiné, à l'abri de la gomme : on dessine par-dessus.
   Une seule règle : ce que je dessine reste, coup après coup, en avant comme en arrière, jusqu'à ce que je l'efface. C'est une feuille transparente, une par partie, posée sur l'échiquier (feuille) : B.fe, et B.rq, celle qu'on voit = { d: les flèches et les cases de couleur, n: leur jugement, pour cette position, r: les repères { e4l: 1 }, nu: les cases numérotées, dans l'ordre, px: les traits au doigt [couleur, épaisseur, [x, y, x, y…]] (en centièmes de case, Blancs en bas), g: les couches gelées [{ d, r, nu, px, v: visible }] }. Quand Einstein montre un autre moment (un film, une page), la feuille se lève, puis elle revient.
   Dans une partie, elle est enregistrée avec elle (o.garde = la partie) : .no = { position: la feuille, telle qu'elle était là ; 0 : effacée }, .nf = la position de la dernière. Une partie finie que je relis montre donc mes notes de ce moment-là.
   « Fini » dit que les notes restent, et propose de tout effacer (fini). La corbeille efface tout, vraiment tout.
   Une pièce colorée le reste quand elle bouge : B.tp = { case: couleur } suit les coups, en avant comme en arrière. La partie garde les dernières : P.nc = [position, { case: couleur }].
   Les mots sont gardés par position : S.ndp = { position: [mes mots, l'heure, la position entière] } */
window.NOTES = (() => {
const { $, S, ic, bi, prof, app, on, cap0, esc } = EIN, { CRAY, enPrise } = EIN.outils, { Game, from, to, name, sqOf } = Chess;
/* chaque couleur : pour une pièce blanche, pour une pièce noire. On reconnaît toujours à qui elle est */
const COULS = [['Rouge', '#ff6b5e', '#b3231a'], ['Orange', '#ffa63d', '#b85c00'], ['Jaune', '#ffe04a', '#9c7c00'], ['Vert', '#5fd872', '#14753a'], ['Bleu', '#5cb0ff', '#1c57b5'], ['Violet', '#b78bff', '#6a2fb5'], ['Rose', '#ff86c3', '#b32677']], coul = () => COULS[S.npc] ? S.npc : 0, peint = k => k === 'w' || k === 'q'; // w : une pièce ; q : une case
Object.assign(EIN.I, { poubelle: '<path d="M5 7h14M10 7V4.500h4V7M7 7l.8 12.500h8.400L17 7M10.200 10.500v5.500M13.800 10.500v5.500"/>', feuille: '<path d="M6 3.500h12v17H6zM9 8h6M9 12h6M9 16h3.500"/>' });
const ROUGE = '#d9483b', OUT = [
  ['b', 'Dessin libre', 'Dessine avec ton doigt.'],
  ['k', 'Gomme', 'Touche : une seule chose s’efface. Ou frotte.'],
  ['w', 'Colorer une pièce', 'Les tiennes ou les siennes.'],
  ['q', 'Colorer une case', 'Touche, ou glisse le doigt.'],
  ['l', 'Case libre', 'Touche une case. Ou une pièce : toutes ses cases s’allument.'],
  ['z', 'Zone en danger', 'Touche ou glisse. Sur une de ses pièces : tout ce qu’elle attaque.'],
  ['p', 'Pièce en danger', 'Touche la pièce qui risque d’être prise.'],
  ['c', 'Cible', 'Ce que tu veux attaquer, ou la case que tu veux occuper.'],
  ['n', 'Numéro', 'L’ordre de tes coups : touche les cases une par une.'],
  [0, 'Attaque', 'Glisse : une flèche. Touche une pièce : tout ce qu’elle vise.'], [1, 'Protège', 'Glisse : un bouclier. Touche une pièce : tout ce qu’elle protège.'], [2, 'Ton idée', 'Glisse : ton coup. Touche un pion : tous ses coups. Encore : tous tes pions.']];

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
const POTS = [0, 2, 4].map((c, i) => `<circle cx=".83" cy="${.24 + i * .26}" r=".1" fill="${COULS[c][1]}" stroke="${COULS[c][2]}" stroke-width=".035"/>`).join(''), pinceau = k => `<svg viewBox="0 0 1 1" aria-hidden="true"><rect width="1" height="1" rx=".13" fill="#e4ecef"/>${k === 'q' ? `<rect x=".08" y=".2" width=".6" height=".6" rx=".08" fill="${COULS[coul()][1]}" stroke="${COULS[coul()][2]}" stroke-width=".05"/>` : `<g transform="translate(-.225 -.12) scale(1.2)">${PION} fill="${COULS[coul()][1]}" stroke="${COULS[coul()][2]}" stroke-width=".05" stroke-linejoin="round"/></g>`}${POTS}</svg>`; // la pièce ou la case, dans la couleur choisie
const PINCEAU = () => `<svg viewBox="0 0 1 1" aria-hidden="true"><rect width="1" height="1" rx=".13" fill="#e4ecef"/><g fill="none" stroke-linecap="round"><path d="M.13 .78C.24 .5 .33 .5 .36 .66S.5 .84 .58 .6" stroke="${COULS[coul()][2]}" stroke-width=".15"/><path d="M.13 .78C.24 .5 .33 .5 .36 .66S.5 .84 .58 .6" stroke="${COULS[coul()][1]}" stroke-width=".09"/></g><path d="M.55 .63L.6 .44 .83 .1l.12.08L.72 .52z" fill="#ffd45c" stroke="#5d4630" stroke-width=".035" stroke-linejoin="round"/><path d="M.55 .63L.575 .53 .65 .58z" fill="#5d4630"/></svg>`, GOMME = '<svg viewBox="0 0 1 1" aria-hidden="true"><rect width="1" height="1" rx=".13" fill="#e4ecef"/><path d="M.12 .84h.76" stroke="#9db3ad" stroke-width=".05" stroke-linecap="round"/><g transform="rotate(-38 .5 .47)" stroke-width=".035" stroke-linejoin="round"><rect x=".12" y=".29" width=".76" height=".36" rx=".07" fill="#ff93a6" stroke="#a83a52"/><path d="M.45 .29h.36a.07 .07 0 0 1 .07 .07v.22a.07 .07 0 0 1-.07 .07H.45z" fill="#5f93db" stroke="#2b4f8a"/></g></svg>';
const icone = k => k === 'b' ? PINCEAU() : k === 'k' ? GOMME : peint(k) ? pinceau(k) : k === 0 ? `<svg viewBox="0 0 1 1" aria-hidden="true"><g fill="none"><circle cx=".74" cy=".26" r=".19" stroke="#a9651a" stroke-width=".125"/><circle cx=".74" cy=".26" r=".19" stroke="#ffb04d" stroke-width=".075"/></g><path d="${TRAITS.fleche(.06, .94, .7, .3, { k: 1.25 })}" fill="#ffc271" stroke="#a9651a" stroke-width=".045" stroke-linejoin="round"/></svg>` : typeof k === 'number' ? TRAITS.crayon(k) : `<svg viewBox="0 0 1 1" aria-hidden="true">${k === 'z' ? HACHE.replace('id="hz"', 'id="hzi"') + F.z(0, 0).replace('#hz', '#hzi') : `<rect width="1" height="1" rx=".13" fill="#e4ecef"/>${k === 'p' ? PION + ' fill="#31504a"/>' : ''}${k === 'n' ? '<circle cx=".5" cy=".5" r=".33" fill="#6b4fb3"/><path d="M.42 .41L.53 .32V.69" fill="none" stroke="#fff" stroke-width=".085" stroke-linecap="round" stroke-linejoin="round"/>' : F[k](0, 0)}`}</svg>`;

/* ---------- Le dessin libre : comme sur une feuille transparente posée sur l'échiquier ---------- */
const EP = [.075, .135, .25], epais = () => EP[S.npe] ? S.npe : 1, n2 = v => Math.round(v * 1000) / 1000, sens = (B, x, y) => (B.ori || 1) > 0 ? [x, y] : [8 - x, 8 - y]; // EP : la largeur du trait, en cases ; sens : l'échiquier retourné retourne aussi le dessin
function courbe(B, P) { // une ligne douce, qui passe par les milieux
  const q = i => sens(B, P[2 * i] / 100, P[2 * i + 1] / 100).map(n2), n = P.length / 2, [x, y] = q(0); let h = `M${x} ${y}`; if (n < 2) return h + 'h.001'; for (let i = 1; i < n - 1; i++) { const [a, b] = q(i), [c, d] = q(i + 1); h += `Q${a} ${b} ${n2((a + c) / 2)} ${n2((b + d) / 2)}`; } const [u, v] = q(n - 1); return h + `L${u} ${v}`;
}
const ligne = (B, [c, e, P]) => { const d = courbe(B, P), k = COULS[c] || COULS[0]; return `<path d="${d}" stroke="${k[2]}" stroke-width="${n2(EP[e] + .05)}"/><path d="${d}" stroke="${k[1]}" stroke-width="${EP[e]}"/>`; }, lignes = (B, L) => L && L.length ? `<g fill="none" stroke-linecap="round" stroke-linejoin="round">${L.map(x => ligne(B, x)).join('')}</g>` : '';
const aSeg = (x, y, a, b, c, d) => { const l = (c - a) ** 2 + (d - b) ** 2, t = l ? Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (d - b)) / l)) : 0; return Math.hypot(a + (c - a) * t - x, b + (d - b) * t - y); }; // de ce point à ce segment
const aLigne = (x, y, P) => { if (P.length < 4) return Math.hypot(P[0] - x, P[1] - y); let m = 1e9; for (let i = 0; i + 3 < P.length; i += 2) m = Math.min(m, aSeg(x, y, P[i], P[i + 1], P[i + 2], P[i + 3])); return m; };
function alleger(P, e = 2.2) { // les points inutiles s'en vont, le dessin reste le même
  if (P.length < 6) return P; let k = -1, m = e; const n = P.length; for (let i = 2; i < n - 2; i += 2) { const d = aSeg(P[i], P[i + 1], P[0], P[1], P[n - 2], P[n - 1]); if (d > m) { m = d; k = i; } } if (k < 0) return [P[0], P[1], P[n - 2], P[n - 1]]; return [...alleger(P.slice(0, k + 2), e).slice(0, -2), ...alleger(P.slice(k), e)];
}
const ici = (B, e, r) => sens(B, (e.clientX - r.left) / r.width * 8, (e.clientY - r.top) / r.height * 8).map(v => Math.round(v * 100)); // le doigt, en centièmes de case
/* un geste sur l'échiquier : va(x, y) à chaque pas, fin(lâché) au bout */
function geste(B, e, va, fin) {
  const el = B.el, id = e.pointerId, r = el.getBoundingClientRect(), pas = v => { if (v.pointerId !== id) return; const L = v.getCoalescedEvents ? v.getCoalescedEvents() : []; for (const w of L.length ? L : [v]) va(...ici(B, w, r)); }, bout = v => { if (v.pointerId !== id) return; el.removeEventListener('pointermove', pas); el.removeEventListener('pointerup', bout); el.removeEventListener('pointercancel', bout); if (v.type === 'pointerup') va(...ici(B, v, r)); /* un geste vif finit là où le doigt se lève */ fin(v.type === 'pointerup'); };
  try { el.setPointerCapture(id); } catch (x) {} B.sel = -1; B.tr = B.dr = null; if (B.expl && window.PHR) PHR.seul(); el.addEventListener('pointermove', pas); el.addEventListener('pointerup', bout); el.addEventListener('pointercancel', bout); va(...ici(B, e, r)); return true;
}
function dessiner(B, e) { // le trait suit le doigt ; il n'est rangé qu'une fois le doigt levé
  const T = [coul(), epais(), []], P = T[2], o = document.createElement('div'); o.className = 'nb'; o.innerHTML = svg(lignes(B, [[T[0], T[1], [0, 0]]])); const L = o.querySelectorAll('path'); let att = 0; B.nh.after(o);
  return geste(B, e, (x, y) => { if (x < -45 || y < -45 || x > 845 || y > 845) return; x = Math.max(0, Math.min(800, x)); y = Math.max(0, Math.min(800, y)); const n = P.length; if (n && Math.hypot(x - P[n - 2], y - P[n - 1]) < 5) return; P.push(x, y); if (!att) att = requestAnimationFrame(() => { att = 0; const d = courbe(B, P); L.forEach(p => p.setAttribute('d', d)); }); },
    ok => { cancelAnimationFrame(att); o.remove(); if (P.length < 2 || !ok && (P.length < 8 || window.BORD && BORD.pris)) return; /* le téléphone a pris le geste : le bout de trait ne reste pas */ memo(B); const q = B.rq; (q.px = q.px || []).push([T[0], T[1], alleger(P)]); if (q.px.length > 150) q.px.shift(); B.draw(); garder(B); });
}
/* La gomme : un toucher enlève une seule chose, celle qu'on touche ; frotter efface sous le doigt, et seulement une sorte de choses à la fois (les traits, ou les flèches, ou les cases) */
const GR = 30; function frotter(B, e) {
  const o = document.createElement('i'); o.className = 'ngo'; B.el.append(o); const q = B.rq, s0 = B.at(e); let x0 = null, y0 = 0, X = 0, Y = 0, frotte = 0, sorte = '', fait = 0; const voir = (x, y) => { const [a, b] = sens(B, x / 100, y / 100); o.style.left = a * 12.5 + '%'; o.style.top = b * 12.5 + '%'; };
  const note = () => { if (!fait) { fait = 1; memo(B); } }, centre = c => { const s = sqOf(c); return [(s & 7) * 100 + 50, (7 - (s >> 4)) * 100 + 50]; };
  const passe = (x, y) => {
    let ch = 0; if (!sorte || sorte === 't') { const N = []; let t = 0; for (const T of q.px || []) { if (aLigne(x, y, T[2]) > GR + EP[T[1]] * 40) { N.push(T); continue; } t = 1; for (const P of couper(T[2], x, y, GR + EP[T[1]] * 40)) N.push([T[0], T[1], P]); } if (t) { note(); sorte = 't'; q.px = N; ch = 1; } }
    if (!sorte || sorte === 'f') for (const k of Object.keys(q.d || {})) if (k.length === 4 && aSeg(x, y, ...centre(k.slice(0, 2)), ...centre(k.slice(2))) < 17) { note(); sorte = 'f'; delete q.d[k]; delete B.notes[k]; ch = 1; }
    if ((!sorte || sorte === 'c') && x >= 0 && y >= 0 && x < 800 && y < 800) { const c = 'abcdefgh'[x / 100 | 0] + (8 - (y / 100 | 0)), [a, b] = centre(c), r = q.r || {}, K = Object.keys(r).filter(k => k.slice(0, 2) === c), i = (q.nu || []).indexOf(c); if (Math.abs(a - x) < 34 && Math.abs(b - y) < 34 && (K.length || i >= 0 || c in (q.d || {}))) { note(); sorte = 'c'; for (const k of K) delete r[k]; if (i >= 0) q.nu.splice(i, 1); delete q.d[c]; ch = 1; } }
    return ch;
  };
  return geste(B, e, (x, y) => { voir(x, y); if (x0 === null) { x0 = X = x; y0 = Y = y; return; } if (!frotte) { if (Math.hypot(x - x0, y - y0) < 22) return; frotte = 1; if (passe(x0, y0)) B.draw(); } const n = Math.max(1, Math.ceil(Math.hypot(x - X, y - Y) / 14)); let ch = 0; for (let i = 1; i <= n; i++) ch = passe(X + (x - X) * i / n, Y + (y - Y) * i / n) || ch; X = x; Y = y; if (ch) B.draw(); },
    ok => { o.remove(); if (!ok && !frotte) return; if (!frotte) { B.pt = sens(B, x0 / 100, y0 / 100); if (s0 >= 0) gommer(B, s0); } else { if (q.px) q.px = q.px.map(T => [T[0], T[1], alleger(T[2])]); if (!fait) dire(rienIci(q)); else if (sorte === 'f' && B.o.efface) B.o.efface(); } garder(B); });
}
function couper(P, x, y, r) { // ce qui reste d'un trait quand la gomme passe là
  const L = []; for (let i = 0; i < P.length; i += 2) { if (i) { const a = P[i - 2], b = P[i - 1], n = Math.ceil(Math.hypot(P[i] - a, P[i + 1] - b) / 7); for (let j = 1; j < n; j++) L.push([a + (P[i] - a) * j / n, b + (P[i + 1] - b) * j / n]); } L.push([P[i], P[i + 1]]); }
  const R = []; let c = []; for (const [a, b] of L) if (Math.hypot(a - x, b - y) < r) { if (c.length > 2) R.push(c); c = []; } else c.push(Math.round(a), Math.round(b)); if (c.length > 2) R.push(c); return R;
}
const rienIci = q => (q.g || []).some(z => z.v !== 0) ? 'Rien à effacer ici. Ce qui est gelé ne bouge pas.' : 'Rien à effacer ici.';

/* ---------- Sur l'échiquier : une couche sous les pièces, une couche dessus ---------- */
const svg = h => h ? `<svg viewBox="0 0 8 8">${h}</svg>` : '';
const la = (B, k, r) => r[k] === 1 || r[k] === B.g.b[sqOf(k.slice(0, 2))]; // « pièce en danger » : c'est toujours la même pièce sur cette case
const TEINTE = [['#ffd096', '#a9651a'], ['#bcd8ff', '#3a67b4'], ['#d8c8fa', '#6b4fb3']];
function couches(B) {
  if (!B.cp) return; { const c = $('#cray'); if (c && B.el === $('#ech')) c.classList.toggle('nn', plein(B)); } if (!B.nb || B.nb.parentNode !== B.el) { B.nb = document.createElement('div'); B.nb.className = 'nb'; B.el.insertBefore(B.nb, B.cp); B.nh = document.createElement('div'); B.nh.className = 'nb'; B.cp.after(B.nh); B.nb0 = B.nh0 = ''; }
  const q = B.rq || {}, V = B.vf && B.vf.f === B.fd ? B.vf : null, P = s => { const p = B.xy(s); return [p[0], p[1]]; }; let a = '', b = '';
  const une = (r, nu) => { let u = '', o = ''; for (const k in r || {}) { const s = sqOf(k.slice(0, 2)), t = k[2], [x, y] = P(s); if (/\d/.test(t)) u = F.w(x, y, +t) + u; else if (t === 'p') { if (la(B, k, r)) o += F.p(x, y); } else if (t === 'z') u = F.z(x, y) + u; else u += t === 'l' ? F.l(x, y, B.g.b[s]) : F.c(x, y); } (nu || []).forEach((c, i) => { const [x, y] = P(sqOf(c)); o += F.n(x, y, i + 1); }); return [u, o]; };
  for (const c of q.g || []) if (c.v !== 0) { const [u, o] = une(c.r, c.nu); let t = ''; for (const k in c.d) if (k.length === 2) { const [x, y] = P(sqOf(k)), [f, l] = TEINTE[c.d[k]] || TEINTE[2]; t += `<rect x="${x + .04}" y="${y + .04}" width=".92" height=".92" rx=".1" fill="${f}" stroke="${l}" stroke-width=".04"/>`; } const fl = TRAITS.dessus({ g: B.g, marks: {}, xy: s => B.xy(s) }, c.d).h.replace(/^<svg[^>]*>|<\/svg>$/g, ''); if (t || u) a += `<g opacity=".5">${t}${u}</g>`; { const l = lignes(B, c.px); if (fl || o || l) b += `<g opacity=".48">${fl}${o}${l}</g>`; } } // gelé : plus pâle, sous le reste
  { const [u, o] = une(q.r, q.nu); a += u; b += o + lignes(B, q.px); } if (V) { for (const s of V.m) b += F.m(...P(s)); for (const [s, k] of V.v) b += F.v(...P(s), k); }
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
/* La feuille posée sur l'échiquier. Une autre position, sans rapport avec la précédente (un autre exercice) : une feuille neuve */
const vierge = () => ({ d: {}, n: {}, r: {}, nu: [], px: [], g: [] }), copie = x => { x = JSON.parse(JSON.stringify(x)); return { d: x[0] || {}, n: {}, r: x[1] || {}, nu: x[2] || [], g: x[3] || [], px: x[4] || [] }; };
function feuille(B, g) {
  if (B.o.sans || window.SUITE && SUITE.en || window.PHR && PHR.ailleurs === B) return vierge(); const f = g.fen(), P = B.o.garde, J = B.fj = B.fj || {};
  if (P && P.res) { const q = B.parPos[f] && B.parPos[f].lue ? B.parPos[f] : relue(B, P, f); q.n = J[f] = J[f] || {}; return B.fe = q; }
  if (f !== B.fd) ranger(); const b = photo(g); if (!B.fe) B.fe = lire(B, f) || vierge(); else if (!P && B.fb && !(f in J)) { let n = 0; for (const s of new Set([...Object.keys(B.fb), ...Object.keys(b)])) if (B.fb[s] !== b[s]) n++; if (n > 8) { B.fe = vierge(); B.hi = []; } }
  B.fb = b; B.fe.n = J[f] = J[f] || {}; return B.fe;
}
function relue(B, P, f) { // une partie finie : la feuille telle qu'elle était à ce moment-là
  if (B.rl !== P) { B.rl = P; B.rk = P.u.map((_, i) => clef(EIN.pos(P, i)[0].fen())); B.rk.push(clef(EIN.pos(P, P.u.length)[0].fen())); } const N = P.no || {}; let i = B.rk.lastIndexOf(clef(f)); while (i >= 0 && !(B.rk[i] in N)) i--; const x = i >= 0 && N[B.rk[i]]; return Object.assign(x ? copie(x) : vierge(), { lue: 1 });
}
const ota = (r, c) => { for (const k in r) if (k.slice(0, 2) === c && /\d/.test(k[2])) delete r[k]; };
{ const Q = EIN.Board.prototype, draw0 = Q.draw, trait0 = Q.trait, tracer0 = Q.tracer, set0 = Q.set;
  Q.set = function (g, m, ...a) { if (!this.o.sans) reporter(this, g, m); return set0.call(this, g, m, ...a); };
  Q.draw = function (...a) { const t = this.tr; if (t && /^[lzwq]$/.test(t.c) && (t.z !== t.a || this.peint)) { if (!this.peint) { memo(this); this.peint = new Set(); etale(this, t.a, t.c); } etale(this, t.z, t.c); } const r = draw0.apply(this, a); couches(this); peindre(this); return r; }; // le doigt glisse : il peint les cases
  Q.trait = function (e) { if (CRAY.on && !e.button && (CRAY.c === 'b' || CRAY.c === 'k') && !this.o.sans && this.nh && !this.el.querySelector('.promo')) return CRAY.c === 'b' ? dessiner(this, e) : frotter(this, e); const c = this.el.getBoundingClientRect(); this.pt = [(e.clientX - c.left) / c.width * 8, (e.clientY - c.top) / c.height * 8]; const vieux = this.peint; this.peint = null; const r = trait0.call(this, e); this.trf = 0; if (r && this.tr && this.tr.c === 'j') { this.tr.c = 0; this.trf = 1; } /* « J'ai peur » : la flèche se voit pendant que je la trace */ if (!r) this.peint = vieux; else if (this.expl && window.PHR) PHR.seul(); return r; };
  Q.tracer = function (a, z, c) { if (this.trf) { this.trf = 0; this.draw(); return PEUR.trace(this, a, z); } if (typeof c === 'number' && !(a === z && this.g.b[a] && eventail(this, a, c))) { if (a !== z || !this.g.b[a]) { memo(this); tracer0.call(this, a, z, c); } } else if (typeof c !== 'number') poser(this, a, z, c); garder(this); };
  Q.effacer = function () { raser(this); };
}
const etale = (B, s, t) => { if (s < 0 || B.peint.has(s)) return; B.peint.add(s); if (peint(t)) { const p = t === 'w' && !!B.g.b[[...B.peint][0]], r = B.rq.r = B.rq.r || {}; if (t === 'w' && !!B.g.b[s] !== p) return; /* parti d'une pièce, le doigt ne colore que des pièces ; parti d'une case, que des cases */ if (p) teindre(B, s, coul()); else { ota(r, name(s)); r[name(s) + coul()] = 1; } return; } (B.rq.r = B.rq.r || {})[name(s) + t] = 1; };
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
  { const X = sens(B, x, y).map(v => v * 100); let l = -1, m = 1e9; (q.px || []).forEach((T, j) => { const d = aLigne(X[0], X[1], T[2]) - EP[T[1]] * 50; if (d < 24 && d <= m) { m = d; l = j; } }); if (l >= 0 && (!mieux || m / 100 < d0)) { memo(B); q.px.splice(l, 1); return B.draw(); } }
  const c = name(s), i = (q.nu || []).indexOf(c), r = q.r || {}, tp = B.tp && B.tp[s] !== undefined, t = ['p', 'c', 'l', ...(tp ? [] : ['z', 0, 1, 2, 3, 4, 5, 6])].find(t => r[c + t] && (t !== 'p' || la(B, c + t, r))); if (!mieux && i < 0 && t === undefined && !tp && !(c in q.d)) return dire(rienIci(q));
  memo(B); if (mieux) { delete q.d[mieux]; delete B.notes[mieux]; } else if (i >= 0) q.nu.splice(i, 1); else if (t !== undefined) delete r[c + t]; else if (tp) teindre(B, s, -1); else delete q.d[c]; B.draw(); if (mieux && B.o.efface) B.o.efface();
}
/* Geler : ce qui est dessiné passe dessous, plus pâle, à l'abri de la gomme */
const vide = q => !Object.keys(q.d || {}).length && !Object.keys(q.r || {}).length && !(q.nu || []).length && !(q.px || []).length, couche1 = q => ({ d: q.d, r: q.r || {}, nu: q.nu || [], px: q.px || [], v: 1 });
function geler(B) { // une fois gelé, le doigt dessine librement par-dessus
  const q = B.rq, stylo = t => { CRAY.c = 'b'; avant0 = 'b'; const p = $('.nop'); if (p && p.choix) p.choix(); dire(t); }; if (vide(q)) return stylo('Rien ne bouge plus. Dessine avec ton doigt.'); if ((q.g || []).length > 4) return dire('Cinq couches, c’est le maximum. Reprends-en une.');
  memo(B); (q.g = q.g || []).push(couche1(q)); q.d = B.des = {}; nets(B); q.r = {}; q.nu = []; q.px = []; B.draw(); if (B.o.efface) B.o.efface(); garder(B); rangs(B); stylo('Gelé ! Dessine par-dessus, avec ton doigt.');
}
function reprendre(B, i) { const q = B.rq, c = q.g[i]; if (!c) return; memo(B); if (!vide(q)) q.g.push(couche1(q)); q.g.splice(i, 1); q.d = B.des = { ...c.d }; nets(B); q.r = { ...c.r }; q.nu = [...c.nu]; q.px = [...c.px || []]; B.draw(); garder(B); rangs(B); dire('Tu as repris cette couche. Les autres restent gelées.'); }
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
  if (peint(t)) { const k = coul(), c = name(s); memo(B); if (v && t === 'w') teindre(B, s, B.tp && B.tp[s] === k ? -1 : k); else { const y = r[c + k]; ota(r, c); if (!y) r[c + k] = 1; } return B.draw(); } // la même couleur une deuxième fois : elle s'en va
  if (t === 'p' && !v) return dire('Ici, il n’y a pas de pièce. Touche une pièce.'); let L = null; if (t === 'l' && v) { L = cases(g, s); if (!L.length) return dire('Cette pièce ne peut aller nulle part.'); } if (t === 'z' && v && Math.sign(v) !== camp(B)) L = attaque(g, s);
  memo(B); if (L) bascule(r, L, t); else if (t === 'n') { const i = nu.indexOf(name(s)); if (i >= 0) nu.splice(i, 1); else if (nu.length < 9) nu.push(name(s)); } else if (r[name(s) + t] && (t !== 'p' || la(B, name(s) + t, r))) delete r[name(s) + t]; else r[name(s) + t] = t === 'p' ? v : 1; B.draw();
}
/* revenir en arrière, un trait à la fois */
const nets = B => { B.rq.n = B.notes = {}; if (B.fj) B.fj[B.fd] = B.notes; }, etat = q => JSON.stringify([q.d || {}, q.r || {}, q.nu || [], q.g || [], q.px || []]);
function memo(B) { B.vf = null; const q = B.rq; if (!q) return; (B.hi = B.hi || []).push([B.fd, JSON.stringify([q.d || {}, q.r || {}, q.nu || [], q.g || [], B.tp || {}, q.px || []])]); if (B.hi.length > 60) B.hi.shift(); }
function defaire(B) { // un geste fait à un autre moment de la partie se retire aussi ; la couleur d'une pièce, seulement là où elle a été posée
  const q = B.rq, H = B.hi || []; let x, y; do { x = H.pop(); if (!x) return dire('Rien à retirer.'); y = JSON.parse(x[1]); } while (x[0] !== B.fd && etat(q) === JSON.stringify([y[0], y[1], y[2], y[3], y[5] || []]));
  const [d, r, nu, G, T, px] = y; q.px = px || []; if (B.tb && x[0] === B.fd) changer(B, T); q.d = B.des = d; q.r = r; q.nu = nu; q.g = G; rangs(B); for (const k in B.notes) if (!(k in d)) delete B.notes[k]; B.vf = null; B.draw(); if (B.o.efface) B.o.efface(); garder(B);
}

/* ---------- Garder ---------- */
const clef = f => f.split(' ').slice(0, 2).join(' ');
function garder(B) {
  const P = B.o.garde, q = B.rq; if (!P || !q || q !== B.fe) return; const rien = vide(q) && !(q.g || []).length, N = P.no = P.no || {}, k = clef(B.fd);
  if (rien) { delete P.nf; for (const j in N) if (j !== k && !N[j]) delete N[j]; if (Object.keys(N).length) N[k] = 0; else delete P.no; } else { P.nf = k; N[k] = JSON.parse(JSON.stringify([q.d || {}, q.r || {}, q.nu || [], q.g || [], ...(q.px && q.px.length ? [q.px] : [])])); for (const j in N) { if (JSON.stringify(N).length < 6e4) break; if (j !== k) delete N[j]; } } // les plus anciennes laissent la place
  if (P.u && S.partie === P) EIN.save();
}
const lire = (B, f) => { const P = B.o.garde, N = P && P.no, x = N && (P.nf ? N[P.nf] : N[clef(f)]); return x ? copie(x) : null; };
const texte = f => { const x = (S.ndp || {})[clef(f)]; return x && x[0] || ''; }, liste = () => Object.values(S.ndp || {}).filter(x => x && x[0] && x[2]).sort((a, b) => b[1] - a[1]);
function ecrire(f, t) { const N = S.ndp = S.ndp || {}, k = clef(f); if (t) N[k] = [t, Date.now(), f]; else if (N[k]) N[k] = [0, Date.now()]; const L = Object.keys(N).sort((a, b) => N[b][1] - N[a][1]); for (const x of L.slice(60)) delete N[x]; EIN.save(); }

/* ---------- Quelques mots ---------- */
function mots(B) { // ma note, sous la bulle, dès que la position a la sienne
  if (B.el !== $('#ech')) return; const z = $('.cote'); if (!z) return; const t = B.o.mots === 0 ? '' : texte(B.fd); let n = $('.mno'); if (!t) { if (n) n.remove(); return; } if (!n) { n = document.createElement('button'); n.className = 'mno'; $('.bas').after(n); } if (n.dataset.t !== t) { n.dataset.t = t; n.innerHTML = `${ic('feuille')}<span>${esc(t)}</span><i class="mnx" role="button" aria-label="Supprimer ma note">${ic('croix')}</i>`; } n.onclick = e => { if (!e.target.closest('.mnx')) return noter(B); if (n.dataset.sur) { ecrire(B.fd, ''); return B.draw(); } n.dataset.sur = 1; n.querySelector('span').textContent = 'Touche encore la croix pour supprimer cette note.'; setTimeout(() => { if (n.isConnected && n.dataset.sur) { delete n.dataset.sur; n.dataset.t = ''; mots(B); } }, 3500); };
}
function noter(B) {
  const f = B.fd, d = EIN.fenetre('Ma note', `<p class="info" style="margin-bottom:14px">Sur cette position : ton plan, ce que tu surveilles, ce qu’il faut retenir. Tu la retrouveras ici, et dans « Mon carnet », sur l’accueil.</p><textarea id="ntx" rows="5" maxlength="500" aria-label="Ma note" placeholder="Mon plan : …">${esc(texte(f))}</textarea><div class="outils" style="margin:0">${texte(f) ? `<button class="btn alt" id="ntd">${ic('poubelle')}Supprimer</button>` : ''}<button class="btn" id="nto">C’est noté</button></div>`); { const x = d.querySelector('#ntd'); if (x) x.onclick = () => { ecrire(f, ''); d.querySelector('#lx').click(); B.draw(); }; }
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
const titre = () => { if (CRAY.c === 'j' && window.PEUR && PEUR.en) { const z = $('.nopt'); if (z) z.innerHTML = PEUR.mot(); return; } const z = $('.nopt'), o = OUT.find(x => x[0] === CRAY.c) || OUT.find(x => x[0] === 0); if (z) z.innerHTML = `<span class="nopx"><b>${o[1]}.</b> ${o[2]}</span>${o[0] === 'k' ? ' <button data-cr="x">Tout effacer</button>' : ''}${peint(o[0]) || o[0] === 'b' ? `<span class="nopk" role="group" aria-label="De quelle couleur ?">${COULS.map((c, i) => `<button data-co="${i}" aria-label="${c[0]}" title="${c[0]}" aria-pressed="${i === coul()}" style="--k:${c[1]};--l:${c[2]}"></button>`).join('')}${o[0] === 'b' ? `<button class="nope" data-ep aria-label="Épaisseur du trait : ${['fine', 'moyenne', 'large'][epais()]}" title="Épaisseur du trait">${EP.map((_, i) => `<i class="${i === epais() ? 'on' : ''}"></i>`).join('')}</button>` : ''}</span>` : ''}`; };
function palette(B) { // B : l'échiquier, ou rien pour ranger
  const vieux = $('.nop'); if (vieux) vieux.remove(); ranger(); if (window.PEUR && PEUR.en) PEUR.quitter(); if (!B) { if (B === null) return; const z = ($('#ech') || {}).board; if (z && z.vf) { z.vf = null; z.draw(); } return; } const bas = $('.bas'), z = $('.cote>.outils'); if (!bas || !z) return;
  if (CRAY.c === 'k' || CRAY.c === 'j' && !(window.PEUR && PEUR.veut)) CRAY.c = avant0; /* on rouvre avec le dernier outil de dessin, pas avec la gomme */ if (!(S.nqv > 1)) { S.nqv = 2; CRAY.c = 'b'; EIN.save(1); } /* la première fois, le dessin libre se présente tout seul */ const p = document.createElement('div'); p.className = 'nop'; p.innerHTML = `<p class="nopt" aria-live="polite"></p><div class="nopc" role="group" aria-label="Les couches gelées" hidden></div><div class="nopo" role="group" aria-label="Que veux-tu poser ?">${OUT.map(([k, t]) => `<button class="cr" data-cr="${k}" aria-label="${t}" title="${t}">${icone(k)}</button>`).join('')}${window.PEUR && !B.o.pur && !(window.QUEST && QUEST.en) ? `<button class="cr crp" data-cr="j" aria-label="J’ai peur d’un de ses coups" title="J’ai peur d’un de ses coups">${ic('peur')}<span>J’ai peur</span></button>` : ''}</div>`; ($('.mno') || bas).after(p);
  let c = z.querySelector('.crayb'); if (!c) { c = document.createElement('div'); c.className = 'crayb'; z.append(c); }
  const enq = () => window.QUEST && QUEST.en, sim = () => { const m = $('#monid'); return m && !m.hidden && window.IDEE && !enq(); }, choix = () => { p.querySelectorAll('.cr').forEach(b => b.setAttribute('aria-pressed', b.dataset.cr === String(CRAY.c))); ouverte = -1; rangs(B); titre(); };
  c.innerHTML = `<button class="ico" data-cr="u" aria-label="Retirer le dernier trait" title="Retirer le dernier trait">${ic('undo')}</button><button class="ico" data-cr="x" aria-label="Tout effacer" title="Tout effacer">${ic('poubelle')}</button><button class="ico" data-cr="g" aria-label="Geler, puis dessiner par-dessus" title="Geler, puis dessiner par-dessus">${ic('flocon')}</button><button class="ico" data-cr="m" aria-label="Écrire quelques mots" title="Écrire quelques mots">${ic('feuille')}</button>${enq() || B.o.pur ? '' : '<button class="btn alt" data-cr="v">Vérifier</button>'}${sim() ? '<button class="btn alt" data-cr="s">Simuler</button>' : ''}<button class="btn" data-cr="f">Fini</button>`;
  const f = e => { const co = e.target.closest('[data-co]'); if (co) { S.npc = +co.dataset.co; EIN.save(1); clearTimeout(dt); for (const x of ['b', 'w', 'q']) p.querySelector(`[data-cr=${x}]`).innerHTML = icone(x); return titre(); } if (e.target.closest('[data-ep]')) { S.npe = (epais() + 1) % 3; EIN.save(1); clearTimeout(dt); return titre(); } const ca = e.target.closest('[data-ca]'), cb = e.target.closest('[data-cb]'); if (ca) return couche(B, +ca.dataset.ca); if (cb) return agir(B, cb.dataset.cb); const k = (e.target.closest('[data-cr]') || { dataset: {} }).dataset.cr; if (!k) return; if (k === 'g') return geler(B); if (k === 'f') { EIN.outils.crayon(0); return fini(B); } if (k === 's') { IDEE.prep = Object.keys(B.des).filter(x => x.length === 4); $('#monid').click(); return; } /* mes flèches deviennent les premiers coups de la simulation */ if (k === 'x') return toutEffacer(B); if (k === 'xt') { raser(B); return dire('Tout est effacé. La flèche, à gauche, remet tout.'); } if (k === 'xd') { raser(B, 1); return dire('Le dessus est effacé. Ce qui est gelé reste.'); } if (k === 'u') return defaire(B); if (k === 'm') return noter(B); if (k === 'v') return verifier(B); const av1 = CRAY.c; CRAY.c = (k === 'k' || k === 'j') && CRAY.c === k ? avant0 : /^\d$/.test(k) ? +k : k; if (CRAY.c !== 'k' && CRAY.c !== 'j') avant0 = CRAY.c; if (CRAY.c === 'j') PEUR.commencer(B); else if (av1 === 'j') PEUR.quitter(); clearTimeout(dt); choix(); };
  c.onclick = p.onclick = f; p.choix = choix; if (CRAY.c === 'j') PEUR.commencer(B); choix();
}
const plein = B => { const q = B.fe || B.rq || {}; return !vide(q) || (q.g || []).length > 0 || !!B.tp && Object.keys(B.tp).length > 0; };
function raser(B, dessus) { // d'un seul coup : les dessins, les couleurs, et ce qui est gelé, sauf si je ne veux effacer que le dessus
  memo(B); const q = B.rq; q.d = B.des = {}; for (const k in B.notes) delete B.notes[k]; q.r = {}; q.nu = []; q.px = []; if (!dessus) q.g = []; if (B.tb && B.tp && Object.keys(B.tp).length) { B.tf = new Map(); changer(B, {}); } ouverte = -1; B.draw(); if (B.o.efface) B.o.efface(); garder(B); rangs(B);
}
function toutEffacer(B) {
  const q = B.rq, haut = !vide(q) || B.tp && Object.keys(B.tp).length, z = $('.nopt'); if (!plein(B)) return dire('Rien à effacer.');
  if (haut && (q.g || []).length && z) { clearTimeout(dt); z.innerHTML = '<b class="nopg">Effacer quoi ?</b><button data-cr="xt">Tout</button><button data-cr="xd">Le dessus seulement</button>'; return; }
  raser(B); dire('Tout est effacé. La flèche, à gauche, remet tout.');
}
/* « Fini » : mes notes restent, et c'est dit. D'ici, je peux aussi tout effacer d'un coup. Dès que je touche autre chose, cette ligne s'en va */
const ranger = () => { const z = $('.nofi'); if (z) z.remove(); };
function fini(B) {
  ranger(); const bas = $('.bas'); if (!bas || !plein(B)) return; const z = document.createElement('div'); z.className = 'nofi'; z.setAttribute('role', 'status'); const va = (t, b) => { z.innerHTML = `<p>${t}</p><div>${b}</div>`; };
  va('<b>Tes notes restent</b>, coup après coup.', `<button data-nf="g">Garder</button><button data-nf="x">${ic('poubelle')}Tout effacer</button>`); ($('.mno') || bas).after(z);
  z.onclick = e => { const k = (e.target.closest('[data-nf]') || { dataset: {} }).dataset.nf; if (k === 'x') { raser(B); va('<b>Tout est effacé.</b>', `<button data-nf="u">${ic('undo')}Annuler</button>`); } else if (k) { if (k === 'u') defaire(B); ranger(); } };
  const loin = e => { if (z.isConnected && z.contains(e.target)) return; document.removeEventListener('pointerup', loin, true); setTimeout(() => { if (z.isConnected) z.remove(); }, 30); }; setTimeout(() => document.addEventListener('pointerup', loin, true), 60);
}

/* ---------- Einstein regarde mes repères ---------- */
const nomP = (g, s, C) => `${g.b[s] * C > 0 ? Math.abs(g.b[s]) > 3 && Math.abs(g.b[s]) < 6 ? 'ta' : 'ton' : Math.abs(g.b[s]) > 3 && Math.abs(g.b[s]) < 6 ? 'sa' : 'son'} ${['', 'pion', 'cavalier', 'fou', 'tour', 'dame', 'roi'][Math.abs(g.b[s])]} ${name(s)}`, fem = (g, s) => Math.abs(g.b[s]) > 3 && Math.abs(g.b[s]) < 6;
const contre = (g, s, c) => { const L = []; for (let q = 0; q < 120; q++) if (!(q & 136) && g.b[q] * c > 0 && SIGNES.voit(g, q, s) === 1) L.push(q); return L.sort((a, b) => Math.abs(g.b[a]) - Math.abs(g.b[b])); }; // les pièces du camp c qui visent cette case, de la moins chère à la plus chère
function verifier(B) {
  const g = B.g, C = camp(B), r = Object.assign({}, ...((B.rq || {}).g || []).filter(c => c.v !== 0).map(c => c.r), (B.rq || {}).r || {}), prend = t => Object.keys(r).filter(k => k[2] === t).map(k => sqOf(k.slice(0, 2))), P = prend('p'), Z = prend('z'), Lb = prend('l'), v = [], m = [], bien = [], non = [], att = []; if (B.o.aide) B.o.aide();
  if (!P.length && !Z.length && !Lb.length) return prof('<b>Pose d’abord tes repères.</b> Les pièces en danger, les zones qu’il surveille, tes cases libres. Ensuite, je regarde !', 'joie');
  for (const s of P) { if (!g.b[s] || !la(B, name(s) + 'p', r)) continue; if (enPrise(g, s)) { v.push([s, 1]); bien.push(nomP(g, s, C)); continue; } const A = contre(g, s, -Math.sign(g.b[s])); v.push([s, 0]); non.push(A.length ? `${nomP(g, s, C)} est ${fem(g, s) ? 'attaquée, mais bien protégée' : 'attaqué, mais bien protégé'}` : `${nomP(g, s, C)} ne risque rien : personne ne l’attaque`); }
  if (P.length || !Z.length && !Lb.length) for (let s = 0; s < 120; s++) if (!(s & 136) && g.b[s] * C > 0 && Math.abs(g.b[s]) < 6 && !P.includes(s) && enPrise(g, s)) m.push(s);
  for (const s of Z) if (g.att(s, -C)) v.push([s, 1]); else { v.push([s, 0]); non.push(`${name(s)} n’est pas en danger : aucune de ses pièces ne la vise`); }
  const mienne = s => contre(g, s, C).length || g.moves().some(x => to(x) === s && g.b[from(x)] * C > 0); for (const s of Lb) { if (g.b[s] * C > 0 || !mienne(s)) continue; const A = contre(g, s, -C); if (A.length) { v.push([s, 2]); att.push([s, `${name(s)} est surveillée par ${nomP(g, A[0], C)}`]); } else v.push([s, 1]); }
  const deux = L => L.slice(0, 2).join(' ; '), et = L => L.length > 1 ? `${L.slice(0, -1).join(', ')} et ${L[L.length - 1]}` : L[0], net = !non.length && !m.length && !att.length;
  let t = net ? `${BLAGUES.mot('fort')}<b>Tout est juste.</b> ${bien.length ? `${cap0(et(bien))} : en danger, c’est bien vu.` : Z.length ? 'Tu vois tout ce qu’il surveille.' : 'Ces cases sont vraiment libres.'}` : '';
  if (!net) { if (bien.length) t += `<b>Bien vu :</b> ${et(bien)}, en danger. `; if (m.length) t += `${bien.length ? '<br>' : ''}<b>Il t’en manque ${m.length > 1 ? m.length : 'une'} :</b> ${et(m.slice(0, 3).map(s => { const A = contre(g, s, -C); return nomP(g, s, C) + (A.length ? `, que vise ${nomP(g, A[0], C)}` : ''); }))}. `; if (non.length) t += `${t ? '<br>' : ''}<b>À revoir :</b> ${deux(non)}. `; if (att.length) t += `${t ? '<br>' : ''}<b>Attention :</b> ${deux(att.map(x => x[1]))}. `; }
  prof(t, net ? 'fou' : m.length ? 'severe' : non.length ? 'clin' : 'pense'); const b = $('.bulle'), z = $('.bas'); if (b && z && b.offsetHeight > z.clientHeight - 6) EIN.outils.crayon(0); /* petit écran : la palette laisse la place à sa réponse */ z.scrollTop = 0; B.vf = { f: B.fd, v, m }; B.draw();
}
return { geler, gommer, eventail, reprendre, palette, feuille, lire, garder, noter, texte, tuile, carnet, verifier, defaire, cases, attaque, OUT, icone, COULS };
})();
