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
  const journaux = (b, m, l) => { const o = {}; m = m || {}; l = l || {}; for (const d of new Set([...Object.keys(l), ...Object.keys(m)])) { const x = m[d] || {}, y = l[d] || {}, z = b === null ? null : (b || {})[d] || {}, q = {}; for (const k of new Set([...Object.keys(y), ...Object.keys(x)])) q[k] = k === 'l' || k === 'g' ? Math.max(nb(x[k]), nb(y[k])) : somme(z === null ? null : nb(z[k]), x[k], y[k]); o[d] = q; } const K = Object.keys(o).sort((p, q) => p - q); for (const d of K.slice(0, Math.max(0, K.length - 75))) delete o[d]; return o; }; // le carnet de chaque jour : on additionne ce qui s'est fait de chaque côté
  const serie = seul((b, m, l) => { if (!m || !l) return b === null ? m || l : !m && !l ? null : pareil(b, m) ? l : m; const v = x => nb(x.n) * 1e6 + nb(x.t) * 1e3 + nb(x.i); return v(m) >= v(l) ? m : l; }); // la série la plus avancée
  const borne = (x, a, z) => Math.max(a, Math.min(z, x));
  const niveau = seul((b, m, l) => !m ? l : !l ? m : b ? { r: Math.round(borne(nb(m.r) + nb(l.r) - nb(b.r), 300, 3000)), n: Math.max(m.n, l.n, nb(m.n) + nb(l.n) - nb(b.n)) } : nb(m.n) > nb(l.n) ? m : l);
  const elo = seul((b, m, l) => m == null ? l : l == null ? m : b ? borne(m + l - b, 100, 3200) : null); // null : tranché plus bas par le nombre de parties
  const tete = seul((b, m, l) => { m = m || {}; l = l || {}; const o = { ...l, ...m }, B = b || {}; for (const k of ['niv', 'serie', 'cases']) if (m[k] || l[k]) o[k] = Math.max(nb(m[k]), nb(l[k])); if (m.cav || l.cav) o.cav = somme(b === null ? null : nb(B.cav), m.cav, l.cav); return o; });
  const quand = d => String(d || '').split('-').reduce((t, x) => t * 100 + nb(x), 0);
  const journee = seul((b, m, l) => { m = m || {}; l = l || {}; const a = quand(m.d), z = quand(l.d); if (a !== z) return a > z ? m : l; const o = { ...l, ...m }, B = b && b.d === m.d ? b : b === null ? null : {}; for (const k of ['l', 'g']) if (m[k] || l[k]) o[k] = Math.max(nb(m[k]), nb(l[k])); for (const k of ['p', 'r', 'c', 's', 'k', 'o', 'f', 'L']) if (m[k] !== undefined || l[k] !== undefined) o[k] = somme(B === null ? null : nb(B[k]), m[k], l[k]); return o; });
  const REGLES = { les: tout, exam: tout, pz: tout, ouv: tout, ouv2: tout, fin: tout, imp: tout, best: plusGrand, oeil: plusGrand, ch: records, w: somme, n: somme, p: somme, acquis: somme, miss: liste, fautes: journal(120), hist: journal(200), rev: revisions, ovc: liste, ovs: suivi, pt: themes, cp: themes, pe: niveau, nivE: elo, tete, jour: journee, mt: records, ser: serie, serf: plusGrand, serq: plusGrand, jl: journaux, hb: tout, hbv: plusGrand, pal: plusGrand, joy: tout, joyv: plusGrand };
  const DERNIER = ['partie', 'che', 'serie', 'elo', 'look', 'noms', 'cam', 'cad', 'guide', 'mots', 'pseu', 'cpc', 'tps', 'sc', 'jt']; // le changement le plus récent l'emporte, à l'heure notée dans tk
  const CLES = [...Object.keys(REGLES), ...DERNIER];
  const extrait = S => { const o = {}; for (const k of CLES) if (S[k] !== undefined) o[k] = S[k]; o.tk = { ...(S.tk || {}) }; return JSON.parse(JSON.stringify(o)); };
  function reunir(base, moi, lui) {
    const o = {}, v = (x, k) => base === null ? null : base[k] === undefined ? undefined : base[k]; for (const k in REGLES) if (moi[k] !== undefined || lui[k] !== undefined) o[k] = moi[k] === undefined ? lui[k] : lui[k] === undefined ? moi[k] : REGLES[k](v(base, k), moi[k], lui[k]);
    if (o.nivE === null && moi.nivE != null && lui.nivE != null) o.nivE = (moi.hist || []).length > (lui.hist || []).length ? moi.nivE : lui.nivE;
    const tm = moi.tk || {}, tl = lui.tk || {}; o.tk = {}; for (const k of DERNIER) { const m = moi[k], l = lui[k], b = v(base, k), ici = m !== undefined && (l === undefined || (!pareil(m, l) && (b !== null && pareil(b, l) ? true : b !== null && pareil(b, m) ? false : nb(tm[k]) > nb(tl[k])))); const x = ici ? m : l; if (x !== undefined) o[k] = x; const t = ici ? nb(tm[k]) : Math.max(nb(tl[k]), pareil(m, l) ? nb(tm[k]) : 0); if (t) o.tk[k] = t; }
    return o;
  }
  const sansHeure = x => { const { tk, env, ...y } = x || {}; return y; };
  return { reunir, extrait, pareil, canon, CLES, DERNIER, memes: (a, b) => pareil(sansHeure(a), sansHeure(b)) };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = REUNIR;
