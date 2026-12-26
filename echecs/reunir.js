/* Réunir la progression de deux appareils sans rien perdre.
   base : dernier état commun aux deux (null la première fois), moi : cet appareil, lui : l'espace en ligne.
   Chaque information a sa règle : on additionne les parties jouées de chaque côté, on garde le meilleur record, etc. */
const REUNIR = (() => {
  const canon = x => x === undefined ? 'null' : x === null || typeof x !== 'object' ? JSON.stringify(x) : Array.isArray(x) ? '[' + x.map(canon).join() + ']' : '{' + Object.keys(x).filter(k => x[k] !== undefined).sort().map(k => JSON.stringify(k) + ':' + canon(x[k])).join() + '}';
  const pareil = (a, b) => a === b || canon(a) === canon(b), nb = x => +x || 0;
  /* un seul des deux a changé : on prend le changement ; sinon, à la règle f de trancher */
  const seul = f => (b, m, l) => pareil(m, l) ? l : b !== null && pareil(b, l) ? m : b !== null && pareil(b, m) ? l : f(b, m, l);
  const tout = (b, m, l) => { const o = { ...(l || {}) }; for (const k in m || {}) o[k] = m[k] && typeof m[k] === 'object' ? tout(0, m[k], o[k]) : o[k] || m[k]; return o; }; // leçons vues, problèmes résolus… : jamais retirés
  const plusGrand = (b, m, l) => Math.max(nb(m), nb(l)), records = (b, m, l) => { const o = { ...(l || {}) }; for (const k in m || {}) o[k] = Math.max(nb(o[k]), nb(m[k])); return o; };
  const somme = (b, m, l) => b === null ? plusGrand(b, m, l) : Math.max(nb(m), nb(l), nb(m) + nb(l) - nb(b)); // ce qui s'est ajouté de chaque côté depuis la dernière fois
  const liste = (b, m, l) => { m = m || []; l = l || []; const T = [...new Set([...l, ...m])]; if (b === null) return T; const B = new Set(b || []), M = new Set(m), L = new Set(l); return T.filter(x => (M.has(x) && L.has(x)) || !B.has(x)); }; // retiré d'un côté = retiré
  const journal = max => (b, m, l) => { // on garde tout ce qui a été noté de chaque côté, dans l'ordre des dates
    m = m || []; l = l || []; const N = new Map(); for (const x of b === null ? l : b || []) { const k = canon(x); N.set(k, (N.get(k) || 0) + 1); } const o = l.slice(); for (const x of m) { const k = canon(x), n = N.get(k) || 0; if (n) N.set(k, n - 1); else o.push(x); }
    return o.map((x, i) => [x, i]).sort((x, y) => nb(x[0].d) - nb(y[0].d) || x[1] - y[1]).map(x => x[0]).slice(-max);
  };
  const revisions = (b, m, l) => { // une erreur corrigée d'un côté l'est partout, sauf si on vient de la refaire
    m = m || {}; l = l || {}; const o = {}, B = b || {}; for (const k of new Set([...Object.keys(l), ...Object.keys(m)])) { const x = m[k], y = l[k], z = b === null ? undefined : B[k];
      if (x && y) o[k] = pareil(x, y) ? y : z && pareil(z, y) ? x : z && pareil(z, x) ? y : nb(x.s) < nb(y.s) || (nb(x.s) === nb(y.s) && nb(x.d) <= nb(y.d)) ? x : y; else { const w = x || y; if (!z || (!pareil(w, z) && !nb(w.s))) o[k] = w; } } return o;
  };
  const themes = (b, m, l) => { const o = { ...(l || {}) }; for (const k in m || {}) { const x = m[k], y = o[k], z = b ? b[k] : undefined; o[k] = !y || (z && pareil(z, y)) ? x : z && pareil(z, x) ? y : nb(x[1]) > nb(y[1]) ? x : y; } return o; };
  const suivi = (b, m, l) => { const o = { ...(l || {}) }; for (const k in m || {}) { const x = m[k] || {}, y = o[k]; if (!y) { o[k] = x; continue; } const z = nb(x.j) > nb(y.j) || (nb(x.j) === nb(y.j) && nb(x.q) >= nb(y.q)) ? x : y; o[k] = { l: x.l || y.l ? 1 : 0, d: x.d || y.d ? 1 : 0, r: Math.max(nb(x.r), nb(y.r)), j: nb(z.j), q: nb(z.q) }; } return o; }; // une ouverture : ce qui est su d'un côté l'est partout, la dernière révision décide de la suivante
  const journaux = (b, m, l) => { const o = {}; m = m || {}; l = l || {}; for (const d of new Set([...Object.keys(l), ...Object.keys(m)])) { const x = m[d] || {}, y = l[d] || {}, z = b === null ? null : (b || {})[d] || {}, q = {}; for (const k of new Set([...Object.keys(y), ...Object.keys(x)])) q[k] = k === 'l' || k === 'g' || k === 'cf' ? Math.max(nb(x[k]), nb(y[k])) : somme(z === null ? null : nb(z[k]), x[k], y[k]); o[d] = q; } const K = Object.keys(o).sort((p, q) => p - q); for (const d of K.slice(0, Math.max(0, K.length - 75))) delete o[d]; return o; }; // le carnet de chaque jour : on additionne ce qui s'est fait de chaque côté
  const serie = seul((b, m, l) => { if (!m || !l) return b === null ? m || l : !m && !l ? null : pareil(b, m) ? l : m; const v = x => nb(x.n) * 1e6 + nb(x.t) * 1e3 + nb(x.i); return v(m) >= v(l) ? m : l; }); // la série la plus avancée
  const borne = (x, a, z) => Math.max(a, Math.min(z, x));
  const niveau = seul((b, m, l) => !m ? l : !l ? m : b ? { r: Math.round(borne(nb(m.r) + nb(l.r) - nb(b.r), 300, 3000)), n: Math.max(m.n, l.n, nb(m.n) + nb(l.n) - nb(b.n)) } : nb(m.n) > nb(l.n) ? m : l);
  const elo = seul((b, m, l) => m == null ? l : l == null ? m : b ? borne(m + l - b, 100, 3200) : null); // null : tranché plus bas par le nombre de parties
  const tete = seul((b, m, l) => { m = m || {}; l = l || {}; const o = { ...l, ...m }, B = b || {}; for (const k of ['niv', 'serie', 'cases', 'ph', 'bo', 'phr', 'rm']) if (m[k] || l[k]) o[k] = Math.max(nb(m[k]), nb(l[k])); if (m.on || l.on) o.on = Math.max(nb(m.on), nb(l.on)); if (m.fn || l.fn) o.fn = Math.max(nb(m.fn), nb(l.fn)); if (m.fr && l.fr) o.fr = records(b, m.fr, l.fr); if (m.ow && l.ow) { o.ow = { ...l.ow }; for (const k in m.ow) o.ow[k] = Math.max(nb(o.ow[k]), nb(m.ow[k])); } if (m.or && l.or) { o.or = { ...l.or }; for (const k in m.or) { const x = m.or[k] || [0, 0], y = o.or[k]; if (!y || nb(x[0]) > nb(y[0]) || nb(x[0]) === nb(y[0]) && nb(x[1]) && nb(x[1]) < nb(y[1])) o.or[k] = x; } } if (m.cav || l.cav) o.cav = somme(b === null ? null : nb(B.cav), m.cav, l.cav); return o; });
  const controles = seul((b, m, l) => { if (!m || !l) return m || l || null; const [x, y] = nb(m.t) > nb(l.t) || nb(m.t) === nb(l.t) && canon(m) > canon(l) ? [m, l] : [l, m], P = {}; for (const z of [...(y.h || []), ...(x.h || [])]) P[z.j + '|' + ((z.l || [])[0] || [''])[0]] = z; const o = { ...x, h: Object.values(P).sort((p, q) => nb(p.j) - nb(q.j) || (canon(p) < canon(q) ? -1 : 1)).slice(-30), q: Math.max(nb(x.q), nb(y.q)) }; if (!o.h.length) delete o.h; return o; }); // les contrôles faits de chaque côté sont tous gardés ; celui qui est commencé : le plus récent
  const quand = d => String(d || '').split('-').reduce((t, x) => t * 100 + nb(x), 0);
  const journee = seul((b, m, l) => { m = m || {}; l = l || {}; const a = quand(m.d), z = quand(l.d); if (a !== z) return a > z ? m : l; const o = { ...l, ...m }, B = b && b.d === m.d ? b : b === null ? null : {}; for (const k of ['l', 'g', 'cf', 'er']) if (m[k] || l[k]) o[k] = Math.max(nb(m[k]), nb(l[k])); for (const k of ['p', 'r', 'c', 's', 'k', 'o', 'f', 'L', 'e', 'v', 'cr']) if (m[k] !== undefined || l[k] !== undefined) o[k] = somme(B === null ? null : nb(B[k]), m[k], l[k]); return o; });
  const bits = (b, m, l) => { const o = { ...(l || {}) }; for (const k in m || {}) o[k] = nb(o[k]) | nb(m[k]); return o; }; // chapitres lus d'une ouverture : un bit par chapitre
  const branches = (b, m, l) => { const o = {}; m = m || {}; l = l || {}; const v = x => nb(x[0]) * 1e8 + nb(x[2]) * 1e4 + nb(x[1]); for (const n of new Set([...Object.keys(l), ...Object.keys(m)])) { const x = m[n] || {}, y = l[n] || {}, q = o[n] = {}; for (const k of new Set([...Object.keys(y), ...Object.keys(x)])) q[k] = !y[k] || x[k] && v(x[k]) > v(y[k]) ? x[k] : y[k]; } return o; }; // une branche d'ouverture : [ dernier jour, réussies d'affilée, fois jouée ]
  const flair = (b, m, l) => { m = m || {}; l = l || {}; if (b === null) return nb(m.n) > nb(l.n) || nb(m.n) === nb(l.n) && nb(m.ok) >= nb(l.ok) ? m : l; b = b || {}; const n = somme(nb(b.n), m.n, l.n); return { n, ok: Math.min(n, somme(nb(b.ok), m.ok, l.ok)) }; }; // devinés, et justes
  const course = (b, m, l) => { if (!m || !l) return m || l || null; const H = new Map(); for (const x of [...(l.h || []), ...(m.h || [])]) H.set(canon(x), x); return { b: Math.max(nb(m.b), nb(l.b)), n: somme(b === null ? null : nb((b || {}).n), m.n, l.n), h: [...H.values()].sort((x, y) => nb(x[0]) - nb(y[0]) || (canon(x) < canon(y) ? -1 : 1)).slice(-30), v: [...new Set([...(l.v || []), ...(m.v || [])])].sort().slice(-100) }; }; // la course : le meilleur record, et toutes les courses
  const roublard = (b, m, l) => { m = m && typeof m === 'object' ? m : {}; l = l && typeof l === 'object' ? l : {}; const P = {}, A = m.p || {}, Z = l.p || {}, V = x => Array.isArray(x) ? [0, 1, 2, 3, 4].map(k => Math.max(0, Math.round(nb(x[k])))) : null; for (const k of new Set([...Object.keys(Z), ...Object.keys(A)])) { if (!/^\d+$/.test(k) || +k > 13) continue; const x = V(A[k]), y = V(Z[k]); if (!x || !y) { if (x || y) P[k] = x || y; continue; } const w = x[0] > y[0] || x[0] === y[0] && x[3] >= y[3] ? x : y; P[k] = [Math.max(x[0], y[0]), Math.min(3, w[1]), Math.max(x[2], y[2]), Math.max(x[3], y[3]), (x[4] | y[4]) & 3]; } const o = { p: P, n: Math.max(nb(m.n), nb(l.n)), q: Math.max(nb(m.q), nb(l.q)) }, d = nb(m.n) >= nb(l.n) ? m : l; if (d.c) o.c = d.c < 0 ? -1 : 1; if (Array.isArray(d.v)) o.v = d.v.slice(0, 3); { const x = Array.isArray(m.a) ? m.a : [], y = Array.isArray(l.a) ? l.a : []; if (nb(x[0]) || nb(y[0])) o.a = (nb(x[0]) >= nb(y[0]) ? x : y).slice(0, 3).map(nb); } return o; }; // les coups de roublard : pour chacun, l'appareil qui l'a rencontré le plus souvent dit où j'en suis
  const REGLES = { les: tout, exam: tout, pz: tout, ouv: tout, ouv2: tout, fin: tout, imp: tout, best: plusGrand, oeil: plusGrand, ch: records, w: somme, n: somme, p: somme, acquis: somme, miss: liste, fautes: journal(120), hist: journal(200), rev: revisions, ovc: liste, ovs: suivi, pt: themes, cp: themes, pe: niveau, nivE: elo, tete, ct: controles, jour: journee, mt: records, ser: serie, serf: plusGrand, serq: plusGrand, jl: journaux, hb: tout, hbv: plusGrand, pal: plusGrand, joy: tout, joyv: plusGrand, joyz: plusGrand, parz: plusGrand, ovl: bits, raz: records, ndp: themes, brn: branches, flr: flair, rgo: records, rou: seul(roublard), crs: seul(course), tro: journal(60) };
  const DERNIER = ['partie', 'che', 'serie', 'elo', 'look', 'noms', 'cam', 'cad', 'guide', 'mots', 'pseu', 'cpc', 'tps', 'sc', 'jt', 'gu', 'exq', 'qst', 'caf', 'nom', 'unf', 'fdc', 'npc', 'npq', 'nqv', 'npe', 'bcl', 'ptq', 'mys', 'trn', 'trc', 'qj']; // le changement le plus récent l'emporte, à l'heure notée dans tk
  const CLES = [...Object.keys(REGLES), ...DERNIER];
  /* ---------- Réinitialiser ---------- */
  /* Les parts de la progression, et ce que vaut chacune quand on repart de zéro. S.raz note l'heure de la dernière remise à zéro de chaque part :
     la plus récente l'emporte, et ce que l'autre appareil savait d'avant est oublié. « o:Nom » : une seule ouverture. « sem » : les photos de chaque semaine, à chaque fois. */
  const PARTS = {
    cou: { joy: {}, joyz: 0 }, ouv: { ouv: {}, ouv2: {}, ovs: {}, ovc: [], ovl: {}, brn: {} }, les: { les: {}, exam: {}, rgo: {}, rou: {} },
    pb: { pz: {}, miss: [], serie: 0, best: 0, pe: null, pt: {}, ser: null, serf: 0, serq: 0, oeil: 0, tete: {}, jt: null, ct: null, crs: null },
    fin: { fin: {} }, meu: { mt: { d: 0 } }, cha: { ch: {}, che: null },
    par: { w: 0, n: 0, p: 0, hist: [], nivE: null, elo: 800, fautes: [], acquis: 0, partie: null, cp: {}, parz: 0, gu: null, flr: { n: 0, ok: 0 }, trn: null, tro: [] },
    car: { jl: {}, jour: {} }, sem: { hb: {}, pal: 0 }
  };
  const OUVS = ['ouv', 'ouv2', 'ovs', 'ovl', 'brn'], REV = { pb: r => !!(r && r.p), par: r => !(r && r.p) }; // les révisions : celles des problèmes, et celles de tes parties
  const cles = d => d.startsWith('o:') ? OUVS : [...Object.keys(PARTS[d] || {}), ...(REV[d] ? ['rev'] : [])];
  function oter(x, d) { // la même chose sans cette part
    const y = { ...x }; if (d.startsWith('o:')) { const n = d.slice(2); for (const k of OUVS) if (y[k]) { y[k] = { ...y[k] }; delete y[k][n]; } return y; }
    for (const k in PARTS[d] || {}) delete y[k]; if (REV[d] && y.rev) y.rev = Object.fromEntries(Object.entries(y.rev).filter(([, r]) => !REV[d](r))); return y;
  }
  function vider(S, d) { // repartir de zéro ici : les autres appareils verront des valeurs vides, pas des trous
    if (d.startsWith('o:')) { const n = d.slice(2); for (const k of OUVS) if (S[k]) delete S[k][n]; return; }
    const N = JSON.parse(JSON.stringify(PARTS[d] || {})); for (const k in N) S[k] = N[k]; if (REV[d]) for (const k in S.rev || {}) if (REV[d](S.rev[k])) delete S.rev[k];
  }
  function garde(S, d) { // une copie de cette part, pour pouvoir revenir en arrière
    const o = {}; if (d.startsWith('o:')) { const n = d.slice(2); for (const k of OUVS) if (S[k] && S[k][n] !== undefined) o[k] = { [n]: S[k][n] }; } else { for (const k in PARTS[d] || {}) if (S[k] !== undefined) o[k] = S[k]; if (REV[d]) o.rev = Object.fromEntries(Object.entries(S.rev || {}).filter(([, r]) => REV[d](r))); }
    return JSON.parse(JSON.stringify(o));
  }
  const extrait = S => { const o = {}; for (const k of CLES) if (S[k] !== undefined) o[k] = S[k]; o.tk = { ...(S.tk || {}) }; return JSON.parse(JSON.stringify(o)); };
  function reunir(base, moi, lui) {
    const flou = new Set(); // parts remises à zéro des deux côtés depuis le dernier état commun : on ne peut plus compter à partir de lui
    if (base) for (const d of new Set([...Object.keys(moi.raz || {}), ...Object.keys(lui.raz || {})])) { const a = nb((moi.raz || {})[d]), z = nb((lui.raz || {})[d]); if (a === z) { if (nb((base.raz || {})[d]) !== a) { base = oter(base, d); if (d[1] !== ':') cles(d).forEach(k => { if (k !== 'rev') flou.add(k); }); } } else { base = oter(base, d); if (a > z) lui = oter(lui, d); else moi = oter(moi, d); } }
    const o = {}, v = (x, k) => base === null || flou.has(k) ? null : base[k] === undefined ? undefined : base[k]; for (const k in REGLES) if (moi[k] !== undefined || lui[k] !== undefined) o[k] = moi[k] === undefined ? lui[k] : lui[k] === undefined ? moi[k] : REGLES[k](v(base, k), moi[k], lui[k]);
    if (o.nivE === null && moi.nivE != null && lui.nivE != null) o.nivE = (moi.hist || []).length > (lui.hist || []).length ? moi.nivE : lui.nivE;
    const tm = moi.tk || {}, tl = lui.tk || {}; o.tk = {}; for (const k of DERNIER) { const m = moi[k], l = lui[k], b = v(base, k), ici = m !== undefined && (l === undefined || (!pareil(m, l) && (b !== null && pareil(b, l) ? true : b !== null && pareil(b, m) ? false : nb(tm[k]) > nb(tl[k])))); const x = ici ? m : l; if (x !== undefined) o[k] = x; const t = ici ? nb(tm[k]) : Math.max(nb(tl[k]), pareil(m, l) ? nb(tm[k]) : 0); if (t) o.tk[k] = t; }
    return o;
  }
  const sansHeure = x => { const { tk, env, ...y } = x || {}; return y; };
  return { reunir, extrait, pareil, canon, CLES, DERNIER, PARTS, cles, vider, garde, suivi, branches, course, roublard, memes: (a, b) => pareil(sansHeure(a), sansHeure(b)) };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = REUNIR;
