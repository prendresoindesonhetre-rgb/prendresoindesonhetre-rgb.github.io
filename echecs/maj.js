/* Les nouveautés arrivent toutes seules. Sur Android, la coque télécharge la nouvelle version, vérifie sa signature et la garde ;
   sur ordi, c'est le navigateur (sw.js). Ici, on choisit seulement le bon moment pour l'ouvrir : jamais pendant un exercice ou une partie. */
window.MAJ = (() => {
  const V = window.VERSION, C = window.COQUE, CLE = 'echestein-vu', { $, ic, fenetre } = EIN; let attend = 0, vieille = 0, vu = 0; try { vu = +localStorage.getItem(CLE) || 0; } catch (e) {}
  const noter = () => { vu = V.n; try { localStorage.setItem(CLE, V.n); } catch (e) {} };
  const debut = !Object.keys(EIN.S.les).length && !Object.keys(EIN.S.pz).length && !EIN.S.w && !EIN.S.p && !EIN.S.n && !EIN.S.partie; if (debut && !vu) noter(); // tout neuf : rien à annoncer
  const calme = () => !(window.GUSTAVE && GUSTAVE.etat === 'charge') && !EIN.sub && !document.body.classList.contains('jeu') && !$('.lex') && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '');
  function essai() { if (attend && calme()) { attend = 0; location.reload(); } }
  window.nouvelleVersion = () => { attend = 1; essai(); }; // appelé par la coque Android ou par le navigateur
  window.coqueVieille = () => { if (vieille) return; vieille = 1; if (calme()) EIN.show(EIN.tab); };
  const L = V.q.filter(x => !x[3] || (x[3] === 'voix' ? window.GUSTAVE && GUSTAVE.possible : C)), dateL = () => new Date(V.d + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  const bandeau = () => (vieille ? `<div class="band"><button id="mv"><b>Une nouvelle appli Android est à installer</b><small>Demande-la à Claude. Ta progression ne bouge pas.</small></button></div>` : '') + (vu < (V.s || V.n) && L.length ? `<div class="band"><button id="mn"><b>Du nouveau dans Echestein</b><small>${L.slice(0, 3).map((x, i) => i && !/^Einstein/.test(x[1]) ? x[1].charAt(0).toLowerCase() + x[1].slice(1) : x[1]).join(', ')}${L.length > 3 ? '…' : ''}</small></button><button class="ico" id="mx" aria-label="Fermer" title="Fermer">${ic('croix')}</button></div>` : '');
  const montrer = () => fenetre('Du nouveau', L.map(([k, t, x]) => `<div class="nouv">${k.startsWith('tr:') && window.TRAITS ? TRAITS.petit(...k.slice(3).split(',')) : ic(k)}<p><b>${t}</b><br>${x}</p></div>`).join('').replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»'));
  const brancher = () => { EIN.on('mn', () => { noter(); montrer(); const b = $('#mn'); if (b) b.parentNode.remove(); }); EIN.on('mx', () => { noter(); $('#mx').parentNode.remove(); }); EIN.on('mt', montrer); };
  const ligne = () => `<p class="info" style="margin-top:10px">Version du ${dateL()}${C && C.chercherMaj ? ', mise à jour toute seule' : !C && window.APPAREILS && !APPAREILS.APPLI ? ', mise à jour toute seule' : ''}. <button class="lien" id="mt">Les dernières nouveautés</button></p>`;
  const demarrer = () => { if (C && C.pret) setTimeout(() => C.pret(V.n), 600); }; // la page marche : la coque peut oublier l'ancienne version
  return { essai, bandeau, brancher, ligne, demarrer };
})();
