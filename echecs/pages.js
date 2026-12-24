/* Deux choses pour ne jamais se perdre.
   1. La rangée des aides (#rga), juste au-dessus de l'échiquier : tout ce qu'Einstein peut faire pour moi à cet instant, toujours au même endroit, sans avoir à défiler. Les boutons de la bulle y descendent tout seuls (EIN.actions).
   2. Une idée à la fois : une longue explication se lit page par page, en grand, et l'échiquier montre l'image de chaque idée. « Tout lire » remet le texte entier, et le jeu s'en souvient.
   Quand tout le texte tient à l'écran, il reste entier : la même flèche ronde avance de phrase en phrase, et l'échiquier montre chacune (P.entier).
   S.unf : 0, tout le texte d'un coup */
window.PAGES = (() => {
const { $, S, save } = EIN; let P = null; // P : { z : le texte, L : les pages, k : celle qu'on lit, main : c'est moi qui tourne les pages }
const CLE = /(?:Pourquoi|Conséquence)[\s\u00a0]*:/, parle = () => !!(window.VOIX && VOIX.on && VOIX.suit), libre = () => !(window.SUITE && SUITE.en || window.QUEST && QUEST.en || window.IDEE && IDEE.en);

/* ---------- Découper : une ligne de la bulle, une idée. Avant la première idée : la blague et le signe du coup ---------- */
function blocs(z) {
  const G = [[]]; for (const n of [...z.childNodes]) { if (n.nodeName === 'BR') { n.remove(); G.push([]); continue; } if (n.nodeType === 3 && !n.textContent.trim() && !G[G.length - 1].length) { n.remove(); continue; } const seul = n.nodeName === 'SMALL' || n.nodeName === 'DIV'; if (seul) G.push([]); G[G.length - 1].push(n); if (seul) G.push([]); }
  return G.filter(g => g.length).map(g => { const e = document.createElement('div'); e.className = 'pg'; z.append(e); e.append(...g); return e; });
}
function idees(B) { // chaque idée, avec les lignes sans image qui la suivent ; le coup d'après (un autre signe) ouvre aussi sa page
  const L = []; for (const e of B) if (e.querySelector('.phz,.avis') || !L.length) L.push([e]); else L[L.length - 1].push(e); return L;
}
function repartir(H, I) { // une idée par page ; ce qui la précède, ou la complète, reste avec elle tant que ça tient à l'écran
  const serrer = E => { const L = []; let c = []; for (const e of E) { voir([...c, e]); if (c.length && hauteur() > 0) { L.push(c); c = [e]; } else c.push(e); } if (c.length) L.push(c); return L; }, T = H.length ? serrer(H) : [], J = I.flatMap(serrer), d = T[T.length - 1]; if (d) { voir([...d, ...J[0]]); if (hauteur() <= 0) { T.pop(); J[0] = [...d, ...J[0]]; } } return [...T, ...J];
}
const anneau = (k, n) => `<svg viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="20" class="an0"/><circle cx="23" cy="23" r="20" class="an1" pathLength="${n}" stroke-dasharray="${k + 1} ${n}" transform="rotate(-90 23 23)"/><path class="an2" d="${k < n - 1 ? 'M19.500 14.500l8.500 8.500-8.500 8.500' : 'M15.200 24a8 8 0 1 0 2.400-6.400M17.400 12.800v5h5'}"/></svg>`;
const voir = L => P.B.forEach(e => { e.hidden = !L.includes(e); });
function dessiner() {
  const { L, k, z } = P, n = L.length, s = $('#pgs'), b = z.parentNode; if (P.entier) { if (s) { s.innerHTML = anneau(k, n); s.setAttribute('aria-label', k < n - 1 ? `Phrase suivante, ${k + 2} sur ${n}` : 'Revoir depuis la première phrase'); } return; } voir(L[k]); b.classList.remove('serre'); if (s) { s.innerHTML = anneau(k, n); s.setAttribute('aria-label', k < n - 1 ? `Idée suivante, ${k + 2} sur ${n}` : 'Revoir depuis le début'); }
  let f = b.querySelector('.pgn'); if (!f) { f = document.createElement('div'); f.className = 'pgn'; b.append(f); } f.innerHTML = `<span class="pgd" role="group" aria-label="Les idées">${L.map((_, i) => `<button data-pg="${i}" class="${i === k ? 'on' : i < k ? 'vu' : ''}" aria-label="Idée ${i + 1} sur ${n}"></button>`).join('')}</span><button class="pgt" data-pgt="0">Tout lire</button>`; if (hauteur() > 2) b.classList.add('serre'); /* petit écran : un peu plus petit plutôt que coupé */ const c = $('.bas'); if (c) c.scrollTop = 0;
}
/* La page s'affiche, et l'échiquier montre son image. Avec la voix, Einstein ne redit que cette idée */
function aller(k) {
  if (!P || !P.z.isConnected) return; P.k = Math.max(0, Math.min(P.L.length - 1, k)); P.main = 1; if (P.entier) { P.vue = 1; dessiner(); const e = P.L[P.k][0], z = $('.bas'), r = e.getBoundingClientRect(), b = z.getBoundingClientRect(); if (r.top < b.top || r.bottom > b.bottom) z.scrollTop += r.top - b.top - 12; image(e, 1); if (parle() && VOIX.redire) VOIX.redire(e); return; } dessiner(); const E = P.L[P.k].flatMap(e => [...e.querySelectorAll('.phz')]), v = parle() && !!VOIX.lirePage; if (!v || E.length < 2) image(E[0], 1); if (v) VOIX.lirePage(P.L[P.k]);
}
/* moi : j'ai tourné la page, l'échiquier va jusqu'au moment dont elle parle. Sinon, il reste sur la partie, et l'image se pose dessus */
function image(el, moi) { if (!window.PHR) return; if (!moi) { PHR.debut(); if (el) PHR.suivre(el); else PHR.fin(); } else if (!el) PHR.tout(); else if (!PHR.en || PHR.en.el !== el) PHR.montrer(el); }
function vers(el) { if (!P || !el || !P.z.contains(el)) return; const i = P.L.findIndex(g => g.some(e => e.contains(el))); if (i >= 0 && i !== P.k) { P.k = i; dessiner(); } } // Einstein parle : la page tourne avec lui

/* ---------- Une nouvelle bulle ---------- */
function finir() { if (P && P.main && window.PHR && !parle()) PHR.fin(); P = null; const s = $('#pgs'); if (s) s.remove(); }
const hauteur = () => { const b = $('.bas'), u = P.z.parentNode; return u.getBoundingClientRect().height + 4 - (b ? b.clientHeight : 9999); }; // de combien la bulle dépasse
function poser(p, k0) {
  finir(); const z = p && p.querySelector('.bulle>div'), R = $('#rga'), u = z && z.parentNode; if (!z || !R || !libre()) return false; u.querySelectorAll('.pgn').forEach(e => e.remove()); let B = [...z.querySelectorAll(':scope>.pg')]; if (!B.length) { if (!CLE.test(z.textContent)) return false; B = blocs(z); } B.forEach(e => { e.hidden = false; });
  const d = B.findIndex(e => e.querySelector('.phz')); if (d < 0) return false; const H = B.slice(0, d), I = idees(B.slice(d)); if (I.length < 2) return false; p.classList.remove('long'); u.classList.add('pgb');
  const tout = S.unf === 0; if (tout) u.insertAdjacentHTML('beforeend', '<div class="pgn"><button class="pgt" data-pgt="1">Une idée à la fois</button></div>');
  P = { z, B, L: H.length ? [H, ...I] : I, k: 0 }; const s = document.createElement('button'); s.id = 'pgs'; s.type = 'button'; s.onclick = () => aller(P && P.k < P.L.length - 1 ? P.k + 1 : 0); R.append(s); voir(B); if (tout || I.length < 3 && hauteur() <= 0) { P.entier = 1; P.L = [...z.querySelectorAll('.phz')].map(e => [e]); if (P.L.length < 2) s.remove(); if (k0) P.k = Math.min(k0, P.L.length - 1); dessiner(); premiere(k0); return true; } // tout tient à l'écran : le texte reste entier, et l'on avance de phrase en phrase
  dessiner(); P.L = repartir(H, I); if (k0) P.k = Math.min(k0, P.L.length - 1); dessiner();
  premiere(k0); return true;
}
/* Sans la voix, la première phrase se montre toute seule ; puis, après une faute, le bon coup */
function premiere(k0) {
  if (parle() || k0 !== undefined) return; if (!P.z.querySelector('.avis')) { if (P.entier) PHR.eclair(P.z.closest('.prof')); return; } const moi = P, el = P.L[P.k].map(e => e.matches('.phz') ? e : e.querySelector('.phz')).find(Boolean); if (!el) return;
  P.main = 1; setTimeout(() => { if (P === moi && P.z.isConnected && libre() && !P.vue) { image(el); if (P.entier) PHR.eclair(P.z.closest('.prof')); } }, 650);
}
document.addEventListener('click', e => { const g = e.target.closest('[data-pg]'), t = e.target.closest('[data-pgt]'); if (g) return aller(+g.dataset.pg); if (!t) return; const v = +t.dataset.pgt; S.unf = v; save(); const p = $('.prof'), k = P ? P.k : 0; if (!v && P) { const b = P.B; finir(); b.forEach(x => { x.hidden = false; }); } if (p) poser(p, 0); if (v && P) image(P.L[0].map(x => x.querySelector('.phz')).find(Boolean), 1); });

/* ---------- La bulle et sa rangée, gardées pendant qu'on regarde autre chose, puis remises à l'identique ---------- */
const garder = p => ({ h: p.innerHTML, a: [...document.querySelectorAll('#rga>.exq,#rga>.voirb')].map(b => b.outerHTML).join(''), k: P ? P.k : 0 });
function rendre(p, x) { const R = $('#rga'); finir(); p.innerHTML = x.h; if (R) { R.querySelectorAll('.exq,.voirb').forEach(b => b.remove()); R.insertAdjacentHTML('afterbegin', x.a); } poser(p, x.k || null); }
return { poser, vers, aller, garder, rendre, get en() { return !!P; } };
})();
