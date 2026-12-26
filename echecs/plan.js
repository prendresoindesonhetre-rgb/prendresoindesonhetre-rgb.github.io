/* Le plan du coach, expliqué de A à Z : le but, pourquoi, comment (coup par coup, avec ses réponses probables), et à quoi faire attention.
   Chaque carte a sa phrase, sa position et son dessin : pièces entourées, chemins, cases à surveiller. */
window.PLAN = (() => {
const { Game, from, to, flag, name, sqOf } = Chess, { cases, cap0, liste, PTS } = EIN, { attq, mobi, inventaire, total } = EIN.outils, { TON, SON } = SUITE, { av, maison, autour, passe } = SEANCE.aides;
const COL = 'abcdefgh', pl = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`, elle = p => p === 4 || p === 5, ty = (g, s) => Math.abs(g.b[s]), mien = (g, s) => `${TON[ty(g, s)]} ${name(s)}`, sien = (g, s) => `${SON[ty(g, s)]} ${name(s)}`, lui = (g, s, c) => g.b[s] * c > 0 ? mien(g, s) : sien(g, s);
const D = (o = [], f = [], x = [], g) => g ? { o, f, x, g } : { o, f, x }, ronds = (L, c) => L.map(s => [s, c]), uniq = L => [...new Set(L)], ok = s => !(s & 136), SAUT = [33, 31, 18, 14, -33, -31, -18, -14];
const vers = (L, z, c) => L.map(s => [s, z, c, 0]), roi = (g, c) => g.k[c > 0 ? 0 : 1];
const loin = (g, s, d) => { let q = s + d, z = -1; while (ok(q)) { z = q; if (g.b[q]) break; q += d; } return z; }; // jusqu'où une pièce voit dans cette direction
/* Mes pièces que rien ne protège : ce sont elles qu'il visera d'abord */
const nues = (g, c) => cases(s => { const p = g.b[s] * c; return p > 0 && p < 6 && !g.att(s, c) && (p < 4 || g.att(s, -c)) && (p > 1 || av(c, s) > 1); }).sort((a, b) => ty(g, b) - ty(g, a)).slice(0, 3);
function plus(g, c, t, s) { t = t.trim(); const N = nues(g, c).filter(q => !s.o.some(x => x[0] === q)); if (!N.length || t.length > 175) return [t, s]; return [`${t} En ce moment, rien ne protège ${liste(N.map(q => mien(g, q)))}.`, { ...s, o: [...s.o, ...ronds(N, 0)] }]; }

/* Une fiche par plan. o : { g, c, x : le plan, H : mes coups de la meilleure suite { a, z, p, u : les coups joués jusque-là, f, cap, g } } → but, pourquoi, attention : [phrase, dessin, coups déjà joués] */
const FICHE = {
  centre({ g, c }) {
    const C4 = ['d4', 'e4', 'd5', 'e5'].map(sqOf), P = C4.filter(s => g.b[s] === c), h = sqOf(c > 0 ? 'e4' : 'e5'), p = P[0], G = p === undefined ? [] : attq(g, p, c);
    return { but: [`Le centre, ce sont les quatre cases entourées. ${P.length ? `Tu y as déjà ${liste(P.map(s => mien(g, s)))} : garde${P.length > 1 ? '-les' : '-le'}, et place tes pièces autour.` : 'Tu veux y mettre un pion, puis placer tes pièces autour.'}`, D(ronds(C4, 0))],
      pq: [`Du milieu, une pièce va partout. Un cavalier en ${name(h)} atteint huit cases, suis les flèches. Au bord, il n’en aurait que trois ou quatre. Et si le centre est à toi, ses pièces manquent de place.`, D([[h, 0]], SAUT.map(d => h + d).filter(ok).map(q => [h, q, 1, 0, 'coup']), [], g.b[h] ? 0 : [[h, 2 * c]])],
      att: p === undefined ? ['Un pion au centre est une cible. Avant de l’avancer, vérifie qu’une de tes pièces le protégera là où il arrive.', D(ronds(C4, 0))] : G.length ? [`Ton pion ${name(p)} est une cible. Aujourd’hui, ${liste(G.slice(0, 2).map(s => mien(g, s)))} le protège${G.length > 1 ? 'nt' : ''}. Si tu déplaces ${G.length > 1 ? 'une de ces pièces' : 'cette pièce'}, regarde d’abord s’il tient encore.`, D([[p, 1], ...ronds(G.slice(0, 2), 1)], vers(G.slice(0, 2), p, 1))] : [`Ton pion ${name(p)} est une cible, et rien ne le protège pour l’instant. Dès qu’il l’attaque, défends-le avec une pièce ou un autre pion.`, D([[p, 1]])] };
  },
  sortir({ g, c, x }) {
    const M = maison(g, c), L = maison(g, -c), nm = 4 - M.length, nl = 4 - L.length, q = cases(s => g.b[s] === 5 * c)[0], chez = q !== undefined && av(c, q) === 0, roque = /roquer/.test(x.t), dehors = k => cases(s => (g.b[s] * k === 2 || g.b[s] * k === 3) && !maison(g, k).includes(s)), A = q === undefined ? [] : attq(g, q, -c), L23 = cases(s => g.b[s] * c === -2 || g.b[s] * c === -3), loin = [[2, 'cavalier'], [3, 'fou']].map(([t, n]) => [L23.filter(s => Math.abs(g.b[s]) === t), n]).filter(([K]) => K.length).map(([K, n]) => K.length > 1 ? `de ses ${n}s` : `de son ${n} ${name(K[0])}`).join(' et '), nat = s => (g.b[s] * c === 2 ? [s + 16 * c * 2 + ((s & 7) === 1 ? 1 : -1)] : []).filter(z => ok(z) && !g.b[z]);
    return { but: [`${M.length > 1 ? 'Les pièces entourées dorment encore à la maison. Tu vas les sortir une par une' : `${cap0(mien(g, M[0]))} dort encore à la maison. Tu vas le sortir`}${roque ? ', puis cacher ton roi avec le roque' : ''}.`, D(ronds(M, 1))],
      pq: [`Une pièce qui dort n’attaque rien et ne protège rien. ${nl > nm ? `Il en a déjà sorti ${nl}, toi ${nm || 'aucune'} : il se bat avec plus de pièces que toi.` : nl < nm ? `Tu en as sorti ${nm}, lui ${nl || 'aucune'} : garde cette avance, elle te permet d’attaquer le premier.` : 'Le premier qui les a toutes sorties attaque le premier.'}`, nm + nl ? D([...ronds(dehors(c), 1), ...ronds(dehors(-c), -1)]) : D(ronds(M, 1), M.flatMap(s => nat(s).map(z => [s, z, 1, 1])))],
      att: [`Ne joue pas deux fois la même pièce : pendant ce temps, les autres dorment. ${q === undefined ? '' : chez ? 'Et laisse ta dame à la maison pour l’instant : il l’attaquerait en sortant ses pièces, et tu perdrais des coups à la sauver.' : `Et ${loin ? `garde ta dame loin ${loin}` : 'ne promène pas ta dame'} : chaque fois qu’il l’attaque, tu perds un coup.`}`, D(q === undefined ? [] : [[q, 1], ...ronds(chez ? A : [...new Set([...A, ...L23])], -1)], q === undefined ? [] : vers(A, q, -1))] };
  },
  roque({ g, c, H }) {
    const r = roi(g, c), x = H.find(y => y.f === 2), gd = x ? x.z < x.a : false, t = r + (gd ? -4 : 3), mur = (gd ? [-4, -3, -2] : [1, 2, 3]).map(d => r + d + 16 * c).filter(s => ok(s) && g.b[s] === c), viseurs = cases(s => g.b[s] * c < 0 && [3, 4, 5].includes(ty(g, s)) && SIGNES.voit(g, s, r) > 0);
    return { but: [`Ton roi va se cacher dans le coin${mur.length > 1 ? ', et tes pions lui font un mur' : ''}. Et ta tour ${name(t)} saute à côté de lui : elle entre en jeu. Deux bons coups en un seul.`, D([[r, 1], [t, 1], ...(mur.length > 1 ? mur.map(s => [s, 1]) : [])], [[r, r + (gd ? -2 : 2), 1, 0, 'coup'], [t, r + (gd ? -1 : 1), 1, 1]], [], [[r + (gd ? -2 : 2), 6 * c], [r + (gd ? -1 : 1), 4 * c]])],
      pq: [`Au milieu, les colonnes s’ouvrent vite, et ton roi devient une cible pour ses tours, sa dame et ses fous. ${viseurs.length ? `${cap0(liste(viseurs.map(s => sien(g, s))))} ${viseurs.length > 1 ? 'regardent' : 'regarde'} déjà vers lui. ` : ''}Dans le coin, tes pions font un mur.`, D([[r, 1], ...ronds(mur, 1), ...ronds(viseurs, -1)], vers(viseurs, r, -1))],
      att: [`Une fois roqué, ne touche plus aux pions entourés sans une bonne raison : chaque pion avancé ouvre une porte vers ton roi.`, D(ronds(mur, 1))] };
  },
  roi({ g, c, H }) {
    const k = roi(g, -c), A = uniq(autour(k).flatMap(q => attq(g, q, c))).filter(s => ty(g, s) < 6), F = uniq(autour(k).flatMap(q => attq(g, q, -c))).filter(s => ty(g, s) < 6), T = [-1, 0, 1].map(d => k - 16 * c + d).filter(s => ok(s) && g.b[s] !== -c), milieu = (k & 7) > 2 && (k & 7) < 5;
    return { but: [`Son roi est en ${name(k)}. Tu vas tourner tes pièces vers lui, une par une, et chercher les échecs.`, D([[k, -1]], H.filter(x => x.p !== 6).slice(0, 2).map(x => [x.o, x.z, 1, 1]))],
      pq: [`${milieu ? 'Il est resté au milieu, sans vrai mur devant lui.' : 'Les cases entourées devant lui n’ont plus de pion : tes pièces peuvent y entrer.'} Et un roi attaqué ne fait plus que se défendre, avec toutes ses pièces autour de lui.`, D([[k, -1], ...ronds(T, 0)])],
      att: [`Compte avant d’attaquer. De ton côté, ${A.length ? pl(A.length, 'pièce') : 'aucune pièce'} ${A.length > 1 ? 'visent' : 'ne vise'.slice(A.length ? 3 : 0)} les cases autour de lui. Du sien, ${F.length ? pl(F.length, 'pièce') : 'aucune'} ${F.length > 1 ? 'les gardent' : F.length ? 'les garde' : 'ne les garde'}. Il te faut plus d’attaquants que de défenseurs.`, D([[k, -1], ...ronds(A, 1), ...ronds(F, -1)])] };
  },
  troc({ g, c, H }) {
    const a = total(inventaire(g, c)), b = total(inventaire(g, -c)), x = H.find(y => y.cap > 1 && y.pris) || H.find(y => y.cap > 1), P = cases(s => g.b[s] === c && passe(g, c, s));
    return { but: [`Tu as ${a} points sur l’échiquier, lui ${b}. Échange tes pièces contre les siennes : une tour contre une tour, un cavalier contre un cavalier.`, x ? D([[x.o, 1], ...(g.b[x.z] * c < 0 ? [[x.z, -1]] : [])], [[x.o, x.z, 1, 1]]) : D()],
      pq: [`Moins il reste de pièces, plus tes ${a - b} points d’avance pèsent lourd. Et il aura moins de pièces pour te surprendre ou attaquer ton roi.`, D(ronds(cases(s => g.b[s] * c < -1 && ty(g, s) < 6), -1))],
      att: [`Échange les pièces, mais garde tes pions : à la fin, c’est l’un d’eux qui deviendra dame${P.length ? `, sûrement ${mien(g, P[0])}` : ''}. Et avant chaque échange, vérifie que tu reprends bien.`, D(ronds(P.length ? P : cases(s => g.b[s] === c), 1))] };
  },
  pion({ g, c, x }) {
    const p = cases(s => g.b[s] === c && (s & 7) === x.s && passe(g, c, s)).sort((a, b) => av(c, b) - av(c, a))[0], z = (c > 0 ? 112 : 0) + x.s, n = 7 - av(c, p), d = p + 16 * c, A = attq(g, d, -c), P = attq(g, d, c).filter(s => s !== p);
    return { but: [`Ton pion ${name(p)} est « passé » : plus aucun de ses pions ne peut l’arrêter, ni devant lui, ni à côté. Tu vas l’emmener jusqu’en ${name(z)}.`, D([[p, 1]], [[p, z, 1, 1]])],
      pq: [`Encore ${n} pas et il devient une dame : huit points de plus. Et même avant, il oblige une de ses pièces à rester là pour le surveiller.`, D([[p, 1], [z, 0]], [[p, z, 1, 1]])],
      att: [`Il va essayer de poser une pièce juste devant lui, en ${name(d)}. ${A.length ? `${cap0(liste(A.slice(0, 2).map(s => sien(g, s))))} surveille${A.length > 1 ? 'nt' : ''} déjà cette case. ` : ''}Avant chaque pas, vérifie qu’elle est libre et protégée. Ta meilleure aide : une tour derrière le pion.`, D([[d, 0], ...ronds(A.slice(0, 2), -1), ...ronds(P.slice(0, 2), 1)], [...vers(A.slice(0, 2), d, -1), ...vers(P.slice(0, 2), d, 1)])] };
  },
  roiactif({ g, c, H }) {
    const r = roi(g, c), x = H.find(y => y.p === 6), z = x ? x.z : r, P = cases(s => g.b[s] === -c).filter(s => Math.max(Math.abs((s & 7) - (r & 7)), Math.abs((s >> 4) - (r >> 4))) < 5).slice(0, 3), L = cases(s => g.b[s] * c < -1 && ty(g, s) < 6).slice(0, 3);
    return { but: ['Ton roi sort de sa cachette et marche vers le milieu.', D([[r, 1]], z !== r ? [[r, z, 1, 0, 'coup']] : [], [], z !== r ? [[z, 6 * c]] : 0)],
      pq: [`Il reste trop peu de pièces pour le mater facilement. Au milieu, ton roi vaut plus qu’un cavalier : il ${P.length ? 'attaque ses pions, entourés,' : 'accompagne tes pions'} ${P.length ? 'et protège les tiens' : 'et bloque les siens'}.`, D([[r, 1], ...ronds(P, -1)])],
      att: [`Avant chaque pas, regarde d’où peut venir un échec${L.length ? ` : ${liste(L.map(s => sien(g, s)))}` : ''}. Et ne mets jamais ton roi sur une case qu’il surveille.`, D([[r, 1], ...ronds(L, -1)])] };
  },
  cible({ g, c, x, H }) {
    const w = x.s, A = attq(g, w, c), F = attq(g, w, -c), y = H.find(q => q.z === w || q.h && attq(q.h, w, c).includes(q.z));
    return { but: [`Son pion ${name(w)} n’a plus de pion à côté de lui pour le protéger. Tu vas le viser avec plusieurs pièces.`, D([[w, -1], ...ronds(A, 1)], [...vers(A, w, 1), ...(y && y.z !== w && !A.includes(y.o) ? [[y.o, y.z, 1, 1]] : [])])],
      pq: [F.length ? `Aucun pion ne peut l’aider : ce sont ses pièces qui doivent le garder. Elles restent coincées là, pendant que les tiennes sont libres de bouger.` : `Aucun pion ne peut l’aider, et en ce moment aucune pièce ne le garde non plus. Pour le défendre, il devra y coincer une pièce.`, D([[w, -1], ...ronds(F, -1)], vers(F, w, -1))],
      att: [`Compte avant de prendre. En ce moment, tu as ${A.length ? pl(A.length, 'attaquant') : 'zéro attaquant'}, il a ${F.length ? pl(F.length, 'défenseur') : 'zéro défenseur'}. ${A.length > F.length ? 'Tu en as assez : regarde si tu peux le prendre.' : 'Il te faut un attaquant de plus que ses défenseurs.'}`, D([[w, -1], ...ronds(A, 1), ...ronds(F, -1)], [...vers(A, w, 1), ...vers(F, w, -1)])] };
  },
  poste({ g, c, x, H }) {
    const z = x.s, y = H.find(q => q.p === 2 && q.z === z), S = SAUT.map(d => z + d).filter(ok), T = S.filter(q => g.b[q] * c < 0 && ty(g, q) < 6), V = T.length ? T : S.filter(q => av(c, q) > 3).slice(0, 4), p = cases(s => g.b[s] === c && av(c, z) - av(c, s) === 1 && Math.abs((z & 7) - (s & 7)) === 1)[0];
    return { but: [`Ton cavalier va s’installer en ${name(z)}, au cœur de la bataille.`, D([[z, 0]], y ? [[y.o, z, 1, 1]] : [])],
      pq: [`Aucun de ses pions ne pourra plus l’en chasser. De là, il ${T.length ? `attaque ${liste(T.slice(0, 3).map(s => sien(g, s)))}` : `surveille ${liste(V.map(name))}`}, et il gêne tout son camp.`, D([[z, 0], ...ronds(T, -1)], V.map(q => [z, q, 1, T.length ? 0 : 1, 'att']), [], [[z, 2 * c]])],
      att: [`Il voudra l’échanger contre une de ses pièces. ${p === undefined ? 'Vérifie que tu peux reprendre.' : `Garde ${mien(g, p)} derrière lui : si le cavalier est pris, c’est ce pion qui reprend.`}`, D([[z, 0], ...(p === undefined ? [] : [[p, 1]])], p === undefined ? [] : [[p, z, 1, 0, 'def']], [], [[z, 2 * c]])] };
  },
  colonne({ g, c, x, H }) {
    const y = H.find(q => q.p === 4 && (q.z & 7) === x.s), z = y.z, f = loin(y.h, z, 16 * c), T = cases(s => g.b[s] === -4 * c), libre = !cases(s => ty(g, s) === 1 && (s & 7) === x.s).length, but = f >= 0 && y.h.b[f] * c < 0;
    return { but: [`Ta tour ${name(y.a)} va se placer sur la colonne ${COL[x.s]}, ${libre ? 'où il n’y a plus aucun pion' : 'où tu n’as plus de pion'}.`, D([[y.a, 1]], [[y.a, z, 1, 0, 'coup']], [], [[z, 4 * c]])],
      pq: [`Derrière ses propres pions, une tour ne voit rien. Là, la route est libre : elle voit jusqu’en ${name(f >= 0 ? f : z)}${but ? `, où elle attaque ${sien(y.h, f)}` : ''}.`, D([[z, 1], ...(but ? [[f, -1]] : [])], f >= 0 ? [[z, f, 1, 0, but ? 'att' : 'voie']] : []), y.u],
      att: [`Il peut mettre ${T.length ? sien(g, T[0]) : 'une tour'} en face. Ne laisse pas la colonne : protège ta tour, ou place l’autre derrière elle. À deux, elles sont très difficiles à chasser.`, D(ronds(T.slice(0, 1), -1))] };
  },
  pire({ g, c, x, H }) {
    const a = x.s, y = H.find(q => q.a === a), z = y.z, p = ty(g, a), n = mobi(g, c)[a] || 0, m = mobi(y.h, c)[z] || 0, S = cases(s => g.b[s] * c > 0 && s !== a && ty(g, s) < 6 && attq(g, s, c).length === 1 && attq(g, s, c)[0] === a && (ty(g, s) > 1 || g.att(s, -c))).slice(0, 2), R = p === 2 ? SAUT.map(d => z + d).filter(q => ok(q) && !(y.h.b[q] * c > 0)) : (p === 3 ? [15, 17, -15, -17] : [16, -16, 1, -1]).map(d => loin(y.h, z, d)).filter(q => q >= 0 && !(y.h.b[q] * c > 0));
    return { but: [`${cap0(mien(g, a))} travaille peu : ${x.q}. Tu vas ${elle(p) ? 'la' : 'le'} placer mieux.`, D([[a, 1]], [[a, z, 1, 0, 'coup']], [], [[z, p * c]])],
      pq: [`Tes pièces doivent toutes travailler. En ${name(z)}, ${elle(p) ? 'elle' : 'il'} aura ${pl(m, 'case')} au lieu de ${n || 'zéro'}.`, D([[z, 1]], R.map(q => [z, q, 1, 0, y.h.b[q] * c < 0 ? 'att' : 'voie'])), y.u],
      att: [`Avant de ${elle(p) ? 'la' : 'le'} bouger, regarde ce qu’${elle(p) ? 'elle' : 'il'} protège. ${S.length ? `Ici, ${elle(p) ? 'elle' : 'il'} est ${elle(p) ? 'seule' : 'seul'} à garder ${liste(S.map(s => mien(g, s)))}.` : 'Ici, rien ne tombe quand ' + (elle(p) ? 'elle' : 'il') + ' s’en va.'}`, D([[a, 1], ...ronds(S, 1)], S.map(s => [a, s, 1, 0]))] };
  },
  tenir({ g, c }) {
    const d = total(inventaire(g, -c)) - total(inventaire(g, c)), E = g.moves().filter(m => { const h = new Game(g.fen()); h.make(h.find(g.uci(m))); return h.check(); }).slice(0, 3);
    return { but: [`Tu as ${pl(d, 'point')} de moins. Garde tes pièces, et donne-lui un problème à résoudre à chaque coup.`, D(ronds(cases(s => g.b[s] * c > 1 && ty(g, s) < 6), 1))],
      pq: ['S’il échange tout, il gagne la fin sans effort. Tant qu’il reste des pièces, il peut se tromper, et un seul piège peut tout changer.', D(ronds(cases(s => g.b[s] * c < -1 && ty(g, s) < 6), -1))],
      att: [`Ne te contente pas d’attendre. À chaque coup, cherche un échec, une prise, une menace.${E.length ? ` Ici, tu as ${E.length > 1 ? 'des échecs possibles' : 'un échec possible'}, suis ${E.length > 1 ? 'les flèches' : 'la flèche'} : vérifie d’abord que ta pièce ne sera pas prise.` : ''}`, D([], E.map(m => [from(m), to(m), 1, 1]))] };
  },
  relier({ g, c }) {
    const T = cases(s => g.b[s] === 4 * c && av(c, s) === 0), E = cases(s => av(c, s) === 0 && g.b[s] && s > T[0] && s < T[T.length - 1]), k = roi(g, c), mur = [-1, 0, 1].map(d => k + d + 16 * c).filter(s => ok(s) && g.b[s] === c), p = mur.find(s => [0, 7].includes(s & 7)) ?? mur.find(s => [1, 6].includes(s & 7));
    return { but: [`Il reste ${E.length > 1 ? 'des pièces' : 'une pièce'} entre tes deux tours : ${liste(E.map(s => mien(g, s)))}. Une fois le passage libre, elles se verront.`, D([...ronds(T, 1), ...ronds(E, 0)])],
      pq: ['Deux tours qui se voient se protègent l’une l’autre. Elles peuvent aller ensemble sur la bonne colonne sans jamais être en danger.', D(ronds(T, 1), [[T[0], T[T.length - 1], 1, 1, 'def']])],
      att: [`Quand tes tours avanceront, ta première rangée sera vide. ${p === undefined ? 'Garde toujours une case de fuite à ton roi.' : `Pense à ouvrir une petite porte à ton roi en avançant ${mien(g, p)} d’une case, pour ne pas être mat au fond.`}`, D([[k, 1], ...(p === undefined ? [] : [[p, 1]])], p === undefined ? [] : [[p, p + 16 * c, 1, 1]])] };
  },
  air({ g, c, H }) {
    const M = mobi(g, c), L = cases(s => g.b[s] * c > 1 && ty(g, s) < 6 && (M[s] || 0) < 2), som = q => Object.values(mobi(q, c)).reduce((a, b) => a + b, 0), n = som(g), y = som(H[H.length - 1].h);
    return { but: [`Tes pièces sont à l’étroit : ${n} coups possibles en tout. Les pièces entourées ne bougent presque pas. Tu vas leur ouvrir la route.`, D(ronds(L, 1))],
      pq: [`Une pièce enfermée ne sert à rien, même une dame. Avec la suite que je te montre, elles auront ${y} coups possibles au lieu de ${n}.`, D(ronds(L, 1), H.slice(0, 2).map(x => [x.o, x.z, 1, 1]))],
      att: ['Pour ouvrir la route, on avance souvent un pion. Regarde toujours la case qu’il ne protégera plus derrière lui.', D()] };
  },
  place({ g, c, H }) {
    const P = H.filter(x => x.p === 1 && !x.cap && av(c, x.z) > 2), K = uniq(P.flatMap(x => [x.z + 15 * c, x.z + 17 * c])).filter(ok);
    return { but: ['Tes pions vont avancer ensemble et prendre du terrain.', D(ronds(uniq(P.map(x => x.o)), 1), P.map(x => [x.o, x.z, 1, 1]))],
      pq: ['Les cases marquées d’une croix, tes pions les contrôleront : ses pièces ne pourront plus y aller. Elles finissent par se gêner entre elles.', D([], P.map(x => [x.o, x.z, 1, 1]), K)],
      att: ['Un pion ne recule jamais. Avant de l’avancer, vérifie qu’une pièce ou un autre pion le soutient là où il arrive.', D(ronds(uniq(P.map(x => x.o)), 1))] };
  }
};

/* ---------- Les cartes ---------- */
const ALERTE = '<svg viewBox="0 0 24 24" role="img" aria-label="Attention"><path d="M12 4L21.500 20h-19zM12 10v4.500M12 17.300h.01"/></svg>';
const point = t => cap0(t.replace(/[.\s]+$/, '')) + '.', le = (g, m) => { const t = LECON.enMots(g, m); return /roque/.test(t) ? 'le ' + t : t; };
function mesCoups(g0, l) { const g = new Game(g0.fen()), c = g.t, H = [], O = {}; l.every((u, i) => { const m = g.find(u); if (!m || H.length > 3) return false; const x = { a: from(m), z: to(m), p: ty(g, from(m)), f: flag(m), cap: flag(m) === 1 ? 1 : ty(g, to(m)), u: l.slice(0, i + 1) }, moi = g.t === c; x.o = O[x.a] ?? x.a; delete O[x.a]; O[x.z] = x.o; g.make(m); if (moi) { const y = l[i + 1] && g.find(l[i + 1]); x.pris = !!y && to(y) === x.z; x.h = new Game(g.fen()); H.push(x); } return true; }); return H; }
/* Un coup : à quoi il sert, et le dessin qui va avec. v : l'évaluation pour moi ; prec : la pièce prise juste avant { z, p } ; un : mon premier coup */
function coup(g, u, suite, v, c, prec, un) {
  const m = g.find(u), moi = g.t === c, X = LECON.texte(g, u, c), d = LECON.depuis(g, m, c), z = to(m), pris = flag(m) === 1 ? 1 : ty(g, z), h = new Game(g.fen()); h.make(h.find(u)); let t = X ? X.t : '';
  if (!X) {
    if (prec && pris && prec.z === z) { const e = PTS[pris] - PTS[prec.p], n = Math.abs(e); t = `${moi ? 'Tu reprends' : 'Il reprend'}${e ? ` : ${moi ? 'tu' : 'il'} y ${e > 0 ? moi ? 'gagnes' : 'gagne' : moi ? 'laisses' : 'laisse'} ${pl(n, 'point')}` : ', et l’échange est équilibré'}.`; }
    else {
      const [p, q] = SUITE.parts(g.fen(), u, suite, { c, vj: moi ? v : -v }), bientot = suite[0] && h.find(suite[0]) && to(h.find(suite[0])) === z; t = point(p);
      if (/^Il améliore la position|^Il sert à (mieux placer|avancer un pion|attaquer|mettre s?on roi plus)/.test(t) && d) t = d.t; else if (/^Il améliore la position/.test(t)) t = moi ? 'Un coup calme, qui ne laisse rien en danger.' : SUITE.vises(h, -c).length ? `Il attaque ${liste(SUITE.vises(h, -c).slice(0, 2).map(s => mien(h, s)))}.` : 'Un coup calme : il ne menace aucune de tes pièces.';
      else if (d && !bientot && t.length < 75 && !/mat|gagne|échec|échange|prend/.test(t) && !d.f.some(x => t.includes(name(x[1])))) t += ' ' + d.t; // ce que la pièce voit de sa nouvelle case
      if (un && moi && /^(au coup|en \d|tu (prends|gagnes|fais))/.test(q) && /tu (prends|gagnes|fais)/.test(q)) t = `${t.replace(/ ?(et|;) la suite te fait gagner des pièces/, '').replace(/^La suite te fait gagner des pièces\. ?/, '')} ${cap0(q)}.`.trim();
      t = t.replace(/^Il (?=[a-zéè])/, 'Ce coup ');
    }
  }
  const s = SIGNES.lire(g, m, t, c); if (!s.f.length && d) s.f.push(...d.f.slice(0, 3)); s.coup = 1; return [t, s, m, pris ? { z, p: pris } : null];
}
const fiche = (g, l, x, c) => { try { return x && FICHE[x.id] ? FICHE[x.id]({ g, c, x, H: mesCoups(g, l) }) : null; } catch (e) { return null; } };
const but = (g, l, x, c) => { const f = fiche(g, l, x, c); return f ? { t: f.but[0], s: f.but[1] } : null; };
function cartes(g0, l, x, v, c, debut = '') { // debut : ce que le coach vient de dire (mon dernier coup, son idée)
  const F = fiche(g0, l, x, c), K = []; if (F) K.push({ n: 'But', t: `${debut}<b>Ton plan : ${x.t}.</b> ${F.but[0]}`, s: F.but[1], u: F.but[2], h: 'joie' }, { n: 'Pourquoi', t: `<b>Pourquoi ?</b> ${F.pq[0]}`, s: F.pq[1], u: F.pq[2] });
  const g = new Game(g0.fen()), m1 = l[0] && g0.find(l[0]), centre = F && x.id !== 'centre' && m1 && ty(g0, from(m1)) === 1 && /^[de][45]$/.test(name(to(m1))) && g0.full < 6, max = !centre && (!F || /^(sortir|centre|roque)$/.test(x.id)) ? 3 : 2; let k = 0, prec = null;
  for (let i = 0; i < l.length && k < max; i++) { const m0 = g.find(l[i]); if (!m0) break; const moi = g.t === c, [t, s, , pr] = coup(g, l[i], l.slice(i + 1), v, c, prec, !i); prec = pr; K.push({ n: moi ? String(++k) : 'Lui', t: moi ? `${!F && !i ? debut : ''}<b>${['D’abord', 'Ensuite', 'Puis'][k - 1]}, ${le(g, m0)}.</b> ${t}` : `<b>Il répondra sans doute ${le(g, m0)}.</b> ${t}`, s, u: l.slice(0, i + 1), h: moi ? 'joie' : 'pense' }); g.make(m0);
    if (centre && !i) { const z = to(m0), V = SAUT.map(d => z + d).filter(ok); K.push({ n: 'Centre', t: `<b>Pourquoi le centre ?</b> Une pièce placée au milieu va partout : ici, un cavalier atteindrait ${V.length} cases, suis les flèches. Au bord, trois ou quatre. Et si le centre est à toi, ses pièces manquent de place.`, s: D([[z, 0]], V.map(q => [z, q, 1, 1, 'voie'])), u: l.slice(0, 1) }); } }
  while (K.length && K[K.length - 1].n === 'Lui') K.pop(); const [t, s] = F ? (/^(centre|sortir|place|air)$/.test(x.id) ? plus(g0, c, F.att[0], F.att[1]) : F.att) : plus(g0, c, 'Avant de lâcher ta pièce, pose-toi toujours la même question : est-ce qu’il pourra la prendre là où elle arrive ?', D()); K.push({ n: ALERTE, t: `<b>Fais attention.</b> ${t}`, s, h: 'severe' }); return K;
}
return { cartes, but, coup, FICHE };
})();
