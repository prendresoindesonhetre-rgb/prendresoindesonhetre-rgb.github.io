/* Montrer sur l'échiquier ce que dit la phrase : la pièce dont on parle est entourée, une flèche montre où elle va, ce qu'elle attaque ou ce qu'elle protège.
   lire(g0, m, t, c) : g0 la position avant, m le coup joué (0 s'il n'y en a pas), t la phrase, c le camp de celui qui lit → { o: ronds, f: flèches, x: cases interdites } */
(function (W) {
const C = W.Chess, { Game, from, to, flag, name, sqOf } = C;
const TYPE = { pion: 1, pions: 1, cavalier: 2, cavaliers: 2, fou: 3, fous: 3, tour: 4, tours: 4, dame: 5, dames: 5, roi: 6 }, VAL = [0, 1, 3, 3, 5, 9, 99];
const DK = [31, 33, 18, 14, -31, -33, -18, -14], DB = [15, 17, -15, -17], DR = [16, -16, 1, -1], DIR = { 2: DK, 3: DB, 4: DR, 5: [...DB, ...DR], 6: [...DB, ...DR] }, ok = s => !(s & 136);
const lignes = (g, s) => { const p = Math.abs(g.b[s]), c = Math.sign(g.b[s]), o = []; if (p === 1) { for (const d of [15, 17]) if (ok(s + d * c)) o.push([s + d * c]); return o; } for (const d of DIR[p] || []) { const l = []; for (let q = s + d; ok(q); q += d) { l.push(q); if (p === 2 || p === 6) break; } if (l.length) o.push(l); } return o; };
/* La pièce en s voit-elle la case q ? 1 : directement ; 2 : derrière une seule pièce ; 0 : non */
const voit = (g, s, q) => { for (const l of lignes(g, s)) { let n = 0; for (const x of l) { if (x === q) return n < 2 ? n + 1 : 0; if (g.b[x]) n++; } } return 0; };
const cases = (g, f) => { const o = []; for (let s = 0; s < 120; s++) if (ok(s) && g.b[s] && f(s)) o.push(s); return o; };
function aller(g, s, q, plan) { // la pièce en s peut-elle aller en q, tout de suite (1) ou en deux coups (2) ?
  const p = Math.abs(g.b[s]), c = Math.sign(g.b[s]); if (p === 1) { if ((s & 7) === (q & 7)) { const d = (q - s) / 16 * c; if (d < 1) return 0; for (let x = s + 16 * c; ; x += 16 * c) { if (g.b[x]) return 0; if (x === q) break; } return d === 1 || d === 2 && (s >> 4) === (c > 0 ? 1 : 6) ? 1 : d === 2 ? 2 : 0; } return Math.abs((q & 7) - (s & 7)) === 1 && (q >> 4) - (s >> 4) === c && g.b[q] * c < 0 ? 1 : 0; }
  if (g.b[q] * c > 0 && !plan) return 0; const un = (a, z) => { for (const l of lignes({ b: { ...g.b, [a]: g.b[s] } }, a)) for (const x of l) { if (x === z) return true; if (g.b[x] && x !== s) break; } return false; };
  if (un(s, q)) return 1; for (const l of lignes(g, s)) for (const x of l) { if (g.b[x]) break; if (un(x, q)) return 2; } return 0;
}
/* Les mots qui disent ce que fait la pièce */
const VERBES = [
  ['non', /\b(empêch\w*|interdi\w*|ne pourra(?: plus| pas)?|ne peut (?:plus|pas)|frein\w*|bloqu\w*|aura du mal|n’avancera)/gi],
  ['clou', /\b(clou(?:e|er|ent|era|ant|age sur)\b)/gi],
  ['autre', /\b(sauv\w*|oubli\w*|perd\w*|laiss\w*|attir\w*|donn\w*|quitt\w*|exist\w*|sacrifi\w*)/gi],
  ['ouvre', /\b(ouvr\w*|libèr\w*|libre\w*|réveill\w*|enferm\w*|bouch\w*|ferm\w*|route|chemin)/gi],
  ['att', /\b(attaqu\w*|vis(?:e|ent|er|ant|era|ait)|menac\w*|chass\w*|regard\w*|surveill\w*|contrôl\w*|press\w*|poursui\w*|défie\w*|gên\w*)/gi],
  ['def', /\b(protèg\w*|protég\w*|défen\w*|soutien\w*|souten\w*|soutenu\w*|gard\w*|renforc\w*|soulag\w*)/gi],
  ['va', /\b(prépar\w*|pouss\w*|avanc\w*|jou\w*|mett\w*|met(?:s|tra)?|vien\w*|viend\w*|ira|va|vont|part\w*|passe\w*|install\w*|amèn\w*|arriv\w*|recul\w*|sort\w*|saut\w*|écart\w*|aller|venir|descend\w*|monte\w*|voyage)/gi],
  ['prend', /\b(pren\w*|repren\w*|mang\w*|échang\w*)/gi]
];
const PC = '(pions?|cavaliers?|fous?|tours?|dames?|roi)', CS = '([a-h][1-8])';
function lire(g0, m, t, c) {
  const g = new Game(g0.fen()), O = new Map(), F = new Map(), X = new Set(); let z = -1, s = 0; if (m) { s = g.t; z = to(m); g.make(m); if (flag(m) === 2) z = to(m); }
  t = t.replace(/<[^>]+>/g, ' ').replace(/ /g, ' '); const qui = q => Math.sign(g.b[q] || g0.b[q] || 0) * c || 0;
  const rond = q => { if (q >= 0 && q !== z && g.b[q]) O.set(q, qui(q)); }, fl = (a, b, plan) => { if (a < 0 || b < 0 || a === b || !g.b[a]) return; const k = name(a) + name(b); if (!F.has(k) || !plan) F.set(k, [a, b, qui(a), plan ? 1 : 0]); }, interdit = q => X.add(q);
  let phrase = ''; const base = i => s || (/^\s*Il\s/.test(phrase) || /(?:^|\s)(?:s’il|s'il)\s[^,:;]*$/i.test(phrase.slice(0, i)) ? -c : c);
  const camp = mot => /^(ton|ta|tes)$/i.test(mot) ? c : /^(son|sa|ses)$/i.test(mot) ? -c : /noir/i.test(mot) ? -1 : /blanc/i.test(mot) ? 1 : 0;
  const sur = (p, q) => Math.abs(g.b[q]) === p ? q : -1;
  function chercher(p, k, vers) { // une pièce de ce type, de ce camp, si possible celle qui peut aller vers cette case
    let L = cases(g, x => Math.abs(g.b[x]) === p && (!k || g.b[x] * k > 0)); if (vers >= 0) { const R = L.map(x => [x, aller(g, x, vers, !m)]).filter(x => x[1]).sort((a, b) => a[1] - b[1]); return R.length ? R[0][0] : -1; } if (z >= 0 && L.includes(z)) return z; return L.length === 1 ? L[0] : -1;
  }
  const neuf = x => { let best = []; for (const l of lignes(g, x)) { const n = l.findIndex(q => g.b[q]), n0 = l.findIndex(q => g0.b[q]), v1 = n < 0 ? l.length : n, v0 = n0 < 0 ? l.length : n0; if (v1 > v0 && v1 > best.length) best = l.slice(0, v1); } return best; }; // la route qu'un coup vient d'ouvrir
  let but = -1, dern = -1; for (const ph of t.split(/(?<=[.!?…])\s+/)) { phrase = ph;
    /* 1. les pièces et les cases nommées, dans l'ordre */
    if (/^(Sinon|Sans (?:lui|elle|eux|cela|ce coup))\b/.test(phrase)) continue; // ce qui n'arrive pas ne se dessine pas
    const E = []; let r = new RegExp(`(?:\\b(ton|ta|tes|son|sa|ses|le|la|les|ce|cette|un|une|l’autre|deux)\\s+)?(?:(?:petit|bon|bonne|mauvais|deuxième|autre|autres|dernier|grand|beau|belle|propre|meilleur)\\s+)*\\b${PC}(?:\\s+(blancs?|noirs?|blanche|noire))?(?:\\s+(?:avancé|des cases \\w+))?(?:\\s+${CS}|\\s+en\\s+${CS}|\\s+([a-h])(?![\\p{L}\\d’'-]))?`, 'giu'), k;
    while ((k = r.exec(phrase))) { const p = TYPE[k[2].toLowerCase()]; if (!p) continue; E.push({ i: k.index, j: r.lastIndex, p, k: camp(k[1] || '') || camp(k[3] || ''), q: k[4] ? sqOf(k[4]) : -1, vers: k[5] ? sqOf(k[5]) : -1, col: k[6] ? 'abcdefgh'.indexOf(k[6].toLowerCase()) : -1, ce: /^(ce|cette)$/i.test(k[1] || ''), un: /^une?$/i.test(k[1] || '') }); }
    r = new RegExp(`\\b${CS}\\b`, 'g'); while ((k = r.exec(phrase))) if (!E.some(e => k.index >= e.i && k.index < e.j)) E.push({ i: k.index, j: r.lastIndex, p: 0, q: sqOf(k[1]), en: /\ben\s$/.test(phrase.slice(0, k.index)), hors: /\b(avant|avec|sans|derrière|après|si)\s(?:de\s\S+\s|ton\s|son\s)?$/i.test(phrase.slice(0, k.index)) }); E.sort((a, b) => a.i - b.i);
    const VB = []; for (const [v, re] of VERBES) { re.lastIndex = 0; while ((k = re.exec(phrase))) if (!VB.some(x => k.index >= x.i && k.index < x.j)) VB.push({ v, i: k.index, j: re.lastIndex, mot: k[0], neg: /\b(ne|n’|n')\s*(?:(?:le|la|les|l’)\s*)?$/.test(phrase.slice(0, k.index)) }); } VB.sort((a, b) => a.i - b.i);
    const verbe = i => { let x = null; for (const y of VB) if (y.i < i) x = y; if (x && x.v !== 'non') { const n = VB.filter(y => y.v === 'non' && y.i < x.i).pop(); if (n && !/[.;:]|, (?:il|elle|et)\b|\b(?:et|donc|car|mais|puis)\b/.test(phrase.slice(n.j, i))) x = n; } return x; };
    const suivante = e => { const n = E[E.indexOf(e) + 1]; return n && !n.p && n.en && n.i - e.j < 26 && !/[.;:]/.test(phrase.slice(e.j, n.i)) ? n.q : -1; }; // « ton fou ira en h7 »
    /* 2. où est chaque pièce nommée ? */
    for (const e of E) { if (!e.p) continue;
      if (e.q >= 0) { e.s = sur(e.p, e.q); if (e.s < 0 && z >= 0 && Math.abs(g0.b[e.q]) === e.p && from(m) === e.q) e.s = z; if (e.s < 0) e.absent = 1; }
      else if (e.vers >= 0) { e.s = sur(e.p, e.vers); if (e.s < 0) { e.s = chercher(e.p, e.k || (e.p === 1 ? 0 : base(e.i)), e.vers); if (e.s < 0 && !e.k) e.s = chercher(e.p, -base(e.i), e.vers); e.part = e.s >= 0; } }
      else if (e.col >= 0) { const L = cases(g, x => Math.abs(g.b[x]) === e.p && (x & 7) === e.col && g.b[x] * (e.k || base(e.i)) > 0); e.s = L.length ? L[0] : -1; }
      else if (e.p === 6) { const R = [chercher(6, 1), chercher(6, -1)]; e.s = e.k ? R[e.k > 0 ? 0 : 1] : g.check() ? R[g.t > 0 ? 0 : 1] : R.find(q => E.some(x => x !== e && x.q >= 0 && x.q !== q && Math.abs((x.q & 7) - (q & 7)) < 2 && Math.abs((x.q >> 4) - (q >> 4)) < 2)) ?? (e.i > 5 && z >= 0 && (voit(g, z, R[s > 0 ? 1 : 0]) || /sacrifi|attaqu|menac|derrière lui|\bmat\b/i.test(phrase)) ? R[s > 0 ? 1 : 0] : R[base(e.i) > 0 ? 0 : 1]); }
      else { const w = suivante(e), v = verbe(e.i), L = cases(g, x => Math.abs(g.b[x]) === e.p && x !== z && (!e.k || g.b[x] * e.k > 0)); e.s = -1; if (!e.ce && w >= 0) { e.s = chercher(e.p, e.k || (e.un ? -1 : 1) * base(e.i), w); if (e.s < 0 && !e.k) e.s = chercher(e.p, (e.un ? 1 : -1) * base(e.i), w); } if (e.s < 0 && e.ce && z >= 0 && Math.abs(g.b[z]) === e.p) e.s = z; if (e.s < 0 && v && v.v === 'att' && z >= 0) e.s = L.find(x => g.b[x] * s < 0 && voit(g, z, x) === 1) ?? -1; if (e.s < 0 && !e.ce && v && v.v === 'ouvre' && m && !/^(enferm|bouch|ferm)/.test(v.mot)) e.s = L.find(x => g.b[x] * s > 0 && neuf(x).length) ?? -1; if (e.s < 0 && !e.ce) e.s = chercher(e.p, e.k); } }
    /* 3. ce que la phrase en dit */
    let sujet = z; const debut = E[0] && E[0].p && E[0].i < 4 && E[0].q < 0 ? E[0] : null; if (debut && debut.s === z) sujet = z;
    for (let i = 0; i < E.length; i++) { const e = E[i], v = verbe(e.i), av = E[i - 1], avant = E.slice(0, i).reverse().find(x => x.p && x.s >= 0 && (!v || x.j <= v.i)), act = v && avant && !avant.ce && !/^(ouvre|clou)$/.test(v.v) && phrase.slice(avant.j, v.i).length < 34 && !/^\s*(?:,\s*)?(?:et|ou|puis|mais|donc)\b|\b(?:il|elle)\s/.test(phrase.slice(avant.j, v.i)) ? avant.s : sujet;
      if (e.p) {
        if (e.s < 0 || e.vu) continue; { const pr = /,\s+que\s+$/.test(phrase.slice(0, e.i)) && /^\s+attaqu/.test(phrase.slice(e.j)) ? E.slice(0, i).reverse().find(x => x.p && x.s >= 0 && x.s !== e.s) : null; if (pr) { rond(pr.s); rond(e.s); if (voit(g, e.s, pr.s)) fl(e.s, pr.s); continue; } } // « ton pion d5, que son pion c4 attaque » : la flèche part de l'attaquant
        if (e.part) { rond(e.s); if (v && v.v === 'non') interdit(e.vers); else fl(e.s, e.vers, 1); e.but = but = e.vers; dern = e.s; continue; }
        if (e.s === z) continue; const nue = e.q < 0 && e.vers < 0 && e.col < 0;
        if (v && v.v === 'clou' && z >= 0) { let der = -1; for (const l of lignes(g, z)) { const n = l.indexOf(e.s); if (n < 0) continue; for (const x of l.slice(n + 1)) if (g.b[x]) { der = x; break; } } if (e.p === 6 || e.p === 5 && O.size) continue; rond(e.s); if (der >= 0) fl(z, der); else if (voit(g, z, e.s)) fl(z, e.s); continue; }
        if (v && v.v === 'ouvre') { rond(e.s); if (/^(enferm|bouch|ferm)/.test(v.mot) || !m) continue; const best = neuf(e.s); if (best.length) fl(e.s, best[Math.min(best.length, 4) - 1], 1); continue; }
        if (nue && e.p !== 6 && !/^(att|def)$/.test((v || {}).v || '')) { if (e.k && e.p > 1) rond(e.s); continue; }
        if (!m && v && /^(att|def|clou)$/.test(v.v) && but >= 0 && dern >= 0 && e.q >= 0 && /\b(?:il|elle)\s[^,:;]*$/i.test(phrase.slice(0, e.i))) { const h = { b: { ...g.b, [but]: g.b[dern], [dern]: 0 } }; rond(e.s); if (voit(h, but, e.s)) fl2(F, but, e.s, qui(dern)); continue; }
        const subi = v && /^(att|def)$/.test(v.v) && (/^ée?s?\s+(?:\S+\s+)?par\s/.test(phrase.slice(v.j)) || /ue?s?$/.test(v.mot) && /^\s+(?:\S+\s+)?par\s/.test(phrase.slice(v.j))) ? act >= 0 ? act : z : -1; // « attaqué par sa dame » : la flèche part de sa dame
        if (subi >= 0 && subi !== e.s) { rond(e.s); rond(subi); if (voit(g, e.s, subi)) fl(e.s, subi); continue; }
        rond(e.s); if (v && !v.neg && /^(att|def|prend)$/.test(v.v) && act >= 0 && act !== e.s && voit(g, act, e.s)) { if (v.v !== 'prend') fl(act, e.s); }
      } else {
        const q = e.q, pion = k2 => cases(g, x => Math.abs(g.b[x]) === 1 && (x & 7) === (q & 7) && g.b[x] * k2 > 0 && aller(g, x, q))[0];
        if (z === q || e.hors && (m || !/avec\s$/i.test(phrase.slice(0, e.i)))) continue;
        if (!m) { // un plan : on trace même si la route n'est pas encore libre
          const pr = E.slice(0, i).reverse().find(x => x.p && x.s >= 0), mt = phrase.slice(0, e.i), pi = /\b(?:le|la) (?:sien|tien)(?:ne)? en\s$/.test(mt) && pr ? chercher(pr.p, base(e.i), q) : pr && /^\s*(?:[\wéèà]+\s){0,2}(?:en|par)\s$/.test(phrase.slice(pr.j, e.i)) ? pr.s : v && v.mot.toLowerCase() === 'voyage' && pr ? pr.s : -1;
          const suit = but >= 0 && av && av.but === but && /^\s*(?:,|puis|et|,\s*puis|,\s*et)\s*(?:en\s)?$/.test(phrase.slice(av.j, e.i)); if (av && av.but === but && but >= 0 && /^\s*,?\s*ou\s(?:en\s)?$/.test(phrase.slice(av.j, e.i))) { e.but = but; continue; }
          const autre = suit && dern >= 0 && Math.abs(g.b[dern]) === 1 && (but & 7) !== (q & 7); // « a6, puis b5 » : deux pions différents
          if (suit && !autre) { if (!/tours en/.test(phrase)) fl2(F, but, q, qui(av.s)); e.but = but = q; e.s = av.s; continue; }
          if (pi >= 0) { rond(pi); fl(pi, q, 1); e.but = but = q; e.s = pi; dern = pi; continue; }
          if (v && /^(att|def|clou)$/.test(v.v) && but >= 0 && dern >= 0 && /\b(?:il|elle)\s[^,:;]*$/i.test(phrase.slice(0, e.i))) { const h = { b: { ...g.b, [but]: g.b[dern], [dern]: 0 } }; if (voit(h, but, q)) fl2(F, but, q, qui(dern)); if (g.b[q]) rond(q); continue; }
          if (autre || v && (v.v === 'va' || e.en) && v.v !== 'non' || e.hors) { const k2 = base(e.i), w = cases(g, x => Math.abs(g.b[x]) === 1 && (x & 7) === (q & 7) && g.b[x] * k2 > 0 && (q - x) * k2 > 0).sort((a, b) => Math.abs(a - q) - Math.abs(b - q))[0]; if (w >= 0) { rond(w); fl(w, q, 1); e.but = but = q; e.s = w; dern = w; } else if (g.b[q]) rond(q); continue; }
        } const L = av && av.but >= 0 && /^\s*(?:,|puis|et|ou|,\s*puis|,\s*et)\s*(?:en\s)?$/.test(phrase.slice(av.j, e.i)) ? av : null; if (L && L.s >= 0) { if (!/\bou\b/.test(phrase.slice(av.j, e.i))) fl2(F, L.but, q, qui(L.s)); e.but = q; e.s = L.s; continue; }
        if (v && v.neg && /^(att|def)$/.test(v.v)) { if (g.b[q]) rond(q); continue; }
        if (v && v.v === 'non') { interdit(q); if (avant && avant.s !== z && aller(g, avant.s, q)) { rond(avant.s); fl(avant.s, q, 1); } else if (!e.en) { const w = pion(-(s || c)); if (w >= 0) rond(w); } continue; }
        const ap = E[i + 1]; if (ap && ap.p && ap.p < 6 && /^\s*(?:pour|à|au|aux)\s/.test(phrase.slice(e.j, ap.i) + ' ') && /\bcase\s$|\ben\s$/.test(phrase.slice(0, e.i))) { const a = chercher(ap.p, ap.k || (s || c), q) >= 0 ? chercher(ap.p, ap.k || (s || c), q) : ap.k ? -1 : chercher(ap.p, -(s || c), q); if (a >= 0) { rond(a); if (v && /^(prend|non)$/.test(v.v)) interdit(q); else fl(a, q, 1); ap.vu = 1; } continue; } // « la case c3 pour ton cavalier »
        if (e.en && avant && g.b[q] && Math.abs(g.b[q]) === avant.p) { rond(q); continue; }
        if (e.en && avant && avant.s >= 0 && avant.s !== z && e.i - avant.j < 14 && aller(g, avant.s, q) === 1 && !(v && v.v === 'non')) { rond(avant.s); fl(avant.s, q, 1); e.but = q; e.s = avant.s; continue; }
        if (e.en && !v) continue; if (e.en && /^(prend|autre|def)$/.test(v.v)) continue;
        if (e.en) { const a1 = avant ? aller(g, avant.s, q) : 0, a2 = z >= 0 ? aller(g, z, q) : 0, a = a1 && (!a2 || a1 <= a2) ? avant.s : a2 ? z : -1; if (a >= 0) { if (a !== z) rond(a); fl(a, q, 1); e.but = q; e.s = a; } else { const w = pion(s || c) ?? pion(-(s || c)); if (w >= 0) { if (w !== z) rond(w); fl(w, q, 1); e.but = q; e.s = w; } } continue; }
        if (v && v.v === 'va') { const lui = /laiss\w* arriver\s$|avant (?:que|qu’il)/.test(phrase.slice(0, e.i)) ? -1 : 1; let w = pion(lui * (s || c)); if (!(w >= 0)) w = pion(-lui * (s || c)); if (w >= 0) { if (w !== z) rond(w); fl(w, q, 1); e.but = q; e.s = w; } else if (z >= 0 && voit(g, z, q)) fl(z, q); continue; }
        if (v && /^(att|def)$/.test(v.v)) { if (act >= 0 && voit(g, act, q)) fl(act, q); else if (z >= 0 && voit(g, z, q)) fl(z, q); else if (g.b[q]) rond(q); continue; }
        if (z >= 0 && voit(g, z, q) && (!v || v.v !== 'prend')) { fl(z, q); continue; } if (g.b[q]) rond(q);
      }
    }
    /* 4. une colonne pour la tour, la grande diagonale, le roque */
    if (/\brelie (?:tes|ses) deux tours/.test(phrase)) { const T = cases(g, x => Math.abs(g.b[x]) === 4 && g.b[x] * (s || c) > 0 && x >> 4 === ((s || c) > 0 ? 0 : 7)); if (T.length === 2) { rond(T[0]); rond(T[1]); fl(T[0], T[1]); } }
    if ((k = phrase.match(/colonne ([a-h])\b/)) && /\btour/.test(phrase)) { const f = 'abcdefgh'.indexOf(k[1]), T = E.find(e => e.p === 4 && e.s >= 0 && (e.s & 7) === f), a = T ? T.s : cases(g, x => Math.abs(g.b[x]) === 4 && (x & 7) === f && g.b[x] * (s || c) > 0)[0]; if (a >= 0) { const l = (lignes(g, a).find(l => l[0] - a === (g.b[a] > 0 ? 16 : -16)) || []), n = l.findIndex(x => g.b[x]), b = n < 0 ? l[l.length - 1] : l[n]; if (b >= 0) { rond(a); fl(a, b, 1); } } }
    if (/grande diagonale|belle diagonale/.test(phrase) && z >= 0 && Math.abs(g.b[z]) === 3 && ![...F.values()].some(x => x[0] === z)) { let b = []; const lg = /grande/.test(phrase), sur8 = x => (x & 7) === x >> 4 || (x & 7) + (x >> 4) === 7; for (const l of lignes(g, z)) { const n = l.findIndex(x => g.b[x]), v = lg ? l : l.slice(0, n < 0 ? l.length : n + 1); if ((v[0] - z) * s > 0 && (!lg || sur8(v[0])) && v.length > b.length) b = v; } if (b.length) fl(z, b[b.length - 1], 1); }
    if (/\b(prépar\w*|permet\w*|laisse la place|libèr\w*|prêt|peut|peux|pourra|pourras)\b[^.]*\broqu/i.test(phrase) || /^roque\b/i.test(phrase.trim())) { const k3 = s || c, r0 = k3 > 0 ? 4 : 116, gd = /grand roque/i.test(phrase); if (Math.abs(g.b[r0]) === 6) { rond(r0); fl(r0, r0 + (gd ? -2 : 2), 1); } }
  }
  const Q = new Map(), D = [...F.values()].filter(a => a[3]); if (D.length < 4) for (const [a, b, w] of D) { if (g.b[a]) Q.set(a, w); Q.set(b, w); } // les déplacements à venir : case de départ, case d'arrivée
  return { o: [...O], f: [...F.values()], x: [...X], q: [...Q] };
}
const fl2 = (F, a, b, w) => { const k = name(a) + name(b); if (a !== b && !F.has(k)) F.set(k, [a, b, w, 1]); }; // la suite d'un voyage : d2, f1, puis g3
W.SIGNES = { lire, voit, aller };
if (typeof module !== 'undefined') module.exports = W.SIGNES;
})(typeof window !== 'undefined' && window.Chess ? window : { Chess: require('./engine.js') });
