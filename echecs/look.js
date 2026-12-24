/* Apparence : jeux de pièces, couleurs, et combats animés */
const FORMES = { classique: 'Classique', statues: 'Statues', moderne: 'Moderne', jetons: 'Jetons' }; // les familles d'animaux s'y ajoutent, elles sont dans univers.js
const NOMP = { P: 'Pion', N: 'Cavalier', B: 'Fou', R: 'Tour', Q: 'Dame', K: 'Roi' };
/* p = couleur de la pièce, t = trait, o = ombre (variables posées par la couleur du camp) */
const D = (s, w = 1.4) => `<g fill="var(--p)" stroke="var(--t)" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${s}</g>`;
const SOCLE = '<path d="M10 40.5h25l-2.5-5h-20z"/>', OM = 'fill="var(--o)" stroke="none"';
const DESSINS = {
  statues: {
    P: D(`${SOCLE}<path d="M15.5 35.5l2.5-15h9l2.5 15z"/><path ${OM} d="M23 21h4l2.4 14H24z"/><circle cx="22.5" cy="15" r="4.8"/><path d="M16 14.5a6.5 7 0 0 1 13 0h-4.5v4h-4v-4z"/><path d="M33 35.500V9" /><path d="M33 4l-2.200 5.500h4.400z"/><path d="M12.500 22.500h8v6c0 3-2 4.500-4 5.500-2-1-4-2.500-4-5.500z"/><path d="M16.500 24.500v7M14 27.500h5"/>`),
    R: D(`${SOCLE}<path d="M13 35.500V17h-2.500V7.500h5v3.500H20V7.500h5V11h4.500V7.500h5V17H32v18.500z"/><path ${OM} d="M26 17h5.300v18H26z"/><path d="M11 17h23M13.500 29h7M20.500 29v6M25 29h6.500"/><path d="M16.500 21l4 1.500M28.500 21l-4 1.500" stroke-width="2.200"/><path d="M19 26h7" stroke-width="2"/>`),
    N: D(`${SOCLE}<path d="M13.500 35.500c0-8.500 8-10.500 7.300-16.500-2.800 2.400-6 4.200-8.300 3.200-2.300-1-2.500-4.200-.5-6.200l5.200-5.800.8-5.700 4 3.700c8.500.8 12 9 12 17.300v10z"/><path ${OM} d="M26 10.500c5 3 7.200 9 7.200 15V35H28c1.500-9 1.500-17-2-24.500z"/><path d="M23 9c3 3 5 7 5.500 11M27.500 9.500c2 3 3.300 6 3.800 9.500"/><circle cx="19" cy="14.500" r="1.200" fill="var(--t)"/><path d="M16 12l6.500-1.500M12.300 19l1.700.5"/>`),
    B: D(`${SOCLE}<path d="M14 35.500c0-8 4.500-10.500 5-16h7c.5 5.500 5 8 5 16z"/><path ${OM} d="M24 20h2c.7 5.500 4.600 8 4.700 15H25z"/><path d="M15.500 20c0-7.500 4.500-9.500 7-15.500 2.500 6 7 8 7 15.500-4.300 3-9.700 3-14 0z"/><path d="M18.700 17.500c0-4 2.300-5.500 3.800-7.500 1.500 2 3.800 3.500 3.800 7.500-2.300 1.700-5.300 1.700-7.600 0z" fill="var(--t)"/><path d="M34 35.500V13"/><circle cx="34" cy="10" r="3"/><path d="M20 29h5M22.500 26v7"/>`),
    Q: D(`${SOCLE}<path d="M11.500 35.500c2-7 6.500-8.500 6.500-15.500h9c0 7 4.500 8.500 6.500 15.500z"/><path ${OM} d="M24.500 20.500H27c0 7 4.300 8.500 6 14.500h-7z"/><circle cx="22.500" cy="15.500" r="4.500"/><path d="M15.500 12.500l-.500-8 4 4 3.500-6 3.500 6 4-4-.500 8z"/><path d="M18 24h9"/><path d="M10 33V12M7.500 28h5"/><path d="M10 6l-1.700 6v14h3.400V12z"/>`),
    K: D(`${SOCLE}<path d="M11.500 35.500L14 20h17l2.500 15.500z"/><path ${OM} d="M26 20.500h4.600L33 35h-6z"/><path d="M17.500 13h10v4c0 5-2.500 8-5 9-2.500-1-5-4-5-9z"/><path d="M15.500 12.500v-7l3.500 2.500 3.500-5 3.500 5 3.500-2.500v7z"/><path d="M19.500 19.500q3 1.800 6 0" /><path d="M21 28h3v7.500h-3zM17.500 28h10"/><path d="M22.500 3V.800M21.300 1.800h2.400" stroke-width="1.600"/>`)
  },
  moderne: {
    P: D('<circle cx="22.500" cy="15" r="6.500"/><path d="M12 39c0-9 5-13 10.500-13S33 30 33 39z"/>', 1.8),
    R: D('<path d="M12 7h5v5h3V7h5v5h3V7h5v12l-4 4v9l4 7H12l4-7v-9l-4-4z"/>', 1.8),
    N: D('<path d="M12 39c0-9 9-12 9-19l-8 4-3-5L20 7l3-3 2 4c7 3 9 10 9 18v13z"/><circle cx="21" cy="13.500" r="1.400" fill="var(--t)"/>', 1.8),
    B: D('<circle cx="22.500" cy="6" r="2.600"/><path d="M22.500 9c6 5 9 9 9 14 0 4-3 6-3 9l4.500 7h-21l4.500-7c0-3-3-5-3-9 0-5 3-9 9-14z"/><path d="M22.500 21l4-6" fill="none" stroke-width="2.400"/>', 1.8),
    Q: D('<path d="M12 39l-5-25 8 8 2-14 5.500 13L28 8l2 14 8-8-5 25z"/><circle cx="7" cy="12" r="2"/><circle cx="17" cy="6.500" r="2"/><circle cx="28" cy="6.500" r="2"/><circle cx="38" cy="12" r="2"/>', 1.8),
    K: D('<path d="M20.500 3h4v4h4v4h-4v5c5-4 13-2 13 5 0 6-5 9-5 18h-20c0-9-5-12-5-18 0-7 8-9 13-5v-5h-4V7h4z"/>', 1.8)
  },
  jetons: Object.fromEntries(Object.entries({ P: 'P', N: 'C', B: 'F', R: 'T', Q: 'D', K: 'R' }).map(([k, l]) => [k, D('<circle cx="22.500" cy="22.500" r="17.500"/><circle cx="22.500" cy="22.500" r="14" fill="none" stroke-width="1"/>', 2) + `<text x="22.500" y="30.500" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="22" fill="var(--t)">${l}</text>`]))
};
const CLAS = {}; for (const k in PIECES) CLAS[k] = k[0] === 'w' ? PIECES[k].replace(/#fff(fff)?\b|#ffffff/g, 'var(--p)').replace(/#000(000)?\b/g, 'var(--t)') : PIECES[k].replace(/#(fff|ececec|ffffff)\b/g, 'var(--t)').replace(/#000(000)?\b/g, 'var(--p)');
const PLATEAUX = { tableau: ['Tableau vert', '#f1e8d0', '#6f9c87', '#a8744a'], bois: ['Bois', '#eed9b3', '#ad7a4e', '#5b3520'], marbre: ['Marbre', '#ececea', '#8d9399', '#3f4448'], chateau: ['Château', '#c9bfa9', '#6a6558', '#35312a'], ocean: ['Océan', '#dcebf0', '#5a8fa8', '#23485a'], prune: ['Prune', '#efe3ec', '#9a6b8f', '#4d2a47'] };
const APPLIS = { vert: ['Tableau', '#1f4037', '#2b5347', '#163029'], bleu: ['Océan', '#17384d', '#235069', '#0f2736'], prune: ['Prune', '#40223c', '#573350', '#2c1529'], brique: ['Brique', '#4d2620', '#683930', '#361813'], noir: ['Charbon', '#262626', '#383838', '#171717'] };
const LOOK0 = { set: { P: 'classique', N: 'classique', B: 'classique', R: 'classique', Q: 'classique', K: 'classique' }, b: '#ffffff', n: '#000000', cl: '#f1e8d0', fo: '#6f9c87', ca: '#a8744a', app: 'vert', anim: 1, son: 1, uni: '' };
const lum = h => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11) / 255; };
let LOOK = LOOK0;
function appliquer(L) {
  LOOK = L; const r = document.documentElement.style, a = APPLIS[L.app] || APPLIS.vert, v = { '--clair': L.cl, '--fonce': L.fo, '--cadre': L.ca, '--pb': L.b, '--pn': L.n, '--bt': lum(L.b) > .3 ? '#141414' : '#f3efe2', '--nt': lum(L.n) > .45 ? '#141414' : '#f3efe2', '--bg': a[1], '--pan': a[2], '--deep': a[3] };
  for (const k in v) r.setProperty(k, v[k]); if (window.UNIVERS || typeof UNIVERS !== 'undefined') UNIVERS.appliquer(L);
}
const enLoup = p => typeof UNIVERS !== 'undefined' && UNIVERS.TOUS[LOOK.set[p]], miniDessin = c => enLoup(c[1]) ? UNIVERS.mini(c) : dessin(c); // tout petit : une silhouette suffit
/* x : une autre couleur pour cette pièce-là (mes notes) */
const dessin = window.dessinPiece = (c, x) => enLoup(c[1]) ? UNIVERS.piece(LOOK.set[c[1]], c, x) : `<svg viewBox="0 0 45 45" class="camp${c[0]}"${x ? ` style="--p:${x};--t:${c[0] === 'w' ? '#221812' : '#fff6ea'}"` : ''}>${LOOK.set[c[1]] === 'classique' || !DESSINS[LOOK.set[c[1]]] ? CLAS[c] : DESSINS[LOOK.set[c[1]]][c[1]]}</svg>`;

