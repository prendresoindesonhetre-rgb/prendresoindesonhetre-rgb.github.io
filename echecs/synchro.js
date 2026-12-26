/* Mes appareils : la progression suit toute seule entre le téléphone, la tablette et l'ordi.
   Chaque appareil garde tout chez lui et marche sans Internet ; l'espace en ligne sert seulement à se retrouver.
   Un code secret relie les appareils. Le serveur n'en garde que l'empreinte. */
window.APPAREILS = (() => {
  const CLE = 'echecs-einstein-lien', ALPHA = '23456789ABCDEFGHJKMNPQRSTUVWXYZ', SRV = window.SERVEUR && window.SERVEUR.url && window.SERVEUR.cle ? window.SERVEUR : null, ADRESSE = 'echestein.vercel.app';
  const hote = location.hostname, APPLI = hote === 'echecs.local', SITE = /\.github\.io$|(^|\.)echestein\.(vercel\.app|fr)$/.test(hote) || hote === 'localhost' || hote === '127.0.0.1', possible = !!SRV && (APPLI || SITE);
  const { reunir, extrait, pareil, memes, CLES, DERNIER } = REUNIR, { $, app, S, ic, bi, chev, prof, on, show } = EIN;
  const hasard = n => { const u = new Uint32Array(n); crypto.getRandomValues(u); return [...u].map(x => ALPHA[x % ALPHA.length]).join(''); };
  const vierge = () => ({ code: '', moi: '', base: null, v: 0, env: {}, att: [], ok: 0, pb: 0, non: 0 }); // base : dernier état commun ; att : envois dont on n'a pas eu la réponse
  let L = vierge(); try { L = { ...L, ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch (e) {}
  const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(L)); } catch (e) {} };
  const joli = c => c.replace(/(.{4})(?=.)/g, '$1 '), relie = () => !!L.code && possible && !passif;

  /* ---------- Heure des derniers changements (partie en cours, apparence…) ---------- */
  let vus = null, passif = false; const photo = () => { vus = {}; for (const k of DERNIER) vus[k] = JSON.stringify(S[k]); };
  function heures() { if (!vus) return photo(); for (const k of DERNIER) { const j = JSON.stringify(S[k]); if (j !== vus[k]) { vus[k] = j; (S.tk = S.tk || {})[k] = Date.now(); } } } // appelé avant chaque sauvegarde

  /* ---------- Échanges avec l'espace en ligne ---------- */
  async function rpc(f, corps, bref) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 15000), body = JSON.stringify({ jeu: 'echecs', ...corps });
    try { const r = await fetch(`${SRV.url}/rest/v1/rpc/progression_${f}`, { method: 'POST', headers: { apikey: SRV.cle, 'Content-Type': 'application/json' }, body, signal: c.signal, cache: 'no-store', keepalive: !!bref && body.length < 50000 }); if (!r.ok) { const e = Error('réponse ' + r.status); e.code = r.status; try { e.dit = (await r.json()).message; } catch (x) {} throw e; } return await r.json(); } finally { clearTimeout(t); }
  }
  const OBJ = ['les', 'exam', 'pz', 'ouv', 'ouv2', 'fin', 'imp', 'ch', 'rev', 'pt', 'tete', 'jour', 'tk', 'pseu', 'env', 'joy', 'raz', 'ovl', 'ovs', 'mt', 'jl', 'hb', 'gu', 'brn', 'bcl', 'flr', 'rgo', 'rou', 'crs', 'trn'], TAB = ['miss', 'fautes', 'hist', 'noms', 'tro'], NBR = ['trc', 'serie', 'best', 'w', 'n', 'p', 'acquis', 'elo', 'oeil', 'joyz', 'parz'];
  const valide = o => { const non = () => { throw Error('illisible'); }; if (!o || typeof o !== 'object' || Array.isArray(o)) non(); for (const k of OBJ) if (o[k] != null && (typeof o[k] !== 'object' || Array.isArray(o[k]))) non(); for (const k of TAB) if (o[k] != null && !Array.isArray(o[k])) non(); for (const k of NBR) if (o[k] != null && !Number.isFinite(o[k])) non(); return o; };
  function verser(a, b) { for (const k in a) if (!(k in b)) delete a[k]; for (const k in b) { const x = a[k], y = b[k]; if (x && y && typeof x === 'object' && typeof y === 'object' && !Array.isArray(x) && !Array.isArray(y)) verser(x, y); else if (!pareil(x, y)) a[k] = y; } } // rend a égal à b sans changer d'objet : un exercice en cours garde ses repères
  function poser(f) {
    f = JSON.parse(JSON.stringify(f)); const ch = []; for (const k of CLES) if (f[k] !== undefined && !pareil(S[k], f[k])) { ch.push(k); if (k !== 'partie' && S[k] && f[k] && typeof S[k] === 'object' && !Array.isArray(S[k])) verser(S[k], f[k]); else S[k] = f[k]; }
    S.tk = f.tk; photo(); if (ch.includes('look')) EIN.habiller(); EIN.save(1); return ch;
  }
  function preparer() { const doc = extrait(S), id = hasard(8); doc.env = { ...L.env, [L.moi]: id }; L.att = [...L.att, { id, v: L.v, doc }].slice(-3); garder(); return { id, doc, corps: { code: L.code, doc: 'etat', base: L.v, contenu: JSON.stringify(doc), ...(L.v || !SRV.clef ? {} : { clef: SRV.clef }) } }; }
  function reponse(e, w) { if (w.conflit) L.att = L.att.filter(x => x.id !== e.id); else { L.v = w.v; L.base = e.doc; L.env = e.doc.env; L.att = []; } garder(); return !w.conflit; }
  let en = false, encore = false, tm = 0, essais = 0, depuis = 0;
  async function synchro() {
    clearTimeout(tm); if (!relie()) return; if (en) { encore = true; return; } en = true; depuis = 0; dire(); let neuf = []; const code = L.code, moi = () => L.code === code && !passif;
    try {
      for (let tour = 0; tour < 6; tour++) {
        const I = new Map((await rpc('index', { code })).map(x => [x.nom, x.v])), v = I.get('etat') || 0; if (!moi()) return;
        if (v !== L.v) {
          if (!v) Object.assign(L, { base: null, v: 0, env: {}, att: [] }); // l'espace a été vidé : on repart de cet appareil
          else {
            const r = await rpc('lire', { code, doc: 'etat' }); if (!moi()) return; if (!r) continue; const lui = valide(JSON.parse(r.donnees));
            const a = L.att.find(x => x.id === (lui.env || {})[L.moi]); if (a) L.base = a.doc; // un envoi était bien arrivé, seule la réponse s'était perdue
            neuf = neuf.concat(poser(reunir(L.base, extrait(S), lui))); L.base = lui; L.v = r.v; L.env = lui.env || {}; L.att = L.att.filter(x => x.v >= r.v); garder();
          }
        }
        if (!L.base || !memes(extrait(S), L.base)) { const e = preparer(), w = await rpc('ecrire', e.corps); if (!moi()) return; if (!reponse(e, w)) continue; }
        if (await parties(I, code, moi)) neuf.push('parties'); break;
      }
      L.ok = Date.now(); L.pb = 0; L.muet = ''; essais = 0;
    } catch (e) { if (moi()) { essais++; L.pb = L.pb || Date.now(); L.muet = e.dit || e.message || ''; plusTard([15, 60, 300, 900][Math.min(3, essais - 1)] * 1000); } }
    finally { en = false; if (moi()) { garder(); dire(); if (neuf.length) montrer(); if (encore) { encore = false; plusTard(1500); } } }
  }
  function partir() { // l'écran s'éteint ou la page se ferme : un seul envoi, tout de suite
    if (!relie() || en || !depuis || !L.base) return; clearTimeout(tm); depuis = 0; if (memes(extrait(S), L.base)) return; en = true; const e = preparer(), c = L.code;
    rpc('ecrire', e.corps, 1).then(w => { if (L.code === c) reponse(e, w); }).catch(() => {}).finally(() => { en = false; if (encore) { encore = false; synchro(); } });
  }
  /* Les parties analysées : un document chacune, les 40 dernières */
  async function parties(I, code, moi) {
    const Z = window.ARCHIVES; if (!Z) return false; const zero = +S.parz || 0; let recu = Z.purger(zero); const la = [...I.keys()].filter(k => k[0] === 'p').map(k => +k.slice(1)).filter(i => i > zero).sort((a, b) => b - a), ici = new Set(Z.liste.map(x => x.id)), mini = la.length >= 40 ? la[39] : 0; let n = 0;
    for (const x of Z.liste.slice()) if (!la.includes(x.id) && x.id > mini && n < 12) { const t = JSON.stringify(x); if (t.length > 390000) continue; n++; await rpc('ecrire', { code, doc: 'p' + x.id, base: 0, contenu: t }); if (!moi()) return false; }
    const plein = Z.liste.length >= 40 ? Z.liste[Z.liste.length - 1].id : 0; for (const id of la) if (!ici.has(id) && id > plein && n < 24) { n++; const r = await rpc('lire', { code, doc: 'p' + id }); if (!moi()) return false; if (r) try { if (Z.recevoir(JSON.parse(r.donnees))) recu = true; } catch (e) {} }
    if (n >= 12) encore = true; return recu;
  }
  const plusTard = ms => { if (!relie()) return; clearTimeout(tm); tm = setTimeout(synchro, ms); };
  function marque() { heures(); if (!relie()) return; const t = Date.now(); if (!depuis) depuis = t; plusTard(t - depuis > 25000 ? 200 : 5000); } // quelques secondes après la dernière action, au plus tard toutes les 25 secondes
  function montrer() { // rafraîchit l'accueil et les listes, jamais un exercice en cours
    if (EIN.sub || document.body.classList.contains('jeu') || $('.lex') || /^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName || '')) return; const y = scrollY, D = [...app.querySelectorAll('details')].map(d => d.open); show(EIN.tab); app.querySelectorAll('details').forEach((d, i) => { if (D[i] !== undefined) d.open = D[i]; }); scrollTo(0, y);
  }

  /* ---------- Écran ---------- */
  const duree = t => { const m = Math.round((Date.now() - t) / 60000); return m < 60 ? `${Math.max(1, m)} minute${m > 1 ? 's' : ''}` : m < 1440 ? `${Math.floor(m / 60)} heure${m > 119 ? 's' : ''}` : `${Math.floor(m / 1440)} jour${m > 2879 ? 's' : ''}`; };
  const ilya = t => !t ? 'pas encore' : Date.now() - t < 60000 ? 'à l’instant' : 'il y a ' + duree(t);
  const dort = () => essais > 1 && navigator.onLine !== false && Date.now() - L.pb > 6e4;
  const etat = () => en ? 'Mise à jour en cours…' : essais && L.muet === 'code inconnu' ? 'Ton espace en ligne a été vidé. Ouvre l’appli sur ton téléphone : elle le remplira de nouveau.' : dort() ? `L’espace en ligne ne répond pas depuis ${duree(L.pb)}. Si Internet marche, il s’est sans doute endormi : ouvre Supabase, puis le projet Applications (l’ancien Mon Hêtre), et touche « Resume project ». Ici, rien n’est perdu.` : essais ? 'Pas de connexion pour l’instant. Tout est gardé ici, je réessaie tout seul.' : `Dernière mise à jour : ${ilya(L.ok)}.`;
  const court = () => !possible ? 'Copier ma progression' : !L.code ? 'Retrouver ma progression partout' : dort() ? 'L’espace en ligne ne répond pas' : essais ? 'En attente d’Internet' : 'Reliés, mise à jour ' + ilya(L.ok);
  const dire = () => { const e = $('#etl'), m = $('#mesa small'); if (e) e.textContent = etat(); if (m && !en) m.textContent = court(); };
  function ecran(mot, h = 'joie') {
    EIN.tab = 'cours'; show('cours'); EIN.sub = true; scrollTo(0, 0);
    const main = `<details style="margin-top:14px"><summary><span><h3>Sans Internet</h3><small>Copier ma progression à la main</small></span>${chev}</summary><div style="padding:0 14px 16px"><p class="info">Sur l’appareil de départ, touche « Créer une copie », puis envoie-toi le texte par message. Sur l’autre, colle-le ici. Les deux progressions sont réunies, rien n’est effacé.</p><textarea id="code" rows="4" aria-label="Copie de la progression" placeholder="Colle ta copie ici"></textarea><div class="outils"><button class="btn alt" id="exp1">Créer une copie</button><button class="btn" id="imp1">Récupérer</button></div><p class="info" id="codm" aria-live="polite" style="margin-top:8px"></p></div></details>`;
    const adr = `<div class="adrl"><b class="adr">${ADRESSE.replace(/^[^.]+/, '<span>$&</span><wbr>')}</b>${bi('cop', 'copy', 'Copier l’adresse')}</div>`;
    let c; if (!possible && (APPLI || SITE)) c = ''; else if (!possible) c = `<div class="boite pad"><h3>Jouer partout</h3><p>L’appli Android et la version ordi se mettent à jour entre elles. Sur l’ordi, ouvre :</p>${adr}</div>`;
    else if (!L.code) c = `${SRV.clef ? '<div class="boite pad"><h3>C’est mon premier appareil</h3><p class="info">Je crée un code. Tu l’entreras une seule fois sur chaque autre appareil.</p><button class="btn" id="cree">Créer mon code</button></div>' : ''}<div class="boite pad"><h3>J’ai déjà un code</h3><p class="info">Il s’affiche sur ton téléphone, en bas de l’accueil : « Mes appareils ».</p><input type="text" id="cod" class="codin" maxlength="16" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Mon code" placeholder="XXXX XXXX XXXX"><button class="btn ${SRV.clef ? 'alt' : ''}" id="rel">Relier cet appareil</button><p class="info" id="err" aria-live="polite"></p></div>`;
    else c = `<div class="boite pad" style="text-align:center"><p class="info">Mon code</p><p class="codg">${joli(L.code)}</p><p class="info" id="etl" aria-live="polite"></p></div><div class="boite pad"><h3>Relier un autre appareil</h3><p><b>Un ordi :</b> ouvre cette adresse dans le navigateur.</p>${adr}<p><b>Un téléphone ou une tablette Android :</b> installe l’appli.</p><p>Puis, en bas de l’accueil, touche « Mes appareils » et entre ce code. Une seule fois.</p></div><div class="duo"><button class="btn alt" id="maj">Vérifier maintenant</button><button class="btn alt" id="del">Ne plus relier</button></div>`;
    app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Mes appareils</h2></div><div class="prof" style="max-width:560px;margin:4px 0 12px"></div><div class="appa">${c}${main}</div>`;
    prof(mot || (!possible && (APPLI || SITE) ? 'L’espace en ligne qui relie tes appareils n’est pas encore branché. En attendant, tu peux copier ta progression à la main.' : !possible ? 'Cette page ne peut pas se relier aux autres. Mais j’ai mieux à te proposer.' : L.code ? 'Cet appareil est relié. Leçons, problèmes, parties : tout te suit, tu n’as plus rien à faire. Garde ce code pour toi.' : 'Commence une leçon sur un appareil, finis-la sur un autre. Il suffit de les relier une fois.'), h); dire();
    on('ret', () => show('cours')); on('cree', creer); on('maj', () => { essais = 0; synchro(); });
    on('cop', async () => { try { await navigator.clipboard.writeText('https://' + ADRESSE + '/'); prof('Adresse copiée. Envoie-la-toi, puis ouvre-la sur l’ordi.', 'joie'); } catch (e) { prof('Recopie cette adresse dans le navigateur de l’ordi.', 'joie'); } });
    let sur = 0; on('del', () => { if (!sur++) return prof('Cet appareil gardera sa progression, mais ne recevra plus rien des autres. Touche encore pour confirmer.', 'severe'); delier(); ecran('C’est fait. Cet appareil vit sa vie de son côté.'); });
    const z = $('#cod'); on('rel', () => relier(z.value)); if (z) { z.oninput = () => { z.value = joli(net(z.value).slice(0, 12)); }; z.onkeydown = e => { if (e.key === 'Enter') relier(z.value); }; }
    const dm = t => { const e = $('#codm'); if (e) e.textContent = t; }; on('exp1', async () => { const x = await EIN.coder(); $('#code').value = x; $('#code').select(); try { await navigator.clipboard.writeText(x); dm('Copie faite. Envoie-la-toi, puis colle-la sur l’autre appareil.'); } catch (e) { dm('Copie prête : sélectionne le texte et copie-le.'); } });
    on('imp1', async () => { let o; try { o = await EIN.decoder($('#code').value); } catch (e) { return dm('Cette copie n’est pas complète ou pas valable. Copie-la en entier et réessaie.'); } EIN.fusion(o); EIN.habiller(); EIN.save(); ecran('Progression récupérée et réunie avec celle-ci.'); });
  }
  const net = t => String(t).toUpperCase().replace(/[^A-Z0-9]/g, '');
  function dater() { S.tk = S.tk || {}; for (const k of DERNIER) if (!S.tk[k] && S[k] != null && !pareil(S[k], EIN.NEUF[k])) S.tk[k] = Date.now() - 1000; photo(); EIN.save(1); } // premier appareil : ce que tu as déjà choisi ici compte
  function creer() { L = { ...vierge(), code: hasard(12), moi: hasard(6) }; essais = 0; dater(); garder(); ecran('Voici ton code. Entre-le sur ton autre appareil, et je m’occupe du reste.'); synchro(); }
  async function relier(t) {
    const c = net(t), b = $('#rel'), d = x => { const e = $('#err'); if (e) e.textContent = x; if (b) b.disabled = false; }; if (c.length !== 12 || [...c].some(x => !ALPHA.includes(x))) return d('Ce code n’est pas complet. Il compte 12 signes : des lettres et des chiffres, jamais 0, 1, I, L ni O.');
    if (b) b.disabled = true; d('Je cherche ta progression…'); if (b) b.disabled = true; let I; try { I = await rpc('index', { code: c }); } catch (x) { return d(x.code ? 'L’espace en ligne ne répond pas. Réessaie dans quelques minutes.' : 'Je n’arrive pas à joindre l’espace en ligne. Vérifie ta connexion Internet et réessaie.'); }
    if (!I.some(x => x.nom === 'etat')) return d('Je ne trouve pas ce code. Vérifie-le sur l’autre appareil.'); const ici = !!$('#rel'); L = { ...vierge(), code: c, moi: hasard(6) }; essais = 0; garder(); await synchro(); if (ici && $('#rel')) ecran(essais ? 'Cet appareil est relié, mais la connexion a coupé. Je réessaie tout seul.' : 'Et voilà, cet appareil est relié. Ta progression est déjà là.');
  }
  function delier() { clearTimeout(tm); L = { ...vierge(), non: 1 }; essais = 0; depuis = 0; garder(); }

  /* ---------- Accueil ---------- */
  const bandeau = () => !possible || L.code || L.non ? '' : `<div class="band"><button id="b1"><b>${APPLI ? 'Ta progression peut te suivre partout' : 'Tu joues déjà sur ton téléphone ?'}</b><small>${APPLI ? 'Relie ton ordi et ta tablette, une seule fois.' : 'Relie cet ordi pour retrouver ta progression.'}</small></button><button class="ico" id="b0" aria-label="Plus tard" title="Plus tard">${ic('croix')}</button></div>`;
  const ligne = () => `<button class="ligne" id="mesa">${ic('lien')}<span><h3>Mes appareils</h3><small>${court()}</small></span></button>`;
  const brancher = () => { on('b1', () => ecran()); on('mesa', () => ecran()); on('b0', () => { L.non = 1; garder(); show('cours'); }); };

  /* ---------- Deux onglets ouverts : un seul enregistre, pour ne rien écraser ---------- */
  let canal = null; const onglet = hasard(6);
  function seulOnglet() {
    try { canal = new BroadcastChannel('echecs-einstein'); } catch (e) { return; } canal.postMessage(onglet); canal.onmessage = e => { if (e.data === onglet || passif) return; passif = true; clearTimeout(tm); const d = document.createElement('div'); d.className = 'lex'; d.id = 'dbl'; d.setAttribute('role', 'dialog'); d.innerHTML = '<div class="lexc"><h2>Le jeu est ouvert ailleurs</h2><p>Tu joues dans un autre onglet. Pour ne rien écraser, celui-ci s’est mis en pause.</p><p style="margin-top:14px"><button class="btn" id="dbo" style="width:100%">Continuer ici</button></p></div>'; document.body.append(d); $('#dbo').onclick = () => location.reload(); };
  }
  function demarrer() {
    seulOnglet(); photo(); if (L.code && L.base) for (const k of DERNIER) if (!pareil(S[k], L.base[k]) && !(((S.tk || {})[k] || 0) > ((L.base.tk || {})[k] || 0))) (S.tk = S.tk || {})[k] = Date.now() - 1000; // changement non daté avant une fermeture brutale
    document.addEventListener('visibilitychange', () => { if (document.hidden) partir(); else if (relie()) { essais = 0; synchro(); } }); addEventListener('online', () => { essais = 0; synchro(); });
    setInterval(() => { if (relie() && !document.hidden && !en && !essais && Date.now() - L.ok > 55000) synchro(); dire(); }, 60000); synchro();
  }
  return { ecran, montrer, synchro, marque, bandeau, ligne, brancher, demarrer, court, creer, relier, delier, partir, possible, APPLI, SITE, get passif() { return passif; }, get lien() { return L; }, get essais() { return essais; }, get occupe() { return en; } };
})();
