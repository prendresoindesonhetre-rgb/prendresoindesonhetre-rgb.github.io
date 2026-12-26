/* Apprendre une ouverture de A à Z : l'idée, chaque coup expliqué, ce qui change s'il joue autre chose, la suite, les pièges.
   Et « Pourquoi ce coup ? » sur chaque coup des ouvertures, avec les pièces entourées et les chemins dessinés. */
window.LECON = (() => {
const { Game, from, to, flag, name } = Chess, { $, S, save, ic, bi, on, esc, prof, cap0, lire, ecran, Board, pos, coupsHTML, later, ask } = EIN, NOM = ['', 'pion', 'cavalier', 'fou', 'tour', 'dame', 'roi'], F = p => p === 4 || p === 5;

/* ---------- Les explications écrites, retrouvées par la position et le coup ---------- */
const hache = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); return (h >>> 0).toString(36); };
const brut = (g, u) => (window.PQ || {})[hache(g.fen().split(' ').slice(0, 4).join(' ') + '|' + u)];
/* ~on ~a ~es : à celui qui joue ; ^on ^a ^es : à l'autre ; [si c'est toi|si c'est lui]. moi : c'est mon coup */
function dire(t, moi) {
  t = t.replace(/\[([^|\]]*)\|([^\]]*)\]/g, (_, a, b) => moi ? a : b).replace(/~(on|a|es)\b/g, (_, x) => (moi ? 't' : 's') + x).replace(/\^(on|a|es)\b/g, (_, x) => (moi ? 's' : 't') + x);
  t = t.replace(/^(?:Ce|Le|Cette|La) ((?:petit |deuxième )?)(pion|cavalier|fou|tour|dame|roi)\b/, (_, b, p) => (p === 'tour' || p === 'dame' ? moi ? 'Ta ' : 'Sa ' : moi ? 'Ton ' : 'Son ') + b + p);
  return t.replace(/(^|[.!?…] )(?![a-h][1-8]\b)([a-zéàêœ])/g, (_, a, b) => a + b.toUpperCase());
}
/* La légende d'une image : quelques mots */
const legende = (g, u, c) => { const t = (window.PQL || {})[hache(g.fen().split(' ').slice(0, 4).join(' ') + '|' + u)]; return t ? dire(t, g.t === c) : ''; };
/* { t : à quoi il sert, s : et si on ne le joue pas, pv : la suite qui le montre, moi } ou null hors des ouvertures */
function texte(g, u, c) { const x = brut(g, u); if (!x) return null; const moi = g.t === c, s = moi ? x[1] : x[2] === 1 ? x[1] : x[2]; return { t: dire(x[0], moi), s: s ? point(dire(s, moi)) : '', pv: x[3] ? x[3].split(' ') : null, moi }; }
const point = t => /[.!?…]$/.test(t) ? t : t + '.', minus = t => /^(Ton|Ta|Tes|Son|Sa|Ses|Le|La|Les|Ce|Cette|Il|Elle|Un|Une|Deux|Voilà|Pour|Contre|Tu|Même|Prendre|Reprendre|Toujours|Puisque|Quand|Grâce)\b/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t;
const mot = (g, u, c) => { const x = texte(g, u, c); return x ? minus(x.t.replace(/[.!…]$/, '')) : ''; }; // pour « Pourquoi : … » dans une partie
/* Le coup en toutes lettres : « fou en c4 », « cavalier prend e5 » */
function enMots(g, m) { const p = Math.abs(g.b[from(m)]), z = name(to(m)); if (flag(m) === 2) return to(m) > from(m) ? 'petit roque' : 'grand roque'; const h = new Game(g.fen()); h.make(h.find(g.uci(m))); return `${NOM[p]} ${g.b[to(m)] || flag(m) === 1 ? 'prend' : 'en'} ${z}${h.over() === 'mat' ? ', échec et mat' : h.check() ? ', échec' : ''}`; }

