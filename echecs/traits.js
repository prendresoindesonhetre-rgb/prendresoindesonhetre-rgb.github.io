/* Les dessins posés sur l'échiquier : des couleurs douces, et une forme pour chaque idée.
   Vert : toi ; corail : lui ; orange : attaque, la cible est cadrée ; bleu avec un bouclier : protège ; en gouttes : plus tard, la pièce apparaît en transparence là où elle ira ; croix : la case est interdite. */
window.TRAITS = (() => {
/* la couleur, puis son contour */
const C = { toi: ['#8adbb1', '#2b7d59'], lui: ['#f9a59b', '#b04a40'], att: ['#ffc271', '#a9651a'], pro: ['#a5caff', '#3a67b4'], voir: ['#ffe38f', '#94731a'], idee: ['#cbb6f7', '#6b4fb3'] };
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
/* B : l'échiquier ; ses marques : s { o ronds, f flèches, x croix, q cases, g pièces en transparence }, a b j p : les coups fléchés ; D : les traits du joueur { e2e4: couleur }
   → s : ce que montre Einstein ; h : les coups fléchés et le crayon ; f : les pièces en transparence */
const MOI = ['att', 'pro', 'idee']; // les trois couleurs du crayon
const svg = h => h && `<svg viewBox="0 0 8 8">${h}</svg>`;
function dessus(B, D) {
  const g = B.g, M = B.marks, S = M.s, XY = s => { const p = B.xy(s); return [p[0] + .5, p[1] + .5]; }, G = new Map();
  const planche = () => { // une couche : les ronds et les cadres dessous, les flèches, puis les boucliers par-dessus tout
    const cible = new Set(), P = { ronds: '', haut: '', fin: '', cible };
    P.tire = (a, z, k, o = {}) => { // du bord de la pièce au bord de l'arrivée
      const A = XY(a), Z = XY(z), L = Math.hypot(Z[0] - A[0], Z[1] - A[1]), u = (Z[0] - A[0]) / L, v = (Z[1] - A[1]) / L, fin = L - (o.fin === undefined ? .4 : o.fin), deb = Math.min(o.deb === undefined ? .3 : o.deb, Math.max(.12, fin - .3)), x0 = A[0] + u * deb, y0 = A[1] + v * deb;
      if (k === 'att') cible.add(z); if (k !== 'pro') { P.haut += plein(fleche(x0, y0, A[0] + u * fin, A[1] + v * fin, o), k); return; }
      const x = Z[0] - u * .47, y = Z[1] - v * .47; P.haut += plein(ligne(x0, y0, x - u * .1, y - v * .1, o), k); P.fin += plein(bouclier(x, y, 1.1), k) + `<path d="${coche(x, y, 1.1)}" fill="none" stroke="#fff" stroke-width=".055" stroke-linecap="round" stroke-linejoin="round"/>`;
    };
    P.rond = (s, k) => { const [x, y] = XY(s); P.ronds += `<g class="rd">${trace(cercle(x, y, cible.has(s) ? .39 : .445), k, .08)}</g>`; }; // dans un cadre, le rond se serre un peu
    P.croix = s => { const [x, y] = XY(s), d = croix(x, y); P.fin += `<rect x="${n3(x - .46)}" y="${n3(y - .46)}" width=".92" height=".92" rx=".11" fill="${C.lui[0]}" fill-opacity=".5"/><g fill="none" stroke-linecap="round"><path d="${d}" stroke="${C.lui[1]}" stroke-width=".175"/><path d="${d}" stroke="#fff" stroke-width=".1"/></g>`; };
    P.tout = () => { let c = ''; for (const s of cible) { const [x, y] = XY(s); c += trace(cadre(x, y), 'att', .075); } return svg(P.ronds + c + P.haut + P.fin); }; return P;
  };
  let s = ''; if (S) {
    const P = planche(), R = new Set(S.o.map(x => x[0])), F = S.f.map(x => [...x.slice(0, 4), sens(g, x)]), parts = {}, vient = {}; for (const [a, z, , plan, t] of F) { if (t === 'va' && plan) parts[a] = (parts[a] || 0) + 1; if (t === 'va' || t === 'coup') vient[z] = a; }
    const qui = (s, n = 0) => g.b[s] || (n < 5 && s in vient ? qui(vient[s], n + 1) : 0); // la pièce qui sera là
    for (const [a, z, c, plan, t] of F) {
      const o = { gouttes: !!plan && t !== 'coup' || t === 'voie' && !!c, deb: R.has(a) ? .5 : .3 }; P.tire(a, z, t === 'def' ? 'pro' : t === 'att' ? 'att' : camp(c), { ...o, fin: t === 'att' ? R.has(z) || g.b[z] ? .5 : .34 : R.has(z) ? .5 : t === 'non' ? .3 : .36 });
      if (t === 'va' && plan && parts[a] === 1 && !g.b[z] && !S.x.includes(z)) { const p = qui(a); if (p) G.set(z, Math.abs(p) === 1 && (z >> 4 === 0 || z >> 4 === 7) ? 5 * signe(p) : p); }
    }
    for (const [s, p] of S.g || []) if (!g.b[s]) G.set(s, p); if (G.size > 4) G.clear(); for (const [s, c] of S.o) P.rond(s, camp(c)); for (const s of S.x) P.croix(s); s = P.tout();
  }
  const P = planche(), droites = (l, k) => { for (const a of (l || '').split(' ')) if (a) P.tire(Chess.sqOf(a.slice(0, 2)), Chess.sqOf(a.slice(2, 4)), k); };
  droites(M.b, 'lui'); droites([M.a, ...(M.p || []).map(x => x[0])].filter(Boolean).join(' '), 'toi'); droites(M.j, 'voir');
  for (const k in D || {}) if (k.length > 2) { const m = MOI[D[k]]; P.tire(Chess.sqOf(k.slice(0, 2)), Chess.sqOf(k.slice(2, 4)), m, { fin: m === 'att' ? .5 : .34 }); }
  return { s, h: P.tout(), f: [...G].map(([s, p]) => { const [x, y] = B.xy(s); return `<div class="p" style="left:${x * 12.5}%;top:${y * 12.5}%">${window.dessinPiece((p > 0 ? 'w' : 'b') + 'PNBRQK'[Math.abs(p) - 1])}</div>`; }).join('') };
}

/* Le même trait, sur une petite image (une case = t points) */
function surImage(d, t, F, XY) {
  const k = Math.max(1, Math.min(1.5, 34 / t)); for (const [a, z, c] of F) { const [ax, ay] = XY(a), [zx, zy] = XY(z), L = Math.hypot(zx - ax, zy - ay), u = (zx - ax) / L, v = (zy - ay) / L, p = new Path2D(fleche(ax + .5 + u * .1, ay + .5 + v * .1, zx + .5 - u * .36, zy + .5 - v * .36, { k })); d.save(); d.scale(t, t); d.lineJoin = 'round'; d.strokeStyle = C[camp(c)][1]; d.lineWidth = .05 * k; d.stroke(p); d.fillStyle = C[camp(c)][0]; d.fill(p); d.restore(); }
}

/* Une petite image pour la légende : deux cases, et le trait entre les deux */
const PETIT = { coup: k => plein(fleche(.3, .5, 1.68, .5), k), va: k => plein(fleche(.3, .5, 1.68, .5, { gouttes: 1 }), k), att: () => trace(cadre(1.5, .5), 'att', .075) + plein(fleche(.3, .5, 1.42, .5), 'att'), def: () => plein(ligne(.3, .5, 1.3, .5, {}), 'pro') + plein(bouclier(1.45, .5, 1.5), 'pro') + `<path d="${coche(1.45, .5, 1.5)}" fill="none" stroke="#fff" stroke-width=".075" stroke-linecap="round" stroke-linejoin="round"/>`, rond: k => trace(cercle(1, .5, .38), k, .08), non: () => `<rect x=".58" y=".08" width=".84" height=".84" rx=".11" fill="${C.lui[0]}" fill-opacity=".5"/><g fill="none" stroke-linecap="round"><path d="${croix(1, .5, .19)}" stroke="${C.lui[1]}" stroke-width=".175"/><path d="${croix(1, .5, .19)}" stroke="#fff" stroke-width=".1"/></g>` };
/* Les boutons du crayon : une cible, un bouclier, une flèche */
const crayon = i => `<svg viewBox="0 0 1 1" aria-hidden="true">${i === 0 ? trace(cadre(.5, .5, .4, .2), 'att', .09, .045) + trace(goutte(.5, .5, .09), 'att', .03, .045) + `<path d="${goutte(.5, .5, .1)}" fill="${C.att[0]}"/>` : i === 1 ? plein(bouclier(.5, .48, 1.9), 'pro', .045) + `<path d="${coche(.5, .5, 1.8)}" fill="none" stroke="#fff" stroke-width=".09" stroke-linecap="round" stroke-linejoin="round"/>` : plein(fleche(.12, .84, .88, .14, { k: 1.35 }), 'idee', .045)}</svg>`;
const petit = (t, k) => `<svg class="ptr" viewBox="0 0 2 1" aria-hidden="true">${PETIT[t](k)}</svg>`;
return { C, MOI, dessus, sens, surImage, petit, crayon, fleche, bouclier, cadre, camp };
})();
