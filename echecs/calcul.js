/* Voir dans sa tête : suivre des coups sans bouger les pièces, reconnaître les cases, faire voyager le cavalier */
{
const { $, app, pick, S, save, auj, ic, bi, mots, nc, prof, Board, ecran, on, later, show, cap0, BIEN, raisons, listeR, PZ, nivPb, monNiv, chipsPb, wirePb, pb, coupVu, attendre } = EIN, { Game, name, sqOf, from, to } = Chess;
const depart = titre => { EIN.sub = false; $('#ret').onclick = () => show('cours'); wirePb(); };
const rec = k => (S.tete = S.tete || {})[k] || 0, noter = (k, v) => { S.tete = S.tete || {}; if (v > (S.tete[k] || 0)) { S.tete[k] = v; save(); return true; } return false; };

/* ---------- Suis les coups ---------- */
const LT = PZ.filter(z => z.s.length > 2 && z.s.every(u => u.length === 4)), PARL = {}; for (const z of LT) (PARL[Math.min(4, (z.s.length - 1) / 2)] = PARL[Math.min(4, (z.s.length - 1) / 2)] || []).push(z);
let serie = 0;
function tete() {
  const nv = Math.max(1, Math.min(4, Math.floor(rec('niv')) || 1)), cible = monNiv().r - 200 + Math.random() * 200, L = PARL[nv].map(z => [Math.abs(nivPb(z) - cible), z]).sort((a, b) => a[0] - b[0]).slice(0, 20), z = pick(L)[1], N = z.s.length - 1;
  const el = ecran('Suis les coups', `${bi('re', 'redo', 'Effacer ma réponse')}<button class="btn alt" id="mon">Montre-moi</button><button class="btn" id="suiv" hidden>Suivant</button>`, `<div class="pq" id="cps"></div><div class="pq" id="exp"></div>${chipsPb()}<p class="info">Palier ${nv} sur 4 : ${nv} coup${nv > 1 ? 's' : ''} de chaque camp à imaginer. Série : <b>${serie}</b></p>`); depart();
  const g0 = new Game(z.f), camp = g0.t, V = EIN.vue, g = new Game(z.f), li = []; for (const u of z.s.slice(0, N)) { const m = g.find(u); li.push(nc(g.san(m, 1))); g.make(m); }
  let fini = false, a = -1; const B = new Board(el, { ori: camp, can: () => false, play() {}, tap: () => { if (fini) { $('#suiv').click(); return true; } return false; } }); B.set(g0, z.lm ? coupVu(z.lm) : 0);
  $('#cps').innerHTML = `<p>${li.map((x, i) => i % 2 ? `${mots(x)}.` : `<b>${i / 2 + 1}.</b> ${cap0(mots(x))}, puis`).join(' ')}</p>`;
  prof(`Les pièces ne bougeront pas : joue ces coups <b>dans ta tête</b>. Ensuite, trouve le coup suivant des <b>${camp > 0 ? 'Blancs' : 'Noirs'}</b> : touche la case de départ, puis la case d’arrivée.`, 'pense');
  const marque = () => { B.marks.h = a >= 0 ? name(a) : ''; B.draw(); };
  B.down = e => { if (fini) return; const s = B.at(e); if (s < 0) return; if (a < 0 || a === s) { a = a === s ? -1 : s; return marque(); } juger(name(a) + name(s)); };
  async function defile(ok) { fini = true; B.marks = {}; const q = new Game(z.f); B.set(q, 0); for (const u of z.s) { await attendre(750); if (V !== EIN.vue) return; const m = q.find(u); q.make(m); B.set(q, m, 1); } $('#suiv').hidden = false; $('#mon').hidden = $('#re').hidden = true; }
  const fin = ok => { serie = ok ? serie + 1 : 0; const n = Math.max(1, rec('niv')) + (ok ? .34 : -.25); (S.tete = S.tete || {}).niv = Math.max(1, Math.min(4.5, n)); if (ok) noter('serie', serie); auj().p++; save(); const R = raisons(g, z.s[N], [z.s[N]], z.k[0] === 'm' ? 29999 : 200, 1), c = nc(g.san(g.find(z.s[N]), 1)); $('#exp').innerHTML = mots(`<p><b>${cap0(mots(c))}</b>${R.length ? ' : ' + listeR(R) : ''}.</p>`); defile(ok); };
  function juger(u) { const m = g.find(u), h = new Game(g.fen()); let mat = false; if (m) { h.make(h.find(u)); mat = h.over() === 'mat'; } if (u === z.s[N] || mat) { prof(`${pick(BIEN)} Tu as vu ${nv > 1 ? `${N} coups à l’avance` : 'la position avant qu’elle n’existe'}.`, 'joie'); return fin(true); } a = -1; if (!m) { marque(); return prof(`Ce coup est impossible dans la position finale : ${g.b[sqOf(u.slice(0, 2))] * camp > 0 ? 'cette pièce ne peut pas aller là' : 'il n’y a plus de pièce à toi sur cette case'}. Reprends la suite, coup par coup.`, 'severe'); } prof('Ce n’est pas le meilleur. Regarde la suite se dérouler, puis essaie de revoir ces images les yeux fermés.', 'severe'); fin(false); }
  on('re', () => { a = -1; marque(); }); on('mon', () => { prof('Regarde bien les cases qui se vident et celles qui se remplissent.', 'pense'); fin(false); }); $('#suiv').onclick = tete;
}

/* ---------- Les cases ---------- */
function coord() {
  const el = ecran('Les cases', `${bi('f', 'flip', 'Retourner')}<button class="btn" id="suiv">Départ</button>`, `<div class="cibl" id="cib"></div>${chipsPb()}<p class="info">Record : <b>${rec('cases')}</b> cases en 30 secondes</p>`, 1); depart(); el.classList.add('nolab');
  const B = new Board(el, { can: () => false, play() {} }), V = EIN.vue; el.classList.add('nolab'); B.set(new Game()); let n = 0, faux = 0, c = '', t0 = 0, va = false; prof('Trente secondes pour toucher les cases que je te donne. Connaître les cases par cœur, c’est lire les coups sans effort et calculer plus vite.', 'joie');
  const tire = () => { let x; do x = 'abcdefgh'[Math.floor(Math.random() * 8)] + (1 + Math.floor(Math.random() * 8)); while (x === c); c = x; $('#cib').textContent = c; };
  const tic = () => { if (V !== EIN.vue || !va) return; const r = 30 - (Date.now() - t0) / 1000; if (r <= 0) { va = false; const nr = noter('cases', n); auj().p++; save(); $('#cib').textContent = n; $('#suiv').textContent = 'Encore'; $('#suiv').hidden = false; return prof(`<b>${n}</b> case${n > 1 ? 's' : ''}, ${faux} erreur${faux > 1 ? 's' : ''}. ${nr ? 'Nouveau record ! ' : ''}${n > 24 ? 'Tu lis l’échiquier comme un livre.' : n > 14 ? 'Très bien. Essaie maintenant du côté des Noirs.' : 'Astuce : les colonnes a à h vont de gauche à droite pour les Blancs, et la case a1 est foncée.'}`, 'joie'); } $('#suiv').textContent = `${Math.ceil(r)} s`; setTimeout(tic, 200); };
  B.down = e => { if (!va) return; const s = B.at(e); if (s < 0) return; if (name(s) === c) { n++; B.marks = {}; tire(); } else { faux++; B.marks = { h: name(s) }; } B.draw(); };
  on('f', () => { B.ori *= -1; B.draw(); }); $('#suiv').onclick = () => { if (va) return; n = faux = 0; va = true; t0 = Date.now(); B.marks = {}; B.draw(); prof('C’est parti !', 'joie'); tire(); tic(); };
}

/* ---------- Le cavalier voyage ---------- */
const SAUT = [-33, -31, -18, -14, 14, 18, 31, 33];
function cav() {
  const nv = Math.min(4, Math.floor((rec('cav') || 0) / 4)), rnd = () => Math.floor(Math.random() * 8) * 16 + Math.floor(Math.random() * 8); let a, z, P, D;
  const dist = (de, bloc) => { const d = { [de]: 0 }, q = [de]; while (q.length) { const s = q.shift(); for (const k of SAUT) { const t = s + k; if (t & 136 || t in d || bloc.has(t)) continue; d[t] = d[s] + 1; q.push(t); } } return d; };
  for (let i = 0; i < 500; i++) { a = rnd(); z = rnd(); const R = new Set([0, 119]), pions = []; while (pions.length < 1 + nv) { const p = rnd(); if (p >> 4 > 1 && p >> 4 < 7 && p !== a && p !== z && !R.has(p)) { pions.push(p); R.add(p); } } P = new Set(R); for (const p of pions) for (const k of [-15, -17]) if (!(p + k & 136)) P.add(p + k); if (P.has(a) || P.has(z) || a === z) continue; D = dist(a, P); if (D[z] >= 2 + Math.min(2, nv) && D[z] < 8) { P.pions = pions; break; } }
  const g = new Game('7k/8/8/8/8/8/8/K7 w - - 0 1'); for (const p of P.pions || []) g.b[p] = -1; g.b[a] = 2; const N = D[z];
  const el = ecran('Le cavalier voyage', `${bi('re', 'redo', 'Recommencer')}<button class="btn alt" id="suiv">Un autre trajet</button>`, `${chipsPb()}<p class="info" id="cpt"></p><p class="info">Trajets réussis : <b>${rec('cav')}</b></p>`); depart();
  let s = a, n = 0, fini = false; const B = new Board(el, { can: () => false, play() {}, tap: () => { if (fini) { $('#suiv').click(); return true; } return false; } }), aff = (de) => { B.marks = { h: name(z) }; B.set(g, de >= 0 ? de | s << 7 : 0, 1); $('#cpt').innerHTML = `Coups joués : <b>${n}</b> sur ${N}`; }; aff(-1);
  prof(`Amène le cavalier de <b>${name(a)}</b> en <b>${name(z)}</b> en <b>${N}</b> coups. Interdit de passer sur une case attaquée par un pion noir.`, 'pense');
  B.down = e => { if (fini) return; const t = B.at(e); if (t < 0 || t === s) return; if (!SAUT.includes(t - s)) return prof('Le cavalier ne va pas là : deux cases dans un sens, une dans l’autre.', 'severe'); if (P.has(t)) return prof(`${name(t)} est ${(P.pions || []).includes(t) ? 'occupée' : 'attaquée par un pion'}. Trouve un autre chemin.`, 'severe'); const o = s; g.b[t] = 2; g.b[s] = 0; s = t; n++; aff(o);
    if (s === z) { fini = true; if (n <= N) { S.tete = S.tete || {}; S.tete.cav = (S.tete.cav || 0) + 1; auj().p++; save(); prof(`${pick(BIEN)} C’est le plus court chemin.`, 'joie'); } else prof(`Arrivé, mais en ${n} coups au lieu de ${N}. Recommence en regardant d’abord d’où l’on peut sauter vers ${name(z)}.`, 'pense'); $('#suiv').className = 'btn'; } else if (n >= N) prof(`Déjà ${n} coups et tu n’y es pas. Recommence, en partant de l’arrivée : quelles cases touchent ${name(z)} ?`, 'severe'); };
  on('re', () => { g.b[s] = 0; s = a; g.b[a] = 2; n = 0; fini = false; aff(-1); prof(`De ${name(a)} à ${name(z)}, en ${N} coups. Pars de l’arrivée et remonte.`, 'pense'); }); $('#suiv').onclick = cav;
}
window.TETE = { tete, coord, cav };
}
