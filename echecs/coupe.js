/* Le tournoi : cinq rondes, cinq adversaires proches de mon niveau, et tout le monde joue contre tout le monde. Sans aide, sans retour en arrière. Un classement après chaque ronde, une coupe à la fin.
   Il attend : une ronde par jour si je veux, et une partie commencée se reprend là où je l'ai laissée, pendule comprise.
   S.trn : le tournoi en cours { j : jour du départ, e : mon niveau, c : la cadence, L : [[personnage, Elo] × 5] du plus fort au plus faible, r : [[score du premier de chaque table] × 3, une fois par ronde], g : [les coups de chacune de mes parties], p : { u : mes coups, T : les pendules } }
   S.tro : les tournois finis [{ d : jour, r : mon rang, p : mes points, e : mon niveau }] ; S.trc : la cadence préférée */
window.COUPES = (() => {
const { $, app, S, save, auj, ic, bi, on, prof, pick, mele, show, fenetre, JOUR, dateFr, cap0 } = EIN, { START } = Chess;
const nb = x => +x || 0, pl = (n, m) => `${n} ${m}${n > 1 ? 's' : ''}`, note = p => String(p).replace(/^0\.5$/, '½').replace('.5', '½'), rang = r => r === 1 ? '1er' : r + 'e';
/* n : nom, p : portrait [style, pièce], f : 1 si c'est elle, x : caractère, s : ce qui l'attire (comme les loups) */
const G = [
  { n: 'Rouquin', p: ['renard-p', 'bN'], x: 'Un renard. Il prend tout ce qui traîne.', s: { prise: 50 } },
  { n: 'Cannelle', p: ['renard-e', 'bB'], f: 1, x: 'Elle fonce sur ton roi, la queue en l’air.', s: { roi: 45, echec: 15 } },
  { n: 'Perle', p: ['chat-p', 'wB'], f: 1, x: 'Elle attend ta faute, les yeux mi-clos.', s: {} },
  { n: 'Réglisse', p: ['chat-e', 'bB'], x: 'Il pousse ses pions comme on pousse un verre du bord de la table.', s: { pion: 32 } },
  { n: 'Balthazar', p: ['ours-p', 'bB'], x: 'Un gros ours. Il échange tout, même son miel.', s: { troc: 55 } },
  { n: 'Noisette', p: ['ours-e', 'bP'], f: 1, x: 'Elle donne échec dès qu’elle peut, juste pour voir ta tête.', s: { echec: 70 } },
  { n: 'Igloo', p: ['ours-p', 'wN'], x: 'Calme comme la banquise. Il ne donne rien.', s: { troc: 10 } },
  { n: 'Mistral', p: ['renard-p', 'wB'], x: 'Il sort sa dame tout de suite. Il est pressé, comme le vent.', s: { dame: 60 } },
  { n: 'Moka', p: ['chat-p', 'bN'], f: 1, x: 'Elle joue vite, et elle a souvent raison.', s: {} }
];
const TAB = [[[0, 5], [1, 4], [2, 3]], [[0, 4], [5, 3], [1, 2]], [[0, 3], [4, 2], [5, 1]], [[0, 2], [3, 1], [4, 5]], [[0, 1], [2, 5], [3, 4]]], ECART = [100, 40, -30, -90, -160], CAD = [['Sans pendule', 0, 0], ['10 min + 5 s', 600, 5], ['15 min + 10 s', 900, 10]], N = 5; // je joue 0 ; le plus faible d'abord, le plus fort pour finir
const T = () => S.trn && Array.isArray(S.trn.L) && S.trn.L.length === N && Array.isArray(S.trn.r) ? S.trn : null, qui = i => { const [k, e] = T().L[i - 1], x = G[k] || G[0]; return { ...x, e }; }, blanc = r => r % 2 === 0, cadence = () => CAD[S.trc] ? S.trc : 2, niveau = () => Math.max(420, Math.min(2600, Math.round((nb(S.nivE) || nb(S.elo) || 800) / 10) * 10));
const portrait = x => MEUTE.portrait(x), elo = MEUTE.elo;
function creer(c) { const e = niveau(), K = mele(G.map((_, i) => i)).slice(0, N); S.trc = c; S.trn = { j: JOUR(), e, c, L: ECART.map((d, i) => [K[i], Math.max(400, e + d)]), r: [], g: [] }; save(); }

/* ---------- Le classement : les points, puis qui a battu les mieux classés ---------- */
function table(t = T()) {
  const P = Array(6).fill(0), V = Array(6).fill(0), D = []; t.r.forEach((R, i) => TAB[i].forEach(([a, b], k) => { const s = R[k]; P[a] += s; P[b] += 1 - s; if (s === 1) V[a]++; else if (!s) V[b]++; D.push([a, b, s]); }));
  const B = Array(6).fill(0); for (const [a, b, s] of D) { B[a] += s * P[b]; B[b] += (1 - s) * P[a]; } const el = i => i ? t.L[i - 1][1] : t.e; return [0, 1, 2, 3, 4, 5].sort((a, b) => P[b] - P[a] || B[b] - B[a] || V[b] - V[a] || el(a) - el(b)).map((i, r) => ({ i, r: r + 1, p: P[i], v: V[i] }));
}
const moi = () => table().find(x => !x.i), ronde = () => T().r.length;
const sort1 = (a, b) => { const E = 1 / (1 + 10 ** ((b - a) / 400)), n = .28 * (1 - Math.abs(2 * E - 1)), x = Math.random(); return x < n ? .5 : x < n / 2 + E ? 1 : 0; }; // une partie entre deux autres joueurs, d'après leurs Elo

/* ---------- Une coupe, dessinée ---------- */
const COUL = { 1: ['#ffe07a', '#e0a92e', '#a86f12'], 2: ['#f4f7fa', '#b9c5cf', '#74828e'], 3: ['#f3bd8d', '#c9803f', '#814a1c'] }; let no = 0;
function coupe(r, cl = '') { const [a, b, c] = COUL[r] || COUL[3], id = 'cp' + ++no; return `<svg class="cup ${cl}" viewBox="0 0 100 108" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${b}"/><stop offset=".35" stop-color="${a}"/><stop offset=".75" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><g stroke="${c}" stroke-width="2.200" stroke-linejoin="round"><path d="M27 20H12c-1 18 6 29 22 32M73 20h15c1 18-6 29-22 32" fill="none" stroke="${b}" stroke-width="6.500" stroke-linecap="round"/><path d="M25 12h50c1 27-5 47-25 50-20-3-26-23-25-50z" fill="url(#${id})"/><path d="M45 61h10l2.500 17h-15z" fill="url(#${id})"/><path d="M33 78h34l4 11H29z" fill="url(#${id})"/><rect x="23" y="89" width="54" height="13" rx="3" fill="#3b2417" stroke="#24150c"/></g><path d="M50 22a6 6 0 0 1 3.600 10.800c2.400 1.800 3.400 5.400 4.400 9.200H42c1-3.800 2-7.400 4.400-9.200A6 6 0 0 1 50 22z" fill="${c}" opacity=".55"/><path d="M33 18c0 14 2 25 8 33" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" opacity=".55"/></svg>`; }
const etagere = () => { const L = S.tro || [], K = [1, 2, 3].map(r => [r, L.filter(x => x.r === r).length]).filter(x => x[1]); return K.length ? `<section class="pad2 ctp"><h3>Mes coupes</h3><div class="cups">${K.map(([r, n]) => `<span>${coupe(r)}<b>× ${n}</b></span>`).join('')}</div><p class="info">${pl(L.length, 'tournoi')} joué${L.length > 1 ? 's' : ''}. Le dernier, le ${dateFr(L[L.length - 1].d)} : ${rang(L[L.length - 1].r)}, ${note(L[L.length - 1].p)} sur 5.</p></section>` : ''; };

/* ---------- Les pages ---------- */
const cercles = () => { const t = T(); return `<ol class="trr" aria-label="Mes cinq rondes">${TAB.map((_, i) => { const s = t.r[i] ? t.r[i][0] : null; const d = `<i>${s === null ? i + 1 : s === 1 ? ic('ok') : s ? '½' : ic('croix')}</i>`; return `<li class="${s === null ? i === t.r.length ? 'ici' : '' : s === 1 ? 'tg' : s ? 'tn' : 'tp'}">${s !== null && (t.g || [])[i] ? `<button data-rv="${i}" aria-label="Relire la ronde ${i + 1}" title="Relire la ronde ${i + 1}">${d}</button>` : d}</li>`; }).join('')}</ol>`; };
const depart = () => { const t = T(), el = i => i ? t.L[i - 1][1] : t.e; return [0, 1, 2, 3, 4, 5].sort((a, b) => el(b) - el(a)).map(i => ({ i, r: '', p: '' })); }; // avant la première ronde : les joueurs, du plus fort au plus faible, sans rang
const lignes = L => `<div class="trt ${L[0].r ? '' : 'nu'}">${L.map(x => { const q = x.i ? qui(x.i) : null; return `<div class="${x.i ? '' : 'moi'} ${x.r && x.r < 4 ? 'pod' : ''}">${x.r ? `<b>${x.r}</b>` : ''}<span class="por">${q ? portrait(q) : window.dessinPiece('wK')}</span><span>${q ? q.n : S.nom || 'Toi'}<small>${elo(x.i ? q.e : T().e)}</small></span>${x.r ? `<em>${note(x.p)}</em>` : ''}</div>`; }).join('')}</div>`;
const autres = () => { const t = T(), i = t.r.length - 1; if (i < 0) return ''; return TAB[i].slice(1).map(([a, b], k) => { const s = t.r[i][k + 1], x = qui(a).n, y = qui(b).n; return s === .5 ? `${x} et ${y} font nulle` : s ? `${x} bat ${y}` : `${y} bat ${x}`; }).join('. ') + '.'; };
function enjeu() { // la dernière ronde : ce qu'il me faut
  const L = table(), m = L.find(x => !x.i), h = Math.max(...L.filter(x => x.i).map(x => x.p)); return m.p + .5 > h + 1 ? 'Une nulle te suffit pour la coupe !' : m.p + 1 > h + 1 ? 'Gagne, et la coupe est à toi !' : m.p + 1 >= h ? 'Gagne, et tout devient possible !' : 'La coupe est loin, mais le podium t’attend.';
}
let dou = 'jouer'; // d'où je viens : l'accueil ou « Jouer », on y retourne
function page(neuf) { // neuf : je viens de finir une partie, { s : mon score, q : contre qui }
  const t = T(), su = neuf && window.QUOTI && QUOTI.bout('jeu'); if (app.querySelector('#trk')) dou = app.querySelector('#quoz') ? 'cours' : 'jouer'; show(dou); EIN.sub = true; scrollTo(0, 0); if (!t) return accueil(); if (t.r.length >= N) return finale(neuf, su);
  const i = t.r.length, q = qui(N - i), en = t.p && t.p.u && t.p.u.length, m = moi();
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Le tournoi</h2></div><div class="prof" style="max-width:700px;margin-bottom:12px"></div>${cercles()}${su ? '<button class="btn trv" id="tqs">Suite de mon entraînement</button>' : ''}
<section class="loup trl"><div class="por">${portrait(q)}</div><div><h3>${q.n}</h3><p class="info">Ronde ${i + 1} sur ${N}, ${elo(q.e)}</p><p>${q.x}</p><p class="trc"><i class="${blanc(i) ? '' : 'noi'}"></i>Tu as les ${blanc(i) ? 'Blancs' : 'Noirs'}</p></div><button class="btn ${su ? 'alt' : ''}" id="trg">${en ? 'Reprendre ma partie' : `Jouer contre ${q.n}`}</button></section>
${i && (t.g || [])[i - 1] ? `<button class="btn alt trv" data-rv="${i - 1}">Revoir ma partie contre ${qui(N - i + 1).n}</button>` : ''}${i ? `<h2 class="t2">Le classement</h2>${lignes(table())}<p class="info trp">Dans la même ronde : ${autres()}</p>` : `<h2 class="t2">Les joueurs</h2>${lignes(depart())}`}<p class="info trp">${CAD[t.c][0]}. Sans aide et sans retour en arrière. <button class="lien" id="trx">Arrêter ce tournoi</button></p>`;
  prof(neuf ? dit(neuf, m) : en ? `<b>Ta partie contre ${q.n} t’attend.</b> Rien n’a bougé, même pas une moustache.` : i ? `<b>Tu es ${rang(m.r)}, avec ${note(m.p)} ${m.p > 1 ? 'points' : 'point'}.</b> ${i === N - 1 ? enjeu() : `Prochaine ronde : ${q.n}.`}` : `<b>Bienvenue au tournoi !</b> Cinq parties, une contre chacun. Une victoire vaut un point, une nulle la moitié. Commence par ${q.n}, et joue une ronde par jour si tu veux.`, neuf ? neuf.s === 1 ? 'rire' : neuf.s ? 'joie' : 'doux' : 'joie');
  $('#ret').onclick = () => show(dou); relire(); if (su) on('tqs', su[1]); on('trg', partie); on('trx', () => { const d = fenetre('Arrêter ce tournoi ?', '<p>Il ne comptera pas, et tu pourras en commencer un autre quand tu veux.</p><div class="bcb"><button class="btn" id="trn">Je continue</button><button class="btn alt" id="tro">Oui, j’arrête</button></div>'); d.querySelector('#trn').onclick = () => window.lexFermer(); d.querySelector('#tro').onclick = () => { window.lexFermer(); S.trn = null; save(); page(); }; });
}
const dit = ({ s, q }, m) => `<b>${s === 1 ? pick([`Victoire contre ${q} !`, `${q} s’incline !`]) : s ? `Nulle contre ${q}.` : `${q} gagne cette fois.`}</b> ${s === 1 ? pick(['Un point de plus. Je danse !', 'Quel panache ! Un point de plus.']) : s ? 'Un demi-point, ça se garde au chaud.' : 'On se relève, et on regarde la ronde suivante.'} Tu es ${rang(m.r)}${T().r.length === N - 1 ? `. Dernière ronde : ${min1(enjeu())}` : '.'}`, min1 = x => x.charAt(0).toLowerCase() + x.slice(1);
function accueil() {
  const c = cadence(), e = niveau(); app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Le tournoi</h2></div><div class="prof" style="max-width:700px;margin-bottom:12px"></div><section class="tri"><div class="cups">${coupe(2)}${coupe(1, 'gr')}${coupe(3)}</div><div class="trca3" role="group" aria-label="La pendule">${CAD.map(([, b, k], i) => `<button data-c="${i}" aria-pressed="${i === c}"><b>${b ? b / 60 + ' min' : 'Libre'}</b><small>${b ? `+ ${k} s par coup` : 'sans pendule'}</small></button>`).join('')}</div><button class="btn" id="trd">M’inscrire</button></section>${etagere()}`;
  prof(`<b>Cinq parties, cinq adversaires.</b> Ils jouent autour de ${elo(e)}, comme toi. Pas d’aide, pas de retour en arrière : c’est du sérieux. À la fin, un classement, et une coupe pour les trois premiers.`, 'joie'); $('#ret').onclick = () => show(dou);
  app.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { S.trc = +b.dataset.c; save(); app.querySelectorAll('[data-c]').forEach(x => x.setAttribute('aria-pressed', x === b)); }); on('trd', () => { creer(cadence()); page(); });
}
function finale(neuf, su) {
  const t = T(), L = table(), m = L.find(x => !x.i); app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Fin du tournoi</h2></div><div class="prof" style="max-width:700px;margin-bottom:12px"></div>${m.r < 4 ? `<div class="cupz r${m.r}">${coupe(m.r, 'geant')}<b>${['', 'La coupe d’or', 'La coupe d’argent', 'La coupe de bronze'][m.r]}</b></div>` : ''}${cercles()}<h2 class="t2">Le classement final</h2>${lignes(L)}<p class="info trp">Dans la dernière ronde : ${autres()}</p>${su ? '<button class="btn trv" id="tqs">Suite de mon entraînement</button>' : ''}<button class="btn ${su ? 'alt' : ''}" id="tra" style="width:100%;max-width:700px;margin:6px 0 10px">Un autre tournoi</button>${jouees().length ? `<button class="btn alt trv" id="trs">${jouees().length > 1 ? `Revoir mes ${jouees().length} parties` : 'Revoir ma partie'}</button>` : ''}`;
  if (!t.fini) { t.fini = 1; S.tro = [...(S.tro || []), { d: JOUR(), r: m.r, p: m.p, e: t.e }].slice(-60); save(); if (m.r < 4) QUOTI.pluie(); }
  prof(`${neuf ? `<b>${neuf.s === 1 ? `Victoire contre ${neuf.q} !` : neuf.s ? `Nulle contre ${neuf.q}.` : `${neuf.q} gagne la dernière.`}</b> ` : ''}${m.r === 1 ? '<b>Tu gagnes le tournoi !</b> La coupe est à toi. Lève-la bien haut, et attention au lustre !' : m.r < 4 ? `<b>${rang(m.r)} sur six : tu montes sur le podium !</b> ${note(m.p)} points sur 5. La prochaine fois, on vise la marche du dessus.` : `<b>${rang(m.r)} sur six, avec ${note(m.p)} ${m.p > 1 ? 'points' : 'point'}.</b> ${m.p + 1 >= L[2].p ? 'Le podium n’était pas loin.' : 'Ils étaient coriaces.'} Un tournoi, ça s’apprend en en jouant : on remet ça ?`}`, m.r === 1 ? 'fou' : m.r < 4 ? 'rire' : 'doux');
  relire(); if (su) on('tqs', su[1]); on('trs', () => { const L = jouees().filter(i => !gardee(i)); L.length ? ANALYSE.serie(L.map(pour)) : ARCHIVES.ecran(); });
  $('#ret').onclick = () => { S.trn = null; save(); show(dou); }; on('tra', () => { S.trn = null; save(); page(); });
}

/* ---------- Relire une ronde : l'analyse complète, puis retour au tournoi ---------- */
const jouees = () => (T().g || []).map((x, i) => x && x.split(' ').length > 5 ? i : -1).filter(i => i >= 0), gardee = i => ARCHIVES.liste.find(y => y.src === 'tournoi' && y.u.join(' ') === T().g[i]);
const pour = i => { const t = T(), q = qui(N - i), c = blanc(i) ? 1 : -1, s = t.r[i][0], n = `${q.n} (${q.e})`; return { start: START, u: t.g[i].split(' '), c, elo: q.e, ev: {}, res: s === .5 ? '1/2' : (s === 1) === (c > 0) ? '1-0' : '0-1', noms: c > 0 ? ['Toi', n] : [n, 'Toi'], src: 'tournoi', coupe: 1, sc: s }; };
function revoir(i) { const t = T(); if (!t || !(t.g || [])[i]) return page(); const x = gardee(i); if (x) return ANALYSE.ouvrir(x, () => page()); const P = pour(i); return ANALYSE.lancer(P, () => page()).then(() => ANALYSE.tracer(P, P.sc)); }
const relire = () => app.querySelectorAll('[data-rv]').forEach(b => b.onclick = () => revoir(+b.dataset.rv));

/* ---------- Une ronde ---------- */
function partie() {
  const t = T(); if (!t || t.r.length >= N) return page(); const i = t.r.length, q = qui(N - i), C = blanc(i) ? 1 : -1, p = t.p && Array.isArray(t.p.u) ? t.p : { u: [] }, vif = () => S.trn === t && t.r.length === i;
  window.TOURNOI({ start: START, u: p.u.slice(), c: C, elo: q.e, style: q.s, mes: 0, T0: p.T, coupe: {
    titre: `Ronde ${i + 1} : ${q.n}`, nom: q.n, mot: `${p.u.length ? '<b>On reprend !</b>' : `<b>Ronde ${i + 1}, contre ${q.n}.</b> <span class="blg" data-h="joie">${q.x}</span>`} Tu as les ${C > 0 ? 'Blancs' : 'Noirs'}.${p.u.length ? '' : i === N - 1 ? ' ' + enjeu() : ' Bonne chance !'}`,
    garder: (u, T0) => { if (!vif()) return; t.p = { u: u.slice(), T: T0 }; save(); }, sortir: () => page(),
    fini: s => { if (!vif()) return; t.r.push([s, ...TAB[i].slice(1).map(([a, b]) => sort1(t.L[a - 1][1], t.L[b - 1][1]))]); (t.g = t.g || [])[i] = t.p ? t.p.u.join(' ') : ''; t.p = null; save(); }, page: s => page(s === undefined ? 0 : { s, q: q.n }), revoir: () => revoir(i)
  } }, CAD[t.c]);
}
const sous = () => { const t = T(); return !t ? (S.tro || []).some(x => x.r === 1) ? 'Remets ta coupe en jeu' : 'Cinq parties, une coupe' : t.r.length >= N ? 'Vois le classement final' : t.p && t.p.u && t.p.u.length ? `Ta partie contre ${qui(N - t.r.length).n}` : t.r.length ? `Ronde ${t.r.length + 1}, tu es ${rang(moi().r)}` : `Ronde 1 : ${qui(N).n}`; };
const carte = () => `<button class="carte alt trca" id="trk"><span class="por">${coupe(1)}</span><span><b>Le tournoi</b><small>${T() ? sous() : 'Cinq parties sans aide contre des joueurs de ton niveau, un classement, une coupe'}</small></span></button>`;
return { page, partie, carte, sous, coupe, table, creer, enCours: () => !!T() && T().r.length < N, G, TAB };
})();
