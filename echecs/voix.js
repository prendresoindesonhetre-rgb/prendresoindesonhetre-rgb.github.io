/* Einstein lit ses explications à voix haute, avec la voix de l'appareil.
   Dans l'appli Android, c'est la coque qui prête sa voix (COQUE) ; sur ordi, c'est le navigateur. Le réglage reste propre à chaque appareil. */
window.VOIX = (() => {
  const C = window.COQUE && window.COQUE.dire ? window.COQUE : null, W = !C && window.speechSynthesis && window.SpeechSynthesisUtterance ? window.speechSynthesis : null, CLE = 'echestein-voix';
  let R = { on: 0, nom: '', lent: 0 }, der = null, tm = 0, no = 0; try { R = { ...R, ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch (e) {}
  const lus = new Set(), garder = () => { try { localStorage.setItem(CLE, JSON.stringify(R)); } catch (e) {} };

  /* ---------- Du texte affiché au texte dit ---------- */
  const LET = { a: 'a', b: 'bé', c: 'cé', d: 'dé', e: 'e', f: 'effe', g: 'gé', h: 'ache' };
  function texte(h, brut) {
    let t = brut ? String(h) : EIN.mots(String(h).replace(/<div class="dj">[^]*?<\/div>/, ''), 1); const z = document.createElement('textarea');
    t = t.replace(/<button[^>]*>[^]*?<\/button>/g, ' ').replace(/<i class="ia">[^]*?<\/i>/g, '').replace(/(<span class="avis[^>]*>[^<]*)<\/span>/g, '$1, ').replace(/<br\s*\/?>|<\/(p|li|h\d|div|tr|small)>/g, '. ').replace(/<[^>]+>/g, '');
    z.innerHTML = t; t = z.value.replace(/[\u00a0\u202f\s]+/g, ' ').replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
    return t.replace(/(^|[^\d])\d{1,3}(\.|…) ?(?=(pion|cavalier|fou|tour|dame|roi|petit|grand)(?![\wÀ-ÿ]))/gi, '$1').replace(/ ?\(([^)]*)\)/g, ', $1,')
      .replace(/(?<![\wÀ-ÿ’'])([a-h]) ?([1-8])(?![\wÀ-ÿ])/g, (m, a, b) => LET[a] + ' ' + b).replace(/(colonnes?|venant de|en|pion|et|ou|rangée) ([a-h])(?![\wÀ-ÿ’'])/g, (m, a, b) => /^(et|ou|en)$/.test(a) && b === 'a' ? m : a + ' ' + LET[b])
      .replace(/(^|[^\wÀ-ÿ])\+ ?(?=\d)/g, '$1plus ').replace(/(^|[^\wÀ-ÿ])[−–-](?=\d)/g, '$1moins ').replace(/%/g, ' pour cent').replace(/(\d) ?\/ ?(\d)/g, '$1 sur $2').replace(/\bElo\b/g, 'élo').replace(/ \+ /g, ' plus ').replace(/ = /g, ' égale ').replace(/→/g, ', puis ').replace(/[«»“”"*_#=+|]/g, ' ')
      .replace(/([!?])[!?]+/g, '$1').replace(/…/g, '.').replace(/\s*;/g, ',').replace(/ +([.,:!?])/g, '$1').replace(/,\s*([.,:!?])/g, '$1').replace(/([.:!?])(\s*[.,])+/g, '$1').replace(/^[\s.,:]+/, '').replace(/\s+/g, ' ').trim();
  }
  function phrases(t) { // de petits morceaux : la voix démarre vite et ne se coupe pas en route
    const L = []; for (const p of t.split(/(?<=[.!?:])\s+/)) for (const q of p.length > 190 ? p.split(/(?<=,)\s+/) : [p]) { const k = L.length - 1; if (k >= 0 && L[k].length + q.length < 150) L[k] += ' ' + q; else if (/[\wÀ-ÿ]/.test(q)) L.push(q); } return L;
  }

  /* ---------- Les voix françaises, les voix d'homme d'abord ---------- */
  const HOMME = /-fr[bd]-|henri|paul|thomas|claude|antoine|guillaume|nicolas|r[ée]my|alain|maurice|yves|j[ée]r[oô]me|gérard/i;
  const etat = () => { if (!C) return { etat: W ? 'pret' : 'absente' }; try { return JSON.parse(C.voix()); } catch (e) { return { etat: 'absente' }; } };
  function voix() {
    const L = C ? (etat().liste || []).map(n => ({ nom: n })) : W ? W.getVoices().filter(v => /^fr/i.test(v.lang)).map(v => ({ nom: v.name, v, loin: !v.localService, qc: !/FR$/i.test(v.lang) })) : [];
    const rang = x => (HOMME.test(x.nom) ? 0 : 4) + (x.qc ? 8 : 0) + (/natural|enhanced|premium|local$/i.test(x.nom) ? 0 : 1) + (x.loin ? 1 : 0); return L.sort((a, b) => rang(a) - rang(b) || (a.nom < b.nom ? -1 : 1));
  }
  const maVoix = () => { const L = voix(); return L.find(x => x.nom === R.nom) || L[0]; };

  /* ---------- Parler, se taire ---------- */
  let secours = 0; // si la voix ne dit jamais qu'elle a fini, le visage s'arrête quand même
  const parle = v => document.body.classList.toggle('parle', !!v);
  function taire() { clearTimeout(tm); no++; parle(0); if (C) C.taire(); else if (W) W.cancel(); }
  function lire(L, suite) {
    if (!L.length) return; const x = maVoix(), n = suite ? no : ++no, fin = () => { if (n === no) parle(0); }; parle(1); clearTimeout(secours); secours = setTimeout(() => parle(0), 9000 + L.join(' ').length * 120);
    if (C) return C.dire(JSON.stringify(L), R.lent ? .82 : 1, .88, (x && x.nom) || '', !!suite);
    if (!suite) W.cancel(); L.forEach((p, i) => { const u = new SpeechSynthesisUtterance(p); u.lang = 'fr-FR'; if (x && x.v) u.voice = x.v; u.rate = R.lent ? .82 : 1; u.pitch = .88; if (i === L.length - 1) u.onend = u.onerror = fin; W.speak(u); });
  }
  const PASSE = /^(Je réfléchis|Je calcule|Une seconde|Position (actuelle|de départ)|Coup \d+\.?$|Je cherche tes|Je te cherche|Je choisis|Je regarde (ce|la position))/;
  function dire(h, brut) { // appelé à chaque nouvelle bulle
    der = [h, brut]; if (!R.on) return; const t = texte(h, brut); if (PASSE.test(t)) return; clearTimeout(tm); if (C) C.taire(); else if (W) W.cancel(); no++; parle(0);
    if (!document.body.classList.contains('jeu')) { if (lus.has(t)) return; lus.add(t); } // dans les menus, une seule fois
    tm = setTimeout(() => lire(phrases(t)), 220);
  }
  const suite = h => { if (R.on && !document.hidden) setTimeout(() => R.on && lire(phrases(texte(h)), 1), 260); }; // à la suite de ce qui est en train d'être dit
  const boutons = () => document.querySelectorAll('.ein').forEach(b => { b.setAttribute('aria-pressed', !!R.on); b.title = b.ariaLabel = R.on ? 'Faire taire Einstein' : 'Écouter Einstein'; const i = b.querySelector('.hp'); i.classList.toggle('on', !!R.on); i.innerHTML = EIN.ic(R.on ? 'son' : 'muet'); });
  function basculer(v) { // toucher Einstein : il parle, ou il se tait
    R.on = v === undefined ? R.on ? 0 : 1 : v; garder(); boutons(); if (!R.on) return taire(); if (C && etat().etat === 'absente') { R.on = 0; garder(); boutons(); return absente(); }
    if (C) C.reveiller(); const [h, b] = der || ['Je suis prêt. Je te lirai mes explications.']; clearTimeout(tm); const t = texte(h, b); lus.add(t); lire(phrases(t));
  }
  function absente() { const d = EIN.fenetre('La voix française', `<p>Ton appareil n’a pas encore de voix française. Elle est gratuite et s’installe une seule fois.</p><p>Dans la liste qui s’ouvre, touche <b>Français (France)</b>, puis télécharge une voix.</p><p style="margin-top:14px"><button class="btn" id="vi" style="width:100%">Installer la voix</button></p><p class="info" style="margin-top:12px">Ensuite, reviens ici et touche-moi de nouveau.</p>`); d.querySelector('#vi').onclick = () => { C.installerVoix(); window.lexFermer(); }; }
  /* le bouton posé sur le portrait */
  const portrait = svg => `<button class="ein" type="button" aria-pressed="${!!R.on}" aria-label="${R.on ? 'Faire taire Einstein' : 'Écouter Einstein'}" title="${R.on ? 'Faire taire Einstein' : 'Écouter Einstein'}">${svg}<i class="hp ${R.on ? 'on' : ''}">${EIN.ic(R.on ? 'son' : 'muet')}</i></button>`;
  /* réglages, dans « Tout comprendre » */
  function reglages(z) {
    const L = voix(), x = maVoix(), i = L.findIndex(y => x && y.nom === x.nom), abs = C && etat().etat === 'absente';
    z.innerHTML = `<button class="row ${R.on ? 'fait' : ''}" id="lv" role="switch" aria-checked="${!!R.on}">${EIN.box(R.on)}<span>Einstein lit à voix haute<small>${abs ? 'La voix française est à installer' : 'Ou touche son portrait, n’importe où'}</small></span></button>${R.on ? `<div class="outils" style="margin:8px 0 0">${L.length > 1 ? `<button class="btn alt" id="lvx">Autre voix (${i + 1} sur ${L.length})</button>` : ''}<button class="btn alt" id="lvl" aria-pressed="${!!R.lent}">${R.lent ? 'Vitesse normale' : 'Plus lentement'}</button></div>` : ''}`;
    const q = s => z.querySelector(s), essai = () => { der = [`Voilà ma voix. Cavalier f3, échec au roi !`]; lire(phrases(texte(der[0]))); reglages(z); };
    q('#lv').onclick = () => { basculer(); reglages(z); }; if (q('#lvx')) q('#lvx').onclick = () => { R.nom = L[(i + 1) % L.length].nom; garder(); essai(); }; if (q('#lvl')) q('#lvl').onclick = () => { R.lent = R.lent ? 0 : 1; garder(); essai(); };
  }
  if (C || W) {
    document.addEventListener('click', e => { if (e.target.closest('.ein')) basculer(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) taire(); }); addEventListener('pagehide', taire);
    window.voixFinie = () => parle(0); window.voixAbsente = () => { if (!R.on) return; R.on = 0; garder(); boutons(); parle(0); absente(); }; if (W) try { W.getVoices(); W.onvoiceschanged = () => {}; } catch (e) {} if (C && R.on) C.reveiller();
  }
  return { possible: !!(C || W), dire, suite, taire, basculer, portrait, reglages, texte, phrases, voix, note: (h, b) => { der = [h, b]; }, get on() { return !!R.on; } };
})();
