/* Les cases à l'oreille : Einstein dit une case, tu la touches. Quatre paliers : avec les repères, sans les repères, du côté des Noirs, puis deux cases à la suite.
   Les cases qui te font hésiter reviennent plus souvent.
   S.tete : cm (le mode choisi), on (le palier), or ({ palier: [justes, temps moyen] }), ow ({ case: combien elle te résiste }) */
{
const { $, S, save, auj, ic, pick, prof, Board, ecran, on, show, chipsPb, wirePb, later } = EIN, { Game, name, sqOf } = Chess, lire = TETE.coord, N = 10, T = () => S.tete = S.tete || {}, L8 = 'abcdefgh';
const PAL = [['Avec les repères', 'Les lettres et les chiffres sont au bord de l’échiquier.'], ['Sans les repères', 'Rien n’est écrit au bord : tu les connais.'], ['Du côté des Noirs', 'L’échiquier est retourné, comme quand tu joues les Noirs.'], ['Deux cases à la suite', 'Le départ, puis l’arrivée : c’est ainsi qu’on annonce un coup.']];
const palier = () => Math.max(1, Math.min(PAL.length, +T().on || 1)), sec = ms => (Math.round(ms / 100) / 10).toFixed(1).replace('.', ','), surs = n => `${n} sur ${N}`, bas = t => t.charAt(0).toLowerCase() + t.slice(1);
/* deux façons de s'entraîner, au choix */
const onglets = m => `<div class="tabs tabo" role="tablist">${[['o', 'À l’oreille'], ['l', 'À lire']].map(([k, t]) => `<button role="tab" data-cm="${k}" aria-selected="${k === m}">${t}</button>`).join('')}</div>`;
const brancher = () => document.querySelectorAll('[data-cm]').forEach(b => b.onclick = () => { if (b.getAttribute('aria-selected') === 'true') return; T().cm = b.dataset.cm; save(); cases(); });
function cases() { if (window.VOIX && VOIX.possible && T().cm !== 'l') return oreille(); lire(); if (window.VOIX && VOIX.possible) { $('#cib').insertAdjacentHTML('beforebegin', onglets('l')); brancher(); } }

/* la colonne et la rangée s'allument : elles se croisent sur la case */
const croix = c => { const s = sqOf(c), f = s & 7, r = s >> 4, q = []; for (let i = 0; i < 8; i++) { if (i !== r) q.push([i * 16 + f, 0]); if (i !== f) q.push([r * 16 + i, 0]); } return { s: { o: [], f: [], x: [], q: [...q, [s, 1]] } }; }, lampe = L => ({ s: { o: [], f: [], x: [], q: L } });
const SAUTS = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]], LIGNES = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
function arrivee(c, vus) { // une case où une pièce pourrait aller depuis c
  const s = sqOf(c), f = s & 7, r = s >> 4, A = SAUTS.map(([x, y]) => [f + x, r + y]); for (const [x, y] of LIGNES) for (let k = 1; k < 6; k++) A.push([f + x * k, r + y * k]);
  const B = A.filter(([x, y]) => x >= 0 && y >= 0 && x < 8 && y < 8).map(([x, y]) => L8[x] + (y + 1)), D = B.filter(z => !vus.has(z)); return pick(D.length ? D : B);
}

