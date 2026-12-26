/* Einstein lit ses explications à voix haute : avec sa propre voix (gustave.js) une fois qu'elle est téléchargée, sinon avec celle de l'appareil.
   Dans l'appli Android, c'est la coque qui prête la voix de l'appareil (COQUE) ; sur ordi, c'est le navigateur. Le réglage reste propre à chaque appareil. */
window.VOIX = (() => {
  const C = window.COQUE && window.COQUE.dire ? window.COQUE : null, W = !C && window.speechSynthesis && window.SpeechSynthesisUtterance ? window.speechSynthesis : null, CLE = 'echestein-voix', G = window.GUSTAVE && GUSTAVE.possible ? GUSTAVE : null, VRAIE = '*'; // VRAIE : la voix d'Einstein
  let R = { on: 0, nom: '', lent: 0, acc: 1 }, /* acc : son accent, 0 léger, 1 marqué, 2 très marqué */ der = null, tm = 0, no = 0; try { R = { ...R, ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch (e) {}
  const lus = new Set(), garder = () => { try { localStorage.setItem(CLE, JSON.stringify(R)); } catch (e) {} };

  /* ---------- Du texte affiché au texte dit ---------- */
  const LET = { a: 'a', b: 'bé', c: 'cé', d: 'dé', e: 'e', f: 'effe', g: 'gé', h: 'ache' };
  function texte(h, brut, marques) { // marques : un signe invisible au début et à la fin de chaque phrase que l'échiquier sait montrer
    const si = sienne(), LL = si ? SIEN : LET; let t = brut ? String(h) : EIN.mots(String(h).replace(/<div class="dj"><small>[^]*?<\/div>/, ''), 1); const z = document.createElement('textarea'); if (si) t = signes(t);
    if (marques && t.includes('phz')) { const d = document.createElement('div'); d.innerHTML = t; d.querySelectorAll('.phz').forEach((e, i) => { e.prepend(String.fromCharCode(0xE000 + +(e.dataset.v || i))); e.append('\uF8FF'); }); d.querySelectorAll('[data-b]').forEach(e => e.prepend(String.fromCharCode(0xF000 + +e.dataset.b))); t = d.innerHTML; }
    t = t.replace(/<button[^>]*>[^]*?<\/button>/g, ' ').replace(/<i class="ia">[^]*?<\/i>/g, '').replace(/(<span class="avis[^>]*>[^<]*)<\/span>/g, '$1, ').replace(/<br\s*\/?>|<\/(p|li|h\d|div|tr|small)>/g, '. ').replace(/<[^>]+>/g, '');
    z.innerHTML = t; t = z.value.replace(/[\u00a0\u202f\s]+/g, ' ').replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
    t = t.replace(/(^|[^\d])\d{1,3}(\.|…) ?(?=(pion|cavalier|fou|tour|dame|roi|petit|grand)(?![\wÀ-ÿ]))/gi, '$1').replace(/ ?\(([^)]*)\)/g, ', $1,')
      .replace(/(?<![\wÀ-ÿ’'])([a-h]) ?([1-8])(?![\wÀ-ÿ])/g, (m, a, b) => LL[a] + ' ' + (si ? UNI[+b] : b)).replace(/(colonnes?|venant de|en|pion|et|ou|rangée) ([a-h])(?![\wÀ-ÿ’'])/g, (m, a, b) => /^(et|ou|en)$/.test(a) && b === 'a' ? m : a + ' ' + LL[b])
      .replace(/(^|[^\wÀ-ÿ])\+ ?(?=\d)/g, '$1plus ').replace(/(^|[^\wÀ-ÿ])[−–-](?=\d)/g, '$1moins ').replace(/%/g, ' pour cent').replace(/(\d) ?\/ ?(\d)/g, '$1 sur $2').replace(/\bElo\b/g, 'élo').replace(/ \+ /g, ' plus ').replace(/ = /g, ' égale ').replace(/→/g, ', puis ').replace(/[«»“”"*_#=+|]/g, ' ')
      .replace(/([!?])[!?]+/g, '$1').replace(/…/g, '.').replace(/\s*;/g, ',').replace(/ +([.,:!?])/g, '$1').replace(/,\s*([.,:!?])/g, '$1').replace(/([.:!?])(\s*[.,])+/g, '$1').replace(/^[\s.,:]+/, '').replace(/\s+/g, ' ').trim(); return si ? oral(t) : t;
  }
  function phrases(t) { // de petits morceaux : la voix démarre vite et ne se coupe pas en route
    const L = []; for (const p of t.split(/(?<=[.!?:])\s+/)) for (const q of p.length > 190 ? p.split(/(?<=,)\s+/) : [p]) { const k = L.length - 1; if (k >= 0 && L[k].length + q.length < 150) L[k] += ' ' + q; else if (/[\wÀ-ÿ]/.test(q)) L.push(q); } return L;
  }

  /* Pour sa propre voix, tout s'écrit en lettres : elle lit mal les chiffres et les signes. */
  const SIEN = { a: 'A', b: 'bé', c: 'cé', d: 'dé', e: 'E', f: 'èf', g: 'gé', h: 'ache' }, UNI = 'zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize'.split(' '), DIZ = '_ dix vingt trente quarante cinquante soixante soixante quatre-vingt quatre-vingt'.split(' ');
  function nombre(n) {
    if (n < 17) return UNI[n]; if (n < 20) return 'dix-' + UNI[n - 10]; if (n < 100) { const d = n / 10 | 0, r = d === 7 || d === 9 ? n % 10 + 10 : n % 10; return r ? DIZ[d] + (r === 1 && d < 8 || r === 11 && d === 7 ? ' et ' : '-') + nombre(r) : DIZ[d] + (d === 8 ? 's' : ''); }
    if (n < 1000) { const c = n / 100 | 0, r = n % 100; return (c > 1 ? UNI[c] + ' ' : '') + 'cent' + (r ? ' ' + nombre(r) : c > 1 ? 's' : ''); } if (n > 999999) return String(n).split('').map(c => UNI[c]).join(' '); const m = n / 1000 | 0, r = n % 1000; return (m > 1 ? nombre(m).replace(/(cent|vingt)s$/, '$1') + ' ' : '') + 'mille' + (r ? ' ' + nombre(r) : '');
  }
  const ordre = n => n === 1 ? 'premier' : nombre(n).replace(/(vingt|cent)s$/, '$1').replace(/e$/, '').replace(/cinq$/, 'cinqu').replace(/neuf$/, 'neuv') + 'ième', ROM = { I: 1, V: 5, X: 10 }, romain = r => [...r].reduce((s, c, i, L) => s + (ROM[c] < (ROM[L[i + 1]] || 0) ? -1 : 1) * ROM[c], 0);
  const ELLE = /^ (?:(?:seule|autre|bonne|belle|petite|grande|vraie|nouvelle|dernière|première|mauvaise) )?(?:dame|tour|pièce|case|colonne|rangée|partie|fois|minute|seconde|leçon|série|heure|erreur|ouverture|finale|variante|étoile|réponse|position|idée|imprécision|gaffe|semaine|journée|victoire|défaite|nulle|carte|image|ligne|menace|étape|séance|clé|clef|marche|louve|couronne|faute|astuce|attaque|défense|possibilité|question|flèche|phrase|menace|fourchette|tactique|technique)s?(?![\wÀ-ÿ])/;
  const DITS = [[/mc²/g, 'èmme cé carré'], [/Najdorf/g, 'Nailledorf'], [/Steinitz/g, 'Staïnitz'], [/Euwe/g, 'Euvé'], [/Tartakower/g, 'Tartakover'], [/Bronstein/g, 'Bronstaïn'], [/fianchett/g, 'fianquett'], [/Sehr gut/g, 'Zér goutte'], [/Guten Morgen/g, 'Goutenn morguenn'], [/Guten Abend/g, 'Goutenn abente'], [/(?<![\wÀ-ÿ’'])ja(?![\wÀ-ÿ])/gi, 'Ya'], [/achtung/gi, 'Artoungue'], [/personne ne perd de pièce/g, 'aucune pièce n’est perdue'], [/Personne ne perd de pièce/g, 'Aucune pièce n’est perdue']]; // écrits comme ils se disent
  const POINTS = { '!!': 'deux points d’exclamation', '!': 'point d’exclamation', '??': 'deux points d’interrogation', '?': 'point d’interrogation', '?!': 'point d’interrogation, point d’exclamation' }, signes = t => t.replace(/«\s?([!?]{1,2})\s?»/g, (m, p) => POINTS[p] || m).replace(/<b>(Pourquoi|Où regarder|Comment)\s?:<\/b>/g, '$1 ? '); // « Pourquoi : » se dit comme une vraie question
  const oral = t => DITS.reduce((t, [a, b]) => t.replace(a, b), t).replace(/n° ?(?=\d)/gi, 'numéro ').replace(/\b([XVI]+)e(?= siècle)/g, (m, r) => ordre(romain(r))).replace(/(\d+)(ers?|re|ère)(?![\wÀ-ÿ])/g, (m, n, f) => /^er/.test(f) ? 'premier' : 'première').replace(/(\d+)(?:e|ème|es)(?![\wÀ-ÿ])/g, (m, n) => ordre(+n))
    .replace(/(\d+) ?h ?(\d+)?(?![\wÀ-ÿ])/g, (m, h, i) => nombre(+h).replace(/un$/, 'une') + (h > 1 ? ' heures' : ' heure') + (+i ? ' ' + nombre(+i) : '')).replace(/(\d) ?min(?![\wÀ-ÿ])/g, '$1 minutes').replace(/(\d) ?s(?![\wÀ-ÿ’'])/g, '$1 secondes').replace(/(\d) ?Mo(?![\wÀ-ÿ])/g, '$1 mégas')
    .replace(/(\d+),(\d+)/g, (m, a, b) => `${nombre(+a)} virgule ${b.replace(/^0+(?=\d)/, z => 'zéro '.repeat(z.length)).replace(/\d+$/, d => nombre(+d))}`).replace(/\d+/g, (d, i, s) => { const x = nombre(+d); return /(^|[ -])un$/.test(x) && ELLE.test(s.slice(i + d.length)) ? x + 'e' : x; })
    .replace(/’/g, "'").replace(/(?<![\wÀ-ÿ'-])[b-h](?![\wÀ-ÿ'-])/g, l => SIEN[l]).replace(/(?<![\wÀ-ÿ])[A-ZÀ-Ý]{2,}(?![\wÀ-ÿ])/g, m => m.toLowerCase()).replace(/ ?: ?/g, ', ').replace(/ [–—-] /g, ', ').replace(/[^\wÀ-ÿœŒ' ,.!?\uE000-\uF8FF-]/g, ' ').replace(/ +(?=[,.])/g, '').replace(/,(?:\s*,)+/g, ',').replace(/,\s*([.!?])/g, '$1').replace(/([.!?])\s*,/g, '$1').replace(/ *([!?])/g, ' $1').replace(/\s+/g, ' ').trim();

  /* ---------- Les voix françaises, les voix d'homme d'abord ---------- */
  const HOMME = /-fr[bd]-|henri|paul|thomas|claude|antoine|guillaume|nicolas|r[ée]my|alain|maurice|yves|j[ée]r[oô]me|gérard/i;
  const etat = () => { if (!C) return { etat: W ? 'pret' : 'absente' }; try { return JSON.parse(C.voix()); } catch (e) { return { etat: 'absente' }; } };
  function voix() {
    const L = C ? (etat().liste || []).map(n => ({ nom: n })) : W ? W.getVoices().filter(v => /^fr/i.test(v.lang)).map(v => ({ nom: v.name, v, loin: !v.localService, qc: !/FR$/i.test(v.lang) })) : [];
    const rang = x => (HOMME.test(x.nom) ? 0 : 4) + (x.qc ? 8 : 0) + (/natural|enhanced|premium|local$/i.test(x.nom) ? 0 : 1) + (x.loin ? 1 : 0); return L.sort((a, b) => rang(a) - rang(b) || (a.nom < b.nom ? -1 : 1));
  }
  const maVoix = () => { const L = voix(); return L.find(x => x.nom === R.nom) || L[0]; }, sienne = () => !!(G && G.prete && R.nom === VRAIE);

  /* ---------- Ce qu'il dit, coupé là où l'échiquier change d'idée ---------- */
  const bulle = () => document.querySelector('.prof .bulle');
  function morceaux(h, brut, zone) {
    const E = zone && zone.isConnected ? [...zone.querySelectorAll('.phz')] : [], Z = zone && zone.isConnected ? [...zone.querySelectorAll('[data-b]')] : [], S = []; let bl = null; // bl : le paragraphe en cours, pour que le texte défile avec la voix
    for (const x of texte(h, brut, 1).split(/(?=[\uE000-\uF8FE])|\uF8FF/)) {
      const c = x.charCodeAt(0), b = c >= 0xF000 && c < 0xF8FF, p = c >= 0xE000 && c < 0xF000, t0 = (p || b ? x.slice(1) : x).trim(), t = /[\wÀ-ÿ]/.test(t0) ? t0.replace(/^[\s.,:!?]+/, '') : t0, d = S[S.length - 1], el = p ? E.find(e => +e.dataset.v === c - 0xE000) || E[c - 0xE000] || null : null; if (t !== t0 && d && !/[.!?]$/.test(d.t)) d.t += '.'; if (b) bl = Z.find(z => +z.dataset.b === c - 0xF000) || null;
      if (!/[\wÀ-ÿ]/.test(t)) { if (d && /^[.!?]/.test(t) && !/[.!?]$/.test(d.t)) d.t += t[0]; } // un point resté seul
      else if (d && (d.el === el && (el || d.bl === bl) || !d.el && d.t.length < 26)) { d.t += ' ' + t; d.el = el; d.bl = bl; } // « Pourquoi ? » : l'échiquier s'allume déjà
      else S.push({ t, el, bl });
    }
    return S;
  }

  /* ---------- Parler, se taire ---------- */
  let secours = 0, file = [], enFile = 0, attente = 0; // attente : ce que le navigateur doit encore dire ; secours : si la voix ne dit jamais qu'elle a fini, le visage s'arrête quand même ; file : la voix du téléphone dit une idée à la fois
  const dits = new Set(), nu = t => t.toLowerCase().replace(/[^a-zà-ÿœ]+/g, ' ').trim(); // ce qui vient d'être dit : on ne le redit pas dans l'explication
  const parle = v => { document.body.classList.toggle('parle', !!v); placer(); }, P = () => R.suit !== 0 && window.PHR && PHR.suivre ? PHR : null, doigt = s => { const p = P(); if (s && s.fait) s.fait(); if (p) p.suivre(s && s.el, s && s.bl); setTimeout(placer, 420); }, main = v => { const p = P(); if (p) v ? p.debut() : p.fin(); };
  /* le portrait est sorti de l'écran pendant une longue explication : un petit bouton reste là pour l'arrêter */
  let halte = null; const placer = () => {
    const z = document.querySelector('.bas'), e = z && z.querySelector('.prof .ein'); let v = 0; if (e && document.body.classList.contains('parle')) { const r = e.getBoundingClientRect(), q = z.getBoundingClientRect(); v = q.height > 90 && (r.bottom < q.top + 22 || r.top > q.bottom - 22); if (v) { if (!halte) { halte = document.createElement('button'); halte.className = 'halte'; halte.type = 'button'; halte.title = halte.ariaLabel = 'Arrêter la lecture'; halte.innerHTML = EIN.ic('stop'); halte.onclick = () => taire(); document.body.append(halte); } halte.style.left = q.right - 50 + 'px'; halte.style.top = q.bottom - 50 + 'px'; } } if (halte) halte.hidden = !v;
  };
  document.addEventListener('scroll', () => { if (document.body.classList.contains('parle')) placer(); }, { capture: true, passive: true });
  let apres = null; const fini = () => { parle(0); main(0); const f = apres; apres = null; if (f) f(); }; // apres : ce qu'on fait quand il a fini de parler, si on ne l'a pas coupé
  const chut = () => { no++; file = []; enFile = 0; apres = null; parle(0); main(0); document.body.classList.remove('souffle'); if (G) G.taire(); if (C) C.taire(); else if (W) W.cancel(); }; function taire() { clearTimeout(tm); chut(); }
  function lire(S, suite, appareil) { // S : des morceaux { t : le texte, el : la phrase que l'échiquier montre en même temps }
    if (!S.length) return; if (!suite || !document.body.classList.contains('parle')) main(1); if (!suite && !appareil) dits.clear(); S.forEach(s => dits.add(nu(s.t)));
    if (sienne() && !appareil) { // sa propre voix ; si elle ne vient pas, celle de l'appareil
      const n = suite ? no : ++no, ici = f => x => { if (n === no) f(x); }, b = document.body.classList; if (!suite) b.add('souffle'); clearTimeout(secours);
      return G.dire(S, { suite, lent: R.lent, acc: R.acc, marque: ici(doigt), debut: ici(() => { b.remove('souffle'); parle(1); }), fini: ici(() => { b.remove('souffle'); fini(); }), rate: ici(() => { b.remove('souffle'); if (C || W) lire(S, suite, 1); else { apres = null; fini(); } }) });
    }
    if (!C && !W) return; const x = maVoix(), n = suite ? no : ++no, fin = () => { if (n === no) fini(); }; parle(1); clearTimeout(secours); secours = setTimeout(fin, 9000 + S.reduce((l, s) => l + s.t.length, 0) * 120);
    if (C) { file.push(...S); if (!enFile) avancer(); return; }
    if (!suite) { W.cancel(); attente = 0; } const bout = () => { if (n === no && !--attente) fini(); }; S.forEach(s => phrases(s.t).forEach((p, j) => { attente++; const u = new SpeechSynthesisUtterance(p); u.lang = 'fr-FR'; if (x && x.v) u.voice = x.v; u.rate = R.lent ? .82 : 1; u.pitch = .88; if (!j) u.onstart = () => { if (n === no) doigt(s); }; u.onend = u.onerror = bout; W.speak(u); }));
  }
  function avancer() { const s = file.shift(); if (!s) { enFile = 0; return fini(); } enFile = 1; doigt(s); const x = maVoix(); C.dire(JSON.stringify(phrases(s.t)), R.lent ? .82 : 1, .88, (x && x.nom) || '', false); }
  const PASSE = /^(Je réfléchis|Je calcule|Une seconde|Position (actuelle|de départ)|Coup \d+\.?$|Je cherche tes|Je te cherche|Je choisis|Je regarde (ce|la position))/;
  function dire(h, brut, zone) { // appelé à chaque nouvelle bulle ; zone : où le texte est affiché, si ce n'est pas dans la bulle
    der = [h, brut, zone]; if (!R.on) return; if (String(h).includes('<i class="tu">')) return void (clearTimeout(tm), chut()); /* il va le dire dans un instant, avec la suite */ const t = texte(h, brut); if (PASSE.test(t)) return; clearTimeout(tm); chut();
    if (!document.body.classList.contains('jeu')) { if (lus.has(t)) return; lus.add(t); } // dans les menus, une seule fois
    tm = setTimeout(() => lire(morceaux(h, brut, zone || bulle())), 220);
  }
  const suite = h => { if (R.on && !document.hidden) setTimeout(() => R.on && lire(morceaux(h), 1), 260); }; // à la suite de ce qui est en train d'être dit
  function lireAussi(z) { // une explication longue, affichée sous la bulle : les titres, les phrases, sans les boutons ni les chiffres
    if (!R.on || !z) return; const n0 = no; setTimeout(() => { if (!R.on || !z.isConnected || document.hidden || no !== n0 && no !== n0 + 1) return; z.querySelectorAll('.phz').forEach((e, i) => { e.dataset.v = i; }); z.querySelectorAll('p,li,h4').forEach((e, i) => { e.dataset.b = i; }); const c = z.cloneNode(true); c.querySelectorAll('button,svg,summary,.info,.ch2,.pas,.ong,.outils,.chg,.mn,.mtr ~ *,[hidden],small').forEach(e => e.remove());
      lire(morceaux(c.innerHTML, 0, z).filter(s => { const x = nu(s.t); return ![...dits].some(d => d.includes(x)); }), 1); }, 480);
  }
  const seq = L => { if (!R.on) return; clearTimeout(tm); chut(); lire(L.map(x => ({ el: null, t: texte(x.t), fait: x.fait }))); }; // une suite de coups racontée : chaque coup se joue quand il en parle
  function redire(el) { if (!R.on) return; clearTimeout(tm); chut(); lire([{ t: texte(el.innerHTML), el }]); } // une phrase touchée : il la redit
  function lirePage(E) { if (!R.on) return false; clearTimeout(tm); chut(); lire(E.flatMap(e => morceaux(e.innerHTML, 1, e))); return true; } // une page de l'explication, et seulement elle
  function repeter(c) { // c : la consigne, remise dans la bulle
    if (!R.on) return false; const b = bulle(), z = b && b.querySelector(':scope>div'); if (!z) return false; clearTimeout(tm); chut(); if (sienne()) G.debloquer(); const E = window.PAGES && PAGES.tournee ? PAGES.page : [...z.querySelectorAll(':scope>.pg')], L = E.length ? E.flatMap(e => morceaux(e.innerHTML, 1, e)) : morceaux(z.innerHTML, 1, z); if (c) L.push(...morceaux(c.innerHTML, 1, c)); lire(L); return true;
  }
  function annoncer(t, o) { clearTimeout(tm); chut(); if (sienne()) G.debloquer(); lire([{ t, el: null, ...o }]); } // dire un mot tout de suite, même si la lecture est coupée
  const peut = () => sienne() || (C ? etat().etat !== 'absente' : !!W && voix().length > 0), eveiller = () => { if (sienne()) G.reveiller().catch(() => {}); else if (C) C.reveiller(); }, proposer = () => C && etat().etat === 'absente' ? absente() : offre(); // y a-t-il une voix prête sur cet appareil ?
  const boutons = () => document.querySelectorAll('.ein').forEach(b => { b.setAttribute('aria-pressed', !!R.on); b.title = b.ariaLabel = R.on ? 'Faire taire Einstein' : 'Écouter Einstein'; const i = b.querySelector('.hp'); i.classList.toggle('on', !!R.on); i.innerHTML = EIN.ic(R.on ? 'son' : 'muet'); });
  function basculer(v) { // toucher Einstein : il parle, ou il se tait
    R.on = v === undefined ? R.on ? 0 : 1 : v; garder(); boutons(); if (!R.on) return taire(); if (sienne()) G.debloquer(); else if (!C && !W) { R.on = 0; garder(); boutons(); return offre(); } else if (C && etat().etat === 'absente') { R.on = 0; garder(); boutons(); return absente(); }
    if (C && !sienne()) C.reveiller(); const [h, b, z] = der || ['Je suis prêt. Je te lirai mes explications.']; clearTimeout(tm); lus.add(texte(h, b)); chut(); lire(morceaux(h, b, z || bulle()));
  }
  function absente() { if (G && !G.prete) return offre(1); const d = EIN.fenetre('La voix française', `<p>Ton appareil n’a pas encore de voix française. Elle est gratuite et s’installe une seule fois.</p><p>Dans la liste qui s’ouvre, touche <b>Français (France)</b>, puis télécharge une voix.</p><p style="margin-top:14px"><button class="btn" id="vi" style="width:100%">Installer la voix</button></p><p class="info" style="margin-top:12px">Ensuite, reviens ici et touche-moi de nouveau.</p>`); d.querySelector('#vi').onclick = () => { C.installerVoix(); window.lexFermer(); }; }
  /* le bouton posé sur le portrait */
  const portrait = svg => `<button class="ein" type="button" aria-pressed="${!!R.on}" aria-label="${R.on ? 'Faire taire Einstein' : 'Écouter Einstein'}" title="${R.on ? 'Faire taire Einstein' : 'Écouter Einstein'}">${svg}<i class="hp ${R.on ? 'on' : ''}">${EIN.ic(R.on ? 'son' : 'muet')}</i></button>`;
  /* réglages, dans « Tout comprendre » */
  function reglages(z) {
    const L = voix(), si = sienne(), x = maVoix(), i = L.findIndex(y => x && y.nom === x.nom), abs = !si && C && etat().etat === 'absente', tot = L.length + (G && G.prete ? 1 : 0), rang = si ? 1 : i + 1 + (G && G.prete ? 1 : 0);
    z.innerHTML = `${C || W || si ? `<button class="row ${R.on ? 'fait' : ''}" id="lv" role="switch" aria-checked="${!!R.on}">${EIN.box(R.on)}<span>Einstein lit à voix haute<small>${abs ? 'La voix française est à installer' : si ? 'Avec sa propre voix. Ou touche son portrait' : 'Ou touche son portrait, n’importe où'}</small></span></button>` : ''}${R.on ? `<div class="outils" style="margin:8px 0 0">${tot > 1 ? `<button class="btn alt" id="lvx">Autre voix (${rang} sur ${tot})</button>` : ''}<button class="btn alt" id="lvl" aria-pressed="${!!R.lent}">${R.lent ? 'Vitesse normale' : 'Plus lentement'}</button></div><button class="row ${R.suit !== 0 ? 'fait' : ''}" id="lvs" role="switch" aria-checked="${R.suit !== 0}" style="margin-top:8px">${EIN.box(R.suit !== 0)}<span>L’échiquier suit sa voix<small>Il allume chaque phrase au moment où elle est dite. Dans une partie, seulement si tu le demandes</small></span></button>${si ? `<div class="exs acc"><p><b>Son accent</b></p><div class="tabs" role="group" aria-label="Son accent">${['Léger', 'Marqué', 'Très marqué'].map((t, i) => `<button data-ac="${i}" aria-pressed="${i === R.acc}">${t}</button>`).join('')}</div><small>Touche, et écoute.</small></div>` : ''}` : ''}<div id="lvg"></div>`;
    const q = s => z.querySelector(s), essai = t => { der = [t || `Voilà ma voix. Cavalier f3, échec au roi !`]; chut(); lire(morceaux(der[0])); reglages(z); };
    if (q('#lv')) q('#lv').onclick = () => { basculer(); reglages(z); }; if (q('#lvx')) q('#lvx').onclick = () => { chut(); const N = (G && G.prete ? [VRAIE] : []).concat(L.map(v => v.nom)); R.nom = N[(N.indexOf(si ? VRAIE : x && x.nom) + 1) % N.length]; garder(); if (sienne()) G.debloquer(); essai(); }; if (q('#lvs')) q('#lvs').onclick = () => { if (R.suit !== 0 && window.PHR) PHR.fin(); R.suit = R.suit === 0 ? 1 : 0; garder(); reglages(z); }; if (q('#lvl')) q('#lvl').onclick = () => { R.lent = R.lent ? 0 : 1; garder(); essai(); }; z.querySelectorAll('[data-ac]').forEach(b => b.onclick = () => { R.acc = +b.dataset.ac; garder(); G.debloquer(); essai('Voilà, mon ami ! Je regarde ta dame : elle est en danger. Quel joli échange, vraiment !'); }); if (G) carte(q('#lvg'));
  }
  /* sa propre voix : l'offre, la barre qui avance, puis « installée » */
  const FAUTE = { reseau: 'Internet s’est coupé. Ce qui est déjà arrivé est gardé.', reste: 'Le téléchargement n’était pas fini. Ce qui est déjà arrivé est gardé.', place: 'Il manque de la place sur cet appareil : il faut environ 110 Mo.', effacee: 'L’appareil a effacé la voix pour gagner de la place. Il faut la reprendre une fois.' };
  function carte(z, seule) { // seule : dans sa propre fenêtre
    let vu = ''; const vue = () => {
      if (!z.isConnected) return removeEventListener('gustave', vue); const e = G.etat, k = e + G.faute + !!(R.on); if (e === 'charge' && vu === k) { z.querySelector('.jauge i').style.width = G.part * 100 + '%'; z.querySelector('.jauge').setAttribute('aria-valuenow', Math.round(G.part * 100)); z.querySelector('#gn').textContent = `${G.recu} Mo sur ${G.total}`; return; } vu = k;
      z.innerHTML = e === 'prete' && seule ? '<p>C’est fait. Touche mon portrait pour me faire parler, ou pour me faire taire.</p><p>Je parle aussi sans Internet.</p>' : e === 'prete' ? `<p class="info" style="margin-top:10px">La voix d’Einstein est sur cet appareil et marche sans Internet.${G.vite < .8 ? ' Cet appareil est un peu lent : il lui faut quelques secondes avant de parler.' : ''} <button class="lien" id="gx">L’effacer</button><br>Voix de synthèse : Pocket TTS, de Kyutai, licence CC BY 4.0. Elle n’imite personne.</p>`
        : `<div class="${seule ? 'guse' : 'gus'}">${seule ? '' : '<h3>La voix d’Einstein</h3>'}${e === 'charge' ? `<p>Elle arrive. Tu peux continuer à jouer, sans fermer Echestein.</p><div class="jauge" role="progressbar" aria-label="Téléchargement de la voix" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(G.part * 100)}"><i style="width:${G.part * 100}%"></i></div><p class="gusl"><span id="gn">${G.recu} Mo sur ${G.total}</span><button class="lien" id="ga">Arrêter</button></p>` : `<p>${FAUTE[G.faute] || `C’est Gustave, la voix que tu as choisie. Il lit toutes les explications. ${G.total} Mo à télécharger, une seule fois : choisis plutôt le Wi-Fi.`}</p><button class="btn" id="gtel">${G.faute ? 'Reprendre' : 'Télécharger sa voix'}</button>`}</div>`;
      const q = s => z.querySelector(s); if (q('#gtel')) q('#gtel').onclick = installer; if (q('#ga')) q('#ga').onclick = G.arreter; if (q('#gx')) q('#gx').onclick = () => { if (q('#gx').dataset.sur) { taire(); if (R.nom === VRAIE) R.nom = ''; garder(); G.effacer(); const p = z.parentNode; if (p && p.id === 'lvo') reglages(p); } else { q('#gx').dataset.sur = 1; q('#gx').textContent = 'Toucher encore pour l’effacer'; } };
    }; addEventListener('gustave', vue); vue();
  }
  async function installer(seul) { // puis il dit bonjour ; seul : on finit un téléchargement interrompu par une fermeture
    seul = seul === 1; if (!seul) G.debloquer(); if (!await G.telecharger()) return; R.nom = VRAIE; R.on = 1; garder(); boutons(); try { localStorage.removeItem('echestein-offre'); } catch (e) {} const p = document.querySelector('#lvo'); if (p) reglages(p); const b = document.querySelector('#bg'); if (b) b.remove();
    if (!seul && !document.hidden && !document.body.classList.contains('jeu')) { der = ['Ah ! J’ai enfin retrouvé ma voix. Assieds-toi, mon ami. À partir de maintenant, je t’explique tout.']; lire(morceaux(der[0])); }
  }
  function offre(autre) { // autre : l'appareil n'a pas de voix française, on peut aussi prendre celle d'Android
    const d = EIN.fenetre('La voix d’Einstein', '<div id="ofg"></div>' + (autre && C ? '<p style="margin-top:12px"><button class="lien" id="vi">Ou installer la voix d’Android</button></p>' : '')), v = d.querySelector('#vi'); carte(d.querySelector('#ofg'), 1); if (v) v.onclick = () => { C.installerVoix(); window.lexFermer(); };
  }
  /* sur l'accueil, tant qu'elle n'est pas là */
  function bandeau() {
    let non = 0; try { non = localStorage.getItem('echestein-offre') === 'non'; } catch (e) {} if (!G || G.prete || (non && G.etat !== 'charge')) return '';
    setTimeout(() => { const b = document.querySelector('#bg'); if (!b) return; const vue = () => { if (!b.isConnected) return removeEventListener('gustave', vue); if (G.prete) return b.remove(); b.querySelector('small').textContent = G.etat === 'charge' ? `Elle arrive : ${G.recu} Mo sur ${G.total}` : G.faute ? 'Le téléchargement s’est arrêté. Touche pour reprendre.' : `Touche pour l’installer. ${G.total} Mo, une seule fois, plutôt en Wi-Fi.`; }; addEventListener('gustave', vue); vue(); b.querySelector('#bgo').onclick = () => offre(); b.querySelector('#bgx').onclick = () => { try { localStorage.setItem('echestein-offre', 'non'); } catch (e) {} G.arreter(); b.remove(); }; }, 0);
    return `<div class="band" id="bg"><button id="bgo"><b>Einstein a sa propre voix</b><small></small></button><button class="ico" id="bgx" aria-label="Fermer" title="Fermer">${EIN.ic('croix')}</button></div>`;
  }
  if (C || W || G) {
    if (G) { for (const g of ['click', 'touchend', 'keydown']) document.addEventListener(g, () => { if (R.on && sienne()) G.debloquer(); }, true); if (R.on && sienne()) setTimeout(() => G.reveiller().catch(() => {}), 900); if (G.enCours) setTimeout(() => installer(1), 1500); }
    document.addEventListener('click', e => { if (e.target.closest('.ein')) basculer(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) taire(); }); addEventListener('pagehide', taire);
    window.voixFinie = () => { if (enFile) avancer(); else parle(0); }; window.voixAbsente = () => { if (!R.on || sienne()) return; R.on = 0; garder(); boutons(); parle(0); absente(); }; if (W) try { W.getVoices(); W.onvoiceschanged = () => {}; } catch (e) {} if (C && R.on && !sienne()) C.reveiller();
  }
  return { possible: !!(C || W || G), dire, get peut() { return peut(); }, eveiller, proposer, suite, lireAussi, redire, repeter, lirePage, annoncer, morceaux, seq, taire, apres: f => { if (R.on) apres = f; }, basculer, portrait, reglages, texte, oral, phrases, voix, bandeau, offre, installer, get sienne() { return sienne(); }, note: (h, b) => { der = [h, b]; }, get on() { return !!R.on; }, get suit() { return R.suit !== 0; } };
})();