/* ---------- Ce que fait la pièce depuis sa nouvelle case ---------- */
const DEP = { d4: 1, e4: 1, d5: 1, e5: 1 };
function depuis(g0, m, c) {
  const g = new Game(g0.fen()), s = g.t, z = to(m); g.make(g.find(g0.uci(m))); if (flag(m) === 2) return ''; const p = Math.abs(g.b[z]), A = [], D = [], K = [], possA = q => (g.b[q] * c > 0 ? F(Math.abs(g.b[q])) ? 'ta' : 'ton' : F(Math.abs(g.b[q])) ? 'sa' : 'son') + ' ' + NOM[Math.abs(g.b[q])] + ' ' + name(q);
  for (let q = 0; q < 120; q++) { if (q & 136 || q === z || SIGNES.voit(g, z, q) !== 1) continue; if (g.b[q] * s < 0) { if (Math.abs(g.b[q]) < 6) A.push(q); } else if (g.b[q] * s > 0) { if (Math.abs(g.b[q]) < 6 && (g.att(q, -s) || DEP[name(q)])) D.push(q); } else if (DEP[name(q)]) K.push(q); }
  if (!A.length && !D.length && !K.length) return ''; const L = (T, f) => EIN.liste(T.slice(0, 3).map(f)), il = F(p) ? 'elle' : 'il', B = [A.length && `${il} attaque ${L(A, possA)}`, D.length && `${il} protège ${L(D, possA)}`, K.length && `${il} contrôle ${L(K, name)}`].filter(Boolean);
  return { t: `Depuis ${name(z)}, ${B.length > 1 ? B.slice(0, -1).join(', ') + ' et ' + B[B.length - 1] : B[0]}.`, f: [...A.slice(0, 3), ...D.slice(0, 3), ...K.slice(0, 3)].map(q => [z, q, s * c, 0]) };
}
const signes = (g, m, t, c, l) => { if (!window.SIGNES) return null; const r = SIGNES.lire(g, m, t, c, { l }); if (m) r.coup = 1; return r; }, /* un coup commenté : sa flèche d'abord */ ph = (t, f, u, c, l) => window.PHR ? PHR.t(t, { f, u: u || '', c, l }) : t; // ph : des phrases que l'on peut toucher
const retourne = EIN.outils.retourne;
/* « Pourquoi ce coup ? » : à quoi il sert, ce qu'il fait depuis sa case, ce qui arrive sans lui. B : l'échiquier, déjà après le coup */
function pourquoi(B, g0, u, c, o = {}) {
  const m = g0.find(u), x = texte(g0, u, c); if (!m || !x) return false; const d = depuis(g0, m, c), f0 = g0.fen(), T = [`<b>Pourquoi ${flag(m) === 2 ? 'le ' : ''}${enMots(g0, m)} ?</b> ${ph(x.t, f0, u, c)}`, d && ph(d.t, f0, u, c), x.s && `<b>Et ${x.moi ? 'si tu ne le joues' : 's’il ne le jouait'} pas ?</b> ${g0.check() ? x.s : ph(x.s, retourne(g0), '', c, x.pv)}`].filter(Boolean), G = signes(g0, m, x.t, c) || { o: [], f: [], x: [], coup: 1 };
  if (d) for (const a of d.f) if (!G.f.some(b => b[0] === a[0] && b[1] === a[1])) G.f.push(a);
  B.marks = { s: G }; B.draw(); prof(T.join('<br>'), 'pense');
  const E = o.zone || $('#exp'); if (E) { E.innerHTML = ''; if (x.pv && !g0.check()) E.append(SUITE.bouton(B, retourne(g0), x.pv, { c, faute: x.moi ? 1 : 0, v: 0, fin: 'J’ai compris' }, x.moi ? 'Montre-moi ce qui arriverait' : 'Montre-moi ce que je ferais')); if (window.IDEE && g0.moves().length > 1) E.append(IDEE.bouton(B, g0.fen(), { c, ref: { u, t: x.t }, noms: o.noms, titre: o.titre })); }
  return true;
}

