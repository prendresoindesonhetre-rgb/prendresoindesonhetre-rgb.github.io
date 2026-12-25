/* Quand Einstein montre quelque chose (la suite, un moment d'avant, une explication), la partie attend.
   Le bouton jaune, toujours en bas à droite, la reprend. Toucher l'échiquier aussi. Et quand il a fini de montrer, elle reprend toute seule. */
window.REPR = (() => {
const { $, S } = EIN, GESTES = ['pointerdown', 'keydown', 'wheel']; let C = null, L = null;
/* La partie en cours, si elle n'est pas finie : { n() : coups joués, revue() : on regarde un autre moment, reprendre() } */
const jeu = () => { const j = EIN.jeu; return j && j.n && !j.fini() ? j : null; };
/* ---------- Le bouton se remplit, puis il agit. Toucher autre chose l'arrête : on a encore envie de regarder ---------- */
function stop() { if (!C) return; const c = C; C = null; clearTimeout(c.t); c.b.classList.remove('sabl'); GESTES.forEach(k => removeEventListener(k, c.f, true)); }
function compter(b, ms, f) {
  stop(); if (!b || !b.isConnected || document.hidden || document.querySelector('.lex,.surp')) return; b.style.setProperty('--cpt', ms + 'ms'); b.classList.add('sabl');
  const c = C = { b, f: e => { if (e.type !== 'pointerdown' || !b.contains(e.target)) stop(); }, t: setTimeout(() => { if (C !== c) return; stop(); if (b.isConnected && b.offsetWidth && !document.hidden && !document.querySelector('.lex,.surp')) f(); }, ms) };
  GESTES.forEach(k => addEventListener(k, c.f, true));
}
const lire = () => { const z = $('.prof .bulle'); return Math.max(7000, Math.min(17000, 3000 + 65 * (z ? z.textContent.length : 0))); }; /* le temps de lire la bulle tranquillement */
function bientot(b, f) { if (S.fauto === 0) return; if (window.VOIX && VOIX.on) VOIX.apres(() => compter(b, 5000, f)); else compter(b, lire(), f); } /* s'il parle, on attend qu'il ait fini */
/* ---------- Un mot sur le bord de l'échiquier : ce que l'on regarde, et comment revenir ---------- */
function placer() { if (!L) return; const e = $('#ech'); if (!e || !L.isConnected) return mot(''); const r = e.getBoundingClientRect(); L.style.left = r.left + r.width / 2 + 'px'; L.style.top = Math.min(innerHeight - 29, r.bottom - 7) + 'px'; }
function mot(t) {
  if (!t) { if (L) { L.remove(); L = null; removeEventListener('resize', placer); } return; } if (!L) { L = document.createElement('b'); L.className = 'rpos'; document.body.append(L); addEventListener('resize', placer); } if (L.textContent !== t) L.textContent = t; placer();
}
const passe = () => { stop(); mot(''); }; /* on change d'écran */
/* La flèche en haut à gauche ferme d'abord ce qui est ouvert, comme le retour du téléphone : elle ne quitte plus la partie par surprise */
document.addEventListener('click', e => {
  if (!e.target.closest || !e.target.closest('#ret')) return; const j = jeu(); if (window.SUITE && SUITE.en || window.IDEE && IDEE.en || window.QUEST && QUEST.en || j && j.revue()) { e.stopImmediatePropagation(); e.preventDefault(); window.appBack(1); }
}, true);
return { jeu, compter, bientot, stop, mot, passe, get en() { return !!C; } };
})();
