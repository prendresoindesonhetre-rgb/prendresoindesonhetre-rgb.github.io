/* « Mon idée » et « Et si je jouais autre chose ? » : une simulation. Tu joues pour toi, puis pour lui : les pièces bougent et disparaissent comme en vrai, on compte ce qui est pris.
   Einstein peut répondre à sa place. Ensuite il juge chaque coup, dit où l'idée casse, pourquoi, ce que l'autre jouerait vraiment, et la compare à la bonne solution. Rien n'est joué pour de vrai. */
window.IDEE = (() => {
const { Game, from, to, name } = Chess, { $, ic, bi, on, prof, ask, classe, perte, raisons, listeR, cap0, mots, icone, nomOuv, bandeau, S, save, box } = EIN, { figurine, crayon, CRAY, inventaire, total, calme, flotter } = EIN.outils;
const rang = n => n === 1 ? 'premier' : `${n}e`, points = n => `${n} point${n > 1 ? 's' : ''}`, nom = (g, u) => LECON.enMots(g, g.find(u)), le = (g, u) => { const t = nom(g, u); return /roque/.test(t) ? 'le ' + t : t; }, sansPoint = t => t.replace(/[.\s]+$/, '');
const leNom = n => (/^(Gambit|Contre-gambit|Système|Dragon|Réti|Début)/.test(n) ? 'le ' : /^Quatre/.test(n) ? 'les ' : /^[AEÉIOU]/.test(n) ? 'l’' : 'la ') + n; // le nom d'une ouverture, avec son article
const bilan = (g, c) => total(inventaire(g, c)) - total(inventaire(g, -c));
let en = null;
/* o : c, mon camp ; sol, la solution d'un problème pas encore trouvé ; ref { u, l, t }, le bon coup déjà expliqué, sa suite, et pourquoi ;
   noms, les coups joués depuis le début (pour le nom de l'ouverture) ; titre, l'ouverture apprise ; debut, les premiers coups déjà posés ; jouer(u), jouer le premier coup pour de vrai ; avis(), au moment de juger */
function ouvrir(B, fen, o) {
  const fl = API.prep; API.prep = null; if (fl && !o.debut) { const g = new Game(fen), D = []; for (const k of fl) { const m = g.moves().find(x => name(from(x)) + name(to(x)) === k); if (m) { D.push(g.uci(m)); g.make(m); } } if (D.length) o = { ...o, debut: D }; } /* mes flèches, tant qu'elles sont des coups possibles */
  if (en) en.fermer(); if (SUITE.en) SUITE.en.fermer(); if (CRAY.on) crayon(0); const z = $('.cote>.outils'), bas = $('.bas'), P = $('.prof'), V = EIN.vue; if (!z || !P) return;
  const av = { g: B.g, m: B.lastm, k: B.marks, o: { can: B.o.can, tap: B.o.tap, play: B.o.play, trace: B.o.trace, efface: B.o.efface }, p: PAGES.garder(P), haut: bas.scrollTop }, barre = document.createElement('div'), ruban = document.createElement('div'), liste = document.createElement('div');
  barre.className = 'idb'; ruban.className = 'idr'; liste.className = 'idl'; z.style.minHeight = z.offsetHeight + 'px'; z.append(barre); P.after(ruban, liste); document.body.classList.add('ideem');
  let L = [], Z = [], phase = 'pose', R = null, vu = 0, tj = 0; /* Z : les coups repris, pour les remettre ; tj : la réponse qui va se jouer toute seule */ const vif = () => en === lui && V === EIN.vue, g00 = new Game(fen), moi1 = g00.t === o.c, ref = o.ref && g00.find(o.ref.u) ? o.ref : null, a = i => { const g = new Game(fen); let m = 0; for (const u of L.slice(0, i)) { m = g.find(u); g.make(m); } return [g, m]; };
  const titre0 = $('.top h2'), nomE = titre0 ? titre0.innerHTML : '', pos0 = document.createElement('b'); pos0.className = 'idpos'; pos0.textContent = 'Simulation : rien ne compte'; if (titre0) titre0.textContent = 'Simulation';
  const bord = () => { const r = B.el.getBoundingClientRect(); pos0.style.left = r.left + r.width / 2 + 'px'; pos0.style.top = Math.max(2, r.top - 13) + 'px'; }; document.body.append(pos0); bord(); addEventListener('resize', bord);
  const pieces = g => { if ($('#mat')) bandeau(g, o.c); }, vole = i => { if (!i) return; const d = bilan(a(i)[0], o.c) - bilan(a(i - 1)[0], o.c); if (d) flotter(B, d, to(a(i)[1])); }; /* le « +3 » qui s'envole quand une pièce est prise */
  function voir(i, an) { clearTimeout(tj); if (phase === 'avis') etiq(''); const [g, m] = a(i); B.marks = {}; B.set(g, m, an); vu = i; pieces(g); if (an) vole(i); rubans(); return g; }
  function prises() { /* ce qui a disparu pendant la simulation, de chaque côté, et où j'en suis */
    const q = new Game(fen), P2 = { 1: [], '-1': [] }; for (const u of L.slice(0, vu)) { const m = q.find(u), k = SUITE.lire.pris(q, m); if (q.b[k]) P2[q.t * o.c].push((q.b[k] > 0 ? 'w' : 'b') + ' PNBRQK'[Math.abs(q.b[k])]); q.make(m); }
    if (!P2[1].length && !P2[-1].length) return ''; const d = bilan(q, o.c) - bilan(g00, o.c), li = (t, T) => T.length ? `<span class="idq">${t}${T.map(c => `<i>${window.dessinPiece(c)}</i>`).join('')}</span>` : '';
    return `<div class="idt">${li('Tu as pris', P2[1])}${li('Il a pris', P2[-1])}<b class="pts ${d > 0 ? 'av' : d < 0 ? 're' : ''}">${EIN.outils.enPoints(d) || '='}</b></div>`;
  }
  function rubans() { const q = new Game(fen); ruban.innerHTML = L.length ? L.map((u, i) => { const m = q.find(u), t = figurine(q.san(m, 1), q.t > 0); q.make(m); return `<button data-n="${i + 1}" class="${i + 1 === vu ? 'on' : 'vu'}" aria-label="Coup ${i + 1}">${t}${R ? `<i class="pt k-${R.x[i].k}"></i>` : ''}</button>`; }).join('') + prises() : ''; }
  /* 1. Je joue mon idée, des deux côtés */
  const debut = () => ref ? moi1 ? `<b>Et si tu jouais autre chose ?</b> Joue ta solution : un coup, ou plusieurs, les tiens et les siens. Je la compare à <b>${le(g00, ref.u)}</b>.` : `<b>Et s’il jouait autre chose ?</b> Déplace sa pièce, puis réponds-lui si tu veux.` : '<b>C’est une simulation.</b> Joue pour toi, puis joue pour lui : les pièces bougent et disparaissent comme en vrai. Reviens en arrière autant que tu veux, rien ne compte.';
  const tire = m => { const k = SUITE.lire.pris(m[0], m[1]), p = Math.abs(m[0].b[k]), moi = m[0].t === o.c; return p ? (moi ? SUITE.SON : SUITE.TON)[p] : ''; }; /* la pièce qui vient de disparaître */
  function poser(an, dit) { // dit : ce qu'Einstein vient de jouer pour lui
    phase = 'pose'; R = null; const g = voir(L.length, an), moi = g.t === o.c, fini = g.over(), n = L.length, der = n ? [a(n - 1)[0], a(n)[1]] : null, x = der && an ? tire(der) : '';
    barre.innerHTML = `${bi('idx', 'croix', 'Fermer la simulation')}${bi('idu', 'prev', 'Reculer d’un coup', n ? '' : 'disabled')}${bi('idz', 'next', 'Avancer d’un coup', Z.length ? '' : 'disabled')}<button class="btn alt lecb" id="idr" ${moi || fini || !n ? 'disabled' : ''}>Il répond</button><button class="btn lecb" id="ida" ${n ? '' : 'disabled'}>Ton avis</button>`;
    liste.innerHTML = `<button class="row ${S.simr ? 'fait' : ''}" id="ids" role="switch" aria-checked="${!!S.simr}">${box(S.simr)}<span>Einstein répond tout seul<small>Après chacun de tes coups, il joue la meilleure réponse</small></span></button>`;
    const perdu = x ? der[0].t === o.c ? `Tu prends ${x}. ` : `Il prend ${x}. ` : '';
    prof(!n ? debut() : fini ? `${perdu}<b>${fini === 'mat' ? 'Échec et mat' : 'La partie est finie'}.</b> Demande-moi ce que j’en pense.` : `${dit || perdu}${g.check() ? '<b>Échec.</b> ' : ''}${moi ? '<b>À toi.</b> Continue, ou demande-moi mon avis.' : S.simr ? 'Il réfléchit…' : '<b>Et lui ?</b> Joue à sa place. Ou touche « Il répond », et je joue pour lui.'}`, 'pense');
    on('idx', fermer); on('idu', () => { if (!L.length) return; Z.push(L.pop()); poser(); }); on('idz', () => { if (!Z.length) return; L.push(Z.pop()); poser(1); }); on('ida', juger); on('idr', repondre);
    on('ids', () => { S.simr = S.simr ? 0 : 1; save(); poser(); }); if (S.simr && n && !moi && !fini && !Z.length) tj = setTimeout(repondre, 650);
  }
  async function repondre() { /* Einstein joue pour lui, et dit pourquoi */
    clearTimeout(tj); const b = $('#idr'); if (b) b.disabled = true; const n = L.length, x = (await ask({ start: fen, u: L }, { ms: 500, pv: 1 })).list[0]; if (!vif() || phase !== 'pose' || L.length !== n || !x) return;
    const g = a(n)[0], moi = g.t === o.c, w = raisons(g, x.uci, x.pv || [x.uci], x.v, moi ? 1 : -1); Z = []; L.push(x.uci); poser(1, `<b>${moi ? 'Tu joues' : 'Il joue'} ${nom(g, x.uci)}.</b> ${w.length ? cap0(w[0]) + '. ' : ''}`);
  }
  /* 2. Einstein regarde chaque coup, avec la meilleure réponse à chaque fois */
  async function juger() {
    clearTimeout(tj); if (o.avis) o.avis(); phase = 'calcul'; const n = L.length, G = [], E = []; for (let i = 0; i <= n; i++) G.push(a(i)[0]); barre.innerHTML = '<button class="btn alt lecb" disabled>Je réfléchis…</button>';
    for (let i = 0; i <= n; i++) {
      prof(`<b>Voyons ton idée…</b> ${i < n ? `Je regarde le coup ${i + 1} sur ${n}.` : 'Et je regarde où elle mène.'}`, 'pense'); const x = G[i].over(); if (x) { E.push({ v: x === 'mat' ? -Chess.MATE : 0, pv: [], l: [] }); continue; }
      const r = (await ask({ start: fen, u: L.slice(0, i) }, { ms: i ? 480 : 700, multi: 2, pv: 1 })).list; if (!vif() || phase !== 'calcul') return; if (!r.length) return poser(); E.push({ v: r[0].v, pv: r[0].pv || [r[0].uci], l: r });
    }
    const X = L.map((u, i) => { const g = G[i], moi = g.t === o.c, seul = g.moves().length === 1, [k] = classe(g, u, E[i].l, E[i + 1].v, G[i + 1], seul, ''), d = seul ? 0 : perte(E[i].v, -E[i + 1].v); return { i, u, moi, k, d, seul }; });
    const casse = X.find(x => x.moi && x.d >= .1), mieux = X.find(x => !x.moi && x.d >= .08), vf = (G[n].t === o.c ? 1 : -1) * E[n].v; R = { x: X, G, E, casse, mieux, vf }; phase = 'avis'; avis();
  }
  const fin = () => { const g = new Game(R.G[L.length].fen()); for (const u of R.E[L.length].pv.slice(0, 8)) { const m = g.find(u); if (!m || !g.b[to(m)] && calme(g)) break; g.make(m); } return bilan(g, o.c) - bilan(R.G[0], o.c); }; // ce que je gagne ou perds au bout, une fois les échanges en cours terminés
  /* Le moment dont parle Einstein : la position, la pièce entourée, la flèche de la réponse */
  function montre(i, t, u) { // i coups joués, t la phrase, u le coup qui suit (flèche)
    const g = voir(i), b = i ? R.G[i - 1] : 0, s = t && window.SIGNES ? SIGNES.lire(b || g, b ? b.find(L[i - 1]) : 0, mots(t), o.c, { l: R.E[i] ? R.E[i].pv : [] }) : { o: [], f: [], x: [] }, m = u ? g.find(u) : 0;
    if (b) s.coup = 1; B.marks = { s }; B.draw(); etiq(!i ? '' : R.G[i - 1].t === o.c ? 'Ton coup' : 'Son coup'); const p = puis; puis = null; if (m) jouerVite(g, m, i, 1500, g.t === o.c ? 'Ta réponse' : 'Sa réponse', p); else if (p) apres(p, 3200, i);
  }
  /* L'avis se regarde comme un petit film : mon coup, sa réponse, puis le bon coup. Une étiquette dit où l'on en est ; toucher quelque chose l'arrête */
  let puis = null; const etiq = t => { pos0.textContent = t || 'Simulation : rien ne compte'; }, apres = (f, ms, i) => { const mk = B.marks; clearTimeout(tj); tj = setTimeout(() => { if (vif() && phase === 'avis' && !SUITE.en && !document.querySelector('.lex') && vu === i && B.marks === mk) f(); }, ms); };
  function jouerVite(g, m, i, ms, t, p) {
    apres(() => {
      const h = new Game(g.fen()), d0 = bilan(h, o.c), w = g.t * o.c, a1 = from(m), z1 = to(m); h.make(h.find(g.uci(m))); B.marks = { s: { o: [[z1, w]], f: [], x: [], q: [[a1, w], [z1, w]] } }; B.set(h, m, 1); pieces(h); etiq(t); const d = bilan(h, o.c) - d0; if (d) flotter(B, d, z1); if (p) apres(p, 2800, i);
    }, ms, i);
  }
  /* Le bon coup, en vert, par-dessus : sa pièce entourée, ses deux cases allumées. seul : la position de départ, avec lui seulement */
  function vert(u, seul) {
    const g0 = R.G[0], m = g0.find(u); if (!m) return; if (seul) { voir(0); const x = EIN.coupMontre(g0, m, 1), y = window.SIGNES ? SIGNES.lire(g0, m, seul, o.c) : { o: [], f: [], x: [] }; x.o.push(...y.o.filter(q => q[0] !== from(m) && q[0] !== to(m))); x.f.push(...y.f); x.x = y.x; B.marks = { s: x }; B.draw(); const lab = o.noms ? 'Le coup à retenir' : 'Le bon coup'; etiq(lab); return jouerVite(g0, m, 0, 1900, lab); }
    const s = (B.marks && B.marks.s) || { o: [], f: [], x: [] }, a = from(m), z = to(m), la = B.g.b[a] === g0.b[a]; s.q = [[a, 1], [z, 1]]; s.o = s.o.filter(x => x[0] !== a); if (la) s.o.push([a, 1]); s.f = [...s.f.filter(x => x[0] !== a), [a, z, 1, 0, 'coup']]; B.marks = { s }; B.draw();
  }
  const cle = (i, u, l) => ({ f: R.G[i].fen(), u: u || L[i], l: l || R.E[i + 1].pv, c: o.c, pos: u ? 1 : 0, b: u ? null : R.E[i].pv }), PH = (x, k) => window.PHR ? PHR.t(x, k) : x; // de quoi parle la phrase, pour pouvoir la toucher
  const parts = (i, faute) => { const { G, E } = R; return SUITE.parts(G[i].fen(), L[i], E[i + 1].pv, { c: o.c, faute: faute ? 1 : 0, vj: -E[i + 1].v, b: E[i].pv, bv: E[i].v }); };
  const pourquoiLui = (i, u, l) => { const r = raisons(R.G[i], u, l || R.E[i].pv, R.E[i].v, R.G[i].t === o.c ? 1 : -1); return r.length ? listeR(r.slice(0, 2)) : ''; }; // pourquoi ce coup est bon
  /* 3. L'avis : une phrase, puis coup par coup */
  function avis() {
    const { x: X, G, E, casse, mieux, vf } = R, n = L.length, mat = G[n].over() === 'mat', sol = o.sol && o.sol[0], x0 = X[0], juste = ref && ref.u === L[0], N = i => X.filter(x => x.moi && x.i <= i).length; let t, F = null, h = 'pense', revoir = () => montre(n, ''), plus = '';
    /* la bonne solution, quand elle est déjà connue ; ou, dans une partie, le coup que je jouerais */
    const bonne = ref && !juste ? { u: ref.u, l: ref.l && ref.l.length ? ref.l : [ref.u], t: ref.t } : !ref && !sol && x0.moi && x0.d >= .05 ? { u: E[0].pv[0], l: E[0].pv } : null, sa = bonne ? sansPoint(bonne.t || LECON.mot(G[0], bonne.u, o.c) || pourquoiLui(0, bonne.u, bonne.l) || 'ses pièces travaillent mieux ensemble') : '';
    const place = (i, u, r, mot) => `<button class="row" data-m="${i}" data-u="${u}"><i class="rond k-me">${icone('me')}</i><span><b>${mot} : ${nom(G[i], u)}</b><small>${r ? mots(cap0(r)) + '.' : 'Le coup que je jouerais ici.'}</small></span></button>`;
    if (!x0.moi && n === 1) { // « et s'il jouait autre chose ? » : un seul coup, le sien
      const [p, q] = parts(0, x0.d >= .08), r = E[1].pv[0]; h = x0.d >= .08 ? 'joie' : 'pense'; revoir = () => montre(1, '', r); F = [G[0].fen(), [L[0], ...E[1].pv], { v: E[1].v }];
      t = juste ? `<b>C’est justement son coup.</b><br>${SUITE.deux(p, q, cle(0))}` : x0.d >= .08 ? `<b>Ce serait moins bon pour lui que ${bonne ? le(G[0], bonne.u) : 'son meilleur coup'}.</b><br>${SUITE.deux(p, q, cle(0))}` : `<b>Il peut le jouer aussi.</b><br>${SUITE.deux(p, q, cle(0))}`; if (r) t += `<br><b>Ta réponse :</b> ${le(G[1], r)}.`;
    } else if (casse && (!mieux || casse.i < mieux.i)) { // un de mes coups ne tient pas
      const i = casse.i, k = N(i), [p, q] = parts(i, 1); h = 'severe';
      t = ref && k === 1 && !juste ? `<b>${cap0(le(G[i], L[i]))}, ce n’est pas la bonne solution.</b><br>${SUITE.deux(p, q, cle(i))}` : `<b>${ref ? 'Ta solution' : 'Ton idée'} casse ${k > 1 ? `à ton ${rang(k)} coup` : 'dès le premier coup'} : ${le(G[i], L[i])}.</b>${k > 1 ? ' Le début est bon.' : ''}<br>${SUITE.deux(p, q, cle(i))}`;
      F = [G[i].fen(), [L[i], ...E[i + 1].pv], { faute: 1, v: -E[i + 1].v }]; revoir = () => montre(i + 1, p, E[i + 1].pv[0]);
      const w = bonne && !i ? bonne.u : E[i].pv[0]; if (!sol && w && w !== L[i]) plus = place(i, w, bonne && !i ? sa : pourquoiLui(i, w), ref && !i ? 'La bonne' : 'À la place');
    } else if (bonne && x0.moi && x0.d >= .03) { // elle se joue, mais l'autre est meilleure
      const [p] = parts(0, x0.d >= .05); t = `<b>Ça se joue, mais ${le(G[0], bonne.u)} est ${x0.d >= .05 ? 'plus fort' : 'un peu plus précis'}.</b><br><b>Avec ${le(G[0], bonne.u)} :</b> ${PH(sa + '.', cle(0, bonne.u, bonne.l.slice(1)))}<br><b>Avec ${le(G[0], L[0])} :</b> ${PH(sansPoint(p) + '.', cle(0))}`; plus = place(0, bonne.u, sa, ref ? 'La bonne' : 'À la place'); revoir = () => montre(1, p); F = [G[0].fen(), bonne.l, { v: E[0].v }];
    } else if (mieux) { // mes coups sont bons, mais il ne répondra pas comme ça
      const i = mieux.i, w = E[i].pv[0], g = G[i], r = pourquoiLui(i, w), h2 = new Game(g.fen()); h2.make(h2.find(w)); const y = E[i].pv[1], c = y && h2.find(y) ? le(h2, y) : '', vm = -E[i].v; revoir = () => montre(i, '', w);
      t = `<b>${!i ? 'Il ne jouera sûrement pas ça' : `${i > 2 ? 'Tes coups sont bons' : 'Ton coup est bon'}, mais il ne répondra sûrement pas comme ça`}.</b> Au lieu de ${le(g, L[i])}, il a mieux : <b>${le(g, w)}</b>${r ? `, car ${r}` : ''}.${c ? ` Prépare donc ta réponse : <b>${c}</b>.` : ''}${vm > 29000 ? ' Tu feras mat quand même.' : vm > 150 ? ' Ton idée gagne quand même.' : ''}`; F = [g.fen(), E[i].pv, { v: -E[i].v }];
    } else {
      const s = fin(), nm = Math.ceil((Chess.MATE - Math.abs(vf)) / 2), bout = vf > 29000 ? `Au bout, tu fais échec et mat en ${nm} coup${nm > 1 ? 's' : ''}.` : s > 0 ? `Au bout, tu gagnes ${points(s)}.` : vf > 90 ? 'Personne ne perd de pièce, et tu es nettement mieux placé que lui.' : vf > -40 ? 'Personne ne perd de pièce, et ta position reste solide.' : 'Tes coups sont les meilleurs, même si la position reste difficile pour toi.', w = x0.moi ? sansPoint(mot(x0)) : ''; h = 'joie';
      const autre = bonne && o.noms ? nomOuv([...o.noms, L[0]]) : '', ici = autre && autre !== nomOuv(o.noms) && autre !== nomOuv([...o.noms, bonne.u]) ? autre : '';
      if (mat) t = '<b>Bravo, ton idée marche : c’est échec et mat !</b> Il ne pouvait rien faire de mieux.';
      else if (sol && vf < 90) t = '<b>Tes coups sont corrects, mais ton idée ne va pas assez loin.</b> Il y a quelque chose à gagner dans cette position. Continue-la, ou cherche un premier coup plus fort.', h = 'pense';
      else if (bonne && o.noms) t = `<b>Ton coup est bon aussi${ici ? ` : c’est une autre ouverture, ${leNom(ici)}` : ''}.</b>${w ? ` ${PH(cap0(w) + '.', cle(0))}` : ''}<br><b>Mais ici, tu apprends ${o.titre ? leNom(o.titre) : 'cette ouverture'} :</b> on y joue ${le(G[0], bonne.u)}. ${PH(cap0(sa) + '.', cle(0, bonne.u, bonne.l.slice(1)))}`, plus = place(0, bonne.u, sa, 'Dans cette ouverture');
      else if (bonne) t = `<b>Ta solution est aussi bonne que ${le(G[0], bonne.u)}.</b> ${bout}${w ? `<br><b>Pourquoi :</b> ${nom(G[0], L[0])} : ${w}.` : ''}`;
      else t = `<b>${juste ? 'C’est justement la bonne solution.' : sol ? 'Bravo, c’est la bonne idée.' : 'Ton idée marche.'}</b> ${bout}${w ? `<br><b>Pourquoi :</b> ${nom(G[0], L[0])} : ${w}.` : ''}`;
      if (E[n].pv.length) F = [G[n].fen(), E[n].pv, { v: vf }]; if (n === 1 && w) revoir = () => montre(1, w);
    }
    if (bonne && x0.moi && !(casse && casse.i)) { const r0 = revoir; revoir = () => { puis = () => vert(bonne.u, cap0(sa) + '.'); r0(); }; t = t.replaceAll(le(G[0], bonne.u), `<span class="cv">${le(G[0], bonne.u)}</span>`); if (nom(G[0], L[0]) !== nom(G[0], bonne.u)) t = t.replace(le(G[0], L[0]), `<span class="cj">${le(G[0], L[0])}</span>`).replace(cap0(le(G[0], L[0])), `<span class="cj">${cap0(le(G[0], L[0]))}</span>`); plus = `<div class="cdeux"><button data-vu="1"><i class="cj"></i>Ton coup</button><button data-vu="2"><i class="cv"></i>${o.noms ? 'Le coup à retenir' : 'Le bon coup'}</button></div>` + plus; }
    prof(t, h); revoir(); rubans(); liste.innerHTML = plus + `<p class="info">${n > 1 ? 'Touche un coup pour le revoir.' : ''}</p>` + (n > 1 || !plus ? X.map(x => ligne(x)).join('') : '');
    const bon = L.length && x0.moi && !(x0.d >= .1); barre.innerHTML = `${bi('idx', 'croix', 'Fermer la simulation')}${bi('idu', 'prev', 'Changer mon idée')}${F ? '<button class="btn alt lecb" id="idm">Montre-moi</button>' : ''}<button class="btn lecb" id="idf">${o.jouer && bon ? 'Jouer mon coup' : REPR.jeu() ? 'Reprendre' : 'J’ai compris'}</button>`;
    on('idu', () => { const i = casse ? casse.i : mieux && n > 1 ? mieux.i : n > 1 ? n : 0; L.length = Math.max(0, i); Z = []; poser(); }); on('idx', fermer); on('idf', () => { const u = L[0], j = REPR.jeu(); fermer(); if (o.jouer && bon) o.jouer(u); else if (j && j.revue()) j.reprendre(); }); on('idm', () => SUITE.film(B, F[0], F[1], { ...F[2], c: o.c, fin: 'J’ai compris', apres: () => { if (vif()) { prof(t, h); revoir(); } } }));
  }
  function mot(x) { // une courte explication de chaque coup
    const { G, E } = R, g = G[x.i], u = L[x.i]; if (x.seul) return 'le seul coup possible'; if (x.moi) return parts(x.i, x.d >= .05)[0];
    if (x.d >= .08) return `il a mieux : ${le(g, E[x.i].pv[0])}`; return x.d < .02 ? 'sa meilleure réponse, tu as bien vu' : 'une réponse possible';
  }
  const ligne = x => `<button class="row" data-i="${x.i}"><i class="rond k-${x.moi ? x.k : x.d >= .08 ? 'im' : 'bo'}">${icone(x.moi ? x.k : x.d >= .08 ? 'im' : 'bo')}</i><span><b>${x.moi ? 'Toi' : 'Lui'} : ${nom(R.G[x.i], L[x.i])}</b><small>${mots(cap0(sansPoint(mot(x))))}.</small></span></button>`;
  liste.onclick = e => {
    const v = e.target.closest('[data-vu]'); if (v && R) { const G0 = R.G[0], r = ref || {}, bu = r.u && r.u !== L[0] ? r.u : R.E[0].pv[0]; bas.scrollTop = 0; if (v.dataset.vu === '2') { const w = cap0(sansPoint(r.u === bu && r.t || LECON.mot(G0, bu, o.c) || pourquoiLui(0, bu) || 'ses pièces travaillent mieux ensemble')); vert(bu, w); return prof(`<b>${o.noms ? 'Le coup à retenir' : 'Le bon coup'} : <span class="cv">${nom(G0, bu)}</span>.</b> ${PH(w + '.', cle(0, bu, []))}`, 'joie'); } const t = parts(0, R.x[0].d >= .05); montre(1, t[0], R.E[1].pv[0]); return prof(`<b>Ton coup : <span class="cj">${nom(G0, L[0])}</span>.</b><br>${SUITE.deux(...t, cle(0))}`, 'pense'); }
    const y = e.target.closest('[data-m]'); if (y && R) { const i = +y.dataset.m, w = y.dataset.u, g = R.G[i], r = y.querySelector('small').innerHTML; montre(i, '', w); bas.scrollTop = 0; return prof(`<b>${y.querySelector('b').innerHTML}.</b> ${r}`, 'pense'); }
    const b = e.target.closest('[data-i]'); if (!b || !R) return; const x = R.x[+b.dataset.i], g = R.G[x.i], t = sansPoint(mot(x)); voir(x.i + 1, 1); const s = window.SIGNES ? SIGNES.lire(g, g.find(L[x.i]), mots(t), o.c, { l: R.E[x.i + 1].pv }) : null; if (s) { s.coup = 1; B.marks = { s }; B.draw(); } bas.scrollTop = 0; prof(`<b>${x.moi ? 'Toi' : 'Lui'} : ${nom(g, L[x.i])}.</b> ${PH(cap0(t) + '.', cle(x.i))}`, x.moi && x.d >= .1 ? 'severe' : 'pense'); };
  ruban.onclick = e => { const b = e.target.closest('[data-n]'); if (!b || phase === 'calcul') return; const n = +b.dataset.n; if (phase === 'pose') { if (n < L.length) { while (L.length > n) Z.push(L.pop()); poser(); } return; } const q = liste.querySelector(`[data-i="${n - 1}"]`); if (q) q.click(); };
  function fermer() { if (en !== lui) return; en = null; clearTimeout(tj); pos0.remove(); removeEventListener('resize', bord); if (titre0 && titre0.isConnected) titre0.innerHTML = nomE; document.body.classList.remove('ideem'); barre.remove(); ruban.remove(); liste.remove(); z.style.minHeight = ''; if (window.VOIX) VOIX.taire(); if (V !== EIN.vue) return; Object.assign(B.o, av.o); B.marks = av.k; B.set(av.g, av.m); pieces(av.g); PAGES.rendre(P, av.p); bas.scrollTop = av.haut; }
  const lui = { fermer, couper: () => { en = null; clearTimeout(tj); pos0.remove(); removeEventListener('resize', bord); document.body.classList.remove('ideem'); } }; en = lui;
  Object.assign(B.o, { can: () => phase === 'pose', play: m => { const g = a(L.length)[0], u = g.uci(m); if (Z[Z.length - 1] === u) Z.pop(); else Z = []; L.push(u); poser(1); }, tap: null, trace: null, efface: null }); bas.scrollTop = 0; for (const u of o.debut || []) { const g = a(L.length)[0]; if (g.find(u)) L.push(u); } if (L.length) { voir(0); setTimeout(() => { if (vif()) poser(1); }, 260); } else poser();
}
/* Le bouton à poser sous une explication */
function bouton(B, fen, o) { const b = document.createElement('button'); b.className = 'btn alt voirs autre'; b.innerHTML = `${ic('plan')}<span>${new Game(fen).t === o.c ? 'Et si je jouais autre chose ?' : 'Et s’il jouait autre chose ?'}</span>`; b.onclick = () => ouvrir(B, fen, o); return b; }
const API = { ouvrir, bouton, prep: null, get en() { return en; }, couper: () => { if (en) en.couper(); } }; return API;
})();
