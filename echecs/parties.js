/* Analyser ses propres parties : lecture d'une partie copiée (PGN, notation anglaise ou française), saisie sur l'échiquier, analyse complète, bilan, archives */
{
const { $, app, esc, S, save, ic, bi, chev, mots, nc, prof, ask, Board, ecran, on, coupsHTML, pos, show, nav, cap0, classe, perte, cote, preci, theorie, partie, AV, PTS, noterFaute, sujet, SUJ, JOUR, dateFr, coach, travailler, reviser, liste, attendre, lexique } = EIN, { Game, START, MATE, to } = Chess;

/* ---------- Lecture d'une partie ---------- */
const FR = { C: 'N', D: 'Q', F: 'B', T: 'R', R: 'K' }, FIG = { '♔': 'K', '♕': 'Q', '♖': 'R', '♗': 'B', '♘': 'N', '♙': '', '♚': 'K', '♛': 'Q', '♜': 'R', '♝': 'B', '♞': 'N', '♟': '' };
function decoupe(t) { // texte → coups et temps restants, sans commentaires ni variantes
  const C = [], T = []; let i = 0, prof2 = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === '{') { const j = t.indexOf('}', i), k = t.slice(i, j < 0 ? t.length : j), m = k.match(/%clk\s+(?:(\d+):)?(\d+):(\d+(?:\.\d+)?)/); if (m && !prof2 && C.length) T[C.length - 1] = (+m[1] || 0) * 3600 + +m[2] * 60 + +m[3]; i = j < 0 ? t.length : j + 1; continue; }
    if (c === ';') { const j = t.indexOf('\n', i); i = j < 0 ? t.length : j; continue; }
    if (c === '(') { prof2++; i++; continue; } if (c === ')') { prof2 = Math.max(0, prof2 - 1); i++; continue; }
    if (/\s/.test(c)) { i++; continue; }
    let j = i; while (j < t.length && !/[\s{}();]/.test(t[j])) j++; let m = t.slice(i, j); i = j; if (prof2) continue;
    m = m.replace(/^\d+\s*(\.+|…)/, '').replace(/^(\.+|…)/, ''); if (!m || /^\$\d+$/.test(m) || /^\d+$/.test(m) || /^(1-0|0-1|1\/2-1\/2|½-½|\*|e\.p\.?|ep)$/.test(m) || /^[!?]+$/.test(m)) continue; C.push(m);
  } return [C, T];
}
function coupDe(g, x, fr) { // un coup écrit → coup légal
  let y = x.replace(/[♔-♟]/g, k => FIG[k]).replace(/[!?+#†‡]+$/g, '').replace(/(e\.?p\.?)$/, '').replace(/^0-0-0|^o-o-o/i, 'O-O-O').replace(/^0-0|^o-o/i, 'O-O').replace(/[×:]/g, 'x');
  if (/^O-O/.test(y)) return g.fromSan(y); if (/^[a-h][1-8][-x]?[a-h][1-8][qrbn]?$/.test(y)) return g.find(y.replace(/[-x]/, ''));
  if (fr) y = y.replace(/^[CDFTR]/, k => FR[k]).replace(/=?\(?([CDFT])\)?$/, (_, k) => '=' + FR[k]); y = y.replace(/^P(?=[a-h])/, '').replace(/([18])=?\(?([QRBN])\)?$/, '$1=$2');
  let m = g.fromSan(y); if (m) return m; const l = y.match(/^([KQRBN]?)([a-h][1-8])[-x]([a-h][1-8])(=[QRBN])?$/); if (l) return g.find(l[2] + l[3] + (l[4] ? l[4][1].toLowerCase() : '')); return m;
}
function lireUne(bloc) {
  const h = {}; const corps = bloc.replace(/^\s*\[(\w+)\s+"((?:[^"\\]|\\.)*)"\]\s*$/gm, (_, k, v) => { h[k] = v.replace(/\\(.)/g, '$1'); return ''; }), [C, T] = decoupe(corps); let best = null;
  const start = h.FEN && /^[\w/]+ [wb] /.test(h.FEN) ? h.FEN : START;
  for (const fr of [false, true]) { const g = new Game(start), u = []; let err = ''; for (const x of C) { let m = 0; try { m = coupDe(g, x, fr); } catch (e) {} if (!m) { err = `${g.full}${g.t > 0 ? '.' : '…'} ${x}`; break; } u.push(g.uci(m)); g.make(m); } if (!best || u.length > best.u.length) best = { u, err, over: g.over() }; if (!err) break; }
  const f = corps.match(/(1-0|0-1|1\/2-1\/2|½-½)\s*$/), res = (h.Result && h.Result !== '*' ? h.Result : f ? f[1] : best.over === 'mat' ? (best.u.length % 2 === (start.includes(' w ') ? 1 : 0) ? '1-0' : '0-1') : '*').replace('½-½', '1/2').replace('1/2-1/2', '1/2');
  return { h, start, u: best.u, err: best.err, n: C.length, tps: T, res };
}
function lirePGN(t) { t = t.replace(/\r/g, '').replace(/[\u200b\ufeff]/g, '').trim(); return t.split(/\n\s*\n(?=\s*\[)/).reduce((a, b) => { if (/^\s*\[Event /.test(b) || !a.length) a.push(b); else a[a.length - 1] += '\n\n' + b; return a; }, []).map(lireUne).filter(x => x.u.length || x.n); }

/* ---------- Archives (à part de la progression, pour rester léger) ---------- */
const CLE = 'echecs-einstein-parties', MAXI = 40; let A = []; try { A = JSON.parse(localStorage.getItem(CLE) || '[]'); } catch (e) {}
const garder = () => { if (window.APPAREILS && APPAREILS.passif) return; try { localStorage.setItem(CLE, JSON.stringify(A)); } catch (e) { if (A.length > 5) { A.length = Math.floor(A.length * .7); garder(); } } };
const mince = ev => { const o = {}; for (const n in ev) { const e = ev[n]; o[n] = { c: e.c, s: e.s, b: e.b, bu: e.bu, bl: (e.bl || []).slice(0, 7), bv: e.bv, rl: (e.rl || []).slice(0, 6), rv: e.rv, k: e.k, d: Math.round((e.d || 0) * 1e4) / 1e4, ...(e.th ? { th: e.th } : {}) }; } return o; };
function ajouter(P, res, src) { const x = { id: Date.now(), j: P.j || JOUR(), src, res, c: P.c, w: P.noms ? P.noms[0] : P.c > 0 ? 'Toi' : `Ordinateur (${P.elo})`, b: P.noms ? P.noms[1] : P.c < 0 ? 'Toi' : `Ordinateur (${P.elo})`, start: P.start, u: P.u.slice(), ev: mince(P.ev), ...(P.pf ? { pf: P.pf } : {}), ...(P.no && Object.keys(P.no).length ? { no: P.no } : {}), ...(P.tps && P.tps.length ? { tps: P.tps } : {}), ...(P.date ? { date: P.date } : {}) }; A.unshift(x); if (A.length > MAXI) A.length = MAXI; garder(); return x; }
function recevoir(x) { // une partie analysée sur un autre appareil
  if (!x || !(x.id > 0) || !Array.isArray(x.u) || typeof x.start !== 'string' || !x.ev || typeof x.ev !== 'object' || A.some(y => y.id === x.id)) return false; pos(x, x.u.length); A.push(x); A.sort((a, b) => b.id - a.id); if (A.length > MAXI) A.length = MAXI; garder(); return A.includes(x);
}

function purger(z) { const n = A.length; if (z > 0) A = A.filter(x => x.id > z); if (A.length === n) return false; garder(); return true; } // parties d'avant une remise à zéro

/* ---------- Analyse coup par coup ---------- */
async function analyser(P, ms, avance) {
  const N = P.u.length, V = EIN.vue; P.ev = {}; let l = null, av = null;
  for (let n = 0; n <= N; n++) {
    const [g] = pos(P, n), o = g.over(); let q; if (o) q = [{ uci: '', v: o === 'mat' ? -MATE : 0, pv: [] }]; else { const r = await ask({ start: P.start, u: P.u.slice(0, n) }, { ms, multi: 3, pv: 1 }); if (V !== EIN.vue) return false; q = r.list; }
    if (n && q[0]) { const u = P.u[n - 1], x = l[0], th = P.start === START ? theorie(P.u.slice(0, n)) : '', [k, d] = classe(av, u, l, q[0].v, g, av.moves().length === 1, th, EIN.chancesAvant(P.ev[n - 2])), m = av.find(u), mat = o === 'mat'; P.ev[n - 1] = { c: av.t, k, d, s: av.san(m, 1), b: mat ? av.san(m, 1) : av.san(av.find(x.uci), 1), bu: mat ? u : x.uci, bl: mat ? [u] : x.pv || [x.uci], bv: x.v, rl: q[0].pv || [], rv: q[0].v, ...(th ? { th } : {}) }; }
    l = q; av = g; avance(n, N, P.ev[n - 1], g);
  } return true;
}

/* ---------- Bilan ---------- */
const matos = g => { let n = 0; for (let s = 0; s < 120; s++) if (!(s & 136)) { const p = Math.abs(g.b[s]); if (p > 1 && p < 6) n += PTS[p]; } return n; };
const moyenne = E => E.length ? E.reduce((t, e) => t + preci(e.d || 0), 0) / E.length : null, un = x => x === null ? '–' : x.toFixed(1).replace('.', ',');
function bilan(P) {
  const C = P.c, E = Object.entries(P.ev).map(([n, e]) => ({ ...e, n: +n })), M = E.filter(e => e.c === C), L = E.filter(e => e.c === -C), F = M.filter(e => 'er ga mi'.includes(e.k)), res = P.res, gagne = res === (C > 0 ? '1-0' : '0-1'), nul = res === '1/2';
  const phase = n => { const g = pos(P, n)[0]; return matos(g) <= 20 ? 2 : g.full <= 10 ? 0 : 1; }, Ph = [[], [], []]; for (const e of M) Ph[phase(e.n)].push(e);
  const pc = v => Math.round(100 * cote(v)), T = F.slice().sort((a, b) => b.d - a.d)[0], ligne = (n, e) => `${Math.floor(e.n / 2) + 1}${e.n % 2 ? '…' : '.'} ${mots(' ' + nc(e.s))}`.replace(/\s+/g, ' ');
  const fam = {}; for (const e of F) { const h = pos(P, e.n)[0], k = sujet(h, e, P.u[e.n]); (fam[k] = fam[k] || []).push(e); } const tri = Object.entries(fam).sort((a, b) => b[1].length - a[1].length);
  const th = P.start === START ? EIN.nomOuv(P.u) : '';
  let h = `<p>${res === '*' ? '' : gagne ? '<b>Victoire.</b> ' : nul ? '<b>Partie nulle.</b> ' : '<b>Défaite.</b> '}${th ? `${/^Ouverture/.test(th) ? '' : 'Ouverture : '}${th}. ` : ''}Précision : <b>${un(moyenne(M))}</b> pour toi, ${un(moyenne(L))} pour l’adversaire.</p>`;
  if (T) h += `<p><b>Le tournant :</b> ${ligne(0, T)}. Tes chances passent de ${pc(T.bv)} % à ${Math.min(pc(T.bv), pc(-T.rv))} %. Il fallait ${mots(' ' + nc(T.b)).trim()}.</p>`; else h += '<p><b>Aucune grosse faute.</b> Une partie très propre : regarde plutôt les imprécisions pour progresser encore.</p>';
  h += `<div class="ph">${['Début', 'Milieu', 'Finale'].map((t, i) => { const v = moyenne(Ph[i]); return v === null ? '' : `<span>${t}</span><div class="jauge"><i class="${v < 70 ? 'bad' : ''}" style="width:${v}%"></i></div><b>${un(v)}</b>`; }).join('')}</div>`;
  if (tri.length) h += `<p><b>Ce qui t’a coûté le plus :</b> ${liste(tri.slice(0, 2).map(([k, l]) => `${SUJ[k].n.toLowerCase()} (${l.length} fois)`))}. ${SUJ[tri[0][0]].c}</p>`;
  if (P.tps && P.tps.length > 6 && F.length) { // temps passé sur les fautes
    const dur = n => { const a = P.tps[n - 2], b = P.tps[n]; return a != null && b != null ? a - b + (P.inc || 0) : null; }, D = F.map(e => dur(e.n)).filter(x => x !== null && x >= 0), vite = D.filter(x => x < 6).length, press = F.filter(e => P.tps[e.n] != null && P.tps[e.n] < 40).length;
    if (vite > D.length / 2) h += `<p><b>Le temps :</b> ${vite} de tes ${D.length} fautes ont été jouées en moins de 6 secondes. Aux moments importants, arrête-toi.</p>`; else if (press > F.length / 2) h += `<p><b>Le temps :</b> ${press} de tes ${F.length} fautes sont venues avec moins de 40 secondes à la pendule. Joue plus vite les coups faciles du début.</p>`; else if (D.length) h += `<p><b>Le temps :</b> tu as pris en moyenne ${Math.round(D.reduce((a, b) => a + b, 0) / D.length)} secondes sur tes fautes. Ce n’est donc pas la vitesse : c’est la méthode de recherche qu’il faut travailler.</p>`;
  }
  const bien = M.filter(e => 'br gr'.includes(e.k)); if (bien.length) h += `<p><b>Tes plus beaux coups :</b> ${liste(bien.slice(0, 3).map(e => ligne(0, e)))}.</p>`;
  return { h, F, tri, ligne };
}
function panneau(P) { // bilan complet, affiché sous la partie
  const { h, F, tri, ligne } = bilan(P), rev = P.obs ? [] : F.map(e => pos(P, e.n)[0].fen().split(' ').slice(0, 2).join(' ')).filter(k => S.rev[k]);
  return { html: `<details open><summary><span><h3>Bilan de la partie</h3><small>${F.length ? `${F.length} moment${F.length > 1 ? 's' : ''} à revoir` : 'Rien de grave'}</small></span>${chev}</summary><div class="bil">${h}</div></details>${F.length ? `<details><summary><span><h3>${P.obs ? 'Les fautes' : 'Tes fautes'}</h3><small>Touche pour comprendre</small></span>${chev}</summary>${PLANCHE.fautes(F)}</details>` : ''}${ROUB.bilan(P)}<div class="duo" style="margin:0 0 10px;max-width:none">${rev.length ? '<button class="btn" id="rjf">Rejouer mes fautes</button>' : ''}${tri.length && !P.obs ? `<button class="btn alt" id="trv">Travailler ce point</button>` : ''}</div>`, F, rev, tri };
}
function ouvrir(x, retour) { // relire une partie archivée ou analysée
  const P = { start: x.start, u: x.u.slice(), c: x.c, elo: 0, ev: x.ev, res: x.res, tps: x.tps, inc: x.inc, obs: x.obs, titre: x.obs ? `${x.w} – ${x.b}` : `Contre ${x.c > 0 ? x.b : x.w}`, retour: retour || (() => archives()) }, B = panneau(P); P.bilan = B.html;
  P.pret = ({ pourquoi, voir }) => { PLANCHE.montrerFautes($('#bilan'), P); ROUB.montrer($('#bilan')); $('#bilan').onclick = e => { const b = e.target.closest('[data-f]'); if (b) pourquoi(+b.dataset.f); }; on('rjf', () => reviser(B.rev, () => ouvrir(x, retour))); on('trv', () => travailler(B.tri[0][0])); voir(P.u.length); prof(B.F.length ? `Voici ta partie, coup par coup. J’ai repéré <b>${B.F.length}</b> moment${B.F.length > 1 ? 's' : ''} important${B.F.length > 1 ? 's' : ''} : le bilan est juste en dessous. Remonte la partie avec les flèches et touche « Pourquoi ? » où tu veux.` : 'Voici ta partie. Aucune grosse faute : je suis presque déçu. Remonte-la avec les flèches et touche « Pourquoi ? » où tu veux.', B.F.length > 3 ? 'pense' : 'joie'); const z = $('.bas'), d = $('#bilan'); if (z && d) z.scrollTop = 0; $('#bilan').parentElement.insertBefore($('#bilan'), $('#exp')); };
  partie(P);
}
function archives(mot) {
  EIN.tab = 'jouer'; show('jouer'); EIN.sub = true; scrollTo(0, 0); let plus = 8; const E = window.ENLIGNE && ENLIGNE.possible ? ENLIGNE : null, nv = E ? E.nouvelles().length : 0, tete = '<div class="prof" style="max-width:560px;margin:4px 0 12px"></div>'; if (E) E.chercher();
  const li = () => { app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Mes parties</h2></div>${tete}${E && !E.relie() ? E.compte() : ''}${E ? E.boite() : ''}${A.length ? `${nv ? '<h3 style="margin:0 0 8px">Déjà analysées</h3>' : ''}<div class="boite">${A.slice(0, plus).map((x, i) => { const g = x.res === (x.c > 0 ? '1-0' : '0-1'), n = x.res === '1/2', m = Object.values(x.ev).filter(e => e.c === x.c), f = m.filter(e => 'er ga mi'.includes(e.k)).length; return `<button class="lp" data-i="${i}"><i class="res ${x.obs ? 'rx' : n ? 'rn' : g ? 'rg' : 'rp'}">${x.obs ? '=' : n ? '½' : g ? '1' : '0'}</i><span>${esc(x.obs ? x.w + ' – ' + x.b : x.c > 0 ? x.b : x.w)}<small>${dateFr(x.j)}, précision ${un(moyenne(m))}, ${f} faute${f > 1 ? 's' : ''}</small></span></button>`; }).join('')}</div>${A.length > plus ? '<p style="margin-top:10px"><button class="btn alt" id="plus" style="width:100%">Voir plus</button></p>' : ''}` : ''}<p style="margin-top:12px"><button class="btn ${E ? 'alt' : ''}" id="imp" style="width:100%;max-width:560px">${E ? 'Coller ou saisir une partie' : 'Analyser une partie'}</button></p>${E && E.relie() ? E.compte() : ''}${A.length ? `<p class="info" style="margin-top:12px">Je garde tes ${MAXI} dernières parties analysées.</p>` : ''}`;
    prof(mot || (nv ? `<b>${nv > 1 ? nv : 'Une'}</b> partie${nv > 1 ? 's t’attendent. Touche-en une' : ' t’attend. Touche-la'} : je l’analyse, puis je te l’explique coup par coup.` : A.length ? 'Touche une partie pour la relire avec moi. On apprend plus d’une défaite comprise que de dix victoires oubliées.' : E ? 'Rien ici pour l’instant. Joue une partie ici, ou donne-moi ton pseudo Lichess ou Chess.com : je m’occupe du reste.' : 'Rien ici pour l’instant. Joue une partie, ou colle une partie jouée ailleurs : je la garde et je te l’explique.'), 'joie'); if (E) E.brancher();
    on('ret', () => show('jouer')); on('plus', () => { plus += 12; li(); }); on('imp', () => importer()); app.querySelectorAll('[data-i]').forEach(b => b.onclick = () => ouvrir(A[+b.dataset.i])); }; li();
}

/* ---------- Écran d'import ---------- */
let brouillon = '', prec = 1;
function importer(mot) {
  EIN.tab = 'jouer'; show('jouer'); EIN.sub = true; scrollTo(0, 0); const E = window.ENLIGNE && ENLIGNE.possible ? ENLIGNE : null;
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Analyser une partie</h2></div><div class="prof" style="max-width:560px;margin:4px 0"></div><div class="etr" style="max-width:560px"><textarea id="pgn" rows="6" aria-label="Coups de la partie" placeholder="Colle ici ta partie. Exemple : 1. e4 e5 2. Cf3 Cc6 3. Fb5 a6"></textarea><div class="duo" style="margin-top:0"><button class="btn" id="ana">Lire la partie</button><button class="btn alt" id="sai">Saisir sur l’échiquier</button></div>
<details style="margin-top:14px"><summary><span><h3>Comment copier ma partie ?</h3><small>Lichess, Chess.com, feuille de club</small></span>${chev}</summary><div style="padding:0 14px 14px">${E ? '<p><b>Le plus simple :</b> dans « Mes parties », donne ton pseudo une fois. Tes parties arrivent seules. Pour une seule partie Lichess, colle son lien ici.</p>' : ''}<p style="margin-top:8px"><b>Lichess :</b> ouvre ta partie, puis l’onglet de partage. Choisis « PGN » et copie le texte.</p><p style="margin-top:8px"><b>Chess.com :</b> ouvre la partie terminée, touche le bouton de partage, puis « PGN » et « Copier ».</p><p style="margin-top:8px"><b>Feuille de club :</b> écris les coups comme sur ta feuille, en français ou en anglais, ou touche « Saisir sur l’échiquier ».</p>${E ? '' : '<p class="info" style="margin-top:8px">Un lien ne suffit pas : il me faut le texte des coups.</p>'}</div></details></div>`;
  const z = $('#pgn'); z.value = brouillon; z.oninput = () => { brouillon = z.value; }; prof(mot || 'Colle une partie que tu as jouée ailleurs. Je juge chaque coup, je t’explique le tournant, et tes fautes rejoignent tes révisions.', mot ? 'severe' : 'joie');
  on('ret', () => show('jouer')); on('sai', saisir); on('ana', () => {
    const t = z.value.trim(); if (!t) return prof('Il n’y a rien dans le cadre. Colle d’abord les coups de ta partie.', 'severe'); if (/^https?:\/\/\S+$/.test(t)) {
      if (!E) return prof('C’est un lien. Ouvre-le, copie le texte des coups (PGN) et colle-le ici.', 'severe'); const V = EIN.vue; $('#ana').disabled = true; prof('Je vais chercher cette partie…', 'pense');
      return void E.parLien(t).then(x => { if (V !== EIN.vue) return; if (x.c) return lancer(E.partieDe(x), () => importer()); qui({ h: { White: x.w, Black: x.b, TimeControl: '0+' + x.inc }, start: x.start, u: x.u, n: x.u.length, res: x.res, tps: x.tps, idl: x.i }); }, e => { if (V !== EIN.vue) return; $('#ana').disabled = false; prof(esc(e.message), 'severe'); });
    }
    const J = lirePGN(t).filter(x => x.u.length); if (!J.length) return prof('Je n’ai reconnu aucun coup. Vérifie que tu as bien copié la liste des coups, par exemple « 1. e4 e5 2. Cf3 Cc6 ».', 'severe'); J.length > 1 ? choisir(J) : qui(J[0]);
  });
}
function choisir(J) { app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Quelle partie ?</h2></div><div class="boite">${J.slice(0, 60).map((x, i) => `<button class="lp" data-i="${i}"><span>${esc((x.h.White || 'Blancs') + ' – ' + (x.h.Black || 'Noirs'))}<small>${esc(x.h.Date || '')} ${x.res}, ${Math.ceil(x.u.length / 2)} coups</small></span></button>`).join('')}</div>`; on('ret', () => importer()); app.querySelectorAll('[data-i]').forEach(b => b.onclick = () => qui(J[+b.dataset.i])); }
function qui(x) { // de quel côté étais-tu ?
  const w = x.h.White || 'Blancs', b = x.h.Black || 'Noirs', nu = n => n.replace(/ \(\d+\)$/, ''), moi = [...(S.noms || []), ...Object.values(S.pseu || {})].filter(Boolean).map(n => n.toLowerCase()), dev = moi.includes(nu(w).toLowerCase()) ? 1 : moi.includes(nu(b).toLowerCase()) ? -1 : 0, [g] = pos({ start: x.start, u: x.u }, x.u.length);
  EIN.sub = true; app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Partie reconnue</h2></div><div class="prof" style="max-width:560px;margin:4px 0"></div><div class="etr" style="max-width:560px">${x.err ? `<p class="info" style="margin:10px 0">Je me suis arrêté à « ${esc(x.err)} » : ce coup est impossible dans cette position. J’analyse les ${Math.ceil(x.u.length / 2)} premiers coups. Tu peux aussi revenir corriger le texte.</p>` : ''}<label id="lq">Tu jouais avec…</label><div class="choix2" role="group" aria-labelledby="lq"><button data-c="1"><b>Les Blancs</b> ${esc(w === 'Blancs' ? '' : ': ' + w)}</button><button data-c="-1"><b>Les Noirs</b> ${esc(b === 'Noirs' ? '' : ': ' + b)}</button><button data-c="0"><b>Aucun des deux</b> : je l’étudie</button></div><label id="lp2">Profondeur de l’analyse</label><div class="chips" style="margin-top:0" role="group" aria-labelledby="lp2">${[[0, 'Rapide'], [1, 'Normale'], [2, 'Poussée']].map(([v, t]) => `<button data-v="${v}" aria-pressed="${v === prec}">${t}</button>`).join('')}</div></div>`;
  prof(`<b>${Math.ceil(x.u.length / 2)}</b> coups lus. ${dev ? `Je te reconnais : tu avais les ${dev > 0 ? 'Blancs' : 'Noirs'}. Touche ta couleur pour lancer.` : 'Dis-moi de quel côté tu étais, et je commence.'}`, 'joie'); on('ret', () => importer());
  app.querySelectorAll('[data-v]').forEach(k => k.onclick = () => { prec = +k.dataset.v; app.querySelectorAll('[data-v]').forEach(y => y.setAttribute('aria-pressed', y === k)); });
  app.querySelectorAll('[data-c]').forEach(k => k.onclick = () => { const c = +k.dataset.c; if (c && x.h.White) { const n = nu(c > 0 ? w : b); S.noms = [n, ...(S.noms || []).filter(y => y !== n)].slice(0, 6); save(); } const inc = (x.h.TimeControl || '').match(/\+(\d+)/); lancer({ start: x.start, u: x.u, c: c || 1, obs: !c, noms: [w, b], res: x.res, tps: x.tps, inc: inc ? +inc[1] : 0, src: 'import', idl: x.idl }); });
}
async function lancer(P, retour, rang) { // analyse avec barre de progression, puis bilan ; rang : [n, total] dans une série
  EIN.tab = 'jouer'; const el = ecran(rang ? `Partie ${rang[0]} sur ${rang[1]}` : 'Analyse en cours', '<button class="btn alt" id="stop">Arrêter</button>', '<div class="avance"><i></i></div><p class="info" id="ou"></p>', 1), B = new Board(el, { ori: P.c, can: () => false, play() {} }), V = EIN.vue, fin = retour || (() => importer()); $('#ret').onclick = fin; on('stop', fin); prof('Je rejoue toute la partie et je juge chaque coup, des deux côtés. Ne quitte pas cet écran.', 'pense');
  const ok = await analyser(P, [180, 400, 900][prec], (n, N, e, g) => { $('.avance i').style.width = 100 * n / Math.max(1, N) + '%'; $('#ou').textContent = `Coup ${Math.ceil(n / 2)} sur ${Math.ceil(N / 2)}`; B.set(g, 0); }); if (!ok || V !== EIN.vue) return;
  if (!P.obs) for (const n in P.ev) { const e = P.ev[n]; if (e.c === P.c && 'er ga mi'.includes(e.k)) noterFaute(pos(P, +n)[0], e, P.u[n]); } if (P.src === 'import') brouillon = ''; if (P.idl && window.ENLIGNE) ENLIGNE.faite(P.idl); save();
  const x = ajouter(P, P.res, P.src); if (P.obs) x.obs = 1; if (P.inc) x.inc = P.inc; garder(); if (rang) return x; ouvrir(x, P.src === 'lichess' || P.src === 'chesscom' ? () => archives() : P.coupe ? retour : undefined);
}
async function serie(L) { // plusieurs parties à la suite, puis ce qui revient le plus souvent
  let eveil = null; try { eveil = await navigator.wakeLock.request('screen'); } catch (e) {} const fin = () => { try { eveil && eveil.release(); } catch (e) {} }, N = {}; let f = 0;
  for (let i = 0; i < L.length; i++) { const x = await lancer(L[i], () => archives(), [i + 1, L.length]); if (!x) return fin(); const b = bilan(x); f += b.F.length; for (const [k, l] of b.tri) N[k] = (N[k] || 0) + l.length; }
  fin(); const t = Object.entries(N).sort((a, b) => b[1] - a[1])[0]; archives(`<b>${L.length}</b> partie${L.length > 1 ? 's analysées' : ' analysée'}, ${f ? `${f} faute${f > 1 ? 's' : ''} à revoir` : 'et aucune grosse faute'}. ${t ? `Ce qui revient le plus : <b>${SUJ[t[0]].n.toLowerCase()}</b>. J’en ai fait des exercices : ils t’attendent dans tes révisions.` : 'Continue comme cela.'}`);
}
/* ---------- Saisie sur l'échiquier ---------- */
function saisir() {
  EIN.tab = 'jouer'; const Q = { start: START, u: [] }, g = new Game(), el = ecran('Saisir une partie', `${bi('un', 'undo', 'Annuler le dernier coup')}${bi('f', 'flip', 'Retourner')}<button class="btn" id="fini">J’ai fini</button>`, '<div class="coups"></div>'), B = new Board(el, { can: () => !g.over(), play(m) { Q.u.push(g.uci(m)); g.make(m); maj(m); } }), maj = m => { B.set(g, m); $('.coups').innerHTML = coupsHTML(Q, Q.u.length); $('.coups').scrollTop = 1e6; $('#un').disabled = !Q.u.length; };
  $('#ret').onclick = () => importer(); on('f', () => { B.ori *= -1; B.draw(); }); on('un', () => { if (Q.u.length) { Q.u.pop(); g.undo(); maj(0); } }); maj(0); prof('Joue les coups des deux camps, dans l’ordre de ta feuille. Touche « J’ai fini » à la fin.', 'joie');
  on('fini', () => { if (Q.u.length < 6) return prof('C’est un peu court. Entre au moins trois coups de chaque côté.', 'severe'); const o = g.over(); if (o) return qui({ h: {}, start: START, u: Q.u, res: o === 'mat' ? (g.t > 0 ? '0-1' : '1-0') : '1/2', tps: [] });
    EIN.sub = true; $('.cote .outils').innerHTML = [['1-0', 'Blancs gagnent'], ['1/2', 'Nulle'], ['0-1', 'Noirs gagnent']].map(([r, t]) => `<button class="btn alt" data-r="${r}" style="padding:4px 8px;font-size:15px">${t}</button>`).join(''); prof('Et comment s’est-elle terminée ?', 'pense'); app.querySelectorAll('[data-r]').forEach(b => b.onclick = () => qui({ h: {}, start: START, u: Q.u, res: b.dataset.r, tps: [] })); });
}
/* ---------- Partie à la pendule, comme en tournoi ---------- */
const mmss = t => { t = Math.max(0, t); const m = Math.floor(t / 60), h = Math.floor(m / 60); return h ? `${h}:${String(m % 60).padStart(2, '0')}:${String(Math.floor(t % 60)).padStart(2, '0')}` : t < 20 ? `${m}:${t.toFixed(1).padStart(4, '0').replace('.', ',')}` : `${m}:${String(Math.floor(t % 60)).padStart(2, '0')}`; };
const tracer = (P, sc) => { const x = A[0]; if (x && x.src === 'tournoi' && P.u.length > 14 && x.u.length === P.u.length) { const M = Object.values(x.ev).filter(e => e.c === P.c); S.hist.push({ d: JOUR(), e: P.elo, s: sc, p: Math.round(moyenne(M) * 10) / 10, n: Math.round(S.nivE) }); if (S.hist.length > 200) S.hist.shift(); save(); } }; // une partie analysée rejoint ma courbe
function tournoi(P, [nomC, base, inc]) {
  EIN.tab = 'jouer'; const K = P.coupe, C = P.c, T = { [C]: P.T0 ? P.T0[0] : base, [-C]: P.T0 ? P.T0[1] : base }, tps = P.tps = []; P.ev = {}; P.inc = inc; let g = new Game(), fini = false, pense = false, der = Date.now(), vu = 0, off = 0, sur = 0;
  for (const u of P.u) g.make(g.find(u)); const el = ecran(K ? K.titre : `${P.elo} Elo, ${nomC}`, `${bi('a', 'prev', 'Voir le coup précédent')}${bi('z', 'next', 'Voir le coup suivant')}<button class="btn alt" id="nul">Proposer nulle</button>`, `<div class="coups"></div><div id="bilan"></div><div class="tirm" hidden>${bi('f', 'flip', 'Retourner')}${bi('ab', 'flag', 'Abandonner')}</div>`), V = EIN.vue;
  const pz = document.createElement('div'); pz.className = 'pend'; pz.innerHTML = `<div class="pe" id="p0"><small>${K ? K.nom : 'Lui'}</small><b></b></div><div class="pe" id="p1"><small>Toi</small><b></b></div>`; if (base) $('.scene').insertBefore(pz, el);
  const direct = () => vu === P.u.length, B = new Board(el, { ori: C, combat: 0, pur: !!K, can: t => direct() && !fini && !pense && t === C, play });
  const affiche = () => { if (!base) return; for (const [k, c] of [['p0', -C], ['p1', C]]) { const d = $('#' + k); if (!d) return; d.querySelector('b').textContent = mmss(T[c]); d.classList.toggle('act', !fini && g.t === c); d.classList.toggle('urg', T[c] < 20); } };
  const maj = (m, an) => { vu = P.u.length; B.set(g, m, an); const c = $('.coups'); c.innerHTML = coupsHTML(P, vu); c.scrollTop = 1e6; $('#a').disabled = !vu; $('#z').disabled = true; affiche(); };
  const voir = n => { vu = Math.max(0, Math.min(P.u.length, n)); const [k, m] = pos(P, vu); B.set(direct() ? g : k, m); $('.coups').innerHTML = coupsHTML(P, vu); $('#a').disabled = !vu; $('#z').disabled = direct(); };
  const tic = () => { if (V !== EIN.vue || fini || !base) return; const t = Date.now(), d = (t - der) / 1000; der = t; if (P.u.length > 1 && !document.hidden && d < 3) { T[g.t] -= d; if (T[g.t] <= 0) { T[g.t] = 0; affiche(); return finir(g.t === C ? 'temps' : 'temps2'); } } affiche(); setTimeout(tic, 100); };
  const poser = u => { const m = g.find(u), c = g.t; g.make(m); P.u.push(u); if (base) { if (P.u.length > 2) T[c] += inc; tps[P.u.length - 1] = Math.round(T[c] * 10) / 10; } if (K) K.garder(P.u, base ? [Math.round(T[C]), Math.round(T[-C])] : null); return m; };
  function finir(o) {
    if (fini) return; fini = true; const seul = c => { let n = 0, x = 0; for (let s = 0; s < 120; s++) if (!(s & 136) && g.b[s] * c > 0) { const p = Math.abs(g.b[s]); if (p < 6) { n++; if (p === 2 || p === 3) x++; } } return n === 0 || (n === 1 && x === 1); };
    let sc; if (o === 'mat') sc = g.t === C ? 0 : 1; else if (o === 'ab') sc = 0; else if (o === 'temps') sc = seul(-C) ? .5 : 0; else if (o === 'temps2') sc = seul(C) ? .5 : 1; else sc = .5; P.res = sc === .5 ? '1/2' : (sc === 1) === (C > 0) ? '1-0' : '0-1';
    if (P.u.length > 5) { if (sc === 1) S.w++; else if (sc) S.n++; else S.p++; const R0 = S.nivE || P.elo; S.nivE = Math.max(100, R0 + (S.hist.length < 10 ? 60 : 30) * (sc - 1 / (1 + 10 ** ((P.elo - R0) / 400)))); EIN.auj().g = 1; save(); } if (K) K.fini(sc);
    prof(`<b>${{ mat: 'Échec et mat', ab: 'Tu abandonnes', temps: 'Ton drapeau est tombé', temps2: 'Son drapeau est tombé', accord: 'Nulle par accord' }[o] || EIN.FINI[o]}.</b> ${sc === 1 ? 'Victoire dans les règles de l’art ! Voyons si elle était propre.' : sc ? 'Un demi-point, cela se respecte.' : 'Perdre fait partie de la formation. Le plus utile commence maintenant.'}`, sc === 1 ? 'joie' : 'pense');
    P.titreA = 1; $('#nul').hidden = $('#ab').hidden = true; const z = $('.cote .outils'), b = document.createElement('button'); b.className = 'btn'; b.textContent = 'Analyser la partie'; b.id = 'ana'; z.append(b); b.disabled = P.u.length < 2; b.onclick = () => { P.noms = null;  P.src = 'tournoi'; P.obs = 0; lancer(P, () => show('jouer')).then(() => tracer(P, sc)); };
    $('#ret').onclick = () => K ? K.page(sc) : show('jouer'); if (K) { b.textContent = 'Analyser'; b.className = 'btn alt'; b.disabled = P.u.length < 6; b.onclick = () => K.revoir(); const e = document.createElement('button'); e.className = 'btn'; e.id = 'enc'; e.textContent = 'Classement'; z.append(e); z.classList.add('fint'); } else $('#bilan').innerHTML = '<p style="margin-top:4px"><button class="btn alt" id="enc" style="width:100%">Nouvelle partie</button></p>'; if (!K) QUOTI.apres($('#bilan')); on('enc', () => K ? K.page(sc) : show('jouer')); affiche();
  }
  function play(m) { const u = g.uci(m); poser(u); maj(m); const o = g.over(); if (o) return finir(o); lui(); }
  async function lui() {
    pense = true; const F0 = EIN.force(P.elo), RV = F0[0].maison && P.elo <= 2200 ? RIVAL.reglage(P.elo) : null, [opt, bruit, hasard] = RV ? [{ ms: RV.prof > 9 ? 2500 : 1500, depth: RV.prof, multi: RV.multi, maison: 1 }, 0, 0] : F0, t0 = Date.now(), n = P.u.length, r = base ? T[-C] : 240, lv = (x => x === '-' ? '' : x)(TECHN.livre(P)), dc = n ? (() => { const h = pos(P, n - 1)[0], m = h.find(P.u[n - 1]); return h.b[to(m)] ? to(m) : -1; })() : -1; /* il se trompe comme un joueur de son niveau, avec son caractère */ if (opt.haut && n < 12) opt.multi = 4;
    const repr = n > 1 && P.u[n - 1].slice(2, 4) === P.u[n - 2].slice(2, 4), vise = Math.min(9, r / 55 + inc * .5) * (n < 14 || repr ? .35 : .5 + Math.random()) * 1000; opt.ms = Math.min(opt.ms, Math.max(150, r * 40));
    const q = await ask({ start: P.start, u: P.u.slice() }, opt); if (V !== EIN.vue || fini) return; const l = q.list; let x = l[0];
    if (lv && g.find(lv)) x = { uci: lv }; else if (RV) { const u = RIVAL.choisir(g, l, RV, P.style || {}, dc); x = l.find(y => y.uci === u) || l[0]; } else if (opt.haut && opt.multi > 1) x = EIN.pick(l.filter(y => y.v > l[0].v - 18)); else if (Math.random() < hasard) x = EIN.pick(l); else if (bruit) { let b = -1e9; for (const y of l) { const s = y.v + Math.random() * bruit; if (s > b) { b = s; x = y; } } }
    off = l[0].v; await attendre(Math.max(250, Math.min(vise, r * 300) - (Date.now() - t0))); if (V !== EIN.vue || fini) return; const m = poser(x.uci); pense = false; maj(m, 1); const o = g.over(); if (o) finir(o);
  }
  on('a', () => voir(vu - 1)); on('z', () => voir(vu + 1)); $('.coups').onclick = e => { const b = e.target.closest('button'); if (b) voir(+b.dataset.i); }; on('f', () => { B.ori *= -1; B.draw(); });
  on('nul', () => { if (pense || fini) return prof('Attends ton tour pour proposer nulle : c’est la règle.', 'pense'); if (P.u.length > 40 && Math.abs(off) < 45) finir('accord'); else prof('Je refuse. Il y a encore du jeu dans cette position !', 'severe'); });
  const quitter = () => { if (fini) return K ? K.page() : show('jouer'); if (!sur++) { setTimeout(() => { sur = 0; }, 4000); return prof('Abandonner la partie ? Touche encore pour confirmer.', 'severe'); } finir('ab'); }; on('ab', quitter); $('#ret').onclick = K ? K.sortir : quitter; // au tournoi, on sort sans abandonner : la partie attend
  maj(P.u.length ? pos(P, P.u.length)[1] : 0); if (K) prof(K.mot, 'joie'); else prof(`Tu as les <b>${C > 0 ? 'Blancs' : 'Noirs'}</b>. ${nomC} : ${Math.round(base / 60)} minutes${inc ? `, plus ${inc} secondes par coup` : ''}. Les pendules démarrent après le premier coup de chacun. Bonne chance.`, 'joie'); tic(); if (g.t !== C) lui();
}
window.TOURNOI = tournoi; window.ANALYSE = { tracer, ecran: importer, lirePGN, analyser, lancer, serie, bilan, panneau, ouvrir }; window.ARCHIVES = { ecran: archives, ajouter, recevoir, purger, garder, get liste() { return A; } };
}
