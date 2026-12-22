/* Mes parties en ligne : Lichess et Chess.com. On donne son pseudo une fois, les parties arrivent toutes seules.
   Seul le pseudo est envoyé, et seulement à ces deux sites. Les parties y sont publiques. */
window.ENLIGNE = (() => {
  const { $, app, esc, S, save, on, prof, chev, dateFr } = EIN, { Game, START } = Chess, hote = location.hostname;
  const possible = hote === 'echecs.local' || /\.github\.io$|(^|\.)echestein\.(vercel\.app|fr)$/.test(hote) || hote === 'localhost' || hote === '127.0.0.1';
  const CLE = 'echecs-einstein-nouv', MAXI = 20, SITE = { l: 'Lichess', c: 'Chess.com' }; let N = { p: [], vu: {}, quand: 0, err: {} }; try { N = { ...N, ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch (e) {} // vu[site] = { nom, d } : jusqu'où on a déjà cherché
  const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(N)); } catch (e) {} };
  const nouvelles = () => possible ? N.p.filter(x => !(S.imp || {})[x.i]).sort((a, b) => b.d - a.d) : [];
  const pseu = () => S.pseu || {}, relie = () => possible && !!(pseu().l || pseu().c);

  async function lire(url, accept) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 25000);
    try { const r = await fetch(url, { headers: accept ? { Accept: accept } : {}, signal: c.signal, credentials: 'omit' }); if (!r.ok) { const e = Error('réponse ' + r.status); e.code = r.status; throw e; } return await r.text(); } finally { clearTimeout(t); }
  }
  const cadence = (base, inc) => base >= 86400 ? `${Math.round(base / 86400)} jour${base > 129600 ? 's' : ''} par coup` : (base < 60 ? `${base} s` : `${Math.round(base / 60)} min`) + (inc ? ` + ${inc} s` : '');
  const nomJ = j => j.user ? j.user.name + (j.rating ? ` (${j.rating})` : '') : j.aiLevel ? `Ordinateur, niveau ${j.aiLevel}` : 'Anonyme';
  /* Une partie Lichess (réponse JSON) → une partie de l'appli */
  function deLichess(o, nom) {
    if (!o || !o.id || !o.moves || !o.players || !['standard', 'fromPosition'].includes(o.variant) || ['created', 'started', 'aborted', 'noStart'].includes(o.status)) return null;
    const start = o.initialFen && o.initialFen !== 'startpos' ? o.initialFen : START, g = new Game(start), u = []; for (const x of o.moves.split(' ')) { const m = g.fromSan(x.replace(/[+#!?]/g, '')); if (!m) break; u.push(g.uci(m)); g.make(m); } if (u.length < 4) return null;
    const w = o.players.white || {}, b = o.players.black || {}, est = j => !!nom && !!j.user && j.user.name.toLowerCase() === nom.toLowerCase(), k = o.clock;
    return { i: 'l:' + o.id, d: o.lastMoveAt || o.createdAt, start, u, c: est(w) ? 1 : est(b) ? -1 : 0, w: nomJ(w), b: nomJ(b), res: o.winner === 'white' ? '1-0' : o.winner === 'black' ? '0-1' : '1/2', tps: (o.clocks || []).slice(0, u.length).map(x => Math.round(x / 10) / 10), inc: k ? k.increment : 0, cad: k ? cadence(k.initial, k.increment) : o.daysPerTurn ? cadence(o.daysPerTurn * 86400) : '' };
  }
  function deChesscom(o, nom) {
    if (!o || o.rules !== 'chess' || !o.pgn || !o.white || !o.black) return null; const x = ANALYSE.lirePGN(o.pgn)[0]; if (!x || x.err || x.u.length < 4) return null; const t = String(o.time_control || ''), m = t.match(/^(?:1\/)?(\d+)(?:\+(\d+))?$/), id = o.uuid || (String(o.url || '').match(/(\d{5,})\/?$/) || [])[1]; if (!id) return null;
    const est = j => String(j.username || '').toLowerCase() === nom.toLowerCase(), nm = j => `${j.username} (${j.rating})`;
    return { i: 'c:' + id, d: (o.end_time || 0) * 1000, start: x.start, u: x.u, c: est(o.white) ? 1 : est(o.black) ? -1 : 0, w: nm(o.white), b: nm(o.black), res: x.res, tps: x.tps, inc: m && m[2] ? +m[2] : 0, cad: m ? cadence(+m[1], +m[2] || 0) : '', url: String(o.url || '') };
  }
  const accepte = x => x && x.c && !(S.imp || {})[x.i] && !N.p.some(y => y.i === x.i);
  async function lichess(nom) {
    const v = N.vu.l && N.vu.l.nom === nom ? N.vu.l.d : 0, t = await lire(`https://lichess.org/api/games/user/${encodeURIComponent(nom)}?max=${MAXI}&clocks=true&perfType=ultraBullet,bullet,blitz,rapid,classical,correspondence${v ? '&since=' + (v + 1) : ''}`, 'application/x-ndjson'); let n = 0, d = v;
    for (const l of t.split('\n')) if (l.trim()) { let o; try { o = JSON.parse(l); } catch (e) { continue; } d = Math.max(d, o.createdAt || 0); const x = deLichess(o, nom); if (accepte(x)) { N.p.push(x); n++; } } N.vu.l = { nom, d }; return n;
  }
  const mois = async nom => { const J = JSON.parse(await lire(`https://api.chess.com/pub/player/${encodeURIComponent(nom.toLowerCase())}/games/archives`)); return (J.archives || []).map(x => (String(x).match(/\/(\d{4}\/\d{2})$/) || [])[1]).filter(Boolean).slice(-3).reverse(); };
  const duMois = async (nom, m) => (JSON.parse(await lire(`https://api.chess.com/pub/player/${encodeURIComponent(nom.toLowerCase())}/games/${m}`)).games || []).reverse();
  async function chesscom(nom) {
    const v = N.vu.c && N.vu.c.nom === nom ? N.vu.c.d : 0; let n = 0, d = v, tot = 0; for (const m of await mois(nom)) { let vieux = false; for (const o of await duMois(nom, m)) { const e = (o.end_time || 0) * 1000; if (e <= v || tot >= MAXI) { vieux = true; break; } tot++; d = Math.max(d, e); const x = deChesscom(o, nom); if (accepte(x)) { N.p.push(x); n++; } } if (vieux) break; } N.vu.c = { nom, d }; return n;
  }
  let en = null;
  function chercher(force) { // au plus toutes les 10 minutes, sauf demande
    if (en) return en; const P = pseu(); if (!relie() || (!force && Date.now() - N.quand < 6e5)) return Promise.resolve(0);
    en = (async () => { let n = 0; const err = {}; for (const [k, f] of [['l', lichess], ['c', chesscom]]) if (P[k]) try { n += await f(P[k]); } catch (e) { err[k] = e.code === 404 ? 'inconnu' : e.code === 429 ? 'pause' : e.code ? 'muet' : 'reseau'; } N.err = err; if (Object.keys(err).length < (P.l ? 1 : 0) + (P.c ? 1 : 0)) N.quand = Date.now(); const T = N.p.filter(x => !(S.imp || {})[x.i]).sort((a, b) => b.d - a.d); N.p = ['l', 'c'].flatMap(k => T.filter(x => x.i[0] === k).slice(0, MAXI)); garder(); en = null; if (n) rafraichir(); return n; })(); return en;
  }
  const ERR = { inconnu: k => `Je ne trouve pas ce pseudo sur ${SITE[k]}. Vérifie-le.`, pause: k => `${SITE[k]} me demande de patienter une minute.`, muet: k => `${SITE[k]} ne répond pas. Je réessaierai.`, reseau: () => 'Pas de connexion pour l’instant. Je réessaierai.' };
  const soucis = () => [...new Set(Object.entries(N.err || {}).filter(([k]) => pseu()[k]).map(([k, e]) => ERR[e] ? ERR[e](k) : '').filter(Boolean))];
  function rafraichir() { if ($('#nouv')) return ARCHIVES.ecran(); if (window.APPAREILS) APPAREILS.montrer(); }

  /* Une partie donnée par son lien */
  async function parLien(t) {
    let m = t.match(/^https?:\/\/(?:www\.)?lichess\.org\/(?:game\/export\/|embed\/)?([A-Za-z0-9]{8})(?:[A-Za-z0-9]{4})?(?:[/?#].*)?$/); if (m) { let o; try { o = JSON.parse(await lire(`https://lichess.org/game/export/${m[1]}?clocks=true`, 'application/json')); } catch (e) { throw Error(e.code === 404 ? 'Je ne trouve pas cette partie sur Lichess. Vérifie le lien.' : e.code ? 'Lichess ne répond pas. Réessaie dans un instant.' : 'Pas de connexion Internet. Vérifie-la et réessaie, ou colle le texte des coups.'); } const x = deLichess(o, pseu().l); if (!x) throw Error('Cette partie n’est pas finie, ou ce n’est pas une partie d’échecs classique.'); return x; }
    m = t.match(/^https?:\/\/(?:www\.)?chess\.com\/.*?(\d{6,})(?:[/?#].*)?$/); if (m) { const nom = pseu().c; if (!nom) throw Error('Pour Chess.com, donne d’abord ton pseudo dans « Mes parties » : tes parties arriveront toutes seules.'); try { for (const k of await mois(nom)) for (const o of await duMois(nom, k)) if (String(o.url || '').endsWith('/' + m[1])) { const x = deChesscom(o, nom); if (x) return x; } } catch (e) { throw Error(e.code ? 'Chess.com ne répond pas. Réessaie dans un instant.' : 'Pas de connexion Internet. Vérifie-la et réessaie, ou colle le texte des coups.'); } throw Error('Je ne trouve pas cette partie parmi tes parties récentes sur Chess.com. Colle plutôt le texte des coups.'); }
    throw Error('Je ne reconnais pas ce lien. Il me faut un lien de partie Lichess ou Chess.com, ou le texte des coups.');
  }

  /* ---------- Dans « Mes parties » ---------- */
  const partieDe = x => ({ start: x.start, u: x.u, c: x.c || 1, obs: !x.c, noms: [x.w, x.b], res: x.res, tps: x.tps, inc: x.inc, src: x.i[0] === 'l' ? 'lichess' : 'chesscom', idl: x.i, j: jourDe(x.d) });
  const jourDe = d => { const t = new Date(d); return Math.floor((d - t.getTimezoneOffset() * 6e4) / 864e5); };
  let tout = false;
  const boite = () => { const L = nouvelles(); return !L.length ? '' : `<h3 style="margin:14px 0 8px">Arrivées de ${[...new Set(L.map(x => SITE[x.i[0]]))].join(' et de ')}</h3><div class="boite">${L.slice(0, tout ? 99 : 4).map(x => { const g = x.res === (x.c > 0 ? '1-0' : '0-1'), n = x.res === '1/2'; return `<button class="lp" data-nv="${x.i}"><i class="res ${n ? 'rn' : g ? 'rg' : 'rp'}">${n ? '½' : g ? '1' : '0'}</i><span>${esc(x.c > 0 ? x.b : x.w)}<small>${[dateFr(jourDe(x.d)), x.cad, 'à analyser'].filter(Boolean).join(', ')}</small></span></button>`; }).join('')}</div><div class="duo" style="margin:10px 0 18px">${L.length > 1 ? `<button class="btn" id="nvt">${L.length > 5 ? 'Analyser les 5 dernières' : `Analyser les ${L.length}`}</button>` : ''}${L.length > 4 && !tout ? `<button class="btn alt" id="nvp">Voir les ${L.length}</button>` : ''}</div>`; };
  const compte = () => { const P = pseu(), noms = ['l', 'c'].filter(k => P[k]).map(k => `${SITE[k]} : ${esc(P[k])}`), er = soucis(); return !possible ? '' : `<details id="nouv" ${relie() && !er.length ? '' : 'open'} style="max-width:560px;margin-top:12px"><summary><span><h3>Lichess et Chess.com</h3><small>${noms.join(', ') || 'Mes parties arrivent toutes seules'}</small></span>${chev}</summary><div class="cpte"><p class="info">Donne ton pseudo une fois. Tes parties arrivent ensuite sans rien faire. Jamais de mot de passe.</p><label for="psl">Mon pseudo Lichess</label><input type="text" id="psl" class="champ" maxlength="30" autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(P.l || '')}"><label for="psc">Mon pseudo Chess.com</label><input type="text" id="psc" class="champ" maxlength="30" autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(P.c || '')}"><button class="btn ${relie() ? 'alt' : ''}" id="pss" style="width:100%;margin-top:14px">${relie() ? 'Chercher maintenant' : 'Chercher mes parties'}</button><p class="info" id="psm" aria-live="polite" style="margin-top:8px">${er.join(' ')}</p></div></details>`; };
  function brancher() { // après l'affichage de « Mes parties »
    app.querySelectorAll('[data-nv]').forEach(b => b.onclick = () => { const x = N.p.find(y => y.i === b.dataset.nv); if (x) ANALYSE.lancer(partieDe(x), () => ARCHIVES.ecran()); }); on('nvp', () => { tout = true; ARCHIVES.ecran(); }); on('nvt', () => ANALYSE.serie(nouvelles().slice(0, 5).map(partieDe)));
    const dit = t => { const e = $('#psm'); if (e) e.textContent = t; }; const go = async () => {
      const net = z => z.value.trim().replace(/^@|^https?:\/\/\S*\/(?=[^/]+\/?$)|\/$/g, '').slice(0, 30), l = net($('#psl')), c = net($('#psc')); if (!l && !c && !relie()) return dit('Écris au moins un pseudo.'); if ([l, c].some(x => x && !/^[\w-]{2,30}$/.test(x))) return dit('Un pseudo ne contient que des lettres, des chiffres, « - » et « _ ».');
      const P = pseu(); if (l !== (P.l || '') || c !== (P.c || '')) { if (l !== (P.l || '')) { N.p = N.p.filter(x => x.i[0] !== 'l'); delete N.vu.l; } if (c !== (P.c || '')) { N.p = N.p.filter(x => x.i[0] !== 'c'); delete N.vu.c; } S.pseu = { l, c }; save(); garder(); } if (!l && !c) return ARCHIVES.ecran('C’est noté : je ne cherche plus tes parties en ligne.');
      $('#pss').disabled = true; dit('Je cherche tes parties…'); const V = EIN.vue, n = await chercher(true); if (V !== EIN.vue) return; const er = soucis(); if (er.length && !n) { $('#pss').disabled = false; return dit(er.join(' ')); } ARCHIVES.ecran(n ? `<b>${n}</b> partie${n > 1 ? 's sont arrivées. Touche-en une' : ' est arrivée. Touche-la'} : je l’analyse et je te l’explique.` : nouvelles().length ? 'Rien de plus pour l’instant. Il t’en reste à analyser juste en dessous.' : 'Aucune nouvelle partie. Dès que tu en joues une, elle arrive ici.');
    }; on('pss', go); for (const id of ['#psl', '#psc']) { const z = $(id); if (z) z.onkeydown = e => { if (e.key === 'Enter') go(); }; }
  }
  const faite = i => { (S.imp = S.imp || {})[i] = 1; N.p = N.p.filter(x => x.i !== i); garder(); };
  function demarrer() { if (!possible) return; setTimeout(() => chercher(), 2500); document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(() => chercher(), 1500); }); }
  return { possible, relie, nouvelles, chercher, parLien, partieDe, boite, compte, brancher, faite, demarrer, deLichess, deChesscom, get etat() { return N; } };
})();
