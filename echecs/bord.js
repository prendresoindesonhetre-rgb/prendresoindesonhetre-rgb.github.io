/* Sur un téléphone, le geste « retour » part du bord de l'écran, là où commence aussi l'échiquier. Un trait ou une pièce qu'on glisse depuis ce bord ne fait plus sortir :
   le téléphone a gardé le geste pour lui, alors on le dit ; la pièce reste choisie, il suffit de toucher sa case d'arrivée. */
window.BORD = (() => {
const { $ } = EIN, LARGE = 48; let d = 0, pris = 0, t0 = 0, vu = 0, mot = null, tm = 0;
document.addEventListener('pointerdown', e => { // d : 2, un trait dans mes notes ; 1, une de mes pièces ; 0, autre chose
  pris = d = 0; const z = e.target.closest && e.target.closest('#ech'), B = z && z.board; if (!B || !B.g || !e.isPrimary || e.clientX > LARGE && e.clientX < innerWidth - LARGE) return;
  const s = B.at(e), p = s < 0 ? 0 : B.g.b[s]; d = document.body.classList.contains('crayon') ? 2 : p && p * B.g.t > 0 && B.o.can(B.g.t) ? 1 : 0;
}, true);
document.addEventListener('pointerup', () => { d = 0; }, true);
document.addEventListener('pointercancel', () => { if (d) { pris = d; t0 = Date.now(); } d = 0; }, true); // le téléphone prend le geste
function dire(t) {
  if (mot) mot.remove(); const e = $('#ech'); if (!e) return; const r = e.getBoundingClientRect(); mot = document.createElement('b'); mot.className = 'brd'; mot.setAttribute('role', 'status'); mot.textContent = t; mot.style.left = r.left + r.width / 2 + 'px'; mot.style.top = Math.max(6, r.top - 45) + 'px'; /* au-dessus de l'échiquier : aucune pièce n'est cachée */ document.body.append(mot); clearTimeout(tm); tm = setTimeout(() => { if (mot) mot.remove(); mot = null; }, 3400);
}
/* vrai : c'était un trait ou une pièce, pas une envie de sortir. Une pièce, deux fois de suite : on sort quand même */
function retour() {
  const k = pris, t = Date.now(); pris = 0; if (!k || t - t0 > 9000) return false; if (k === 1 && t - vu < 6000) { vu = 0; return false; } vu = t; dire(k === 2 ? 'Commence un peu plus loin du bord' : 'Trop près du bord : touche la case d’arrivée'); return true;
}
/* Les nouvelles coques savent laisser ce bord au jeu : on leur dit où est l'échiquier */
if (window.COQUE && COQUE.bords) { let la = ''; setInterval(() => { const e = $('#ech'), r = e && e.offsetWidth ? e.getBoundingClientRect() : null, k = window.devicePixelRatio || 1, x = r ? [r.left * k, r.top * k, r.width * k, r.height * k].map(Math.round) : [0, 0, 0, 0]; if (x.join() !== la) { la = x.join(); try { COQUE.bords(...x); } catch (y) {} } }, 700); }
return { retour, dire, get pris() { return pris; } };
})();
