/* Tout ce qui fait monter : la séance qui s'enchaîne d'un seul bouton, la série de problèmes refaite jusqu'à la maîtrise,
   le chemin par paliers, et le bilan de la semaine. */
window.PROGRES = (() => {
const { $, app, S, save, auj, ic, bi, on, box, chev, prof, pick, mele, show, fenetre, reviser, lecon, PZ, PZI, nivPb, monNiv, SUJ, JOUR, dateFr, BIEN, NL, lid } = EIN, { diagnostic } = EIN.outils;
const nb = x => +x || 0, pl = (n, m) => `${n} ${m}${n > 1 ? 's' : ''}`, cent = (a, b) => b ? Math.round(100 * a / b) : 0, bas1 = t => t.charAt(0).toLowerCase() + t.slice(1);
const plus = (k, n = 1) => { const j = auj(); j[k] = nb(j[k]) + n; };

/* ---------- La série à maîtriser : les mêmes vingt problèmes, refaits jusqu'à les voir d'un coup d'oeil ---------- */
const TAILLE = 20, ECART = [0, 1, 3, 7, 14]; // jours de repos avant chaque passage
const sec = ms => Math.max(1, Math.round(ms / 1000)), rangP = t => t === 1 ? '1er' : t + 'e';
function creer() { // à ton niveau, avec d'abord tes points faibles, et pas plus de quatre problèmes du même genre
  const r = Math.max(560, monNiv().r + GUIDE.ecart()), F = EIN.faibles(), VG = GUIDE.PT[GUIDE.point()].v; let P = []; for (const e of [110, 180, 280, 9e3]) { P = PZ.filter(z => z.r && z.s.length < 8 && !S.pz[z.i] && Math.abs(nivPb(z) - r) < e); if (P.length > 80) break; }
  if (P.length < TAILLE) P = PZ.filter(z => z.s.length < 8 && Math.abs(nivPb(z) - r) < 300); const L = [], n = {}, prendre = (T, max) => { for (const z of mele(T)) { if (L.length >= max) break; const k = z.th || z.k; if (L.includes(z.i) || nb(n[k]) > 3) continue; n[k] = nb(n[k]) + 1; L.push(z.i); } };
  if (VG) prendre(P.filter(VG), 9); prendre(P.filter(z => (z.tt || [z.th]).some(t => F.includes(t))), VG ? 14 : 8); prendre(P, TAILLE); if (L.length < TAILLE) for (const z of mele(P)) if (L.length < TAILLE && !L.includes(z.i)) L.push(z.i);
  S.ser = { n: nb(S.serf) + 1, l: L.sort((a, b) => nivPb(PZI.get(a)) - nivPb(PZI.get(b))), t: 1, i: 0, q: JOUR(), r: [] }; save(); return S.ser;
}
const serie = () => { const s = S.ser; if (!s || !Array.isArray(s.l)) return null; if (s.l.some(i => !PZI.has(i))) s.l = s.l.filter(i => PZI.has(i)); return s.l.length ? s : null; };
const due = () => { const s = serie(); return s ? s.q <= JOUR() ? s.l.length - s.i : 0 : nb(monNiv().n) >= 10 && nb(S.serq) <= JOUR() ? TAILLE : 0; };
const probleme = () => { const s = serie() || creer(); return PZI.get(s.l[Math.min(s.i, s.l.length - 1)]); };
const ligneSerie = () => { const s = serie(), a = s.r[0], n = s.l.length; return `Série ${s.n}, ${rangP(s.t)} passage : <b>${s.i + 1}</b> sur ${n}${s.t > 1 && a ? `<br>Au 1er passage : ${a[0]} justes, ${sec(a[1] / n)} s par problème` : '<br>Ces problèmes reviendront demain, puis dans trois jours'}`; };
function noter(juste, ms) { // rend vrai quand le passage est fini
  const s = serie(), r = s.r[s.t - 1] = s.r[s.t - 1] || [0, 0]; if (juste) r[0]++; r[1] += Math.min(ms, 12e4); s.i++; plus('s'); save(); return s.i >= s.l.length;
}
function finPassage() {
  const s = serie(), n = s.l.length, t = s.t, r = s.r[t - 1], a = s.r[0], bon = r[0] / n, moy = r[1] / n / 1000, su = t > 1 && bon >= .9 && moy <= Math.max(9, a[1] / n / 1000 * .55), H = s.r.slice(); EIN.sub = true; document.body.classList.remove('jeu'); EIN.passe();
  if (su) { S.serf = nb(S.serf) + 1; S.serq = JOUR() + 1; S.ser = null; } else { s.t++; s.i = 0; s.q = JOUR() + ECART[Math.min(t, ECART.length - 1)]; s.l = mele(s.l); } save();
  const mx = Math.max(...H.map(x => x[1])), B = bout('serie'), dem = ECART[Math.min(t, ECART.length - 1)];
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Série ${s.n}</h2></div><div class="prof" style="max-width:700px;margin-bottom:16px"></div><div class="pas4">${H.map((x, i) => `<div><b>${rangP(i + 1)} passage</b><span class="crb"><i style="width:${Math.max(3, cent(x[0], n))}%"></i></span><em>${x[0]} sur ${n}</em><span class="crb tp"><i style="width:${Math.max(3, cent(x[1], mx))}%"></i></span><em>${sec(x[1] / n)} s</em></div>`).join('')}</div><button class="btn" id="enc" style="width:100%;max-width:700px;margin-top:16px">${B ? B[0] : 'Retour aux problèmes'}</button>`;
  prof(su ? `<b>Série maîtrisée !</b> Tu vois ces ${n} problèmes d’un coup d’œil. Demain, je t’en prépare une nouvelle.` : t === 1 ? `<b>${r[0]} sur ${n}, en ${pl(sec(r[1] / n), 'seconde')} par problème.</b> On refait les mêmes demain. C’est la répétition qui grave les idées dans ta tête.` : `<b>${r[0]} sur ${n}, en ${pl(sec(r[1] / n), 'seconde')} par problème.</b> ${bon < .9 ? 'Encore quelques erreurs.' : 'C’est juste, mais encore un peu lent.'} On les refait dans ${dem} jours.`, su ? 'joie' : 'pense');
  $('#ret').onclick = () => show('cours'); on('enc', B ? B[1] : () => show('pb'));
}
const attente = () => { const s = serie(); return s && s.q > JOUR() ? s.q - JOUR() : 0; };

/* ---------- La séance : des étapes choisies pour aujourd'hui, selon le temps que tu as ---------- */
const ouvD2 = () => { const p = window.REPERT && REPERT.prochaine(); return p && p[1][2] < 3 ? p : null; }, finale = () => { const L = FIN.filter(f => !S.fin[f.t]).sort((a, b) => a.n - b.n); return L[0] || FIN[JOUR() % FIN.length]; };
const suiv = () => GUIDE.lecon(); // la leçon qui répond à ton point du moment, sinon la suite du programme
const ETA = { // t : titre, x : précision, fait : terminée ?, go : on y va, m : minutes
  cas: { id: 'j7', t: () => 'Les cases à l’oreille', x: () => `Échauffement, palier ${TETE.palier()} sur 4`, fait: n => nb(auj().e) >= n, go: () => EIN.probleme('coord'), m: () => 1 },
  oei: { id: 'j8', t: () => 'Le coup d’œil', x: () => `Échauffement, palier ${TETE.palierF()} sur 4`, fait: n => nb(auj().v) >= n, go: () => EIN.probleme('flash'), m: () => 2 },
  rev: { id: 'j0', t: () => 'Revoir mes erreurs', x: n => dusN() ? `${pl(Math.min(dusN(), Math.max(1, n - nb(auj().r))), 'position')} de tes parties et problèmes` : 'C’est fait pour aujourd’hui', fait: n => !dusN() || nb(auj().r) >= n, go: n => { const f = () => lancer(); f.muet = 1; reviser(EIN.dus().sort((a, b) => a[1].d - b[1].d).slice(0, Math.max(1, n - nb(auj().r))).map(x => x[0]), f); }, m: n => n * .7 },
  serie: { id: 'j4', t: () => { const s = serie(); return s ? `Ma série, ${rangP(s.t)} passage` : 'Ma série de 20 problèmes'; }, x: n => `${Math.min(n, nb(auj().s))} sur ${n}, à voir de plus en plus vite`, fait: n => nb(auj().s) >= n, go: () => EIN.probleme('serie'), m: n => n * .5 },
  les: { id: 'j1', t: () => { const s = suiv(); return auj().l ? 'Leçon du jour' : s ? 'Leçon : ' + s[0].l[s[1]].t : 'Toutes les leçons sont vues'; }, x: () => auj().l ? `C’est fait, ${lecons()} sur ${NL}` : `${lecons()} sur ${NL} terminées`, fait: () => !!auj().l || !suiv(), go: () => { const s = suiv(); if (s) lecon(s[0], s[1]); }, m: () => 5 },
  pb: { id: 'j2', t: (n, q) => `${q || n} problèmes réglés pour toi`, x: n => `${Math.min(n, nb(auj().p))} sur ${n} aujourd’hui`, fait: n => nb(auj().p) >= n, go: () => EIN.probleme('guide'), m: (n, q) => q || n },
  ouv: { id: 'j5', t: () => { const p = window.REPERT && REPERT.prochaine(); return p ? 'Ouverture : ' + p[0].n : 'Choisir mes ouvertures'; }, x: () => { const p = REPERT.prochaine(); return auj().o ? 'C’est fait pour aujourd’hui' : p ? p[1][2] < 3 ? p[1][0] : 'Tu es à jour' : 'Trois simples, pour commencer'; }, fait: () => !!auj().o, go: () => { const p = REPERT.prochaine(); if (p) p[1][1](); else show('ouv'); }, m: () => 4 },
  fin: { id: 'j6', t: () => auj().f ? 'Une finale' : 'Une finale : ' + finale().t, x: () => `${Object.keys(S.fin).length} sur ${FIN.length} réussies`, fait: () => !!auj().f, go: () => EIN.finale(finale()), m: () => 4 },
  jeu: { id: 'j3', t: () => S.partie && S.partie.coach ? 'Reprendre avec ton coach' : 'Une partie avec ton coach', x: () => S.partie && S.partie.coach ? SEANCE.OBJ[S.partie.coach.o].t : SEANCE.objectif(), fait: () => !!auj().g, go: () => S.partie && S.partie.coach ? EIN.partie(S.partie) : SEANCE.ecran(), m: () => 15 }
};
const dusN = () => EIN.dus().length, lecons = () => Object.keys(S.les).length, TPS = [10, 20, 40], temps = () => TPS.includes(S.tps) ? S.tps : 20;
function composer(m) {
  const E = [], n = dusN(), d = due(), J = JOUR(), L = suiv(), G = GUIDE.point(), ca = TETE.echauffe && TETE.echauffe(), oe = TETE.vif(), ec = m > 10 || J % 2, /* un échauffement : les cases à l'oreille, puis le coup d'œil, à tour de rôle */ O = ouvD2() || !(S.ovc || []).length; if (ec && (ca || oe)) E.push([ca && (!oe || J % 4 < 2) ? 'cas' : 'oei', 1]); if (n) E.push(['rev', Math.min(n, m < 15 ? 4 : m < 30 ? 6 : 10)]); E.push(d ? ['serie', nb(auj().s) + Math.min(d, m < 15 ? 10 : TAILLE)] : ['pb', m < 15 || n ? 5 : 10]);
  if (m < 15) E.push(L && (J % 2 || !O) ? ['les', 1] : G === 'finale' ? ['fin', 1] : O ? ['ouv', 1] : ['fin', 1]); else { if (L) E.push(['les', 1]); E.push(G === 'finale' ? ['fin', 1] : O && (G === 'ouverture' || J % 3 || !L) ? ['ouv', 1] : ['fin', 1]); }
  if (m > 30) { if (d) E.push(['pb', 5]); E.push(['jeu', 1]); } return E;
}
function seance() { // fixée pour la journée ; elle change seulement si tu changes de durée
  const s = S.sc; if (s && s.d === JOUR() && s.m === temps() && Array.isArray(s.e) && s.e.every(x => ETA[x[0]])) return s; return S.sc = { d: JOUR(), m: temps(), e: composer(temps()) };
}
const faite = x => ETA[x[0]].fait(x[1]), ici = () => seance().e.findIndex(x => !faite(x));
let en = 0, garde = 0, etape = '', t0 = 0, no = -1;
function lancer() { // commence, continue ou termine : toujours le même bouton
  const s = seance(), i = ici(); if (!en) { en = 1; if (!t0) t0 = Date.now(); } if (i < 0) return terminer(); const [k, n] = s.e[i]; etape = k; no = i; garde = 1; try { ETA[k].go(n); } finally { garde = 0; } save(); fil(); annonce(`Étape ${i + 1} sur ${s.e.length}`, ETA[k].t(n, s.e[i][2]));
}
const bout = k => { if (!en || etape !== k) return window.QUOTI ? QUOTI.bout(k) : null; const x = seance().e[no]; fil(); if (!x || x[0] !== k || !faite(x)) return null; return [ici() < 0 ? 'Finir ma séance' : 'Étape suivante', lancer]; }; // le bouton à montrer quand l'étape est faite
function apresOeil() { // dans la séance : d'abord repérer les pièces sans défense, puis les prendre en vrai
  if (!en || etape !== 'pb') return false; const x = seance().e[no]; if (!x) return false; if (faite(x)) { lancer(); return true; } if (nb(auj().p) * 2 < x[1]) return false; EIN.probleme('guide'); return true;
}
function passe(t) { if (window.QUOTI) QUOTI.passe(); if (!garde && en && !(t === 'pb' && etape === 'pb')) { en = 0; fil(); } } // tu es parti ailleurs : la séance attend sur l'accueil
function fil() { // un trait par étape, tout en haut
  let f = $('#fil'); if (!en) { if (f) f.remove(); return; } if (!f) { f = document.createElement('div'); f.id = 'fil'; f.setAttribute('aria-hidden', 'true'); document.body.append(f); }
  f.innerHTML = seance().e.map((x, i) => `<i class="${faite(x) ? 'ok' : i === no ? 'ici' : ''}"></i>`).join('');
}
function annonce(a, b) { const v = $('#anc'); if (v) v.remove(); const d = document.createElement('div'); d.id = 'anc'; d.setAttribute('role', 'status'); d.innerHTML = `<b>${a}</b>${b}`; document.body.append(d); setTimeout(() => d.remove(), 2300); }
const theme = (z, v) => { const w = sem(JOUR()); if (!S.jt || S.jt.w !== w) S.jt = { w }; if (v === 1) for (const t of z.tt || [z.th]) if (t) S.jt[t] = nb(S.jt[t]) + 1; };
const actif = j => { const x = (S.jl || {})[j]; return !!x && (nb(x.p) + nb(x.s) + nb(x.l) + nb(x.g) + nb(x.r) + nb(x.o) + nb(x.f)) > 0; }, suite = () => { let j = JOUR(), n = 0; if (!actif(j)) j--; while (actif(j)) { n++; j--; } return n; };
function terminer() {
  const s = seance(), j = auj(), min = Math.max(1, Math.round((Date.now() - (t0 || Date.now())) / 6e4)), n = suite(), T = nb(j.p) + nb(j.s), dm = Object.values(S.rev).filter(r => r.d === JOUR() + 1).length; en = 0; t0 = 0; fil(); EIN.sub = true; EIN.passe(); document.body.classList.remove('jeu'); scrollTo(0, 0);
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Séance terminée</h2></div><div class="prof" style="max-width:700px;margin-bottom:16px"></div><div class="stats fs"><span><b>${min}</b>minute${min > 1 ? 's' : ''}</span>${T ? `<span><b>${nb(j.k)} / ${T}</b>problèmes justes du premier coup</span>` : ''}<span><b>${n}</b>jour${n > 1 ? 's' : ''} d’affilée</span></div><div class="duo"><button class="btn" id="enc">Retour à l’accueil</button><button class="btn alt" id="plu">Encore un peu</button></div>`;
  prof(`<b>${pick(['Séance bouclée ! Tu es une machine !', 'Voilà du bon travail ! Tape là !', 'Et c’est comme ça qu’on devient roi !'])}</b> ${n > 2 ? `${n} jours d’affilée : la régularité bat le talent.` : 'Un peu chaque jour vaut mieux que beaucoup le dimanche.'}${dm ? ` Demain, ${pl(dm, 'position')} à revoir.` : ''}`, 'fou');
  $('#ret').onclick = () => show('cours'); on('enc', () => show('cours')); on('plu', () => { s.e.push(j.g ? ['pb', nb(j.p) + 5, 5] : ['jeu', 1]); save(); lancer(); });
}
const reste = () => [...(window.CAFE && S.caf && !CAFE.fait() && new Date().getHours() < 12 ? ['ton café'] : []), ...(CONTROLE.pret() ? ['ton contrôle'] : []), ...seance().e.filter(x => !faite(x)).map(([k, n]) => ({ cas: 'les cases à l’oreille', oei: 'le coup d’œil', rev: `${pl(Math.min(dusN(), n), 'erreur')} à revoir`, serie: 'ta série de problèmes', les: 'une leçon', pb: pl(Math.max(1, n - nb(auj().p)), 'problème'), ouv: 'une ouverture', fin: 'une finale', jeu: 'une partie' })[k])]; // pour le rappel quotidien

/* L'accueil : le temps que tu as, un bouton, et le détail */
function accueil() {
  noterSemaine(); const s = seance(), i = ici(), E = s.e.some(x => x[0] === 'jeu') ? s.e : [...s.e, ['jeu', 1]], mn = s.e.filter(x => !faite(x)).reduce((t, [k, n, q]) => t + ETA[k].m(n, q), 0), commence = s.e.some(faite);
  return `<section class="sea"><div class="seat"><h2>Ma séance</h2><div class="tps" role="group" aria-label="Temps disponible">${TPS.map(m => `<button data-m="${m}" aria-pressed="${m === s.m}">${m} min</button>`).join('')}</div></div>
<button class="btn" id="go1">${i < 0 ? 'Encore un peu' : commence ? `Reprendre, étape ${i + 1} sur ${s.e.length}` : 'Commencer'}</button><p class="info">${i < 0 ? `<b>Séance faite.</b> ${suite() > 1 ? `${suite()} jours d’affilée.` : 'À demain.'}` : `Tout s’enchaîne tout seul, environ ${Math.max(3, Math.round(mn))} minutes.`}</p>${GUIDE.carte()}<details class="etp"><summary><span>${pl(s.e.length, 'étape')}<span class="pts5">${s.e.map(x => `<i class="${faite(x) ? 'ok' : ''}"></i>`).join('')}</span></span>${chev}</summary><div class="jour">${E.map(([k, n, q], x) => `<button id="${ETA[k].id}" data-e="${k}" class="${faite([k, n]) ? 'fait' : ''}">${box(faite([k, n]))}<span>${ETA[k].t(n, q)}<small>${x >= s.e.length ? 'En plus, si tu as le temps' : ETA[k].x(n)}</small></span></button>`).join('')}</div></details></section>`;
}
const bande = () => bilanPret() ? '<div class="band"><button id="bsem"><b>Ton bilan de la semaine est prêt</b><small>Ce qui a progressé, et tes trois objectifs</small></button></div>' : '';
function brancher() {
  on('go1', () => { if (ici() < 0) { const s = seance(), j = auj(); s.e.push(j.g ? ['pb', nb(j.p) + 5, 5] : ['jeu', 1]); save(); } lancer(); }); on('bsem', () => semaine(1)); GUIDE.brancher();
  app.querySelectorAll('.tps [data-m]').forEach(b => b.onclick = () => { S.tps = +b.dataset.m; save(); show('cours'); });
  app.querySelectorAll('.jour [data-e]').forEach(b => b.onclick = () => { const k = b.dataset.e, i = seance().e.findIndex(x => x[0] === k && !faite(x)); if (k === 'rev' && !dusN()) return reviser(true); if (k === 'les' && !suiv()) return; if (i < 0) { if (k === 'serie' && !due()) return serieFiche(); return ETA[k].go(k === 'rev' ? dusN() : 1); } en = 1; if (!t0) t0 = Date.now(); etape = k; no = i; garde = 1; try { ETA[k].go(seance().e[i][1]); } finally { garde = 0; } fil(); });
}
function serieFiche() { const a = attente(), s = serie(); const d = fenetre('Ma série', `<p>${s ? `Tu as fini le ${rangP(s.t - 1)} passage. Laisse reposer : le suivant est ${a > 1 ? `dans ${a} jours` : 'demain'}.` : 'Ta prochaine série arrive demain.'}</p><p>Refaire les mêmes problèmes, de plus en plus vite, c’est ce qui apprend à voir les bonnes idées sans les chercher.</p>${s ? '<div class="bcb"><button class="btn" id="sok">D’accord</button><button class="btn alt" id="snow">La refaire maintenant</button></div>' : ''}`); const f = (id, g) => { const b = d.querySelector('#' + id); if (b) b.onclick = () => { window.lexFermer(); g(); }; }; f('sok', () => {}); f('snow', () => { s.q = JOUR(); save(); EIN.probleme('serie'); }); }

/* ---------- Le carnet : ce que tu as fait chaque jour, et une photo au début de chaque semaine ---------- */
let dern = Date.now();
function journal() { // appelé à chaque sauvegarde, sans rien enregistrer lui-même
  const j = auj(), J = JOUR(), T = S.jl = S.jl || {}, x = T[J] = T[J] || {}; for (const k of ['p', 's', 'k', 'l', 'o', 'g', 'r', 'f', 'L', 'e', 'v', 'cf']) if (nb(j[k]) > nb(x[k])) x[k] = nb(j[k]);
  const n = Date.now(), d = n - dern; dern = n; if (d > 0 && d < 18e4) x.t = nb(x.t) + Math.round(d / 1000); const K = Object.keys(T); if (K.length > 75) for (const k of K.sort((a, b) => a - b).slice(0, K.length - 75)) delete T[k];
}
const sem = J => Math.floor((J + 3) / 7), lundi = w => w * 7 - 3; // le jour 0 était un jeudi
const photo = () => ({ pe: S.pe ? S.pe.r : 0, ni: Math.round(nb(S.nivE)), ac: nb(S.acquis), le: lecons(), ou: REPERT.connues(), mt: MEUTE.battus(), fi: Object.keys(S.fin).length, se: nb(S.serf), pt: Object.fromEntries(Object.entries(S.pt || {}).filter(([, q]) => q[1] >= 1.5).map(([k, q]) => [k, cent(q[0], q[1])])) });
function noterSemaine() { const w = sem(JOUR()), H = S.hb = S.hb || {}; if (H[w]) return; H[w] = photo(); const K = Object.keys(H).sort((a, b) => a - b); while (K.length > 14) delete H[K.shift()]; save(); }
const jours = w => Array.from({ length: 7 }, (_, i) => (S.jl || {})[lundi(w) + i] || null), somme = (w, k) => jours(w).reduce((t, x) => t + nb(x && x[k]), 0), nJours = w => Array.from({ length: 7 }, (_, i) => actif(lundi(w) + i)).filter(Boolean).length;
const bilanPret = () => { const w = sem(JOUR()); return S.hbv !== w && nJours(w - 1) > 1; };
/* Trois objectifs concrets pour la semaine, tirés de tes résultats */
function objectifs(w) {
  const F = EIN.faibles()[0], a = MEUTE.L[MEUTE.actuel()], n = Math.min(6, Math.max(3, nJours(w - 1) + 1)), H = (S.hb || {})[w] || photo(), L = EIN.suivante(); const O = [[`T’entraîner ${n} jours`, nJours(w), n, () => show('cours')]];
  O.push([`Battre ${MEUTE.nm(a)}`, Math.min(2, nb((S.mt || {})['v' + MEUTE.actuel()])), 2, () => MEUTE.ecran()]); if (L) O.push(['Voir trois leçons', lecons() - nb(H.le), 3, () => lecon(L[0], L[1])]); else O.push(['Réussir trois finales', Object.keys(S.fin).length - nb(H.fi), 3, () => show('fin')]);
  if (F) O.push([`Travailler : ${F.toLowerCase()}`, Math.min(20, nb((S.jt || {})[F])), 20, () => EIN.probleme(F)]); return O.slice(0, F ? 4 : 3);
}
function semaine(av = 0) { // av : 1 = la semaine passée
  const w = sem(JOUR()) - (av ? 1 : 0), H = S.hb || {}, d = H[w], f = av ? H[w + 1] : photo(), J = jours(w), P = somme(w, 'p') + somme(w, 's'), ok = somme(w, 'k'), t = Math.round(somme(w, 't') / 60), pp = somme(w - 1, 'p') + somme(w - 1, 's'); if (av) { S.hbv = w + 1; save(); }
  const ec = (a, b) => d && f && nb(b) !== nb(a) && nb(a) ? `<i class="${b > a ? 'mieux' : 'moins'}">${b > a ? '+' : '−'}${Math.abs(b - a)}</i>` : '', th = d && f ? Object.keys(f.pt).filter(k => k in d.pt).map(k => [k, f.pt[k] - d.pt[k], f.pt[k]]).sort((a, b) => b[1] - a[1]) : [], up = th.filter(x => x[1] > 4).slice(0, 3), dn = th.filter(x => x[1] < -4).slice(-2).reverse(), D = diagnostic()[0], G = S.hist.filter(h => sem(h.d) === w), O = objectifs(sem(JOUR()));
  show('cours'); EIN.sub = true; scrollTo(0, 0);
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>${av ? 'La semaine passée' : 'Ma semaine'}</h2></div><div class="prof" style="max-width:700px;margin-bottom:16px"></div>
<div class="sem7">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((x, i) => { const k = lundi(w) + i; return `<span class="${actif(k) ? 'on' : ''} ${k === JOUR() ? 'auj' : ''}"><i>${UNIVERS.patte}</i>${x}</span>`; }).join('')}</div>
<div class="stats fs"><span><b>${t < 60 ? t + ' min' : Math.floor(t / 60) + ' h ' + String(t % 60).padStart(2, '0')}</b>d’entraînement</span><span><b>${P}</b>problème${P > 1 ? 's' : ''}${P ? `, ${cent(ok, P)} % du premier coup` : ''}</span>${[[somme(w, 'L') || J.filter(x => x && x.l).length, 'leçon'], [G.length || J.filter(x => x && x.g).length, 'partie']].map(([n, m]) => `<span><b>${n}</b>${m}${n > 1 ? 's' : ''}</span>`).join('')}</div>
<div class="deuxb"><section class="pad2"><h3>Ton niveau</h3>${[['En problèmes', d && d.pe, f && f.pe], ['En partie', d && d.ni, f && f.ni], ['Erreurs corrigées', d && d.ac, f && f.ac], ['Ouvertures bien connues', d && d.ou, f && f.ou], ['Loups dépassés', d && d.mt, f && f.mt]].filter(x => x[2]).map(([n, a, b]) => `<p class="ligp"><span>${n}</span><b>${b}</b>${ec(a, b)}</p>`).join('') || '<p class="info">Résous quelques problèmes et joue une partie : tes chiffres apparaîtront ici.</p>'}</section>
<section class="pad2"><h3>${up.length ? 'Ce qui progresse' : 'Ce qui compte'}</h3>${up.map(([k, x, v]) => `<p class="ligp"><span>${k}</span><b>${v} %</b><i class="mieux">+${x}</i></p>`).join('') || `<p class="info">${pp || P ? 'Les progrès par thème se voient après deux semaines de problèmes.' : 'Une semaine de travail, et je te montre ce qui avance.'}</p>`}${dn.length ? `<h3 style="margin-top:12px">À reprendre</h3>${dn.map(([k, x, v]) => `<p class="ligp"><span>${k}</span><b>${v} %</b><i class="moins">−${-x}</i></p>`).join('')}` : ''}</section></div>
<h2 class="t2">Tes objectifs de la semaine</h2><div class="obj">${O.map(([n, v, m], i) => `<button data-i="${i}" class="${v >= m ? 'fait' : ''}">${box(v >= m)}<span>${n}<span class="crb"><i style="width:${Math.min(100, Math.max(0, cent(v, m)))}%"></i></span></span><em>${Math.max(0, Math.min(v, m))} / ${m}</em></button>`).join('')}</div>`;
  prof(nJours(w) ? `<b>${pl(nJours(w), 'jour')} d’entraînement.</b> ${up.length ? `Tu progresses en ${up[0][0].toLowerCase()}. ` : ''}${D ? `Ce qui te coûte le plus : <b>${SUJ[D[0]].n.toLowerCase()}</b>. ${SUJ[D[0]].c}` : 'Joue une partie : je te dirai ce qui te coûte le plus.'}` : 'La semaine commence. Voici ce que je te propose.', 'pense');
  $('#ret').onclick = () => show('cours'); $('.obj').onclick = e => { const b = e.target.closest('[data-i]'); if (b) O[b.dataset.i][3](); };
}

/* ---------- Le chemin : dix paliers, du louveteau au maître ---------- */
const PAL = [
  ['Louveteau', 'Tu découvres le jeu', { le: 16, pe: 650, mt: 1 }], ['Jeune loup', 'Débutant', { le: 24, pe: 850, mt: 3, fi: 3 }], ['Éclaireur', 'Joueur occasionnel', { le: 36, pe: 1000, mt: 4, fi: 6, ou: 1 }],
  ['Chasseur', 'Bon joueur occasionnel', { le: 49, pe: 1200, mt: 5, fi: 10, ou: 3, se: 1 }], ['Traqueur', 'Joueur de club', { le: 58, pe: 1400, mt: 7, fi: 15, ou: 5, se: 2 }], ['Loup de tête', 'Bon joueur de club', { le: 69, pe: 1600, mt: 8, fi: 20, ou: 8, se: 4, pr: 78 }],
  ['Chef de chasse', 'Fort joueur de club', { le: 85, pe: 1800, mt: 9, fi: 26, ou: 11, se: 6, pr: 82 }], ['Grand loup', 'Expert', { le: 100, pe: 2000, mt: 10, fi: 32, ou: 14, se: 8, pr: 85 }], ['Loup blanc', 'Candidat maître', { le: 115, pe: 2200, mt: 11, fi: 38, ou: 18, se: 10, pr: 88 }], ['Alpha', 'Maître', { le: 115, pe: 2400, mt: 13, fi: 42, ou: 22, se: 12, pr: 90 }]
];
const CRI = { le: ['Leçons vues', () => { const s = EIN.suivante(); if (s) lecon(s[0], s[1]); else show('cours'); }], pe: ['Niveau en problèmes', () => EIN.probleme('mix')], mt: ['Loups dépassés', () => MEUTE.ecran()], fi: ['Finales réussies', () => show('fin')], ou: ['Ouvertures bien connues', () => show('ouv')], se: ['Séries maîtrisées', () => due() ? EIN.probleme('serie') : serieFiche()], pr: ['Précision, tes 5 dernières parties', () => show('jouer')] };
const valeurs = () => ({ le: lecons(), pe: S.pe ? S.pe.r : 0, mt: MEUTE.battus(), fi: Object.keys(S.fin).length, ou: REPERT.connues(), se: nb(S.serf), pr: S.hist.length > 4 ? Math.round(S.hist.slice(-5).reduce((t, h) => t + h.p, 0) / 5) : 0 });
const tenu = (i, v) => Object.entries(PAL[i][2]).every(([k, n]) => v[k] >= n), palier = () => { const v = valeurs(); let i = 0; while (i < PAL.length && tenu(i, v)) i++; return i; }; // le premier palier pas encore atteint
const part = (i, k, v) => { const b = i ? nb(PAL[i - 1][2][k]) : k === 'pe' ? 400 : k === 'pr' ? 50 : 0, n = PAL[i][2][k]; return Math.max(0, Math.min(1, (v[k] - Math.min(b, n - 1)) / (n - Math.min(b, n - 1)))); }, avance = i => { const v = valeurs(), K = Object.keys(PAL[i][2]); return Math.round(100 * K.reduce((t, k) => t + (v[k] >= PAL[i][2][k] ? 1 : part(i, k, v)), 0) / K.length); };
function chemin() {
  const v = valeurs(), i = palier(), h = Math.min(i, PAL.length - 1), [n, x, C] = PAL[h], K = Object.keys(C), m = K.filter(k => v[k] < C[k]).sort((a, b) => part(h, b, v) - part(h, a, v)); show('cours'); EIN.sub = true; scrollTo(0, 0);
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Mon chemin</h2></div><div class="prof" style="max-width:700px;margin-bottom:16px"></div>
${i < PAL.length ? `<section class="pal"><div class="palt"><span><small>Palier ${h + 1} sur ${PAL.length}</small><h3>${n}</h3><small>${x}</small></span><b>${avance(h)} %</b></div>${K.map(k => `<button class="crit ${v[k] >= C[k] ? 'fait' : ''}" data-k="${k}">${box(v[k] >= C[k])}<span>${CRI[k][0]}<span class="crb"><i style="width:${Math.round(100 * (v[k] >= C[k] ? 1 : part(h, k, v)))}%"></i></span></span><em>${v[k] || 0} / ${C[k]}</em></button>`).join('')}</section>` : ''}
<h2 class="t2">Les dix paliers</h2><div class="az pals">${PAL.map(([a, b], j) => `<div class="row ${j < i ? 'fait' : ''} ${j === i ? 'ici' : ''}">${box(j < i)}<span>${j + 1}. ${a}<small>${b}</small></span></div>`).join('')}</div><button class="ligne" id="sem" style="margin-top:14px">${ic('bar')}<span>Ma semaine<small>Ce que tu as fait, ce qui progresse, tes objectifs</small></span></button>`;
  prof(i >= PAL.length ? '<b>Tous les paliers sont franchis.</b> Il ne reste plus qu’à t’inscrire à un vrai tournoi.' : m.length ? `Pour devenir <b>${n}</b>, il te manque ${m.length > 1 ? `${m.length} choses` : 'une seule chose'}. La plus proche : <b>${bas1(CRI[m[0]][0])}</b>, ${v[m[0]] || 0} sur ${C[m[0]]}. Touche une ligne pour y travailler.` : '', 'joie');
  $('#ret').onclick = () => show('cours'); on('sem', () => semaine()); app.querySelectorAll('.crit').forEach(b => b.onclick = () => CRI[b.dataset.k][1]());
}
const tuile = () => { const i = palier(); return i >= PAL.length ? 'Tous les paliers franchis' : `Palier ${i + 1}, ${avance(i)} %`; };
/* Un palier vient d'être franchi ? On le fête une seule fois */
function fete() { const i = palier(); if (S.pal === undefined) { S.pal = i; return; } if (i <= S.pal) return; S.pal = i; save(); setTimeout(() => { if ($('.lex') || EIN.sub) return; fenetre(`Palier franchi : ${PAL[i - 1][0]}`, `<p>${PAL[i - 1][1]} : c’est ton nouveau niveau de travail.</p>${PAL[i] ? `<p>Prochain palier : <b>${PAL[i][0]}</b>. ${Object.entries(PAL[i][2]).filter(([k, n]) => valeurs()[k] < n).slice(0, 3).map(([k, n]) => `${CRI[k][0].toLowerCase()} : ${n}`).join(', ')}.</p>` : ''}`); }, 600); }
return { bande, photo, theme, accueil, brancher, lancer, bout, apresOeil, passe, reste, journal, plus, probleme, noter, finPassage, ligneSerie, serie, due, attente, serieFiche, semaine, chemin, tuile, fete, seance, composer, palier, avance, PAL, CRI, valeurs, creer, suite, sem, get en() { return en; } };
})();
