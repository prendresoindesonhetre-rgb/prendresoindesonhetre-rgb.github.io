/* Le contrôle : tous les quinze jours, dix positions jamais vues, du plus facile au plus dur, sans aide et sans dire de quoi il s'agit. Un seul essai par position.
   La difficulté reste la même d'un contrôle à l'autre : c'est ce qui rend les résultats comparables. Elle ne monte que lorsque c'est devenu trop facile.
   Après, on reprend ensemble ce qui a été raté, par des questions ; et ces positions reviennent dans les révisions.
   S.ct : { b : la difficulté du milieu, q : le jour du prochain, t : l'heure du dernier changement,
            h : [{ j : le jour, n : justes, r : niveau mesuré, b, l : [[position, juste, secondes]] }], e : celui qui est commencé { l : [positions], r : [[juste, secondes]] } } */
window.CONTROLE = (() => {
const { $, app, S, save, auj, ic, bi, on, box, pick, prof, show, ecran, Board, suivre, PZ, PZI, nivPb, monNiv, majNiv, noterPb, coupVu, JOUR, dateFr, mots, nc, cap0, later } = EIN, { Game, MATE } = Chess, N = 10, TOUS = 14, ECARTS = [-200, -150, -100, -50, 0, 0, 50, 100, 150, 250], SORTES = ['t', 'm', 't', 'd', 't', 'm', 't', 'd', 't', 'm'], nb = x => +x || 0, sur = n => `${n} sur ${N}`, pl = (n, m) => `${n} ${m}${n > 1 ? 's' : ''}`;
const CT = () => S.ct && typeof S.ct === 'object' ? S.ct : {}, H = () => CT().h || [], garder = () => { S.ct.t = Date.now(); save(); }, genre = z => z.k[0] === 'm' ? 'm' : z.k === 'd' || (z.tt || []).includes('Défense') ? 'd' : 't', GENRE = { t: 'Gagner une pièce', m: 'Faire échec et mat', d: 'Se défendre' };
const essais = () => Object.keys(S.pz || {}).length + (S.miss || []).length, commence = () => !!CT().e, pret = () => commence() || (H().length ? JOUR() >= nb(CT().q) : essais() > 9 && JOUR() >= nb(CT().q)), prochain = () => Math.max(nb(CT().q), JOUR());
/* dix positions nouvelles : trois mats, cinq gains, deux défenses, de la plus facile à la plus dure */
function composer(b) {
  const vus = new Set(H().flatMap(x => x.l.map(y => y[0]))), pris = new Set(), th = new Set(), M = new Set(S.miss || []); return ECARTS.map((ec, i) => {
    for (const large of [50, 100, 180, 300, 9999]) for (const strict of [1, 0]) { const C = PZ.filter(z => !S.pz[z.i] && !M.has(z.i) && !vus.has(z.i) && !pris.has(z.i) && Math.abs(nivPb(z) - b - ec) <= large && (!strict || genre(z) === SORTES[i] && !(genre(z) === 't' && th.has(z.th)))); if (C.length > 3) { const z = pick(C); pris.add(z.i); if (genre(z) === 't') th.add(z.th); return z.i; } } return pick(PZ).i; });
}
/* le niveau qui correspond à ce résultat, sur ces positions-là : vrai à une centaine de points près */
function mesure(l) { const D = l.map(x => nivPb(PZI.get(x[0]) || { k: 't', s: [], r: CT().b })), n = Math.max(.5, Math.min(N - .5, l.reduce((t, x) => t + x[1], 0))); let a = 200, z = 3200; for (let i = 0; i < 40; i++) { const r = (a + z) / 2; if (D.reduce((t, d) => t + 1 / (1 + 10 ** ((d - r) / 400)), 0) < n) a = r; else z = r; } return Math.round(a / 10) * 10; }

/* ---------- L'accueil du contrôle ---------- */
const colonnes = (k = H().length - 1) => { const L = H().slice(-8), d0 = H().length - L.length; return L.length ? `<div class="ctc" role="group" aria-label="Tes contrôles, du plus ancien au plus récent">${L.map((x, i) => `<button data-c="${d0 + i}" aria-label="Contrôle du ${dateFr(x.j)} : ${sur(x.n)}" class="${d0 + i === k ? 'on' : ''}"><b>${x.n}</b><span><i style="height:${Math.max(4, x.n * 10)}%"></i></span><small>${dateFr(x.j).replace(/^(\d+) (\S{3})\S*$/, '$1 $2')}</small></button>`).join('')}</div>` : ''; };
const toucher = () => app.querySelectorAll('[data-c]').forEach(b => b.onclick = () => resultat(+b.dataset.c));
function accueil() {
  show('cours'); EIN.sub = true; scrollTo(0, 0); const L = H(), d = L[L.length - 1], p = pret() || !L.length;
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Mon contrôle</h2></div><div class="prof" style="max-width:700px;margin-bottom:16px"></div><button class="btn ${p ? '' : 'alt'}" id="ctg" style="width:100%;max-width:700px;margin-bottom:16px">${commence() ? `Reprendre, position ${CT().e.r.length + 1} sur ${N}` : p ? 'Commencer' : 'Le faire quand même maintenant'}</button>${L.length ? `<section class="pad2 ctp"><h3>Mes contrôles</h3>${colonnes()}<p class="info">Bonnes réponses sur ${N}, à la même difficulté. Touche une colonne pour la revoir.</p></section>` : ''}`;
  prof(commence() ? 'Ton contrôle t’attend, là où tu l’as laissé.' : !d ? '<b>Dix positions nouvelles, sans aide.</b> Du plus facile au plus dur, un seul essai par position. Ce premier contrôle dit d’où tu pars. On le refera tous les quinze jours, à la même difficulté : c’est comme ça que tu verras tes progrès. Compte dix minutes, au calme.' : p ? `<b>C’est le moment.</b> Dix positions nouvelles, un seul essai par position. La dernière fois, le ${dateFr(d.j)} : <b>${sur(d.n)}</b>.` : `Le prochain est prévu le <b>${dateFr(prochain())}</b>. Quinze jours, c’est le temps qu’il faut pour qu’un progrès se voie.`, 'joie');
  $('#ret').onclick = () => show('cours'); on('ctg', commencer); toucher();
}
function commencer() { S.ct = CT(); if (!S.ct.e) { S.ct.b = S.ct.b || Math.max(650, Math.min(2200, Math.round(monNiv().r / 50) * 50)); S.ct.e = { l: composer(S.ct.b), r: [] }; garder(); } question(); }

/* ---------- Une position, un essai ---------- */
function question() {
  const E = CT().e; if (!E) return accueil(); const i = E.r.length; if (i >= N) return finir(); const z = PZI.get(E.l[i]); if (!z) { E.r.push([0, 0]); return question(); }
  const el = ecran('Contrôle', '<button class="btn alt" id="suiv">Je passe</button>', `<div class="orp" id="orp" aria-hidden="true"></div><p class="info">Position ${i + 1} sur ${N}. Prends ton temps : un seul essai, et pas d’aide.</p>`, 1), g = new Game(z.f), camp = g.t, V = EIN.vue, t0 = Date.now(); let k = 0, fini = false; $('#ret').onclick = () => show('cours');
  const points = () => { $('#orp').innerHTML = Array.from({ length: N }, (_, j) => `<i class="${j < E.r.length ? E.r[j][0] ? 'ok' : 'non' : j === E.r.length ? 'ici' : ''}"></i>`).join(''); }; points();
  const B = new Board(el, { ori: camp, can: t => !fini && t === camp, play }); B.set(g, z.lm ? coupVu(z.lm) : 0); prof(`Tu joues les <b>${camp > 0 ? 'Blancs' : 'Noirs'}</b>. <b>Quel est le meilleur coup ?</b>`, 'pense');
  function noter(ok, passe) {
    if (fini) return; fini = true; REPETE.consigne(''); E.r.push([ok ? 1 : 0, Math.min(999, Math.round((Date.now() - t0) / 1000))]); auj().p++; majNiv(z, ok ? 1 : 0); if (ok) { S.pz[z.i] = 1; auj().k = nb(auj().k) + 1; } else if (!S.miss.includes(z.i)) { S.miss.push(z.i); noterPb(z); } garder(); points();
    prof(ok ? `<b>${pick(['Juste.', 'Oui.', 'C’est ça.'])}</b>` : passe ? 'On la regardera ensemble à la fin.' : '<b>Ce n’était pas le bon coup.</b> On la regardera ensemble à la fin.', ok ? 'joie' : 'pense'); const b = $('#suiv'); b.className = 'btn'; b.textContent = E.r.length >= N ? 'Voir mon résultat' : 'Position suivante'; b.onclick = question;
  }
  function play(m) {
    const u = g.uci(m); g.make(m); const mat = g.over() === 'mat'; B.marks = {}; if (u !== z.s[k] && !mat) { B.set(g, m); return noter(0); } k++; B.set(g, m); if (mat || k >= z.s.length) return noter(1); prof('Et maintenant ?', 'pense'); later(() => { if (V !== EIN.vue || fini) return; const r = g.find(z.s[k++]); g.make(r); B.set(g, r, 1); }, 500);
  }
  $('#suiv').onclick = () => noter(0, 1);
}
function finir() {
  const E = CT().e, l = E.l.map((id, i) => [id, ...E.r[i]]), n = l.reduce((t, x) => t + x[1], 0); S.ct.h = [...H(), { j: JOUR(), n, r: mesure(l), b: S.ct.b, l }].slice(-30); delete S.ct.e; S.ct.q = JOUR() + TOUS; if (n > 8) S.ct.b += 150; else if (n < 3) S.ct.b = Math.max(600, S.ct.b - 150); garder(); resultat(H().length - 1, 1);
}

/* ---------- Le résultat ---------- */
function resultat(i, neuf) {
  const x = H()[i], a = H()[i - 1]; if (!x) return accueil(); show('cours'); EIN.sub = true; scrollTo(0, 0); const Z = x.l.map(y => [PZI.get(y[0]), y[1], y[2]]).filter(y => y[0]), F = Z.filter(y => !y[1]), G = ['t', 'm', 'd'].map(k => [k, Z.filter(y => genre(y[0]) === k)]).filter(y => y[1].length);
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Contrôle du ${dateFr(x.j)}</h2></div><div class="prof" style="max-width:700px;margin-bottom:16px"></div>${F.length ? `<button class="btn" id="ctf" style="width:100%;max-width:700px;margin-bottom:16px">${F.length > 1 ? `Comprendre mes ${F.length} erreurs` : 'Comprendre mon erreur'}</button>` : ''}
<section class="pad2 ctp"><h3>${sur(x.n)}</h3>${G.map(([k, L]) => { const n = L.filter(y => y[1]).length; return `<p class="ligp"><span>${GENRE[k]}</span><b>${n} sur ${L.length}</b></p>`; }).join('')}<p class="ligp"><span>Niveau mesuré</span><b>environ ${Math.round(x.r / 50) * 50}</b></p></section>
${H().length > 1 ? `<section class="pad2 ctp" style="margin-top:12px"><h3>D’un contrôle à l’autre</h3>${colonnes(i)}</section>` : ''}
<h2 class="t2">Position par position</h2><div class="az">${Z.map((y, j) => `<button class="row ${y[1] ? 'fait' : ''}" data-z="${j}">${box(y[1])}<span>${j + 1}. ${GENRE[genre(y[0])]}<small>${y[1] ? `Juste, en ${y[2] > 99 ? pl(Math.round(y[2] / 60), 'minute') : pl(Math.max(1, y[2]), 'seconde')}` : 'À comprendre'}${genre(y[0]) === 't' && y[0].th ? ` : ${y[0].th.toLowerCase()}` : ''}</small></span></button>`).join('')}</div>`;
  const d = a ? x.n - a.n : 0, monte = x.n > 8, meme = a && a.b === x.b, der = i === H().length - 1; prof(`<b>${sur(x.n)}.</b> ${!a ? 'C’est ton point de départ.' : !meme ? `La fois d’avant : ${sur(a.n)}, sur des positions ${x.b > a.b ? 'plus faciles' : 'plus dures'}.` : d > 0 ? `La fois d’avant : ${sur(a.n)}. Même difficulté, et tu en trouves ${d > 1 ? `${['', '', 'deux', 'trois', 'quatre', 'cinq', 'six'][d] || d} de plus` : 'une de plus'}.` : d < 0 ? `La fois d’avant : ${sur(a.n)}. Dix positions, ça varie d’une fois à l’autre : regarde la tendance, pas un seul jour.` : 'Comme la fois d’avant, à la même difficulté.'} ${der && neuf && monte ? 'C’est devenu trop facile : la prochaine fois, je monte la barre. ' : ''}${F.length && der ? `J’ai ajouté ${F.length > 1 ? 'les ' + F.length + ' ratées' : 'la ratée'} à tes révisions. ` : ''}${der ? `Prochain contrôle le <b>${dateFr(prochain())}</b>.` : ''}`, d >= 0 && x.n > 3 ? 'joie' : 'pense');
  $('#ret').onclick = () => neuf ? show('cours') : accueil(); toucher(); on('ctf', () => corriger(i, F.map(y => Z.indexOf(y)), 0)); app.querySelectorAll('[data-z]').forEach(b => b.onclick = () => corriger(i, [+b.dataset.z], 0));
}
/* La correction : on cherche d'abord ensemble, par des questions, puis il explique */
async function corriger(i, L, j) {
  const x = H()[i], y = x && x.l.filter(q => PZI.get(q[0]))[L[j]], z = y && PZI.get(y[0]); if (!z) return resultat(i); const el = ecran('Correction', `<button class="btn alt lecb" id="tou">Le résultat</button><button class="btn" id="suiv">${j < L.length - 1 ? 'Erreur suivante' : 'Terminé'}</button>`, `<div class="pq" id="exp"></div><p class="info">${L.length > 1 ? `Erreur ${j + 1} sur ${L.length}. ` : ''}${GENRE[genre(z)]}.</p>`), V = EIN.vue, g = new Game(z.f), c = g.t; $('#ret').onclick = () => resultat(i);
  const B = new Board(el, { ori: c, can: () => false, play() {} }); B.set(g, z.lm ? coupVu(z.lm) : 0); on('tou', () => resultat(i)); $('#suiv').onclick = () => j < L.length - 1 ? corriger(i, L, j + 1) : resultat(i);
  const dire = (t, m0) => { if (V !== EIN.vue) return; const h = new Game(z.f); B.set(h, 0); B.marks = { s: EIN.coupMontre(h, h.find(z.s[0]), 1) }; B.draw(); prof(`${t ? t + '<br>' : ''}${PHR.t(`<b>${cap0(mots(nc(h.san(h.find(z.s[0]), 1))))} :</b>`, { f: z.f, u: z.s[0], l: z.s.slice(1), c })}<br>${SUITE.explique(z.f, z.s[0], z.s.slice(1), { c, vj: z.k[0] === 'm' ? MATE - z.s.length : z.k === 'd' ? 0 : 200, def: z.k === 'd', pb: 1 })}`, 'joie'); $('#exp').innerHTML = ''; DISC.fin($('#suiv'), B, { f: z.f, u: z.s[0], l: z.s, c, k: z.k, th: z.th }); DISC.plus(z.f, z.s[0], z.s, z.k[0] === 'm' ? MATE - z.s.length : z.k === 'd' ? 0 : 200, c); };
  if (y[1]) return dire('Celle-là, tu l’avais trouvée.'); prof('Cherchons ensemble. Je regarde la position…', 'pense'); let Q = null; try { Q = await QUEST.probleme(g, z.s, z.k, z.th); } catch (e) {} if (V !== EIN.vue) return; if (!QUEST.ouvrir(B, Q, { c, debut: 'Celle-là t’a échappé. Cherchons ensemble.', passe: 'Explique-moi', quitte: () => dire(''), fin: r => dire(r.donne ? '' : r.t) })) dire('');
}

/* ---------- Sur l'accueil, et chez le coach ---------- */
const bandeau = () => !pret() ? '' : `<div class="band"><button id="ctb"><b>${commence() ? 'Ton contrôle t’attend' : H().length ? 'Ton contrôle est prêt' : 'Fais ton premier contrôle'}</b><small>${commence() ? `Position ${CT().e.r.length + 1} sur ${N}. Touche pour reprendre.` : 'Dix positions nouvelles, sans aide. Environ dix minutes.'}</small></button>${bi('ctx', 'croix', 'Plus tard')}</div>`;
const brancher = () => { on('ctb', () => commence() ? question() : accueil()); on('ctx', () => { S.ct = CT(); S.ct.q = JOUR() + 1; garder(); const b = $('#ctb'); if (b) b.closest('.band').remove(); }); };
const ligne = () => { const d = H()[H().length - 1]; return `<button id="k6">${ic('cible')}<span>Mon contrôle<small>${commence() ? 'Commencé, touche pour reprendre' : d ? `${sur(d.n)} le ${dateFr(d.j)}${pret() ? ', le suivant est prêt' : `, prochain le ${dateFr(prochain())}`}` : 'Dix positions nouvelles, sans aide'}</small></span></button>`; };
return { ecran: accueil, bandeau, brancher, ligne, pret, resultat, composer, mesure, get commence() { return commence(); }, N };
})();
