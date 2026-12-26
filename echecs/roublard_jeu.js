/* Les coups de roublard : quatorze pièges courants, des deux côtés. Le contenu est dans roublard.js, fabriqué depuis contenu/roublard.py. Ici :
   1. filou : le renard, dessiné, avec ses trois humeurs (ruse, zut, hehe) ;
   2. duo : la première page d'un piège (le signe, puis ce qui arrive si je ne vois rien) ; page : le chapitre en images, avec ce que je sais déjouer et tendre ;
   3. jouer : une vraie partie contre Filou, à mon niveau. Il glisse ses pièges sans prévenir (livre), et, à n'importe quel moment, il laisse une pièce qui a l'air gratuite (appat) ; je les évite ou je tombe dedans (juge), et je peux rejouer ce moment ;
   4. tendre : c'est moi le roublard, de mémoire. Une fois sur deux, l'autre connaît la réponse ;
   5. lire : les pièges rencontrés dans n'importe quelle partie, ici ou venue de Lichess et Chess.com ;
   6. cadeau : « Cadeau ou piège ? », l'examen du chapitre. Les positions sont dans cadeaux.js.
   S.rou : { p : { numéro : [rencontres, déjoués d'affilée (3 au plus), fois tombé, dernier jour, tendu de mémoire (1 : il tombe dedans, 2 : il connaît)] }, n : parties contre Filou, c : ma dernière couleur, v : ses derniers pièges, q : mon record à « Cadeau ou piège ? », a : ses appâts [rencontrés, évités, mordus] }.
   P.fil : une partie contre Filou { l : [[numéro du piège, numéro du coup, d ou t]], f : combien de coups il joue encore au plus fort, s : le piège qu'il suit, p : évité, à annoncer, a : l'appât posé { n : le coup où je réponds, u : la prise, l : la suite, v : ma note après, z q : la case et la pièce }, da : le coup du dernier appât }. */
