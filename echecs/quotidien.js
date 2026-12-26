/* « Entraînement quotidien » : une seule carte en haut de l'accueil, quatre arrêts, un seul gros bouton qui mène toujours au suivant.
   Le café, la règle du jour, une partie, mes erreurs. Rien n'est obligé : je touche un arrêt pour le faire avant les autres, et tout revient ici.
   Le café et « Ma séance » restent entiers, juste dessous, dans « À la carte ».
   Ce qui est fait se lit dans ce qui existe déjà (le café du jour, le carnet du jour) ; en plus : auj().er, mes erreurs revues aujourd'hui, et S.qj, la partie que je préfère. */
window.QUOTI = (() => {
const { $, app, S, save, auj, ic, on, chev, pick, show, JOUR, dus, reviser, lecon, lid, cap0 } = EIN, { Game } = Chess;
const ORDRE = ['caf', 'or', 'jeu', 'err'], NOM = { caf: ['cafe', 'Café'], or: ['regle', 'Règle'], jeu: ['jouer', 'Partie'], err: ['refaire', 'Erreurs'] }, nb = x => +x || 0, pl = (n, m) => `${n} ${m}${n > 1 ? 's' : ''}`;
if (!EIN.I.refaire) EIN.I.refaire = EIN.I.redo;

/* ---------- Où j'en suis ---------- */
const nommer = k => k === 'or' && (regle() || {}).rb ? ['ruse', 'Piège'] : NOM[k];
function regle() { // un jour sur deux, un coup de roublard. Sinon, la règle du jour : une règle d'or pas encore vue, d'abord celle que j'oublie le plus en partie ; quand elles sont toutes vues, la leçon qui répond à mes erreurs
  const C = REGLES.C, O = S.rgo || {}, L = C.l.map((_, i) => i).filter(i => !S.les[lid(C, i)]).sort((a, b) => (nb(O[b]) > 1 ? nb(O[b]) : 0) - (nb(O[a]) > 1 ? nb(O[a]) : 0) || a - b); const K = ROUB.C, M = K.l.map((_, i) => i).filter(i => !S.les[lid(K, i)]); if (M.length && (!L.length || JOUR() % 2)) return { c: K, i: M[0], rb: 1 }; if (L.length) return { c: C, i: L[0], or: 1 }; const s = GUIDE.lecon(); return s ? { c: s[0], i: s[1] } : null;
}
function erreurs() { // celles qui reviennent aujourd'hui ; sinon, celles de ma partie du jour, tout de suite
  const D = dus().sort((a, b) => a[1].d - b[1].d).map(x => x[0]); if (D.length) return { L: D.slice(0, 6), n: Math.min(6, D.length) }; const F = Object.entries(S.rev).filter(([, r]) => r.q === JOUR() && !r.p).map(x => x[0]).slice(-5); return { L: F, n: F.length, libre: 1 };
}
const fait = k => k === 'caf' ? CAFE.fait() : k === 'or' ? !!auj().l || !regle() : k === 'jeu' ? !!auj().g : !!auj().er || !!auj().g && !erreurs().n, suivant = () => ORDRE.find(k => !fait(k)) || '';
const actif = j => { const x = (S.jl || {})[j]; return !!x && ['p', 's', 'l', 'g', 'r', 'o', 'f', 'cf'].some(k => nb(x[k]) > 0); }, suite = () => { let j = JOUR(), n = 0; if (!actif(j)) j--; while (actif(j)) { n++; j--; } return n; };

/* ---------- La carte ---------- */
let vu = '', en = '', garde = 0; // vu : l'arrêt que je regarde, si ce n'est pas le suivant ; en : celui que j'ai lancé d'ici
const PART = { rep: ['Reprendre', () => EIN.partie(S.partie)], coa: ['Mon coach', () => SEANCE.ecran()], meu: ['La meute', () => MEUTE.ecran()], fil: ['Filou', () => ROUB.jouer()], trn: ['Tournoi', () => COUPES.page()], lib: ['Partie libre', () => { show('jouer'); const z = $('#libre'); if (z) scrollTo(0, z.getBoundingClientRect().top + scrollY - 12); }] };
const encours = () => S.partie && S.partie.u && S.partie.u.length > 0, choix = () => S.qj && S.qj !== 'rep' && PART[S.qj] ? S.qj : 'coa'; let part = '';
const DIT = { rep: () => { const P = S.partie; return P.loup !== undefined ? `Ta partie contre ${MEUTE.L[P.loup].n} t’attend.` : P.fil ? 'Ta partie contre Filou t’attend.' : P.coach ? 'Ta partie avec ton coach t’attend.' : `Ta partie contre ${P.elo} Elo t’attend.`; }, coa: () => 'Il t’explique, et il t’arrête à chaque erreur.', meu: () => `${MEUTE.L[MEUTE.actuel()].n} t’attend. Sans aide.`, fil: () => 'Il tente ses pièges, sans prévenir.', trn: () => COUPES.sous() + '.', lib: () => `Contre ${Math.round(S.elo || 800)} Elo, comme tu veux.` };
const FINI = ['Tout est fait ! Tes neurones réclament une médaille.', 'Journée complète ! Même la lumière n’a pas fait mieux.', 'Quatre sur quatre ! Je tire la langue de bonheur.'];
function zone(k) { // ce que montre la carte pour cet arrêt : [ce qu'il y a dedans, le texte du bouton]
  if (!k) return [`<p><b>${FINI[JOUR() % FINI.length]}</b>${suite() > 1 ? ` ${suite()} jours de suite.` : ''}</p>`, 'Une course, pour le plaisir'];
  if (k === 'caf') { const c = CAFE.etat(); return c.fait ? ['<p>Ton café est bu. Une autre tasse, avec d’autres exercices ?</p>' + CAFE.tailles(undefined, 'Reprendre une tasse'), ''] : c.n ? [CAFE.fil(), 'Reprendre mon café'] : [CAFE.tailles(c.t, 'La taille de ta tasse'), 'Première gorgée']; }
  if (k === 'or') { const r = regle(); if (!r) return ['<p>Tu as vu toutes les leçons. Chapeau !</p>', '']; const l = r.c.l[r.i]; return [`<div class="qor"><canvas aria-hidden="true"></canvas><span><small>${r.or ? `Règle d’or ${r.i + 1} sur ${r.c.l.length}` : r.rb ? `Coup de roublard ${r.i + 1} sur ${r.c.l.length}` : r.c.t}</small><b>${l.t}</b>${l.m ? `<em>${l.m}</em>` : ''}</span></div>`, fait(k) ? r.rb ? 'Encore un' : 'Encore une' : r.or ? 'Voir ma règle' : r.rb ? 'Voir le piège' : 'Voir ma leçon']; }
  if (k === 'jeu') { const L = [...(encours() ? ['rep'] : []), 'coa', 'meu', 'fil', 'trn', 'lib'], p = L.includes(part) ? part : L[0] === 'rep' ? 'rep' : choix(); part = p; return [`<div class="qpa" role="group" aria-label="Quelle partie ?">${L.map(x => `<button data-qp="${x}" aria-pressed="${x === p}">${PART[x][0]}</button>`).join('')}</div><p>${DIT[p]()}</p>`, p === 'rep' ? 'Reprendre ma partie' : fait(k) ? 'Encore une partie' : 'Jouer']; }
  const e = erreurs(); return [`<p>${e.n ? `${pl(e.n, 'position')} ${e.libre ? 'de ta partie du jour' : 'que tu avais ratée' + (e.n > 1 ? 's' : '')}. Cette fois, tu trouves.` : auj().er ? 'C’est fait. Celles que tu as réussies reviendront plus tard, pour être sûr.' : 'Rien à revoir pour l’instant. Les erreurs de ta partie arriveront ici.'}</p>`, e.n && (!auj().er || !e.libre) ? e.n > 1 ? 'Revoir mes erreurs' : 'Revoir mon erreur' : ''];
}
const semaine = () => { const J = JOUR(), l = Math.floor((J + 3) / 7) * 7 - 3; return `<div class="qus" role="img" aria-label="${suite() > 1 ? `${suite()} jours de suite` : 'Ta semaine'}">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((x, i) => `<i class="${actif(l + i) ? 'on' : ''} ${l + i === J ? 'auj' : ''}">${actif(l + i) ? ic('ok') : x}</i>`).join('')}</div>`; };
function dedans() {
  const s = suivant(), k = vu || s, [h, t] = zone(k); return `<div class="quh"><h2>Entraînement quotidien</h2>${semaine()}</div><div class="qua" role="group" aria-label="Les quatre arrêts">${ORDRE.map(x => `<button data-qa="${x}" class="${fait(x) ? 'ok' : ''} ${x === s ? 'ici' : ''}" aria-pressed="${x === k}"><i>${ic(nommer(x)[0])}</i>${nommer(x)[1]}</button>`).join('')}</div><div class="quz">${h}</div>${t ? `<button class="btn" id="quo">${t}</button>` : ''}`;
}
const carte = () => { vu = ''; part = ''; return `<section class="quo" id="quoz">${dedans()}</section><details class="qud"><summary><span><b>À la carte</b><small>Le café en détail, ou une séance de 10, 20 ou 40 minutes</small></span>${chev}</summary>${CAFE.carte()}${PROGRES.accueil()}</details>`; };
function brancher() {
  const z = $('#quoz'); if (!z) return; const r = regle(), c = z.querySelector('.qor canvas'); if (c && r) { const l = r.c.l[r.i]; if (r.or || r.rb) PLANCHE.poser(c, (r.rb ? ROUB : REGLES).image(l)); else { const g = new Game(l.s[0].f); PLANCHE.poser(c, { g, ori: g.t }); } }
  z.querySelectorAll('[data-qa]').forEach(b => b.onclick = () => { vu = b.dataset.qa === suivant() ? '' : b.dataset.qa; refaire(`[data-qa="${b.dataset.qa}"]`); }); z.querySelectorAll('[data-qp]').forEach(b => b.onclick = () => { part = b.dataset.qp; if (part !== 'rep') { S.qj = part; save(); } refaire(`[data-qp="${part}"]`); });
  z.querySelectorAll('[data-taz]').forEach(b => b.onclick = () => { const i = +b.dataset.taz; if (CAFE.etat().fait) return lancer('caf', () => CAFE.resservir(i)); CAFE.choisir(i); refaire(`[data-taz="${i}"]`); const d = $('#cafz'); if (d) { d.outerHTML = CAFE.carte(); CAFE.brancher(); } }); on('quo', () => aller(vu || suivant())); if (!suivant() && !auj().fq) { auj().fq = 1; save(); setTimeout(pluie, 300); } const d = $('.qud'); if (d) d.onclick = e => { if (e.target.closest('[data-taz]')) setTimeout(() => refaire(), 0); }; /* la tasse choisie plus bas se voit aussi ici */
}
const refaire = q => { const z = $('#quoz'); if (!z) return; z.innerHTML = dedans(); brancher(); const f = q && z.querySelector(q); if (f) f.focus({ preventScroll: true }); };
function pluie() { // une petite pluie de papier : les quatre arrêts faits, un record, une coupe
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || $('.cnf')) return; const d = document.createElement('div'), C = ['#ffe07a', '#8adbb1', '#ff9d8f', '#a9c9ff', '#f6f1e1']; d.className = 'cnf'; d.setAttribute('aria-hidden', 'true');
  d.innerHTML = Array.from({ length: 36 }, (_, i) => `<i style="left:${i * 37 % 100}%;background:${C[i % 5]};--x:${i * 53 % 90 - 45}px;--r:${i * 97 % 720 - 360}deg;animation-delay:${i * 29 % 60 / 100}s;animation-duration:${1.7 + i * 17 % 90 / 100}s"></i>`).join(''); document.body.append(d); setTimeout(() => d.remove(), 3500);
}
function lancer(k, f) { en = k; garde = 1; try { f(); } finally { garde = 0; } }
function aller(k) {
  if (!k) return COURSE.page(); if (k === 'caf') return lancer(k, CAFE.etape); if (k === 'or') { const r = regle(); return r && lancer(k, () => lecon(r.c, r.i)); } if (k === 'jeu') return lancer(k, PART[part || choix()][1]);
  const e = erreurs(); if (!e.n) return; const f = () => { auj().er = 1; save(); show('cours'); }; f.muet = 1; f.titre = 'Mes erreurs'; if (e.libre) f.libre = 1; f.sortie = () => show('cours'); lancer(k, () => reviser(e.L, f));
}
const passe = () => { if (!garde) en = ''; }; // je suis parti ailleurs
const bout = k => en === 'or' && k === 'les' || en === 'jeu' && k === 'jeu' && auj().g ? ['Suite de mon entraînement', () => show('cours')] : null; // ce que propose la fin d'une leçon ou d'une partie lancée d'ici
const apres = z => { const b = z && !z.querySelector('#quos') && bout('jeu'); if (!b) return; const e = document.createElement('button'); e.className = 'btn'; e.id = 'quos'; e.style.cssText = 'width:100%;margin-bottom:10px'; e.textContent = b[0]; e.onclick = b[1]; z.prepend(e); const n = z.querySelector('#enc'); if (n) n.className = 'btn alt'; };
const reste = () => [...(CONTROLE.pret() ? ['ton contrôle'] : []), ...ORDRE.filter(k => !fait(k)).map(k => k === 'caf' ? 'ton café' : k === 'or' ? regle().or ? 'ta règle d’or' : regle().rb ? 'un coup de roublard' : 'une leçon' : k === 'jeu' ? 'une partie' : erreurs().n ? `${pl(erreurs().n, 'erreur')} à revoir` : '').filter(Boolean)]; // pour le rappel quotidien
return { pluie, carte, brancher, bout, passe, apres, reste, aller, suivant, fait, erreurs, regle, suite, get en() { return en; } };
})();
