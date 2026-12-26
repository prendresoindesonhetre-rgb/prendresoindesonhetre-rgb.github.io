/* Les boutons sous le pouce : tout en bas, toujours dans le même ordre, le bouton jaune à droite.
   Ceux qui servent moins souvent sont rangés dans un tiroir : le premier bouton, à gauche, l'ouvre et le referme au même endroit.
   Les vrais boutons restent dans la page, cachés (.tirm) : une tuile du tiroir ne fait que les toucher. */
window.MENU = (() => {
const { $, ic } = EIN;
const T = { f: 'Retourner', jug: 'Juger mes flèches', bb: 'Qui mène ?', gg: 'Me guider', exb: 'Explications', voix: 'Sa voix', lire: 'Grand texte', cot: 'Autre côté', cb: 'Combats', ap: 'Apparence', aide: 'Les signes', cp: 'Copier', met: 'La méthode', re: 'Recommencer', ab: 'Abandonner' };
const COUCHE = matchMedia('(orientation:landscape) and (min-width:600px)'), RESTE = { jug: 1, bb: 1, gg: 1, voix: 1, lire: 1, cb: 1, cot: 1, f: 1 }; /* RESTE : le tiroir reste ouvert, on voit l'effet derrière */
const voix = () => window.VOIX && VOIX.possible, vrai = id => document.querySelector(`.tirm #${id}`);
const la = id => id === 'voix' ? voix() : id === 'cot' ? COUCHE.matches && !!vrai(id) : !!vrai(id) && !vrai(id).hidden;
const actif = id => id === 'voix' ? !!VOIX.on : id === 'cot' ? null : ['jug', 'bb', 'gg', 'lire', 'cb'].includes(id) ? vrai(id).classList.contains('on') : null; /* null : ce n'est pas un réglage oui / non */
let ouvert = null, sur = 0;
function tuile(id) {
  const a = actif(id), d = id === 'voix' ? ic(VOIX.on ? 'son' : 'muet') : vrai(id).innerHTML;
  return `<button class="tui${a ? ' on' : ''}${id === 'ab' ? ' dan' : ''}" data-t="${id}"${a === null ? '' : ` role="switch" aria-checked="${a}"`}>${d}<span>${id === 'ab' && sur ? 'Toucher encore' : T[id]}</span></button>`;
}
function dessiner() { const z = ouvert && ouvert.querySelector('.tirg'); if (z) z.innerHTML = Object.keys(T).filter(la).map(tuile).join(''); }
function placer() { /* juste au-dessus de la barre, et la croix exactement sous le bouton du menu */
  const b = $('.cote>.outils'), m = $('#menu'), p = ouvert && ouvert.querySelector('.tirc'); if (!p) return; if (!b || !m || !m.offsetWidth) return fermer(); const r = b.getBoundingClientRect(), q = m.getBoundingClientRect(), x = ouvert.querySelector('#tirx');
  p.style.left = Math.max(0, r.left - 12) + 'px'; p.style.width = Math.min(innerWidth, r.width + 24) + 'px'; p.style.paddingBottom = innerHeight - q.top + 10 + 'px'; Object.assign(x.style, { left: q.left + 'px', top: q.top + 'px', width: q.width + 'px', height: q.height + 'px' });
}
function fermer() { if (!ouvert) return; const d = ouvert; ouvert = null; sur = 0; d.remove(); removeEventListener('resize', placer); const m = $('#menu'); if (m) { m.setAttribute('aria-expanded', 'false'); m.focus({ preventScroll: true }); } }
function ouvrir() {
  if (ouvert) return fermer(); if (window.PHR) PHR.tout(); const d = document.createElement('div'); d.className = 'lex tir'; d.innerHTML = `<div class="tirc" role="dialog" aria-label="Les autres boutons"><div class="tirg"></div></div><button class="ico" id="tirx" aria-label="Fermer" title="Fermer">${ic('croix')}</button>`;
  document.body.append(d); ouvert = d; sur = 0; dessiner(); placer(); addEventListener('resize', placer); window.lexFermer = fermer; const m = $('#menu'); if (m) m.setAttribute('aria-expanded', 'true');
  d.onclick = e => {
    const t = e.target.closest('[data-t]'); if (!t) { if (!e.target.closest('.tirc') || e.target.closest('#tirx')) fermer(); return; } const id = t.dataset.t;
    if (id === 'voix') { VOIX.basculer(); if (!document.querySelector('.tir')) return; return dessiner(); }
    if (id === 'ab' && !sur) { if (!vrai('ab')) return fermer(); sur = 1; vrai('ab').click(); return dessiner(); }
    const b = vrai(id); if (!b) return fermer(); if (RESTE[id]) { b.click(); requestAnimationFrame(() => { if (ouvert) { dessiner(); placer(); } }); return; } fermer(); b.click();
  };
}
return { ouvrir, fermer, get en() { return ouvert; } };
})();
