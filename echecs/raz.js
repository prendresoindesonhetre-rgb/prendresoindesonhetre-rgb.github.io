/* Réinitialiser : la couronne, une ouverture, une part de la progression, ou tout.
   Rien n'est jeté : une copie de ce qui repart de zéro reste dans l'appareil, et « Annuler » la remet en place.
   S.raz note l'heure de chaque remise à zéro : grâce à elle, les appareils reliés repartent de zéro eux aussi (voir reunir.js). */
window.RAZ = (() => {
const { $, app, S, save, ic, bi, on, box, prof, show, fenetre, esc, cap0 } = EIN, { vider, garde, suivi, reunir } = REUNIR;
const CLE = 'echecs-einstein-avant', PARTIES = 'echecs-einstein-parties', MAXI = 6, nb = x => +x || 0, pl = (n, m) => `${n} ${m}${n > 1 ? 's' : ''}`, lg = o => Object.keys(o || {}).length, copie = x => JSON.parse(JSON.stringify(x)), bas1 = t => t.charAt(0).toLowerCase() + t.slice(1);
let A = []; try { A = JSON.parse(localStorage.getItem(CLE) || '[]'); if (!Array.isArray(A)) A = []; } catch (e) {} // les copies, la plus récente d'abord

/* Chaque part : son nom dans la liste, son nom dans une phrase, et ce qu'elle contient (vide : elle est déjà à zéro) */
const loups = () => Object.keys(S.mt || {}).reduce((t, k) => t + (/^[vnpa]\d/.test(k) ? nb(S.mt[k]) : 0), 0);
const T = {
  cou: ['Ma couronne', 'ta couronne', () => { const [r, s] = COURONNE.compte(); return r || s ? `${r} « !! » et ${s} « ! »` : ''; }],
  ouv: ['Mes ouvertures', 'tes ouvertures', () => { const n = new Set([...Object.keys(S.ouv || {}), ...Object.keys(S.ovl || {}), ...Object.keys(S.brn || {}), ...(S.ovc || []), ...Object.keys(S.ovs || {}).filter(k => { const f = S.ovs[k] || {}; return f.l || f.r || f.d; })]).size, b = REPERT.connues(); return n ? `${pl(n, 'ouverture')}, ${b ? `dont ${b} bien connue${b > 1 ? 's' : ''}` : 'aucune encore bien connue'}` : ''; }],
  les: ['Mes leçons', 'tes leçons', () => { const n = lg(S.les), x = lg(S.exam); return n || x ? `${pl(n, 'leçon')} vue${n > 1 ? 's' : ''}${x ? `, ${pl(x, 'examen')} réussi${x > 1 ? 's' : ''}` : ''}` : ''; }],
  pb: ['Mes problèmes', 'tes problèmes', () => { const n = lg(S.pz); const v = S.pe && nb(S.pe.n); return n || v || nb(S.oeil) || lg(S.tete) || S.crs && nb(S.crs.n) ? `${pl(n, 'problème')} résolu${n > 1 ? 's' : ''}${v ? `, niveau ${S.pe.r}` : ''}${S.crs && nb(S.crs.b) ? `, record de course ${S.crs.b}` : ''}` : ''; }],
  fin: ['Mes finales', 'tes finales', () => { const n = lg(S.fin); return n ? `${pl(n, 'finale')} réussie${n > 1 ? 's' : ''}` : ''; }],
  meu: ['La meute', 'la meute', () => { const n = loups(), b = MEUTE.battus(); return n || nb((S.mt || {}).d) ? `${pl(n, 'partie')} contre les loups, ${b} dépassé${b > 1 ? 's' : ''}` : ''; }],
  cha: ['Les champions', 'les parties de champions', () => { const n = lg(S.ch); return n || S.che ? `${pl(n, 'partie')} devinée${n > 1 ? 's' : ''}` : ''; }],
  par: ['Mes parties et mon niveau', 'tes parties et ton niveau', () => { const n = Math.max(nb(S.w) + nb(S.n) + nb(S.p), ARCHIVES.liste.length); return n || S.nivE || S.partie || lg(S.tro) || S.trn ? `${n ? `${pl(n, 'partie')} jouée${n > 1 ? 's' : ''}` : S.partie ? 'Une partie en cours' : 'Aucune partie'}${S.nivE ? `, niveau ${Math.round(S.nivE)}` : ''}${lg(S.tro) ? `, ${pl(lg(S.tro), 'tournoi')}` : S.trn ? ', un tournoi en cours' : ''}` : ''; }],
  car: ['Mon carnet', 'ton carnet', () => { const n = Object.values(S.jl || {}).filter(x => x && Object.keys(x).some(k => k !== 't' && nb(x[k]))).length; return n ? `${pl(n, 'jour')} d’entraînement noté${n > 1 ? 's' : ''}` : ''; }]
};
const TOUT = Object.keys(T), une = d => d.slice(0, 2) === 'o:', nom = d => une(d) ? d.slice(2) : T[d] ? T[d][0] : d, phrase = d => une(d) ? `l’ouverture « ${d.slice(2)} »` : T[d] ? T[d][1] : d;
const presentes = () => TOUT.map(d => [d, T[d][2]()]).filter(x => x[1]), entier = D => D.length > 2 && presentes().every(x => D.includes(x[0]));

/* ---------- Repartir de zéro, et revenir en arrière ---------- */
function ranger(L) { // garde les copies ; s'il n'y a plus de place, les plus vieilles partent d'abord
  if (!L.length) { A = []; try { localStorage.removeItem(CLE); } catch (e) {} return true; }
  for (let n = Math.min(MAXI, L.length); n; n--) try { localStorage.setItem(CLE, JSON.stringify(L.slice(0, n))); A = L.slice(0, n); return true; } catch (e) {} return false;
}
const PHOTO = { ouv: ['ou'], les: ['le'], pb: ['pe', 'pt', 'se'], fin: ['fi'], meu: ['mt'], par: ['ni', 'ac'] }, champs = d => PHOTO[une(d) ? 'ouv' : d] || [];
function apres(D) { // ce qui se calcule à partir du reste : la photo de chaque semaine, le palier, la séance du jour
  const P = PROGRES.photo(), H = S.hb || {}; if (D.includes('car')) S.hb = {}; else for (const w in H) for (const d of D) for (const k of champs(d)) H[w][k] = k === 'pt' ? {} : Math.min(nb(H[w][k]), nb(P[k]));
  S.pal = PROGRES.palier(); S.sc = null;
}
const heure = (R, d) => Math.max(Date.now(), nb(R[d]) + 1), passif = () => window.APPAREILS && APPAREILS.passif; // toujours après la précédente, même si l'horloge d'un autre appareil avance
function faire(D) { // rend la copie gardée, ou rien si elle n'a pas pu l'être : dans ce cas, rien ne bouge
  if (passif()) return null; const t = Date.now(), c = { t, d: D.slice(), e: {}, hb: copie(S.hb || {}) }; for (const d of D) c.e[d] = garde(S, d); if (D.includes('par')) c.p = ARCHIVES.liste.slice();
  if (!ranger([c, ...A])) { if (!c.p) return null; try { localStorage.removeItem(PARTIES); } catch (e) {} if (!ranger([c, ...A])) { ARCHIVES.garder(); return null; } } // la place des parties sert à leur propre copie
  const R = S.raz = S.raz || {}; for (const d of [...D, 'sem']) R[d] = heure(R, d); for (const d of D) vider(S, d);
  if (D.includes('cou')) S.joyz = t; if (D.includes('par')) { S.parz = t; ARCHIVES.purger(t); } apres(D); save(); return A[0];
}
function rendre(c) { // tout remettre en place, sans perdre ce qui a été fait depuis
  if (!c || passif()) return false; const R = S.raz = S.raz || {}; for (const d of [...c.d, 'sem']) R[d] = heure(R, d);
  for (const d of c.d) {
    const e = c.e[d] || {}; if (une(d)) { const n = d.slice(2); for (const k in e) { const Z = S[k] = S[k] || {}, a = Z[n], b = e[k][n]; Z[n] = k === 'ovs' ? suivi(null, { [n]: a || {} }, { [n]: b || {} })[n] : k === 'ovl' ? nb(a) | nb(b) : k === 'ouv2' || k === 'brn' ? { ...b, ...a } : a || b; } continue; }
    const ici = garde(S, d), r = reunir(null, ici, e), rev = r.rev; delete r.tk; delete r.rev; Object.assign(S, r); if (rev) S.rev = { ...S.rev, ...rev };
    if (d === 'cou') S.joyz = nb(e.joyz); if (d === 'par') { S.parz = nb(e.parz); if (ici.partie) S.partie = ici.partie; } if (d === 'cha' && ici.che) S.che = ici.che; if (d === 'pb') S.serie = Math.max(nb(ici.serie), nb(e.serie));
  }
  for (const w in c.hb || {}) { const H = S.hb = S.hb || {}; if (!H[w]) H[w] = copie(c.hb[w]); else for (const d of c.d) for (const k of champs(d)) if (c.hb[w][k] !== undefined) H[w][k] = c.hb[w][k]; }
  if (c.p) for (const x of c.p) ARCHIVES.recevoir(x); S.pal = PROGRES.palier(); S.sc = null; ranger(A.filter(x => x !== c)); save(); return true;
}

/* ---------- Demander, puis dire que c'est fait, avec « Annuler » ---------- */
const seule = D => D.length === 1 && (une(D[0]) || /^(cou|meu|car)$/.test(D[0])), lies = () => window.APPAREILS && APPAREILS.possible && APPAREILS.lien.code;
function demander(D, suite) {
  const tt = entier(D), F = fenetre(tt ? 'Tout réinitialiser ?' : 'Réinitialiser ?', `<p>${tt ? 'Tu repars <b>comme au premier jour</b>' : `<b>${esc(cap0(EIN.liste(D.map(phrase))))}</b> ${seule(D) ? 'repart' : 'repartent'} de zéro`}${lies() ? ', sur tous tes appareils' : ''}. Tes réglages ne bougent pas.</p><p>Je garde une copie : si tu regrettes, tu pourras tout retrouver.</p><div class="bcb"><button class="btn" id="rzo">Oui, réinitialiser</button><button class="btn alt" id="rzn">Non, je garde</button></div>`);
  F.querySelector('#rzn').onclick = () => window.lexFermer(); F.querySelector('#rzo').onclick = () => { window.lexFermer(); const c = faire(D); suite(); if (!c) return prof('Il n’y a plus assez de place sur cet appareil pour garder une copie. Je préfère ne rien effacer.', 'severe'); bulle(tt ? 'Tout repart de zéro.' : 'C’est fait.', () => { rendre(c); suite(); bulle('Tout est revenu.'); }); };
}
let tm = 0; function bulle(t, f) { // en bas de l'écran, le temps de changer d'avis
  const v = $('#rzt'); if (v) v.remove(); clearTimeout(tm); const d = document.createElement('div'); d.id = 'rzt'; d.setAttribute('role', 'status'); d.innerHTML = `<span>${t}</span>${f ? `<button>${ic('undo')}Annuler</button>` : ''}`; document.body.append(d); if (f) d.querySelector('button').onclick = () => { d.remove(); f(); }; tm = setTimeout(() => d.remove(), f ? 15000 : 3500); setTimeout(() => addEventListener('pointerdown', function g(e) { if (!d.isConnected) return removeEventListener('pointerdown', g, true); if (d.contains(e.target)) return; removeEventListener('pointerdown', g, true); d.remove(); }, true), 400);
} // elle s'efface aussi dès qu'on touche ailleurs ; la copie, elle, reste dans « Réinitialiser »

/* ---------- L'écran ---------- */
const quand = t => { const d = new Date(t), j = new Date(); return `${d.toDateString() === j.toDateString() ? 'Aujourd’hui' : 'Le ' + d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })} à ${d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`; };
const titre = c => c.d.length > 7 ? 'Tout' : c.d.length > 3 ? `${nom(c.d[0])} et ${c.d.length - 1} autres` : cap0(EIN.liste(c.d.map((d, i) => i && !une(d) ? bas1(nom(d)) : nom(d))));
function ecran(coche) {
  const L = presentes(), C = new Set((coche || []).filter(d => L.some(x => x[0] === d))); show('cours'); EIN.sub = true; scrollTo(0, 0);
  const rang = (d, t, x) => `<button class="row" role="checkbox" data-r="${d}">${box(0)}<span>${t}<small>${x}</small></span></button>`;
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Réinitialiser</h2></div><div class="prof" style="max-width:560px;margin:4px 0 12px"></div><div class="appa">${L.length ? `<div class="boite">${L.length > 1 ? rang('', 'Tout', 'Comme au premier jour') : ''}${L.map(([d, x]) => rang(d, T[d][0], x)).join('')}</div><button class="btn" id="rzg"></button><p class="info">Tes réglages ne bougent pas : figurines, couleurs, voix, appareils reliés.</p>` : ''}${A.length ? `<h3 class="rzh">Revenir en arrière</h3><div class="boite">${A.map((c, i) => `<button class="row" data-c="${i}">${ic('undo')}<span>${esc(titre(c))}<small>${quand(c.t)}. Touche pour tout retrouver</small></span></button>`).join('')}</div>` : ''}</div>`;
  prof(L.length ? 'Coche ce qui doit repartir de zéro. Je garde une copie : tu pourras toujours revenir en arrière.' : A.length ? 'Tout est à zéro. Si tu changes d’avis, tes copies sont juste en dessous.' : 'Tout est déjà à zéro. Il ne reste plus qu’à jouer.', 'joie');
  const maj = () => { app.querySelectorAll('[data-r]').forEach(b => { const o = b.dataset.r ? C.has(b.dataset.r) : C.size === L.length; b.classList.toggle('fait', o); b.setAttribute('aria-checked', o); b.querySelector('.box').innerHTML = o ? ic('ok') : ''; }); const g = $('#rzg'); if (!g) return; const D = [...C]; g.disabled = !D.length; g.textContent = !D.length ? 'Réinitialiser' : L.length > 1 && D.length === L.length ? 'Tout réinitialiser' : D.length === 1 ? `Réinitialiser ${bas1(T[D[0]][0])}` : `Réinitialiser ces ${D.length} choix`; };
  app.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const d = b.dataset.r; if (!d) { const plein = C.size === L.length; C.clear(); if (!plein) L.forEach(x => C.add(x[0])); } else if (C.has(d)) C.delete(d); else C.add(d); maj(); });
  app.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { rendre(A[b.dataset.c]); ecran(); bulle('Tout est revenu.'); });
  $('#ret').onclick = () => show('cours'); on('rzg', () => demander(TOUT.filter(d => C.has(d)), () => ecran())); maj();
}
const ligne = () => `<button class="ligne" id="razl" style="margin-top:10px">${ic('redo')}<span><h3>Réinitialiser</h3><small>Ma couronne, mes ouvertures, ou tout</small></span></button>`, brancher = () => on('razl', () => ecran());
return { ecran, demander, faire, rendre, ligne, brancher, bulle, get copies() { return A; } };
})();
