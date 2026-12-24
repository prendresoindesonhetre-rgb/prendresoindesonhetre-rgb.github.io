/* Devine le coup du champion : on joue à sa place, Einstein compare les deux coups et explique */
{
const { $, app, esc, pick, S, save, auj, bi, box, chev, mots, nc, prof, ask, Board, ecran, on, later, coupsHTML, pos, lire, show, cap0, visionneuse, raisons, liste, listeR, perte, defauts, punition, approfondir, suivre, NOM, LE } = EIN, { Game, name, from, to } = Chess;
const AGES = [['Les romantiques', 'Avant 1900 : sacrifices et audace'], ['Les artistes', '1900 à 1935 : stratégie et beauté'], ['Les titans', '1936 à 1970 : Botvinnik, Tal, le jeune Fischer'], ['Les modernes', 'De 1971 à Carlsen']];
const record = p => (S.ch || {})[p.i] || 0, nomC = p => { const n = (p.c > 0 ? p.w : p.b).replace(/,.*$/, ''); return n === 'Wei Yi' ? n : n.split(' ').pop(); };
const ici = f => { $('#ret').onclick = f; };
let ouvert = -1, tout = false;

function champions() {
  EIN.tab = 'cours'; show('cours'); EIN.sub = true; scrollTo(0, 0);
  const n = CHAMP.filter(record).length; if (ouvert < 0) { ouvert = AGES.findIndex((a, k) => CHAMP.some(p => p.g === k && !record(p))); if (ouvert < 0) ouvert = 0; }
  const c0 = S.che && CHAMP.find(p => p.i === S.che.i);
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Parties de champions</h2></div><div class="prof" style="max-width:560px;margin:4px 0 12px"></div>${c0 ? `<p style="margin-bottom:12px"><button class="btn" id="rep" style="width:100%">Reprendre : ${c0.t}</button></p>` : ''}${AGES.map((a, k) => { const L = CHAMP.filter(p => p.g === k), f = L.filter(record).length, o = k === ouvert, V = o && !tout ? L.slice().sort((x, y) => !!record(x) - !!record(y)).slice(0, 5) : L; return `<details data-g="${k}" ${o ? 'open' : ''}><summary><span><h3>${a[0]}</h3><small>${a[1]}, ${f} sur ${L.length}</small></span>${chev}</summary>${o ? V.map(p => `<button class="row ${record(p) >= 60 ? 'fait' : ''}" data-i="${CHAMP.indexOf(p)}">${box(record(p) >= 60)}<span>${p.t}<small>${p.w} – ${p.b}, ${p.y}${record(p) ? `. Record : ${record(p)} %` : ''}</small></span></button>`).join('') + (V.length < L.length ? `<button class="row" id="plus"><span></span><span><b>Voir les ${L.length} parties</b></span></button>` : '') : ''}</details>`; }).join('')}`;
  prof(n ? `Tu as joué <b>${n}</b> partie${n > 1 ? 's' : ''} sur ${CHAMP.length}. Choisis la suivante, et mets-toi à la place du champion.` : 'Mets-toi à la place d’un champion. Je te montre la position, tu cherches le coup, et je compare avec le sien. C’est l’un des meilleurs entraînements qui existent.', 'joie');
  ici(() => show('cours')); on('rep', () => deviner(c0)); on('plus', () => { tout = true; champions(); });
  app.querySelectorAll('details[data-g] summary').forEach(s => s.onclick = e => { e.preventDefault(); const k = +s.parentNode.dataset.g; ouvert = k === ouvert ? 9 : k; tout = false; const y = scrollY; champions(); scrollTo(0, y); });
  app.querySelectorAll('[data-i]').forEach(b => b.onclick = () => deviner(CHAMP[+b.dataset.i]));
}
const lecture = p => { EIN.tab = 'cours'; visionneuse(p.t, lire(p.m), p.n, `<b>${p.w}</b> contre <b>${p.b}</b>, ${p.y}. ${p.x.replace(/ ?À toi[^.?!]*[.?!]/g, '')} Avance coup par coup.`, '<button class="btn" id="dev">Deviner</button>', p.c); on('dev', () => deviner(p)); ici(champions); };

/* Première piste : elle oriente la recherche sans donner la pièce */
function piste(g, u) {
  const m = g.find(u), p = Math.abs(g.b[from(m)]), cap = g.b[to(m)], h = new Game(g.fen()); h.make(h.find(u)); const e = h.gen ? g.moves().filter(x => { g.make(x); const y = g.check(); g.undo(); return y; }).length : 0;
  if (h.over() === 'mat') return 'Cherche un échec dont le roi ne peut pas s’échapper.'; if (h.check()) return `Passe tes échecs en revue : tu en as <b>${e}</b>. L’un d’eux est très fort.`;
  if (cap) return 'Regarde toutes tes prises, même celles qui ont l’air folles.'; if (Chess.flag(m) === 2) return 'Avant d’attaquer, ton roi est-il à l’abri ?';
  if (p === 1) return 'Pas besoin d’une grosse pièce. Quel pion peut ouvrir une ligne, chasser une pièce ou gagner de l’espace ?'; if (p === 6) return 'Et si la pièce à améliorer était ton roi ?';
  return 'Ni échec ni prise ici : un coup calme. Quelle pièce travaille le moins, et quelle case rêverait-elle d’occuper ?';
}

function deviner(p) {
  const P = lire(p.m), N = P.u.length, nom = nomC(p), tot = Math.ceil((N - p.d) / 2), de = /^[AEIOUÉÈHY]/.test(nom) ? 'd’' : 'de ';
  let n = p.d, pts = 0, q = 0, aide = 0, etat = 'cherche'; const c0 = S.che; if (c0 && c0.i === p.i && c0.n > p.d && c0.n < N) { n = c0.n; pts = c0.p; q = c0.q; }
  EIN.tab = 'cours'; const el = ecran(p.t, `${bi('re', 'redo', 'Recommencer')}${bi('voirp', 'cours', 'Lire la partie')}<button class="btn" id="idee">Aide-moi</button><button class="btn alt" id="suiv">Montre</button>`, '<div class="pq" id="exp"></div><p class="info" id="sc"></p><div class="coups"></div>'), V = EIN.vue; ici(champions);
  let [g, m0] = pos(P, n); const B = new Board(el, { ori: p.c, can: t => t === p.c && etat === 'cherche', play, tap: suivre(() => etat === 'lu' || etat === 'fini') });
  const score = () => { $('#sc').innerHTML = `Coup <b>${Math.min(q + 1, tot)}</b> sur ${tot}. Points : <b>${pts}</b>${q ? ` sur ${q * 3}` : ''}${record(p) ? `. Record : ${record(p)} %` : ''}`; $('.coups').innerHTML = coupsHTML({ start: P.start, u: P.u.slice(0, n) }, n); $('.coups').scrollTop = 1e6; };
  const boutons = () => { const c = etat === 'cherche'; $('#idee').hidden = !c; $('#idee').textContent = aide ? `Aide ${Math.min(3, aide + 1)} sur 3` : 'Aide-moi'; const b = $('#suiv'); b.textContent = c ? 'Montre' : etat === 'fini' ? 'Une autre partie' : 'Continuer'; b.className = c ? 'btn alt' : 'btn'; b.disabled = etat === 'calcul'; };
  const demande = t => { aide = 0; etat = 'cherche'; B.marks = {}; $('#exp').innerHTML = ''; prof(t, 'pense'); boutons(); score(); };
  const debut = n === p.d; B.set(g, m0); demande(debut ? `<b>${p.w} – ${p.b}, ${p.y}.</b> ${p.x}` : `On reprend. À toi, avec les <b>${p.c > 0 ? 'Blancs' : 'Noirs'}</b> : que joue ${nom} ?`);
  if (debut) $('#exp').innerHTML = mots(`<p>Tu joues les <b>${p.c > 0 ? 'Blancs' : 'Noirs'}</b>, à la place ${de}${nom}. <b>Quel est ton coup ?</b></p>`);

  async function play(m) {
    const u = g.uci(m), but = P.u[n], f0 = g.fen(), sc = nc(g.san(g.find(but), 1)), su = nc(g.san(g.find(u), 1)), t = p.n[n + 1] || ''; etat = 'calcul'; boutons(); B.marks = {};
    if (u === but) { const gain = [3, 3, 2, 0][aide]; return reveler(f0, but, `<b>${gain === 3 ? pick([`Exactement comme ${nom} !`, `${cap0(mots(sc))}, c’est le coup ${de}${nom} !`, 'Le même coup que le champion !']) : 'Oui, c’est ce coup.'}</b> ${t}`, gain, '', 0); }
    B.set(g, m0); prof(`${cap0(mots(su))} ? Je compare avec le coup ${de}${nom}…`, 'pense');
    const h = new Game(f0); h.make(h.find(u)); const o = h.over(), a = await ask({ start: f0, u: [] }, { ms: 400, pv: 1 }), b = o ? null : await ask({ start: f0, u: [u] }, { ms: 450, pv: 1 }), c = await ask({ start: f0, u: [but] }, { ms: 450, pv: 1 }); if (V !== EIN.vue) return;
    const h2 = new Game(f0); h2.make(h2.find(but)); const vc = c.list[0] ? -c.list[0].v : h2.over() === 'mat' ? 30000 : 0, vu = b && b.list[0] ? -b.list[0].v : o === 'mat' ? 30000 : 0, v0 = Math.max(a.list[0] ? a.list[0].v : 0, vc, vu), du = perte(v0, vu), dc = perte(v0, vc);
    const [mot, gain] = du < dc - .05 ? [`<b>Bravo, ton coup est même plus fort !</b> ${nom} a joué ${sc}.`, 3] : du <= dc + .025 ? [`<b>Aussi bon !</b> ${nom} a choisi ${sc}.`, 2] : du <= dc + .08 ? [`<b>Jouable.</b> ${nom} a trouvé un peu mieux : ${sc}.`, 1] : [`<b>${nom} a joué ${sc}.</b>`, 0];
    let x = ''; if (gain < 2) { const y = b && b.list[0], l = y && (y.pv || [y.uci]), D = y ? defauts(new Game(f0), u, l, a.list[0].pv || [], v0, y.v, 1) : []; x = `<p><b>Et ${su} ?</b><br>${y ? SUITE.explique(f0, u, l, { c: p.c, vj: -y.v, b: a.list[0] ? a.list[0].pv : [], bv: v0, faute: 1, peut: 1 }) : SUITE.deux('la partie s’arrêterait là', '')}</p>`; }
    else { const R = raisons(new Game(f0), u, [u, ...(b && b.list[0] && b.list[0].pv || [])], vu, 1); if (R.length) x = `<p><b>Ton coup, ${su} :</b><br>${SUITE.explique(f0, u, b && b.list[0] && b.list[0].pv || [], { c: p.c, vj: vu, peut: 1 })}</p>`; }
    reveler(f0, but, `${mot} ${t}`, aide > 2 ? 0 : gain, x, 1, c.list[0] && c.list[0].pv, vc, b && b.list[0] ? { l: [u, ...(b.list[0].pv || [b.list[0].uci])], v: vu, faute: gain < 2, nom: su } : null);
  }
  /* Montre le coup du champion, l'explique, et attend qu'on touche pour continuer */
  async function reveler(f0, but, texte, gain, x, anim, pv, vc, mien) {
    pts += gain; q++; n++; S.che = { i: p.i, n: n + 1, p: pts, q }; if (gain > 1) auj().c = (auj().c || 0) + 1; save();
    const m = g.find(but); g = new Game(f0); g.make(m); m0 = m; B.marks = {}; B.set(g, m, anim); score(); prof(texte + (gain ? ` <b>+${gain}</b>` : ''), gain > 1 ? 'joie' : 'pense');
    etat = 'lu'; boutons(); const Z = $('#exp'); Z.innerHTML = mots(x || '');
    if (!pv && !g.over()) { const c = await ask({ start: f0, u: [but] }, { ms: 400, pv: 1 }); if (V !== EIN.vue || etat !== 'lu' || $('#exp') !== Z) return; pv = c.list[0] && c.list[0].pv; vc = c.list[0] ? -c.list[0].v : 0; }
    const g0 = new Game(f0), mx = p.f && p.f[n] && g0.fromSan(p.f[n]), cr = mx ? `<p><b>Avec le recul :</b> l’ordinateur préfère ${nc(g0.san(mx, 1))}. Même les champions se trompent, et l’idée reste à étudier.</p>` : ''; const h = new Game(f0), l = [but, ...(pv || [])], R = raisons(h, but, l, g.over() === 'mat' ? 30000 : vc || 0, 1);
    const LI = (h, u, l) => window.PHR && h ? PHR.parmi(h, [{ f: f0, u, l: l || [], c: p.c }]) : h || ''; Z.innerHTML = mots(LI(`<p><b>${cap0(mots(nc(h.san(h.find(but), 1))))} :</b><br>${SUITE.explique(f0, but, l.slice(1), { c: p.c, vj: g.over() === 'mat' ? 30000 : vc || 0, peut: 1 })}</p>`, but, l.slice(1))) + (mx ? mots(LI(cr, g0.uci(mx))) : '') + mots(mien ? LI(x, mien.l[0], mien.l.slice(1)) : x || '');
    const a0 = mien && [...Z.children].pop(); approfondir(Z, new Game(f0), but, { B, l, montrer: (l2, i) => { const y = new Game(f0); let w = 0; for (const u of l2.slice(0, i)) { w = y.find(u); if (!w) break; y.make(w); } B.marks = {}; B.set(y, w, 1); } }); if (a0) a0.after(SUITE.bouton(B, f0, mien.l, { c: p.c, faute: mien.faute, v: mien.v }, `La suite de${mots(' ' + mien.nom)}`)); if (window.VOIX) VOIX.lireAussi(Z);
  }
  function suite() {
    [g, m0] = pos(P, n); if (n >= N) return fin(); const r = g.find(P.u[n]), s = nc(g.san(r, 1)); g.make(r); n++; m0 = r; $('#exp').innerHTML = ''; const Z = document.createElement('div'); Z.className = 'pq'; Z.id = 'exp'; $('#exp').replaceWith(Z);
    B.set(g, r, 1); if (n >= N) return fin(); const t = p.n[n]; demande(`<b>${cap0(mots(s))}.</b> ${t ? t + ' ' : ''}${pick([`Que répond ${nom} ?`, 'À toi.', 'Et maintenant ?', `Que joue ${nom} ?`])}`);
  }
  function fin() {
    etat = 'fini'; const pc = Math.round(pts / (3 * q || 1) * 100), av = record(p); S.ch = S.ch || {}; S.ch[p.i] = Math.max(av, pc, 1); S.che = null; auj().p += 2; save(); score(); boutons(); B.marks = {};
    $('#sc').innerHTML = `Score : <b>${pc} %</b>${av ? `, ancien record ${av} %` : ''}. Le même coup rapporte 3 points, un coup aussi bon 2, un coup jouable 1.`;
    prof(`<b>${pts} points sur ${3 * q}, soit ${pc} %.</b> ${pc >= 80 ? `On dirait que tu lis dans les pensées ${de}${nom}.` : pc >= 60 ? 'Impressionnant. Tu penses déjà comme un joueur de tournoi.' : pc >= 40 ? 'Solide. Relis les coups que tu as manqués, puis rejoue la partie dans quelques jours.' : 'C’est une partie de champion : normal que ce soit difficile. Lis-la tranquillement, puis recommence.'}`, 'joie'); $('#exp').innerHTML = '';
  }
  on('idee', () => { if (etat !== 'cherche') return; const u = P.u[n], m = g.find(u); aide = Math.min(3, aide + 1); if (aide === 1) prof(`<b>Une piste.</b> ${piste(g, u)}`, 'pense'); else if (aide === 2) { B.marks = { s: { o: [[from(m), 1]], f: [], x: [], q: [] } }; B.draw(); prof(`<b>La pièce :</b> ${LE[Math.abs(g.b[from(m)])]} en ${name(from(m))}. Où l’envoyer ?`, 'pense'); } else { B.marks = { s: EIN.coupMontre(g, m, 1) }; B.draw(); prof(`<b>Le coup :</b> ${nc(g.san(m, 1))}. Joue-le, puis lis pourquoi.`, 'pense'); } boutons(); });
  on('voirp', () => lecture(p)); on('re', () => { S.che = null; save(); deviner(p); });
  $('#suiv').onclick = () => { if (etat === 'cherche') { etat = 'calcul'; const u = P.u[n]; return reveler(g.fen(), u, `<b>${nom} a joué ${nc(g.san(g.find(u), 1))}.</b> ${p.n[n + 1] || ''}`, 0, '', 1); } if (etat === 'lu') return suite(); if (etat === 'fini') { const L = CHAMP.filter(x => !record(x) && x !== p); deviner(L.find(x => x.g === p.g) || L[0] || pick(CHAMP)); } };
}
window.CHAMPIONS = { ecran: champions, deviner, lecture, record };
}
