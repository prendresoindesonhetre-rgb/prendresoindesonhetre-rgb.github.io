/* Le réglage automatique : une seule chose à travailler à la fois, choisie sur ce qui te coûte le plus dans tes parties, et gardée jusqu'à ce qu'elle soit réglée.
   Tout se calcule sur l'appareil, à partir des parties gardées dans « Mes parties » et des problèmes ratés.
   S.gu : { c : le point du moment, j : le jour où on l'a commencé, t : la même chose à la milliseconde, b : fautes par partie avant de commencer,
            d : 1 tant que je n'ai pas assez de parties pour choisir, m : 1 si c'est toi qui l'as choisi,
            q : [réussis, faits] sur ce point, r : [réussis, faits] en tout (moyennes glissantes), n : problèmes faits sur ce point,
            o : de combien les problèmes sont plus faciles ou plus durs que ton niveau, a : la même chose pour l'adversaire du coach,
            h : les points déjà travaillés [{ c, j, a, z, p }], f : le point réglé à fêter } */
window.GUIDE = (() => {
const { $, app, S, save, ic, bi, on, chev, prof, show, fenetre, SUJ, JOUR, dateFr, PZ, nivPb, monNiv, sujet, pos, conseil, lecon, reviser, lid, cap0 } = EIN;
const nb = x => +x || 0, borne = (x, a, z) => Math.max(a, Math.min(z, x)), un = x => x === null || x === undefined ? '–' : (Math.round(x * 10) / 10).toString().replace('.', ','), pl = (n, m) => `${n} ${m}${n > 1 ? 's' : ''}`, bas1 = t => t.charAt(0).toLowerCase() + t.slice(1), tt = (z, t) => (z.tt || [z.th]).includes(t);

/* ---------- Chaque point : son nom dans une phrase, comment on compte ses fautes, les problèmes qui le travaillent, les leçons qui l'expliquent ---------- */
const FINP = ['Pions', 'Tours', 'Fous', 'Cavaliers', 'Dames', 'Dame et tour', 'Promotion', 'Zugzwang'];
const PT = {
  prise: { l: 'les pièces laissées en prise', s: ['pièce laissée en prise', 'pièces laissées en prise', 'e'], v: z => tt(z, 'Pièce en prise') || tt(z, 'Défense') || tt(z, 'Défenseur éliminé') || tt(z, 'Pièce enfermée') || z.k === 'd' || z.k === 't' && z.s.length < 4 && nivPb(z) < 900, les: ['or-7', 'or-6', 'or-9', 'or-10', 'n2-1', 'n2-3', 'n7-0', 'n7-12', 'n7-11', 'n3-6', 'n3-7', 'n7-9'] },
  mat: { l: 'les mats manqués ou subis', s: ['mat manqué ou subi', 'mats manqués ou subis', ''], v: z => z.k[0] === 'm', les: ['or-8', 'or-11', 'n2-4', 'n3-8', 'n8-0', 'n8-1', 'n3-4', 'n8-2', 'n8-4', 'n10-0'] },
  calcul: { l: 'les combinaisons', s: ['combinaison manquée', 'combinaisons manquées', 'e'], v: z => tt(z, 'Combinaison') || z.k === 't' && z.s.length > 4, les: ['n6-1', 'n6-0', 'n7-12', 'n3-5', 'n3-6', 'n3-11'] },
  Fourchette: { l: 'les fourchettes', s: ['fourchette manquée ou subie', 'fourchettes manquées ou subies', 'e'], v: z => tt(z, 'Fourchette'), les: ['n3-0', 'n7-4', 'n7-5'] },
  Clouage: { l: 'les clouages', s: ['clouage manqué ou subi', 'clouages manqués ou subis', ''], v: z => tt(z, 'Clouage'), les: ['n3-1', 'n7-1', 'n7-2', 'n7-3'] },
  Enfilade: { l: 'les enfilades', s: ['enfilade manquée ou subie', 'enfilades manquées ou subies', 'e'], v: z => tt(z, 'Enfilade') || tt(z, 'Rayons X'), les: ['n3-2', 'n7-6'] },
  Découverte: { l: 'les attaques à la découverte', s: ['attaque à la découverte manquée ou subie', 'attaques à la découverte manquées ou subies', 'e'], v: z => tt(z, 'Découverte') || tt(z, 'Échec double'), les: ['n3-3', 'n7-7', 'n3-4'] },
  ouverture: { l: 'le début de partie', s: ['faute de début de partie', 'fautes de début de partie', 'e'], v: null, les: ['or-0', 'or-1', 'or-2', 'or-3', 'or-4', 'or-5', 'n2-0', 'n2-2', 'n6-4', 'n10-0'] },
  finale: { l: 'les finales', s: ['faute en finale', 'fautes en finale', 'e'], v: z => FINP.some(t => tt(z, t)), les: ['or-21', 'or-22', 'or-23', 'or-18', 'n5-7', 'n5-0', 'n5-1', 'n5-4', 'n4-4', 'n5-2', 'n5-3'] },
  plan: { l: 'le choix du plan', s: ['coup sans plan', 'coups sans plan', ''], v: z => tt(z, 'Coup tranquille'), les: ['or-15', 'or-13', 'or-12', 'or-14', 'or-16', 'or-17', 'or-20', 'n4-10', 'n11-1', 'n4-9', 'n11-0', 'n4-0', 'n4-1', 'n2-7'] }
};
const POIDS = { prise: 1.35, mat: 1.25, Fourchette: 1.1, Clouage: 1.1, Enfilade: 1.1, Découverte: 1.1, calcul: 1.05, ouverture: .95, finale: .85, plan: .7 }; // au début, ne rien laisser en prise rapporte plus que bien choisir son plan
const combien = (n, c) => { const [s, p, e] = PT[c].s; return n ? `${n} ${n > 1 ? p : s}` : `Aucun${e} ${s}`; };

/* ---------- Tes parties : combien de fautes de chaque sorte, et ce qu'elles ont coûté ---------- */
const memo = new Map();
const jeux = () => (window.ARCHIVES ? ARCHIVES.liste : []).filter(x => x.ev && !x.obs && Object.values(x.ev).filter(e => e.c === x.c).length > 7).sort((a, b) => a.id - b.id);
function fautes(x) { // { point : [combien, chances perdues] } ; pf : noté pendant la partie, coups repris compris
  if (x.pf) return x.pf; const k = x.id + '|' + Object.keys(x.ev).length; if (memo.has(k)) return memo.get(k); const o = {};
  for (const n in x.ev) { const e = x.ev[n]; if (e.c !== x.c || !'er ga mi'.includes(e.k)) continue; let c = ''; try { c = sujet(pos(x, +n)[0], e, x.u[n]); } catch (z) {} if (!PT[c]) continue; const q = o[c] = o[c] || [0, 0]; q[0]++; q[1] += nb(e.d); } memo.set(k, o); return o;
}
const nbf = (x, c) => nb((fautes(x)[c] || [0])[0]), moy = (L, c) => L.length ? L.reduce((t, x) => t + nbf(x, c), 0) / L.length : null;
function noter(P, c, d) { if (!PT[c]) return; const o = P.pf = P.pf || {}, q = o[c] = o[c] || [0, 0]; q[0]++; q[1] = Math.round((q[1] + nb(d)) * 1e3) / 1e3; } // une faute, pendant la partie

/* ce qui coûte le plus, du plus cher au moins cher */
function classement() {
  const G = jeux().slice(-10), C = {}, J = JOUR(), N = S.nivE || 800, w = c => N < 1500 ? POIDS[c] : 1; G.forEach((x, i) => { const F = fautes(x), p = .92 ** (G.length - 1 - i) / G.length; for (const c in F) if (PT[c]) C[c] = nb(C[c]) + p * nb(F[c][1]); });
  for (const f of S.fautes) if (PT[f.c] && f.w === .5 && J - f.d < 15) C[f.c] = nb(C[f.c]) + .012 * .93 ** (J - f.d); // les problèmes ratés comptent aussi, mais moins
  return Object.entries(C).map(([c, v]) => [c, v * w(c)]).filter(x => x[1] > .004).sort((a, b) => b[1] - a[1]);
}

/* ---------- Où en est le point du moment ? ---------- */
function etat(u = S.gu) {
  const G = jeux(), av = G.filter(x => x.id <= u.t).slice(-6), ap = G.filter(x => x.id > u.t), avant = u.b === undefined || u.b === null ? moy(av, u.c) : u.b, L = ap.slice(-5), apres = ap.length ? moy(L, u.c) : null, nj = JOUR() - u.j, reussi = nb(u.q && u.q[1]) > 4 ? u.q[0] / u.q[1] : null;
  const regle = ap.length ? ap.length > 3 && nj > 1 && apres <= Math.max(.25, nb(avant) * .4) : nj > 2 && nb(u.n) > 39 && reussi >= .85; return { av, ap, avant, apres, regle, reussi, nj };
}
const vierge = () => ({ o: -120, a: 0, r: [0, 0], h: [] });
function commencer(c, plus = {}) { const v = S.gu || vierge(), G = jeux().slice(-10); S.gu = { o: nb(v.o), a: nb(v.a), r: v.r || [0, 0], h: (v.h || []).slice(-12), c, j: JOUR(), t: Date.now(), b: G.length ? moy(G, c) : null, q: [0, 0], n: 0, ...plus }; return S.gu; }
/* Le point du moment : on le garde tant qu'il n'est pas réglé, on en change quand il l'est, ou quand autre chose coûte bien plus cher */
function tour() {
  if (window.APPAREILS && APPAREILS.passif) return S.gu && PT[S.gu.c] ? S.gu : null; let u = S.gu; const G = jeux().length, C = classement(), J = JOUR(), recent = c => ((u && u.h) || []).some(x => x.c === c && J - x.j < 12), suivant = sauf => (C.find(x => x[0] !== sauf && !recent(x[0])) || C.find(x => x[0] !== sauf) || [''])[0];
  if (!u || !PT[u.c]) { u = commencer(C.length ? C[0][0] : 'prise', G < 2 ? { d: 1 } : {}); save(); return u; }
  if (u.d) { if (G < 2) { if (C.length && C[0][0] !== u.c && !nb(u.n)) { u = commencer(C[0][0], { d: 1 }); save(); } return u; } u = commencer(C.length ? C[0][0] : u.c); save(); return u; } // deux parties : je peux choisir pour de bon
  const e = etat(u); if (e.regle) { const h = [...(u.h || []), { c: u.c, j: J, a: e.avant, z: e.apres }], c = suivant(u.c); u = commencer(c || u.c, { h, f: { c: u.c, a: e.avant, z: e.apres } }); save(); return u; }
  const v = Object.fromEntries(C), n = suivant(u.c), cher = n && nb(v[n]) > 2.2 * nb(v[u.c]) && e.ap.length > 2 && e.nj > (u.m ? 9 : 4), long = n && e.nj > 20 && e.ap.length > 5; if (cher || long) { u = commencer(n, { h: [...(u.h || []), { c: u.c, j: J, a: e.avant, z: e.apres, p: 1 }] }); save(); } return u;
}
const point = () => { const u = S.gu && PT[S.gu.c] ? S.gu : tour(); return u ? u.c : 'prise'; };

/* ---------- Ce que je règle ---------- */
/* La difficulté : elle monte un peu à chaque réussite, elle descend davantage à chaque échec. Elle se stabilise là où tu en réussis environ trois sur quatre. */
const ecart = () => { const u = S.gu; return u && isFinite(u.o) ? u.o : -120; };
function note(z, v) { const u = S.gu || tour(); if (!u) return; u.o = borne(Math.round(nb(u.o) + (v >= 1 ? 7 : v > 0 ? -7 : -21)), -260, 150); const r = u.r = u.r || [0, 0]; r[0] = r[0] * .94 + (v >= 1 ? 1 : 0); r[1] = r[1] * .94 + 1; const f = PT[u.c].v; if (f && f(z)) { const q = u.q = u.q || [0, 0]; q[0] = q[0] * .95 + (v >= 1 ? 1 : 0); q[1] = q[1] * .95 + 1; u.n = nb(u.n) + 1; } save(); }
/* Les problèmes : six sur dix portent sur le point du moment, les autres viennent de partout, sans l'annoncer. C'est à toi de reconnaître l'idée. */
function choix(cible) {
  const pres = L => { for (const e of [140, 240, 340]) { const P = L.filter(z => !S.pz[z.i] && Math.abs(nivPb(z) - cible) < e); if (P.length > 7) return P; } return null; }, f = PT[point()].v, r = Math.random(), F = EIN.faibles();
  return f && r < .6 && pres(PZ.filter(f)) || r < .8 && F.length && pres(PZ.filter(z => F.some(t => tt(z, t)))) || pres(PZ) || PZ;
}
const oeil = () => point() === 'prise' && monNiv().r < 1100 && Math.random() < .16; // repérer les pièces sans défense, de temps en temps
/* La leçon : d'abord celles qui répondent à ce point, puis la suite du programme */
const lire = id => { const [n, i] = id.split('-'), c = COURS.find(x => x.id === n); return c && c.l[i] ? [c, +i] : null; }, bases = () => { const c = COURS[0]; return c.l.every((_, i) => S.les[lid(c, i)]) || jeux().length > 2; };
const lesson = () => { if (!bases()) return EIN.suivante(); const L = PT[point()].les.map(lire).find(x => x && !S.les[lid(...x)]); return L || EIN.suivante(); };
/* L'adversaire du coach : un peu plus fort quand tu gagnes, un peu moins quand tu perds */
const elo = () => borne(Math.round((conseil() + nb(S.gu && S.gu.a)) / 50) * 50, 400, 3200);
function partie(P, sc) { const u = S.gu; if (u && P.coach && !P.coach.mu && P.u.length > 15) u.a = borne(nb(u.a) + (sc === 1 ? 50 : sc ? 0 : -50), -300, 400); }
/* Ce que dit cette partie du point du moment */
function mot(P) {
  const u = S.gu; if (!u || !PT[u.c] || u.d) return ''; const n = nb(((P.pf || {})[u.c] || [0])[0]), b = u.b; return `${combien(n, u.c)} dans cette partie${b ? `, contre ${un(b)} en moyenne avant qu’on s’y mette` : ''}.${b && n < b * .6 ? ' Ça paie.' : b && n > b * 1.4 ? ' On continue, c’est pour ça qu’on y travaille.' : ''}`;
}

/* ---------- L'accueil ---------- */
function carte() {
  const u = tour(); if (!u) return ''; const e = etat(u), d = u.d;
  return `<button class="rgca" id="rgl" type="button">${ic('cible')}<span><b>${cap0(PT[u.c].l)}</b><small>${d || e.avant === null ? 'Ta séance est réglée là-dessus.' : e.apres === null ? `${un(e.avant)} par partie. Séance réglée dessus.` : `${un(e.avant)} par partie avant, <b>${un(e.apres)}</b> maintenant.`}</small></span>${ic('next')}</button>`;
}
/* un point vient d'être réglé : on le dit une fois */
function fete() {
  const u = S.gu, f = u && u.f; if (!f || !PT[f.c]) return; setTimeout(() => { if ($('.lex') || EIN.sub || !S.gu || !S.gu.f) return; delete S.gu.f; save(); fenetre('Un point de réglé !', `<p><b>${cap0(PT[f.c].l)}</b>${f.a !== null && f.z !== null && f.a !== undefined ? ` : ${un(f.a)} par partie quand on a commencé, <b>${un(f.z)}</b> maintenant` : ' : tu les réussis presque à chaque fois'}. Tu l’as corrigé toi-même, coup après coup.</p><p>Au suivant : <b>${PT[S.gu.c].l}</b>. Tes séances sont déjà réglées dessus.</p>`); }, 700);
}

/* ---------- L'écran : ce que j'ai vu, ce que je règle, ce qui vient après ---------- */
function ecran() {
  const u = tour(); if (!u) return; const c = u.c, P = PT[c], e = etat(u), C = classement(), G = jeux(), av = e.av, ap = e.ap.slice(-8), L = lesson(), r = u.r || [0, 0], n = r[1] > 5 ? Math.round(10 * r[0] / r[1]) : 0, E = Object.values(S.rev).filter(x => x.c === c && !x.p).length, fait = k => (u.h || []).some(x => x.c === k && !x.p && JOUR() - x.j < 12), suite = C.filter(x => x[0] !== c && !fait(x[0])).slice(0, 3), der = (u.h || []).slice(-1)[0], T = [...av, ...ap], mx = Math.max(3, ...T.map(x => nbf(x, c))), H = (u.h || []).slice().reverse();
  show('cours'); EIN.sub = true; scrollTo(0, 0); const col = (x, k) => { const v = nbf(x, c); return `<button class="${k}" data-g="${x.id}" aria-label="Partie du ${dateFr(x.j)} : ${combien(v, c)}"><i style="${v ? `height:${100 * v / mx}%` : 'height:3px;opacity:.55'}"></i></button>`; };
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Réglé pour toi</h2></div><div class="prof" style="max-width:700px;margin-bottom:14px"></div>
<section class="pad2 rgp"><h3>${cap0(P.l)}</h3><p class="info">${SUJ[c].c}</p>${T.length ? `<div class="rgs"><span><small>Avant</small><b>${un(e.avant)}</b><small>par partie</small></span><span class="de"><small>Depuis</small><b>${un(e.apres)}</b><small>${ap.length ? 'par partie' : 'pas encore joué'}</small></span></div>
<div class="rgc" role="group" aria-label="Une colonne par partie">${av.length ? `<div style="flex:${av.length}"><div class="rgb">${av.map(x => col(x, 'av')).join('')}</div><small>Avant</small></div>` : ''}<div style="flex:${Math.max(3, ap.length)}"><div class="rgb">${ap.map(x => col(x, 'de')).join('') || '<p>Tes prochaines parties viendront ici.</p>'}</div><small>Depuis le ${dateFr(u.j)}</small></div></div><p class="info" id="rgd">Une colonne par partie. Touches-en une pour la revoir.</p>` : ''}</section>
<h2 class="t2">Ce que j’ai réglé</h2><div class="jour rgj"><button data-r="pb">${ic('pb')}<span>Tes problèmes<small>${P.v ? 'Six sur dix portent là-dessus. Les autres sont mélangés, sans prévenir.' : 'De tout, à ton niveau.'} ${n ? `Tu en réussis ${n} sur 10 : je garde la difficulté autour de 7 ou 8.` : 'La difficulté s’ajuste pour que tu en réussisses 7 ou 8 sur 10.'}</small></span></button>
${L ? `<button data-r="les">${ic('cours')}<span>Ta leçon<small>${L[0].l[L[1]].t}</small></span></button>` : ''}<button data-r="jeu">${ic('jouer')}<span>Ta partie avec le coach<small>Objectif : ${bas1(SEANCE.OBJ[SEANCE.choisir()[0]].t)}. Adversaire réglé à ${elo()} Elo.</small></span></button>${E ? `<button data-r="rev">${ic('redo')}<span>Tes erreurs à rejouer<small>${pl(E, 'position')} de tes parties</small></span></button>` : ''}</div>
${suite.length ? `<h2 class="t2">Ce qui viendra après</h2><div class="az">${suite.map(([k]) => { const m = moy(G.slice(-10), k); return `<button class="row" data-p="${k}"><span>${cap0(PT[k].l)}<small>${m ? `${un(m)} par partie` : 'Vu dans tes problèmes'}. Touche pour le travailler d’abord.</small></span></button>`; }).join('')}</div>` : ''}
${H.length ? `<h2 class="t2">Déjà travaillé</h2><div class="az">${H.map(x => `<div class="row ${x.p ? '' : 'fait'}">${EIN.box(!x.p)}<span>${cap0((PT[x.c] || { l: '' }).l)}<small>${x.p ? 'En pause, on y reviendra' : 'Réglé'} le ${dateFr(x.j)}${x.a !== null && x.z !== null && x.a !== undefined ? `, de ${un(x.a)} à ${un(x.z)} par partie` : ''}</small></span></div>`).join('')}</div>` : ''}
<p class="info" style="margin-top:14px">Tout se calcule sur ton appareil, à partir de tes parties et de tes problèmes.</p>`;
  prof(u.d ? `Pour bien commencer, on travaille <b>${P.l}</b> : au début, c’est ce qui fait perdre le plus de parties. Joue deux parties, et je règle tout sur <b>tes</b> erreurs.` : u.m ? `Tu as choisi de travailler <b>${P.l}</b>. Tes séances sont réglées dessus.` : der && !der.p && PT[der.c] ? `<b>${cap0(PT[der.c].l)}</b>, c’est réglé. Maintenant, on travaille <b>${P.l}</b> : dans tes dernières parties, c’est ce qui te coûte le plus. Je changerai tout seul quand ce sera acquis.` : `J’ai compté tes fautes dans ${G.length > 1 ? `tes <b>${Math.min(10, G.length)}</b> dernières parties` : 'ta dernière partie'}. Ce qui t’a coûté le plus : <b>${P.l}</b>. On règle ça d’abord, et je change tout seul quand c’est acquis.`, 'joie');
  $('#ret').onclick = () => show('cours'); app.querySelectorAll('[data-r]').forEach(b => b.onclick = () => ({ pb: () => EIN.probleme('guide'), les: () => lecon(L[0], L[1]), jeu: () => SEANCE.ecran(), rev: () => reviser(Object.keys(S.rev).filter(k => S.rev[k].c === c && !S.rev[k].p), ecran) })[b.dataset.r]());
  app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const x = G.find(y => y.id === +b.dataset.g); if (!x) return; app.querySelectorAll('[data-g]').forEach(y => y.classList.toggle('on', y === b)); $('#rgd').innerHTML = `<b>${dateFr(x.j)}</b> : ${bas1(combien(nbf(x, c), c))}. <button class="lien" id="rgv">Revoir cette partie</button>`; on('rgv', () => ANALYSE.ouvrir(x, ecran)); });
  app.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { commencer(b.dataset.p, { m: 1 }); save(); ecran(); });
}
const brancher = () => on('rgl', ecran);
return { tour, point, etat, classement, noter, note, partie, mot, ecart, choix, oeil, lecon: lesson, elo, carte, brancher, fete, ecran, fautes, jeux, commencer, PT, nom: c => PT[c] ? PT[c].l : '' };
})();
