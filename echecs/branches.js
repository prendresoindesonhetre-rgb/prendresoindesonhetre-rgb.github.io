/* Les branches d'une ouverture. Le tronc, c'est la ligne principale. Chaque variante est une branche : elle quitte le tronc quand il joue autre chose.
   Ici : où j'en suis sur chaque branche, le petit arbre qui le montre, et « Variantes en boucle » : une ouverture ou plusieurs, toutes leurs branches mélangées au hasard, sans dire laquelle vient ; une branche ratée revient vite.
   S.brn : { ouverture : { k : [ dernier jour, réussies d'affilée, jouée combien de fois ] } } ; k : 0 le tronc, 1 la première variante…
   S.bcl : { c : [ les ouvertures de ma dernière boucle ] } */
window.BRANCHE = (() => {
const { $, app, S, save, ic, bi, on, box, chev, prof, pick, lire, mele, pos, JOUR, show } = EIN, { Game, flag, from, to, name, START } = Chess, nb = x => +x || 0, pl = (n, m) => `${n} ${m}${n > 1 ? 's' : ''}`;
EIN.I.branche = '<path d="M4.500 21.500c.3-6 2.600-10.200 8-13M12.300 8.700c-.7-3.700 1.800-6.300 7-6.600.4 5-2.400 7.700-7 6.600zM6.600 14.700c-2.700.2-4.500-1.500-5-4.900 3.500-.2 5.300 1.700 5 4.900z"/>';
const BASE = ['Partie italienne', 'Défense Caro-Kann', 'Système de Londres', 'Gambit dame refusé', 'Partie des quatre cavaliers', 'Défense scandinave', 'Système Colle'], nomme = n => OUV.find(o => o.n === n);

/* ---------- Le tronc et ses branches ---------- */
const MEM = new Map();
function lignes(o) { // la première est le tronc ; k : son numéro, u : ses coups, d : le coup où elle quitte le tronc, t : ce qu'il faut en retenir
  if (!MEM.has(o.n)) { const T = lire(o.m).u; MEM.set(o.n, [{ k: 0, u: T, d: 0, t: o.w }, ...(o.v || []).map(([m, t], i) => { const u = lire(m).u; let d = 0; while (d < u.length && u[d] === T[d]) d++; return { k: i + 1, u, d, t }; })]); } return MEM.get(o.n);
}
const ordre = o => lignes(o).slice(1).sort((a, b) => a.d - b.d || a.k - b.k), place = (o, k) => ordre(o).findIndex(l => l.k === k) + 1; // du bas du tronc vers le haut
const NOMP = ['', 'pion', 'cavalier', 'fou', 'tour', 'dame', 'roi'];
function joue(g, m, moi) { // « joue cavalier en f6 », « fait le petit roque », « prend en d5 avec son pion e4 », « reprend… » quand on vient de lui prendre une pièce là
  if (flag(m) === 2) return 'fait le ' + LECON.enMots(g, m); const p = Math.abs(g.b[from(m)]), a = moi ? 't' : 's', sa = `${a}${p === 4 || p === 5 ? 'a' : 'on'} ${NOMP[p]} ${name(from(m))}`; if (!g.b[to(m)] && flag(m) !== 1) return `joue ${p > 1 && EIN.cases(s => s !== from(m) && g.b[s] === g.b[from(m)] && SIGNES.voit(g, s, to(m)) === 1).length ? sa + LECON.enMots(g, m).slice(NOMP[p].length) : LECON.enMots(g, m)}`; /* deux cavaliers pourraient y aller : on dit lequel */ const h = new Game(g.fen()), d = (g.st || []).slice(-1)[0]; h.make(h.find(g.uci(m))); return `${d && d[1] && to(d[0]) === to(m) ? 're' : ''}prend en ${name(to(m))} avec ${sa}${h.over() === 'mat' ? ', échec et mat' : h.check() ? ', échec' : ''}`;
}
const raison = (g, u, c) => { const x = LECON.texte(g, u, c); return x ? x.t.replace(/^(?:Son|Sa|Ton|Ta) (?:pion|cavalier|fou|tour|dame|roi) (?:re)?prend(?: (?:en )?[a-h][1-8])?\.\s*/, '') : ''; }; // à quoi sert ce coup, sans redire « ton pion prend »
function depart(o, k) { // l'endroit où la branche k quitte le tronc : g la position, m son coup, h son coup d'habitude (0 si le tronc s'arrête là)
  const L = lignes(o), l = L[k], g = pos({ start: START, u: l.u }, l.d)[0], m = g.find(l.u[l.d]), t = L[0].u[l.d], h = t ? g.find(t) : 0; return { d: l.d, g, m, h, dit: joue(g, m), hab: h ? joue(g, h) : '' };
}
function virage(o, k, quand = 'Cette fois') { // juste avant qu'il quitte le tronc : son coup d'habitude, en pâle, et celui de cette fois. s : les traits, t : la phrase
  const D = depart(o, k), f = (m, p) => [from(m), to(m), -1, p, 'coup']; return { s: { o: [[from(D.m), -1]], f: [...(D.h ? [f(D.h, 2)] : []), f(D.m, 0)], x: [] }, t: PHR.t(D.hab ? `<b>Et s’il joue autre chose ?</b> D’habitude, il ${D.hab}. ${quand}, il ${D.dit}.` : `<b>Et ensuite ?</b> Le tronc s’arrête là. Il ${D.dit}.`, { f: D.g.fen(), u: '', c: o.c }) };
}
async function patience(ms) { await EIN.attendre(ms); for (let i = 0; i < 90 && (document.body.classList.contains('parle') || document.body.classList.contains('souffle')); i++) await EIN.attendre(150); } // le temps de lire, ou qu'Einstein ait fini de parler

function retenir(B, o, k, av, ap, h) { // la fin d'une ligne : ce qu'il faut en retenir, avec les traits de la leçon. av, ap : ce que je dis avant et après
  const p = window.RETENIR && (RETENIR.pages(o, k ? 'v' + k : 'w') || []).find(p => p.fin), dire = t => prof(`<i class="fnr"></i>${p ? '<i class="pgun" style="display:none"></i>' : ''}${av}${t}${ap}`, h); if (p) RETENIR.montrer(B, o, p, dire); else dire(lignes(o)[k].t);
}

/* ---------- Où j'en suis : 0 jamais vue, 1 vue, 2 sans faute la dernière fois ---------- */
const note = (o, k) => ((S.brn || {})[o.n] || {})[k];
const etat = (o, k) => { const x = note(o, k); return x ? nb(x[1]) > 0 ? 2 : 1 : (k ? ((S.ouv2 || {})[o.n] || {})[k] : (S.ouv || {})[o.n]) ? 2 : 0; };
function noter(o, k, ok) { const T = S.brn = S.brn || {}, L = T[o.n] = T[o.n] || {}, x = L[k] || [0, 0, 0]; L[k] = [JOUR(), ok ? nb(x[1]) + 1 : 0, nb(x[2]) + 1]; save(); }
const vue = (o, k) => { if (!etat(o, k)) noter(o, k, 0); }; // lue dans la leçon
const neuves = o => ordre(o).filter(l => !etat(o, l.k)), vues = o => ordre(o).filter(l => etat(o, l.k)), quand = (o, k) => nb((note(o, k) || [])[0]);
const dujour = o => (neuves(o)[0] || vues(o).sort((a, b) => etat(o, a.k) - etat(o, b.k) || quand(o, a.k) - quand(o, b.k))[0]).k; // la branche à travailler : une nouvelle, sinon une ratée, sinon la plus ancienne
function tirer() { // une ligne déjà vue, pour la surprise : les ratées et les plus anciennes d'abord ; une fois sur quatre, il suit le tronc
  const L = OUV.flatMap(o => vues(o).map(l => ({ o, k: l.k, p: (JOUR() - quand(o, l.k)) + (etat(o, l.k) === 1 ? 1000 : 0) + Math.random() }))).sort((a, b) => b.p - a.p).slice(0, 3); if (!L.length) return null; const x = pick(L); return Math.random() < .25 ? { o: x.o, k: 0 } : x;
}

/* ---------- Le petit arbre : une feuille par branche. Grise : jamais vue ; verte : vue ; jaune : sans faute ---------- */
function arbre(o, la) { // la : la ligne qu'on vient de jouer, sa feuille pousse sous les yeux
  const L = ordre(o), n = L.length, p = 108 / n, e0 = etat(o, 0), su = L.filter(l => etat(o, l.k) === 2).length;
  return `<svg class="arb" viewBox="0 0 132 47" role="img" aria-label="${pl(n, 'branche')}, ${su ? `${su} sans faute` : 'aucune encore sans faute'}">${L.map((l, i) => { const x = Math.round(16 + i * p); return `<g class="e${etat(o, l.k)}${l.k === la ? ' la' : ''}"><path class="tig" d="M${x} 40c1-9 4-14 9-18"/><path class="feu" d="M${x + 8} 23C${x + 6} 13 ${x + 12} 5 ${x + 23} 3.500 ${x + 25} 14 ${x + 19} 22 ${x + 8} 23z"/></g>`; }).join('')}<path class="tro e${e0}" d="M5 41h122"/>${e0 > 1 ? `<path class="sev${la === 0 ? ' la' : ''}" d="M10 41h112"/>` : ''}</svg>`;
}
const rangee = (o, t, x, la) => `<div class="brt">${arbre(o, la)}<span><b>${t}</b>${x ? `<small>${x}</small>` : ''}</span></div>`;
function puis(o, k) { // deux branches qui commencent par le même coup : on dit aussi celui qui les sépare
  const L = lignes(o), l = L[k]; for (const y of L.slice(1)) if (y.k !== k && y.d === l.d && y.u[y.d] === l.u[l.d]) { let i = l.d; while (i < l.u.length && l.u[i] === y.u[i]) i++; if (i < l.u.length) { const g = pos({ start: START, u: l.u }, i)[0]; return ', puis ' + LECON.enMots(g, g.find(l.u[i])); } } return '';
}
const fini = (o, k) => k ? rangee(o, `Branche ${place(o, k)} sur ${ordre(o).length}`, `quand il ${depart(o, k).dit}${puis(o, k)}`, k) : rangee(o, 'Le tronc', 'il a suivi la ligne principale', 0);

/* ---------- Une ligne à jouer, sans dire laquelle ---------- */
const BRAVO = ['Sans faute !', 'Reconnue !', 'Il n’a pas réussi à te surprendre !', 'Tu avais la réponse !'];
/* Z : { titre, max : s'arrêter à ce coup, debut : la première phrase, petit() : la petite ligne à côté de l'arbre, passe : [texte, action], fini(ok, neuve) : appelé une seule fois, encore : ce que je dis d'une ligne ratée, plus() : une phrase en plus, bouton() : [texte, action], pret() : ce que l'écran demande en plus } */
function jouer(o, k, Z) {
  let faits = 0; EIN.recite(o, k, {
    titre: Z.titre, max: Z.max, debut: Z.debut, passe: Z.passe, pret: Z.pret, guide: () => !Z.max && !etat(o, k), arbre: f => f ? fini(o, k) : rangee(o, o.n, Z.petit()),
    fin(err, nv, net, guide) { // net : sans faute, sans aide
      if (!Z.max) noter(o, k, net); if (guide && !k) REPERT.lue(o); if (!faits++) Z.fini(net, guide); const x = Z.max && Z.max < lignes(o)[0].u.length ? (window.HIST && HIST.L[o.n] || {}).q || o.i : '', p = Z.plus ? Z.plus() : ''; /* x : le tronc s'arrête en route, ce qu'on en retient ne se voit pas encore */
      return { av: `<b>${guide ? k ? 'Une branche de plus !' : 'Voilà le tronc.' : net ? k ? pick(BRAVO) : 'Sans faute !' : err ? err > 1 ? `${err} hésitations.` : 'Une hésitation.' : 'Cette fois, c’est bon.'}</b> `, t: x, ap: `${guide ? ' <b>La prochaine fois, je ne montre plus rien.</b>' : !net && err ? Z.encore || '' : ''}${nv ? '<br>' + nv : ''}${p ? '<br>' + p : ''}`, h: net || guide ? 'joie' : 'pense', b: Z.bouton() };
    }
  });
}

/* ---------- Variantes en boucle ---------- */
let B = null; const cle = x => x.o.n + '|' + x.k; // B : la boucle en cours : { L : ses ouvertures, Q : ce qui reste, tour, der : la dernière jouée, bon, vieux : les lignes déjà connues, et combien du premier coup, neuf : les nouvelles }
const TOURS = ['Même moi, je ne savais plus laquelle j’allais jouer !', 'S’il change de route, tu connais toutes les sorties !', 'Mon chapeau ! Enfin, si j’en avais un. Avec ces cheveux, impossible.', 'Il peut fouiller tout l’arbre, tu es déjà perché dessus !'];
function tirage(L, der) { // toutes les lignes, mélangées. Un tronc jamais vu passe avant ses branches ; jamais deux fois la même à la suite
  const Q = mele(L.flatMap(o => lignes(o).map(l => ({ o, k: l.k }))));
  for (const o of L) if (!etat(o, 0)) { const i = Q.findIndex(x => x.o === o), j = Q.findIndex(x => x.o === o && !x.k); if (j > i) Q.splice(i, 0, Q.splice(j, 1)[0]); }
  if (Q.length > 1 && cle(Q[0]) === der) Q.splice(1 + Math.floor(Math.random() * (Q.length - 1)), 0, Q.shift()); return Q;
}
function remettre(x) { // elle revient deux ou trois rangs plus loin. S'il ne restait qu'elle, d'autres passent d'abord
  const D = new Set([cle(x), ...B.Q.map(cle)]), T = mele(B.L.flatMap(o => lignes(o).map(l => ({ o, k: l.k, re: 1 })))).filter(y => !D.has(cle(y))); while (B.Q.length < 2 && T.length) B.Q.push(T.pop()); B.Q.splice(Math.min(B.Q.length, 2 + Math.floor(Math.random() * 2)), 0, { ...x, re: 1 });
}
function boucle(L, retour) { B = { L, retour, tour: 0, Q: [], der: '', bon: 0, vieux: 0, neuf: 0 }; S.bcl = { c: L.map(o => o.n) }; save(); suivante(); }
function suivante() {
  if (!B.Q.length) { B.tour++; B.Q = tirage(B.L, B.der); B.bon = B.vieux = B.neuf = 0; } const moi = B, x = B.Q.shift(), { o, k } = x; B.der = cle(x);
  jouer(o, k, {
    titre: 'Variantes en boucle', debut: `${window.TIMBRES ? TIMBRES.pastille(o.n) : ''}<b>${o.n}.</b> ${o.c > 0 ? 'Tu as les Blancs, à toi de commencer.' : 'Tu as les Noirs, je commence.'}${moi.tour === 1 && !moi.neuf && !moi.vieux ? ' Je suis le tronc, ou je prends une branche : à toi de voir.' : ''}`,
    petit: () => `Tour ${moi.tour} : ${moi.Q.length ? `encore ${moi.Q.length + 1}` : 'la dernière'}`, encore: ' <b>Je te la remets bientôt.</b>',
    passe: ['Passer', () => { if (moi.Q.length) moi.Q.push(x); suivante(); }],
    fini: (ok, neuve) => { if (!x.re) { if (neuve) moi.neuf++; else { moi.vieux++; if (ok) moi.bon++; } } if (!ok) remettre(x); },
    plus: () => moi.Q.length ? '' : `<b>Tour complet !</b> ${[moi.vieux && `${moi.bon} sur ${moi.vieux} du premier coup`, moi.neuf && `${moi.neuf} ${moi.neuf > 1 ? 'nouvelles' : 'nouvelle'}`].filter(Boolean).join(', ')}. ${pick(TOURS)}`,
    bouton: () => [moi.Q.length ? 'Suivante' : 'Encore un tour', suivante], pret: () => { $('#ret').onclick = () => { B = null; moi.retour(); }; }
  });
}

/* ---------- Le choix : une ouverture, ou plusieurs ---------- */
function page(retour) {
  retour = retour || (() => show('ouv')); const M = REPERT.miennes().filter(REPERT.libre), P = M.length > 2 ? M : [...M, ...BASE.map(nomme).filter(o => o && REPERT.libre(o) && !M.includes(o))], A = OUV.filter(o => REPERT.libre(o) && !P.includes(o)).sort((a, b) => a.d - b.d || a.n.localeCompare(b.n, 'fr'));
  const C = new Set((S.bcl && Array.isArray(S.bcl.c) ? S.bcl.c : []).map(nomme).filter(o => o && REPERT.libre(o))); if (!C.size) { const x = P.filter(o => vues(o).length || REPERT.entamee(o)); (x.length ? x.slice(0, 3) : P.slice(0, 1)).forEach(o => C.add(o)); }
  const rang = o => `<button class="row brr" role="checkbox" data-b="${OUV.indexOf(o)}">${box(0)}${TIMBRES.pastille(o.n)}<span>${o.n}<small>${o.c > 0 ? 'Blancs' : 'Noirs'}, ${pl(ordre(o).length, 'variante')}</small></span>${arbre(o)}</button>`;
  EIN.tab = 'ouv'; EIN.passe(); EIN.sub = true; document.body.classList.remove('jeu'); scrollTo(0, 0);
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Variantes en boucle</h2></div><div class="prof plp"></div><div class="brp"><div class="boite brb">${P.map(rang).join('')}</div>${A.length ? `<details class="brb"${A.some(o => C.has(o)) ? ' open' : ''}><summary><span><h3>Les autres</h3><small>${pl(A.length, 'ouverture')}</small></span>${chev}</summary>${A.map(rang).join('')}</details>` : ''}<p class="brl"><i class="e0"></i>pas encore vue<i class="e1"></i>déjà vue<i class="e2"></i>sans faute</p></div><div class="brgo"><button class="btn" id="brgo"></button></div>`;
  const maj = () => { app.querySelectorAll('[data-b]').forEach(b => { const x = C.has(OUV[b.dataset.b]); b.classList.toggle('fait', x); b.setAttribute('aria-checked', x); b.querySelector('.box').innerHTML = x ? ic('ok') : ''; }); const n = [...C].reduce((t, o) => t + ordre(o).length, 0), g = $('#brgo'); g.disabled = !C.size; g.textContent = C.size ? `C’est parti : ${pl(n, 'variante')}` : 'Choisis une ouverture'; };
  app.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const o = OUV[b.dataset.b]; if (C.has(o)) C.delete(o); else C.add(o); maj(); });
  $('#ret').onclick = retour; on('brgo', () => boucle(OUV.filter(o => C.has(o)), () => page(retour))); maj(); prof('Choisis une ouverture, ou plusieurs. Je mélange toutes leurs variantes, et tu ne sauras jamais laquelle je vais jouer !', 'joie');
}
const entree = (id, x) => `<button class="rgca bre" id="${id}">${ic('branche')}<span><b>Variantes en boucle</b><small>${x}</small></span>${ic('next')}</button>`; // la même ligne, dans « Ouvertures » et à la fin du café
return { BASE, lignes, ordre, place, depart, virage, patience, joue, raison, retenir, etat, noter, vue, neuves, vues, dujour, tirer, arbre, rangee, fini, jouer, boucle, page, entree, get en() { return B; } };
})();
