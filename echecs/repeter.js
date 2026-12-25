/* « Répéter » : une seule icône, dans le coin de la bulle. Einstein redit ce qu'il vient de dire et l'échiquier le remontre. Si la consigne n'est plus à l'écran, elle revient avec.
   La consigne d'un écran, c'est sa première bulle ; un exercice qui en change le dit (consigne), et '' veut dire qu'il n'y a plus rien à faire. */
window.REPETE = (() => {
const { $, ic } = EIN; Object.assign(EIN.I, { repeter: '<path d="M4.500 11V9.500A3.500 3.500 0 0 1 8 6h11.500M16.200 2.700L19.500 6l-3.300 3.300M19.500 13v1.500a3.500 3.500 0 0 1-3.500 3.500H4.500M7.800 14.700L4.500 18l3.300 3.300"/>' });
let C = '', V = -1; const nu = h => String(h).replace(/<span class="blg"[^>]*>[^<]*<\/span>|<svg[^]*?<\/svg>|<button[^]*?<\/button>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|\u00a0|\u202f/g, ' ').replace(/\s+/g, ' ').trim();
const propre = h => EIN.mots(h.replace(/<span class="blg"[^>]*>[^<]*<\/span>(<br>)?|<button[^]*?<\/button>|<i class="past"[^]*?<\/i>|<i class="(afr|fnr)"><\/i>/g, '')).trim().replace(/^<b>À toi\s?[:,]\s*/, '<b>'), PASSE = /^(Je réfléchis|Je calcule|Je regarde|Je cherche|Une seconde|Cherchons ensemble\. Je regarde|Prends une gorgée)/, jeu = () => document.body.classList.contains('jeu');
/* à chaque nouvelle bulle : son icône, et la consigne si c'est la première de l'écran */
function bulle(p, t) {
  if (EIN.vue !== V) { V = EIN.vue; C = ''; if (jeu() && !EIN.jeu && !PASSE.test(nu(t))) C = t; } if (t.includes('class="afr"')) C = t; else if (t.includes('class="fnr"')) C = ''; /* « À toi » : la consigne change en route */ const b = p.querySelector('.bulle'); if (!b || !(jeu() || window.VOIX && VOIX.on)) return;
  b.classList.add('avr'); b.insertAdjacentHTML('beforeend', `<button class="rpt" type="button" aria-label="Répéter" title="Répéter">${ic('repeter')}</button>`);
}
const consigne = t => { V = EIN.vue; C = t || ''; };
function redire(b) {
  const p = $('.prof'), u = p && p.querySelector('.bulle'), z = u && u.querySelector(':scope>div:not(.csg):not(.pgn)'); if (!z) return; b.classList.remove('va'); void b.offsetWidth; b.classList.add('va');
  const v = u.querySelector('.csg'), dite = C && !(window.SUITE && SUITE.en) && nu(propre(C)), la = dite && nu(z.innerHTML).includes(dite.slice(0, 60)); if (dite && !la && !v) { const d = document.createElement('div'); d.className = 'csg'; d.innerHTML = '<b>À faire :</b> ' + propre(C) + (/[.!?»]\s*$/.test(dite) ? '' : '.'); u.insertBefore(d, u.querySelector('.pgn') || b); const s = $('.bas'); if (s && s.scrollHeight > s.clientHeight + 4) d.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  const c = u.querySelector('.csg'), dit = window.VOIX && VOIX.repeter(c); if (!window.PHR) return; const B = ($('#ech') || {}).board; const image = () => window.PAGES && PAGES.tournee ? PAGES.remontrer() : PHR.revoir(); if (dit || !B) return image(); /* sans la voix : l'image s'efface un instant, et revient */ PHR.seul(); B.draw(); setTimeout(image, 260);
}
document.addEventListener('click', e => { const b = e.target.closest('.rpt'); if (b) { e.stopPropagation(); redire(b); } });
return { bulle, consigne, get la() { return V === EIN.vue ? C : ''; } };
})();