/* ---------- Sons (synthétisés, aucun fichier) ---------- */
let AC = null; addEventListener('pointerdown', () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) {} });
function bruit(d, f, vol, quand = 0) {
  if (!AC || !LOOK.son || AC.state !== 'running') return; const n = AC.sampleRate * d | 0, b = AC.createBuffer(1, n, AC.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
  const s = AC.createBufferSource(), q = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = b; q.type = 'lowpass'; q.frequency.value = f; g.gain.value = vol; s.connect(q).connect(g).connect(AC.destination); s.start(AC.currentTime + quand);
}
const calme = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Combat : l'attaquant frappe, la victime vole en éclats ---------- */
const ECLATS = ['0 0,45% 0,35% 30%,0 40%', '45% 0,100% 0,100% 28%,62% 34%,35% 30%', '0 40%,35% 30%,42% 58%,0 70%', '35% 30%,62% 34%,58% 60%,42% 58%', '62% 34%,100% 28%,100% 66%,58% 60%', '0 70%,42% 58%,46% 100%,0 100%', '42% 58%,58% 60%,72% 100%,46% 100%', '58% 60%,100% 66%,100% 100%,72% 100%'];
function briser(couche, victime, dir, t0) {
  const { left, top } = victime.style, html = victime.innerHTML;
  setTimeout(() => {
    victime.remove(); bruit(.5, 1500, .5); bruit(.25, 380, .8);
    ECLATS.forEach(p => { const e = document.createElement('div'); e.className = 'p'; e.style.cssText = `left:${left};top:${top};clip-path:polygon(${p});z-index:5`; e.innerHTML = html; couche.append(e); const x = dir[0] * 45 + (Math.random() - .5) * 130, y = dir[1] * 45 + (Math.random() - .5) * 90; e.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${x * .7}%,${y - 45}%) rotate(${(Math.random() - .5) * 200}deg)`, opacity: 1, offset: .45 }, { transform: `translate(${x}%,${y + 45}%) rotate(${(Math.random() - .5) * 420}deg)`, opacity: 0 }], { duration: 720, easing: 'ease-out' }).onfinish = () => e.remove(); });
    for (let i = 0; i < 7; i++) { const e = document.createElement('i'); e.className = 'poudre'; e.style.left = `calc(${left} + 4%)`; e.style.top = `calc(${top} + 6%)`; couche.append(e); e.animate([{ transform: 'scale(.3)', opacity: .8 }, { transform: `translate(${(Math.random() - .5) * 260}%,${(Math.random() - .7) * 200}%) scale(2)`, opacity: 0 }], { duration: 650, easing: 'ease-out' }).onfinish = () => e.remove(); }
    const c = document.createElement('i'); c.className = 'coup'; c.style.left = left; c.style.top = top; couche.append(c); c.animate([{ transform: 'rotate(-40deg) scaleX(0)', opacity: 1 }, { transform: 'rotate(-40deg) scaleX(1.500)', opacity: 1, offset: .5 }, { transform: 'rotate(-40deg) scaleX(1.500)', opacity: 0 }], { duration: 260 }).onfinish = () => c.remove();
  }, t0);
}
/* Déplace e de (dx,dy) cases jusqu'à sa place ; renvoie la durée. type = PNBRQK */
function attaquer(couche, e, victime, dx, dy, type, pose) {
  const L = Math.hypot(dx, dy) || 1, ux = -dx / L, uy = -dy / L, T = (x, y, s = '') => `translate(${x * 100}%,${y * 100}%) ${s}`; e.style.zIndex = 6;
  if (pose) { briser(couche, victime, [ux, uy], 60); e.animate([{ transform: 'translateY(-35%) scale(1.250)' }, { transform: 'none' }], { duration: 160, easing: 'ease-in' }); return 500; }
  let K, d = 1000, hit;
  if (type === 'N') { d = 760; hit = 610; K = [{ transform: T(dx, dy) }, { transform: T(dx, dy, 'scale(1.100,.820)'), offset: .18 }, { transform: T(dx / 2, dy / 2 - 1.100, 'scale(1.450)'), offset: .52, easing: 'ease-in' }, { transform: T(0, 0, 'scale(1.150,.850)'), offset: .82 }, { transform: 'none' }]; }
  else if (type === 'Q') { d = 900; hit = 600; K = [{ transform: T(dx, dy) }, { transform: T(-ux * .8, -uy * .8, 'scale(1.150)'), offset: .45 }, { transform: T(-ux * .5, -uy * .5, 'rotate(360deg) scale(1.250)'), offset: .7 }, { transform: T(0, 0, 'rotate(360deg)') }]; }
  else if (type === 'R') { d = 820; hit = 560; K = [{ transform: T(dx, dy) }, { transform: T(dx - ux * .25, dy - uy * .25), offset: .28, easing: 'ease-in' }, { transform: T(ux * .12, uy * .12, 'scale(1.120)'), offset: .72 }, { transform: 'none' }]; }
  else { hit = 660; K = [{ transform: T(dx, dy) }, { transform: T(-ux * .75, -uy * .75), offset: .42 }, { transform: T(-ux * 1, -uy * 1, `rotate(${-14 * (ux || 1)}deg) scale(1.100)`), offset: .58, easing: 'ease-in' }, { transform: T(-ux * .3, -uy * .3, `rotate(${20 * (ux || 1)}deg) scale(1.150)`), offset: .67 }, { transform: 'none' }]; }
  bruit(.4, 260, .35); briser(couche, victime, [ux, uy], hit); e.animate(K, { duration: d, easing: 'ease-out' }).onfinish = () => e.style.zIndex = ''; return Math.max(d, hit + 400);
}
