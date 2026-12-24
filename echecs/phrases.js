/* Toucher une phrase d'Einstein : l'échiquier n'allume que ce qu'elle dit. Vert : tes pièces ; corail : les siennes ; orange : attaque ; bleu : protège.
   t(texte, k) prépare un texte ; k : { f: la position avant le coup, u: le coup dont on parle ('' si l'on parle de la position), l: la suite connue après lui, b: la meilleure suite, quand ce coup n'est pas le bon, c: le camp de celui qui lit, sol: un coup à ne pas dévoiler, pos: montrer la position d'avant le coup } */
window.PHR = (() => {
const { Game, from, to, name } = Chess, { $, S } = EIN, K = new Map(); let no = 0, vif = null;
const MIEUX = /^il (?:valait mieux|y avait (?:bien )?mieux)/i, nu = h => String(h).replace(/<svg[^]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim(), lettre = s => /[a-zà-ÿ]{3}/i.test(s);

/* Cette phrase raconte-t-elle le coup lui-même ? « il place ton cavalier en e5 », « ton fou recule », « il sort une nouvelle pièce », « et prend le centre » */
const BOUGE = '(?:place|met|mets|amène|pose|joue|joues|avance|avances|pousse|pousses|sort|sors|va|vas|vient|viens|arrive|entre|occupe|s’installe|installe|recule|recules|revient|reviens|retourne|saute|développe|prend|prends|reprend|reprends|capture|mange|échange|roque|roques|quitte|quittes|part|s’écarte|écarte|se place|se retire|retire|replace|ramène|approche|fuit|sacrifie|gagne|gagnes|élimine|donne(?!\\s+(?:un )?échec)|donnes(?!\\s+(?:un )?échec))';
const DEBUT = new RegExp(`^(?:et |puis |ensuite,? |ici,? |maintenant,? )?(?:(?:il|elle|tu|ce coup|cette prise|(?:ton|ta|son|sa|ce|cette|le|la|un|une) (?:petit |grand )?(?:pion|cavalier|fou|tour|dame|roi|pièce)(?: [a-h][1-8])?),? )?(?:le |la |te |se |s’|y )?${BOUGE}(?![\\wÀ-ÿ])`, 'i'), LOIN = /(?:^|\s)(?:ensuite|puis|s’il|si tu|en \d+ coups?|dans (?:un|deux|trois|\d+) coups?|au coup suivant|plus tard|pourras?|peut|peux)(?=[\s,])/i, PRISE = /(?:^|[\s,])(?:prends?|reprends?|gagnes?|captures?|manges?|élimine|récupère|échange|en prenant|en reprenant)(?=\s)/i;
const raconte = (t, m, z) => { let loin = false; for (const p of t.split(/\s*[,;:]\s+|\s+(?=et\s)/)) { if (LOIN.test(p)) loin = true; if (!loin && DEBUT.test(p) && !/^\S+ (?:ne |n’)/.test(p)) return true; } return !LOIN.test(t) && new RegExp(`(?:\\ben |\\bla case )${name(z)}(?![\\wÀ-ÿ])`).test(t.split(/[.;:]/)[0]); };
/* ---------- Ce que dit une phrase, dans la position dont elle parle ---------- */
function dessin(k, s) {
  const mieux = k.b && k.b[0] && MIEUX.test(nu(s).replace(/^Pourquoi\s*:\s*/, '')); if (mieux) k = { ...k, u: k.b[0], l: k.b.slice(1), pos: 1 }; // « il valait mieux… » : un autre coup, dans la même position
  const g = new Game(k.f), m = k.u ? g.find(k.u) : 0; if (k.u && !m) return null; const t = EIN.mots(nu(s)).replace(/\u00a0/g, ' ').replace(/^(?:Pourquoi|Conséquence|Son idée|Le danger|L’idée|À savoir|À retenir|Ton plan|Nouveau plan|D’abord)[^:.]{0,24}:\s*/, '').replace(mieux ? /^il (?:valait (?:bien )?mieux|y avait (?:bien )?mieux)\s*:?\s*/i : /^$/, ''); if (!lettre(t)) return null;
  const T = new Game(k.f); if (m) T.make(T.find(k.u)); const R = SIGNES.lire(g, m, t, k.c, { l: k.l, autre: mieux }), z = m ? to(m) : -1, w = m ? g.t * k.c : 0;
  if (mieux) { const r = t.match(/: (?:son|sa|ton|ta) (?:pion|cavalier|fou|tour|dame|roi) ([a-h][1-8]) l’attaque/), a = r ? Chess.sqOf(r[1]) : -1; if (a >= 0 && SIGNES.voit(g, a, from(m)) === 1) R.f.push([a, from(m), Math.sign(g.b[a]) * k.c, 0, 'att']); }
  if (m) { const p = g.b[z] || (Chess.flag(m) === 1 ? -g.t : 0); if (p && PRISE.test(t)) R.v = [z, p]; }
  if (k.sol) R.f = R.f.filter(x => name(x[0]) + name(x[1]) !== k.sol.slice(0, 4)); const rien = !R.o.length && !R.f.length && !R.x.length && !R.q.length;
  if (m && T.b[z]) { // la pièce qui vient de jouer : entourée quand c'est elle qui agit
    const e0 = (R.e || []).find(x => x.p), autre = e0 && e0.i < 6 && e0.s >= 0 && e0.s !== z, sujet = mieux || !autre && /^(?:l’erreur ?! ?)?(?:mais |et |ensuite,? )?(?:ce|cet|cette|ton|ta|son|sa|le|la|un|une|il|elle|tu (?:prends|reprends|gagnes|menaces|attaques|donnes|forces|ouvres)|(?:écarte|sauve|recule|retire|replace) (?:ton|ta|son|sa))\s/i.test(t) || R.f.some(x => x[0] === z);
    const elle = (R.e || []).some(x => x.z) || /^(?:met|active|prend|gagne|installe|donne|occupe|pénètre|entre|pare|s’installe|sort|échange|reprend|force|fait|retire|libère|vise|contrôle|approche|cloue|enfile|démasque|protège|attaque)(?![\wÀ-ÿ])/i.test(t); if (rien && !sujet && !elle) return null; if ((sujet || elle) && !R.o.some(x => x[0] === z)) R.o.push([z, w]); if (rien || raconte(t, z)) { R.f.unshift([from(m), z, w, 0, 'coup']); if (!R.o.some(x => x[0] === z)) R.o.push([z, w]); } // « ton fou recule » : le coup lui-même
  } else if (rien) return null;
  return { R, T, g, m, k };
}
/* La phrase parle d'une position ; l'échiquier en montre peut-être une autre (avant le coup, ou après la réponse) : chaque pièce est retrouvée là où elle est */
function adapter({ R, T, g, m, k }, V) {
  if (pareilles(T, V)) return R; const avant = !!m && pareilles(g, V), z = m ? to(m) : -1;
  const ou = q => { const p = T.b[q]; if (!p || V.b[q] === p) return q; if (avant && q === z) return from(m); for (let s = 0; s < 120; s++) if (!(s & 136) && V.b[s] === p && T.b[s] !== p) return s; return -1; };
  const o = R.o.map(([q, c]) => [ou(q), c]).filter(x => x[0] >= 0), f = R.f.map(([a, b, c, p, t]) => [avant && a === z ? z : ou(a), T.b[b] ? ou(b) : b, c, p, t]).filter(x => x[0] >= 0 && x[1] >= 0 && x[0] !== x[1]), q = R.q.slice();
  if (avant) { const w = g.t * k.c; if (!f.some(x => x[0] === from(m) && x[1] === z)) f.unshift([from(m), z, w, 0, 'coup']); if (!q.some(x => x[0] === z)) q.push([from(m), w], [z, w]); if (V.b[z] && !o.some(x => x[0] === z)) o.push([z, -w]); } /* et la pièce qu'il prend */
  return { o, f, x: R.x, q, v: R.v && !avant && V.b[R.v[0]] === T.b[R.v[0]] ? R.v : null };
}

/* ---------- Dans le texte ---------- */
const COUPE = /((?:(?<=[.!?…])|(?<=[.!?…]<\/b>)|(?<=[.!?…]<\/span>))\s+|<br\s*\/?>|<\/?(?:p|li|ol|h4|div)[^>]*>|\s;\s)/;
function t(h, k) {
  if (!h || !k || !k.f || !window.SIGNES) return h || ''; const id = ++no; K.set(id, k); if (K.size > 500) K.delete(K.keys().next().value);
  return String(h).split(COUPE).map(s => { if (!s || COUPE.test(s) && !lettre(nu(s)) || /<button|class="phz"/.test(s)) return s || ''; const ou = (s.match(/<[a-z][^>]*[^/]>|<[a-z]>/gi) || []).length, fe = (s.match(/<\/[a-z]+>/gi) || []).length; if (ou !== fe) return s; let d = null; try { d = dessin(k, s); } catch (e) {} return d ? `<span class="phz" role="button" tabindex="0" data-p="${id}">${s}</span>` : s; }).join('');
}
/* Les mots ont les couleurs de l'échiquier : tes pièces en vert, les siennes en corail, ce qui attaque en orange, ce qui protège en bleu */
const MOTS = /(<svg[^]*?<\/svg>|<[^>]+>)|(?<![\wÀ-ÿ’'-])(ton|ta|tes|son|sa|ses)((?:\s|\u00a0)+(?:(?:petit|bon|bonne|mauvais|autre|autres|deux|deuxième|beau|grand|vrai|dernier|dernière)(?:\s|\u00a0)+)*(?:pions?|cavaliers?|fous?|tours?|dames?|roi)(?![\wÀ-ÿ])(?:(?:\s|\u00a0)+[a-h][1-8](?![\wÀ-ÿ]))?)|(?<![\wÀ-ÿ’'-])(?:([dsltn]’)?((?:attaqu|menac|contrôl|surveill|vis(?=e(?:nt|r|ra|z)?(?![\wÀ-ÿ])|ant|ait|ée?s?(?![\wÀ-ÿ])))[a-zà-ÿ]*)|([dsltn]’)?((?:protèg|protég|défend|soutien[st]|soutienn|souten[ui]|(?<!(?:^|[\s\u00a0’])(?:ai|as|a|avons|avez|ont)[\s\u00a0])gardée?s?(?![\wÀ-ÿ])|protection)[a-zà-ÿ]*))(?![\wÀ-ÿ])/gi;
const couleurs = h => String(h).replace(MOTS, (m, b, p, r, ea, at, ed, de) => b ? m : p ? `<span class="${/^t/i.test(p) ? 'tpc' : 'spc'}">${p}${r}</span>` : at ? `${ea || ''}<span class="atc">${at}</span>` : `${ed || ''}<span class="prc">${de}</span>`);

/* ---------- Toucher ---------- */
const plateau = () => ($('#ech') || {}).board, pareilles = (a, b) => { for (let s = 0; s < 120; s++) if (!(s & 136) && a.b[s] !== b.b[s]) return false; return true; };
let interne = 0; const poser = (B, g, m) => { interne++; try { B.set(g, 0); B.lastm = m || 0; B.draw(); } finally { interne--; } };
/* L'échiquier change tout seul (un coup vient d'être joué) : la phrase touchée s'éteint. Si c'est Einstein qui parle, elle se redessine sur la nouvelle position */
/* Un coup vient d'être joué : on le laisse voir, avec sa flèche, avant de montrer l'image d'une phrase */
let joue0 = -1e9, relai = 0; function bientot(el) { clearTimeout(relai); const r = 1500 - (performance.now() - joue0); if (r < 40) return montrer(el, 1); if (vif && vif.auto) tout(); const va = () => { if (vif || !parlant || libre || cours !== el || !el.isConnected) return; if (document.querySelector('.ech .plus')) return relai = setTimeout(va, 200); montrer(el, 1); }; relai = setTimeout(va, r); } // le « −3 » a fini de s'envoler
let ecl = 0, libre = 0, parlant = 0, cours = null; // libre : on a touché l'échiquier, il ne bouge plus tout seul jusqu'à la bulle suivante ; cours : la phrase qu'Einstein est en train de dire
{ const Q = EIN.Board.prototype, set0 = Q.set; Q.set = function (...a) { const v = vif && vif.B === this && !interne ? vif : null; if (v) fermer(0); const r = set0.apply(this, a); if (a[1] && !interne) joue0 = performance.now(); if (v && v.auto) requestAnimationFrame(() => { if (!vif && parlant && !libre && cours === v.el && v.el.isConnected) bientot(v.el); }); return r; }; }
function etiquette(B, t) { const a = $('.phpos'); if (a) a.remove(); if (!t) return; const e = document.createElement('b'), r = B.el.getBoundingClientRect(); e.className = 'phpos'; e.textContent = t; e.style.left = r.left + r.width / 2 + 'px'; e.style.top = Math.min(innerHeight - 29, r.bottom - 7) + 'px'; document.body.append(e); } // à cheval sur le bord de l'échiquier, sans cacher de pièce
function fermer(revenir) {
  if (!vif) return; const { el, B, av, d, mk, k0 } = vif; vif = null; el.classList.remove('on'); etiquette(B, ''); if (mk.k !== k0) av.k = mk.k; if (B.marks === mk) B.marks = av;
  if (revenir && B.el.isConnected) { if (d) poser(B, d[0], d[1]); else B.draw(); }
}
const tout = () => fermer(1); // on revoit tout
/* Une phrase montre un autre moment de la partie ? Le premier toucher sur l'échiquier ramène à la partie, sans rien jouer */
const retour = B => { ecl++; if (parlant) libre = 1; if (!vif || vif.B !== B) return false; if (vif.auto) { const d = vif.d; tout(); return !!d && document.body.classList.contains('pause'); } if (!vif.d) return false; tout(); return true; };
/* Pendant qu'il parle, on reste sur la partie si tout ce que dit la phrase s'y voit encore tel quel. Sinon (sa réponse a pris ou déplacé une de ces pièces), l'échiquier montre le moment dont elle parle, puis revient tout seul */
const entre = (a, z) => { const x = (z & 7) - (a & 7), y = (z >> 4) - (a >> 4), L = []; if (a === z || x && y && Math.abs(x) !== Math.abs(y)) return L; const d = Math.sign(x) + 16 * Math.sign(y); for (let q = a + d; q !== z; q += d) L.push(q); return L; };
const reste = (d, V) => [...d.R.o.map(x => x[0]), ...d.R.f.flatMap(x => [x[0], x[1], ...entre(x[0], x[1])])].every(q => V.b[q] === d.T.b[q]);
function enVue(el) { const z = el.closest('.bas'); if (!z || z.scrollHeight < z.clientHeight + 4) return; const r = el.getBoundingClientRect(), b = z.getBoundingClientRect(); if (r.top < b.top + 6 || r.bottom > b.bottom - 6) z.scrollTo({ top: z.scrollTop + r.top - b.top - Math.max(8, (b.height - r.height) / 3), behavior: 'smooth' }); }
function montrer(el, auto) { // auto : c'est Einstein qui parle
  let k = K.get(+el.dataset.p); const B = plateau(); if (!k || !B) return; if (vif && vif.el === el) { if (auto) return; libre = 1; if (!vif.auto) return tout(); vif.auto = 0; return; } if (!auto) libre = 1; let d = null; try { d = dessin(k, el.textContent); } catch (e) {} if (!d) return auto && vif ? tout() : undefined; k = d.k;
  const d0 = vif && vif.B === B ? vif.d : null, ici = d0 ? d0[0] : B.g, lm = d0 ? d0[1] : B.lastm; if (vif) fermer(0); const av = B.marks, avant = !!d.m && pareilles(d.g, ici), loin = k.pos ? !pareilles(d.g, ici) : !avant && !pareilles(d.T, ici), ici2 = auto && loin && !k.pos && reste(d, ici), autre = loin && !ici2; let pos = null; el.classList.add('on');
  if (autre) { pos = [ici, lm]; B.marks = {}; poser(B, k.pos ? new Game(k.f) : new Game(d.T.fen()), k.pos ? 0 : d.m); } else if (d0) { B.marks = {}; poser(B, d0[0], d0[1]); }
  const k0 = pos ? null : av.k, s1 = ici2 && k.pos ? null : adapter(d, B.g), mk = s1 && s1.o.length + s1.f.length + s1.x.length + s1.q.length ? { k: k0, s: s1 } : av; B.marks = mk; vif = { el, B, av, d: pos, mk, k0, auto: !!auto, t0: performance.now() }; if (mk !== av || d0) B.draw(); if (auto) enVue(el); if (auto && pos && !(window.VOIX && VOIX.on && VOIX.suit)) { const v = vif; setTimeout(() => { if (vif === v && v.auto) tout(); }, 7000); } if (pos) etiquette(B, `${k.pos ? 'Avant ce coup' : d.m ? 'Juste après ce coup' : 'La position dont je parle'} · touche pour revenir`);
  if (!auto && (S.phn || 0) < 9) { S.phn = 9; EIN.save(1); const a = $('.asph'); if (a) a.remove(); }
}
document.addEventListener('click', e => { if (vif && !e.target.closest('.phz') && (vif.d || e.target.closest('button,a'))) tout(); }, true); // un bouton touché : tout revient d'abord comme avant
const toucher = el => { montrer(el); if (vif && vif.el === el && window.VOIX && VOIX.redire) VOIX.redire(el); };
document.addEventListener('click', e => { const el = e.target.closest(".phz"); if (el && !e.target.closest('button,a')) toucher(el); });
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains("phz")) { e.preventDefault(); toucher(e.target); } });
/* ---------- Einstein parle : l'échiquier suit sa voix, phrase par phrase ---------- */
let lu = null; const marque = b => { if (lu === b) return; if (lu) lu.classList.remove('lu'); lu = b; if (b) b.classList.add('lu'); };
function suivre(el, bl) { if (window.PAGES) PAGES.vers(el); cours = el && el.isConnected ? el : null; if (!parlant) return; marque(!cours && bl && bl.isConnected ? bl : null); if (lu) enVue(lu); if (libre || vif && !vif.auto) return; if (cours) bientot(cours); else if (vif) tout(); }
const debut = () => { parlant = 1; libre = 0; cours = null; marque(null); }, fin = () => { parlant = 0; cours = null; marque(null); if (vif && vif.auto) tout(); };
/* Une faute, sans la voix : dès que c'est à moi de jouer, l'échiquier revient trois secondes sur la position d'avant et montre le bon coup. Un toucher ramène à la partie */
const occupe = () => window.SUITE && SUITE.en || window.QUEST && QUEST.en || window.IDEE && IDEE.en || document.hidden || document.querySelector('.lex,.surp');
function eclair(p) {
  const no = ++ecl; if (window.VOIX && VOIX.on && VOIX.suit) return; const el = [...p.querySelectorAll('.phz')].find(e => { const k = K.get(+e.dataset.p); return k && k.b && k.b[0] && MIEUX.test(nu(e.innerHTML)); }); if (!el) return; let n = 0;
  const bon = () => no === ecl && el.isConnected && !vif && !occupe(), pret = () => { const B = plateau(); if (!B || B.attente && B.attente() > 0 || document.querySelector('.ech .plus')) return false; if (document.body.classList.contains('pause')) return true; try { return !!B.o.can(B.g.t); } catch (e) { return true; } };
  const essai = () => { if (vif && vif.auto && vif.el !== el && no === ecl && !libre) { /* une phrase est montrée toute seule : on lui laisse six secondes */ if (performance.now() - vif.t0 < 6000) return setTimeout(essai, 250); tout(); } if (!bon() || ++n > 60) return; if (!pret()) return setTimeout(essai, 250); setTimeout(() => { if (!bon() || !pret()) return; montrer(el, 1); const v = vif; if (v && v.el === el) setTimeout(() => { if (vif === v && v.auto) tout(); }, 4200); }, 650); }; setTimeout(essai, 700);
}
/* Un coup à jouer est montré : ce que dit la première phrase se dessine avec lui */
function joindre(p) { const B = plateau(), s = B && B.marks && B.marks.s, el = s && s.montre && !vif && p.querySelector('.phz'); if (!el) return; let d = null; try { d = dessin(K.get(+el.dataset.p), el.textContent); } catch (e) {} if (!d || !d.m || d.k.pos || !pareilles(d.g, B.g) || !s.f.some(f => f[0] === from(d.m) && f[1] === to(d.m))) return; const a = adapter(d, B.g); if (a.f.length < 6) { B.marks = { ...B.marks, s: a }; B.draw(); } }
/* Une nouvelle bulle : on oublie la phrase touchée. Les premières fois, une ligne dit que l'on peut toucher */
function bulle() { if (vif && !vif.el.isConnected) tout(); const p = $('.prof'); if (p) joindre(p); if (p && !(window.PAGES && PAGES.en)) eclair(p); if (!p || (S.phn || 0) > 5 || !p.querySelector(".phz")) return; S.phn = (S.phn || 0) + 1; const a = document.createElement('small'); a.className = 'asph'; a.textContent = 'Touche une phrase : l’échiquier te la montre.'; p.querySelector('.bulle').append(a); }
return { t, couleurs, bulle, eclair, dessin, adapter, tout, retour, montrer, suivre, debut, fin, get en() { return vif; } };
})();
