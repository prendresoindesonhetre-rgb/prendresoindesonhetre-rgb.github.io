/* Rappel quotidien de la séance (appli Android) : une notification à l'heure choisie, seulement s'il reste quelque chose à faire. */
window.RAPPEL = (() => {
  const C = window.COQUE && window.COQUE.rappel ? window.COQUE : null; if (!C) return null;
  const { $, ic, box, on, fenetre } = EIN, lu = () => { try { return JSON.parse(C.rappel()); } catch (e) { return { h: -1, m: 0, droit: true }; } };
  const dit = (h, m) => `${h} h${m ? ' ' + String(m).padStart(2, '0') : ''}`, deux = x => String(x).padStart(2, '0');
  const ligne = () => { const r = lu(), a = r.h >= 0; return `<button class="ligne rapp" id="rapp">${ic('cloche')}<span>${a ? 'Rappel à ' + dit(r.h, r.m) : 'Me rappeler mon entraînement'}<small>${a ? r.droit ? 'Seulement s’il n’est pas fini' : 'Les notifications sont bloquées, touche pour les autoriser' : 'Une notification par jour, à ton heure'}</small></span></button>`; };
  let tm = 0; const tenir = () => { clearTimeout(tm); const d = new Date(); C.seance(`${d.getFullYear()}-${deux(d.getMonth() + 1)}-${deux(d.getDate())}`, EIN.resteJour().join(', ')); }, marque = () => { clearTimeout(tm); tm = setTimeout(tenir, 700); };
  function ouvrir(h0, m0) {
    const r = lu(), a = r.h >= 0; let h = h0 >= 0 ? h0 : a ? r.h : 18, m = h0 >= 0 ? m0 || 0 : a ? r.m : 30;
    const d = fenetre('Rappel quotidien', `<p>À quelle heure veux-tu que je t’appelle ? Si ton entraînement est déjà fini, je te laisse tranquille.</p><div class="chips" role="group" aria-label="Heure">${[[8, 0], [12, 30], [18, 30], [20, 30]].map(([x, y]) => `<button data-h="${x}" data-m="${y}">${dit(x, y)}</button>`).join('')}</div><label for="rh" style="display:block;margin:4px 0 6px">Ou une autre heure</label><input type="time" id="rh" class="champ" value="${deux(h)}:${deux(m)}" style="max-width:190px">${a && !r.droit ? '<p class="info" style="margin-top:12px">Android bloque les notifications d’Echestein. Touche « Garder ce rappel » pour les autoriser.</p>' : ''}<p style="margin-top:16px"><button class="btn" id="rok" style="width:100%">${a ? 'Garder ce rappel' : 'Activer le rappel'}</button></p>${a ? '<p><button class="btn alt" id="rno" style="width:100%">Ne plus me rappeler</button></p>' : ''}`);
    const c = d.querySelector('#rh'), vue = () => { d.querySelectorAll('[data-h]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.h === h && +b.dataset.m === m)); c.value = `${deux(h)}:${deux(m)}`; }; vue();
    d.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { h = +b.dataset.h; m = +b.dataset.m; vue(); }); c.onchange = () => { const x = c.value.split(':'); if (x.length > 1) { h = +x[0]; m = +x[1]; vue(); } };
    d.querySelector('#rok').onclick = () => { tenir(); C.rappelA(h, m); window.lexFermer(); refaire(); }; const n = d.querySelector('#rno'); if (n) n.onclick = () => { C.rappelA(-1, 0); window.lexFermer(); refaire(); };
  }
  const brancher = () => on('rapp', () => ouvrir()), refaire = () => { const z = $('#rapp'); if (z) { z.outerHTML = ligne(); brancher(); } };
  window.rappelChange = refaire; document.addEventListener('visibilitychange', () => { if (document.hidden) tenir(); else refaire(); });
  return { ligne, brancher, marque, tenir, ouvrir };
})();
