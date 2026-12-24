/* Les pièces prises, juste au-dessus de l'échiquier, partout sauf dans les jeux de mémoire (option mat: 0 de l'échiquier) et quand il n'y a pas deux rois.
   À gauche ce que j'ai pris, à droite ce qu'il m'a pris, et au milieu une balance qui penche du côté de celui qui a le plus de points */
window.PRISES = (() => {
const { $, S } = EIN, { inventaire, total, enPoints } = EIN.outils, N0 = [1, 2, 2, 2, 8], NOMS = [['dame', 'dames'], ['tour', 'tours'], ['fou', 'fous'], ['cavalier', 'cavaliers'], ['pion', 'pions']], NB = ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit'];
/* ce qui manque à un camp ; un pion devenu dame n'a pas été pris */
function manque(g, c) { const a = inventaire(g, c).map(l => l.length), plus = a.slice(0, 4).reduce((t, n, i) => t + Math.max(0, n - N0[i]), 0); return a.map((n, i) => Math.max(0, N0[i] - n - (i > 3 ? plus : 0))); }
const BALANCE = '<svg viewBox="0 0 48 34" aria-hidden="true"><path class="pied" d="M24 7v20M15.500 31h17l-4-4h-9z"/><g class="fl"><path d="M7 8h34"/><g class="pg"><path d="M7 8L2 17M7 8l5 9"/><path class="pla" d="M.5 17h13a6.500 5.500 0 0 1-13 0z"/></g><g class="pd"><path d="M41 8l-5 9M41 8l5 9"/><path class="pla" d="M34.500 17h13a6.500 5.500 0 0 1-13 0z"/></g></g><circle cx="24" cy="7.500" r="2.800"/></svg>';
const icones = (M, k, V) => M.map((n, i) => n ? `<i class="${V && V[i] < n ? 'neuf' : ''}">${miniDessin(k + 'QRBNP'[i])}${n > 1 ? `<b>${n}</b>` : ''}</i>` : '').join('');
const phrase = M => { const L = M.map((n, i) => n ? `${n === 1 && i < 2 ? 'une' : NB[n] || n} ${NOMS[i][n > 1 ? 1 : 0]}` : '').filter(Boolean); return L.length ? L.join(', ') : 'rien'; };
function suivre(B) {
  const sc = B.el && B.el.parentNode; if (!sc || !sc.classList.contains('scene')) return; let z = $('#mat'), rois = 0; const g = B.g; if (g) for (let s = 0; s < 120; s++) if (!(s & 136) && Math.abs(g.b[s]) === 6) rois++;
  if (!g || B.o.mat === 0 || rois !== 2) { if (z) z.remove(); return; }
  const C = B.o.ori || B.ori || 1, pris = manque(g, -C), perdu = manque(g, C), d = (total(inventaire(g, 1)) - total(inventaire(g, -1))) * C, cle = [pris, perdu, d, C].join('|');
  if (!z) { z = document.createElement('button'); z.id = 'mat'; z.type = 'button'; z.innerHTML = `<span class="gp"></span><span class="bal">${BALANCE}<b></b></span><span class="gp dr"></span>`; sc.insertBefore(z, B.el); } else if (z.dataset.k === cle) return;
  z.onclick = () => EIN.detailPieces(B.g, C, 1); const av = z._m, [a, m, b] = z.children, moi = C > 0 ? 'w' : 'b', lui = C > 0 ? 'b' : 'w', plein = M => { const n = M.filter(Boolean).length; return n > 3 ? ' plein tout' : n > 2 ? ' plein' : ''; }; z.dataset.k = cle; z._m = { pris, perdu, d };
  a.className = `gp c${lui}${plein(pris)}`; a.innerHTML = `<small><em>Pris</em><s>+</s></small><span>${icones(pris, lui, av && av.pris) || '<u>rien</u>'}</span>`; b.className = `gp dr c${moi}${plein(perdu)}`; b.innerHTML = `<span>${icones(perdu, moi, av && av.perdu) || '<u>rien</u>'}</span><small><em>Perdus</em><s>−</s></small>`;
  m.className = `bal ${d > 0 ? 'av' : d < 0 ? 're' : ''}`; m.style.setProperty('--a', (d ? -Math.sign(d) * (6 + Math.min(9, Math.abs(d)) * 1.6) : 0).toFixed(1) + 'deg'); m.lastChild.textContent = enPoints(d) || '='; if (av && av.d !== d) { const n = m.lastChild; n.classList.remove('bat'); void n.offsetWidth; n.classList.add('bat'); }
  z.setAttribute('aria-label', `Tu as pris : ${phrase(pris)}. Il t’a pris : ${phrase(perdu)}. ${d ? `Tu as ${Math.abs(d)} point${Math.abs(d) > 1 ? 's' : ''} de ${d > 0 ? 'plus' : 'moins'}.` : 'Égalité.'} Toucher pour le détail`);
}
{ const Q = EIN.Board.prototype, draw0 = Q.draw; Q.draw = function (...a) { const r = draw0.apply(this, a); suivre(this); return r; }; }
return { manque, suivre };
})();
