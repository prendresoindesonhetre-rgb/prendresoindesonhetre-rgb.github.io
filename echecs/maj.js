/* Les nouveautés arrivent toutes seules. Sur Android, la coque télécharge la nouvelle version, vérifie sa signature et la garde ;
   sur ordi, c'est le navigateur (sw.js). Ici, on choisit seulement le bon moment pour l'ouvrir : jamais pendant un exercice ou une partie. */
window.MAJ = (() => {
  const V = window.VERSION, C = window.COQUE, CLE = 'echestein-vu', { $, ic, fenetre } = EIN; let attend = 0, vieille = 0, vu = 0; try { vu = +localStorage.getItem(CLE) || 0; } catch (e) {}
  /* « Vérifier » : sur Android, la coque regarde en ligne ; sur ordi, le navigateur. etat : ce que l'on affiche sur l'accueil */
  let etat = '', t0 = Date.now(); const sw = !C && 'serviceWorker' in navigator && navigator.serviceWorker.controller, peut = () => !!(C && C.chercherMaj || sw), jourV = () => new Date(V.d + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
  const texte = () => etat === 'cherche' ? 'Je regarde…' : etat === 'prete' ? 'Nouvelle version prête, je l’ouvre…' : etat === 'rien' ? `Tu as la dernière version, la ${V.n}` : etat === 'echec' ? 'Pas d’Internet. Réessaie plus tard' : `Version ${V.n}, du ${jourV()}${peut() ? '. Touche pour vérifier' : ''}`, dessine = () => { const z = $('#majt'); if (z) z.textContent = texte(); };
  const rang = () => `<button class="ligne" id="majl" style="margin-top:10px">${ic('maj')}<span><h3>Mises à jour</h3><small id="majt" aria-live="polite">${texte()}</small></span></button>`;
  function verifier(clic) { t0 = Date.now(); if (!peut()) return; if (clic) { etat = 'cherche'; dessine(); setTimeout(() => { if (etat !== 'cherche') return; etat = navigator.onLine === false ? 'echec' : 'rien'; dessine(); }, C ? 25000 : 9000); } if (C) C.chercherMaj(); else navigator.serviceWorker.getRegistration().then(r => r && r.update()).catch(() => {}); }
  window.majEtat = e => { if (etat !== 'cherche' && e !== 'prete') return; etat = e === 'coque' ? '' : e; dessine(); }; // dit par la coque quand elle a regardé
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - t0 > 3e5) verifier(); }); // l'appli revient devant : il y a peut-être du nouveau
  const noter = () => { vu = V.n; try { localStorage.setItem(CLE, V.n); } catch (e) {} };
  const debut = !Object.keys(EIN.S.les).length && !Object.keys(EIN.S.pz).length && !EIN.S.w && !EIN.S.p && !EIN.S.n && !EIN.S.partie; if (debut && !vu) noter(); // tout neuf : rien à annoncer
  const calme = () => !(window.GUSTAVE && GUSTAVE.etat === 'charge') && !EIN.sub && !document.body.classList.contains('jeu') && !$('.lex') && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '');
  function essai() { if (attend && calme()) { attend = 0; location.reload(); } else pastille(); }
  /* Pendant un exercice ou une partie, on ne coupe rien : une pastille, en haut. Je la touche, la nouvelle version s'ouvre, et je reviens où j'étais */
  const LA = 'echestein-la'; let tp = 0; function pastille() {
    clearTimeout(tp); if (!attend) return; tp = setTimeout(essai, 1500); const h = $('.top'); if (!h || $('#npv') || !document.body.classList.contains('jeu')) return; const b = document.createElement('button'); b.id = 'npv'; b.type = 'button'; b.setAttribute('aria-label', 'Ouvrir la nouvelle version'); b.innerHTML = ic('maj') + '<span>Nouvelle version</span>'; b.onclick = ouvrir; h.append(b);
  }
  function ouvrir() { try { sessionStorage.setItem(LA, JSON.stringify(EIN.ici() || {})); } catch (e) {} EIN.save(1); $('#npv').querySelector('span').textContent = 'Je l’ouvre…'; attend = 0; clearTimeout(tp); setTimeout(() => location.reload(), 350); }
  function revenir() { let x = null; try { x = JSON.parse(sessionStorage.getItem(LA) || 'null'); sessionStorage.removeItem(LA); } catch (e) {} if (!x || !x.k) return; noter(); setTimeout(() => { if (x.k === 'partie') { if (EIN.S.partie) EIN.partie(EIN.S.partie); } else if (x.k === 'caf') { const b = $('#caf'); if (b) b.click(); } else if (x.k === 'pb') EIN.probleme(x.th, x.i); }, 60); }
  setInterval(() => { if (!document.hidden && !attend) verifier(); }, 6e5); // on reste longtemps dans l'appli : elle regarde toutes les dix minutes
  window.nouvelleVersion = () => { attend = 1; etat = 'prete'; dessine(); setTimeout(essai, etat === 'prete' ? 400 : 0); }; // appelé par la coque Android ou par le navigateur
  window.coqueVieille = () => { if (vieille) return; vieille = 1; if (calme()) EIN.show(EIN.tab); };
  const L = V.q.filter(x => !x[3] || (x[3] === 'voix' ? window.GUSTAVE && GUSTAVE.possible : C)), dateL = () => new Date(V.d + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  const bandeau = () => (vieille ? `<div class="band"><button id="mv"><b>Une nouvelle appli Android est à installer</b><small>Demande-la à Claude. Ta progression ne bouge pas.</small></button></div>` : '') + (vu < (V.s || V.n) && L.length ? `<div class="band"><button id="mn"><b>Du nouveau dans Echestein</b><small>${L.slice(0, 3).map((x, i) => i && !/^Einstein/.test(x[1]) ? x[1].charAt(0).toLowerCase() + x[1].slice(1) : x[1]).join(', ')}${L.length > 3 ? '…' : ''}</small></button><button class="ico" id="mx" aria-label="Fermer" title="Fermer">${ic('croix')}</button></div>` : '');
  const montrer = () => fenetre('Du nouveau', L.map(([k, t, x]) => `<div class="nouv">${k.startsWith('tr:') && window.TRAITS ? TRAITS.petit(...k.slice(3).split(',')) : ic(k)}<p><b>${t}</b><br>${x}</p></div>`).join('').replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»'));
  const brancher = () => { EIN.on('mn', () => { noter(); montrer(); const b = $('#mn'); if (b) b.parentNode.remove(); }); EIN.on('mx', () => { noter(); $('#mx').parentNode.remove(); }); EIN.on('mt', montrer); EIN.on('majl', () => verifier(1)); };
  const ligne = () => `<p class="info" style="margin-top:10px">Version ${V.n}, du ${dateL()}${C && C.chercherMaj ? ', mise à jour toute seule' : !C && window.APPAREILS && !APPAREILS.APPLI ? ', mise à jour toute seule' : ''}. <button class="lien" id="mt">Les dernières nouveautés</button></p>`;
  const demarrer = () => { revenir(); if (C && C.pret) setTimeout(() => C.pret(V.n), 600); }; // la page marche : la coque peut oublier l'ancienne version
  return { essai, bandeau, brancher, ligne, rang, verifier, demarrer };
})();
