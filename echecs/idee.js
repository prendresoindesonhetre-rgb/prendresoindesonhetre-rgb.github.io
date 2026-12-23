/* « Mon idée » et « Et si je jouais autre chose ? » : tu joues plusieurs coups à l'avance, les tiens et les réponses que tu imagines pour lui.
   Einstein juge chaque coup, dit où l'idée casse, pourquoi, ce que l'autre jouerait vraiment, et la compare à la bonne solution. Rien n'est joué pour de vrai. */
window.IDEE = (() => {
const { Game, from, to, name } = Chess, { $, ic, bi, on, prof, ask, classe, perte, raisons, listeR, cap0, mots, icone, nomOuv } = EIN, { figurine, crayon, CRAY, inventaire, total, calme } = EIN.outils;
const rang = n => n === 1 ? 'premier' : `${n}e`, points = n => `${n} point${n > 1 ? 's' : ''}`, nom = (g, u) => LECON.enMots(g, g.find(u)), le = (g, u) => { const t = nom(g, u); return /roque/.test(t) ? 'le ' + t : t; }, sansPoint = t => t.replace(/[.\s]+$/, '');
const leNom = n => (/^(Gambit|Contre-gambit|Système|Dragon|Réti|Début)/.test(n) ? 'le ' : /^Quatre/.test(n) ? 'les ' : /^[AEÉIOU]/.test(n) ? 'l’' : 'la ') + n; // le nom d'une ouverture, avec son article
const bilan = (g, c) => total(inventaire(g, c)) - total(inventaire(g, -c));
let en = null;
/* o : c, mon camp ; sol, la solution d'un problème pas encore trouvé ; ref { u, l, t }, le bon coup déjà expliqué, sa suite, et pourquoi ;
   noms, les coups joués depuis le début (pour le nom de l'ouverture) ; titre, l'ouverture apprise ; jouer(u), jouer le premier coup pour de vrai ; avis(), au moment de juger */
function ouvrir(B, fen, o) {
  if (en) en.fermer(); if (SUITE.en) SUITE.en.fermer(); if (CRAY.on) crayon(0); const z = $('.cote>.outils'), bas = $('.bas'), P = $('.prof'), V = EIN.vue; if (!z || !P) return;
  const av = { g: B.g, m: B.lastm, k: B.marks, o: { can: B.o.can, tap: B.o.tap, play: B.o.play, trace: B.o.trace, efface: B.o.efface }, p: P.innerHTML, haut: bas.scrollTop }, barre = document.createElement('div'), ruban = document.createElement('div'), liste = document.createElement('div');
  barre.className = 'idb'; ruban.className = 'idr'; liste.className = 'idl'; z.style.minHeight = z.offsetHeight + 'px'; z.append(barre); P.after(ruban, liste); document.body.classList.add('ideem');
  let L = [], phase = 'pose', R = null, vu = 0; const vif = () => en === lui && V === EIN.vue, g00 = new Game(fen), moi1 = g00.t === o.c, ref = o.ref && g00.find(o.ref.u) ? o.ref : null, a = i => { const g = new Game(fen); let m = 0; for (const u of L.slice(0, i)) { m = g.find(u); g.make(m); } return [g, m]; };
  function voir(i, an) { const [g, m] = a(i); B.marks = {}; B.set(g, m, an); vu = i; rubans(); return g; }
  function rubans() { const q = new Game(fen); ruban.innerHTML = L.length ? L.map((u, i) => { const m = q.find(u), t = figurine(q.san(m, 1), q.t > 0); q.make(m); return `<button data-n="${i + 1}" class="${i + 1 === vu ? 'on' : 'vu'}" aria-label="Coup ${i + 1}">${t}${R ? `<i class="pt k-${R.x[i].k}"></i>` : ''}</button>`; }).join('') : ''; }
  /* 1. Je joue mon idée, des deux côtés */
  const debut = () => ref ? moi1 ? `<b>Et si tu jouais autre chose ?</b> Montre-moi ta solution sur l’échiquier : un coup, ou plusieurs. Je la compare à <b>${le(g00, ref.u)}</b>.` : `<b>Et s’il jouait autre chose ?</b> Déplace sa pièce, puis réponds-lui si tu veux.` : '<b>Ton idée.</b> Joue-la sur l’échiquier : ton coup, puis ce que tu crois qu’il va répondre, puis ton coup… Rien n’est joué pour de vrai.';
  function poser(an) {
    phase = 'pose'; R = null; liste.innerHTML = ''; const g = voir(L.length, an), moi = g.t === o.c, fini = g.over();
    barre.innerHTML = `${L.length ? bi('idu', 'undo', 'Effacer le dernier coup') : bi('idu', 'croix', 'Fermer')}<button class="btn alt lecb" id="idr" ${moi || fini || !L.length ? 'disabled' : ''}>Sa réponse</button><button class="btn lecb" id="ida" ${L.length ? '' : 'disabled'}>Qu’en penses-tu ?</button>`;
    prof(!L.length ? debut() : fini ? 'La partie est finie dans ton idée. Demande-moi ce que j’en pense.' : moi ? 'À toi. Continue ton idée, ou demande-moi ce que j’en pense.' : 'Et lui, que va-t-il répondre ? Déplace sa pièce. Ou touche <b>Sa réponse</b>, et je joue pour lui.', 'pense');
    on('idu', () => { if (!L.length) return fermer(); L.pop(); poser(); }); on('ida', juger); on('idr', async () => { const b = $('#idr'); b.disabled = true; const n = L.length, r = (await ask({ start: fen, u: L }, { ms: 500, pv: 1 })).list[0]; if (!vif() || phase !== 'pose' || L.length !== n || !r) return; L.push(r.uci); poser(1); });
  }
  /* 2. Einstein regarde chaque coup, avec la meilleure réponse à chaque fois */
  async function juger() {
    if (o.avis) o.avis(); phase = 'calcul'; const n = L.length, G = [], E = []; for (let i = 0; i <= n; i++) G.push(a(i)[0]); barre.innerHTML = '<button class="btn alt lecb" disabled>Je réfléchis…</button>';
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
    if (m) { const k = name(from(m)) + name(to(m)); s.f = s.f.filter(x => name(x[0]) + name(x[1]) !== k); s.f.push([from(m), to(m), g.t * o.c, 0, 'coup']); if (g.b[to(m)] && !s.o.some(x => x[0] === to(m))) s.o.push([to(m), g.b[to(m)] * o.c > 0 ? 1 : -1]); }
    B.marks = { s }; B.draw();
  }
  /* Le bon coup, en vert, par-dessus : sa pièce entourée, ses deux cases allumées. seul : la position de départ, avec lui seulement */
  function vert(u, seul) {
    const g0 = R.G[0], m = g0.find(u); if (!m) return; if (seul) { voir(0); const x = EIN.coupMontre(g0, m, 1), y = window.SIGNES ? SIGNES.lire(g0, m, seul, o.c) : { o: [], f: [], x: [] }; x.o.push(...y.o.filter(q => q[0] !== from(m) && q[0] !== to(m))); x.f.push(...y.f); x.x = y.x; B.marks = { s: x }; return B.draw(); }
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
    if (bonne && x0.moi && !(casse && casse.i)) { const r0 = revoir; revoir = () => { r0(); vert(bonne.u); }; t = t.replaceAll(le(G[0], bonne.u), `<span class="cv">${le(G[0], bonne.u)}</span>`); if (nom(G[0], L[0]) !== nom(G[0], bonne.u)) t = t.replace(le(G[0], L[0]), `<span class="cj">${le(G[0], L[0])}</span>`).replace(cap0(le(G[0], L[0])), `<span class="cj">${cap0(le(G[0], L[0]))}</span>`); plus = `<div class="cdeux"><button data-vu="1"><i class="cj"></i>Ton coup</button><button data-vu="2"><i class="cv"></i>${o.noms ? 'Le coup à retenir' : 'Le bon coup'}</button></div>` + plus; }
    prof(t, h); revoir(); liste.innerHTML = plus + `<p class="info">${n > 1 ? 'Touche un coup pour le revoir.' : ''}</p>` + (n > 1 || !plus ? X.map(x => ligne(x)).join('') : '');
    const bon = L.length && x0.moi && !(x0.d >= .1); barre.innerHTML = `${bi('idu', 'undo', 'Changer mon idée')}${F ? '<button class="btn alt lecb" id="idm">Montre-moi</button>' : ''}<button class="btn lecb" id="idf">${o.jouer && bon ? 'Jouer mon coup' : 'J’ai compris'}</button>`;
    on('idu', () => { const i = casse ? casse.i : mieux && n > 1 ? mieux.i : n > 1 ? n : 0; L.length = Math.max(0, i); poser(); }); on('idf', () => { const u = L[0]; fermer(); if (o.jouer && bon) o.jouer(u); }); on('idm', () => SUITE.film(B, F[0], F[1], { ...F[2], c: o.c, fin: 'J’ai compris', apres: () => { if (vif()) { prof(t, h); revoir(); } } }));
  }
  function mot(x) { // une courte explication de chaque coup
    const { G, E } = R, g = G[x.i], u = L[x.i]; if (x.seul) return 'le seul coup possible'; if (x.moi) return parts(x.i, x.d >= .05)[0];
    if (x.d >= .08) return `il a mieux : ${le(g, E[x.i].pv[0])}`; return x.d < .02 ? 'sa meilleure réponse, tu as bien vu' : 'une réponse possible';
  }
  const ligne = x => `<button class="row" data-i="${x.i}"><i class="rond k-${x.moi ? x.k : x.d >= .08 ? 'im' : 'bo'}">${icone(x.moi ? x.k : x.d >= .08 ? 'im' : 'bo')}</i><span><b>${x.moi ? 'Toi' : 'Lui'} : ${nom(R.G[x.i], L[x.i])}</b><small>${mots(cap0(sansPoint(mot(x))))}.</small></span></button>`;
  liste.onclick = e => {
    const v = e.target.closest('[data-vu]'); if (v && R) { const G0 = R.G[0], r = ref || {}, bu = r.u && r.u !== L[0] ? r.u : R.E[0].pv[0]; bas.scrollTop = 0; if (v.dataset.vu === '2') { const w = cap0(sansPoint(r.u === bu && r.t || LECON.mot(G0, bu, o.c) || pourquoiLui(0, bu) || 'ses pièces travaillent mieux ensemble')); vert(bu, w); return prof(`<b>${o.noms ? 'Le coup à retenir' : 'Le bon coup'} : <span class="cv">${nom(G0, bu)}</span>.</b> ${PH(w + '.', cle(0, bu, []))}`, 'joie'); } const t = parts(0, R.x[0].d >= .05); montre(1, t[0], R.E[1].pv[0]); return prof(`<b>Ton coup : <span class="cj">${nom(G0, L[0])}</span>.</b><br>${SUITE.deux(...t, cle(0))}`, 'pense'); }
    const y = e.target.closest('[data-m]'); if (y && R) { const i = +y.dataset.m, w = y.dataset.u, g = R.G[i], r = y.querySelector('small').innerHTML; montre(i, '', w); bas.scrollTop = 0; return prof(`<b>${y.querySelector('b').innerHTML}.</b> ${r}`, 'pense'); }
    const b = e.target.closest('[data-i]'); if (!b || !R) return; const x = R.x[+b.dataset.i], g = R.G[x.i], t = sansPoint(mot(x)); voir(x.i + 1, 1); const s = window.SIGNES ? SIGNES.lire(g, g.find(L[x.i]), mots(t), o.c, { l: R.E[x.i + 1].pv }) : null; if (s) { B.marks = { s }; B.draw(); } bas.scrollTop = 0; prof(`<b>${x.moi ? 'Toi' : 'Lui'} : ${nom(g, L[x.i])}.</b> ${PH(cap0(t) + '.', cle(x.i))}`, x.moi && x.d >= .1 ? 'severe' : 'pense'); };
  ruban.onclick = e => { const b = e.target.closest('[data-n]'); if (!b || phase === 'calcul') return; const n = +b.dataset.n; if (phase === 'pose') { if (n < L.length) { L.length = n; poser(); } return; } const q = liste.querySelector(`[data-i="${n - 1}"]`); if (q) q.click(); };
  function fermer() { if (en !== lui) return; en = null; document.body.classList.remove('ideem'); barre.remove(); ruban.remove(); liste.remove(); z.style.minHeight = ''; if (window.VOIX) VOIX.taire(); if (V !== EIN.vue) return; Object.assign(B.o, av.o); B.marks = av.k; B.set(av.g, av.m); P.innerHTML = av.p; bas.scrollTop = av.haut; }
  const lui = { fermer, couper: () => { en = null; document.body.classList.remove('ideem'); } }; en = lui;
  Object.assign(B.o, { can: () => phase === 'pose', play: m => { const g = a(L.length)[0]; L.push(g.uci(m)); poser(1); }, tap: null, trace: null, efface: null }); bas.scrollTop = 0; poser();
}
/* Le bouton à poser sous une explication */
function bouton(B, fen, o) { const b = document.createElement('button'); b.className = 'btn alt voirs autre'; b.innerHTML = `${ic('plan')}<span>${new Game(fen).t === o.c ? 'Et si je jouais autre chose ?' : 'Et s’il jouait autre chose ?'}</span>`; b.onclick = () => ouvrir(B, fen, o); return b; }
return { ouvrir, bouton, get en() { return en; }, couper: () => { if (en) en.couper(); } };
})();
