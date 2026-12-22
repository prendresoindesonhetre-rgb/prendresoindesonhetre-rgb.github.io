/* La meute à gravir : quatorze loups, du louveteau au chef. Chacun a son caractère, et ses erreurs sont celles d'un joueur de son niveau.
   Il faut battre un loup deux fois, sans aide, pour que le suivant accepte de jouer. */
window.MEUTE = (() => {
const { $, app, S, save, ic, bi, on, chev, prof, pick, show, fenetre, lire, JOUR } = EIN, { START } = Chess;
/* n : nom, e : Elo, p : portrait [style, pièce], f : 1 si c'est une louve, x : caractère, k : conseil d'Einstein, s : ce qui l'attire, o : ses débuts préférés */
const L = [
  { n: 'Flocon', e: 400, p: ['loup-e', 'wP'], x: 'Un louveteau. Il prend tout ce qui passe, même dans un piège.', k: 'Avant chaque coup, cherche la pièce qu’il a laissée sans protection.', s: { prise: 70 } },
  { n: 'Boule', e: 550, p: ['loup-p', 'bP'], x: 'Il sort sa dame tout de suite et court partout avec.', k: 'Sors tes pièces en attaquant sa dame : elle fuit, et toi tu avances.', s: { dame: 70, echec: 20 } },
  { n: 'Cabriole', e: 700, p: ['loup-e', 'wN'], f: 1, x: 'Elle donne échec dès qu’elle peut, même pour rien.', k: 'Un échec n’est pas toujours dangereux. Pare-le en sortant une pièce.', s: { echec: 80 } },
  { n: 'Brindille', e: 850, p: ['loup-p', 'bL'], x: 'Il pousse ses pions et oublie ses pièces.', k: 'Prends le centre et sors tes pièces. Il sera vite en retard.', s: { pion: 35 } },
  { n: 'Givre', e: 1000, p: ['loup-p', 'wF'], f: 1, x: 'Elle échange tout ce qu’elle peut.', k: 'Échange quand tu as plus de pièces qu’elle. Refuse quand tu en as moins.', s: { troc: 60 }, o: ['Gambit dame accepté', 'Défense scandinave', 'Défense Petroff'] },
  { n: 'Ronce', e: 1150, p: ['loup-p', 'bN'], x: 'Il fonce sur ton roi.', k: 'Roque tôt, et garde tes pions devant ton roi.', s: { roi: 45, echec: 25 }, o: ['Partie viennoise', 'Défense des deux cavaliers', 'Dragon accéléré'] },
  { n: 'Écho', e: 1300, p: ['loup-e', 'wB'], x: 'Il attend ta faute, sans se presser.', k: 'Ne force rien. Mets ta pièce la moins utile sur une meilleure case.', s: {}, o: ['Système de Londres', 'Défense Caro-Kann', 'Défense slave'] },
  { n: 'Tempête', e: 1450, p: ['loup-e', 'bN'], f: 1, x: 'Elle donne un pion pour attaquer plus vite.', k: 'Prends le pion, puis finis de sortir tes pièces avant tout le reste.', s: { roi: 30, echec: 20 }, o: ['Gambit écossais', 'Gambit du roi', 'Gambit Evans', 'Gambit Morra', 'Gambit de Budapest', 'Gambit Benko'] },
  { n: 'Silex', e: 1600, p: ['loup-p', 'wM'], x: 'Solide comme la pierre. Il ne donne rien.', k: 'Une seule menace ne suffit plus. Crée-en deux à la fois.', s: { troc: 15 }, o: ['Gambit dame refusé', 'Espagnole, défense berlinoise', 'Française classique', 'Système Colle'] },
  { n: 'Nocturne', e: 1800, p: ['loup-p', 'bF'], f: 1, x: 'Elle voit de loin et punit la moindre pièce sans défense.', k: 'Vérifie que toutes tes pièces se protègent entre elles.', s: {}, o: ['Partie catalane', 'Défense nimzo-indienne', 'Sicilienne Taimanov'] },
  { n: 'Ombre', e: 2000, p: ['loup-p', 'bB'], x: 'Il te laisse attaquer, puis il riposte.', k: 'Calcule sa réponse avant de lancer ton attaque.', s: {}, o: ['Défense est-indienne', 'Défense Pirc', 'Ouverture Réti', 'Défense Grünfeld'] },
  { n: 'Boréale', e: 2200, p: ['loup-e', 'wQ'], f: 1, x: 'La louve blanche. Elle ne fait presque plus d’erreurs.', k: 'Garde l’égalité, simplifie, et gagne la finale.', s: {}, o: ['Partie espagnole', 'Sicilienne Najdorf', 'Défense semi-slave'] },
  { n: 'Séléné', e: 2500, p: ['loup-e', 'bQ'], f: 1, x: 'Une joueuse du niveau d’un grand maître.', k: 'Choisis une ouverture que tu connais jusqu’au bout.', s: {}, o: ['Partie catalane', 'Sicilienne Sveshnikov', 'Défense Grünfeld'] },
  { n: 'L’Alpha', e: 2850, p: ['loup-e', 'bK'], x: 'Le chef de la meute. Personne ne l’a encore fait reculer.', k: 'Joue l’échiquier, pas la légende.', s: {}, o: [] }
];
const nm = l => l.n.replace(/^L’/, 'l’'), nb = x => +x || 0, M = () => S.mt || (S.mt = { d: debut() }), IL = l => l.f ? 'Elle' : 'Il', LE2 = l => l.f ? 'la' : 'le', V = 2; // V : victoires demandées
const gagnees = i => nb(M()['v' + i]), battu = i => gagnees(i) >= V, passe = i => i < nb(M().d), franchi = i => battu(i) || passe(i), ouvert = i => !i || i <= nb(M().d) || franchi(i - 1);
const actuel = () => { for (let i = nb(M().d); i < L.length; i++) if (!battu(i)) return i; return L.length - 1; }, battus = () => L.filter((_, i) => franchi(i)).length;
const portrait = l => UNIVERS.piece(l.p[0], l.p[1]).replace('viewBox="-2 -2 104 104"', l.p[1][1] === 'P' ? 'viewBox="11 26 78 78"' : 'viewBox="-2 -2 104 104"'), elo = e => String(e).replace(/(\d)(\d{3})$/, '$1 $2') + ' Elo';
/* La première fois, on commence près de ton niveau : inutile de battre dix louveteaux si tu es déjà fort */
function debut() { const n = nb(S.nivE); let d = 0; if (n) while (d < L.length - 1 && L[d + 1].e <= n - 100) d++; return d; }
const depart = () => { if (!S.mt) { M(); save(); } };
const pattes = i => `<span class="pat" role="img" aria-label="${Math.min(V, gagnees(i))} victoire${gagnees(i) > 1 ? 's' : ''} sur ${V}">${Array.from({ length: V }, (_, k) => `<i class="${k < gagnees(i) ? 'on' : ''}">${UNIVERS.patte}</i>`).join('')}</span>`;
const bilan = i => { const m = M(), v = nb(m['v' + i]), n = nb(m['n' + i]), p = nb(m['p' + i]), t = nb(m['a' + i]); return [v && `${v} victoire${v > 1 ? 's' : ''}`, n && `${n} nulle${n > 1 ? 's' : ''}`, p && `${p} défaite${p > 1 ? 's' : ''}`, t && `${t} gagnée${t > 1 ? 's' : ''} avec aide`].filter(Boolean).join(', '); };

function ecran() {
  depart(); show('jouer'); EIN.sub = true; scrollTo(0, 0); const a = actuel(), l = L[a], fini = L.every((_, i) => franchi(i));
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>La meute à gravir</h2></div><div class="prof" style="max-width:700px;margin-bottom:14px"></div>
<section class="loup"><div class="por">${portrait(l)}</div><div><h3>${l.n}</h3><p class="info">${elo(l.e)}, ${EIN.rang(l.e)}</p><p>${l.x}</p>${pattes(a)}</div><button class="btn" id="def">${gagnees(a) ? 'La revanche' : `Affronter ${nm(l)}`}</button></section>
<h2 class="t2">Les ${L.length} loups</h2><div class="az lrs">${L.map((x, i) => `<button class="row lr ${ouvert(i) ? '' : 'ferme'} ${i === a ? 'ici' : ''}" data-l="${i}"><span class="por">${portrait(x)}</span><span>${x.n}<small>${elo(x.e)}${bilan(i) ? ', ' + bilan(i) : passe(i) && !battu(i) ? ', sous ton niveau' : ''}</small></span>${battu(i) ? `<em class="okv">${ic('ok')}</em>` : ouvert(i) ? pattes(i) : '<em class="cad2"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3M12 14.500v2"/></svg></em>'}</button>`).join('')}</div>
<p class="info" style="margin-top:12px">Pour passer au loup suivant : deux victoires sans aide. Si tu demandes un conseil ou si tu reprends un coup, la partie compte comme un entraînement.</p>`;
  prof(fini ? '<b>Tu as battu toute la meute.</b> C’est toi, l’Alpha.' : `<b>${l.n} t’attend.</b> ${l.k}`, 'joie');
  $('#ret').onclick = () => show('jouer'); on('def', () => jouer(a)); $('.lrs').onclick = e => { const b = e.target.closest('[data-l]'); if (b) fiche(+b.dataset.l); };
}
function fiche(i) {
  const l = L[i], o = ouvert(i), d = fenetre(l.n, `<div class="loup nu"><div class="por">${portrait(l)}</div><div><p class="info">${elo(l.e)}, ${EIN.rang(l.e)}</p><p>${l.x}</p>${o ? pattes(i) : ''}</div></div><p><b>Mon conseil :</b> ${l.k.charAt(0).toLowerCase() + l.k.slice(1)}</p>${bilan(i) ? `<p class="info">Tes parties : ${bilan(i)}.</p>` : ''}${o ? '' : `<p class="info">${IL(l)} n’accepte de jouer que si tu as battu ${nm(L[i - 1])} deux fois.</p>`}<div class="bcb">${o ? `<button class="btn" id="lgo">Affronter ${nm(l)}</button>` : `<button class="btn" id="lok">D’accord</button><button class="btn alt" id="lgo">M’entraîner quand même</button>`}</div>`);
  const f = (id, g) => { const b = d.querySelector('#' + id); if (b) b.onclick = () => { window.lexFermer(); g(); }; }; f('lgo', () => jouer(i, !o)); f('lok', () => {});
}
/* Une couleur sur deux, sans aide proposée d'office */
function jouer(i, essai) {
  const m = M(), n = nb(m['v' + i]) + nb(m['n' + i]) + nb(m['p' + i]) + nb(m['a' + i]), l = L[i];
  EIN.partie({ start: START, u: [], c: n % 2 ? -1 : 1, elo: l.e, ev: {}, loup: i, essai: essai ? 1 : undefined, mes: Math.random() < .6 ? 1 : 0, titre: l.n, mot: `<b>${l.n}, ${elo(l.e)}.</b> ${l.k}` });
}
/* Fin de partie : r = 1 gagné, .5 nulle, 0 perdu. Rend ce qu'il faut dire, et le bouton qui suit */
function fin(P, r) {
  const i = P.loup, l = L[i], m = M(), av = battu(i); let t = '', b = 'La revanche', f = () => jouer(i, P.essai); if (P.x || P.compte) return { t, b, f }; P.compte = 1;
  if (r === 1 && (P.aide || P.essai)) { m['a' + i] = nb(m['a' + i]) + 1; t = P.essai ? `${l.n} s’incline. Tu y reviendras quand ce sera son tour.` : 'Bien joué. Tu as eu un coup de main, alors cette victoire compte comme un entraînement.'; }
  else if (r === 1) { m['v' + i] = nb(m['v' + i]) + 1; if (battu(i) && !av) { const s = L[i + 1]; t = s ? `<b>${l.n} est battu${l.f ? 'e' : ''} ! ${s.n} t’attend.</b> ${s.x}` : '<b>Toute la meute est derrière toi.</b> L’Alpha, maintenant, c’est toi.'; if (s) { b = `Affronter ${nm(s)}`; f = () => jouer(i + 1); } } else t = av ? `${l.n} s’incline encore.` : `<b>Une victoire.</b> Encore une, et ${L[i + 1] ? nm(L[i + 1]) + ' acceptera de jouer.' : 'la meute est à toi.'}`; }
  else if (r) { m['n' + i] = nb(m['n' + i]) + 1; t = `${l.n} repart avec la moitié du point.`; } else { m['p' + i] = nb(m['p' + i]) + 1; t = `${l.n} gagne cette fois. ${l.k}`; }
  save(); return { t, b, f };
}

/* Les premiers coups : une ouverture connue. Souvent une de celles que tu travailles, pour que tu la rencontres en vrai */
let LG = null; const lignes = () => LG || (LG = OUV.flatMap(o => [o.m, ...(o.v || []).map(x => x[0])].map(m => ({ n: o.n, c: o.c, d: o.d, u: lire(m).u }))));
function livre(P) {
  const n = P.u.length, e = P.elo, lim = e < 600 ? 2 : e < 900 ? 4 : e < 1200 ? 6 : e < 1600 ? 8 : e < 2000 ? 12 : 16; if (P.start !== START || n >= lim) return '';
  const T = lignes().filter(x => x.u.length > n && P.u.every((u, i) => u === x.u[i])); if (!T.length) return ''; const l = P.loup === undefined ? null : L[P.loup], C = -P.c, voulu = [P.mes !== 0 && (x => x.c === P.c && (S.ovc || []).includes(x.n)), l && l.o && (x => x.c === C && l.o.includes(x.n)), x => x.d <= (e < 1100 ? 1 : e < 1500 ? 2 : 4)];
  for (const f of voulu) { const G = f ? T.filter(f) : []; if (G.length) return pick(G).u[n]; } return pick(T).u[n];
}
const style = P => P.loup === undefined ? {} : L[P.loup].s;
/* Sur l'écran « Jouer » et sur l'accueil */
const carte = () => { depart(); const a = actuel(), l = L[a]; return `<button class="carte alt" id="meu"><span class="por">${portrait(l)}</span><span><b>La meute à gravir</b><small>${l.n}, ${elo(l.e)}, t’attend. ${battus() ? `${battus()} loup${battus() > 1 ? 's' : ''} sur ${L.length} derrière toi.` : 'Quatorze loups, du plus faible au plus fort.'}</small></span></button>`; };
return { L, nm, ecran, jouer, fin, livre, style, carte, actuel, battus, battu, franchi, ouvert, portrait, elo, depart, V };
})();