function oreille(tout) { // tout : on enchaîne tout de suite
  const pal = palier(), [P, D] = PAL[pal - 1], O = (T().or || {})[pal], deux = pal === 4;
  const el = ecran('Les cases', '<button class="btn alt" id="arr" hidden>Arrêter</button><button class="btn" id="suiv">Départ</button>', `<button class="ore" id="rep" type="button" hidden aria-label="Répéter la case">${ic('son')}<b id="cib" aria-live="polite"></b></button><div class="orp" id="orp" aria-hidden="true" hidden></div><div id="revo"></div>${onglets('o')}${chipsPb()}<p class="info">Palier ${pal} sur ${PAL.length} : ${bas(P)}.${O ? ` Record : <b>${surs(O[0])}</b>${O[1] ? `, ${sec(O[1])} s par case` : ''}` : ''}</p>`, 1);
  EIN.sub = false; $('#ret').onclick = () => show('cours'); wirePb(); brancher(); const B = new Board(el, { mat: 0, can: () => false, play() {}, ori: pal === 3 ? -1 : 1 }), V = EIN.vue; el.classList.toggle('nolab', pal > 1); B.set(new Game());
  let va = 0, tour = 0, C = [], k = 0, err = 0, t0 = 0, pause = 0, res = [], tps = [], rate = [], vus = new Set();
  prof(`Je dis une case, et tu la touches. Il y en a <b>${deux ? `${N} paires` : N}</b>.<br><b>Palier ${pal} : ${bas(P)}.</b> ${D}`, 'joie'); if (VOIX.eveiller) VOIX.eveiller();
  const bulle = h => { const b = $('.prof .bulle'); if (b) b.innerHTML = `<div>${h}</div>`; }, cib = t => { $('#cib').textContent = t; $('#rep').classList.toggle('su', !!t); }, points = () => { $('#orp').innerHTML = Array.from({ length: N }, (_, i) => `<i class="${i < res.length ? res[i] ? 'ok' : 'non' : i === res.length ? 'ici' : ''}"></i>`).join(''); };
  const tirer = () => { const W = T().ow || {}, R = Object.keys(W).filter(c => W[c] > 0 && !vus.has(c)); let c; if (R.length && Math.random() < .5) c = pick(R); else do c = L8[Math.random() * 8 | 0] + (1 + (Math.random() * 8 | 0)); while (vus.has(c)); vus.add(c); return c; };
  const dire = (avant = '') => { const n = ++tour; t0 = Date.now(); VOIX.annoncer(VOIX.texte(`${avant}${deux ? `${C[0]}, puis ${C[1]}` : C[0]}.`, 1), { fait: () => { if (n === tour && !avant) t0 = Date.now(); } }); }; // le temps compte à partir du moment où tu l'entends
  function suivante() { if (!va || V !== EIN.vue) return; if (res.length >= N) return finir(); const a = tirer(); C = deux ? [a, arrivee(a, vus)] : [a]; k = err = pause = 0; B.marks = {}; B.draw(); cib(''); points(); bulle(deux ? 'Écoute les deux, puis touche-les dans l’ordre.' : 'Écoute, puis touche la case.'); dire(); }
  function depart() {
    if (!VOIX.peut) return VOIX.proposer(); va = 1; res = []; tps = []; rate = []; vus = new Set(); $('#rep').hidden = $('#orp').hidden = false; $('#arr').hidden = false; $('#suiv').textContent = 'Répéter'; $('#revo').innerHTML = ''; $('.tabo').hidden = true; $('#typ').hidden = true; suivante();
  }
  const peser = (c, d) => { const W = T().ow = T().ow || {}, v = Math.max(0, Math.min(4, (+W[c] || 0) + d)); if (v) W[c] = v; else delete W[c]; };
  B.down = e => {
    const s = B.at(e); if (s < 0 || !va || pause) return; const c = name(s), but = C[k];
    if (c === but) {
      if (++k < C.length) { B.marks = lampe([[s, 1]]); cib(c); return B.draw(); }
      const ms = Date.now() - t0, bon = !err; res.push(bon); if (bon) tps.push(ms); else rate.push(...C); for (const x of C) peser(x, bon ? ms > (deux ? 7000 : 5000) ? 1 : -1 : 2); pause = 1; cib(C.join(' ')); points(); B.marks = deux ? { ...lampe([[sqOf(C[0]), 1], [s, 1]]), a: C.join('') } : lampe([[s, 1]]); B.draw(); bulle(`<b>${bon ? pick(['Oui.', 'Exact.', 'Vu.', 'C’est ça.']) : 'Voilà.'}</b> ${deux ? `${C[0]}, puis ${C[1]}` : c}.`); return later(suivante, deux ? 900 : 520);
    }
    err++; k = 0; if (err < 2) { B.marks = lampe([[s, -1]]); cib(''); bulle(`Ça, c’est <b>${c}</b>. Écoute encore.`); dire(`Ça, c’est ${c}. Cherche `); }
    else { B.marks = croix(but); cib(but); bulle(`La colonne <b>${but[0]}</b> et la rangée <b>${but[1]}</b> se croisent en <b>${but}</b>. ${deux ? 'Reprends depuis la première.' : 'Touche-la.'}`); dire('C’est ici : '); }
    B.draw();
  };
  function finir() {
    va = 0; REPETE.consigne(''); const n = res.filter(Boolean).length, moy = tps.length ? tps.reduce((a, b) => a + b, 0) / tps.length : 0, R = T().or = T().or || {}, av = R[pal], mieux = !av || n > av[0] || n === av[0] && moy && moy < av[1], monte = n >= 9 && pal < PAL.length, baisse = n < 4 && pal > 1; if (mieux) R[pal] = [n, Math.round(moy)];
    if (monte) T().on = pal + 1; else if (baisse) T().on = pal - 1; auj().p++; auj().e = (+auj().e || 0) + 1; save(); $('#rep').hidden = $('#arr').hidden = true; $('.tabo').hidden = $('#typ').hidden = false; B.marks = {}; B.draw(); const b = $('#suiv'), Q = [...new Set(rate)].slice(0, 6); b.textContent = monte ? 'Palier suivant' : 'Encore';
    b.onclick = () => oreille(!monte && !baisse); const suite = window.PROGRES && PROGRES.bout('cas'); if (suite) { b.textContent = suite[0]; b.onclick = suite[1]; } if (Q.length) { $('#revo').innerHTML = `<p class="info">À revoir : touche une case, je te la montre.</p><div class="chips">${Q.map(c => `<button data-c="${c}">${c}</button>`).join('')}</div>`; $('#revo').onclick = e => { const x = e.target.closest('[data-c]'); if (!x) return; B.marks = croix(x.dataset.c); B.draw(); VOIX.annoncer(VOIX.texte(x.dataset.c + '.', 1)); }; }
    prof(`<b>${surs(n)} du premier coup${moy ? `, en ${sec(moy)} seconde${moy < 1950 ? '' : 's'}${deux ? '' : ' par case'}` : ''}.</b> ${mieux && av ? 'C’est ton record. ' : ''}${monte ? `Palier suivant : <b>${bas(PAL[pal][0])}</b>.` : n >= 9 ? 'Tu entends l’échiquier. Quand on t’annonce un coup, tu le vois.' : n > 5 ? 'Celles qui t’ont fait hésiter reviendront plus souvent.' : baisse ? 'On reprend le palier d’avant : c’est la répétition qui grave.' : 'C’est normal au début. Pars de la lettre, en bas, puis monte jusqu’au chiffre.'}`, n > 5 ? 'joie' : 'pense');
  }
  on('rep', () => { if (va && !pause) dire(); }); on('arr', () => oreille()); $('#suiv').onclick = () => { if (!va) return depart(); if (!pause) dire(); }; if (tout) later(() => { if (!va) depart(); }, 350);
}
TETE.coord = cases; TETE.oreille = oreille;
/* à faire en échauffement, tant que le dernier palier n'est pas acquis */
TETE.echauffe = () => !!(window.VOIX && VOIX.possible && VOIX.peut) && T().cm !== 'l' && !(((T().or || {})[4] || [0])[0] > 8); TETE.palier = palier;
}
