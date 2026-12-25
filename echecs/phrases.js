/* Toucher une phrase d'Einstein : l'échiquier n'allume que ce qu'elle dit. Vert : tes pièces ; corail : les siennes ; orange : attaque ; bleu : protège.
   Au repos, il montre tout ce que dit le texte qu'on a sous les yeux (repos) : une pièce citée est entourée, une case citée colorée, un déplacement cité a sa flèche. Un toucher sur l'échiquier, pendant une partie, l'enlève : on joue sans aide.
   t(texte, k) prépare un texte ; k : { f: la position avant le coup, u: le coup dont on parle ('' si l'on parle de la position), l: la suite connue après lui, b: la meilleure suite, quand ce coup n'est pas le bon, c: le camp de celui qui lit, sol: un coup à ne pas dévoiler, pos: montrer la position d'avant le coup, j: ce que valait ce coup (« er », une erreur) : son signe se pose sur la case, et le premier toucher de l'échiquier l'enlève } */
window.PHR = (() => {
const { Game, from, to, name } = Chess, { $, S } = EIN, K = new Map(); let no = 0, vif = null;
const MIEUX = /^il (?:valait mieux|y avait (?:bien )?mieux)/i, nu = h => String(h).replace(/<svg[^]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim(), lettre = s => /[a-zà-ÿ]{3}/i.test(s);

/* Cette phrase raconte-t-elle le coup lui-même ? « il place ton cavalier en e5 », « ton fou recule », « il sort une nouvelle pièce », « et prend le centre » */
const BOUGE = '(?:place|met|mets|amène|pose|joue|joues|avance|avances|pousse|pousses|sort|sors|va|vas|vient|viens|arrive|entre|occupe|s’installe|installe|recule|recules|revient|reviens|retourne|saute|développe|prend|prends|reprend|reprends|capture|mange|échange|roque|roques|quitte|quittes|part|s’écarte|écarte|se place|se retire|retire|replace|ramène|approche|fuit|sacrifie|gagne|gagnes|élimine|donne(?!\\s+(?:un )?échec)|donnes(?!\\s+(?:un )?échec))';
const DEBUT = new RegExp(`^(?:et |puis |ensuite,? |ici,? |maintenant,? )?(?:(?:il|elle|tu|ce coup|cette prise|(?:ton|ta|son|sa|ce|cette|le|la|un|une) (?:petit |grand )?(?:pion|cavalier|fou|tour|dame|roi|pièce)(?: [a-h][1-8])?),? )?(?:le |la |te |se |s’|y )?${BOUGE}(?![\\wÀ-ÿ])`, 'i'), LOIN = /(?:^|\s)(?:ensuite|puis|s’il|si tu|en \d+ coups?|dans (?:un|deux|trois|\d+) coups?|au coup suivant|plus tard|pourras?|peut|peux)(?=[\s,])/i, PRISE = /(?:^|[\s,])(?:prends?|reprends?|gagnes?|captures?|manges?|élimine|récupère|échange|en prenant|en reprenant)(?=\s)/i;
const raconte = (t, m, z) => { let loin = false; for (const p of t.split(/\s*[,;:]\s+|\s+(?=et\s)/)) { if (LOIN.test(p)) loin = true; if (!loin && DEBUT.test(p) && !/^\S+ (?:ne |n’)/.test(p)) return true; } return !LOIN.test(t) && new RegExp(`(?:\\ben |\\bla case )${name(z)}(?![\\wÀ-ÿ])`).test(t.split(/[.;:]/)[0]); };
/* Rien que le nom d'un coup : « Et pion g3 ? », « Cavalier prend b5 : », « petit roque » */
const NOMME = /^(?:(?:et|ton coup|son coup|s’il y a|d’abord|puis|ensuite|(?:ici, )?(?:tu (?:avais|as)|il (?:avait|a)) joué),? )?(?:(?:ton|son|ta|sa|le|la|un|une) )?(?:(?:petit|grand) roque|(?:pion|cavalier|fou|tour|dame|roi)(?: (?:[a-h]|\d))?(?: \(venant de [^)]*\))?(?: prend| en)? [a-h][1-8](?: en passant)?(?: et devient [a-zà-ÿ]+)?)(?: \([^)]*\))?\s*[?!:.,]*$/i;
/* ---------- Ce que dit une phrase, dans la position dont elle parle. brut : seulement ce que la lecture a compris, sans compléter ---------- */
function dessin(k, s, brut) {
  const mieux = k.b && k.b[0] && MIEUX.test(nu(s).replace(/^Pourquoi\s*:\s*/, '')); if (mieux) k = { ...k, u: k.b[0], l: k.b.slice(1), pos: 1 }; // « il valait mieux… » : un autre coup, dans la même position
  const g = new Game(k.f), m = k.u ? g.find(k.u) : 0; if (k.u && !m) return null; const t0 = EIN.mots(nu(s)).replace(/\u00a0/g, ' '), t = t0.replace(/^(?:Pourquoi|Conséquence|Et ensuite|Son idée|Le danger|La menace|L’idée|Le défaut|Et aussi|Encore mieux|Ce que ça change|À savoir|À retenir|Ton plan|Nouveau plan|Le plan|D’abord)[^:.]{0,28}:\s*/, '').replace(mieux ? /^il (?:valait (?:bien )?mieux|y avait (?:bien )?mieux)\s*:?\s*/i : /^$/, ''); if (!lettre(t)) return null;
  const T = new Game(k.f); if (m) T.make(T.find(k.u)); const R = SIGNES.lire(g, m, t, k.c, { l: k.l, autre: mieux }), z = m ? to(m) : -1, w = m ? g.t * k.c : 0;
  if (mieux) { const r = t.match(/: (?:son|sa|ton|ta) (?:pion|cavalier|fou|tour|dame|roi) ([a-h][1-8]) l’attaque/), a = r ? Chess.sqOf(r[1]) : -1; if (a >= 0 && SIGNES.voit(g, a, from(m)) === 1) R.f.push([a, from(m), Math.sign(g.b[a]) * k.c, 0, 'att']); }
  if (m) { const p = g.b[z] || (Chess.flag(m) === 1 ? -g.t : 0); if (p && PRISE.test(t)) R.v = [z, p]; }
  if (k.sol) R.f = R.f.filter(x => name(x[0]) + name(x[1]) !== k.sol.slice(0, 4)); const rien = !R.o.length && !R.f.length && !R.x.length && !R.q.length;
  if (m && T.b[z]) { // la pièce qui vient de jouer : entourée quand c'est elle qui agit
    const e0 = (R.e || []).find(x => x.p), autre = e0 && e0.i < 6 && e0.s >= 0 && e0.s !== z, nom = NOMME.test(t.trim()) && (t.includes(name(z)) || /roque/i.test(t)), sujet = mieux || nom || !autre && /^(?:l’erreur ?! ?)?(?:mais |et |ensuite,? )?(?:ce|cet|cette|ton|ta|son|sa|le|la|un|une|il|elle|tu (?:prends|reprends|gagnes|menaces|attaques|donnes|forces|ouvres)|(?:écarte|sauve|recule|retire|replace) (?:ton|ta|son|sa))\s/i.test(t) || R.f.some(x => x[0] === z);
    const elle = (R.e || []).some(x => x.z) || /^(?:met|active|prend|gagne|installe|donne|occupe|pénètre|entre|pare|s’installe|sort|échange|reprend|force|fait|retire|libère|vise|contrôle|approche|cloue|enfile|démasque|protège|attaque)(?![\wÀ-ÿ])/i.test(t); const muet = rien && !sujet && !elle && !(R.v && !LOIN.test(t)); if (muet && brut) return null; if ((sujet || elle) && !R.o.some(x => x[0] === z)) R.o.push([z, w]); if (!muet && (rien || nom || raconte(t, z))) { R.f.unshift([from(m), z, w, 0, 'coup']); if (!R.o.some(x => x[0] === z)) R.o.push([z, w]); } // « ton fou recule » : le coup lui-même
  } else if (rien && brut) return null;
  if (!brut) { completer(R, cites(t0), T, g, m, k, t); if (R.v && !R.o.length && !R.f.length && T.b[z]) { R.f.push([from(m), z, w, 0, 'coup']); R.o.push([z, w]); } if (k.sol) R.f = R.f.filter(x => { if (name(x[0]) + name(x[1]) !== k.sol.slice(0, 4)) return true; R.q.push([x[1], 0]); return false; }); } if (k.j && m) R.j = [z, k.j]; return R.o.length + R.f.length + R.x.length + R.q.length + (R.w || []).length || R.v ? { R, T, g, m, k } : null;
}
/* La règle stricte : tout ce que la phrase cite se voit. Une case se colore, une pièce est entourée ; « cavalier f6 », s'il n'y est pas encore, est un déplacement ; une pièce qui n'est plus là se voit en transparence */
const tous = (G, p) => { const o = []; for (let s = 0; s < 120; s++) if (!(s & 136) && G.b[s] === p) o.push(s); return o; };
const peut = (G, s, q) => { const h = new Game(G.fen()), c = Math.sign(G.b[s]); if (h.t !== c) { h.t = c; h.e = -1; } return h.moves().some(m => from(m) === s && to(m) === q); };
const CENTRE = [51, 52, 67, 68];
function completer(R, L, T, g, m, k, t) {
  const c = k.c, z = m ? to(m) : -1, W = R.w = R.w || [], vus = () => new Set([...R.o.map(x => x[0]), ...R.f.filter(x => x[3] !== 2).flatMap(x => [x[0], x[1]]), ...R.q.map(x => x[0]), ...R.x, ...W.map(x => x[0])]), rond = s => { if (!R.o.some(x => x[0] === s)) R.o.push([s, Math.sign(T.b[s]) * c]); }, lum = (s, w) => R.q.push([s, w]);
  for (const y of L) {
    const V = vus(), p = y.n * y.k * c; // la pièce citée, et son camp
    if (y.q >= 0) {
      if (V.has(y.q)) continue; const P = p ? [p] : y.n ? [y.n, -y.n] : []; if (P.includes(T.b[y.q])) { rond(y.q); continue; }
      if (m && P.includes(g.b[y.q])) { const w = Math.sign(g.b[y.q]) * c; if (y.q === from(m)) rond(z); else W.push([y.q, g.b[y.q], w]); lum(y.q, w); continue; } // elle y était juste avant
      const S = P.flatMap(v => tous(T, v)).filter(s => peut(T, s, y.q)); if (S.length === 1) { rond(S[0]); R.f.push([S[0], y.q, Math.sign(T.b[S[0]]) * c, 1, 'va']); continue; } lum(y.q, y.k);
    } else if (p) {
      if ([...V].some(s => T.b[s] === p) || W.some(w => w[1] === p) || R.v && R.v[1] === p) continue; if (m && g.b[z] === p && (PRISE.test(t) || /\d\s+points?(?![\wÀ-ÿ])/.test(t))) { R.v = [z, p]; continue; } /* « son pion, 1 point » : celui qui vient d'être pris */ const S = tous(T, p);
      if (!S.length) { if (m) { const G = tous(g, p); if (G.includes(z)) R.v = [z, p]; else if (G.length) W.push([G[0], p, y.k]); } continue; } // elle vient d'être prise
      if (S.length === 1) { rond(S[0]); continue; } if (y.pl) { if (S.length < 5) S.forEach(rond); continue; } const e = (R.e || []).find(e => e.p === y.n && e.k === y.k * c && S.includes(e.s)); if (e) { rond(e.s); continue; } if (S.includes(z)) { rond(z); continue; }
      const C = L.filter(x => x.q >= 0).map(x => x.q), N = [...V, ...C], coul = s => (s & 7) + (s >> 4) & 1, loin = (a, b) => Math.max(Math.abs((a & 7) - (b & 7)), Math.abs((a >> 4) - (b >> 4))), touche = (s, Z) => Z.some(q => q !== s && (y.n === 1 && !T.b[q] ? peut(T, s, q) : SIGNES.voit(T, s, q) === 1 || !T.b[q] && peut(T, s, q)));
      { const A = / ne \S+ plus/.test(t) ? [] : S.filter(s => touche(s, C.filter(q => !T.b[q]))); if (A.length === 1) { rond(A[0]); continue; } } // « la case c3 pour ton cavalier » : celui qui peut y aller
      { const h = new Game(T.fen()), ou = new Map(S.map(s => [s, s])); let a = -1, joue = -1; for (const u of k.l || []) { const x = h.find(u); if (!x) break; const e = [...ou].find(y => y[1] === to(x)), d = [...ou].find(y => y[1] === from(x)); if (e) { if (PRISE.test(t)) { a = e[0]; break; } ou.delete(e[0]); } if (d) { if (joue < 0) joue = d[0]; ou.set(d[0], to(x)); } h.make(x); } if (a < 0) a = joue; if (a >= 0) { rond(a); continue; } } // celle qui joue, ou qui est prise, dans la suite connue
      const bon = [s => touche(s, N), // celle qui a affaire avec les cases dont on parle
        s => R.f.some(([a, b]) => T.b[a] * p < 0 && SIGNES.voit({ b: { ...T.b, [b]: T.b[a], [a]: 0 } }, b, s) === 1), // celle qu'on attaque en arrivant là
        s => y.n === 3 && C.length > 0 && C.every(q => coul(q) === coul(s)), // un fou ne quitte jamais sa couleur
        s => z >= 0 && loin(s, z) < 2]; // celle d'à côté
      let q1 = -1; for (const f of bon) { const A = S.filter(f); if (A.length === 1) { q1 = A[0]; break; } } if (q1 >= 0) rond(q1); else if (S.length === 2) S.forEach(rond); // on ne sait pas laquelle : les deux
    }
  }
  { const V = vus(), c1 = /(?<![\wÀ-ÿ])[lc]e centre(?![\wÀ-ÿ])/i.test(t) || /(?<!contre \d+ )(?<![\wÀ-ÿ])au centre(?![\wÀ-ÿ])/i.test(t) && !CENTRE.some(q => V.has(q)); if (c1) for (const q of CENTRE) if (!V.has(q)) lum(q, 0); } // « prendre le centre » : ses quatre cases. « … e4, au centre » : on le voit déjà
  { const f = t.match(/(\d|une|deux|trois|quatre) (?:petites? )?pièces? (?:attend(?:ent)? )?encore à la maison(?! ?:)/); if (f && m) { const w = g.t, N = +f[1] || ['une', 'deux', 'trois', 'quatre'].indexOf(f[1]) + 1, A = [[1, 2], [6, 2], [2, 3], [5, 3]].map(([x, n]) => [x + (w > 0 ? 0 : 112), n * w]).filter(([s, p]) => T.b[s] === p).map(x => x[0]); if (A.length === N) A.forEach(rond); } } // « deux pièces attendent encore à la maison » : les voilà
  { const f = t.match(/(?<![\wÀ-ÿ])derrière (tes|ses) pions(?!\s+[a-h][1-8])/); if (f) { // « enfermé derrière ses pions » : ceux qui bouchent sa route ; « à l'abri derrière ses pions » : ceux qui sont devant le roi
    const roi = L.filter(y => y.n === 6)[0], fou = m && Math.abs(g.b[from(m)]) === 3 ? from(m) : -1, w = fou >= 0 && !roi ? g.t : roi ? roi.k * c : 0, K = roi && w ? tous(T, 6 * w)[0] : -1, D = roi ? K >= 0 ? [15, 16, 17, 31, 32, 33].map(d => K + d * w) : [] : fou >= 0 ? [15, 17].map(d => fou + d * w) : [], P = D.filter(q => !(q & 136) && T.b[q] === w); if (!roi && fou >= 0) for (const d of [15, 17]) { const q1 = fou + d * w, q2 = q1 + d * w; if (q2 & 136 || T.b[q1]) continue; if (T.b[q2] === w) P.push(q2); else if (!T.b[q2]) P.push(...tous(T, w).filter(q => peut(T, q, q2))); } P.forEach(rond); } }
  { const f = t.match(/(?<![\wÀ-ÿ])colonnes? ([a-h])(?![\wÀ-ÿ’'])/), V = vus(); if (f && !R.f.some(x => x[4] === 'voie')) for (let q = f[1].charCodeAt() - 97; q < 120; q += 16) if (!V.has(q)) lum(q, 0); }
}
/* Ce qu'un texte cite : « ton cavalier f3 », « sa dame », « e5 ». → [{ n: la pièce, k: 1 à celui qui lit, −1 à l'autre, 0 on ne sait pas, q: la case, pl: au pluriel }] */
const CITE = /(?<![\wÀ-ÿ’'])(?:(ton|ta|tes|son|sa|ses)\s+(?:(?:petite?|bon|bonne|mauvais|autres?|deux|deuxième|beau|grand|vrai|dernière?|premier|première|propre)\s+)*)?(pions?|cavaliers?|fous?|tours?|dames?|roi)(?![\wÀ-ÿ])(?:\s+(?:en\s+|prend\s+)?([a-h][1-8])(?![\wÀ-ÿ]))?|(?<![\wÀ-ÿ])([a-h][1-8])(?![\wÀ-ÿ])/gi, NUM = { p: 1, c: 2, f: 3, t: 4, d: 5, r: 6 };
function cites(t) { const L = []; for (const m of t.replace(/[\u00a0\u202f]/g, ' ').matchAll(CITE)) { const q = m[3] || m[4], n = m[2] && !(/^tour$/i.test(m[2]) && /^[ts]on$/i.test(m[1] || '')) ? NUM[m[2][0].toLowerCase()] : 0, k = m[1] ? /^t/i.test(m[1]) ? 1 : -1 : 0; if (q || n && k) L.push({ n, k, q: q ? Chess.sqOf(q) : -1, pl: /^[ts]es$/i.test(m[1] || '') }); } return L; }
function juste(d, L) { // cette phrase parle-t-elle bien de ce moment-là ? Les pièces qu'elle nomme y sont-elles, et que montre-t-il tout seul ?
  const R = d.R, V = new Set([...R.o.map(x => x[0]), ...R.f.flatMap(x => [x[0], x[1]]), ...R.q.map(x => x[0]), ...R.x]); let n = 0; for (const y of L) { const p = y.n * y.k * d.k.c, la = (G, q) => p ? G.b[q] === p : Math.abs(G.b[q]) === y.n; if (y.q >= 0 && y.n) n += la(d.T, y.q) ? 3 : la(d.g, y.q) ? 2 : V.has(y.q) ? 1 : -1; else if (y.q >= 0) n += V.has(y.q) ? 1 : 0; else n += (w => w === 1 || w && y.pl ? 1 : w ? .7 : 0)([...V].filter(s => d.T.b[s] === p).length) || (R.v && R.v[1] === p ? 1.5 : tous(d.T, p).length ? .5 : -1); } return n + Math.min(3, R.f.length) * .1; // à égalité, celui qui montre des liens
}
/* La phrase parle d'une position ; l'échiquier en montre peut-être une autre (avant le coup, ou après la réponse) : chaque pièce est retrouvée là où elle est */
function adapter({ R, T, g, m, k }, V) {
  if (pareilles(T, V)) return R; const avant = !!m && pareilles(g, V), z = m ? to(m) : -1;
  const ou = q => { const p = T.b[q]; if (!p || V.b[q] === p) return q; if (avant && q === z) return from(m); for (let s = 0; s < 120; s++) if (!(s & 136) && V.b[s] === p && T.b[s] !== p) return s; return -1; };
  const o = R.o.map(([q, c]) => [ou(q), c]).filter(x => x[0] >= 0), f = R.f.map(([a, b, c, p, t]) => [avant && a === z ? z : ou(a), T.b[b] ? ou(b) : b, c, p, t]).filter(x => x[0] >= 0 && x[1] >= 0 && x[0] !== x[1]), q = R.q.slice();
  if (avant) { const w = g.t * k.c; if (!f.some(x => x[0] === from(m) && x[1] === z)) f.unshift([from(m), z, w, 0, 'coup']); if (!q.some(x => x[0] === z)) q.push([from(m), w], [z, w]); if (V.b[z] && !o.some(x => x[0] === z)) o.push([z, -w]); } /* et la pièce qu'il prend */
  return { o, f, x: R.x, q, v: R.v && !avant && V.b[R.v[0]] === T.b[R.v[0]] ? R.v : null, w: R.w || [], j: R.j };
}

/* La même phrase, posée sur une autre position de la partie : les flèches restent celles du moment dont elle parle ; une pièce qui a bougé ou disparu se voit aussi à sa place d'alors, en transparence */
const ecarts = (a, b) => { let n = 0; for (let s = 0; s < 120; s++) if (!(s & 136) && a.b[s] !== b.b[s]) n++; return n; };
function sur(d, V) {
  const { R, T, g, m } = d; if (pareilles(T, V)) return { ...R, w: R.w || [] }; if (m && pareilles(g, V)) return adapter(d, V); if (ecarts(T, V) > 9) return null;
  const ou = q => { const p = T.b[q]; if (!p || V.b[q] === p) return q; for (let s = 0; s < 120; s++) if (!(s & 136) && V.b[s] === p && T.b[s] !== p) return s; return -1; }, o = [], w = [...R.w || []], q = R.q.slice();
  for (const [s, c] of R.o) { const n = ou(s); if (n >= 0) o.push([n, c]); if (n !== s && T.b[s]) { w.push([s, T.b[s], c]); q.push([s, c]); } } if (R.v && V.b[R.v[0]] !== R.v[1]) w.push([R.v[0], R.v[1], Math.sign(R.v[1]) * d.k.c]); /* la pièce prise, quelques coups plus tard */ return { o, f: R.f.slice(), x: R.x, q, v: null, w };
}
function unir(E, V) { // tout ce que disent ces phrases, sur la position V
  const S = { o: [], f: [], x: [], q: [], v: null, w: [], j: null }, O = new Set(), F = new Set(); for (const e of E) { const d = lire(e), a = d && sur(d, V); if (!a) continue; for (const x of a.o) if (!O.has(x[0])) { O.add(x[0]); S.o.push(x); } for (const x of a.f) { const c = x[0] * 128 + x[1]; if (!F.has(c)) { F.add(c); S.f.push(x); } } S.x.push(...a.x); S.q.push(...a.q); S.w.push(...a.w); S.v = S.v || a.v; S.j = S.j || a.j; }
  return S.o.length + S.f.length + S.x.length + S.q.length + S.w.length ? S : null;
}
const lire = e => { const k = K.get(+e.dataset.p); try { return k ? dessin(k, e.textContent) : null; } catch (x) { return null; } }, moment = d => (d.k.pos ? d.g : d.T).fen().split(' ')[0]; // moment : la position dont parle cette phrase
const bilan = e => { const d = lire(e), B = plateau(), V = B && B.g; return d ? { m: V && (pareilles(d.T, V) || d.m && pareilles(d.g, V)) ? 'ici' : moment(d), f: d.R.f.length, o: d.R.o.length } : null; }; // pour découper les pages

/* ---------- Dans le texte ---------- */
const COUPE = /((?:(?<=[.!?…])|(?<=[.!?…]<\/b>)|(?<=[.!?…]<\/span>))\s+|<br\s*\/?>|<\/?(?:p|li|ol|h4|div|small)(?=[\s>])[^>]*>|\s;\s)/;
const gras = h => String(h).replace(/<b>([^<]*[.!?…]\s[^<]*)<\/b>/g, (_, x) => x.split(/(?<=[.!?…])\s+/).map(y => `<b>${y}</b>`).join(' ')); // un passage en gras de plusieurs phrases : une à une
const garder = k => { K.set(++no, k); if (K.size > 500) K.delete(K.keys().next().value); return no; }; // de quoi parle chaque phrase affichée
function t(h, k) {
  if (!h || !k || !k.f || !window.SIGNES) return h || ''; const id = garder(k);
  return gras(h).split(COUPE).map(s => { if (!s || COUPE.test(s) && !lettre(nu(s)) || /<button|class="phz/.test(s)) return s || ''; const ou = (s.match(/<[a-z][^>]*[^/]>|<[a-z]>/gi) || []).length, fe = (s.match(/<\/[a-z]+>/gi) || []).length; if (ou !== fe) return s; let d = null; try { d = dessin(k, s); } catch (e) {} return d ? `<span class="phz" role="button" tabindex="0" data-p="${id}">${s}</span>` : s; }).join('');
}
/* Le nom du coup qu'il juge : « Bon coup, cavalier f3 ». Seul, ce n'est pas une explication : pendant une partie, il ne dessine rien */
const ver = (h, k) => t(h, k).replace(/class="phz"/g, 'class="phz ver"');
/* Un texte, et plusieurs moments possibles (X) : chaque phrase prend celui dont elle parle vraiment, celui où l'on voit le mieux ce qu'elle cite */
function parmi(h, X) {
  if (!h || !window.SIGNES) return h || ''; const ids = [];
  return gras(h).split(COUPE).map(s => {
    if (!s || COUPE.test(s) && !lettre(nu(s)) || /<button|class="phz|class="blg"/.test(s)) return s || ''; const L = cites(EIN.mots(nu(s))); if (!L.length || (s.match(/<[a-z][^>]*[^/]>|<[a-z]>/gi) || []).length !== (s.match(/<\/[a-z]+>/gi) || []).length) return s;
    let m = -1, n = -.1; const juge = /class="avis/.test(s); X.forEach((k, i) => { if (juge && !(k.u && L.some(y => y.q === Chess.sqOf(k.u.slice(2, 4))))) return; let d = null; try { d = dessin(k, s, 1) || dessin(k, s); } catch (e) {} const v = d ? juste(d, L) : -1; if (v > n) { n = v; m = i; } }); if (m < 0) return s;
    if (!ids[m]) ids[m] = garder(X[m]); return `<span class="phz${juge ? ' ver' : ''}" role="button" tabindex="0" data-p="${ids[m]}">${s}</span>`;
  }).join('');
}
/* Un texte dont personne n'a dit de quoi il parle : la position qu'on a sous les yeux, le dernier coup joué, ou celui d'avant ? */
function auto(h) {
  const B = plateau(); if (!B || !B.g || !h || !document.body.classList.contains('jeu')) return h; const c = B.o && B.o.ori || B.ori || 1, H = B.hist || [], a = H[H.length - 1], b = H[H.length - 2], X = [{ f: B.g.fen(), u: '', c }]; if (a) X.push({ f: a.f, u: a.u, c, l: [] }); if (b) X.push({ f: b.f, u: b.u, c, l: [a.u] }); return parmi(h, X);
}
/* Les mots ont les couleurs de l'échiquier : tes pièces en vert, les siennes en corail, ce qui attaque en orange, ce qui protège en bleu */
const MOTS = /(<svg[^]*?<\/svg>|<[^>]+>)|(?<![\wÀ-ÿ’'-])(ton|ta|tes|son|sa|ses)((?:\s|\u00a0)+(?:(?:petit|bon|bonne|mauvais|autre|autres|deux|deuxième|beau|grand|vrai|dernier|dernière)(?:\s|\u00a0)+)*(?:pions?|cavaliers?|fous?|tours?|dames?|roi)(?![\wÀ-ÿ])(?:(?:\s|\u00a0)+[a-h][1-8](?![\wÀ-ÿ]))?)|(?<![\wÀ-ÿ’'-])(?:([dsltn]’)?((?:attaqu|menac|contrôl|surveill|vis(?=e(?:nt|r|ra|z)?(?![\wÀ-ÿ])|ant|ait|ée?s?(?![\wÀ-ÿ])))[a-zà-ÿ]*)|([dsltn]’)?((?:protèg|protég|défend|soutien[st]|soutienn|souten[ui]|(?<!(?:^|[\s\u00a0’])(?:ai|as|a|avons|avez|ont)[\s\u00a0])gardée?s?(?![\wÀ-ÿ])|protection)[a-zà-ÿ]*))(?![\wÀ-ÿ])/gi;
const couleurs = h => String(h).replace(MOTS, (m, b, p, r, ea, at, ed, de) => b ? m : p ? `<span class="${/^t/i.test(p) ? 'tpc' : 'spc'}">${p}${r}</span>` : at ? `${ea || ''}<span class="atc">${at}</span>` : `${ed || ''}<span class="prc">${de}</span>`);

/* ---------- Toucher ---------- */
const plateau = () => ($('#ech') || {}).board, pareilles = (a, b) => { for (let s = 0; s < 120; s++) if (!(s & 136) && a.b[s] !== b.b[s]) return false; return true; };
let interne = 0; const poser = (B, g, m) => { interne++; try { B.set(g, 0); B.lastm = m || 0; B.draw(); } finally { interne--; } };
/* L'échiquier change tout seul (un coup vient d'être joué) : la phrase touchée s'éteint. Si c'est Einstein qui parle, elle se redessine sur la nouvelle position */
/* Un coup vient d'être joué : on le laisse voir, avec sa flèche, avant de montrer l'image d'une phrase */
let joue0 = -1e9, relai = 0; function bientot(el) { clearTimeout(relai); const r = 1500 - (performance.now() - joue0); if (r < 40) return montrer(el, 1); if (vif && vif.auto) tout(); const va = () => { if (vif || !parlant || libre || cours !== el || !el.isConnected) return; if (document.querySelector('.ech .plus')) return relai = setTimeout(va, 200); montrer(el, 1); }; relai = setTimeout(va, r); } // le « −3 » a fini de s'envoler
let ecl = 0, libre = 0, parlant = 0, cours = null; // libre : on a touché l'échiquier, il ne bouge plus tout seul jusqu'à la bulle suivante ; cours : la phrase qu'Einstein est en train de dire
function retenir(B, g, m) { // les derniers coups montrés : [{ f : avant, u : le coup, r : après }]
  const H = B.hist = B.hist || [], r = g.fen(), f0 = B.fh, i = H.findIndex(x => x.r === r); B.fh = r; if (i >= 0) { H.length = i + 1; return; } if (m && f0 && f0 !== r) { const h = new Game(f0); if (h.moves().includes(m)) { const u = h.uci(m); h.make(m); if (h.fen() === r) { H.push({ f: f0, u, r }); if (H.length > 6) H.shift(); return; } } } H.length = 0;
}
{ const Q = EIN.Board.prototype, set0 = Q.set; Q.set = function (...a) { const v = vif && vif.B === this && !interne ? vif : null; if (v) fermer(0); if (!interne) { retenir(this, a[0], a[1]); this.expl = null; this.explc = ''; } const r = set0.apply(this, a); if (a[1] && a[2] && !interne) joue0 = performance.now(); if (!interne && this === plateau()) repos(a[2] ? 750 : 30); if (v && v.auto) requestAnimationFrame(() => { if (!vif && parlant && !libre && cours === v.el && v.el.isConnected) bientot(v.el); }); return r; }; }
function etiquette(B, t) { const a = $('.phpos'); if (a) a.remove(); if (!t) return; const e = document.createElement('b'), r = B.el.getBoundingClientRect(); e.className = 'phpos'; e.textContent = t; e.style.left = r.left + r.width / 2 + 'px'; e.style.top = Math.min(innerHeight - 29, r.bottom - 7) + 'px'; document.body.append(e); } // à cheval sur le bord de l'échiquier, sans cacher de pièce
function fermer(revenir) {
  if (!vif) return; const { el, B, av, d, mk, k0 } = vif; vif = null; B.vif = 0; el.classList.remove('on'); etiquette(B, ''); if (mk.k !== k0) av.k = mk.k; if (B.marks === mk) B.marks = av;
  if (revenir && B.el.isConnected) { if (d) poser(B, d[0], d[1]); else B.draw(); }
}
const tout = () => { if (!vif) return; fermer(1); repos(); }; // on revoit tout
const monTour = B => { try { return !!B.o.garde && !!B.o.can(B.g.t); } catch (e) { return false; } };
/* Une phrase montre un autre moment de la partie ? Toucher l'échiquier ramène à la partie. Si c'est à moi de jouer, ce toucher compte déjà : il choisit ma pièce */
const retour = B => { ecl++; if (parlant) libre = 1; ecarter(B); if (!vif || vif.B !== B) return false; if (vif.auto) { const d = vif.d; tout(); return !!d && document.body.classList.contains('pause'); } if (!vif.d) return false; tout(); return !monTour(B); };
/* ---------- Au repos : l'échiquier montre tout ce que dit le texte qu'on a sous les yeux ---------- */
let ecart = null, tr = 0; const zone = () => $('.prof .bulle'), vues = () => { const z = zone(), L = z ? [...z.querySelectorAll('.phz')].filter(e => !e.closest('[hidden]')) : [], B = plateau(); return B && B.o.garde && !(window.SUITE && SUITE.en) && L.every(e => e.classList.contains('ver')) ? [] : L; }; // une page qui dit seulement « Bon coup, cavalier f3 », pendant une partie, n'est pas une explication : son signe est déjà sur la case, l'échiquier reste simple
function ecarter(B) { if (!monTour(B) && !(B.expl && B.expl.j)) return; ecart = zone(); if (B.expl) { B.expl = null; B.explc = ''; B.draw(); } } // je touche l'échiquier pour jouer : plus rien dessus. Un coup d'autrefois, qui était une erreur, s'en va aussi
const seul = () => { clearTimeout(tr); tout(); ecart = zone(); const B = plateau(); if (B) { B.expl = null; B.explc = ''; } }; // l'écran montre lui-même quelque chose : le texte de la bulle attend
function repos(ms) {
  clearTimeout(tr); const f = () => {
    const B = plateau(); if (!B) return; if (document.querySelector('.ech .plus') || B.attente && B.attente() > 0) return tr = setTimeout(f, 200); const E = ecart && ecart === zone() ? [] : vues(), s = E.length && unir(E, B.g) || (window.PAGES && PAGES.en && B.marks.s && B.marks.s.lu ? { o: [], f: [], x: [], q: [], v: null, w: [] } : null), c = s ? JSON.stringify(s) : ''; if (c === (B.explc || '')) return; B.explc = c; B.expl = s; if (!vif) B.draw();
  }; if (ms) tr = setTimeout(f, ms); else f();
}
/* Pendant qu'il parle, on reste sur la partie si tout ce que dit la phrase s'y voit encore tel quel. Sinon (sa réponse a pris ou déplacé une de ces pièces), l'échiquier montre le moment dont elle parle, puis revient tout seul */
const entre = (a, z) => { const x = (z & 7) - (a & 7), y = (z >> 4) - (a >> 4), L = []; if (a === z || x && y && Math.abs(x) !== Math.abs(y)) return L; const d = Math.sign(x) + 16 * Math.sign(y); for (let q = a + d; q !== z; q += d) L.push(q); return L; };
const reste = (d, V) => [...d.R.o.map(x => x[0]), ...d.R.f.flatMap(x => [x[0], x[1], ...entre(x[0], x[1])])].every(q => V.b[q] === d.T.b[q]);
function enVue(el) { const z = el.closest('.bas'); if (!z || z.scrollHeight < z.clientHeight + 4) return; const r = el.getBoundingClientRect(), b = z.getBoundingClientRect(); if (r.top < b.top + 6 || r.bottom > b.bottom - 6) z.scrollTo({ top: z.scrollTop + r.top - b.top - Math.max(8, (b.height - r.height) / 3), behavior: 'smooth' }); }
function montrer(el, auto, E) { // auto : c'est Einstein qui parle ; E : toutes les phrases de la page, pour les montrer ensemble
  let k = K.get(+el.dataset.p); const B = plateau(); if (!k || !B) return; if (vif && vif.el === el) { if (auto) return; libre = 1; if (!vif.auto) return tout(); vif.auto = 0; return; } if (!auto) libre = 1; let d = lire(el); if (E && E.length > 1) { const D = E.map(lire).filter(Boolean), m = D[0] && moment(D[0]); if (m) { const Z = D[0].k.pos ? D[0].g : D[0].T, M = D.map(x => moment(x) === m ? x.R : sur(x, Z)).filter(Boolean), J = c => M.flatMap(R => R[c] || []); d = { ...D[0], R: { ...D[0].R, o: J('o'), f: J('f'), x: J('x'), q: J('q'), w: J('w') } }; } /* une phrase qui parle du coup d'avant ou d'après s'y voit aussi */ } if (!d) return auto && vif ? tout() : undefined; k = d.k;
  const d0 = vif && vif.B === B ? vif.d : null, ici = d0 ? d0[0] : B.g, lm = d0 ? d0[1] : B.lastm; if (vif) fermer(0); const av = B.marks, avant = !!d.m && pareilles(d.g, ici), loin = k.pos ? !pareilles(d.g, ici) : !avant && !pareilles(d.T, ici), ici2 = auto && loin && !k.pos && reste(d, ici), autre = loin && !ici2; let pos = null; if (!E) el.classList.add('on'); B.vif = 1;
  if (autre) { pos = [ici, lm]; B.marks = {}; poser(B, k.pos ? new Game(k.f) : new Game(d.T.fen()), k.pos ? 0 : d.m); } else if (d0) { B.marks = {}; poser(B, d0[0], d0[1]); }
  const k0 = pos ? null : av.k, s1 = ici2 && k.pos ? null : adapter(d, B.g), mk = s1 && s1.o.length + s1.f.length + s1.x.length + s1.q.length + (s1.w || []).length ? { k: k0, s: s1 } : av; B.marks = mk; vif = { el, B, av, d: pos, mk, k0, auto: !!auto, t0: performance.now() }; B.vif = 1; if (mk !== av || d0 || B.expl) B.draw(); if (auto) enVue(el); if (auto && pos && !(window.VOIX && VOIX.on && VOIX.suit)) { const v = vif; setTimeout(() => { if (vif === v && v.auto) tout(); }, 7000); } if (pos) etiquette(B, `${k.pos ? 'Avant ce coup' : d.m ? 'Juste après ce coup' : 'La position dont je parle'} · touche pour revenir`);
}
document.addEventListener('click', e => { if (vif && !e.target.closest('.phz') && (vif.d || e.target.closest('button,a'))) tout(); }, true); // un bouton touché : tout revient d'abord comme avant
const toucher = el => { montrer(el); if (vif && vif.el === el && window.VOIX && VOIX.redire) VOIX.redire(el); };
document.addEventListener('click', e => { const el = e.target.closest(".phz"); if (el && !e.target.closest('button,a')) toucher(el); });
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains("phz")) { e.preventDefault(); toucher(e.target); } });
/* ---------- Einstein parle : l'échiquier suit sa voix, phrase par phrase ---------- */
let lu = null; const marque = b => { if (lu === b) return; if (lu) lu.classList.remove('lu'); lu = b; if (b) b.classList.add('lu'); };
function suivre(el, bl) { if (window.PAGES) PAGES.vers(el); cours = el && el.isConnected ? el : null; if (!parlant) return; marque(!cours && bl && bl.isConnected ? bl : null); if (lu) enVue(lu); if (libre || vif && !vif.auto) return; if (cours) bientot(cours); else if (vif) tout(); }
const debut = () => { parlant = 1; libre = 0; cours = null; marque(null); }, fin = () => { parlant = 0; cours = null; marque(null); if (vif && vif.auto) tout(); repos(); };
/* Une faute, sans la voix : dès que c'est à moi de jouer, l'échiquier revient trois secondes sur la position d'avant et montre le bon coup. Un toucher ramène à la partie */
const occupe = () => window.SUITE && SUITE.en || window.QUEST && QUEST.en || window.IDEE && IDEE.en || document.hidden || document.querySelector('.lex,.surp');
function eclair(p) {
  const no = ++ecl; if (window.VOIX && VOIX.on && VOIX.suit) return; const el = [...p.querySelectorAll('.phz')].find(e => { const k = K.get(+e.dataset.p); return k && k.b && k.b[0] && MIEUX.test(nu(e.innerHTML)); }); if (!el) return; let n = 0;
  const bon = () => no === ecl && el.isConnected && !vif && !occupe(), pret = () => { const B = plateau(); if (!B || B.attente && B.attente() > 0 || document.querySelector('.ech .plus')) return false; if (document.body.classList.contains('pause')) return true; try { return !!B.o.can(B.g.t); } catch (e) { return true; } };
  const essai = () => { if (vif && vif.auto && vif.el !== el && no === ecl && !libre) { /* une phrase est montrée toute seule : on lui laisse six secondes */ if (performance.now() - vif.t0 < 6000) return setTimeout(essai, 250); tout(); } if (!bon() || ++n > 60) return; if (!pret()) return setTimeout(essai, 250); setTimeout(() => { if (!bon() || !pret()) return; montrer(el, 1); const v = vif; if (v && v.el === el) setTimeout(() => { if (vif === v && v.auto) tout(); }, 4200); }, 650); }; setTimeout(essai, 700);
}
/* La page qu'on vient de tourner : tout ce qu'elle dit, dans la position dont elle parle. Si c'est la position d'un autre moment, l'échiquier y va, et un toucher ramène */
function page(E, moi) {
  const B = plateau(); tout(); ecart = null; if (!B) return; const D = moi ? E.map(lire).filter(Boolean) : [], d = D[0]; if (d && !(d.k.pos ? pareilles(d.g, B.g) : pareilles(d.T, B.g) || d.m && pareilles(d.g, B.g)) && !D.every(x => !x.k.pos && reste(x, B.g))) return montrer(E.find(e => lire(e)), 0, E); repos();
}
/* Une nouvelle bulle : on oublie la phrase touchée, et l'échiquier montre ce que dit le nouveau texte, une fois le coup joué */
function bulle() { if (vif && !vif.el.isConnected) tout(); { const B = plateau(); if (B && B.expl) { B.expl = null; B.explc = ''; if (!vif) B.draw(); } repos(Math.max(30, 750 - (performance.now() - joue0))); } const p = $('.prof'); if (p && window.PAGES && PAGES.entier) eclair(p); }
const revoir = () => { ecart = null; tout(); repos(); }; // « Répéter » : l'échiquier remontre ce que dit le texte
return { t, ver, auto, parmi, revoir, cites, bilan, couleurs, bulle, eclair, dessin, seul, adapter, tout, retour, montrer, page, repos, suivre, debut, fin, get en() { return vif; } };
})();