window.ROUB = (() => {
const { $, S, app, save, auj, ic, bi, on, box, chev, prof, ecran, fenetre, lid, pos, pick, mele, JOUR, cases, ask, echange, PTS } = EIN, { Game, START, from, to } = Chess, ab = Math.abs, nb = x => +x || 0;
EIN.I.bouc = '<path d="M12 3l7.500 2.800v5.700c0 4.700-3 8-7.500 9.500-4.500-1.500-7.500-4.800-7.500-9.500V5.800z"/>';
EIN.I.ruse = '<path d="M4 3.500l4.800 4.300h6.400L20 3.500l.8 8L12 20.500 3.200 11.500zM8.300 12.500h.01M15.700 12.500h.01M10.700 17.300h2.600"/>';
EIN.I.cado = '<path d="M4.500 11v9h15v-9M3 7.500h18V11H3zM12 7.500V20M12 7.500C8.500 7.500 6.800 6.300 7.200 4.700S11 3.600 12 7.500C13 3.600 16.400 3.100 16.800 4.700S15.500 7.500 12 7.500z"/>';
EIN.I.oeil = EIN.I.oeil || '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>';
const colle = t => t.replace(/ ([:?!;])/g, '\u00a0$1').replace(/[\wÀ-ÿ’]+-[\wÀ-ÿ]+/g, '<span class="inb">$&</span>'), C = COURS.find(c => c.id === 'rb'), G = C.g, N = C.l.length, MAX = 3, lu = i => !!S.les[lid(C, i)], min1 = t => t.charAt(0).toLowerCase() + t.slice(1), fois = n => n === 1 ? 'une fois' : n === 2 ? 'deux fois' : `${n} fois`, nom = i => { const t = C.l[i].t; return /^(Le |La |L’)/.test(t) ? min1(t) : t; };
const R = () => S.rou && typeof S.rou === 'object' ? S.rou : (S.rou = {}), fiche = i => { const x = (R().p || {})[i]; return Array.isArray(x) ? x : [0, 0, 0, 0, 0]; }, dej = i => Math.min(MAX, nb(fiche(i)[1])), su = i => dej(i) >= MAX, ten = i => nb(fiche(i)[4]) === 3;
function noter(i, f) { const r = R(), p = r.p = r.p || {}, x = p[i] = [0, 1, 2, 3, 4].map(k => nb(fiche(i)[k])); f(x); save(); return x; }

/* ---------- Filou ---------- */
function filou(h = 'ruse') {
  const o = ['#ffb066', '#f79244', '#e97527', '#cf5a18', '#a9430f'], b = ['#fffaf1', '#f6e9d6', '#e6d2b8'], n = '#2a140a', P = (d, f) => `<path d="M${d}z" fill="${f}"/>`, L = (d, w = 3.2) => `<path d="M${d}" fill="none" stroke="${n}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, bas = h === 'zut';
  return `<svg class="flo" viewBox="4 2 112 118" aria-hidden="true"><g stroke-linejoin="round">${P('37 92L60 84L83 92L98 120H22', o[2])}${P('60 84L83 92L98 120H60', o[4])}${P('45 91L60 87L75 91L66 112L60 119L54 112', b[1])}${P('60 87L75 91L66 112L60 119', b[2])}${P('34 90L60 97L86 90L88 99L60 107L32 99', '#3f6fd0')}${P('60 97L86 90L88 99L60 107', '#2f55aa')}${P('77 97L93 105L85 119L73 107', '#2f55aa')}${P('77 97L73 107L79 113L88 103', '#3f6fd0')}${P(bas ? '13 34L31 33L22 56' : '17 5L43 29L19 49', o[3])}${P(bas ? '107 34L89 33L98 56' : '103 5L77 29L101 49', o[4])}${bas ? P('17 38L29 37L22 51', n) + P('103 38L91 37L98 51', n) : P('21 14L38 30L22 43', n) + P('99 14L82 30L98 43', n) + P('24 21L36 31L24 40', '#ffd9b8') + P('96 21L84 31L96 40', '#f2c39c')}${P('43 27L60 23L60 70L31 62L15 58L20 42', o[0])}${P('77 27L60 23L60 70L89 62L105 58L100 42', o[2])}${P('60 23L70 44L60 70L50 44', o[1])}${P('43 27L50 44L31 62L20 42', o[1])}${P('77 27L70 44L89 62L100 42', o[3])}${P('8 60L31 56L51 66L60 98L38 87L20 74', b[0])}${P('112 60L89 56L69 66L60 98L82 87L100 74', b[1])}${P('8 60L31 56L38 87L20 74', b[1])}${P('112 60L89 56L82 87L100 74', b[2])}${P('51 66L60 62L69 66L66 84L60 98L54 84', b[0])}${P('60 62L69 66L66 84L60 98', b[1])}${P('52 74L60 71L68 74L60 83', n)}${P('55 75L60 73L61 76L57 77', '#7a5a4c')}${h === 'zut' ? `<circle cx="38" cy="55" r="8.500" fill="#fff"/><circle cx="82" cy="55" r="8.500" fill="#fff"/><circle cx="39" cy="57" r="4.200" fill="${n}"/><circle cx="81" cy="57" r="4.200" fill="${n}"/>${L('27 43L42 37', 3.6)}${L('93 43L78 37', 3.6)}${L('49 91Q54 86 60 90T71 89')}<path d="M103 66c4 6 5 9 1.500 11.500s-7-.5-6-4.500z" fill="#a9d8ff"/>` : h === 'hehe' ? `${L('28 57Q37 46 46 56', 4)}${L('74 56Q83 46 92 57', 4)}${L('27 42L43 38', 3.6)}${L('93 42L77 38', 3.6)}<path d="M44 86Q60 94 76 86Q73 105 60 106Q47 105 44 86z" fill="#7a1d14"/><path d="M50 98Q60 92 70 98Q66 105 60 106Q54 105 50 98z" fill="#ff8f80"/><path d="M47 88L52 90L50 95z" fill="#fff"/><path d="M73 88L68 90L70 95z" fill="#fff"/>` : `<path d="M28 56Q37 45 47 57Q38 63 28 56z" fill="#ffe27a"/><path d="M36 50Q41 55 37 61Q33 55 36 50z" fill="${n}"/>${L('27 56Q37 45 48 58', 3)}${L('74 57Q83 63 93 55', 4)}${L('26 41Q35 33 46 39', 3.8)}${L('76 45L94 43', 3.8)}${L('60 83V88Q68 94 79 86')}${L('60 88Q55 91 51 88')}<path d="M70 90.500L74 90L72.800 95z" fill="#fff" stroke="${n}"/>`}</g></svg>`;
}
function eclair(h, t) { // il passe la tête à côté de l'échiquier, dit deux mots, et s'en va
  const z = $('#ech'), a = document.querySelector('.flz'); if (a) a.remove(); if (!z) return; const d = document.createElement('div'); d.className = 'flz'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = `<b>${colle(t)}</b>${filou(h)}`; const r = z.getBoundingClientRect(), haut = r.top > 130; d.style.left = (haut ? r.right - 98 : r.left - 116) + 'px'; d.style.top = (haut ? r.top - 96 : r.top + r.height * .42) + 'px'; /* au-dessus de l'échiquier ; sur un écran couché, à côté */ document.body.append(d); const V = EIN.vue, t0 = Date.now(), ti = setInterval(() => { if (EIN.vue !== V || Date.now() - t0 > 3300) { clearInterval(ti); d.remove(); } }, 120); /* il s'en va aussi si je change d'écran */
}

/* ---------- La première page d'un piège ---------- */
const cote = s => s.te ? `<i class="cotp te">${ic('ruse')}Tu le tends</i>` : `<i class="cotp">${ic('bouc')}Tu le déjoues</i>`;
const RQ = [['r0', 'Sans risque'], ['r1', 'Un peu risqué'], ['r2', 'Très risqué']], risque = L => `<i class="cotp ${RQ[L.rq][0]}">${RQ[L.rq][1]}</i>`;
const ou = (s, e, L, i) => s.duo ? `Étape ${e + 1} sur ${L.s.length}, ${L.n}` : `${cote(s)}${s.te && (e === L.s.length - 1 || /s’il connaît/.test(s.x)) ? risque(L) : ''}<span>Étape ${e + 1} sur ${L.s.length}</span>`;
const paire = L => L.s[0].duo.map((d, k) => ({ ...d, o: -L.b, c: k ? 'non' : 'sig', i: k ? 'croix' : 'oeil' }));
function duo(c, i, e = 0) {
  const L = c.l[i], s = L.s[e], el = ecran(L.t, '<button class="btn" id="suiv">Continuer</button>', `<p class="info" id="et">${ou(s, e, L, i)}</p>`, 1); EIN.tab = 'cours'; EIN.nav();
  el.className = 'duo2'; el.innerHTML = `<div class="dz"><div class="d2"></div><p class="devise">${colle(L.m)}</p></div>`; REGLES.deux(el.querySelector('.d2'), paire(L)); prof(`<span class="vh">${L.m} </span>${s.x}`, 'pense'); if (window.REPETE) REPETE.consigne('');
  $('#ret').onclick = () => finir(i) || page(); on('suiv', () => EIN.lecon(c, i, e + 1));
}

/* ---------- Le chapitre ---------- */
let ouv = -1; // le groupe ouvert
const image = L => { const d = L.s[0].duo[0]; return { g: new Game(d.f), ori: -L.b, F: d.m.f || [], o: d.m.o || [], q: d.m.q || [] }; };
const marques = i => { const x = fiche(i), d = dej(i), t = nb(x[4]); return d || t || nb(x[2]) ? `<small class="rbm">${d || nb(x[2]) ? `<span class="${d >= MAX ? 'ok' : ''}" title="Déjoué ${d} sur ${MAX}">${ic('bouc')}<span class="vh">Déjoué </span>${d}/${MAX}</span>` : ''}${t ? `<span class="${t === 3 ? 'ok' : ''}" title="Tendu de mémoire">${ic('ruse')}<span class="vh">Tendu </span>${t === 3 ? 2 : 1}/2</span>` : ''}</small>` : ''; };
const carte = (i, x) => `<button class="plc orc rbc ${lu(i) ? 'fait' : ''}" data-rb="${i}"><canvas aria-hidden="true"></canvas><b>${box(lu(i))}<span>${C.l[i].t}</span></b>${x === undefined ? marques(i) : x ? `<small>${x}</small>` : ''}</button>`;
const peindre = z => z.querySelectorAll('[data-rb]').forEach(b => PLANCHE.poser(b.querySelector('canvas'), image(C.l[b.dataset.rb])));
const ecus = () => `<div class="ecus" role="img" aria-label="Tu en déjoues ${C.l.filter((_, i) => su(i)).length} sur ${N} à coup sûr">${C.l.map((_, i) => `<i class="e${dej(i)}">${ic('bouc')}</i>`).join('')}</div>`;
const reste = () => C.l.filter((_, i) => !su(i)).length;
function page(g, dit) {
  RET = null; EIN.show('cours'); EIN.sub = true; scrollTo(0, 0); const nx = C.l.findIndex((_, i) => !lu(i)), f = C.l.filter((_, i) => lu(i)).length, r = reste(), nt = C.l.filter((_, i) => ten(i)).length; if (g !== undefined) ouv = g; else if (ouv < 0 || nx >= 0 && C.l.every((l, i) => l.g !== ouv || lu(i))) ouv = nx < 0 ? 0 : C.l[nx].g;
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>${C.t}</h2></div><div class="prof" style="max-width:760px;margin:4px 0 12px"></div>
<section class="fic"><div class="fip">${filou(r ? 'ruse' : 'zut')}</div><div><h3>Filou le roublard</h3><p>${r ? 'Il les tente contre toi, en vraie partie. Et il ne prévient pas.' : 'Tu connais tous ses tours. Il en perd sa moustache.'}</p>${ecus()}${nb((R().a || [])[0]) ? `<p class="info fia">Ses appâts : ${nb(R().a[1])} évité${nb(R().a[1]) > 1 ? 's' : ''} sur ${nb(R().a[0])}</p>` : ''}</div><button class="btn" id="rbj">Défier Filou</button></section>
<div class="duo rbd"><button class="btn alt" id="rbt">${ic('ruse')}<span>Les tendre de mémoire${nt ? `<small>${nt} sur ${N}</small>` : ''}</span></button><button class="btn alt" id="rbx">${ic('cado')}<span>Cadeau ou piège\u00a0?${nb(R().q) ? `<small>Record : ${nb(R().q)} sur 8</small>` : ''}</span></button></div>${C.l.some((_, i) => marques(i)) ? `<p class="info rbl"><span>${ic('bouc')}Déjoué contre Filou</span><span>${ic('ruse')}Tendu de mémoire</span></p>` : ''}
${G.map(([t, d], k) => { const L = C.l.map((l, i) => i).filter(i => C.l[i].g === k), n = L.filter(lu).length; return `<details name="org" class="org" data-g="${k}" ${k === ouv ? 'open' : ''}><summary><span><h3>${t}</h3><small>${d}, ${n} sur ${L.length}</small></span>${chev}</summary><div class="plg orl">${L.map(i => carte(i).replace('class="plc orc', `class="plc orc ${i === nx ? 'choisi' : ''}`)).join('')}</div></details>`; }).join('')}`;
  prof(dit || (!f ? `<b>${N} pièges, ${N} images.</b> Pour chacun : le signe qui l’annonce, la bonne réponse et pourquoi. Ensuite, c’est toi qui le tends. Commence par celui qui est entouré.` : nx >= 0 ? `Tu en as vu ${f} sur ${N}. Le suivant est entouré. Et Filou t’attend, l’air de rien.` : r ? `Tu les as tous vus. Maintenant, Filou va les essayer sur toi : il lui en reste ${r} dans son sac.` : 'Tu les déjoues tous, et tu sais les tendre. Le roublard, maintenant, c’est toi.'), f ? 'joie' : 'rire');
  peindre(app); $('#ret').onclick = () => EIN.show('cours'); on('rbj', () => jouer()); on('rbt', () => tendre()); on('rbx', () => cadeau()); app.querySelectorAll('[data-rb]').forEach(b => b.onclick = () => EIN.lecon(C, +b.dataset.rb));
  app.querySelectorAll('.org').forEach(d => d.addEventListener('toggle', () => { if (d.open) ouv = +d.dataset.g; }));
}

/* ---------- Depuis une partie : le piège dans une fenêtre, et la leçon si je veux. Ensuite, on revient tout seul à la partie ---------- */
let RET = null; const partieOuverte = () => !!(EIN.jeu && S.partie && !EIN.jeu.fini());
function finir(i, fait) { // fait : la leçon est finie
  const r = RET; if (r && r.i === i) { RET = null; if (r.P && r.P === S.partie) { const v = $('.revp'); if (v) v.remove(); EIN.partie(S.partie); } else page(C.l[i].g); return true; } if (!fait) return false;
  const q = window.PROGRES && PROGRES.bout('les'); if (q) { q[1](); return true; } page(C.l[i].g, `<b>${C.l[i].t}, c’est vu !</b> ${C.l.every((_, k) => lu(k)) ? 'Tu connais les quatorze. À Filou de trembler.' : 'Passe au suivant, tends-le de mémoire, ou va défier Filou.'}`); return true;
}
function voir(i) {
  const L = C.l[i], P = partieOuverte() ? S.partie : null, d = fenetre(colle(L.t), `<div class="d2"></div><p class="devise">${colle(L.m)}</p><p>${L.s[0].x}</p><div class="bcb"><button class="btn" id="orf">${P ? 'Reprendre ma partie' : 'C’est noté'}</button><button class="btn alt" id="ore">La leçon</button></div>`);
  d.classList.add('orw'); REGLES.deux(d.querySelector('.d2'), paire(L)); d.querySelector('#orf').onclick = () => window.lexFermer(); d.querySelector('#ore').onclick = () => { window.lexFermer(); EIN.lecon(C, i, 1); RET = { i, P }; };
}
const suite = i => RET && RET.i === i ? RET.P ? 'Reprendre ma partie' : 'Terminer' : window.QUOTI && QUOTI.en === 'or' ? 'La suite' : 'Terminer';

/* ---------- Reconnaître un piège tendu : par la position, ou, pour le mat du berger, par la menace elle-même ---------- */
const cle = g => g.fen().split(' ').slice(0, 2).join(' '), J = FILS.j, T = FILS.t;
function mate1(g) { return g.moves().find(m => { if (ab(g.b[from(m)]) !== 5) return false; g.make(m); const r = g.over() === 'mat'; g.undo(); return r; }) || 0; } // une dame qui fait mat tout de suite
function menace(g) { // sa dame et son fou visent le pion à côté de mon roi : si je passe mon tour, c'est mat
  const c = g.t, k = c > 0 ? 4 : 116, f = k + 16 * c + 1; if (g.full > 9 || g.b[k] !== c * 6 || g.b[f] !== c || g.check()) return 0; if (!cases(s => g.b[s] === -c * 5).length || !cases(s => g.b[s] === -c * 3).length) return 0;
  const h = new Game(g.fen()); h.t = -c; h.e = -1; const m = mate1(h); return m && to(m) === f ? m : 0;
}
function berger(g) { // Filou au trait : le coup de dame qui menace ce mat, sans qu'on puisse la prendre
  const c = g.t; if (g.full > 6 || g.check()) return ''; const d = cases(s => g.b[s] === c * 5)[0]; if (d === undefined || !cases(s => g.b[s] === c * 3 && (s >> 4) !== (c > 0 ? 0 : 7)).length) return '';
  const L = g.moves().filter(m => from(m) === d && !g.b[to(m)]).filter(m => { g.make(m); const r = !!menace(g) && !g.moves().some(y => to(y) === to(m)); g.undo(); return r; }); return L.length ? g.uci(pick(L)) : '';
}
function vise(g) { // il prépare ce mat : son fou se pose en c4 (ou c5), face au pion à côté de mon roi
  const c = g.t, k = c > 0 ? 116 : 4, f = k - 16 * c + 1, a = c > 0 ? 5 : 117, z = c > 0 ? 50 : 66; if (g.full > 3 || g.b[k] !== -6 * c || g.b[f] !== -c || g.b[f - 16 * c] || g.b[f - 16 * c - 1] === -c || g.check()) return ''; const m = g.moves().find(m => from(m) === a && to(m) === z); if (!m) return ''; g.make(m); const r = g.moves().some(y => to(y) === z); g.undo(); return r ? '' : g.uci(m);
}
const tendu = g => { const t = T[cle(g)]; return t ? t : menace(g) ? [0, ''] : null; }; // le piège qui m'attend ici : [numéro, les réponses qui tombent dedans]
const tombe = (g, t, u) => { if (t[1]) return t[1].split(' ').includes(u); const m = g.find(u); if (!m) return false; g.make(m); const r = !!mate1(g); g.undo(); return r; };

/* ---------- La partie contre Filou ---------- */
const envie = i => { const x = fiche(i), v = R().v || [], w = su(i) ? JOUR() - nb(x[3]) > 12 ? 1.3 : .35 : 3 - dej(i) + (nb(x[2]) && !dej(i) ? 1.5 : 0); return w * (lu(i) ? 1 : .6) * (v[0] === i ? .35 : v[1] === i ? .6 : 1); }; // il insiste là où je tombe encore, et il ne se répète pas
const tirer = L => { let r = Math.random() * L.reduce((t, x) => t + x[2], 0); for (const x of L) if ((r -= x[2]) < 0) return x; return L[L.length - 1]; };
function livre(P) { // '!' : son meilleur coup, il connaît la punition par cœur ; '' : il joue à mon niveau
  const X = P.fil, n = P.u.length; if (X.f > 0) { X.f--; return '!'; } if (P.start !== START || n > 22) return ''; const g = pos(P, n)[0], L = (J[cle(g)] || []).filter(([i, u]) => C.l[i].b === g.t && g.find(u)).map(([i, u]) => [i, u, envie(i) * (X.s === i ? 6 : 1)]), b = berger(g), v = !b && vise(g); if (b) L.push([0, b, envie(0) * (X.s === 0 ? 6 : 1)]); else if (v && !L.some(x => x[0] === 0)) L.push([0, v, envie(0) * .7]);
  const K = window.FILOU_SEUL === undefined ? L : L.filter(x => x[0] === window.FILOU_SEUL); /* mes essais : un seul piège */ if (!K.length) return ''; if (window.FILOU_SEUL === undefined) K.push([-1, '', .7]); const x = tirer(K); if (n > 1 && x[0] >= 0) X.s = x[0]; return x[1];
}
/* L'appât : une pièce qui a l'air gratuite, et qui ne l'est pas. Parmi ses bons coups, celui qui me laisse le plus beau cadeau empoisonné */
const chance = v => 1 / (1 + 10 ** (-Math.max(-3000, Math.min(3000, v)) / 400));
function tentations(g) { // à mon tour : [la prise, la pièce], ce que je pourrais ramasser, à première vue
  const M = new Map(); for (const y of g.moves()) { const z = to(y), q = ab(g.b[z]), e = ab(g.b[from(y)]); if (!q || q > 5 || Chess.promo(y)) continue; g.make(y); const r = echange(g, z); g.undo(); if (PTS[q] - r < (q > 1 ? 2 : 1)) continue; const x = M.get(z); if (!x || PTS[e] < PTS[x[2]]) M.set(z, [y, q, e]); } return [...M.values()];
}
async function appat(P, ok) { // rend son coup, ou ''. ok : la partie en est toujours là
  const X = P.fil, n = P.u.length; delete X.a; if (X.f > 0 || X.p !== undefined || n < 5 || window.FILOU_SEUL >= 0 || X.da !== undefined && n - X.da < 4 || Math.random() < .1) return ''; const g = pos(P, n)[0]; if (g.check() || cases(s => ab(g.b[s]) > 1).length < 8) return '';
  const L = (await ask(P, { ms: 480, multi: 12, pv: 1 })).list, K = []; if (!ok() || !L.length || ab(L[0].v) > 29000) return ''; const b = chance(L[0].v);
  for (const x of L) { const cout = b - chance(x.v), m = cout > .14 ? 0 : g.find(x.uci); if (!m) continue; g.make(m); const T0 = g.over() ? [] : tentations(g), h = Math.max(0, ...T0.map(y => PTS[y[1]])); for (const [y, q] of T0) if (PTS[q] === h) K.push({ m: x.uci, y: g.uci(y), q, z: to(y), s: PTS[q] - 30 * cout }); g.undo(); }
  let B = null; for (const k of K.sort((x, y) => y.s - x.s).slice(0, 6)) {
    const U = [...P.u, k.m], h = pos({ start: P.start, u: [...U, k.y] }, n + 2)[0]; if (h.over()) continue; const A = (await ask({ start: P.start, u: U }, { ms: 170, pv: 1 })).list[0]; if (!ok()) return ''; const Z = (await ask({ start: P.start, u: [...U, k.y] }, { ms: 200, pv: 1 })).list[0]; if (!ok()) return ''; if (!A || !Z) continue;
    const v = -Z.v, d = chance(A.v) - chance(v); if (d < .23 || v > -80) continue; const s = d + PTS[k.q] * .03; if (!B || s > B.s) B = { s, m: k.m, a: { n: n + 1, u: k.y, l: [k.y, ...(Z.pv || [Z.uci]).slice(0, 6)], v, z: k.z, q: k.q } }; if (d > .4) break;
  }
  if (!B) return ''; X.a = B.a; X.da = n; return B.m;
}
const couleur = () => { const w = c => C.l.reduce((t, l, i) => t + (l.b === -c ? envie(i) : 0), 0), d = R().c; return Math.random() < .7 && d ? -d : Math.random() * (w(1) + w(-1)) < w(1) ? 1 : -1; };
function jouer(c) {
  const r = R(); c = c || couleur(); r.n = nb(r.n) + 1; r.c = c; save();
  EIN.partie({ start: START, u: [], c, elo: EIN.conseil(), ev: {}, fil: { l: [] }, titre: 'Filou', mot: `<b>Filou s’assoit en face, l’air innocent.</b> ${pick(['Méfie-toi de ses cadeaux.', 'Quand il te donne quelque chose, demande-toi pourquoi.', 'Il sourit déjà. Regarde bien ce qu’il vise.'])} ${c > 0 ? 'Tu as les Blancs : à toi.' : 'Il a les Blancs : il commence.'}` });
}
let ICIP = null; // la partie en cours contre Filou, et le dernier piège où je suis tombé
const cache = (P, n) => !!P.fil && (!!P.fil.a && P.fil.a.n === n || !!tendu(pos(P, n)[0])); // son coup vient de tendre un piège : on ne dit rien sur ce coup avant ma réponse
const nomme = (P, n, t) => { t = t.replace('le cavalier en', 'son cavalier en'); return window.PHR ? PHR.t(t, { f: pos(P, n)[0].fen(), u: '', c: P.c }) : t; }; // le nom du piège, montré dans la position où il était tendu : ce cavalier est le sien, pas un des miens
const chute = (P, n) => { const l = P.fil.l[P.fil.l.length - 1]; return !!l && l[1] === n && l[2] === 't'; };
function juge(P, n, e) { // après mon coup : ce qu'il y a à dire du piège
  const X = P.fil, h = pos(P, n)[0], t = tendu(h), u = P.u[n], a = P.ev[n - 1]; if (a) delete a.ch; if (X.a && X.a.n === n) { const q = mordu(P, n, e, X.a); if (q || !t) return q; } const deja = i => X.l.some(x => x[0] === i); let i = -1, r = '';
  if (t && tombe(h, t, u)) { i = t[0]; r = 't'; } else if (t) { const g = pos(P, n + 1)[0], encore = !g.over() && ((J[cle(g)] || []).some(x => x[0] === t[0] && g.find(x[1])) || t[0] === 0 && !!berger(g)); if (encore && e.d < .15) { X.p = t[0]; return ''; } i = t[0]; r = e.d < .15 ? 'd' : 'a'; } else if (X.p !== undefined) { i = X.p; r = 'd'; } else return '';
  delete X.p; const revu = X.re !== undefined; delete X.re; if (r === 't') X.f = 9;
  if (!deja(i)) { const v = R().v = [i, ...(R().v || []).filter(x => x !== i)].slice(0, 3); noter(i, x => { x[0]++; x[3] = JOUR(); if (r === 't') { x[1] = 0; x[2]++; } else if (r === 'd') x[1] = Math.min(MAX, x[1] + 1); }); } X.l.push([i, n, r]); ICIP = { P, i, n, r };
  if (r === 't') { eclair('hehe', pick(['Hé hé !', 'Merci !', 'Miam !'])); return `${nomme(P, n, `<b>Aïe, c’était ${nom(i)} !</b>`)} Regarde ce que Filou prépare. ${bout('fre', 'redo', 'Rejouer ce moment')}${bout('fle', 'cours', 'La leçon', i)}<br>`; }
  if (r === 'a') return `${nomme(P, n, `<b>Tu évites ${nom(i)}.</b>`)} Mais ton coup a un autre défaut.<br>`;
  eclair('zut', pick(['Zut !', 'Raté…', 'Il connaît !'])); const d = dej(i); return `${nomme(P, n, `<b>Bien vu ! C’était ${nom(i)}.</b>`)} ${revu ? 'Cette fois, il ne t’a pas eu.' : d >= MAX ? 'Trois fois de suite : ce tour-là, Filou peut le ranger.' : `Déjoué ${fois(d)} sur ${MAX === 3 ? 'trois' : MAX}.`} ${bout('fle', 'cours', 'La leçon', i)}<br>`;
}
function mordu(P, n, e, A) { // l'appât : pris, ou laissé
  const X = P.fil, u = P.u[n], pris = u === A.u || u.slice(2, 4) === A.u.slice(2, 4) && e.d >= .2, r = pris ? 't' : e.d < .15 ? 'd' : '', revu = X.re !== undefined; delete X.a; delete X.re; if (!r) return ''; X.l.push([-1, n, r]); if (pris) X.f = 5; ICIP = { P, i: -1, n, r, A }; if (!revu) { const a = R().a = [0, 1, 2].map(k => nb((R().a || [])[k])); a[0]++; a[pris ? 2 : 1]++; save(); }
  const f = A.q > 3, q = `${f ? 'sa' : 'son'} ${NOMP[A.q]} ${Chess.name(A.z)}`, dit = x => window.PHR ? PHR.t(x, { f: pos(P, n)[0].fen(), u: '', c: P.c }) : x; /* la position d'avant : sa pièce y est encore, on l'entoure */ eclair(pris ? 'hehe' : 'zut', pris ? pick(['Hé hé !', 'Miam !', 'Merci !']) : pick(['Zut !', 'Raté…', 'Pas mordu ?']));
  return pris ? `<b>Aïe, c’était un appât !</b> ${dit(`Filou t’avait laissé ${q} exprès.`)} ${bout('fre', 'redo', 'Rejouer ce moment')}${bout('fpi', 'film', 'Le piège')}<br>` : `<b>${revu ? 'Cette fois, tu n’as pas mordu !' : 'Bien vu, tu n’as pas mordu !'}</b> ${dit(`${EIN.cap0(q)} avait l’air ${f ? 'gratuite' : 'gratuit'} : c’était un appât.`)} ${bout('fpi', 'film', 'Le piège')}<br>`;
}
function film() { const x = ICIP, e = $('#ech'); if (!x || !x.A || !e || !e.board || !EIN.jeu || EIN.jeu.partie !== x.P) return; SUITE.film(e.board, pos(x.P, x.n)[0].fen(), x.A.l, { c: x.P.c, faute: 1, v: x.A.v }); } // ce qui arrivait, si je prenais
const bout = (k, i, t, n) => `<button class="exq fbo" type="button" data-${k}="${n === undefined ? 1 : n}">${ic(i)}${t}</button>`;
function rejouer() { // juste avant ma réponse, son piège est encore là
  const x = ICIP; if (!x || !EIN.jeu || !EIN.jeu.couper || EIN.jeu.partie !== x.P) return; const X = x.P.fil; X.f = 0; X.re = x.n; delete X.p; if (x.A) X.a = { ...x.A }; else X.s = x.i; EIN.jeu.couper(x.n); if (x.A) return prof(`<b>Nous revoilà juste avant.</b> Filou te laisse quelque chose. Avant de prendre, demande-toi pourquoi. Qu’est-ce que tu joues, cette fois ?`, 'pense'); prof(`<b>Nous revoilà juste avant.</b> Le signe : ${min1(C.l[x.i].s[0].duo[0].t).replace(/([^.])$/, '$1.')} Qu’est-ce que tu joues, cette fois ?`, 'pense');
}
document.addEventListener('click', e => { const a = e.target.closest('[data-fre]'), b = e.target.closest('[data-fle]'); if (a) rejouer(); else if (b) voir(+b.dataset.fle); else if (e.target.closest('[data-fpi]')) film(); });
/* Fin de partie : r = 1 gagné, .5 nulle, 0 perdu. Rend ce qu'il faut dire, et le bouton qui suit */
function fin(P, r) {
  for (const k in P.ev) delete P.ev[k].ch;
  const X = P.fil, l = X.l[X.l.length - 1], p = l && l[2] === 't' && !r && P.u.length - l[1] < 26, ev = X.l.filter(x => x[2] === 'd').length; if (p && !(ICIP && ICIP.P === P && ICIP.n === l[1])) ICIP = { P, i: l[0], n: l[1], r: 't' };
  if (p) return { t: `${nomme(P, l[1], `<b>Filou t’a eu avec ${l[0] < 0 ? 'un appât' : nom(l[0])}.</b>`)} Rejoue ce moment : la deuxième fois, on s’en souvient.`, b: 'Rejouer ce moment', f: rejouer, x: ['Une autre contre Filou', () => jouer()] };
  return { t: r === 1 ? `<b>Filou s’incline${ev ? ', et ses pièges n’ont rien donné' : ''}.</b> ${reste() ? `Il lui reste ${reste()} tours dans son sac.` : 'Son sac est vide.'}` : r ? 'Filou repart avec la moitié du point, et un sourire en coin.' : `<b>Filou gagne cette fois.</b> ${ev ? 'Mais son piège, tu l’as vu. C’est la suite qu’il faut travailler.' : 'Regarde tes moments clés, juste en dessous.'}`, b: 'Une autre contre Filou', f: () => jouer() };
}
const styl = { prise: 25, echec: 25, roi: 10 };

/* ---------- Le tendre de mémoire : je joue chaque coup, l'autre tombe dedans… ou pas ---------- */
const DER = {}; let der = -1;
function tendre(i) {
  const L0 = C.l.map((_, k) => k), V = L0.filter(lu), K = (V.length ? V : [0]).filter((k, _, a) => k !== der || a.length < 2); if (i === undefined) i = K.map(k => [k, (ten(k) ? 9 : nb(fiche(k)[4]) ? 1 : 0) + Math.random()]).sort((a, b) => a[1] - b[1])[0][0];
  der = i; const L = C.l[i], b = nb(fiche(i)[4]), k = b === 1 ? 1 : b === 2 ? 0 : DER[i] === undefined ? +(Math.random() < .5) : 1 - DER[i], [f, l, ok] = L.ten[k], A = L.ten[0][1], Z = L.ten[1][1], d = A.findIndex((u, n) => u !== Z[n]); DER[i] = k; // d : le coup où tout se joue
  const c = { id: 'rbt', t: L.t, l: [{ t: L.t, s: [{ f, te: 1, x: `<b>C’est toi, le roublard.</b> Tu as les ${L.b > 0 ? 'Blancs' : 'Noirs'}. Tends ce piège, de mémoire. Il tombera dedans… ou pas.`, q: l.length > 1 && f !== START ? 'Que réponds-tu ?' : 'Ton premier coup ?', l, ok, dit: { [d]: k ? '<b>Il connaît la réponse !</b> Garde ton calme, et continue.' : '<b>Il est tombé dedans !</b> À toi de finir.' } }] }], bt: () => 'Un autre', ret: () => page(L.g), fin: () => tendre(), fait: err => { auj().p = nb(auj().p) + 1; save(); if (!err) noter(i, x => { x[4] |= k ? 2 : 1; }); }, et: `${cote({ te: 1 })}<span>De mémoire</span>` };
  EIN.lecon(c, 0, 0);
}

/* ---------- Dans mes parties : les pièges que j'ai rencontrés, et ceux que j'ai tendus ---------- */
function lire(P) { // [{ i : le piège, n : le coup de réponse, moi : c'est moi qui répondais, t : tombé dedans }], un par piège
  if (P.start !== START || !P.u) return []; const M = new Map(), g = new Game(); for (let n = 0; n < P.u.length && n < 26; n++) { const m = g.find(P.u[n]); if (!m) break; const t = tendu(g); if (t) { const x = M.get(t[0]), y = { i: t[0], n, moi: g.t === P.c, t: tombe(g, t, P.u[n]) }; if (!x || !x.t) M.set(t[0], y); } g.make(m); } return [...M.values()];
}
const LU = new WeakMap(), lire1 = P => { const k = P.u.length, x = LU.get(P); if (x && x[0] === k) return x[1]; let L = []; try { L = lire(P); } catch (e) {} LU.set(P, [k, L]); return L; };
const mot = (P, n) => { if (P.fil && !P.res && chute(P, n)) return ' '; /* contre Filou, le piège est déjà nommé en haut de la bulle : pas d'autre bouton */ const x = lire1(P).find(y => y.n === n && y.t && y.moi); return x && !(P.fil && !P.res) ? `<br><b>Coup de roublard :</b> ${nomme(P, n, `${nom(x.i)}.`)} ${bout('fle', 'ruse', 'Le revoir', x.i)}` : ''; }; // sous une de mes erreurs : c'était un piège connu
const bilan = P => { const L = lire1(P).filter(x => !P.obs); return L.length ? `<details class="orb" open><summary><span><h3>Coups de roublard</h3><small>${L.length > 1 ? 'Ceux de cette partie' : 'Celui de cette partie'}, touche pour revoir</small></span>${chev}</summary><div class="plg plfa">${L.map(x => carte(x.i, x.moi ? x.t ? 'Tu es tombé dedans' : 'Tu l’as déjoué !' : x.t ? 'Tu l’as tendu, il est tombé dedans !' : 'Tu l’as tendu, il connaissait')).join('')}</div></details>` : ''; };
const montrer = z => { peindre(z); z.querySelectorAll('[data-rb]').forEach(b => b.onclick = e => { e.stopPropagation(); voir(+b.dataset.rb); }); };

/* ---------- Cadeau ou piège ? Il laisse une pièce : je la prends, ou je me méfie ---------- */
const NOMP = ['', 'pion', 'cavalier', 'fou', 'tour', 'dame'], VUS = new Set();
function cadeau() {
  const n = 8, tir = p => { const L = CADEAUX.filter(x => +x[2] === p); let A = L.filter(x => !VUS.has(x[0])); if (A.length < n) { L.forEach(x => VUS.delete(x[0])); A = L; } return mele(A); }, a = 3 + Math.floor(Math.random() * 3), Q = mele([...tir(1).slice(0, a), ...tir(0).slice(0, n - a)]); let i = 0, bon = 0; EIN.tab = 'cours'; EIN.nav();
  const suite = () => {
    if (i >= Q.length) return bilanC(bon, n); const [f, u, p, l, vj, bl, bv] = Q[i++], g = new Game(f), c = g.t, m = g.find(u), z = to(m), a0 = from(m), q = ab(g.b[z]), e = ab(g.b[a0]); VUS.add(f); let fini = false;
    const el = ecran('Cadeau ou piège ?', `${bi('idee', 'idea', 'Un indice')}<button class="btn cdc" id="cdo">${ic('cado')}Cadeau</button><button class="btn cdc" id="cdn">${ic('ruse')}Piège</button>`, `<div class="pq" id="exp"></div><p class="info" id="et">Question ${i} sur ${n}, ${bon} bonne${bon > 1 ? 's' : ''} réponse${bon > 1 ? 's' : ''}</p>`), nq = `${NOMP[q]} ${Chess.name(z)}`, ne = `${NOMP[e] || 'roi'} ${Chess.name(a0)}`;
    const B = new EIN.Board(el, { ori: c, can: () => false, play() {}, tap: EIN.suivre ? EIN.suivre(() => fini) : undefined }), poser = () => { B.marks = { s: { o: [[z, 0], [a0, 1]], f: [[a0, z, 0, 0, 'att']], x: [], q: [] } }; B.set(g); };
    poser(); prof(PHR.t(`${q === 5 || q === 4 ? 'Sa' : 'Son'} ${nq} est à prendre avec ${e === 5 || e === 4 ? 'ta' : 'ton'} ${ne}. <b>Cadeau, ou piège ?</b>`, { f, u, c }), 'pense'); if (window.REPETE) REPETE.consigne('');
    const rep = oui => {
      if (fini) return; fini = true; const ok = oui === !p; if (ok) bon++; auj().p = nb(auj().p) + 1; save(); const b = $('#cdo'); $('#cdn').hidden = $('#idee').hidden = true; b.className = 'btn'; b.textContent = i < n ? 'Suivant' : 'Mon score'; b.onclick = suite; $('#et').textContent = `Question ${i} sur ${n}, ${bon} bonne${bon > 1 ? 's' : ''} réponse${bon > 1 ? 's' : ''}`;
      const tete = p ? ok ? '<b>Bien vu, c’était un piège !</b>' : '<b>Aïe, c’était un piège.</b>' : ok ? '<b>Oui, c’était un vrai cadeau !</b>' : '<b>Tu pouvais le prendre : c’était un vrai cadeau.</b>', K = { c, vj, b: p ? bl : [u], bv: p ? bv : vj, faute: p, peut: 1 }; let t = '';
      try { t = SUITE.deux(...SUITE.parts(f, u, l.slice(1), K), { f, u, l: l.slice(1), ...K }); } catch (y) {} prof(`${tete} ${t}`, ok ? 'joie' : 'doux'); SUITE.poser($('#exp'), SUITE.bouton(B, f, l, { c, faute: p, v: vj, fin: 'J’ai compris' }));
    };
    on('cdo', () => rep(true)); on('cdn', () => rep(false)); on('idee', () => { prof(PHR.t(`Trois questions. Pourquoi ${q === 5 || q === 4 ? 'cette' : 'ce'} ${NOMP[q]} est-${q === 5 || q === 4 ? 'elle' : 'il'} là ? Si ${e === 5 || e === 4 ? 'ta' : 'ton'} ${ne} part, qu’est-ce ${e === 5 || e === 4 ? 'qu’elle' : 'qu’il'} ne garde plus ? Et après, quel échec peut-il te faire ?`, { f, u: '', c }), 'pense'); }); $('#ret').onclick = () => page();
  }; suite();
}
function bilanC(b, n) {
  const r = R(), rec = b > nb(r.q), ok = b >= 7; if (rec) r.q = b; if (ok) S.exam.rb = 1; save(); EIN.show('cours'); EIN.sub = true;
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Cadeau ou piège ?</h2></div><div class="prof" style="max-width:560px"></div><section class="fic cdf"><div class="fip">${filou(b > 5 ? 'zut' : 'hehe')}</div><div><p class="cdb"><b>${b}</b> sur ${n}</p><p>${rec && b ? 'Ton record !' : `Ton record : ${nb(r.q)} sur ${n}.`}</p></div></section><button class="btn" id="cde" style="width:100%;max-width:560px">Encore huit</button><p style="margin-top:10px"><button class="btn alt" id="cdr" style="width:100%;max-width:560px">Les coups de roublard</button></p>`;
  prof(b === n ? '<b>Huit sur huit !</b> Filou ne sait plus quoi inventer.' : ok ? '<b>Très bien !</b> Tu sais quand prendre, et quand te méfier.' : b > 4 ? 'Pas mal. Avant de prendre, imagine toujours son coup suivant.' : 'Filou se régale. Recommence : la question à te poser, c’est « pourquoi me donne-t-il ça ? »', b > 4 ? 'joie' : 'doux'); $('#ret').onclick = $('#cdr').onclick = () => page(); on('cde', cadeau); if (b === n && window.QUOTI) setTimeout(QUOTI.pluie, 250);
}

/* ---------- Les entrées ---------- */
const sous = () => { const r = reste(), f = C.l.filter((_, i) => lu(i)).length; return f ? `Les voir, les déjouer, les tendre. ${f} sur ${N}` : 'Les pièges courants : les déjouer, et les tendre'; };
const entree = () => `<button class="rgca oren" id="rben">${ic('ruse')}<span><b>${C.t}</b><small>${sous()}</small></span>${ic('next')}</button>`;
const defi = () => `<button class="rgca fica" id="filj"><span class="por">${filou()}</span><span><b>Filou le roublard</b><small>${R().n ? reste() ? `Encore ${reste()} tours dans son sac` : 'Tu connais tous ses tours' : 'Il tente ses pièges sans prévenir'}</small></span>${ic('next')}</button>`;
const cartej = () => `<button class="carte alt filc" id="filj"><span class="por">${filou()}</span><span><b>Filou le roublard</b><small>Une vraie partie à ton niveau. Il glisse ses pièges et ses appâts sans prévenir : vois-les venir</small></span></button>`;
return { duo, page, entree, defi, cartej, voir, finir, suite, ou, jouer, livre, cache, chute, juge, fin, styl, tendre, lire, mot, bilan, montrer, cadeau, filou, image, su, nom, tendu, berger, menace, fiche, reste, rejouer, appat, vise, C };
})();
