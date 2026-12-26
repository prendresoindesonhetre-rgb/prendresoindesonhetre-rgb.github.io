/* Deux choses pour ne jamais se perdre.
   1. La rangée des aides (#rga), juste au-dessus de l'échiquier : tout ce qu'Einstein peut faire pour moi à cet instant, toujours au même endroit, sans avoir à défiler. Les boutons de la bulle y descendent tout seuls (EIN.actions).
   2. Une idée à la fois : une explication se lit page par page, en grand. L'échiquier montre tout ce que dit la page, et rien d'autre : le texte qu'on a sous les yeux et l'image vont toujours ensemble.
   Une ligne qui parle de deux moments de la partie, ou qui montrerait trop de choses d'un coup, se lit en plusieurs pages. « Tout lire » remet le texte entier, pour cette fois ; la flèche ronde avance alors de phrase en phrase (P.entier).
   Au fil : pendant une partie avec le coach, les pages tournent toutes seules, à la vitesse de la lecture. Un toucher les arrête.
   S.unf : 0, toujours tout le texte d'un coup (un réglage) */
window.PAGES = (() => {
const { $, S } = EIN; if (!S.unm) { S.unm = 1; if (S.unf === 0) S.unf = 1; S.fdc = 0; EIN.save(1); } /* une seule fois : on repart sur une idée à la fois (« Tout lire » restait pour toujours), et sans flèche quand on joue */ let P = null, fil = 0; // P : { z : le texte, B : ses lignes, L : les pages, k : celle qu'on lit, main : c'est moi qui tourne les pages }
const parle = () => !!(window.VOIX && VOIX.on && VOIX.suit), libre = () => !(window.SUITE && SUITE.en || window.QUEST && QUEST.en || window.IDEE && IDEE.en), MAX = { f: 4, o: 6 }; // MAX : ce qu'on regarde d'un seul coup d'œil, en flèches et en ronds

/* ---------- Découper : une ligne de la bulle, une idée. Avant la première idée : la blague et le signe du coup ---------- */
function blocs(z) {
  const G = [[]]; for (const n of [...z.childNodes]) { if (n.nodeName === 'BR') { n.remove(); G.push([]); continue; } if (n.nodeType === 3 && !n.textContent.trim() && !G[G.length - 1].length) { n.remove(); continue; } const seul = n.nodeName === 'SMALL' || n.nodeName === 'DIV'; if (seul) G.push([]); G[G.length - 1].push(n); if (seul) G.push([]); }
  return G.filter(g => g.length).map(g => { const e = document.createElement('div'); e.className = 'pg'; z.append(e); e.append(...g); return e; });
}
const vraie = e => e.querySelector('.phz:not(.ver)'), phrases = L => L.flatMap(e => [...e.querySelectorAll('.phz')]), entiere = B => [...phrases(B), ...[...document.querySelectorAll('#exp .phz:not(.ver)')].filter(e => e.offsetParent)]; // entiere : tout ce qui se montre, dans la bulle puis dessous
function idees(B) { // chaque idée, avec les lignes sans image qui la suivent ; le coup d'après (un autre signe) ouvre aussi sa page
  const L = []; for (const e of B) if (e.querySelector('.phz,.avis') || !L.length) L.push([e]); else L[L.length - 1].push(e); return L;
}
function morceler(e) { // une ligne → ses parties, chacune avec une seule image
  const z = e.childNodes.length === 1 && e.firstChild.nodeName === 'DIV' ? e.firstChild : e, G = []; let c = null, A = []; if ([...z.querySelectorAll('.phz')].some(PHR.av)) return [e]; /* « joue ceci, parce que » : le coup et sa raison restent ensemble */
  const W = new Map([...z.querySelectorAll('.phz')].map(e => [e, PHR.bilan(e)])), ap = [...W.values()].find(b => b && b.m !== 'ici' && b.m === b.m2); if (ap) for (const b of W.values()) if (b && b.m2 === ap.m) b.m = ap.m; /* une idée de la ligne ne se voit qu'une fois le coup joué : les autres aussi */
  for (const n of [...z.childNodes]) { const E = n.nodeType !== 1 ? [] : n.matches('.phz') ? [n] : [...n.querySelectorAll('.phz')]; A.push(n); if (!E.length) continue; const b = E.map(e => W.get(e)).filter(Boolean), m = b.length ? b[0].m : c && c.m, f = b.reduce((t, x) => t + x.f, 0), o = b.reduce((t, x) => t + x.o, 0); if (c && (c.m !== m || c.f + f > MAX.f || c.o + o > MAX.o)) { G.push(c); c = null; } if (!c) c = { m, f: 0, o: 0, N: [] }; c.N.push(...A); A = []; c.f += f; c.o += o; }
  if (!c || !G.length) return [e]; c.N.push(...A); G.push(c); return G.map(g => { const s = document.createElement('span'); s.className = 'pi'; z.append(s); s.append(...g.N); return s; });
}
function repartir(H, I) { // une image par page ; ce qui la précède, ou la complète, reste avec elle tant que ça tient à l'écran
  const serrer = E => { const L = []; let c = []; for (const e of E) { voir([...c, e]); if (c.length && hauteur() > 0) { L.push(c); c = [e]; } else c.push(e); } if (c.length) L.push(c); return L; };
  const T = H.length ? serrer(H) : [], J = I.flatMap(([e, ...suite]) => { const M = morceler(e), d = M.pop(); return [...M.map(x => [x]), ...serrer([d, ...suite])]; }), d = T[T.length - 1]; if (d && P.z.querySelector('.seul')) return [...T, ...ensemble(J)]; /* en partie libre : le verdict seul, et l'échiquier reste simple tant que je ne demande rien */ if (d) { if (tient([...d, ...J[0]])) { T.pop(); J[0] = [...d, ...J[0]]; } else if (J[0].length > 1 && tient([...d, J[0][0]])) { T.pop(); const e = J[0].shift(); J.unshift([...d, e]); } } /* une blague toute seule ne fait pas une page */ return ensemble([...T, ...J]);
}
const tient = L => { voir(L); if (hauteur() <= 0) return true; const b = P.z.parentNode; b.classList.add('serre'); const v = hauteur() <= 0; b.classList.remove('serre'); return v; }; // sur un petit écran, un peu plus petit plutôt qu'une page de plus
/* Le nom du coup et son pourquoi vont ensemble ; deux idées toutes courtes aussi, si elles parlent du même moment et que l'échiquier reste clair */
const sens = L => { const E = phrases(L), b = E.map(PHR.bilan).filter(Boolean); return { m: b.length ? b[0].m : '', un: b.every(x => x.m === b[0].m), f: b.reduce((t, x) => t + x.f, 0), o: b.reduce((t, x) => t + x.o, 0), v: E.length > 0 && E.every(e => e.classList.contains('ver')), n: L.map(e => e.textContent).join(' ').trim().length }; };
function ensemble(L) {
  const O = []; for (const p of L) {
    const d = O[O.length - 1], a = d && sens(d), b = d && sens(p); if (d && a.un && b.un && (!a.m || !b.m || a.m === b.m) && a.f + b.f <= MAX.f && a.o + b.o <= MAX.o && a.n + b.n <= 260) { const titre = a.v || !a.m || !b.m || a.n < 48; if (titre ? tient([...d, ...p]) : a.n + b.n <= 125 && (voir([...d, ...p]), hauteur() <= 0)) { d.push(...p); continue; } }
    O.push([...p]);
  } return O;
}
const anneau = (k, n) => `<svg viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="20" class="an0"/><circle cx="23" cy="23" r="20" class="an1" pathLength="${n}" stroke-dasharray="${k + 1} ${n}" transform="rotate(-90 23 23)"/>${fil && k < n - 1 ? `<circle cx="23" cy="23" r="20" class="an3" pathLength="${n}" stroke-dasharray="1 ${n}" style="animation-duration:${fil}ms" transform="rotate(${-90 + 360 * (k + 1) / n} 23 23)"/>` : ''}<path class="an2" d="${k < n - 1 ? 'M19.500 14.500l8.500 8.500-8.500 8.500' : 'M15.200 24a8 8 0 1 0 2.400-6.400M17.400 12.800v5h5'}"/></svg>`;
const voir = L => P.B.forEach(e => { const M = [...e.querySelectorAll('.pi')]; M.forEach(x => { x.hidden = !L.includes(x) && !L.includes(e); }); e.hidden = !L.includes(e) && !M.some(x => L.includes(x)); });
function dessiner() {
  if (P.entier) P.L = entiere(P.B).map(e => [e]); const { L, k, z } = P, n = L.length, s = $('#pgs'), b = z.parentNode; if (P.entier) { if (s) { s.innerHTML = anneau(k, n); s.setAttribute('aria-label', k < n - 1 ? `Phrase suivante, ${k + 2} sur ${n}` : 'Revoir depuis la première phrase'); } return; }
  voir(L[k]); b.classList.remove('serre'); let f = b.querySelector('.pgn'); if (!f) { f = document.createElement('div'); f.className = 'pgn'; b.append(f); } f.innerHTML = `<span class="pgd" role="group" aria-label="Les idées">${L.map((_, i) => `<button data-pg="${i}" class="${i === k ? 'on' : i < k ? 'vu' : ''}" aria-label="Idée ${i + 1} sur ${n}"></button>`).join('')}</span><button class="pgt" data-pgt="0">Tout lire</button>`; if (hauteur() > 2) b.classList.add('serre'); /* petit écran : un peu plus petit plutôt que coupé */ const c = $('.bas'); if (c) c.scrollTop = 0;
  minuter(); if (s) { s.innerHTML = anneau(k, n); s.setAttribute('aria-label', k < n - 1 ? `Idée suivante, ${k + 2} sur ${n}` : 'Revoir depuis le début'); }
}
/* Au fil : la page suivante vient toute seule, quand on a eu le temps de lire et de regarder */
let mt = 0; const arreter = () => { clearTimeout(mt); if (P) P.fil = 0; if (fil) { fil = 0; const s = $('#pgs .an3'); if (s) s.remove(); } };
function minuter() { clearTimeout(mt); fil = 0; const moi = P; if (!P.fil || parle() || P.k >= P.L.length - 1) return; { const n = P.L[P.k].map(e => e.textContent).join(' ').trim().length; fil = phrases(P.L[P.k]).length ? 2800 + 62 * n : 1500 + 45 * n; } /* le temps de lire, et de regarder l'échiquier */ const t = () => { if (P !== moi || !P.fil || !P.z.isConnected) return; if (document.hidden || !libre() || document.querySelector('.lex,.surp')) return mt = setTimeout(t, 1200); P.k++; dessiner(); PHR.repos(); }; mt = setTimeout(t, fil); }
/* La page s'affiche, et l'échiquier montre tout ce qu'elle dit. Avec la voix, Einstein ne redit que cette idée */
function aller(k) {
  if (!P || !P.z.isConnected) return; arreter(); if (P.entier) P.L = entiere(P.B).map(e => [e]); P.k = Math.max(0, Math.min(P.L.length - 1, k)); P.main = 1; dessiner();
  if (P.entier) { const e = P.L[P.k][0], z = $('.bas'), r = e.getBoundingClientRect(), b = z.getBoundingClientRect(); if (r.top < b.top || r.bottom > b.bottom) z.scrollTop += r.top - b.top - 12; if (!PHR.en || PHR.en.el !== e) PHR.montrer(e); if (parle() && VOIX.redire) VOIX.redire(e); return; }
  if (parle() && VOIX.lirePage) { PHR.page(phrases(P.L[P.k]), 0); VOIX.lirePage(P.L[P.k]); } else PHR.page(phrases(P.L[P.k]), 1);
}
const tourner = () => { if (!P || P.entier || P.k >= P.L.length - 1 || !P.z.isConnected) return false; aller(P.k + 1); return true; }; // « Suivant » lit d'abord la page suivante
function vers(el) { if (!P || !el || !P.z.contains(el)) return; const i = P.L.findIndex(g => g.some(e => e.contains(el))); if (i >= 0 && i !== P.k) { P.k = i; dessiner(); PHR.repos(); } } // Einstein parle : la page tourne avec lui

/* ---------- Une nouvelle bulle ---------- */
function finir() { arreter(); if (P && P.main && window.PHR && !parle()) PHR.fin(); P = null; const s = $('#pgs'); if (s) s.remove(); }
const hauteur = () => { const b = $('.bas'), u = P.z.parentNode; return u.getBoundingClientRect().height + 4 - (b ? b.clientHeight : 9999); }; // de combien la bulle dépasse
function poser(p, k0, e) { // e : 1, tout le texte ; 0, une idée à la fois ; sinon, le réglage
  finir(); const z = p && p.querySelector('.bulle>div'), R = $('#rga'), u = z && z.parentNode; if (!z || !R || !libre() || !window.PHR) return false; u.querySelectorAll('.pgn').forEach(e => e.remove()); if (!vraie(z)) return false; let B = [...z.querySelectorAll(':scope>.pg')]; if (!B.length) B = blocs(z); z.querySelectorAll('.pi').forEach(e => { e.replaceWith(...e.childNodes); }); B.forEach(e => { e.hidden = false; });
  const d = B.findIndex(vraie), H = B.slice(0, d), I = idees(B.slice(d)), une = !!z.querySelector('.pgun'), tout = !une && (e === undefined || e === null ? S.unf === 0 || !!z.querySelector('.ent') : !!e); /* pgun : ce texte est déjà une page, avec son échiquier */ P = { z, B, L: [], k: 0, fil: !!z.querySelector('.fil') }; const large = p.classList.contains('long'); p.classList.remove('long'); u.classList.add('pgb'); const s = document.createElement('button'); s.id = 'pgs'; s.type = 'button'; s.onclick = () => { if (P && P.entier) P.L = entiere(P.B).map(e => [e]); aller(P && P.k < P.L.length - 1 ? P.k + 1 : 0); }; R.append(s); /* la rangée prend sa place avant qu'on mesure : une aide peut y arriver plus tard */
  if (!tout) { u.insertAdjacentHTML('beforeend', '<div class="pgn"><button class="pgt" data-pgt="0">Tout lire</button></div>'); /* on mesure avec le pied de page */ P.L = une ? [B] : repartir(H, I); } const n = tout ? entiere(B).length : P.L.length; if (n < 2) { u.querySelectorAll('.pgn').forEach(e => e.remove()); voir(B); if (large) p.classList.add('long'); u.classList.remove('pgb'); if (hauteur() > 0) { p.classList.remove('long'); u.classList.add('pgb', 'serre'); } /* une seule page : à la taille qu'on a mesurée */ P = null; s.remove(); return false; }
  if (tout) { u.insertAdjacentHTML('beforeend', `<div class="pgn"><button class="pgt" data-pgt="1">Une idée à la fois</button></div>`); if (z.querySelector('.ent')) requestAnimationFrame(() => { const f = u.querySelector('.pgn'), x = $('#exp'), b = $('.bas'); /* le reste de l'explication est caché dessous : un chevron y descend */ if (f && x && b && x.offsetHeight > 60 && x.getBoundingClientRect().top > b.getBoundingClientRect().bottom - 80) f.insertAdjacentHTML('afterbegin', '<button class="pgv" aria-label="La suite, les chances et les autres coups, plus bas"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.500 9l6.500 6.500 6.500-6.500"/></svg></button>'); }); voir(B); P.entier = 1; if (large || hauteur() > 0) { p.classList.add('long'); u.classList.remove('pgb'); } } if (k0) { P.k = Math.min(k0, P.L.length - 1); P.fil = 0; } dessiner(); return true;
}
/* Une idée de plus, trouvée un instant après : elle fait une page à la suite, sans bouger celle qu'on lit */
function ajouter(h) {
  const p = $('.prof'), z = p && p.querySelector('.bulle>div'); if (!z || !h || !libre()) return null; const k = P ? P.k : 0, main = P && P.main, e1 = P && P.entier ? 1 : undefined; if (!z.querySelector(':scope>.pg')) blocs(z);
  const N = h.split(/<br\s*\/?>/).filter(x => x.trim()).map(x => { const e = document.createElement('div'); e.className = 'pg'; e.innerHTML = EIN.couleurs(EIN.mots(x)); z.append(e); return e; }); poser(p, k, e1); if (P) P.main = main; if (window.PHR) PHR.repos(); if (window.VOIX && VOIX.on && !main) for (const e of N) VOIX.lireAussi(e); return N;
}
document.addEventListener('click', e => { if (e.target.closest('.pgv')) { const x = $('#exp'), b = $('.bas'); if (x && b) b.scrollTo({ top: b.scrollTop + x.getBoundingClientRect().top - b.getBoundingClientRect().top - 4, behavior: 'smooth' }); return; } const g = e.target.closest('[data-pg]'), t = e.target.closest('[data-pgt]'); if (g) return aller(+g.dataset.pg); if (!t) return; const v = +t.dataset.pgt, p = $('.prof'), c = v && p && p.querySelector('.ent'); if (c && c.retour) { finir(); return c.retour(); } /* le texte entier d'une explication en cartes : on revient aux cartes */ if (P) { const b = P.B; finir(); b.forEach(x => { x.hidden = false; }); } if (p) { poser(p, 0, v ? 0 : 1); PHR.repos(); } });
document.addEventListener('pointerdown', e => { if (P && P.fil && e.target.closest('.prof,#ech')) { arreter(); } }, true); // je touche le texte ou l'échiquier : plus rien ne bouge tout seul

/* ---------- La bulle et sa rangée, gardées pendant qu'on regarde autre chose, puis remises à l'identique ---------- */
const garder = p => { arreter(); return { h: p.innerHTML, a: [...document.querySelectorAll('#rga>.exq,#rga>.voirb')].map(b => b.outerHTML).join(''), k: P ? P.k : 0 }; };
function rendre(p, x) { const R = $('#rga'); finir(); p.innerHTML = x.h; if (R) { R.querySelectorAll('.exq,.voirb').forEach(b => b.remove()); R.insertAdjacentHTML('afterbegin', x.a); } poser(p, x.k || null); if (window.PHR) PHR.repos(); }
/* Un exercice vient de finir : on laisse voir le dernier coup, puis l'échiquier va au moment dont parle la première page */
function image(ms = 1700) {
  const u = $('.prof .bulle'), V = EIN.vue; setTimeout(() => { if (V !== EIN.vue || !u || !u.isConnected || !libre() || parle() || window.DISC && DISC.en || window.PHR && PHR.en || P && (P.main || P.entier || P.k) || document.body.classList.contains('crayon') || document.querySelector('.lex,.surp')) return; const E = P ? phrases(P.L[0]) : [...u.querySelectorAll('.phz')]; if (E.length) PHR.page(E, 1); }, ms);
}
return { poser, vers, aller, tourner, garder, rendre, ajouter, image, remontrer: () => { if (P) PHR.page(phrases(P.L[P.k]), 1); }, get tournee() { return !!P && !!P.main && !P.entier; }, get page() { return P ? P.L[P.k] : null; }, get en() { return !!P; }, get entier() { return !!P && !!P.entier; } };
})();