/* ---------- La leçon ---------- */
const CHAP = [['i', 'Histoire'], ['l', 'Coups'], ['v', 'Variantes'], ['p', 'Suite'], ['g', 'Pièges']], BIT = { i: 1, l: 2, v: 4, p: 8, g: 16 };
const premier = (a, b) => { let i = 0; while (i < a.length && a[i] === b[i]) i++; return i; };
const fait = o => (S.ovl || {})[o.n] || 0, noter = (o, k) => { const L = S.ovl = S.ovl || {}; const v = BIT[k] | (k === 'i' ? 32 : 0); if ((nb(L[o.n]) & v) !== v) { L[o.n] = nb(L[o.n]) | v; save(); const b = document.querySelector(`[data-ch="${k}"]`); if (b) b.classList.add('vu'); } }, nb = x => +x || 0;
const vu = (o, k) => fait(o) & BIT[k] && (k !== 'i' || fait(o) & 32 || HIST.nb(o) < 2);
const chapitres = o => CHAP.filter(([k]) => k !== 'g' || (o.g || []).length);
const prochain = o => { const L = chapitres(o), k = L.find(([k]) => !vu(o, k)); return k ? k[0] : 'i'; }; // tout est lu : on reprend au début
function lecon(o, chap, num = 0, debut = 0) {
  const suite = !chap; chap = chap || prochain(o); HIST.arreter(); const NP = HIST.nb(o); let hp = chap === 'i' ? Math.min(NP - 1, num) : 0; if (chap === 'i') num = 0; const P0 = lire(o.m), V = (o.v || []).map(([m, t]) => [lire(m), t]), G = (o.g || []).map(([m, t]) => [lire(m), t]), L = (window.LEC || {})[o.n] || { i: o.i, p: [o.p[o.c > 0 ? 0 : 1]], l: o.p[o.c > 0 ? 1 : 0] }, X = chap === 'v' ? V : chap === 'g' ? G : null, P = X ? X[num][0] : P0, k0 = X ? premier(P.u, P0.u) : 0;
  const el = ecran(o.n, `${bi('lpr', 'prev', 'Coup précédent')}<button class="btn alt lecb" id="pqc">Pourquoi ?</button><button class="btn lecb" id="suiv" aria-label="Coup suivant">Suivant</button>`, `<div id="exp"></div><div class="tabs tab5" role="tablist">${chapitres(o).map(([k, t]) => `<button role="tab" data-ch="${k}" aria-selected="${k === chap}" class="${vu(o, k) ? 'vu' : ''}">${t}</button>`).join('')}</div>${X ? `<div class="choix2 cx2">${X.map(([q], i) => `<button data-i="${i}" class="${i === num ? 'choisi' : ''}"><b>${titre(q, P0)}</b></button>`).join('')}</div>` : ''}<div class="coups"></div>`);
  const fin = chap === 'p' ? L.p.length : chap === 'i' ? 0 : P.u.length, n0 = X ? k0 : 0; let n = Math.max(n0, debut || 0), at = -1, der = 0; // at : le coup que j'attends de lui ; der : la carte de fin est affichée
  const moiJoue = i => P.u[i] && (i % 2 ? -1 : 1) === o.c;
  const B = new Board(el, { ori: o.c, can: t => t === o.c && at === n && !der, play, tap: e => { if (at === n && !der && chap !== 'i' && chap !== 'p') return false; const r = B.el.getBoundingClientRect(); if (e.clientX < r.left + r.width / 3) avant(); else suivant(); return true; } });
  document.querySelectorAll('[data-ch]').forEach(b => b.onclick = () => lecon(o, b.dataset.ch)); document.querySelectorAll('.cx2 [data-i]').forEach(b => b.onclick = () => lecon(o, chap, +b.dataset.i)); $('.coups').onclick = e => { const b = e.target.closest('button'); if (b && chap !== 'p') { n = Math.max(+b.dataset.i, 0); if (chap === 'i') return lecon(o, 'l', 0, n); der = 0; montrer(); } };
  const z = $('.bas'); z.insertAdjacentHTML('beforeend', REPERT.etat(o) + '<div class="duo dlec"><button class="btn alt" id="avec">La jouer contre moi</button><button class="btn alt" id="vbc">Ses variantes en boucle</button></div>' + (REPERT.entamee(o) ? '<button class="lien rzl" id="lrz">Réinitialiser cette ouverture</button>' : '')); REPERT.brancherEtat(o); on('lrz', () => RAZ.demander(['o:' + o.n], () => lecon(o, 'i'))); on('avec', () => SEANCE.avec(o)); on('vbc', () => BRANCHE.boucle([o], () => lecon(o, 'v'))); on('suiv', suivant); on('lpr', avant); on('pqc', () => { const g0 = pos(P, n - 1)[0]; pourquoi(B, g0, P.u[n - 1], o.c, { noms: P.u.slice(0, n - 1), titre: o.n }); $('.bas').scrollTop = 0; });
  const bout = (t, alt) => { const b = $('#suiv'); b.textContent = t; b.classList.toggle('alt', !!alt); }, pq = v => { $('#pqc').hidden = !v; }, ruban = i => { $('.coups').innerHTML = coupsHTML(P, i); const q = $('.coups .on'); if (q) $('.coups').scrollTop = q.offsetTop - $('.coups').offsetTop - 40; };
  /* Après le dernier coup : ce qu'il faut retenir, une idée à la fois (retenir.js), puis la suite de la leçon. rk : la page qu'on lit */
  const RP = window.RETENIR && chap !== 'i' && chap !== 'p' ? RETENIR.pages(o, chap === 'l' ? 'w' : chap + (num + 1)) : null; let rk = 0;
  function cloture(k = 0) {
    const deja = der, der2 = !RP || k >= RP.length - 1; der = 1; at = -1; rk = k; if (!deja) { noter(o, chap); if (chap === 'l') REPERT.lue(o); if (chap === 'l' || chap === 'v') BRANCHE.vue(o, chap === 'v' ? num + 1 : 0); } pq(0); const E = $('#exp'); E.innerHTML = '';
    if (RP) { ruban(RP[k].n); RETENIR.montrer(B, o, RP[k], t => prof(`<i class="pgun" style="display:none"></i>${k ? '' : '<b>À retenir.</b> '}${t}`, k && !der2 ? 'pense' : 'joie')); if (RP.length > 1) { E.insertAdjacentHTML('beforeend', `<div class="hpts">${RP.map((_, i) => `<button data-h="${i}" class="${i < k ? 'vu' : i === k ? 'on' : ''}" aria-label="À retenir, ${i + 1} sur ${RP.length}"${i === k ? ' aria-current="step"' : ''}></button>`).join('')}</div>`); E.querySelectorAll('[data-h]').forEach(b => b.onclick = () => cloture(+b.dataset.h)); } $('.bas').scrollTop = 0; }
    else { B.marks = {}; B.draw(); prof(`<b>À retenir.</b> ${ph(X ? X[num][1] : o.w, pos(P, P.u.length)[0].fen(), '', o.c)}`, 'joie'); }
    bout(!der2 ? 'Suivant' : X && num + 1 < X.length ? chap === 'v' ? 'Autre réponse' : 'Autre piège' : apres()[0]); if (der2 && chap === 'l') E.append(PLANCHE.bouton(o, 'Revoir en images'));
  }
  const apres = () => { if (chap === 'l' && window.PROGRES && PROGRES.en && !S.ouv[o.n]) return ['La réciter', () => EIN.recite(o, 0)]; const C = chapitres(o), i = C.findIndex(([k]) => k === chap), y = C[i + 1]; return y ? [{ l: 'Voir les coups', v: 'Et s’il change ?', p: 'La suite', g: 'Les pièges' }[y[0]], () => lecon(o, y[0])] : ['À toi de réciter', () => EIN.recite(o, 0)]; };
  function suivant() {
    if (at !== n && window.PAGES && PAGES.tourner()) return;
    if (chap === 'i') { if (hp < NP - 1) return void (hp++, montrer()); noter(o, 'i'); HIST.arreter(); const k = prochain(o); return lecon(o, k === 'i' ? 'l' : k); } if (chap === 'p') { if (n < fin) { n++; return montrer(); } return noter(o, 'p'), apres()[1](); }
    if (der && RP && rk < RP.length - 1) return cloture(rk + 1); if (der) return X && num + 1 < X.length ? lecon(o, chap, num + 1) : apres()[1](); if (n >= fin) return cloture(); n++; montrer(1);
  }
  function avant() { if (chap === 'i') { if (hp) { hp--; montrer(); } return; } if (der && rk) return cloture(rk - 1); if (der) { der = 0; return montrer(); } if (n > n0) { n--; return montrer(); } if (X && num) return lecon(o, chap, num - 1); const C = chapitres(o), i = C.findIndex(([k]) => k === chap); if (i) lecon(o, C[i - 1][0]); }
  function play(m) { const g = pos(P, n)[0], u = g.uci(m); if (u === P.u[n]) { n++; return montrer(1); } const bon = g.find(P.u[n]), x = texte(g, P.u[n], o.c); B.marks = { s: EIN.coupMontre(g, bon, 1) }; B.draw(); prof(`<b>${cap0(enMots(g, m))}</b> n’est pas le coup de cette ouverture. Ici, on joue <b>${enMots(g, bon)}</b>, de la case verte à l’autre.${x ? `<br>${ph(x.t, g.fen(), P.u[n], o.c, P.u.slice(n + 1))}` : ''}`, 'pense'); }
  function montrer(an) {
    $('#exp').innerHTML = ''; der = 0; rk = 0; if (window.RETENIR) RETENIR.arreter(); $('#lpr').disabled = chap === 'i' && !hp; REPETE.consigne('');
    const PG = { B, P: P0, avant, suivant, aller: k => { hp = k; montrer(); } };
    if (chap === 'i' && hp < NP - 1) { at = -1; pq(0); HIST.page(o, hp, PG); ruban(hp < 2 ? HIST.L[o.n].s : P0.u.length); return bout('Suivant'); }
    if (chap === 'i') { HIST.arreter(); const [g] = pos(P0, P0.u.length), A = placees(P0, o.c); B.marks = { s: { o: A.map(a => [a[1], 1]), f: A.map(a => [a[0], a[1], 1, 1]), x: [] } }; B.set(g, 0); ruban(P0.u.length); at = -1; pq(0); bout('Voir les coups'); $('#exp').append(PLANCHE.bouton(o, 'Voir les coups en images')); HIST.points($('#exp'), o, hp, PG); return prof(`<b>Voilà où tu veux arriver.</b> Tes pièces sont entourées, et chaque flèche montre leur chemin.<br><b>Ton idée :</b> ${ph(L.i, g.fen(), '', o.c)}`, 'joie'); }
    if (chap === 'p') { // le plan, pas à pas, sur la position d'arrivée
      const [g] = pos(P0, P0.u.length), lui = n === fin, t = lui ? L.l : L.p[n]; B.marks = { s: signes(g, 0, t, o.c) }; B.set(g, 0); ruban(P0.u.length); at = -1; pq(0); prof(`<b>${lui ? 'Et lui, que veut-il ?' : `Ton plan, ${n + 1} sur ${fin}.`}</b> ${ph(t, g.fen(), '', o.c)}`, lui ? 'pense' : 'joie'); bout(lui ? apres()[0] : 'Suivant');
      if (lui) { const b = document.createElement('button'); b.className = 'btn alt voirs'; b.innerHTML = ic('film') + 'Montre-moi une suite possible'; b.onclick = async () => { b.disabled = true; const v = EIN.vue, r = (await ask({ start: g.fen(), u: [] }, { ms: 900, pv: 1 })).list[0]; b.disabled = false; if (v === EIN.vue && r) SUITE.film(B, g.fen(), r.pv || [r.uci], { c: o.c, v: r.v * g.t * o.c, fin: 'J’ai compris' }); }; $('#exp').append(b); }
      return; }
    const [g, m] = pos(P, n), g0 = n ? pos(P, n - 1)[0] : null, u = P.u[n - 1], T = n > n0 ? texte(g0, u, o.c) : null, mien = n && (n - 1) % 2 === (o.c > 0 ? 0 : 1), aMoi = moiJoue(n); at = aMoi ? n : -1;
    let t = ''; if (n === n0) t = X ? debutX() : `Tu joues les <b>${o.c > 0 ? 'Blancs' : 'Noirs'}</b>. Je t’explique chaque coup, et c’est toi qui déplaces tes pièces.`; else t = `<b>${mien ? cap0(enMots(g0, m)) : `Il ${flag(m) === 2 ? 'fait le' : 'joue'} ${enMots(g0, m)}`}.</b> ${T ? ph(T.t, g0.fen(), u, o.c, P.u.slice(n)) : ''}`;
    const suite = P.u[n] ? g.find(P.u[n]) : 0; if (aMoi && !(X && n === n0)) t += `<br><b>À toi :</b> ${flag(suite) === 2 ? 'fais le ' : ''}${enMots(g, suite)}, suis la flèche jaune.`;
    B.marks = { s: T ? signes(g0, m, T.t, o.c, P.u.slice(n)) : X && n === n0 ? deuxChoix(g) : null, j: aMoi ? P.u[n].slice(0, 4) : '' }; B.set(g, m, an); ruban(n); pq(n > n0); prof(t, n === fin ? 'joie' : 'pense'); if (aMoi && n < fin) REPETE.consigne(`${flag(suite) === 2 ? 'fais le ' : ''}${enMots(g, suite)}`); bout(n >= fin ? 'À retenir' : aMoi ? 'Joue-le pour moi' : 'Suivant', aMoi && n < fin);
  }
  function deuxChoix(g) { // d'habitude (en pâle), et cette fois
    const f = (u, plan) => { const m = u && g.find(u); return m ? [from(m), to(m), g.t * o.c, plan, 'coup'] : null; }, a = f(P0.u[k0], 2), b = f(P.u[k0], 0); return { o: b && g.t !== o.c ? [[b[0], -1]] : [], f: [a, g.t !== o.c && b].filter(Boolean), x: [] };
  }
  function debutX() { // on reconnaît la position, puis il sort du chemin
    const g = pos(P, k0)[0], a = P.u[k0] ? enMots(g, g.find(P.u[k0])) : '', b = P0.u[k0] ? enMots(g, g.find(P0.u[k0])) : '', c = g.t === o.c; if (chap === 'g') return `<b>Un piège à connaître.</b> Tu reconnais cette position. ${c ? `Normalement, tu joues <b>${b}</b>. Regarde ce qui arrive avec <b>${a}</b>.` : `Normalement, il joue <b>${b}</b>. Regarde ce qui arrive s’il joue <b>${a}</b>.`}${c ? `<br><b>À toi :</b> ${a}, juste pour voir.` : ''}`;
    return c ? `<b>Un autre choix pour toi.</b> Au lieu de <b>${b}</b>, tu peux jouer <b>${a}</b>.<br><b>À toi :</b> suis la flèche jaune.` : `<b>Et s’il joue autre chose ?</b> Tu connais cette position. D’habitude, il joue <b>${b}</b>. Cette fois, il joue <b>${a}</b>.`.replace(/^.*<b><\/b>\. Cette fois, /, '<b>Et ensuite ?</b> Tu connais cette position : ta ligne s’arrête là. Voici la suite s’');
  }
  montrer(); if (suite && chap !== 'i') { const b = document.createElement('button'); b.className = 'btn alt voirs trait'; b.innerHTML = ic('redo') + 'Revoir depuis le début'; b.onclick = () => lecon(o, 'i'); $('#exp').append(b); } // tu reprends en route : le début reste à portée de main
}
const titre = (q, P0) => { const i = Math.min(q.u.length - 1, premier(q.u, P0.u)), g = pos(q, i)[0]; return `${g.full}${g.t > 0 ? '.' : '…'} ${cap0(enMots(g, g.find(q.u[i])))}`; };
/* D'où viennent et où arrivent mes pièces à la fin de la ligne */
function placees(P, c) { const g = new Game(P.start), W = {}; for (const u of P.u) { const m = g.find(u), a = from(m), z = to(m), t = g.t; delete W[flag(m) === 1 ? z - 16 * t : z]; if (t === c) { W[z] = W[a] === undefined ? a : W[a]; delete W[a]; if (flag(m) === 2) { } } g.make(m); } return Object.entries(W).map(([z, a]) => [+a, +z]).filter(([a, z]) => a !== z); }

return { ecran: lecon, placees, pourquoi, texte, legende, mot, enMots, dire, depuis, fait, chapitres };
})();
