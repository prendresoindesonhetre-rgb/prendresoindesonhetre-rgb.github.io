/* Les ouvertures : rangées par niveau, par technique ou par nom ; celles que tu travailles ; quatre étapes pour bien en connaître une ;
   et les niveaux qui se débloquent quand tu en connais assez. */
window.REPERT = (() => {
const { $, app, S, save, ic, bi, on, box, chev, prof, pick, lire, esc, JOUR, fenetre } = EIN;

/* ---------- Les techniques : l'idée commune à plusieurs ouvertures ---------- */
const TECH = [
  { t: 'Sortir vite et viser f7', x: 'Tu sors tes pièces en visant f7, la case que seul son roi protège.', o: ['Partie italienne', 'Partie des quatre cavaliers', 'Partie viennoise', 'Défense des deux cavaliers'] },
  { t: 'Toujours la même mise en place', x: 'Tes premiers coups changent très peu, quoi qu’il joue. Idéal pour débuter.', o: ['Système de Londres', 'Système Colle', 'Attaque est-indienne', 'Sicilienne fermée'] },
  { t: 'Un mur solide, puis la riposte', x: 'Tu tiens le centre sans te découvrir, puis tu le casses au bon moment.', o: ['Défense Caro-Kann', 'Défense scandinave', 'Gambit dame refusé', 'Défense Petroff', 'Défense Philidor', 'Défense slave', 'Française classique', 'Espagnole, défense berlinoise', 'Défense semi-slave'] },
  { t: 'Prendre tout le centre', x: 'Tu avances tes pions du centre tôt, pour gagner de la place.', o: ['Partie écossaise', 'Sicilienne Alapin', 'Française, variante d’avance', 'Gambit dame accepté'] },
  { t: 'Donner un pion pour attaquer', x: 'C’est un gambit : tu perds un pion, mais tes pièces sortent plus vite que les siennes.', o: ['Gambit écossais', 'Gambit de Budapest', 'Gambit du roi', 'Gambit Evans', 'Gambit Morra', 'Gambit Benko'] },
  { t: 'Clouer et mettre la pression', x: 'Ton fou gêne ou immobilise une pièce, puis tu ajoutes des attaquants.', o: ['Attaque Trompowsky', 'Défense bogo-indienne', 'Partie espagnole', 'Défense nimzo-indienne', 'Française Winawer'] },
  { t: 'Le fou en embuscade', x: 'Ton fou se range au bord et vise toute la grande diagonale.', o: ['Dragon accéléré', 'Sicilienne Dragon', 'Défense Pirc', 'Défense moderne', 'Défense ouest-indienne', 'Partie anglaise', 'Ouverture Réti', 'Partie catalane', 'Défense est-indienne', 'Défense Grünfeld'] },
  { t: 'Casser l’équilibre', x: 'Tu refuses la symétrie. Plus de risques, mais plus de chances de gagner avec les Noirs.', o: ['Sicilienne Kan', 'Défense Tarrasch', 'Sicilienne Taimanov', 'Sicilienne Scheveningen', 'Défense Alekhine', 'Défense hollandaise', 'Sicilienne Najdorf', 'Sicilienne Sveshnikov', 'Benoni moderne'] }
];
const tech = o => TECH.find(t => t.o.includes(o.n));
const NIV = ['', 'Les plus simples', 'Pour progresser', 'Plus profondes', 'Les plus exigeantes'], FAUT = [0, 0, 3, 8, 14]; // ouvertures à bien connaître pour ouvrir chaque niveau
const ETA = [['Découvrir', 'Fais défiler la ligne jusqu’au bout.'], ['Réciter', 'Joue la ligne de mémoire, sans faute.'], ['Surprises', 'Trouve la réponse quand il ne joue pas comme prévu.'], ['Retenir', 'Récite-la encore un autre jour.']];
const DELAI = [2, 5, 12, 30, 60]; // jours avant de la rafraîchir

/* ---------- Où tu en es ---------- */
const FAM = { 'e4 e5': 'jeux ouverts', 'e4 c5': 'sicilienne', 'Semi-ouvertes': 'semi-ouvertes', 'd4 d5': 'jeux fermés', 'd4 Cf6': 'indienne', Flanc: 'flanc' }; // pour la recherche
const compte = (b, n) => b ? `${b} bien connue${b > 1 ? 's' : ''} sur ${n}` : pl(n, 'ouverture');
const nb = x => +x || 0, pl = (n, m) => `${n} ${m}${n > 1 ? 's' : ''}`;
const fiche = o => { const T = S.ovs = S.ovs || {}; if (!T[o.n] && S.ouv[o.n]) T[o.n] = { l: 1, r: 1, j: 0, q: JOUR() }; return T[o.n] || {}; }; // récitée avant l'arrivée des étapes : déjà deux faites
const note = o => { fiche(o); return S.ovs[o.n] = S.ovs[o.n] || {}; };
const surp = o => { const f = (S.ouv2 || {})[o.n] || {}; return (o.v || []).map((_, i) => i + 1).filter(i => !f[i]); }; // surprises pas encore réussies
const etapes = o => { const f = fiche(o), r = !!S.ouv[o.n]; return [!!f.l || r, r, r && !surp(o).length, nb(f.r) > 1]; };
const bien = o => etapes(o).every(Boolean), connues = () => OUV.filter(bien).length;
const niveau = () => { const n = connues(); return n >= FAUT[4] ? 4 : n >= FAUT[3] ? 3 : n >= FAUT[2] ? 2 : 1; };
const miennes = () => (S.ovc || []).map(n => OUV.find(o => o.n === n)).filter(Boolean), choisie = o => (S.ovc || []).includes(o.n);
const libre = o => o.d <= niveau() || !!S.ouv[o.n] || !!fiche(o).d;
const due = o => { const f = fiche(o); return !!S.ouv[o.n] && nb(f.q) <= JOUR(); };
const choisir = (o, oui) => { const L = (S.ovc || []).filter(n => n !== o.n); if (oui) L.push(o.n); S.ovc = L; save(); };
const VOIES = [['Avec les Blancs', o => o.c > 0, 'Partie italienne'], ['Contre e4, avec les Noirs', o => o.c < 0 && /^e4|Semi/.test(o.k), 'Défense Caro-Kann'], ['Contre d4, avec les Noirs', o => o.c < 0 && /^d4/.test(o.k), 'Gambit dame refusé']];
const par = l => l.slice().sort((x, y) => x.d - y.d || nb(!libre(x)) - nb(!libre(y)) || x.n.localeCompare(y.n, 'fr'));
/* La prochaine chose utile à faire sur une ouverture : [texte du bouton, action, rang] ; rang 0 = à rafraîchir, 1 = commencée, 2 = pas commencée, 3 = rien à apprendre aujourd'hui */
function suite(o) {
  const [a, b, c, d] = etapes(o), s = surp(o);
  if (b && !d && due(o)) return ['La réciter encore', () => EIN.recite(o, 0), 0]; if (d && due(o)) return ['La rafraîchir', () => EIN.recite(o, 0), 0];
  if (!a) return ['La découvrir', () => EIN.ouvD(o), 2]; if (!b) return ['La réciter', () => EIN.recite(o, 0), 1]; if (!c) return ['Une surprise', () => EIN.recite(o, s[0]), 1];
  return ['La jouer contre moi', () => SEANCE.avec(o), 3];
}
const prochaine = () => miennes().map((o, i) => [o, suite(o), i]).sort((x, y) => x[1][2] - y[1][2] || x[2] - y[2])[0];
/* Une récitation sans faute : on note le jour, et on dit si un niveau vient de s'ouvrir */
function reussi(o) { const av = niveau.av || niveau(), f = note(o), j = JOUR(); f.l = 1; if (f.j !== j) { f.r = nb(f.r) + 1; f.j = j; f.q = j + DELAI[Math.min(f.r, DELAI.length) - 1]; } save(); const ap = niveau(); return ap > av ? `<b>Niveau ${ap} débloqué !</b> ${OUV.filter(x => x.d === ap).length} ouvertures de plus t’attendent.` : ''; }
const avant = () => { niveau.av = niveau(); }; // appelé avant de noter une réussite
const ratee = o => { const f = note(o); if (S.ouv[o.n] && nb(f.q) <= JOUR() + 1) { f.q = JOUR() + 1; save(); } }; // à reprendre demain
const lue = o => { const f = note(o); if (!f.l) { f.l = 1; save(); const e = $('.et4'); if (e) e.outerHTML = etat(o); brancherEtat(o); } };

/* ---------- Affichage ---------- */
const p4 = o => { const e = etapes(o); return `<span class="p4" role="img" aria-label="${pl(e.filter(Boolean).length, 'étape')} sur 4">${e.map(x => `<i class="${x ? 'on' : ''}"></i>`).join('')}</span>`; };
const ETOILE = '<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1.100 5.900L12 16.800l-5.300 2.900 1.100-5.900L3.500 9.700l5.900-.8z"/>', CADENAS = '<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3M12 14.500v2"/>', dess = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const rang = (o, x) => { const i = OUV.indexOf(o), ok = libre(o), c = choisie(o); return `<div class="lig ${ok ? '' : 'ver'}"><button class="row" data-o="${i}"><i class="mphz"><canvas class="mph" data-ph="${i}" aria-hidden="true"></canvas>${TIMBRES.pastille(o.n)}</i><span>${o.n}<small>${x || `${o.c > 0 ? 'Blancs' : 'Noirs'}, niveau ${o.d}`}</small></span>${ok ? p4(o) : ''}</button>${ok ? `<button class="ico eto" data-c="${i}" aria-pressed="${c}" aria-label="${c ? 'Ne plus travailler' : 'Travailler'} ${esc(o.n)}">${dess(ETOILE)}</button>` : `<span class="ico cad" aria-label="Pas encore débloquée">${dess(CADENAS)}</span>`}</div>`; };
let vueO = 'niveau', mot = '', ouverts = new Set(), haut = 0;
function ecran() {
  const L = miennes(), P = prochaine(), nv = niveau(), n = connues();
  app.innerHTML = `<h1>Ouvertures</h1><p class="info">Choisis celles que tu travailles avec l’étoile. Quand tu en connais bien assez, le niveau suivant s’ouvre.</p>
${P ? `<div class="proch">${TIMBRES.timbre(P[0].n)}<div><small>${P[1][2] === 0 ? 'À revoir aujourd’hui' : P[1][2] === 3 ? 'Tu es à jour' : 'Ta prochaine étape'}</small><b>${P[0].n}</b>${p4(P[0])}</div><button class="btn" id="go">${P[1][0]}</button>${etapes(P[0])[0] ? '<button class="btn alt" id="gol">Revoir la leçon</button><button class="btn alt" id="goi">Revoir en images</button>' : ''}</div>` : `<div class="proch"><div><small>Pour commencer, trois ouvertures simples</small><b>${VOIES.map(v => v[2]).join(', ')}</b></div><button class="btn" id="trio">Prendre ces trois</button></div>`}
${TECHN.entree('oqj', 'Blancs ou Noirs, selon son coup')}${BRANCHE.entree('obc', 'Une ouverture ou plusieurs, au hasard')}
${L.length ? `<h2 class="t2">Mes ouvertures</h2><div class="voies">${VOIES.map(([t, f, s]) => { const l = L.filter(f), a = !l.length && (OUV.find(o => o.n === s && !choisie(o)) || par(OUV.filter(o => f(o) && libre(o) && !choisie(o)))[0]); return `<div class="voie"><h3>${t}</h3>${l.map(o => rang(o, bien(o) ? 'Bien connue' : suite(o)[2] === 3 ? 'À revoir ' + jourDit(o) : `Étape ${etapes(o).indexOf(false) + 1} : ${ETA[etapes(o).indexOf(false)][0].toLowerCase()}`)).join('') || (a ? `<button class="row plusb" data-a="${OUV.indexOf(a)}">${dess('<path d="M12 5v14M5 12h14"/>')}<span>${a.n}<small>La plus simple pour ce cas</small></span></button>` : '')}</div>`; }).join('')}</div><button class="lien rzl" id="orz">Réinitialiser mes ouvertures</button>` : ''}
<h2 class="t2">Les ${OUV.length} ouvertures</h2>${nv < 4 ? `<div class="debl"><span><b>Niveau ${nv}</b> ouvert. Encore ${FAUT[nv + 1] - n} à bien connaître pour ouvrir le niveau ${nv + 1}.</span><div class="bar"><div style="width:${Math.round(100 * (n - FAUT[nv]) / (FAUT[nv + 1] - FAUT[nv]))}%"></div></div></div>` : `<div class="debl"><span><b>Tous les niveaux sont ouverts.</b> ${n} ouvertures bien connues sur ${OUV.length}.</span></div>`}
<div class="tabs tab3" role="tablist">${[['niveau', 'Par niveau'], ['tech', 'Par technique'], ['nom', 'Par nom']].map(([k, t]) => `<button role="tab" data-v="${k}" aria-selected="${k === vueO}">${t}</button>`).join('')}</div><p class="info vexp" id="vexp"></p><div id="lo"></div>`;
  liste(); if (haut) { scrollTo(0, haut); haut = 0; }
  on('go', () => { partir(); P[1][1](); }); on('gol', () => { partir(); EIN.ouvD(P[0], 'i'); }); on('goi', () => { partir(); PLANCHE.ecran(P[0], () => EIN.show('ouv')); }); on('oqj', () => { partir(); TECHN.page(() => EIN.show('ouv')); }); on('obc', () => { partir(); BRANCHE.page(() => EIN.show('ouv')); }); on('orz', () => { partir(); RAZ.demander(['ouv'], ecran2); }); on('trio', () => { S.ovc = VOIES.map(v => v[2]); save(); ecran(); });
  app.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { vueO = b.dataset.v; ouverts = new Set(); mot = ''; app.querySelectorAll('[data-v]').forEach(x => x.setAttribute('aria-selected', x === b)); liste(); });
  const V = $('.voies'); if (V) { V.onclick = toucher; PLANCHE.photos(V); }
}
const ecran2 = () => EIN.show('ouv');
const jourDit = o => { const d = nb(fiche(o).q) - JOUR(); return d <= 1 ? 'demain' : `dans ${d} jours`; };
const partir = () => { haut = scrollY; };
const VEXP = { niveau: 'De la plus simple à la plus difficile.', tech: 'Celles qui ont la même idée de jeu sont ensemble. Tu en connais une ? Ses cousines viennent plus vite.', nom: 'De A à Z, pour en retrouver une.' };
function liste() {
  $('#vexp').textContent = VEXP[vueO];
  const z = $('#lo'), fr = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), nv = niveau();
  const bloc = (k, t, s, l, x, ouv, plus = '') => `<details data-k="${k}" ${ouverts.has(k) || (!ouverts.size && ouv) ? 'open' : ''}><summary><span><h3>${t}</h3><small>${s}</small></span>${x}${chev}</summary>${plus}${par(l).map(o => rang(o, k[0] === 'n' ? `${o.c > 0 ? 'Blancs' : 'Noirs'}, ${tech(o).t.charAt(0).toLowerCase() + tech(o).t.slice(1)}` : '')).join('')}</details>`;
  if (vueO === 'niveau') z.innerHTML = [1, 2, 3, 4].map(d => { const l = OUV.filter(o => o.d === d), b = l.filter(bien).length; return bloc('n' + d, `Niveau ${d}`, d <= nv ? `${NIV[d]}, ${compte(b, l.length)}` : `${NIV[d]}, s’ouvre à ${FAUT[d]} ouvertures bien connues`, l, d <= nv ? '' : `<span class="cad2">${dess(CADENAS)}</span>`, d === nv); }).join('');
  else if (vueO === 'tech') z.innerHTML = TECH.map((T, i) => { const l = OUV.filter(o => T.o.includes(o.n)), p = par(l).find(o => libre(o) && !bien(o)); return bloc('t' + i, T.t, compte(l.filter(bien).length, l.length), l, '', !i, `<p class="tx">${T.x}</p>${p ? `<button class="btn alt com" data-d="${OUV.indexOf(p)}">Commencer : ${p.n}</button>` : ''}`); }).join('');
  else { z.innerHTML = `<input type="search" id="rech" placeholder="Chercher une ouverture" aria-label="Chercher une ouverture" value="${esc(mot)}"><div class="az"></div>`; const r = $('#rech'), li = () => { const q = fr(mot), l = OUV.filter(o => fr(o.n + ' ' + tech(o).t + ' ' + FAM[o.k]).includes(q)).sort((x, y) => x.n.localeCompare(y.n, 'fr')); $('.az').innerHTML = l.map(o => rang(o, `${o.c > 0 ? 'Blancs' : 'Noirs'}, niveau ${o.d}, ${tech(o).t.charAt(0).toLowerCase() + tech(o).t.slice(1)}`)).join('') || '<p class="info">Aucune ouverture à ce nom.</p>'; PLANCHE.photos($('.az')); }; li(); r.oninput = () => { mot = r.value; li(); }; }
  z.querySelectorAll('details').forEach(d => d.ontoggle = () => { if (d.open) ouverts.add(d.dataset.k); else ouverts.delete(d.dataset.k); }); z.onclick = toucher; PLANCHE.photos(z);
}
function toucher(e) {
  const b = e.target.closest('[data-o],[data-c],[data-a],[data-d]'); if (!b) return; const D = b.dataset, o = OUV[D.o ?? D.c ?? D.a ?? D.d]; partir();
  if (D.c) { choisir(o, !choisie(o)); return ecran(); } if (D.a) { choisir(o, 1); return ecran(); } if (D.d) { choisir(o, 1); return suite(o)[1](); }
  if (libre(o)) return EIN.ouvD(o); const F = fenetre(o.n, `<div class="tfe">${TIMBRES.timbre(o.n)}<p>${o.i}</p></div><p><b>Technique :</b> ${tech(o).t.charAt(0).toLowerCase() + tech(o).t.slice(1)}.</p><p>Elle est au niveau ${o.d}. Il te reste ${pl(FAUT[o.d] - connues(), 'ouverture')} à bien connaître pour ouvrir ce niveau.</p><div class="outils" style="margin-top:14px"><button class="btn" id="fok">D’accord</button><button class="btn alt" id="fvo">La voir quand même</button></div>`);
  on('fok', () => fermer(F)); on('fvo', () => { fermer(F); note(o).d = 1; save(); EIN.ouvD(o); });
}
const fermer = F => { const f = F && F.remove ? F : $('.lex'); if (f) f.remove(); };
/* Dans la page d'une ouverture : l'étoile, les quatre étapes, et la partie à jouer avec */
const etat = o => { const e = etapes(o), k = e.indexOf(false), c = choisie(o); return `<div class="et4"><button class="ico eto" id="eto" aria-pressed="${c}" aria-label="${c ? 'Ne plus travailler' : 'Travailler'} cette ouverture">${dess(ETOILE)}</button>${ETA.map(([t], i) => `<button data-e="${i}" class="${e[i] ? 'ok' : i === k ? 'ici' : ''}"><b>${e[i] ? ic('ok') : i + 1}</b>${!i && e[0] ? 'Revoir' : t}</button>`).join('')}</div>`; };
function brancherEtat(o) {
  on('eto', () => { choisir(o, !choisie(o)); const e = $('.et4'); e.outerHTML = etat(o); brancherEtat(o); prof(choisie(o) ? `<b>${o.n}</b> est dans tes ouvertures. ${ETA[Math.max(0, etapes(o).indexOf(false))][1]}` : `<b>${o.n}</b> n’est plus dans tes ouvertures. Ce que tu sais reste noté.`, 'joie'); });
  document.querySelectorAll('.et4 [data-e]').forEach(b => b.onclick = () => { const i = +b.dataset.e, e = etapes(o); if (!i) return EIN.ouvD(o, 'i'); if (!e[1] && i > 1) return prof('Récite d’abord la ligne sans faute. Les surprises viennent après.', 'pense'); if (i === 1) return EIN.recite(o, 0); if (i === 2) return EIN.recite(o, surp(o)[0] || -1); if (i === 3) return due(o) || e[3] ? EIN.recite(o, 0) : prof(`Laisse-la reposer. Je te la redemande ${jourDit(o)}.`, 'pense'); });
}
/* À la fin d'une récitation */
const apres = o => { const s = suite(o); return s[2] === 3 ? bien(o) ? s : ['Mes ouvertures', () => EIN.show('ouv')] : s; };
/* Pour une partie avec le coach : une ouverture que tu travailles, sinon une simple */
const pourPartie = () => { const L = miennes().filter(o => S.ouv[o.n]), N = L.length ? L : miennes().length ? miennes() : OUV.filter(o => o.d === 1); return pick(N); };
const entamee = o => etapes(o)[0] || !!(S.ovl || {})[o.n] || !!(S.brn || {})[o.n]; // on a déjà quelque chose à en oublier
return { entamee, ecran, TECH, tech, NIV, FAUT, ETA, etapes, bien, connues, niveau, libre, choisir, choisie, miennes, suite, prochaine, reussi, avant, ratee, lue, etat, brancherEtat, apres, pourPartie, jourDit, due, p4 };
})();
