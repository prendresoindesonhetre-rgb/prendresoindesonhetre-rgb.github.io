/* Ta couronne : tes plus beaux coups, gardés pour toujours. Chaque « ! » joué dans une partie y pose une pierre bleue, chaque « !! » un rubis.
   S.joy : { clé de la position et du coup : 'k|fen|coup|jour|adversaire' } */
window.COURONNE = (() => {
const { $, app, S, save, ic, bi, prof, pick, Board, ecran, on, pos, nc, mots, ask, classe, chancesAvant, cote, show, icone, JOUR, dateFr, esc, later } = EIN, { Game, from, to, flag, name, sqOf } = Chess, { fuites } = EIN.outils;
const CAL = matchMedia('(prefers-reduced-motion: reduce)').matches, REGLE = 3; // REGLE : version des règles des signes, pour savoir quelles parties relire
const cle = (f, u) => { const t = f.split(' ').slice(0, 2).join(' ') + u; let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); return (h >>> 0).toString(36); };
const lire = () => Object.entries(S.joy || {}).map(([id, t]) => { const [k, f, u, j, a] = String(t).split('|'); return { id, k, f, u, j: +j || 0, a: a || '' }; }).filter(x => x.f && x.u).sort((a, b) => b.j - a.j || (a.k === b.k ? 0 : a.k === 'br' ? -1 : 1));
const compte = () => { let r = 0, s = 0; for (const t of Object.values(S.joy || {})) String(t).startsWith('br') ? r++ : s++; return [r, s]; };
const pl = (n, m) => `${n} ${m}${n > 1 ? 's' : ''}`, chez = n => String(n || '').replace(/^Ordinateur \((\d+)\)$/, 'l’ordinateur ($1)');
function ajouter(f, u, k, j, a) { const c = cle(f, u); S.joy = S.joy || {}; if (S.joy[c] && !(k === 'br' && S.joy[c].startsWith('gr'))) return 0; S.joy[c] = [k, f, u, j, String(a || '').replace(/\|/g, ' ').slice(0, 40)].join('|'); save(); return 1; }
/* Un coup vient d'être joué dans une partie : s'il brille, il entre dans la couronne */
function note(P, n, g0, u, k) {
  if (k !== 'br' && k !== 'gr' || P.vuM === n) return ''; if (!ajouter(g0.fen(), u, k, P.j || JOUR(), P.noms ? P.noms[P.c > 0 ? 1 : 0] : `Ordinateur (${P.elo})`)) return ''; const [r, s] = compte();
  return `<small class="ns joy"><i class="pr ${k === 'br' ? 'ru' : 'sa'}"></i>${k === 'br' ? `Un rubis entre dans ta couronne. Tu en as ${r}.` : `Une pierre de plus dans ta couronne : ${s}.`}</small>`;
}
/* ---------- Le dessin ---------- */
const TIPS = [[30, 80], [109, 48], [180, 20], [251, 48], [330, 80]], CORPS = [[180, 96], [122, 118], [238, 118], [74, 140], [286, 140]], BANDE = [[180, 201], [138, 199], [222, 199], [97, 194], [263, 194], [60, 185], [300, 185]], PLACES = [...BANDE, ...CORPS];
const COUL = { sa: ['#8fd0ff', '#2f7fe0', '#123f94'], em: ['#a4f5c0', '#1fb06a', '#0b5c37'], di: ['#ffffff', '#cfe6ff', '#7fa6d8'], ru: ['#ff9fb0', '#e0234e', '#7d0b27'] };
function pierre(x, y, r, c, neuf) { // une pierre taillée : huit côtés, une table, des reflets
  const [a, b, d] = COUL[c], P = (q, k = 0) => Array.from({ length: 8 }, (_, i) => { const t = (i + .5) * Math.PI / 4 + k; return [x + q * Math.cos(t), y + q * Math.sin(t)]; }), s = L => L.map(p => p.map(v => v.toFixed(1)).join()).join(' '), E = P(r), T = P(r * .52); let h = '';
  E.forEach((p, i) => { const q = E[(i + 1) % 8], t = T[i], u = T[(i + 1) % 8], cl = [d, d, b, b, a, a, b, d][i]; h += `<polygon points="${s([p, q, u, t])}" fill="${cl}" opacity="${i === 4 ? 1 : .92}"/>`; });
  return `<g class="pi${neuf ? ' neuf' : ''}" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${r + 2.6}" fill="#6b4708"/><circle cx="${x}" cy="${y}" r="${r + 2}" fill="none" stroke="#ffe9a8" stroke-width="1.6"/><polygon points="${s(E)}" fill="${b}"/>${h}<polygon points="${s(T)}" fill="${b}"/><path d="M${x - r * .34} ${y - r * .1}L${x - r * .05} ${y - r * .4}L${x + r * .16} ${y - r * .34}L${x - r * .22} ${y + r * .1}Z" fill="#fff" opacity=".75"/></g>`;
}
const vide = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r + 1.2}" fill="#7a5410"/><circle cx="${x}" cy="${y}" r="${r - .4}" fill="url(#cr)"/><path d="M${x - r * .86} ${y + r * .5}A${r} ${r} 0 0 0 ${x + r * .86} ${y + r * .5}" fill="none" stroke="#fff3c4" stroke-opacity=".8" stroke-width="1.3" stroke-linecap="round"/>`;
let nd = 0;
function dessin(neufs = 0, petit) { // neufs : combien de pierres viennent d'arriver
  const [r, s] = compte(), i = ++nd, tour = Math.floor(Math.max(0, s - 1) / 12), T = ['sa', 'em', 'di']; let h = '';
  PLACES.forEach(([x, y], k) => { const n = s > k ? Math.min(2, Math.floor((s - 1 - k) / 12)) : -1; h += n < 0 ? vide(x, y, k < 7 ? 10 : 8.5) : pierre(x, y, k < 7 ? 11 : 9.5, T[n], neufs && k >= (s - neufs) % 12 && s - neufs <= k + 12 * n); });
  TIPS.map((p, k) => [p, k]).sort((a, b) => Math.abs(a[1] - 2) - Math.abs(b[1] - 2)).forEach(([[x, y], k], o) => { h += r > o ? pierre(x, y, k === 2 ? 16 : 13, 'ru') : `<circle cx="${x}" cy="${y}" r="${k === 2 ? 13 : 10.5}" fill="url(#or${i})" stroke="#7a5410" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="${k === 2 ? 7.5 : 6}" fill="url(#cr)"/>`; });
  return `<svg class="cour" viewBox="0 0 360 240" role="img" aria-label="Ta couronne : ${pl(r, 'rubis').replace('rubiss', 'rubis')}, ${pl(s, 'pierre')}"><defs><radialGradient id="cr" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#1d1203"/><stop offset="1" stop-color="#6b480c"/></radialGradient><linearGradient id="or${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".3" stop-color="#f2c14b"/><stop offset=".62" stop-color="#c98a1b"/><stop offset="1" stop-color="#8a5a0c"/></linearGradient><linearGradient id="ob${i}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5a0c"/><stop offset=".22" stop-color="#f7d36b"/><stop offset=".5" stop-color="#fff3c4"/><stop offset=".78" stop-color="#f2c14b"/><stop offset="1" stop-color="#8a5a0c"/></linearGradient><radialGradient id="ve${i}" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#8c1531"/><stop offset="1" stop-color="#34060f"/></radialGradient><radialGradient id="om${i}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><radialGradient id="ha${i}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd76a" stop-opacity=".38"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient></defs>${petit ? '' : `<ellipse cx="180" cy="130" rx="180" ry="112" fill="url(#ha${i})"/><ellipse cx="180" cy="223" rx="158" ry="16" fill="url(#om${i})"/>`}
<path d="M58 150Q180 96 302 150L306 178Q180 214 54 178Z" fill="url(#ve${i})"/>
<path d="M50 178L32 90C58 122 82 134 101 134L110 60C128 104 146 118 160 118L180 36L200 118C214 118 232 104 250 60L259 134C278 134 302 122 328 90L310 178Q180 212 50 178Z" fill="url(#or${i})" stroke="#7a5410" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M56 168L43 112C66 134 88 143 109 142L116 88C132 116 150 128 167 126L180 66L193 126C210 128 228 116 244 88L251 142C272 143 294 134 317 112L304 168" fill="none" stroke="#fff3c4" stroke-opacity=".55" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M46 172Q180 208 314 172L310 200Q180 236 50 200Z" fill="url(#ob${i})" stroke="#7a5410" stroke-width="1.6"/><path d="M48 177Q180 212 312 177M51 195Q180 230 309 195" fill="none" stroke="#7a5410" stroke-opacity=".6" stroke-width="1.4"/>${h}</svg>`;
}
/* La grande couronne : le dessin ne bouge pas, les reflets passent par-dessus (léger, même sur un vieil appareil) */
const grande = () => `<div class="cw">${dessin()}${CAL ? '' : [[25.5, 32, 0], [59.5, 26, 1.3], [83, 53, 2.2], [41.5, 66, 3]].map(([x, y, t]) => `<i class="ec" style="left:${x}%;top:${y}%;animation-delay:${t}s"></i>`).join('')}</div>`;
/* Un petit échiquier arrêté juste avant le coup, avec sa flèche */
function vignette(x, nu) { // nu : sans la flèche, pour ne pas donner la solution
  const g = new Game(x.f), c = g.t, a = sqOf(x.u.slice(0, 2)), z = sqOf(x.u.slice(2, 4)), xy = s => { const f = s & 7, r = s >> 4; return c > 0 ? [f, 7 - r] : [7 - f, r]; }; let h = '';
  for (let r = 7; r >= 0; r--) for (let f = 0; f < 8; f++) { const s = r * 16 + f, [X, Y] = xy(s), p = g.b[s]; h += `<i class="${(r + f) % 2 ? 'cl' : 'fo'}${s === a || s === z ? ' ici' : ''}" style="grid-area:${Y + 1}/${X + 1}">${p ? window.dessinPiece((p > 0 ? 'w' : 'b') + ' PNBRQK'[Math.abs(p)]) : ''}</i>`; }
  const [X0, Y0] = xy(a), [X1, Y1] = xy(z), d = Math.hypot(X1 - X0, Y1 - Y0), k = (d - .42) / d, id = 'fv' + (++nd); if (nu) return `<span class="cvg">${h.replace(/ ici"/g, '"')}</span>`; return `<span class="cvg">${h}<svg viewBox="0 0 8 8" aria-hidden="true"><defs><marker id="${id}" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0L6 3L0 6z" fill="#0f9d63"/></marker></defs><path d="M${X0 + .5} ${Y0 + .5}L${X0 + .5 + (X1 - X0) * k} ${Y0 + .5 + (Y1 - Y0) * k}" stroke="#0f9d63" stroke-width=".22" stroke-linecap="round" marker-end="url(#${id})"/></svg><b class="rond k-${x.k}" style="left:${(X1 + 1) * 12.5}%;top:${Y1 * 12.5}%">${icone(x.k)}</b></span>`;
}
const titre = x => { const g = new Game(x.f), m = g.find(x.u); return m ? EIN.cap0(mots(' ' + nc(g.san(m, 1))).trim()) : ''; };
/* ---------- L'écran ---------- */
let relit = 0;
function ecranC(auto) {
  show('cours'); EIN.sub = true; scrollTo(0, 0); const V = EIN.vue, L = lire(), [r, s] = compte(), A = aRelire();
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Ta couronne</h2></div><div class="trone">${grande()}<div class="cpt"><span><b class="ru" id="nru">${r}</b>« !! »</span><span><b class="sa" id="nsa">${s}</b>« ! »</span></div></div><div class="prof" style="max-width:620px;margin:6px auto 12px"></div><div id="rel" class="rel" hidden><span class="crb"><i style="width:2%"></i></span><small></small></div><div class="cduo"><button class="btn" id="cbr">Apprendre les « !! »</button><button class="btn alt" id="cjo">Jouer une partie</button></div><h3 class="tj" ${L.length ? '' : 'hidden'}>Tes coups d’éclat</h3><div class="cvgs"></div>${L.length ? '<button class="lien rzl" id="crz">Réinitialiser ma couronne</button>' : ''}`;
  $('#ret').onclick = () => show('cours'); on('cbr', () => ecole()); on('cjo', () => show('jouer')); on('crz', () => RAZ.demander(['cou'], () => ecranC())); liste(L);
  prof(!L.length ? A.length ? 'Laisse-moi relire tes parties. Je cherche les coups qui méritent un point d’exclamation.' : 'Ta couronne est prête, il ne manque que les pierres. Trouve le seul bon coup d’une position, ou punis une erreur : « ! ». Sacrifie une pièce pour gagner : « !! ».' : r > 4 && s > 11 ? 'Une couronne complète. Je m’incline devant le roi.' : 'Touche un de tes coups pour le rejouer. Les idées que tu as déjà trouvées, tu les retrouveras.', 'joie');
  if (A.length && (auto || !relit)) relire(A, V);
}
function liste(L, tout) {
  const Z = $('.cvgs'); if (!Z) return; const N = innerWidth > 700 ? 12 : 6; Z.innerHTML = L.slice(0, tout ? 999 : N).map((x, i) => `<button data-v="${i}">${vignette(x)}<b>${titre(x)}</b><small>${x.a ? 'contre ' + esc(chez(x.a)) : ''}${x.j ? `<br>${dateFr(x.j)}` : ''}</small></button>`).join('') + (L.length > N && !tout ? `<button class="ctout" data-tout>Voir les ${L.length}</button>` : ''); const h = $('.tj'); if (h) h.hidden = !L.length;
  Z.onclick = e => { if (e.target.closest('[data-tout]')) return liste(L, 1); const b = e.target.closest('[data-v]'); if (b) revoir(L, +b.dataset.v); };
}
/* ---------- Einstein relit les anciennes parties avec les règles des signes ---------- */
/* Le signe d'un coup déjà analysé, avec les seuils d'aujourd'hui, sans « ! » ni « !! » : ceux-là se gagnent à la relecture */
const signe = (e, u) => { if (e.k === 'fo' || e.k === 'th') return e.k; const best = e.bu === u || e.s && /#/.test(e.s), d = best ? 0 : +e.d || 0; if (best) return 'me'; if (d >= .1 && cote(e.bv) >= .68 && cote(-e.rv) >= .4) return 'mi'; return d < .02 ? 'ex' : d < .05 ? 'bo' : d < .1 ? 'im' : d < .2 ? 'er' : 'ga'; };
const aRelire = () => (window.ARCHIVES ? ARCHIVES.liste : []).filter(x => x.sg !== REGLE && x.id > (+S.joyz || 0) && x.ev && Object.keys(x.ev).length && !x.obs);
async function relire(A, V) {
  if (relit === 1) return; relit = 1; const Z = $('#rel'), vif = () => EIN.vue === V && $('#rel') === Z; Z.hidden = false; const dit = (i, n) => { if (!vif()) return; Z.querySelector('i').style.width = Math.max(2, Math.round(100 * i / A.length)) + '%'; Z.querySelector('small').textContent = `Je relis tes parties : ${Math.min(i + 1, A.length)} sur ${A.length}`; }; let N = [0, 0], fait = 0;
  for (let i = 0; i < A.length; i++) {
    if (!vif()) break; dit(i); const x = A[i], U = x.u, vieux = {}; let ok = true; for (const n in x.ev) { const e = x.ev[n]; if (!e || !U[n] || e.bv === undefined || e.rv === undefined) continue; vieux[n] = e.k; e.k = signe(e, U[n]); } // les anciens « ! » sont remis en jeu
    for (let n = 0; n < U.length; n++) {
      const e = x.ev[n]; if (!e || e.c !== x.c && !/^[bg]r$/.test(vieux[n]) || e.k === 'fo' || e.k === 'th' || (e.d || 0) >= .02 || e.s && /#/.test(e.s)) continue; const [g0] = pos(x, n), m = g0.find(U[n]); if (!m) break; const best = U[n] === e.bu, g = new Game(g0.fen()); g.make(g.find(U[n])); const seul = g0.moves().length === 1; if (seul) continue;
      if (!best && !EIN.eclat(g0, U[n])) continue; // pas le meilleur coup, et pas un sacrifice : rien à y gagner
      const q = async ms => (await ask({ start: x.start, u: U.slice(0, n) }, { ms, multi: 3, pv: 1 })).list, juge = l => l.length ? classe(g0, U[n], l, e.rv, g, false, '', chancesAvant(x.ev[n - 1]))[0] : ''; let l = await q(110); if (!vif()) { ok = false; break; } let k = juge(l); if (k !== 'gr' && k !== 'br') continue; l = await q(420); if (!vif()) { ok = false; break; } k = juge(l); if (k !== 'gr' && k !== 'br') continue;
      e.k = k; if (e.c !== x.c) continue; if (ajouter(g0.fen(), U[n], k, x.j || 0, x.c > 0 ? x.b : x.w)) { N[k === 'br' ? 0 : 1]++; const t = $('.trone .cour'); if (t) t.outerHTML = dessin(1); const [r, s] = compte(); $('#nru').textContent = r; $('#nsa').textContent = s; liste(lire()); prof(`<b>${k === 'br' ? 'Un « !! » !' : 'En voilà un !'}</b> Contre ${esc(chez(x.c > 0 ? x.b : x.w))}, tu avais joué ${nc(g0.san(m, 1))}.`, 'joie'); }
    }
    if (!ok) break; x.sg = REGLE; fait++; if (window.ARCHIVES && ARCHIVES.garder) ARCHIVES.garder();
  }
  relit = aRelire().length ? 0 : 2; if (!vif()) return; Z.hidden = true; const [a, b] = N, t = [b ? `${b} « ! »` : '', a ? `${a} « !! »` : ''].filter(Boolean).join(' et ');
  prof(t ? `<b>J’ai relu ${pl(fait, 'partie')}.</b> J’y ai trouvé ${t}. Tu les avais joués, et personne ne te l’avait dit. Touche un coup pour le revoir.` : lire().length ? 'J’ai tout relu, ta couronne est à jour.' : `<b>J’ai relu ${pl(fait, 'partie')}.</b> Pas encore de point d’exclamation, et c’est normal : ils sont rares. Commence par t’entraîner à les trouver, je te montre comment.`, 'joie');
}
/* ---------- Rejouer un de ses coups ---------- */
function revoir(L, i) {
  const x = L[i], g0 = new Game(x.f), c = g0.t, sol = x.u, el = ecran('Ton coup d’éclat', `<button class="btn alt" id="mon">Montre-moi</button><button class="btn" id="sui" ${L.length < 2 ? 'hidden' : ''}>Suivant</button>`, '<div class="pq" id="exp"></div>'); EIN.sub = false; $('#ret').onclick = () => ecranC(); let fini = false, g = new Game(x.f);
  const B = new Board(el, { ori: c, can: t => !fini && t === c, play: m => { if (g.uci(m) === sol) return bien(m); B.marks = {}; B.draw(); prof('Bonne idée, mais ce jour-là tu avais trouvé encore mieux. Cherche.', 'pense'); }, tap: () => false }); B.set(g, 0);
  prof(`${x.a ? `Contre ${esc(chez(x.a))}, t` : 'T'}u avais les ${c > 0 ? 'Blancs' : 'Noirs'}. <b>Retrouve ton « ${x.k === 'br' ? '!!' : '!'} ».</b>`, 'pense');
  function bien(m) { fini = true; REPETE.consigne(''); const h = new Game(x.f); h.make(h.find(sol)); B.marks = { k: [[to(m), x.k, icone(x.k)]] }; B.set(h, m, 1); $('#mon').textContent = 'Pourquoi ?'; $('#mon').onclick = () => { $('#mon').hidden = true; EIN.pourquoiCoup(B, new Game(x.f), sol, c, null); }; prof(`<b>${titre(x)}${x.k === 'br' ? ' !!' : ' !'}</b> ${x.k === 'br' ? pick(['Une pièce offerte, une partie gagnée. Magnifique.', 'Voilà un coup de roi.']) : pick(['Le bon coup, au bon moment.', 'C’était celui-là, et pas un autre.'])}`, 'joie'); }
  on('mon', () => bien(g.find(sol))); on('sui', () => revoir(L, (i + 1) % L.length));
}
/* ---------- L'école du sacrifice : huit idées, un exemple expliqué carte par carte, puis des problèmes ---------- */
function ecole() {
  show('cours'); EIN.sub = true; scrollTo(0, 0); const I = SACR.IDEES;
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>L’école du sacrifice</h2></div><div class="prof" style="max-width:620px;margin:4px auto 14px"></div><div class="ecs">${Object.keys(I).map((k, i) => { const z = EIN.PZI.get(BRILX[k]), n = [...BRILG[k]].filter(x => S.pz[x]).length; return `<button data-id="${k}">${vignette({ f: z.f, u: z.s[0], k: 'br' }, 1)}<span><b>${i + 1}. ${I[k].t}</b><small>${I[k].x}</small><em>${n} sur ${BRILG[k].size} trouvés</em></span></button>`; }).join('')}</div><p style="max-width:900px;margin:14px auto 0"><button class="btn alt" id="toi" style="width:100%">Toutes les idées mélangées</button></p>`;
  $('#ret').onclick = () => ecranC(); on('toi', () => EIN.probleme('bri')); app.querySelectorAll('[data-id]').forEach(b => b.onclick = () => idee(b.dataset.id));
  prof('Un «\u00a0!!\u00a0» n’est jamais un coup de chance. C’est presque toujours une de ces huit idées. Apprends-les une par une : un exemple expliqué, puis à toi de trouver.', 'joie');
}
async function idee(k) {
  const I = SACR.IDEES[k], z = EIN.PZI.get(BRILX[k]), g0 = new Game(z.f), c = g0.t, el = ecran(I.t, '<button class="btn alt" id="aex">Revoir l’exemple</button><button class="btn" id="apb">À moi de trouver</button>', ''); EIN.sub = false; $('#ret').onclick = () => ecole(); on('apb', () => EIN.probleme('bri:' + k)); const V = EIN.vue, B = new Board(el, { ori: c, can: () => false, play() {}, tap: () => false }); B.set(g0, 0);
  prof(`<b>${I.t}.</b> ${I.x}`, 'joie'); REPETE.consigne(''); const r = await SACR.voir(g0, z.s[0], z.s.slice(1), z.k[0] === 'm' ? Chess.MATE - z.s.length : 400, c, 1); if (EIN.vue !== V || !r) return;
  const K = [{ n: 'L’idée', u: [], s: null, h: 'joie', t: `<b>${I.t}.</b> ${I.x} Un exemple : tu as les ${c > 0 ? 'Blancs' : 'Noirs'}. Cherche d’abord tout seul.` }, ...SACR.cartes(r, g0, z.s[0], c, k)], voir = () => SUITE.cartes(B, z.f, K, { c, fin: 'À moi de trouver', passer: 'Passer', apres: () => { if (EIN.vue === V) prof(`<b>À toi.</b> Dans les problèmes qui suivent, cherche la même idée : ${I.t.toLowerCase()}.`, 'joie'); } }); on('aex', voir); voir();
}
/* ---------- Sur l'accueil, et la surprise du premier jour ---------- */
const carte = () => { const [r, s] = compte(); return `<button class="carte cou" id="cou">${dessin(0, 1)}<span><b>Ta couronne</b><small>${r || s ? `${r} « !! », ${s} « ! »` : 'Chaque « ! » y pose une pierre'}</small></span></button>`; };
function brancher() { on('cou', () => ecranC()); if (S.joyv || window.SANS_SURPRISE || document.querySelector('.lex, .surp')) return; later(() => { if (EIN.tab === 'cours' && !EIN.sub && !S.joyv && !document.querySelector('.lex, .surp')) surprise(); }, 900); }
function surprise() {
  const d = document.createElement('div'); d.className = 'surp'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Une surprise pour toi'); const n = aRelire().length;
  d.innerHTML = `<div class="nei" aria-hidden="true">${CAL ? '' : Array.from({ length: 14 }, (_, i) => `<i style="left:${(i * 37 + 9) % 100}%;animation-delay:${(i * .53) % 4}s;animation-duration:${6 + i % 4}s;width:${3 + i % 4}px;height:${3 + i % 4}px"></i>`).join('')}</div><div class="sc"><p class="sur">Une surprise pour toi</p>${grande()}<h2>Ta couronne de roi</h2><p>Chaque « ! » que tu joues y pose une pierre. Chaque « !! », un rubis.${n ? ` Et j’ai gardé tes parties : voyons ce que tu as déjà gagné.` : ' Le jour où elle sera pleine, tu seras le roi.'}</p><button class="btn" id="sok">${n ? 'Relire mes parties' : 'Voir ma couronne'}</button><button class="lien" id="spl">Plus tard</button></div>`;
  document.body.append(d); const ferme = () => { S.joyv = 1; save(); d.remove(); }; d.querySelector('#sok').onclick = () => { ferme(); ecranC(1); }; d.querySelector('#spl').onclick = ferme; d.onkeydown = e => { if (e.key === 'Escape') ferme(); }; d.querySelector('#sok').focus({ preventScroll: true }); if (window.VOIX && VOIX.possible) VOIX.dire('Une surprise pour toi. Ta couronne de roi.');
}
return { note, carte, brancher, ecole, idee, ecran: ecranC, dessin, compte, liste: lire, ajouter, surprise };
})();
