/* Les raisons fines : ce que fait un coup calme, dit avec les pièces et les cases, puis ce qu'il prépare.
   Chaque phrase est vérifiée sur l'échiquier avant d'être dite. q : 1 mon coup, −1 le sien.
   raisons(g0, g, m, l, q) → [[rang, phrase]], les rangs au-dessus de 5 ne servent que s'il n'y a rien de mieux ; ensuite(G, L, v) → « s'il répond …, tu pourras jouer … pour … » */
window.FINES = (() => {
const { Game, from, to, flag, promo, name, sqOf } = Chess, { voit } = SIGNES, PTS = [0, 1, 3, 3, 5, 9, 99], ok = s => !(s & 136), F = p => p === 4 || p === 5, ab = Math.abs;
const TI = ['', 'ton pion', 'ton cavalier', 'ton fou', 'ta tour', 'ta dame', 'ton roi'], SI = ['', 'son pion', 'son cavalier', 'son fou', 'sa tour', 'sa dame', 'son roi'], CENTRE = ['d4', 'e4', 'd5', 'e5'].map(sqOf);
const cases = (g, f) => { const L = []; for (let s = 0; s < 120; s++) if (ok(s) && g.b[s] && f(s)) L.push(s); return L; }, rang = (c, s) => c > 0 ? s >> 4 : 7 - (s >> 4), col = s => s & 7;
const attq = (g, s, c) => cases(g, x => g.b[x] * c > 0 && x !== s && voit(g, x, s) === 1).sort((x, y) => PTS[ab(g.b[x])] - PTS[ab(g.b[y])]); // qui, dans le camp c, vise la case s : le moins cher d'abord
const pose = (g, a, z) => { const b = g.b.slice(); b[z] = b[a]; b[a] = 0; return { b }; };
const gain = (g, s, c) => { // ce que le camp c gagne en prenant sur s, toutes les reprises comprises
  const v = PTS[ab(g.b[s])]; if (!v || v > 9) return 0; const A = attq(g, s, c); if (!A.length) return 0; const h = pose(g, A[0], s); if (ab(g.b[A[0]]) === 6 && attq(h, s, -c).length) return 0; return Math.max(0, v - gain(h, s, -c));
};
const passe = (g, s) => { const c = Math.sign(g.b[s]); return ab(g.b[s]) === 1 && !cases(g, x => g.b[x] === -c && ab(col(x) - col(s)) < 2 && rang(c, x) > rang(c, s)).length; };
const entre = (a, z) => { const f = col(z) - col(a), r = (z >> 4) - (a >> 4); if (f && r && ab(f) !== ab(r)) return []; const d = Math.sign(r) * 16 + Math.sign(f), L = []; for (let s = a + d; s !== z; s += d) L.push(s); return L; };
const cloues = (g, c) => { const L = []; for (const t of cases(g, s => g.b[s] * c > 4)) for (const x of cases(g, s => g.b[s] * c < -2 && ab(g.b[s]) < 6)) if (voit(g, x, t) === 2 && PTS[ab(g.b[t])] > PTS[ab(g.b[x])]) { const y = entre(x, t).find(s => g.b[s]); if (y !== undefined && g.b[y] * c > 1) L.push({ x, y, t }); } return L; }; // mes pièces clouées sur mon roi ou ma dame
const compte = (g, l) => { const h = new Game(g.fen()), c = h.t; let t = 0; for (const u of l.slice(0, 9)) { const m = h.find(u); if (!m) break; t += Math.sign(c * h.t) * PTS[flag(m) === 1 ? 1 : ab(h.b[to(m)])]; h.make(m); } return t; }; // ce que je gagne ou perds au bout de la suite
const joue = (g, l, n) => { const h = new Game(g.fen()); for (const u of l.slice(0, n)) { const m = h.find(u); if (!m) return null; h.make(m); } return h; };

function raisons(g0, g, m, l, q) {
  const c = g0.t, a = from(m), z = to(m), p = ab(g0.b[a]), cap = flag(m) === 1 ? 1 : ab(g0.b[z]); if (!q || g0.check() || promo(m) || flag(m) === 2) return [];
  const [MI, EN] = q > 0 ? [TI, SI] : [SI, TI], TES = q > 0 ? 'tes' : 'ses', mi = s => `${MI[ab(g.b[s])]} ${name(s)}`, en = s => `${EN[ab(g.b[s])]} ${name(s)}`, R = [], dire = (r, t) => R.push([r, t]), vu = (s) => voit(g, z, s) === 1 && voit(g0, a, s) !== 1;
  const k = g.k[c > 0 ? 0 : 1], ko = g.k[c > 0 ? 1 : 0], viseP = EIN.outils.enPrise, que = (s, de) => `, que ${de(s)} attaque`;
  /* un pion : il soutient, il attaque un autre pion, il interdit une case, il ouvre une porte au roi */
  if (p === 1 && !cap) {
    const offert = gain(g, z, -c) > 0, perdu = offert && compte(g0, l) < 0;
    for (const d of [15, 17]) { const s = z + d * c; if (!ok(s)) continue;
      if (g.b[s] === c && CENTRE.includes(s) && !offert) { const A = attq(g, s, -c); dire(2, `il soutient ${mi(s)}${A.length ? que(A[0], en) : ', au centre'}`); }
      if (g.b[s] === -c) { const T = [15, 17].map(e => s - e * c).filter(t => ok(t) && g.b[t] === -c && CENTRE.includes(t)), roi = rang(-c, ko) < 2 && (col(ko) < 3 || col(ko) > 4) && ab(col(s) - col(ko)) < 2, prix = perdu ? ', même s’il faut donner un pion' : ''; if (!offert || l.length > 2) dire(3, `il attaque ${en(s)}${T.length && !CENTRE.includes(s) ? `, qui soutient ${en(T[0])}` : roi ? `, pour ouvrir une colonne vers ${EN[6]}` : CENTRE.includes(s) && !CENTRE.includes(z) ? ', au centre' : ''}${prix}`); }
      if (!g.b[s] && !offert && rang(c, s) > 2 && rang(c, s) < 5 && !attq(g0, s, c).some(x => ab(g0.b[x]) === 1)) { // une case que ses pièces convoitaient
        const V = cases(g0, x => g0.b[x] * c < -1 && ab(g0.b[x]) < 4 && x !== z && voit(g0, x, s) === 1 && gain(pose(g0, x, s), s, c) === 0 && gain(pose(g, x, s), s, c) > 0); if (V.length) dire(col(z) % 7 ? 8 : 6, `il interdit la case ${name(s)} à ${en(V[0])}${V[1] ? ` et à ${en(V[1])}` : ''}`); }
    }
    if (ab(z - a) === 16 && (col(z) < 2 || col(z) > 5) && rang(c, k) === 0 && (col(k) < 3 || col(k) > 4) && cases(g, s => g.b[s] * c < 0 && F(ab(g.b[s]))).length) { const L = G => [-1, 0, 1].map(d => k + 16 * c + d).filter(s => ok(s) && !(G.b[s] * c > 0) && !attq(G, s, -c).length).length; if (!L(g0) && L(g)) dire(6, `il ouvre une porte de sortie à ${MI[6]}, contre les mats sur la dernière rangée`); }
  }
  if (p === 1 && passe(g, z) === false && !cap) { const s = z + 16 * c; if (ok(s) && g.b[s] === -c && passe(g, s) && rang(-c, s) > 2) dire(4, `il bloque ${en(s)}, que plus aucun pion n’arrêtait`); }
  /* ce que la pièce protège de nouveau */
  const nu = cases(g, s => g.b[s] * c > 0 && s !== z && ab(g.b[s]) < 6 && vu(s)).sort((x, y) => ab(g.b[y]) - ab(g.b[x]));
  for (const s of nu) { const A = attq(g, s, -c); if (!A.length) continue; const g0v = gain(g0, s, -c), gv = gain(g, s, -c), D0 = attq(g0, s, c).filter(x => x !== a);
    if (ab(g.b[s]) === 1 && g0v > 0 && !gv) dire(1, `il protège ${mi(s)}${que(A[0], en)}`); else if (!gv && !g0v && A.length >= D0.length && A.length > 1 - (ab(g.b[s]) > 1) && !(p === 1 && CENTRE.includes(s))) dire(7, `il renforce ${mi(s)}${que(A[0], en)}`); }
  /* la pression sur ses pièces */
  const cib = cases(g, s => g.b[s] * c < 0 && ab(g.b[s]) < 6 && vu(s) && !viseP(g, s)).sort((x, y) => ab(g.b[y]) - ab(g.b[x]));
  if (p > 1 && !cap && gain(g, z, -c) === 0) for (const s of cib) { const A = attq(g, s, c), D = attq(g, s, -c), g1 = gain(g, s, c), g00 = gain(g0, s, c); if (g1 > 0 && !g00 && A.length > 1) { dire(2, `il menace ${en(s)} : ${A.length} attaquants contre ${D.length} défenseur${D.length > 1 ? 's' : ''}`); break; } if (A.length > 1 && A.length >= D.length && D.length) { dire(6, `il ajoute un attaquant contre ${en(s)}`); break; } }
  /* sa pièce était visée, il l'écarte */
  if (p > 1 && p < 6 && !cap && !gain(g0, a, -c)) { const A = attq(g0, a, -c).filter(x => PTS[ab(g0.b[x])] <= PTS[p]); if (A.length && !attq(g, z, -c).length) dire(7, `il écarte ${MI[p]}, que ${EN[ab(g0.b[A[0]])]} ${name(A[0])} attaquait`); }
  /* un clouage défait, un roi qui sort d'une ligne */
  { const P0 = cloues(g0, c).filter(x => x.y !== a && g.b[x.x] === g0.b[x.x]), P1 = cloues(g, c), w = P0.find(x => !P1.some(y => y.y === x.y)); if (w && !cap) dire(4, `il libère ${mi(w.y)} du clouage de ${en(w.x)}`); else if (p === 6) { const x = cases(g0, s => g0.b[s] * c < -2 && ab(g0.b[s]) < 6 && voit(g0, s, a) === 2 && voit(g, s, z) !== 2 && voit(g, s, z) !== 1 && g.b[s])[0]; if (x !== undefined) dire(6, `il écarte ${MI[6]} de la ligne de ${en(x)}`); } }
  /* tours */
  if (p !== 4) { const b = c > 0 ? 0 : 7, T = cases(g, s => g.b[s] === 4 * c && s >> 4 === b); if (T.length === 2 && a >> 4 === b && a > T[0] && a < T[1] && entre(T[0], T[1]).every(s => !g.b[s])) dire(5, `il relie ${TES} deux tours, qui se protègent maintenant l’une l’autre`); }
  if (p === 4 && !cap) {
    const f = col(z), dev = []; for (let s = z + 16 * c; ok(s); s += 16 * c) { dev.push(s); if (g.b[s]) break; } const bout = dev[dev.length - 1], moiP = cases(g, s => g.b[s] === c && col(s) === f), der = cases(g, s => g.b[s] === c && col(s) === f && rang(c, s) > rang(c, z) && passe(g, s) && entre(z, s).every(x => !g.b[x]))[0], T = cases(g, s => g.b[s] === 4 * c && s !== z && col(s) === f && entre(z, s).every(x => !g.b[x]))[0];
    if (der !== undefined && rang(c, der) > 2 && col(a) !== f) dire(3, `il place ${MI[4]} derrière ${MI[1]} passé ${name(der)}, pour l’aider à avancer`);
    else if (T !== undefined && col(a) !== f) dire(3, `il double ${TES} tours sur la colonne ${'abcdefgh'[f]}`);
    else if (!moiP.length && cases(g, s => g.b[s] === -c && col(s) === f).length && col(a) !== f) dire(4, `il place ${MI[4]} sur la colonne ${'abcdefgh'[f]}, où ${q > 0 ? 'tu n’as' : 'il n’a'} plus de pion${bout !== undefined && g.b[bout] * c < 0 && !viseP(g, bout) ? ` : elle vise ${passe(g, bout) ? `${EN[1]} passé ${name(bout)}` : en(bout)}` : ''}`);
    const w = cases(g, s => g.b[s] === -c && col(s) === f && passe(g, s) && rang(-c, s) > 3 && voit(g, z, s) === 1 && voit(g0, a, s) !== 1)[0]; if (w !== undefined && !viseP(g, w) && !R.some(x => x[1].endsWith(name(w)))) dire(5, `il surveille ${EN[1]} passé ${name(w)}`);
  }
  /* un cavalier bien installé, un fou sur la grande diagonale */
  if (p === 2 && !cap && rang(c, z) > 2 && rang(c, z) < 6 && attq(g, z, c).some(x => ab(g.b[x]) === 1) && !cases(g, s => g.b[s] === -c && ab(col(s) - col(z)) === 1 && rang(c, s) > rang(c, z)).length) dire(3, `il installe ${MI[2]} en ${name(z)}, où aucun pion ne pourra le chasser`);
  if (p === 3 && !cap && ['b2', 'g2', 'b7', 'g7'].includes(name(z)) && a !== z && CENTRE.filter(s => voit(g, z, s) === 1).length > 1) dire(5, `il place ${MI[3]} sur la grande diagonale, qui traverse tout le centre`);
  /* une pièce devant un pion passé, un roi qu'on empêche de roquer */
  if (p > 1 && !cap) { const s = z + 16 * c; if (ok(s) && g.b[s] === -c && passe(g, s) && rang(-c, s) > 2 && !gain(g, z, -c)) dire(4, `il bloque ${EN[1]} passé ${name(s)}`); }
  if (p > 2 && p < 6 && !cap && col(ko) === 4 && rang(-c, ko) === 0 && !g.check()) for (const [bit, L, V] of [[c > 0 ? 4 : 1, [1, 2], [1, 2]], [c > 0 ? 8 : 2, [-1, -2], [-1, -2, -3]]]) if (g.c & bit && V.every(d => !g.b[ko + d]) && L.some(d => voit(g, z, ko + d) === 1) && !L.some(d => attq(g0, ko + d, c).length)) { dire(4, `il empêche ${EN[6]} de roquer`); break; }
  /* la route ouverte à une autre pièce, qui va s'en servir */
  for (const i of [2, 4]) { if (!l[i] || cap) break; const h = joue(g0, l, i), y = h && h.find(l[i]); if (!y) break; const w = from(y), t = to(y), P = ab(h.b[w]); if (w === z || P < 3 || P > 5 || g.b[w] !== h.b[w] || !(voit(g0, w, t) === 2 && entre(w, t).includes(a) && voit(g, w, t) === 1)) continue;
    if (h.b[t] && h.b[t] !== g.b[t]) break; const pr = ab(h.b[t]), h2 = joue(g0, l, i + 1); dire(i === 2 ? 3 : 6, `il ouvre la route à ${MI[P]} vers ${name(t)}${h2 && h2.check() ? ', avec échec' : pr ? `, où ${F(P) ? 'elle' : 'il'} ${q > 0 ? 'pourra' : 'pourra'} prendre ${EN[pr]}` : ''}`); break; }
  /* un roi qui marche vers un pion */
  if (p === 6 && !cap) for (const i of [2, 4, 6]) { if (!l[i]) break; const h = joue(g0, l, i), y = h && h.find(l[i]); if (!y) break; if (ab(h.b[from(y)]) === 6 && ab(h.b[to(y)]) === 1 && g.b[to(y)] === -c) { dire(3, `il approche ${MI[6]} de ${EN[1]} ${name(to(y))}, ${q > 0 ? 'que tu veux' : 'qu’il veut'} prendre`); break; } }
  const V = new Set(); return R.sort((x, y) => x[0] - y[0]).filter(([, t]) => { const w = /^il (?:soutient|protège|renforce|libère) \S+ \S+ ([a-h]\d)/.exec(t), k2 = w ? w[1] : t; return !V.has(k2) && V.add(k2); }).slice(0, 3); // une seule phrase par pièce aidée
}
/* Un échange à égalité est bon pour celui qui a déjà de l'avance */
function troc(g0, m, l, q) { const c = g0.t, z = to(m), p = ab(g0.b[from(m)]), cap = ab(g0.b[z]), h = l[1] && joue(g0, l, 1), y = h && h.find(l[1]); if (!q || cap < 2 || PTS[p] !== PTS[cap] || !y || to(y) !== z) return ''; let d = 0; for (const s of cases(g0, s => ab(g0.b[s]) < 6)) d += Math.sign(g0.b[s]) * c * PTS[ab(g0.b[s])]; return d > 2 ? `, et c’est bon pour ${q > 0 ? 'toi' : 'lui'} : ${q > 0 ? 'tu as' : 'il a'} ${d} points d’avance` : ''; }

/* Une de mes pièces est-elle enfermée ? g : après mon coup ; rl : sa meilleure suite. Rend sa case si, une fois attaquée, elle n'a plus de case sûre et finit par être prise ; sinon −1 */
function piege(g, rl, c) {
  const h = joue(g, rl, 1); if (!h || h.check()) return -1;
  for (const s of cases(h, s => h.b[s] * c > 1 && ab(h.b[s]) < 6 && EIN.outils.enPrise(h, s)).sort((x, y) => ab(h.b[y]) - ab(h.b[x]))) {
    if (cloues(h, c).some(x => x.y === s)) continue; const v = PTS[ab(h.b[s])], M = h.moves().filter(m => from(m) === s); if (M.some(m => { const pr = PTS[flag(m) === 1 ? 1 : ab(h.b[to(m)])], k = new Game(h.fen()); k.make(k.find(h.uci(m))); return pr >= v || gain(k, to(m), -c) - pr < Math.min(2, v); })) continue;
    let x = s; const k = new Game(h.fen()); for (const u of rl.slice(1, 7)) { const m = k.find(u); if (!m) break; const moi = k.t === c; if (!moi && to(m) === x) return s; if (moi && from(m) === x) x = to(m); k.make(m); }
  } return -1;
}

/* Ce que ce coup prépare : mon prochain coup utile dans la meilleure suite, dit avec son but */
const faire = (g, m) => flag(m) === 2 ? `faire le ${LECON.enMots(g, m)}` : `jouer ${LECON.enMots(g, m).replace(/, échec$/, '')}`;
function ensuite(g0, L, v, q = 1) { // q = −1 : ce que lui prépare, sans dire quoi lui répondre
  const G = [new Game(g0.fen())]; for (const u of L.slice(0, 7)) { const h = new Game(G[G.length - 1].fen()), m = h.find(u); if (!m) break; h.make(m); G.push(h); } const n = G.length - 1; let k = 0; for (let i = 0; i < n; i++) if (G[i].b[to(G[i].find(L[i]))]) k = i;
  for (let i = Math.max(2, k + 1 + (k + 1) % 2); i < n; i += 2) {
    const g = G[i], m = g.find(L[i]); if (g.check()) continue; const R = EIN.raisons(g, L[i], L.slice(i), v || 0, q).filter(x => !/^(la suite|il pare|il force|il prend (?!le centre)|il reprend|il gagne|il contrôle|il améliore|il ouvre une porte)/.test(x)), vrai = i === 2 && !k && q > 0, net = t0 => { const t = (vrai ? t0 : t0.replace(/, (?:que|qui|où) .*$/, '')).replace(/, que (?:son|sa|ton|ta) .* attaque$/, '').replace(/(?: en)? ([a-h]\d)\b/g, (x, s) => vrai || G[1].b[sqOf(s)] && G[1].b[sqOf(s)] === g.b[sqOf(s)] ? x : ''); return /la case(?: à|$)|vers(?:,|$)|passé(?:,|$)|installer \S+ \S+$/.test(t) ? '' : t; }, t = flag(m) === 2 ? `mettre ${q > 0 ? 'ton' : 'son'} roi à l’abri` : R.map(SUITE.fallait).filter(Boolean).map(net).find(Boolean); if (!t) continue;
    if (q < 0) return `ensuite, il pourra ${faire(g, m)} pour ${t}`; const r = i === 2 && !k ? G[1].find(L[1]) : 0; return `${r ? flag(r) === 2 ? 's’il roque, ' : `s’il répond ${LECON.enMots(G[1], r)}, ` : k ? 'ensuite, ' : 'dans deux coups, '}tu pourras ${faire(g, m)} pour ${t}`;
  } return '';
}
const sur = f => (...a) => { try { return f(...a); } catch (e) { return null; } }; // une explication en moins, jamais une partie bloquée
return { piege: (...a) => { const s = sur(piege)(...a); return s === null ? -1 : s; }, raisons: (...a) => sur(raisons)(...a) || [], ensuite: (...a) => sur(ensuite)(...a) || '', troc: (...a) => sur(troc)(...a) || '', gain, attq, brut: { raisons, ensuite, troc } };
})();
