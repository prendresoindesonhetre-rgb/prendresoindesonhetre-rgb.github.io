/* Les dessins posés sur l'échiquier : des couleurs douces, et trois signes seulement, le rond, la case colorée et la flèche (voir « regle »). */
window.TRAITS = (() => {
/* la couleur, puis son contour */
const C = { toi: ['#8adbb1', '#2b7d59'], lui: ['#f9a59b', '#b04a40'], att: ['#ffc271', '#a9651a'], pro: ['#a5caff', '#3a67b4'], voir: ['#ffe38f', '#94731a'], idee: ['#cbb6f7', '#6b4fb3'], cite: ['#d9c9fb', '#6b4fb3'] };
const n3 = n => +n.toFixed(3), camp = c => c > 0 ? 'toi' : c < 0 ? 'lui' : 'voir', signe = Math.sign;

/* ---------- Les formes, en cases (une case = 1) ---------- */
const adouci = (P, R) => P.map((v, i) => { // un contour fermé aux coins arrondis
  const vers = (w, r) => { const d = Math.hypot(w[0] - v[0], w[1] - v[1]) || 1, k = Math.min(r / d, .5); return [v[0] + (w[0] - v[0]) * k, v[1] + (w[1] - v[1]) * k]; }, A = vers(P[(i + P.length - 1) % P.length], R[i]), B = vers(P[(i + 1) % P.length], R[i]);
  return `${i ? 'L' : 'M'}${n3(A[0])} ${n3(A[1])}Q${n3(v[0])} ${n3(v[1])} ${n3(B[0])} ${n3(B[1])}`;
}).join('') + 'Z';
const goutte = (x, y, r) => `M${n3(x - r)} ${n3(y)}a${n3(r)} ${n3(r)} 0 1 0 ${n3(2 * r)} 0a${n3(r)} ${n3(r)} 0 1 0 ${n3(-2 * r)} 0Z`;
function ligne(x1, y1, x2, y2, o) { // sans pointe, ou en gouttes
  const L = Math.hypot(x2 - x1, y2 - y1) || .01, u = (x2 - x1) / L, v = (y2 - y1) / L, k = o.k || 1, w = .05 * k;
  if (o.gouttes) { const r = .056 * k, n = Math.max(1, Math.round(L / (.19 * k))); let s = ''; for (let i = 0; i < n; i++) { const d = r + i * L / n; s += goutte(x1 + u * d, y1 + v * d, r); } return s; }
  return adouci([[x1 - v * w, y1 + u * w], [x2 - v * w, y2 + u * w], [x2 + v * w, y2 - u * w], [x1 + v * w, y1 - u * w]], [w, w, w, w]);
}
function fleche(x1, y1, x2, y2, o = {}) { // d'un seul morceau, fine au départ, large à l'arrivée
  const L = Math.hypot(x2 - x1, y2 - y1) || .01, u = (x2 - x1) / L, v = (y2 - y1) / L, k = o.k || 1, t = Math.min(.3 * k, L * .74), l = .19 * k * Math.min(1, t / (.3 * k) + .2), p = (d, n) => [x1 + u * d - v * n, y1 + v * d + u * n];
  if (o.gouttes) return ligne(x1, y1, ...p(L - t * .92, 0), o) + adouci([p(L - t, l), p(L, 0), p(L - t, -l), p(L - t * .8, 0)], [.05 * k, .035 * k, .05 * k, .03 * k]);
  return adouci([p(0, .045 * k), p(L - t * .86, .075 * k), p(L - t, l), p(L, 0), p(L - t, -l), p(L - t * .86, -.075 * k), p(0, -.045 * k)], [.04 * k, .02 * k, .05 * k, .035 * k, .05 * k, .02 * k, .04 * k]);
}
const bouclier = (x, y, k = 1) => { const q = n => n3(n * k); return `M${n3(x)} ${n3(y - .21 * k)}l${q(.175)} ${q(.065)}v${q(.135)}c0 ${q(.115)} ${q(-.085)} ${q(.18)} ${q(-.175)} ${q(.225)}c${q(-.09)} ${q(-.045)} ${q(-.175)} ${q(-.11)} ${q(-.175)} ${q(-.225)}v${q(-.135)}Z`; };
const coche = (x, y, k = 1) => `M${n3(x - .075 * k)} ${n3(y)}l${n3(.055 * k)} ${n3(.06 * k)}l${n3(.1 * k)} ${n3(-.115 * k)}`;
const cadre = (x, y, r = .455, l = .2) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => `M${n3(x + a * r)} ${n3(y + b * (r - l))}L${n3(x + a * r)} ${n3(y + b * (r - .07))}Q${n3(x + a * r)} ${n3(y + b * r)} ${n3(x + a * (r - .07))} ${n3(y + b * r)}L${n3(x + a * (r - l))} ${n3(y + b * r)}`).join(''); // quatre coins autour de la cible
const croix = (x, y, r = .16) => `M${n3(x - r)} ${n3(y - r)}l${2 * r} ${2 * r}M${n3(x + r)} ${n3(y - r)}l${-2 * r} ${2 * r}`;
const plein = (d, k, e = .036) => `<path d="${d}" fill="${C[k][0]}" stroke="${C[k][1]}" stroke-width="${e}" stroke-linejoin="round"/>`;
const trace = (d, k, w = .075, e = .04) => `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="${C[k][1]}" stroke-width="${n3(w + e)}"/><path d="${d}" stroke="${C[k][0]}" stroke-width="${w}"/></g>`;
const cercle = (x, y, r = .445) => `M${n3(x - r)} ${n3(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

/* ---------- Que veut dire cette flèche ? ---------- */
/* [départ, arrivée, à qui, plus tard ?, sens] ; sens : coup, va, voie (une route, une ligne), att, def, non (empêché). Sans sens écrit, la position le dit */
function sens(g, [a, z, c, plan, t]) { if (t) return t; if (!c) return 'voie'; const A = signe(g.b[a]), Z = signe(g.b[z]); return plan || !A ? 'va' : Z && A === Z ? 'def' : 'att'; }

/* ---------- Tout ce qui se pose sur un échiquier ---------- */
/* Quand on joue : rien, sauf les deux cases du dernier coup, en jaune.
   Quand Einstein explique : une pièce dont il parle est entourée ; une case dont il parle se colore ; un déplacement : une flèche, la case de départ et la case d'arrivée colorées dessous, et la pièce entourée.
   La couleur dit le reste. Vert : toi ; corail : lui ; orange : ça attaque ; bleu, avec un bouclier : ça protège ; violet : une case citée, sans plus. Une case barrée d'une croix : interdite.
   Une pièce dont il parle n'est plus là (elle a bougé, ou elle a été prise) : on la voit en transparence, à sa place d'alors. */
const TEINTE = { toi: 'v', lui: 'r', voir: 'j', att: 'o', pro: 'b', cite: 'n' };
function chemin(a, z) { // les cases de a (exclue) à z, si une ligne ou une diagonale les relie
  const x = (z & 7) - (a & 7), y = (z >> 4) - (a >> 4); if (a === z || x && y && Math.abs(x) !== Math.abs(y)) return null; const d = signe(x) + 16 * signe(y), L = []; for (let q = a + d; ; q += d) { L.push(q); if (q === z) return L; }
}
/* B : l'échiquier. B.marks, ce que pose l'écran : s { o ronds [case, à qui], f flèches [départ, arrivée, à qui, plus tard ? (2 : en pâle), sens], x cases interdites, q cases [case, à qui], coup : on commente le dernier coup, joue : un coup joué pendant une explication, v [case, pièce prise], w pièces d'alors [case, pièce, à qui] }, h des cases, a b j p les coups fléchés.
   B.expl, ce que dit le texte qu'on a sous les yeux (voir phrases.js) : il s'ajoute aux marques de l'écran. Celles qui venaient déjà du texte (lu) lui laissent la place : une page ne montre que ce qu'elle dit.
   → { R ronds, Q cases, F flèches, X interdites, P cases en pâle, L les deux cases du dernier coup, der : l'échiquier de jeu, sans explication, v : la pièce prise, montrée en petit, w : les pièces d'alors, j : ce que valait un coup d'autrefois [case, signe] } */
const fondre = (a, b) => a ? { ...a, o: [...a.o || [], ...b.o], f: [...a.f || [], ...b.f], x: [...a.x || [], ...b.x], q: [...a.q || [], ...b.q], v: a.v || b.v, w: b.w, j: b.j } : b;
function regle(B) {
  const g = B.g, M = B.marks || {}, E = B.vif ? null : B.expl, S = !E ? M.s : M.s && M.s.lu ? { ...E, coup: M.s.coup, joue: M.s.joue } : fondre(M.s, E), dm = B.lastm || 0, da = dm ? Chess.from(dm) : -1, dz = dm ? Chess.to(dm) : -1, moi = B.o && B.o.ori || B.ori || 1, R = new Map(), Q = new Map(), F = [], X = new Set(), pale = [], w = [];
  const cote = s => camp(signe(g.b[s]) * moi), rond = (s, k) => { if (g.b[s] && !R.has(s)) R.set(s, k || cote(s)); }, teint = (s, k) => { if (!Q.has(s)) Q.set(s, k); }, trait = (a, z, k) => { if (a === z || F.some(f => f[0] === a && f[1] === z)) return; F.push([a, z, k]); teint(a, k); teint(z, k); };
  const bouge = (a, z, k) => { trait(a, z, k); rond(g.b[a] ? a : z, k); }, campQ = c => c ? camp(c) : 'cite';
  for (const a of (M.b || '').split(' ')) if (a) { const x = Chess.sqOf(a.slice(0, 2)), y = Chess.sqOf(a.slice(2, 4)); trait(x, y, 'lui'); rond(g.b[x] ? x : y); } // le coup joué, quand un autre était meilleur : flèche corail
  if (S) {
    for (const s of S.x || []) X.add(s); for (const [s, c] of S.o || []) if (g.b[s]) R.set(s, camp(c)); else teint(s, campQ(c)); // un rond sur une case vide : c'est la case qui compte
    if (dm && g.b[dz] && (S.coup || [da, dz].every(s => (S.q || []).some(q => q[0] === s)) && !(S.f || []).some(f => f[1] === dz && f[0] === da))) bouge(da, dz, cote(dz)); else if (S.joue && dm && g.b[dz]) trait(da, dz, cote(dz));
    for (const x of S.f || []) {
      const [a, z, c] = x, t = sens(g, x); if (x[3] === 2) { pale.push([a, z, camp(c), 1]); continue; } /* « d'habitude, il joue… » : en pâle */ if (t === 'non') { X.add(z); rond(a, camp(c)); continue; }
      if (t === 'voie') { const L = chemin(a, z); if (L) { for (const s of L) teint(s, campQ(c)); rond(a, camp(c)); continue; } } // une route ouverte : ses cases s'allument
      if (t === 'att' || t === 'def') { trait(a, z, t === 'att' ? 'att' : 'pro'); rond(a, camp(c)); rond(z); } else bouge(a, z, camp(c));
    }
    for (const [s, c] of S.q || []) teint(s, campQ(c)); for (const [s, p, c] of S.w || []) if (g.b[s] !== p && !w.some(y => y[0] === s)) w.push([s, p, camp(c)]);
  }
  const fleches = (l, k) => { for (const a of (l || '').split(' ')) if (a) bouge(Chess.sqOf(a.slice(0, 2)), Chess.sqOf(a.slice(2, 4)), k); };
  fleches(M.a, 'toi'); fleches((M.p || []).map(x => x[0]).join(' '), 'toi'); fleches(M.j, 'voir');
  const dit = F.length || R.size || Q.size || X.size || pale.length || M.h, der = !!dm && !!g.b[dz] && !dit; if (der && EIN.S.fdc === 1) trait(da, dz, cote(dz)); // un réglage : la flèche du dernier coup, même quand on joue
  const v = S && S.v && dz === S.v[0] && g.b[dz] ? [S.v[0], S.v[1], cote(dz) === 'toi' ? 'lui' : 'toi'] : null; // la pièce qui vient d'être prise
  for (const s of X) Q.delete(s); const P = new Map(); for (const f of pale) { F.push(f); for (const s of f.slice(0, 2)) if (!Q.has(s) && !X.has(s)) P.set(s, f[2]); }
  const L = new Set(dm && g.b[dz] ? [da, dz].filter(s => !Q.has(s) && !X.has(s) && !P.has(s)) : []); return { R, Q, F, X, P, L, der, v, w, j: S && S.j };
}
const MOI = ['att', 'pro', 'idee']; // les trois couleurs du crayon
const svg = h => h && `<svg viewBox="0 0 8 8">${h}</svg>`;
/* → s : ce que montre Einstein ; h : les traits du joueur { e2e4: couleur } */
function dessus(B, D, G) {
  const g = B.g, XY = s => { const p = B.xy(s); return [p[0] + .5, p[1] + .5]; };
  const planche = () => { // une couche : les ronds dessous, les flèches, puis les boucliers et les croix par-dessus tout
    const cible = new Set(), P = { ronds: '', haut: '', fin: '' };
    P.tire = (a, z, k, o = {}) => { // du bord de la pièce au bord de l'arrivée
      const A = XY(a), Z = XY(z), L = Math.hypot(Z[0] - A[0], Z[1] - A[1]), u = (Z[0] - A[0]) / L, v = (Z[1] - A[1]) / L, fin = L - (o.fin === undefined ? .4 : o.fin), deb = Math.min(o.deb === undefined ? .3 : o.deb, Math.max(.12, fin - .3)), x0 = A[0] + u * deb, y0 = A[1] + v * deb;
      if (o.cadre) cible.add(z); if (k !== 'pro') { P.haut += plein(fleche(x0, y0, A[0] + u * fin, A[1] + v * fin, o), k); return; }
      const x = Z[0] - u * .47, y = Z[1] - v * .47; P.haut += plein(ligne(x0, y0, x - u * .1, y - v * .1, o), k); P.fin += plein(bouclier(x, y, 1.1), k) + `<path d="${coche(x, y, 1.1)}" fill="none" stroke="#fff" stroke-width=".055" stroke-linecap="round" stroke-linejoin="round"/>`;
    };
    P.rond = (s, k) => { const [x, y] = XY(s); P.ronds += `<g class="rd">${trace(cercle(x, y, .425), k, .085)}</g>`; };
    P.croix = s => { const [x, y] = XY(s), d = croix(x, y); P.fin += `<rect x="${n3(x - .46)}" y="${n3(y - .46)}" width=".92" height=".92" rx=".11" fill="${C.lui[0]}" fill-opacity=".5"/><g fill="none" stroke-linecap="round"><path d="${d}" stroke="${C.lui[1]}" stroke-width=".175"/><path d="${d}" stroke="#fff" stroke-width=".1"/></g>`; };
    P.alors = (s, p, k) => { // une pièce qui n'est plus là : en transparence sur sa case, ou en petit si une autre l'occupe
      const [x, y] = XY(s), d = (t, a) => window.dessinPiece((p > 0 ? 'w' : 'b') + 'PNBRQK'[Math.abs(p) - 1]).replace('<svg ', `<svg x="${n3(a[0])}" y="${n3(a[1])}" width="${t}" height="${t}" `);
      if (g.b[s]) P.fin += `<circle cx="${n3(x + .3)}" cy="${n3(y + .3)}" r=".23" fill="#fff8ea"/>` + d(.38, [x + .11, y + .1]) + trace(cercle(x + .3, y + .3, .23), k, .055, .03); else P.ronds += `<g class="alors" opacity=".5">${d(.9, [x - .45, y - .45])}</g><g class="rd" opacity=".75">${trace(cercle(x, y, .425), k, .06)}</g>`;
    };
    P.tout = () => { let c = ''; for (const s of cible) { const [x, y] = XY(s); c += trace(cadre(x, y), 'att', .075); } return svg(P.ronds + c + P.haut + P.fin); }; return P;
  };
  let s = ''; if (B.marks) {
    const { R, F, X, der, v, w } = G || regle(B), P = planche(); if (!der || !(B.sel >= 0) && !document.body.classList.contains('crayon')) for (const [a, z, k, pale] of F) { const A = XY(a), Z = XY(z), pres = Math.hypot(Z[0] - A[0], Z[1] - A[1]) < 1.5, h0 = P.haut; P.tire(a, z, k, { deb: !g.b[a] ? .06 : R.has(a) ? pres ? .36 : .5 : .33, fin: g.b[z] ? pres ? .38 : .5 : .33 }); if (pale) P.haut = `${h0}<g opacity=".42">${P.haut.slice(h0.length)}</g>`; } // deux cases voisines : la flèche mord un peu sur les ronds, pour rester visible ; la case de départ est vide : elle part de son milieu
    for (const [q, k] of R) P.rond(q, k); for (const q of X) P.croix(q); for (const [q, p, k] of w) P.alors(q, p, k); if (v && !w.some(y => y[0] === v[0])) P.alors(v[0], v[1], v[2]); s = P.tout(); if (der && s) s = s.replace('<svg ', '<svg class="der" ');
  }
  const P = planche(); for (const k in D || {}) if (k.length > 2) { const m = MOI[D[k]]; P.tire(Chess.sqOf(k.slice(0, 2)), Chess.sqOf(k.slice(2, 4)), m, { fin: m === 'att' ? .5 : .34, cadre: m === 'att' }); }
  return { s, h: P.tout() };
}

/* Le même trait, sur une petite image (une case = t points) */
function surImage(d, t, F, XY) {
  const k = Math.max(1, Math.min(1.5, 34 / t)); for (const [a, z, c0, , t0] of F) { const c = t0 === 'att' ? 'att' : t0 === 'def' ? 'pro' : camp(c0), [ax, ay] = XY(a), [zx, zy] = XY(z), L = Math.hypot(zx - ax, zy - ay), u = (zx - ax) / L, v = (zy - ay) / L, p = new Path2D(fleche(ax + .5 + u * .1, ay + .5 + v * .1, zx + .5 - u * .36, zy + .5 - v * .36, { k })); d.save(); d.scale(t, t); d.lineJoin = 'round'; d.strokeStyle = C[c][1]; d.lineWidth = .05 * k; d.stroke(p); d.fillStyle = C[c][0]; d.fill(p); d.restore(); }
}

/* Une petite image pour la légende : deux cases, et le trait entre les deux */
const PCASE = (x, k) => `<rect x="${x + .05}" y=".05" width=".9" height=".9" rx=".1" fill="${C[k][0]}" fill-opacity=".62" stroke="${C[k][1]}" stroke-opacity=".7" stroke-width=".035"/>`, PDEP = k => PCASE(0, k) + PCASE(1, k) + trace(cercle(.5, .5, .33), k, .075) + plein(fleche(.88, .5, 1.7, .5), k);
const PETIT = { coup: PDEP, va: PDEP, casee: k => PCASE(.5, k), att: () => PCASE(0, 'att') + PCASE(1, 'att') + trace(cercle(.5, .5, .33), 'toi', .075) + plein(fleche(.88, .5, 1.7, .5), 'att'), def: () => PCASE(0, 'pro') + PCASE(1, 'pro') + trace(cercle(.5, .5, .33), 'toi', .075) + plein(ligne(.88, .5, 1.3, .5, {}), 'pro') + plein(bouclier(1.47, .5, 1.5), 'pro') + `<path d="${coche(1.47, .5, 1.5)}" fill="none" stroke="#fff" stroke-width=".075" stroke-linecap="round" stroke-linejoin="round"/>`, rond: k => trace(cercle(1, .5, .38), k, .08), non: () => `<rect x=".58" y=".08" width=".84" height=".84" rx=".11" fill="${C.lui[0]}" fill-opacity=".5"/><g fill="none" stroke-linecap="round"><path d="${croix(1, .5, .19)}" stroke="${C.lui[1]}" stroke-width=".175"/><path d="${croix(1, .5, .19)}" stroke="#fff" stroke-width=".1"/></g>` };
/* Les boutons du crayon : une cible, un bouclier, une flèche */
const crayon = i => `<svg viewBox="0 0 1 1" aria-hidden="true">${i === 0 ? trace(cadre(.5, .5, .4, .2), 'att', .09, .045) + trace(goutte(.5, .5, .09), 'att', .03, .045) + `<path d="${goutte(.5, .5, .1)}" fill="${C.att[0]}"/>` : i === 1 ? plein(bouclier(.5, .48, 1.9), 'pro', .045) + `<path d="${coche(.5, .5, 1.8)}" fill="none" stroke="#fff" stroke-width=".09" stroke-linecap="round" stroke-linejoin="round"/>` : plein(fleche(.12, .84, .88, .14, { k: 1.35 }), 'idee', .045)}</svg>`;
const petit = (t, k) => `<svg class="ptr" viewBox="0 0 2 1" aria-hidden="true">${PETIT[t](k)}</svg>`;
return { C, MOI, TEINTE, chemin, regle, dessus, sens, surImage, petit, crayon, fleche, bouclier, cadre, camp };
})();
