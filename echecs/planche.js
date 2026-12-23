/* Les ouvertures en images : une petite photo par coup, dans l'ordre, puis un jeu pour retenir le film avec les yeux.
   En vert, tes coups ; en rouge, les siens : comme sur le grand échiquier. */
window.PLANCHE = (() => {
const { Game, from, to, flag } = Chess, { $, S, app, show, bi, ic, on, prof, cap0, lire, pos, mots, nc, mele, pick } = EIN;
const CODES = ['wP', 'wN', 'wB', 'wR', 'wQ', 'wK', 'bP', 'bN', 'bB', 'bR', 'bQ', 'bK'], LETTRE = ' PNBRQK', premier = (a, b) => { let i = 0; while (i < a.length && a[i] === b[i]) i++; return i; };

/* ---------- Les pièces, dessinées une seule fois à la bonne taille : une planche entière reste légère, même avec les loups ---------- */
const STOCK = new Map();
function pieces(t) {
  const k = JSON.stringify([LOOK.set, LOOK.b, LOOK.n]) + t; if (STOCK.has(k)) return STOCK.get(k); if (STOCK.size > 6) STOCK.delete(STOCK.keys().next().value);
  const z = document.createElement('div'); z.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;visibility:hidden'; document.body.append(z);
  const p = Promise.all(CODES.map(c => {
    z.innerHTML = window.dessinPiece(c); const s = z.querySelector('svg'), st = getComputedStyle(s), V = [...new Set((s.outerHTML.match(/var\(\s*--[\w-]+/g) || []).map(x => x.replace(/var\(\s*/, '')))];
    s.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); s.setAttribute('width', t); s.setAttribute('height', t); s.setAttribute('style', V.map(v => `${v}:${st.getPropertyValue(v).trim()}`).join(';'));
    const x = new XMLSerializer().serializeToString(s); return new Promise(r => { const i = new Image(); i.onload = () => { const q = document.createElement('canvas'); q.width = q.height = t; q.getContext('2d').drawImage(i, 0, 0, t, t); r([c, q]); }; i.onerror = () => r([c, null]); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(x); });
  })).then(L => Object.fromEntries(L)); z.remove(); STOCK.set(k, p); return p;
}

/* ---------- Une image ---------- */
/* x : { g: la position, F: [[départ, arrivée, 1 moi | -1 lui | 0]], ori } */
async function peindre(cv, x) {
  const w = cv.clientWidth || 150, r = Math.min(3, window.devicePixelRatio || 1), t = Math.max(6, Math.round(w * r / 8)), P = await pieces(t); if (!cv.isConnected) return; cv.width = cv.height = t * 8;
  const rs = getComputedStyle(document.documentElement), CL = rs.getPropertyValue('--clair').trim() || LOOK.cl, FO = rs.getPropertyValue('--fonce').trim() || LOOK.fo; // les mêmes couleurs que le grand échiquier, univers compris
  const d = cv.getContext('2d'), XY = s => x.ori > 0 ? [s & 7, 7 - (s >> 4)] : [7 - (s & 7), s >> 4], VERT = '#00a45f', ROUGE = '#d92f56', tc = c => c > 0 ? VERT : c < 0 ? ROUGE : '#d99a00', lit = {};
  for (const [a, z, c] of x.F || []) { lit[a] = lit[a] || [c, 0]; lit[z] = [c, 1]; }
  for (let s = 0; s < 120; s++) {
    if (s & 136) continue; const [X, Y] = XY(s); d.fillStyle = ((s >> 4) + (s & 7)) % 2 ? CL : FO; d.fillRect(X * t, Y * t, t, t);
    if (lit[s]) { const c = lit[s][0]; d.fillStyle = c > 0 ? 'rgba(53,240,154,.74)' : c < 0 ? 'rgba(255,111,143,.7)' : 'rgba(255,210,74,.72)'; d.fillRect(X * t, Y * t, t, t); d.strokeStyle = tc(c); d.lineWidth = Math.max(1.5, t * .09); d.strokeRect(X * t + d.lineWidth / 2, Y * t + d.lineWidth / 2, t - d.lineWidth, t - d.lineWidth); }
  }
  for (let s = 0; s < 120; s++) { if (s & 136 || !x.g.b[s]) continue; const v = x.g.b[s], q = P[(v > 0 ? 'w' : 'b') + LETTRE[Math.abs(v)]], [X, Y] = XY(s); if (q) d.drawImage(q, X * t, Y * t); }
  for (const [a, z, c] of x.F || []) { // la trace du coup : du départ au bord de la pièce
    const [ax, ay] = XY(a), [zx, zy] = XY(z), L = Math.hypot(zx - ax, zy - ay), ux = (zx - ax) / L, uy = (zy - ay) / L, h = t * .34, x0 = (ax + .5) * t, y0 = (ay + .5) * t, x1 = (zx + .5) * t - ux * t * .46, y1 = (zy + .5) * t - uy * t * .46;
    for (const [col, e] of [['rgba(255,255,255,.9)', t * .3], [tc(c), t * .17]]) { const m = col === tc(c) ? 0 : t * .055; d.strokeStyle = d.fillStyle = col; d.lineWidth = e; d.lineCap = 'round'; d.beginPath(); d.moveTo(x0, y0); d.lineTo(x1 - ux * h * .8, y1 - uy * h * .8); d.stroke(); d.beginPath(); d.moveTo(x1 + ux * m * 1.6, y1 + uy * m * 1.6); d.lineTo(x1 - ux * (h + m) - uy * (h * .78 + m), y1 - uy * (h + m) + ux * (h * .78 + m)); d.lineTo(x1 - ux * (h + m) + uy * (h * .78 + m), y1 - uy * (h + m) - ux * (h * .78 + m)); d.closePath(); d.fill(); }
  }
  cv.dataset.ok = 1;
}
/* Les images ne se dessinent qu'en arrivant à l'écran */
let guet = null; const A = new WeakMap();
function poser(cv, x) { A.set(cv, x); if (!('IntersectionObserver' in window)) return void peindre(cv, x); if (!guet) guet = new IntersectionObserver(L => { for (const e of L) if (e.isIntersecting) { guet.unobserve(e.target); const y = A.get(e.target); if (y) peindre(e.target, y); } }, { rootMargin: '300px 0px' }); guet.observe(cv); }
addEventListener('resize', () => { clearTimeout(poser.t); poser.t = setTimeout(() => document.querySelectorAll('canvas[data-ok]').forEach(c => { const x = A.get(c); if (x && c.clientWidth && Math.abs(c.width / Math.min(3, devicePixelRatio || 1) - c.clientWidth) > 12) peindre(c, x); }), 200); });

/* ---------- Le film d'une ouverture ---------- */
const nomCoup = (g, m) => cap0(mots(' ' + nc(g.san(m, 1))).replace(/\u00a0/g, ' ').trim()), dit = (g, m) => mots(LECON.enMots(g, m)), roque = m => flag(m) === 2;
function film(o) { const P = lire(o.m), g = new Game(P.start); return P.u.map((u, i) => { const m = g.find(u), t = g.t, x = { i: i + 1, u, moi: t === o.c, nom: nomCoup(g, m), lg: LECON.legende(g, u, o.c), F: [[from(m), to(m), t * o.c]], av: new Game(g.fen()), ori: o.c }; g.make(m); x.g = new Game(g.fen()); return x; }); }
/* Ce qui change : son coup inattendu, et ta réponse, sur la même image */
function autres(o, L, piege) {
  const P = lire(o.m); return (L || []).map(([m, t], j) => {
    const Q = lire(m), k = premier(Q.u, P.u), g = pos(Q, k)[0]; if (!Q.u[k]) return null; const a = g.find(Q.u[k]), lui = g.t !== o.c, x = { j, ori: o.c, F: [[from(a), to(a), lui ? -1 : 1]] }, n1 = dit(g, a), qui = lui ? roque(a) ? `S’il fait le ${n1}` : `S’il joue ${n1}` : roque(a) ? `Si tu fais le ${n1}` : `Si tu joues ${n1}`;
    if (piege) { const n = Q.u.length, h = pos(Q, n - 1)[0], z = h.find(Q.u[n - 1]), w = h.t === o.c; x.F = [[from(z), to(z), w ? 1 : -1]]; h.make(z); x.g = new Game(h.fen()); x.nom = qui; const f = h.over() === 'mat'; x.lg = f ? w ? 'Tu fais mat' : 'Il te fait mat' : lui ? w ? 'Voilà comment tu le punis' : 'Voilà son piège' : w ? 'Voilà où tu peux arriver' : 'Voilà ce qui t’attend'; return x; }
    g.make(a); x.nom = qui; if (lui && Q.u[k + 1]) { const b = g.find(Q.u[k + 1]); x.lg = roque(b) ? `Fais le ${dit(g, b)}` : `Réponds ${dit(g, b)}`; x.F.push([from(b), to(b), 1]); g.make(b); } else x.lg = 'C’est possible aussi'; x.g = new Game(g.fen()); return x;
  }).filter(Boolean);
}
const teinte = t => window.PHR ? PHR.couleurs(t) : t;
const carte = (x, k, n) => `<button class="plc ${x.moi ? 'toi' : x.moi === false ? 'lui' : ''}" data-k="${k}" data-i="${n}"><canvas aria-hidden="true"></canvas><b>${x.i ? `<em>${x.i}</em>` : ''}${x.nom}</b>${x.lg ? `<small>${teinte(x.lg)}</small>` : ''}</button>`;
const tete = (t, retour) => { EIN.tab = 'ouv'; EIN.passe(); EIN.sub = true; scrollTo(0, 0); app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>${t}</h2></div><div class="prof plp"></div><div class="plz"></div>`; $('#ret').onclick = retour; return $('.plz'); };

/* La planche : le film de l'ouverture, puis ce qui change, puis les pièges */
function ecran(o, retour) {
  retour = retour || (() => LECON.ecran(o, 'i')); const z = tete(o.n, retour), L = film(o), V = autres(o, o.v), G = autres(o, o.g, 1);
  z.innerHTML = `<div class="plb"><button class="btn" id="pljeu">Le jeu des images</button><button class="btn alt" id="plrec">La réciter</button></div><div class="plg">${L.map((x, i) => carte(x, 'l', i)).join('')}</div>${V.length ? `<h2 class="t2">S’il joue autre chose</h2><div class="plg">${V.map((x, i) => carte(x, 'v', i)).join('')}</div>` : ''}${G.length ? `<h2 class="t2">Les pièges</h2><div class="plg">${G.map((x, i) => carte(x, 'g', i)).join('')}</div>` : ''}`;
  const T = { l: L, v: V, g: G }; z.querySelectorAll('.plc').forEach(b => poser(b.querySelector('canvas'), T[b.dataset.k][+b.dataset.i]));
  z.onclick = e => { const b = e.target.closest('.plc'); if (!b) return; const k = b.dataset.k, x = T[k][+b.dataset.i], y = scrollY; LECON.ecran(o, k, k === 'l' ? 0 : x.j, k === 'l' ? x.i : 0); $('#ret').onclick = () => { ecran(o, retour); scrollTo(0, y); }; };
  on('pljeu', () => jeu(o, retour)); on('plrec', () => EIN.recite(o, 0));
  prof(`<b>Le film de cette ouverture.</b> Regarde les images dans l’ordre. ${o.c > 0 ? '' : 'Tu joues les Noirs, ils sont en bas. '}En vert, tes coups. En rouge, les siens. Touche une image, je t’explique le coup.`, 'joie');
}

/* ---------- Le jeu : quelle est l'image d'après ? ---------- */
/* Trois mauvaises images crédibles : des coups naturels, mais pas ceux de cette ouverture */
function leurres(o, x) {
  const g = x.av, P = lire(o.m), interdits = new Set([x.u]); for (const [m] of o.v || []) { const Q = lire(m); if (premier(Q.u, P.u) >= x.i - 1 && Q.u[x.i - 1]) interdits.add(Q.u[x.i - 1]); }
  const bon = g.find(x.u), pb = Math.abs(g.b[from(bon)]), fond = g.t > 0 ? 0 : 7, L = g.moves().filter(m => !interdits.has(g.uci(m)) && g.uci(m).length === 4).map(m => { const p = Math.abs(g.b[from(m)]), c = to(m) & 7; let s = Math.random() * 3; if (p === pb) s += 2.5; if ((p === 2 || p === 3) && from(m) >> 4 === fond) s += 2; if (p === 1 && c > 1 && c < 6) s += 1.6; if (p === 1 && (c === 0 || c === 7)) s -= 1; if (p === 6 && flag(m) !== 2) s -= 6; if (p === 4) s -= 2; if (p === 5) s -= .6; if (flag(m) === 2) s += 1.5; return [s, m]; }).sort((a, b) => b[0] - a[0]);
  const R = []; for (const [, m] of L) { if (R.length === 3) break; if (R.some(r => to(r) === to(m) || from(r) === from(m) && Math.abs(g.b[from(m)]) === 1)) continue; R.push(m); } return R;
}
function jeu(o, retour) {
  const L = film(o), M = L.filter(x => x.moi && leurres(o, x).length === 3); const rates = new Set(); let file = M.map(x => [x, 0]), justes = 0, fait = 0, V = 0;
  const z = tete(o.n, () => ecran(o, retour)); V = EIN.vue; let etat = 0;
  function fin() {
    REPERT.lue(o); // tous les coups ont été vus : l'ouverture est découverte
    const n = M.length, tout = justes === n; z.innerHTML = `<div class="plb plf"><button class="btn" id="plrec">La réciter sur l’échiquier</button><button class="btn alt" id="plre">Rejouer</button><button class="btn alt" id="plim">Revoir les images</button></div>${rates.size ? `<h2 class="t2">À revoir</h2><div class="plg">${[...rates].sort((a, b) => a.i - b.i).map(x => carte(x, 'l', x.i - 1)).join('')}</div>` : '<h2 class="t2">La photo à retenir</h2><div class="plun"><canvas aria-hidden="true"></canvas></div>'}`;
    z.querySelectorAll('.plc').forEach(b => poser(b.querySelector('canvas'), L[+b.dataset.i])); { const c = z.querySelector('.plun canvas'); if (c) poser(c, { g: L[L.length - 1].g, F: [], ori: o.c }); } z.onclick = e => { const b = e.target.closest('.plc'); if (b) { LECON.ecran(o, 'l', 0, L[+b.dataset.i].i); $('#ret').onclick = () => ecran(o, retour); } }; on('plrec', () => EIN.recite(o, 0)); on('plre', () => jeu(o, retour)); on('plim', () => ecran(o, retour));
    prof(tout ? `<b>${n} images sur ${n}, du premier coup !</b> Tu as le film dans la tête. Maintenant, récite-le sur l’échiquier.` : `<b>${justes} image${justes > 1 ? 's' : ''} sur ${n} du premier coup.</b> ${n - justes > 1 ? 'Celles que tu as manquées, tu les as retrouvées' : 'Celle que tu as manquée, tu l’as retrouvée'} ensuite. Revois le film, puis rejoue : ça rentre vite.`, 'joie');
  }
  function suivante() {
    if (!file.length) return fin(); const [x, re] = file.shift(), av = L[x.i - 2]; etat = 0; const C = mele([{ m: x.av.find(x.u), ok: 1 }, ...leurres(o, x).map(m => ({ m }))]).map(c => { const g = new Game(x.av.fen()), F = [[from(c.m), to(c.m), 0]]; const nom = nomCoup(g, c.m); g.make(g.find(x.av.uci(c.m))); return { ...c, g, F, ori: o.c, nom }; });
    z.innerHTML = `<div class="plpt" role="img" aria-label="${fait} sur ${M.length + 0}">${M.map((_, i) => `<i class="${i < fait ? 'on' : ''}"></i>`).join('')}</div><div class="plg quatre">${C.map((c, i) => `<button class="plc" data-i="${i}" aria-label="${c.nom}"><canvas aria-hidden="true"></canvas><b></b></button>`).join('')}</div><button class="btn" id="suiv" hidden>Image suivante</button>`;
    const B = [...z.querySelectorAll('.plc')]; B.forEach((b, i) => poser(b.querySelector('canvas'), C[i])); on('suiv', suivante);
    prof(`${re ? '<b>On la revoit.</b> ' : ''}${av ? `${/roque/i.test(av.nom) ? 'Il vient de faire le' : 'Il vient de jouer'} <b>${av.nom.charAt(0).toLowerCase() + av.nom.slice(1)}</b>. Quelle est ton image d’après ?` : 'La partie commence. Quelle est ta première image ?'}`, 'pense');
    z.onclick = e => {
      const b = e.target.closest('.plc'); if (!b) return; if (etat) return suivante(); etat = 1; const c = C[+b.dataset.i], bon = C.findIndex(y => y.ok); if (!c.ok) { rates.add(x); file.push([x, 1]); } else { if (!re) justes++; fait++; } const pt = z.querySelectorAll('.plpt i'); if (c.ok && pt[fait - 1]) pt[fait - 1].className = 'on';
      B.forEach((y, i) => { const w = C[i]; y.classList.add(i === bon ? 'ok' : y === b ? 'non' : 'pale'); if (i === bon || y === b) { w.F[0][2] = i === bon ? 1 : -1; peindre(y.querySelector('canvas'), w); y.querySelector('b').textContent = w.nom; } });
      prof(`${c.ok ? `<b>${pick(['Oui !', 'C’est celle-là.', 'Bien vu !', 'Exactement.'])}</b> ` : '<b>Pas celle-là.</b> La bonne est en vert. '}<b>${x.nom}.</b> ${teinte((LECON.texte(x.av, x.u, o.c) || { t: x.lg }).t)}`, c.ok ? 'joie' : 'severe'); $('#suiv').hidden = false; $('#suiv').textContent = file.length ? 'Image suivante' : 'Voir le résultat';
    };
  }
  suivante();
}

/* ---------- Tes erreurs en images, à la fin d'une partie : en rouge ton coup, en vert le meilleur ---------- */
const fautes = L => L.length ? `<p class="plex">En rouge, le coup joué. En vert, le meilleur. Touche une image pour comprendre.</p><div class="plg plfa">${L.map(e => `<button class="plc" data-f="${e.n}"><canvas data-fa="${e.n}" aria-hidden="true"></canvas><b><i class="rond k-${e.k}">${EIN.icone(e.k)}</i>${Math.floor(e.n / 2) + 1}${e.n % 2 ? '…' : '.'} ${cap0(mots(' ' + nc(e.s)).trim())}</b><small>Mieux : ${mots(' ' + nc(e.b)).trim()}</small></button>`).join('')}</div>` : '';
function montrerFautes(z, P) { if (z) z.querySelectorAll('canvas[data-fa]').forEach(c => { const n = +c.dataset.fa, e = P.ev[n], g = pos(P, n)[0], a = g.find(P.u[n]), b = g.find(e.bu); poser(c, { g, F: [a && [from(a), to(a), -1], b && [from(b), to(b), 1]].filter(Boolean), ori: P.c }); }); }

/* ---------- La photo de chaque ouverture, dans la liste ---------- */
function photos(z) { z.querySelectorAll('canvas[data-ph]:not([data-ok])').forEach(c => { const o = OUV[+c.dataset.ph], P = lire(o.m); poser(c, { g: pos(P, P.u.length)[0], F: [], ori: o.c }); }); }
const bouton = (o, t, retour) => { const b = document.createElement('button'); b.className = 'btn alt voirs trait'; b.innerHTML = ic('grille') + (t || 'Voir en images'); b.onclick = () => ecran(o, retour); return b; };
return { ecran, jeu, peindre, poser, photos, bouton, film, autres, leurres, fautes, montrerFautes };
})();
