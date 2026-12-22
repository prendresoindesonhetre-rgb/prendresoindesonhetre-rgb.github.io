{
const { Game, START, name, from, to, promo, flag } = Chess;
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pick = a => a[Math.floor(Math.random() * a.length)];
const jour = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };

/* ---------- Sauvegarde ---------- */
const KEY = 'echecs-einstein-1';
let S = { les: {}, exam: {}, pz: {}, miss: [], serie: 0, best: 0, ouv: {}, fin: {}, w: 0, n: 0, p: 0, elo: 800, mots: 1, guide: 1, rev: {}, fautes: [], hist: [], acquis: 0, nivE: null, look: null, cam: 1, bar: 0, jour: {}, partie: null };
const NEUF = JSON.parse(JSON.stringify({ ...S, look: LOOK0 }));
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
S.look = { ...LOOK0, ...(S.look || {}), set: { ...LOOK0.set, ...((S.look || {}).set || {}) } }; appliquer(S.look);
const save = muet => { const A = window.APPAREILS; if (A) { if (A.passif) return; if (!muet) A.marque(); } if (window.RAPPEL) RAPPEL.marque(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const auj = () => { if (S.jour.d !== jour()) S.jour = { d: jour(), l: 0, p: 0, g: 0, r: 0 }; return S.jour; };

/* ---------- Icônes ---------- */
const I = {
  cours: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14"/>', pb: '<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 3H9c0-1 0-2-1-3z"/>',
  jouer: '<path d="M8 21h8M9 18h6l-1-7h-4zM12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/>', ouv: '<path d="M6 3v18M6 8h6a4 4 0 0 1 4 4v9M6 14h4M13 18l3 3 3-3"/>', fin: '<path d="M5 21V4M5 4h13l-3 4 3 4H5"/>',
  film: '<path d="M7 5l12 7-12 7z"/>', back: '<path d="M15 5l-7 7 7 7"/>', prev: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>', first: '<path d="M18 5l-7 7 7 7M7 5v14"/>', last: '<path d="M6 5l7 7-7 7M17 5v14"/>',
  son: '<path d="M4 10v4h4l5 4V6l-5 4zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>', muet: '<path d="M4 10v4h4l5 4V6l-5 4zM17 10l4 4M21 10l-4 4"/>', cloche: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
  trait: '<path d="M5 19L18.500 5.500M9 5h10v10"/>', gomme: '<path d="M9 20h11M4 14.500L13 5l6.500 6-8.500 9H8.500zM8.500 9.800l6.500 6"/>', jauge: '<path d="M4 18a8.500 8.500 0 1 1 16 0M12 16l4-5M12 16v.01"/>',
  cote: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M13 5v14M7 10l-2 2 2 2M5 12h5"/>',
  undo: '<path d="M8 5L4 9l4 4M4 9h10a6 6 0 0 1 0 12h-3"/>', flip: '<path d="M7 4v14M4 7l3-3 3 3M17 20V6M14 17l3 3 3-3"/>', idea: '<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 3H9c0-1 0-2-1-3z"/>',
  bar: '<path d="M4 20h16M7 16v-5M12 16V5M17 16V9"/>', flag: '<path d="M6 21V4h12l-3 4 3 4H6"/>', copy: '<path d="M9 9h11v11H9zM5 15H4V4h11v1"/>', redo: '<path d="M20 12a8 8 0 1 1-3-6l3 2M20 3v5h-5"/>', ok: '<path d="M4 12l5 6L20 6"/>', lire: '<path d="M4 7V4h16v3M12 4v16M9 20h6"/>', bous: '<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>', aide: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.4-1 .9-1 1.700M12 16.500v.01"/>', croix: '<path d="M6 6l12 12M18 6L6 18"/>', epee: '<path d="M20 4l-9 9M20 4l-1 5-8 7-3-3 7-8zM6 12l6 6M8 16l-4 4"/>', coupe: '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 3.500 5M17 6h3c0 3-1 5-3.500 5M12 14v4M8 21h8M9.500 18h5v3h-5z"/>', coach: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3-8 8-8s8 3 8 8M16 3l3 2"/>', arch: '<path d="M4 5h16v4H4zM6 9v11h12V9M10 13h4"/>', lien: '<rect x="2" y="4" width="14" height="11" rx="1.500"/><path d="M5 19h6M8 15v4"/><rect x="15" y="9" width="7" height="12" rx="1.500" fill="var(--pan)"/><path d="M18 18h1"/>', pal: '<path d="M12 3a9 9 0 1 0 0 18c2 0 2-2 1-3s0-3 2-3h3a3 3 0 0 0 3-3c0-5-4-9-9-9z"/><path d="M7.500 11v.01M11 7.500v.01M15.500 9v.01" stroke-width="3"/>'
};
const ic = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`, chev = '<svg class="ch" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>';
const box = f => `<span class="box">${f ? ic('ok') : ''}</span>`;
const bi = (id, k, l, x = '') => `<button class="ico" id="${id}" aria-label="${l}" title="${l}" ${x}>${ic(k)}</button>`;

/* ---------- Einstein (dessin original) ---------- */
const CAPUCHE = () => { const [a, b, c] = UNIVERS.CAPES[(LOOK.set.K || '').split('-')[0]] || ['#4d6173', '#37495a', '#1a2833']; return CAP0.replace(/#4d6173/g, a).replace(/#37495a/g, b).replace(/#1a2833/g, c); }, CAP0 = '<g stroke="#0b1c28" stroke-width="2.5" stroke-linejoin="round"><path fill="#4d6173" d="M12 26L10-20Q30-14 44 8Z"/><path fill="#37495a" d="M108 26L110-20Q90-14 76 8Z"/><path fill="#1a2833" d="M17 14L17-9Q28-4 35 8ZM103 14L103-9Q92-4 85 8Z"/><path fill="#4d6173" d="M60-6Q2-6-2 46L-7 58 1 60-4 76 5 78 2 94 12 98 14 112H106L108 98 118 94 115 78 124 76 119 60 127 58 122 46Q118-6 60-6Z"/></g><path fill="#37495a" d="M60-4.5Q116-5 120 46L125 57 117 60 122 75 113 78 116 93 107 97 105 111H78Q112 60 92 18 80 2 60-4.500Z"/><ellipse cx="60" cy="42" rx="41" ry="33" fill="#eef0ea"/>'; // avec un décor de loups
function einstein(h = 'joie', grand) {
  const B = { joie: ['M37 49q8-6 16-1', 'M67 48q8-5 16 1', 'M50 84q10 9 20 0'], pense: ['M37 45q8-6 16 1', 'M67 50q8-3 16 0', 'M53 86h13'], severe: ['M37 45l17 6', 'M66 51l17-6', 'M51 88q9-6 18 0'] }[h];
  const L = LOOK.uni; return `<svg viewBox="${L ? `-8 -24 136 ${grand ? 162 : 134}` : `0 ${grand ? 0 : 6} 120 ${grand ? 138 : 104}`}" role="img" aria-label="Einstein">${L ? CAPUCHE() : ''}
<path d="M8 138q2-32 34-36h36q32 4 34 36z" fill="#b5613f"/><path d="M78 102q32 4 34 36H88z" fill="#96492d"/><path d="M42 102l18 17 18-17-6-8H48z" fill="#f6f2e4"/><path d="M42 102l18 17-10 9zM78 102l-18 17 10 9z" fill="#8a4128"/>
<g fill="#eef0ea"><circle cx="24" cy="50" r="16"/><circle cx="17" cy="34" r="13"/><circle cx="30" cy="21" r="14"/><circle cx="48" cy="14" r="13"/><circle cx="68" cy="13" r="13"/><circle cx="88" cy="20" r="14"/><circle cx="102" cy="34" r="13"/><circle cx="97" cy="51" r="15"/><circle cx="20" cy="64" r="10"/><circle cx="101" cy="65" r="10"/></g>
<g fill="none" stroke="#c4cdc4" stroke-width="2" stroke-linecap="round"><path d="M10 40q8-2 12 6M24 14q6 4 5 12M48 6q4 6 2 12M76 6q-4 6-2 12M98 16q-6 4-6 12M110 42q-8-2-13 5M14 66q7-4 11 1M106 66q-6-4-10 1"/></g>
<path d="M30 48q0-26 30-26t30 26q0 22-8 34-9 14-22 14T38 82q-8-12-8-34z" fill="#efc19c"/><path d="M74 25q16 6 16 23 0 22-8 34-9 14-22 14 14-10 17-34 1-20-3-37z" fill="#dfa67d"/>
<circle cx="29" cy="60" r="6" fill="#efc19c"/><circle cx="91" cy="60" r="6" fill="#dfa67d"/><path d="M46 34q14-4 28 0M49 39q11-3 22 0" stroke="#c98d66" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<g fill="#fff"><ellipse cx="46" cy="58" rx="6.5" ry="5.5"/><ellipse cx="74" cy="58" rx="6.5" ry="5.5"/></g><g fill="#3a2a22"><circle cx="${h === 'pense' ? 48 : 46}" cy="${h === 'pense' ? 56 : 58}" r="3"/><circle cx="${h === 'pense' ? 76 : 74}" cy="${h === 'pense' ? 56 : 58}" r="3"/></g>
<g stroke="#e4e8e0" stroke-width="5" fill="none" stroke-linecap="round"><path d="${B[0]}"/><path d="${B[1]}"/></g><path d="M60 56q-8 13-6 16 6 5 12 0 2-3-6-16" fill="#e2a87e"/>
<path class="bo" d="${B[2]}" stroke="#7a3527" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M60 73q-9-3-18 9 8 3 18-1 10 4 18 1-9-12-18-9z" fill="#dfe4dc"/></svg>`;
}
/* Les raccourcis (Cf3, Dxe5+…) sont écrits en toutes lettres, sauf si l'on choisit les raccourcis */
const PIECE = { R: 'roi', D: 'dame', T: 'tour', F: 'fou', C: 'cavalier' };
const colle = h => h.replace(/(\S) ([!?:;»%])/g, '$1\u00a0$2').replace(/« /g, '«\u00a0'); // jamais de « ! » seul en début de ligne
function mots(t, tout) { // tout : en toutes lettres même si l'écran montre les raccourcis (pour la voix)
  t = String(t); if (!S.mots && !tout) return colle(t); const fin = x => x === '+' ? ' (échec)' : x === '#' ? ' (échec et mat)' : '', maj = (o, x) => /(^|[.!?…>]\s*)$/.test(t.slice(0, o).replace(/<[^>]+>/g, '').replace(/\d+[.…]\s*$/, 'x')) ? x.charAt(0).toUpperCase() + x.slice(1) : x;
  return colle(t.replace(/O-O-O([+#]?)|O-O([+#]?)|(?<![\wÀ-ÿ])([RDTFC])([a-h]?[1-8]?)(x?)([a-h][1-8])([+#]?)(?![\wÀ-ÿ])|(?<![\wÀ-ÿ])([a-h])x([a-h][1-8])(?:=([DTFC]))?([+#]?)(?![\wÀ-ÿ])|(?<![\wÀ-ÿ])([a-h][18])=([DTFC])([+#]?)/g, (m, g1, g2, p, d, x, c, e, pf, pc, pp, pe, qc, qp, qe, o) =>
    m.startsWith('O-O-O') ? maj(o, 'grand roque') + fin(g1) : m.startsWith('O-O') ? maj(o, 'petit roque') + fin(g2) : p ? maj(o, PIECE[p]) + (d ? ` (venant de ${d})` : '') + (x ? ' prend ' : ' ') + c + fin(e) : pf ? maj(o, `pion ${pf} prend ${pc}`) + (pp ? ` et devient ${PIECE[pp]}` : '') + fin(pe) : maj(o, `pion ${qc} devient ${PIECE[qp]}`) + fin(qe)));
}
const nc = x => S.mots && /^[a-h][1-8]/.test(x) && !x.includes('=') ? 'pion ' + x.replace(/\+$/, ' (échec)').replace(/#$/, ' (échec et mat)') : x; // nomme aussi les pions
const figurine = (san, blanc) => { // petit dessin de la pièce à la place de la lettre
  if (!S.mots) return san; if (san[0] === 'O') return (san.startsWith('O-O-O') ? 'grand roque' : 'petit roque') + san.replace(/[O-]/g, ''); const k = { R: 'K', D: 'Q', T: 'R', F: 'B', C: 'N' }[san[0]] || 'P';
  return `<span class="fig${enLoup(k) ? blanc ? ' fw' : ' fn' : ''}">${miniDessin((blanc ? 'w' : 'b') + k)}</span>` + san.replace(/^[RDTFC]/, '').replace('x', '×').replace(/=([DTFC])/, (m, l) => ' ' + PIECE[l]);
};
const prof = (t, h, brut) => { const p = $('.prof'); if (!p) return; const X = window.VOIX && VOIX.possible; p.classList.toggle('long', t.length > 190); p.innerHTML = (X ? VOIX.portrait(einstein(h)) : einstein(h)) + `<div class="bulle" aria-live="polite"><div>${brut ? t : mots(t)}</div></div>`; const b = $('.bas'); if (b) b.scrollTop = 0; if (X) VOIX.dire(t, brut); };
const MOTS = [['Matériel', 'L’ensemble de tes pièces, compté en points.'], ['Pièce en prise', 'Une pièce que l’adversaire peut capturer avec profit.'], ['Protéger', 'Pouvoir reprendre si la pièce est capturée.'], ['Échange', 'Chacun prend une pièce de valeur proche.'], ['Développer', 'Sortir ses cavaliers et ses fous de leur case de départ.'], ['Centre', 'Les cases d4, e4, d5 et e5 : qui les contrôle domine le jeu.'], ['Initiative', 'Être celui qui menace, et oblige l’autre à répondre.'], ['Temps', 'Un coup. « Perdre un temps », c’est jouer un coup inutile.'], ['Colonne ouverte', 'Une colonne sans aucun pion : idéale pour une tour.'], ['Pion passé', 'Un pion que plus aucun pion adverse ne peut arrêter.'], ['Pion isolé', 'Un pion sans pion ami sur les colonnes voisines.'], ['Clouage', 'Une pièce ne peut pas bouger sans exposer une plus précieuse derrière.'], ['Fourchette', 'Une pièce attaque deux cibles à la fois.'], ['Enfilade', 'La pièce précieuse est devant : elle s’écarte, celle de derrière tombe.'], ['Découverte', 'Une pièce s’écarte et libère le tir d’une autre.'], ['Avant-poste', 'Une case avancée d’où aucun pion ne peut te chasser.'], ['Sacrifice', 'Donner du matériel exprès pour obtenir mieux.'], ['Couloir', 'La dernière rangée, où le roi peut être enfermé par ses pions.'], ['Opposition', 'Deux rois face à face : celui qui doit jouer cède le passage.'], ['Promotion', 'Un pion arrivé au bout devient une dame ou une autre pièce.'], ['Pat', 'Aucun coup légal, mais pas d’échec : partie nulle.'], ['Menace', 'Ce qu’il jouerait au coup suivant si tu ne réagis pas.'], ['Parade', 'Un coup qui répond à une menace.'], ['Tenir', 'Se défendre sans rien perdre d’important.'], ['Position', 'Toutes les pièces telles qu’elles sont placées à un moment donné.'], ['Avantage', 'Être mieux que l’autre : plus de pièces, ou des pièces mieux placées.']];
const pcV = v => Math.round(100 * cote(v)), prD = d => Math.round(preci(d));
const AIDES = () => [
  ['pct', 'Les pourcentages', 'Tes chances dans la partie', `<p><b>C’est à peu près tes chances de l’emporter.</b> 50 % veut dire que la partie est équilibrée. Au-dessus, tu es mieux ; en dessous, c’est l’adversaire.</p><p>Plus précisément, c’est le score que tu peux espérer : une victoire compte 1, une nulle compte une moitié. À 60 %, tu ne gagnes donc pas forcément 6 parties sur 10, mais gains et nulles réunis donnent cette moyenne.</p><h4>Comment c’est calculé</h4><p>1. J’essaie des milliers de suites possibles et je note la position en « équivalent pions ».<br>2. Je transforme cette note en pourcentage. Déplace le curseur pour voir :</p><div class="sim"><input type="range" id="simv" min="-900" max="900" step="25" value="100" aria-label="Avantage en pions"><p id="simt"></p><div class="jauge"><i id="simj"></i></div></div><p>Remarque : passer de 0 à +2 change beaucoup tes chances, passer de +7 à +9 presque rien, car la partie est déjà gagnée.</p><p class="info">C’est une estimation pour deux joueurs réguliers. Entre débutants, une position « perdue » se retourne souvent : ne baisse jamais les bras.</p>`],
  ['coa', 'La partie avec ton coach', 'Un objectif, un plan, un bilan', `<p>Je choisis <b>un objectif</b> d’après tes erreurs passées. Tu peux en prendre un autre. Pendant la partie, touche le titre pour le revoir.</p><p><b>À ton tour,</b> je te dis son idée et ton plan. De temps en temps, je te pose une question : tu réponds en touchant une pièce.</p><p><b>Les 3 possibilités</b> te montrent trois coups, dont un piège. Touche-les pour voir où chacun mène. « = » veut dire que rien n’est perdu, « +3 » que tu gagnes 3 points, « −3 » que tu les perds.</p><p><b>À chaque erreur,</b> la partie s’arrête. Tu regardes la conséquence, puis tu rejoues ton coup ou tu continues.</p><p class="info">Cette partie ne change pas ton Elo estimé.</p>`],
  ['fle', 'Mes flèches', 'Réfléchir avant de jouer', `<p><b>Touche la flèche en haut de l’écran</b>, puis glisse d’une case à l’autre. Touche une case pour la colorer. Le même trait une deuxième fois s’efface. Sur ordi, le clic droit marche sans rien allumer.</p><p>Donne un sens aux couleurs. Par exemple, orange pour ce que tu menaces, bleu pour ce que tu défends, violet pour ton plan.</p><h4>Essayer une idée avant de la jouer</h4><p>Dans une partie contre moi, une flèche posée sur un coup possible reçoit tout de suite son icône : étoile, pouce, « ? »… Compare deux ou trois idées, puis touche la ligne « Ton idée » pour savoir pourquoi.</p><p class="info">C’est une aide : la partie ne change alors pas ton Elo estimé.</p>`],
  ['eva', 'L’évaluation (+1,2 ou −0,8)', 'L’avantage mesuré en pions', `<p><b>+1,0 = un avantage qui vaut un pion.</b> Le signe + est pour le joueur dont on parle, le signe − contre lui.</p><p>Elle additionne le matériel (tes pièces) et la qualité de la position : activité des pièces, sécurité du roi, structure des pions. On peut donc avoir autant de pièces que l’autre et être à +1.</p><div class="tb">${[[0, 'Égalité'], [100, 'Léger avantage, un pion'], [300, 'Une pièce d’avance'], [500, 'Une tour d’avance'], [900, 'Une dame d’avance']].map(([v, t]) => `<div><b>${note(v)}</b><span>${t}</span><i>${pcV(v)} %</i></div>`).join('')}</div><p class="info">« Mat en 3 » veut dire que la victoire est forcée en 3 coups, quoi que fasse l’autre.</p>`],
  ['pts', 'Les points des pièces', 'Pion 1, cavalier 3, fou 3, tour 5, dame 9', `<div class="tb">${[['P', 1], ['N', 3], ['B', 3], ['R', 5], ['Q', 9]].map(([k, v]) => `<div><span class="fig2">${dessin('w' + k)}</span><span>${NOMP[k]}</span><i>${v} point${v > 1 ? 's' : ''}</i></div>`).join('')}</div><p>Le roi n’a pas de points : le perdre, c’est perdre la partie. Au départ, chacun a <b>39 points</b>.</p><p>Ces points servent à juger un échange. Donner un cavalier (3) pour une tour (5) te rapporte 2. Donner une dame (9) pour une tour (5) te coûte 4.</p><p class="info">Ce ne sont pas des points que l’on marque : seul le mat gagne la partie. Pendant une partie, touche la ligne des pièces au-dessus de l’échiquier pour le détail.</p>`],
  ['pre', 'La précision', 'La note de l’ensemble de tes coups', `<p><b>100 % = tu as toujours joué le meilleur coup.</b> Chaque coup reçoit une note selon les chances qu’il t’a fait perdre, puis on fait la moyenne.</p><div class="tb">${[0, .02, .05, .1, .2, .3].map(d => `<div><b>${d ? '−' : ''}${Math.round(d * 100)} %</b><span>${d ? 'de chances perdues sur le coup' : 'rien de perdu'}</span><i>note ${prD(d)}</i></div>`).join('')}</div><p class="info">La précision ne dit pas qui a gagné. On peut perdre avec 85 % sur une seule gaffe, et gagner avec 60 % si l’autre joue encore moins bien.</p>`],
  ['jug', 'Les jugements', 'Brillant, erreur, gaffe…', ['br', 'gr', 'me', 'ex', 'bo', 'th', 'fo', 'im', 'er', 'mi', 'ga'].map(k => `<p>${etiq(k)} ${CRIT[k]}</p>`).join('') + '<p class="info">Exemple : tes chances passent de 62 % à 40 %. Tu perds 22 points, c’est une gaffe.</p>'],
  ['elo', 'L’Elo', 'Le niveau d’un joueur', `<p>Un nombre qui monte quand tu gagnes et baisse quand tu perds. Battre plus fort que soi rapporte beaucoup, battre plus faible presque rien.</p><div class="tb">${[[0, 50], [100, 64], [200, 76], [400, 91]].map(([d, q]) => `<div><b>+${d}</b><span>d’Elo de plus que l’autre</span><i>${q} % espérés</i></div>`).join('')}</div><p>Repères : débutant sous 1000, joueur de club vers 1400 à 1800, maître à partir de 2200.</p><p class="info">Les Elo de cette appli sont estimés entre ses propres niveaux. Ton Elo officiel ne s’obtient qu’en tournoi.</p>`],
  ['mou', 'Comment bougent les pièces', 'Et leur lettre abrégée', [['K', 'Roi', 'R', 'Une case dans toutes les directions.'], ['Q', 'Dame', 'D', 'Lignes droites et diagonales, sans limite.'], ['R', 'Tour', 'T', 'Lignes droites, sans limite.'], ['B', 'Fou', 'F', 'Diagonales, sans limite.'], ['N', 'Cavalier', 'C', 'En L : deux cases puis une sur le côté. Il saute.'], ['P', 'Pion', 'rien', 'Avance tout droit, prend en diagonale.']].map(([k, n, l, t]) => `<div class="lp"><span class="fig2">${dessin('w' + k)}</span><b>${n}</b><i>${l}</i><small>${t}</small></div>`).join('')],
  ['sym', 'Les symboles des coups', 'x, +, #, O-O…', [['e4', 'colonne e, rangée 4 : chaque case se lit lettre puis chiffre'], ['x', 'prend une pièce'], ['+', 'échec au roi'], ['#', 'échec et mat'], ['O-O', 'petit roque'], ['O-O-O', 'grand roque'], ['=D', 'le pion devient dame'], ['Cf3', 'cavalier va en f3'], ['Dxe5+', 'dame prend en e5, avec échec']].map(([a, b]) => `<div class="ls"><i>${a}</i><span>${b}</span></div>`).join('')],
  ['voc', 'Le vocabulaire', MOTS.length + ' mots expliqués simplement', MOTS.map(([a, b]) => `<p><b>${a} :</b> ${b}</p>`).join('')]
];
function fenetre(titre, html, fini) { // fenêtre posée sur la partie
  const d = document.createElement('div'); d.className = 'lex'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', titre); d.innerHTML = `<div class="lexc"><div class="top"><h2>${titre}</h2>${bi('lx', 'croix', 'Fermer')}</div>${html}</div>`;
  const fermer = () => { d.remove(); if (fini) fini(); }; d.onclick = e => { if (e.target === d) fermer(); }; document.body.append(d); d.querySelector('#lx').onclick = fermer; window.lexFermer = fermer; return d;
}
function lexique(ouvre) { // tout ce qu'il faut savoir, sans quitter la partie
  let change = 0; const o = typeof ouvre === 'string' ? ouvre : '', d = fenetre('Tout comprendre', `<button class="row ${S.mots ? 'fait' : ''}" id="lm" role="switch"></button><div id="lvo" style="margin:8px 0 14px"></div>` + AIDES().map(([k, t, x, h]) => `<details data-a="${k}" ${k === o ? 'open' : ''}><summary><span><h3>${t}</h3><small>${x}</small></span>${chev}</summary><div class="lc">${colle(h)}</div></details>`).join(''), () => { if (change && window.relire) window.relire(); });
  if (window.VOIX && VOIX.possible) VOIX.reglages(d.querySelector('#lvo')); const lm = d.querySelector('#lm'), vue3 = () => { lm.className = 'row' + (S.mots ? ' fait' : ''); lm.setAttribute('aria-checked', !!S.mots); lm.innerHTML = `${box(S.mots)}<span>Écrire les coups en toutes lettres<small>« ${S.mots ? 'Cavalier prend e5' : 'Cxe5'} »</small></span>`; }; vue3(); lm.onclick = () => { S.mots = S.mots ? 0 : 1; change = 1; save(); vue3(); };
  const v = d.querySelector('#simv'), maj = () => { const x = +v.value; d.querySelector('#simt').innerHTML = `Avantage de <b>${note(x)}</b> : tes chances sont de <b>${pcV(x)} %</b>`; d.querySelector('#simj').style.width = pcV(x) + '%'; }; v.oninput = maj; maj(); if (o) d.querySelector(`[data-a=${o}]`).scrollIntoView();
}
/* Pièces des deux camps */
const inventaire = (g, c) => [5, 4, 3, 2, 1].map(p => cases(s => g.b[s] === p * c)), total = I2 => I2.reduce((t, l, i) => t + l.length * [9, 5, 3, 3, 1][i], 0);
const enPoints = d => d > 0 ? '+' + d : d < 0 ? '−' + -d : ''; // où j'en suis : pions d'avance ou de retard
function bandeau(g, C) { const z = $('#mat'); if (!z) return; const w = inventaire(g, 1), b = inventaire(g, -1), d = (total(w) - total(b)) * C, li = (I2, k, moi) => `<span class="cp${moi ? ' moi' : ''}">${I2.map((l, i) => `<span class="${l.length ? '' : 'nul'}">${miniDessin(k + 'QRBNP'[i])}${l.length}</span>`).join('')}<b>${total(I2)}</b></span>`; const av = z.dataset.d; z.dataset.d = d; z.innerHTML = li(w, 'w', C > 0) + `<span class="pts ${d > 0 ? 'av' : d < 0 ? 're' : ''}${av !== undefined && +av !== d ? ' bat' : ''}">${enPoints(d) || '='}</span>` + li(b, 'b', C < 0); z.setAttribute('aria-label', `Pièces : toi ${total(C > 0 ? w : b)} points, l’adversaire ${total(C > 0 ? b : w)}. ${d ? (d > 0 ? 'Tu as ' : 'Il a ') + Math.abs(d) + ' de plus.' : 'Égalité.'} Toucher pour le détail`); }
function detailPieces(g, C, normal) {
  const M = inventaire(g, C), L = inventaire(g, -C), d = total(M) - total(L), N0 = [1, 2, 2, 2, 8], cm = C > 0 ? 'w' : 'b', cl = C > 0 ? 'b' : 'w', col = (I2, k) => I2.map((l, i) => `<div class="inv"><span class="fig2">${dessin(k + 'QRBNP'[i])}</span><b>${l.length}</b><span>${['dame', 'tour', 'fou', 'cavalier', 'pion'][i]}${l.length > 1 && i !== 9 ? 's' : ''}<small>${l.length ? l.map(name).join(', ') : 'plus aucun' + (i < 2 ? 'e' : '')}</small></span></div>`).join(''), perdu = (I2, k) => { const h = I2.map((l, i) => dessin(k + 'QRBNP'[i]).repeat(Math.max(0, N0[i] - l.length))).join(''); return h ? `<div class="per">${h}</div>` : '<p class="info">Rien pour l’instant.</p>'; };
  fenetre('Les pièces', `<p style="margin-bottom:12px">${d > 0 ? `Tu as <b>${d} point${d > 1 ? 's' : ''} de plus</b>. Échanger des pièces t’arrange.` : d < 0 ? `Tu as <b>${-d} point${d < -1 ? 's' : ''} de moins</b>. Garde les pièces et cherche des menaces.` : 'Vous avez <b>autant de points</b>.'}</p><div class="deuxc"><div><h3>Toi : ${total(M)}</h3>${col(M, cm)}</div><div><h3>Lui : ${total(L)}</h3>${col(L, cl)}</div></div>${normal ? `<h3>Ce que tu lui as pris</h3>${perdu(L, cl)}<h3>Ce qu’il t’a pris</h3>${perdu(M, cm)}` : ''}<p class="info" style="margin-top:12px">Dame 9, tour 5, fou 3, cavalier 3, pion 1. Chacun a aussi son roi, qui ne compte pas en points.</p>`);
}

const BIEN = ['Exact. L’univers est satisfait.', 'Bravo ! Élégant et économe.', 'Voilà un raisonnement qui tient debout.', 'Correct. On continue, pas de repos pour les neurones.', 'Splendide. J’en ai les cheveux dressés. Enfin, plus que d’habitude.'];
const VU = ['Bravo !', 'Exact. L’univers est satisfait.', 'Élégant et économe.', 'Splendide !', 'Bien vu !', 'Oui. Mes cheveux applaudissent.', 'Voilà un raisonnement solide.'];
const COURT = ['Non.', 'Pas celui-là.', 'Hypothèse réfutée.', 'Trop vite !', 'Raté.', 'Non, regarde bien.'], sansP = t => t.replace(/<\/?p>/g, ' ').trim();
const NON = ['Non. Regarde les échecs, puis les prises, puis les menaces.', 'Pas celui-là. Que répond l’adversaire ?', 'Hypothèse réfutée. Formule la suivante.', 'Trop vite ! Prends dix secondes de plus.', 'Raté, mais une expérience ratée enseigne aussi.'];

/* ---------- Moteur en tâche de fond ---------- */
let wk = null, wid = 0; const att = {};
try { wk = new Worker('engine.js'); wk.onmessage = e => { const f = att[e.data.id]; delete att[e.data.id]; if (f) f(e.data); }; wk.onerror = () => { wk = null; for (const k in att) { const f = att[k]; delete att[k]; f(null); } }; } catch (e) { wk = null; }
function maison(P, opt) { // le moteur écrit pour l'appli : adversaires faibles, et secours
  const local = () => { const g = new Game(P.start); for (const u of P.u) g.make(g.find(u)); const r = Chess.think(g, { ...opt, ms: Math.min(opt.ms, 700) }); if (opt.pv) for (const x of r.list.slice(0, 3)) x.pv = Chess.line(g, x.uci, 7); return r; };
  if (!wk) return new Promise(r => setTimeout(() => r(local()), 30));
  return new Promise(r => { const id = ++wid; att[id] = d => r(d || local()); wk.postMessage({ id, start: P.start, ucis: P.u.slice(), opt }); });
}
/* Stockfish, en WebAssembly : juge les coups et joue les adversaires au-dessus de 2 200 Elo. S'il ne démarre pas, le moteur maison prend tout. */
const SFI = { w: null, ok: false, cur: null, q: [], t: 0, opt: '' };
function sfMort() { const l = SFI.cur ? [SFI.cur, ...SFI.q] : SFI.q; clearTimeout(SFI.t); try { SFI.w.terminate(); } catch (e) {} SFI.w = SFI.cur = null; SFI.ok = false; SFI.q = []; for (const x of l) maison(x.P, x.opt).then(x.r); }
function sfSuite() {
  if (SFI.cur || !SFI.q.length || !SFI.ok) return; const x = SFI.cur = SFI.q.shift(), o = x.opt, vieux = x.v !== vue && !o.garde; x.L = [];
  if (SFI.opt !== (o.multi || 1)) { SFI.opt = o.multi || 1; SFI.w.postMessage('setoption name MultiPV value ' + SFI.opt); }
  SFI.w.postMessage(`position fen ${x.P.start}${x.P.u.length ? ' moves ' + x.P.u.join(' ') : ''}`); SFI.w.postMessage(vieux ? 'go depth 4' : `go movetime ${o.ms}${o.depth && o.depth < 30 ? ' depth ' + o.depth : ''}`);
  clearTimeout(SFI.t); SFI.t = setTimeout(sfMort, o.ms + 6000);
}
function sfLigne(l) {
  if (l === 'uciok') { SFI.w.postMessage('setoption name Hash value 32'); return SFI.w.postMessage('isready'); }
  if (l === 'readyok') { SFI.ok = true; return sfSuite(); }
  const x = SFI.cur; if (!x) return;
  if (l.startsWith('info') && l.includes(' pv ') && !l.includes('bound')) {
    const s = l.match(/score (cp|mate) (-?\d+)/), k = +(l.match(/multipv (\d+)/) || [0, 1])[1], pv = l.split(' pv ')[1].trim().split(' ').slice(0, 9); if (!s) return; const n = +s[2];
    x.L[k - 1] = { uci: pv[0], pv, v: s[1] === 'cp' ? n : n > 0 ? 30001 - 2 * n : -30000 - 2 * n, d: +(l.match(/ depth (\d+)/) || [0, 0])[1] };
  } else if (l.startsWith('bestmove')) { clearTimeout(SFI.t); SFI.cur = null; x.r({ list: x.L.filter(Boolean), depth: x.L[0] ? x.L[0].d : 0 }); sfSuite(); }
}
try { SFI.w = new Worker('stockfish-19.js'); SFI.w.onerror = e => { e.preventDefault && e.preventDefault(); sfMort(); }; SFI.w.onmessage = e => sfLigne(String(e.data)); SFI.w.postMessage('uci'); setTimeout(() => { if (!SFI.ok && SFI.w) sfMort(); }, 25000); } catch (e) { SFI.w = null; }
function ask(P, opt) { // P = {start, u:[uci…]} ; rend { list: [{uci, v, pv}] }, du meilleur au moins bon
  if (!SFI.ok || opt.maison) return maison(P, opt);
  return new Promise(r => { if (SFI.cur && SFI.cur.v !== vue && !SFI.cur.opt.garde) SFI.w.postMessage('stop'); SFI.q.push({ P: { start: P.start, u: P.u.slice() }, opt, r, v: vue }); sfSuite(); });
}

/* ---------- Crayon ---------- */
/* Les flèches et les cases que le joueur dessine pour réfléchir. Celles d'Einstein restent vertes et rouges. */
const COULS = ['#e8801a', '#2b7fd9', '#9650d8'], NCOUL = ['Orange', 'Bleu', 'Violet'], CRAY = { on: 0, c: 0 };
function crayon(v) { // la barre du crayon prend la place des outils : l'échiquier ne bouge pas
  CRAY.on = v ? 1 : 0; document.body.classList.toggle('crayon', !!v); const b = $('#cray'), z = $('.cote>.outils'), B = ($('#ech') || {}).board; if (b) { b.classList.toggle('on', !!v); b.setAttribute('aria-pressed', !!v); } const vieux = $('.astu'); if (vieux) vieux.remove(); if (!v || !z || !B) return;
  let c = z.querySelector('.crayb'); if (!c) { c = document.createElement('div'); c.className = 'crayb'; z.append(c); }
  const maj = () => { c.innerHTML = COULS.map((x, i) => `<button class="cr" data-cr="${i}" style="--c:${x}" aria-label="${NCOUL[i]}" title="${NCOUL[i]}" aria-pressed="${i === CRAY.c}"></button>`).join('') + (B.o.trace ? `<button class="ico ${S.idees === 0 ? '' : 'on'}" data-cr="n" aria-pressed="${S.idees !== 0}" aria-label="Juger mes idées" title="Juger mes idées">${ic('jauge')}</button>` : '') + `<button class="ico" data-cr="x" aria-label="Tout effacer" title="Tout effacer">${ic('gomme')}</button><button class="btn" data-cr="f">Fini</button>`; };
  c.onclick = e => { const k = (e.target.closest('[data-cr]') || { dataset: {} }).dataset.cr; if (!k) return; if (k === 'f') return crayon(0); if (k === 'x') B.effacer(); else if (k === 'n') { S.idees = S.idees === 0 ? 1 : 0; save(); if (!S.idees) { B.notes = B.parPos[B.fd].n = {}; B.draw(); } if (B.o.efface) B.o.efface(); } else CRAY.c = +k; maj(); }; maj();
  const a = document.createElement('div'); a.className = 'astu'; a.innerHTML = `<b>Glisse</b> d’une case à l’autre : une flèche. <b>Touche</b> une case : une couleur.${B.o.trace && S.idees !== 0 ? ' Sur un coup possible, je te dis ce qu’il vaut.' : ''}${matchMedia('(pointer:fine)').matches ? ' Le clic droit marche aussi, sans ce bouton.' : ''}`; $('#ech').append(a); setTimeout(() => a.remove(), 6000);
}

/* ---------- Échiquier ---------- */
/* Les cases et les pièces restent en place dans la page : seul ce qui change est mis à jour, donc rien ne clignote ni ne saute. */
class Board {
  constructor(el, o) {
    this.el = el; this.o = o; this.ori = o.ori || 1; this.g = new Game(); this.sel = -1; this.marks = {}; this.pm = {}; this.fin = 0; this.ne = Date.now(); this.des = {}; this.notes = {}; this.parPos = {}; el.board = this; el.className = 'ech g'; el.setAttribute('role', 'application'); el.setAttribute('aria-label', 'Échiquier : touche une pièce puis sa case d’arrivée');
    el.addEventListener('pointerdown', e => { if (!e.isPrimary || this.trait(e) || e.button > 0) return; if (o.tap && Date.now() - this.ne > 350 && o.tap(e)) return; this.down(e); }); el.addEventListener('pointercancel', () => { this.dr = this.tr = null; this.draw(); }); el.addEventListener('contextmenu', e => e.preventDefault());
    el.addEventListener('pointermove', e => { const t = this.tr; if (!t) return this.move(e); const s = this.at(e); if (s >= 0 && s !== t.z) { t.z = s; this.draw(); } }); el.addEventListener('pointerup', e => { const t = this.tr; if (!t) return this.up(e); this.tr = null; const s = this.at(e); this.tracer(t.a, s >= 0 ? s : t.z, t.c); }); // la case du doigt qui se lève : un geste rapide ne s'arrête pas trop tôt
  }
  trait(e) { // clic droit, ou crayon allumé : on dessine au lieu de jouer
    if (this.o.sans || !(e.button === 2 || CRAY.on) || this.el.querySelector('.promo')) return false; const s = this.at(e), a = this.el.querySelector('.astu'); if (a) a.remove(); if (s < 0) return true;
    this.sel = -1; this.tr = { a: s, z: s, c: e.button === 2 && (e.shiftKey || e.ctrlKey) ? 1 : e.button === 2 && e.altKey ? 2 : CRAY.c }; try { this.el.setPointerCapture(e.pointerId); } catch (x) {} this.draw(); return true;
  }
  tracer(a, z, c) { const k = name(a) + (a === z ? '' : name(z)), D = this.des; if (D[k] === c) { delete D[k]; delete this.notes[k]; } else D[k] = c; this.draw(); if (this.o.trace && a !== z) this.o.trace(a, z, k, k in D); } // le même trait une deuxième fois : il s'efface
  effacer() { this.parPos[this.fd] = { d: this.des = {}, n: this.notes = {} }; this.draw(); if (this.o.efface) this.o.efface(); }
  xy(s) { const f = s & 7, r = s >> 4; return this.ori > 0 ? [f, 7 - r] : [7 - f, r]; }
  at(e) { const b = this.el.getBoundingClientRect(), x = Math.floor((e.clientX - b.left) / b.width * 8), y = Math.floor((e.clientY - b.top) / b.height * 8); if (x < 0 || y < 0 || x > 7 || y > 7) return -1; return this.ori > 0 ? (7 - y) * 16 + x : y * 16 + 7 - x; }
  attente() { return Math.max(0, this.fin - Date.now()); } // temps restant d'un combat
  set(g, m, anim) {
    const old = this.pm, a = m ? from(m) : -1, z = m ? to(m) : -1, e = old[a], posee = this.posee; this.posee = false; this.g = g; this.lastm = m || 0; this.sel = -1; this.ne = Date.now();
    const f = g.fen(); if (f !== this.fd) { this.fd = f; const q = this.parPos[f] = this.parPos[f] || { d: {}, n: {} }; this.des = q.d; this.notes = q.n; this.tr = null; } // chaque position garde ses dessins
    let vic = null; const code = m && g.b[z] ? (g.b[z] > 0 ? 'w' : 'b') + 'PNBRQK'[Math.abs(g.b[z]) - 1] : '', bouge = m && e && !g.b[a] && e.c[0] === code[0] && (e.c === code || promo(m));
    if (bouge) { // la même pièce glisse vers sa nouvelle case
      const vs = flag(m) === 1 ? z - 16 * Math.sign(g.b[z]) : z; vic = old[vs] || null; if (vic) delete old[vs]; delete old[a]; old[z] = e;
      if (flag(m) === 2) { const [t, u] = z > a ? [a + 3, a + 1] : [a - 4, a - 1], tour = old[t]; if (tour) { delete old[t]; old[u] = tour; const A = this.xy(t), U = this.xy(u); if (!calme()) tour.animate([{ transform: `translate(${(A[0] - U[0]) * 100}%,${(A[1] - U[1]) * 100}%)` }, { transform: 'none' }], { duration: 220, easing: 'ease-out' }); } }
    }
    this.draw();
    if (bouge) {
      const A = this.xy(a), Z = this.xy(z), dx = A[0] - Z[0], dy = A[1] - Z[1];
      if (vic && this.o.combat && S.look.anim && !calme()) this.fin = Date.now() + attaquer(this.cp, e, vic, dx, dy, e.c[1], posee);
      else { if (vic) vic.remove(); if (!posee && !calme()) e.animate([{ transform: `translate(${dx * 100}%,${dy * 100}%)` }, { transform: 'none' }], { duration: 200, easing: 'ease-out' }); if (this.o.combat && S.look.anim) bruit(.18, 300, .22); }
    }
    if (this.tombe) { this.tombe.cancel(); this.tombe = null; }
    if (this.o.combat && S.look.anim && m && !calme() && g.check() && !g.moves().length) { const k = this.pm[g.k[g.t > 0 ? 0 : 1]]; if (k) { this.tombe = k.animate([{ transform: 'none' }, { transform: 'rotate(-12deg)', offset: .3 }, { transform: 'translateY(18%) rotate(88deg)' }], { duration: 900, delay: this.attente() + 250, easing: 'ease-in', fill: 'forwards' }); bruit(.6, 420, .8, (this.attente() + 1050) / 1000); } }
  }
  draw() {
    const g = this.g, hl = (this.marks.h || '').split(' '), can = {}, L = this.lastm, D = { ...this.des }, T = this.tr; if (T) D[name(T.a) + (T.a === T.z ? '' : name(T.z))] = T.c;
    if (!this.cs || this.co !== this.ori) {
      this.co = this.ori; this.pm = {}; let h = ''; this.cs = {};
      for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) { const s = r * 16 + f, [x, y] = this.xy(s); h += `<div class="c" data-c="${s}" style="left:${x * 12.5}%;top:${y * 12.5}%">${x ? '' : `<i class="r">${r + 1}</i>`}${y < 7 ? '' : `<i class="f">${'abcdefgh'[f]}</i>`}</div>`; }
      this.el.innerHTML = h + '<div class="pl"></div><div class="fl"></div>'; this.el.querySelectorAll('.c').forEach(c => this.cs[c.dataset.c] = c); [this.cp, this.cf] = [this.el.querySelector('.pl'), this.el.querySelector('.fl')];
    }
    if (this.sel >= 0) for (const m of g.moves()) if (from(m) === this.sel) can[to(m)] = 1;
    const ck = g.check() ? g.k[g.t > 0 ? 0 : 1] : -1;
    for (const k in this.cs) {
      const s = +k, v = g.b[s], [x, y] = this.xy(s), cl = `c ${((s >> 4) + (s & 7)) % 2 ? 'l' : 'd'}${L && (from(L) === s || to(L) === s) ? ' last' : ''}${hl.includes(name(s)) ? ' hl' : ''}${s === this.sel ? ' sel' : ''}${s === ck ? ' chk' : ''}${can[s] ? v ? ' can cap' : ' can' : ''}${D[name(s)] >= 0 ? ' m' + D[name(s)] : ''}`;
      if (this.cs[k].className !== cl) this.cs[k].className = cl;
      let e = this.pm[s]; const c = v ? (v > 0 ? 'w' : 'b') + 'PNBRQK'[Math.abs(v) - 1] : '', st = c && LOOK.set[c[1]];
      if (e && (!c || e.c[0] !== c[0])) { e.remove(); delete this.pm[s]; e = null; }
      if (c && !e) { e = this.pm[s] = document.createElement('div'); e.className = 'p'; this.cp.append(e); }
      if (e) { if (e.c !== c || e.st !== st) { e.c = c; e.st = st; e.innerHTML = dessin(c); } e.style.left = x * 12.5 + '%'; e.style.top = y * 12.5 + '%'; e.style.transform = ''; e.classList.remove('drag'); }
    }
    let o = ''; const fle = (l, coul, id) => (l || '').split(' ').filter(Boolean).map(a => { const A = this.xy(Chess.sqOf(a.slice(0, 2))), Z = this.xy(Chess.sqOf(a.slice(2, 4))), d = Math.hypot(Z[0] - A[0], Z[1] - A[1]), k = (d - .42) / d; return `<line x1="${A[0] + .5}" y1="${A[1] + .5}" x2="${A[0] + .5 + (Z[0] - A[0]) * k}" y2="${A[1] + .5 + (Z[1] - A[1]) * k}" stroke="${coul}" stroke-width=".15" stroke-linecap="round" opacity=".85" marker-end="url(#${id})"/>`; }).join(''), vert = '#11806a', mie = COULS.map((c, i) => fle(Object.keys(D).filter(k => k.length > 2 && D[k] === i).join(' '), c, 'flu' + i)), ar = mie.join('') + fle(this.marks.b, '#d92f56', 'flr') + fle([this.marks.a, ...(this.marks.p || []).map(x => x[0].slice(0, 4))].filter(Boolean).join(' '), vert, 'flv'), mk1 = (id, c) => `<marker id="${id}" viewBox="0 0 4 4" refX="1.4" refY="2" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0L4 2 0 4z" fill="${c}"/></marker>`;
    if (ar) o = `<svg viewBox="0 0 8 8"><defs>${mk1('flr', '#d92f56')}${mk1('flv', vert)}${COULS.map((c, i) => mie[i] ? mk1('flu' + i, c) : '').join('')}</defs>${ar}</svg>`;
    (this.marks.k || []).forEach(([s, k, h], i, L) => { const [x, y] = this.xy(s), g = L.some((q, j) => j < i && q[0] === s); o += `<b class="rond bdg k-${k}" style="left:${g ? Math.max(.3, x * 12.5 - 1.7) : Math.min(92.3, x * 12.5 + 7)}%;top:${Math.max(.3, y * 12.5 - 1.7)}%">${h}</b>`; }); // deux sur la même case : une de chaque côté
    (this.marks.p || []).forEach(([u, t]) => { const A = this.xy(Chess.sqOf(u.slice(0, 2))), Z = this.xy(Chess.sqOf(u.slice(2, 4))); o += `<b class="rond nt lettre" style="left:${(Z[0] + .5 + (A[0] - Z[0]) * .5) * 12.5}%;top:${(Z[1] + .5 + (A[1] - Z[1]) * .5) * 12.5}%">${t}</b>`; }); // A, B, C au milieu de la flèche
    for (const k in this.notes) if (k in this.des) { const A = this.xy(Chess.sqOf(k.slice(0, 2))), Z = this.xy(Chess.sqOf(k.slice(2, 4))), d = Math.hypot(Z[0] - A[0], Z[1] - A[1]), bord = v => Math.max(.38, Math.min(7.62, v)), [n, t] = this.notes[k]; o += `<b class="rond nt ${n ? 'k-' + n : ''}" style="left:${bord(Z[0] + .5 + (Z[0] - A[0]) / d * .2) * 12.5}%;top:${bord(Z[1] + .5 + (Z[1] - A[1]) / d * .2) * 12.5}%">${t}</b>`; } // juste après la pointe
    if (this.ov !== o) { this.ov = o; this.cf.innerHTML = o; }
  }
  mine(s) { return s >= 0 && this.g.b[s] * this.g.t > 0 && this.o.can(this.g.t); }
  down(e) {
    if (this.el.querySelector('.promo')) return; const s = this.at(e); this.was = this.sel; if (s < 0) return;
    if (this.mine(s)) { this.sel = s; this.draw(); this.dr = { p: this.pm[s], x: e.clientX, y: e.clientY, s }; try { this.el.setPointerCapture(e.pointerId); } catch (x) {} }
    else if (this.sel >= 0) this.go(this.sel, s);
  }
  move(e) { const d = this.dr; if (!d || !d.p) return; const x = e.clientX - d.x, y = e.clientY - d.y; if (!d.on && Math.hypot(x, y) < 7) return; d.on = 1; d.p.classList.add('drag'); d.p.style.transform = `translate(${x}px,${y}px) scale(1.25)`; }
  up(e) { const d = this.dr; this.dr = null; if (!d) return; if (d.on) { const s = this.at(e); if (s >= 0 && s !== d.s) { this.posee = true; this.go(d.s, s); this.posee = false; } else this.draw(); } else if (this.was === d.s) { this.sel = -1; this.draw(); } }
  go(a, z) {
    const l = this.g.moves().filter(m => from(m) === a && to(m) === z); this.sel = -1; if (!l.length) return this.draw();
    if (l.length === 1) return this.o.play(l[0]); this.draw();
    const c = this.g.t > 0 ? 'w' : 'b', d = document.createElement('div'); d.className = 'promo';
    d.innerHTML = [[5, 'Q', 'Dame'], [4, 'R', 'Tour'], [3, 'B', 'Fou'], [2, 'N', 'Cavalier']].map(([n, k, t]) => `<button data-n="${n}" aria-label="${t}">${dessin(c + k)}</button>`).join('');
    d.addEventListener('pointerdown', e => e.stopPropagation()); d.addEventListener('click', e => { const b = e.target.closest('button'); d.remove(); if (b) this.o.play(l.find(m => promo(m) === +b.dataset.n)); }); this.el.append(d);
  }
}
const flotter = (B, d, s) => { const V = vue; if (d) setTimeout(() => { if (V !== vue || !B.el.isConnected) return; const [x, y] = B.xy(s), e = document.createElement('b'); e.className = 'plus ' + (d > 0 ? 'av' : 're'); e.textContent = enPoints(d); e.style.left = Math.max(7, Math.min(93, x * 12.5 + 6.25)) + '%'; e.style.top = Math.max(9, y * 12.5 + 5) + '%'; B.el.append(e); setTimeout(() => e.remove(), 1700); }, B.attente() + 120); }; // « +1 » au-dessus de la case quand on prend un pion
const suivre = f => () => { if (!f()) return false; const b = $('#suiv'); if (b && !b.disabled) b.click(); return true; }; // toucher l'échiquier = continuer

/* ---------- Navigation ---------- */
const TABS = [['cours', 'Cours'], ['pb', 'Problèmes'], ['jouer', 'Jouer'], ['ouv', 'Ouvertures'], ['fin', 'Finales']];
let tab = 'cours', sub = false, vue = 0; // vue : jeton pour ignorer les réponses tardives
function show(t) { tab = t; sub = false; vue++; clearTimeout(tm); SUITE.couper(); if (window.VOIX) VOIX.taire(); if (CRAY.on) crayon(0); document.body.classList.remove('jeu'); nav(); ({ cours, pb, jouer, ouv, fin })[t](); scrollTo(0, 0); if (window.MAJ) MAJ.essai(); }
function nav() { $('#nav').innerHTML = TABS.map(([k, l]) => `<button data-t="${k}" ${k === tab ? 'aria-current="page"' : ''}>${ic(k)}${l}</button>`).join(''); }
$('#nav').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b.dataset.t); });
window.appBack = () => { if ($('.lex')) { window.lexFermer(); return true; } if (CRAY.on) { crayon(0); return true; } if (SUITE.en) { SUITE.en.fermer(); return true; } if (sub) { const b = $('#ret'); if (b) b.click(); else show(tab); return true; } if (tab !== 'cours') { show('cours'); return true; } return false; };
let tm = 0; const later = (f, ms) => { const v = vue; clearTimeout(tm); tm = setTimeout(() => { if (v === vue) f(); }, ms); };
if (S.cot !== undefined) delete S.cot; const aDroite = () => S.gauche !== 1; // écran large : explication à gauche, échiquier à droite, sauf si on l'a changé sur cet appareil
function ecran(titre, outils, bas = '', sansCrayon) { // écran avec échiquier
  sub = true; vue++; clearTimeout(tm); SUITE.couper(); scrollTo(0, 0); if (window.VOIX) VOIX.taire();
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>${esc(titre)}</h2>${bi('cray', 'trait', 'Dessiner des flèches')}${bi('cot', 'cote', 'Changer l’échiquier de côté')}${bi('lire', 'lire', 'Agrandir le texte')}${bi('aide', 'aide', 'Aide : pièces et symboles')}</div><div class="scene"><div id="ech"></div><div class="cote"><div class="outils">${outils}</div><div class="bas"><div class="prof"></div>${bas}</div></div></div>`;
  document.body.classList.add('jeu'); const lr = () => { document.body.classList.toggle('lire', !!S.lire); $('#lire').classList.toggle('on', !!S.lire); }; lr(); on('lire', () => { S.lire = S.lire ? 0 : 1; save(); lr(); }); const cot = () => document.body.classList.toggle('droite', aDroite()); cot(); on('cot', () => { S.gauche = aDroite() ? 1 : 0; save(); cot(); }); window.relire = null; on('aide', lexique); crayon(0); if (sansCrayon) $('#cray').remove(); on('cray', () => crayon(!CRAY.on));
  $('#ret').onclick = () => show(tab); return $('#ech');
}
/* Au clavier (ordi) : flèches pour avancer et reculer dans une partie, Échap pour revenir */
addEventListener('keydown', e => { if ($('#dbl') || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName || '')) return; if (e.key === 'Escape') { if ($('.lex') || sub || CRAY.on || SUITE.en) { e.preventDefault(); window.appBack(); } return; } if (SUITE.en && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); return SUITE.en[e.key === 'ArrowLeft' ? 'avant' : 'suivant'](); } const k = { ArrowLeft: 'précédent', ArrowRight: 'suivant' }[e.key], b = k && document.body.classList.contains('jeu') && !$('.lex') && $(`#app [aria-label$="coup ${k}" i]`); if (b && !b.disabled) { e.preventDefault(); b.click(); } });
const on = (id, f) => { const e = $('#' + id); if (e) e.onclick = f; };
const coupsHTML = (P, cur) => { const g = new Game(P.start); let h = ''; P.u.forEach((u, i) => { const m = g.find(u); if (g.t > 0 || !i) h += `<span>${g.full}${g.t > 0 ? '.' : '…'}</span>`; h += `<button data-i="${i + 1}" class="${i + 1 === cur ? 'on' : ''}" aria-label="${esc(mots(g.san(m, 1)))}">${figurine(g.san(m, 1), g.t > 0)}</button>`; g.make(m); }); return h || '<span>Les coups s’afficheront ici.</span>'; };
const pos = (P, n) => { const g = new Game(P.start); let m = 0; for (const u of P.u.slice(0, n)) { m = g.find(u); g.make(m); } return [g, m]; };

/* ---------- Cours ---------- */
const NL = COURS.reduce((a, c) => a + c.l.length, 0), lid = (c, i) => c.id + '-' + i;
function suivante() { for (const c of COURS) for (let i = 0; i < c.l.length; i++) if (!S.les[lid(c, i)]) return [c, i]; return null; }
const BLOCS = [['Les bases', 'Règles, premiers mats, bonnes habitudes', ['n1', 'n2']], ['La tactique', 'Fourchettes, clouages, grands mats', ['n3', 'n7', 'n8']], ['La stratégie', 'Plans, pions, attaque et défense', ['n4', 'n9', 'n10', 'n11']], ['Finales et compétition', 'Conclure, calculer, jouer en tournoi', ['n5', 'n6']]];
const faites = c => c.l.filter((_, i) => S.les[lid(c, i)]).length;
let salut = '';
const resteJour = () => { const j = auj(), rv = dus().length; return [rv && `${rv} erreur${rv > 1 ? 's' : ''} à revoir`, !j.l && suivante() && 'une leçon', j.p < 5 && `${5 - j.p} problème${j.p < 4 ? 's' : ''}`, !j.g && 'une partie'].filter(Boolean); }; // pour le rappel quotidien
function cours() {
  const n = COURS.reduce((a, c) => a + faites(c), 0), s = suivante(), j = auj(), nx = Object.keys(S.pz).length, rv = dus().length, dg = (diagnostic()[0] || [])[0], ch = typeof CHAMP === 'undefined' ? [] : CHAMP, AP = window.APPAREILS, MA = window.MAJ, RP = window.RAPPEL, nv = window.ENLIGNE ? ENLIGNE.nouvelles().length : 0;
  salut = n ? salut || pick(['Te revoilà ! La persévérance, c’est du génie en version longue.', 'Asseyons-nous. L’échiquier ne va pas se comprendre tout seul.', 'Un peu chaque jour : c’est une loi de la progression.']) : 'Je t’apprends tout, du premier pion au plan de maître. Prêt ? On commence.'; const X = window.VOIX && VOIX.possible; if (X) VOIX.note(salut);
  app.innerHTML = `<section class="hero">${X ? VOIX.portrait(einstein('joie', 1)) : einstein('joie', 1)}<div><h1>Echestein</h1><p>${salut}</p></div></section>
${MA ? MA.bandeau() : ''}${AP ? AP.bandeau() : ''}<h2 style="margin-bottom:10px">Séance du jour</h2><div class="jour">
${rv || j.r ? `<button id="j0" class="${rv ? '' : 'fait'}">${box(!rv)}<span>Réviser mes erreurs<small>${rv ? rv + ' à revoir aujourd’hui' : 'C’est fait pour aujourd’hui'}</small></span></button>` : ''}<button id="j1" class="${j.l ? 'fait' : ''}">${box(j.l)}<span>${s ? 'Leçon : ' + s[0].l[s[1]].t : 'Toutes les leçons sont vues'}<small>${n} sur ${NL} terminées</small></span></button>
<button id="j2" class="${j.p >= 5 ? 'fait' : ''}">${box(j.p >= 5)}<span>5 problèmes${dg && SUJ[dg].th ? ' : ' + SUJ[dg].n.toLowerCase() : ''}<small>${Math.min(j.p, 5)} sur 5 aujourd’hui</small></span></button>
<button id="j3" class="${j.g ? 'fait' : ''}">${box(j.g)}<span>${S.partie && S.partie.coach ? 'Reprendre avec ton coach' : 'Une partie avec ton coach'}<small>${S.partie && S.partie.coach ? SEANCE.OBJ[S.partie.coach.o].t : SEANCE.objectif()}</small></span></button>${RP ? RP.ligne() : ''}</div>
<div class="tuiles">${[['coach', 'coach', 'Mon coach', 'Mes faiblesses'], ['champ', 'coupe', 'Champions', `${ch.filter(p => (S.ch || {})[p.i]).length} sur ${ch.length} jouées`], ['mesp', 'arch', 'Mes parties', nv ? `${nv} nouvelle${nv > 1 ? 's' : ''}` : 'Revoir, analyser'], ['look', 'pal', 'Apparence', 'Pièces et couleurs']].map(([id, k, t, x]) => `<button id="${id}">${ic(k)}<span>${t}<small>${x}</small></span></button>`).join('')}</div>
<h2 style="margin-bottom:10px">Le programme</h2>
${BLOCS.map(([t, d, ids]) => { const L = COURS.filter(c => ids.includes(c.id)), f = L.reduce((a, c) => a + faites(c), 0), tt = L.reduce((a, c) => a + c.l.length, 0); return `<details name="prog" ${s && L.includes(s[0]) ? 'open' : ''}><summary><span><h3>${t}</h3><small>${d}, ${f} sur ${tt}</small></span>${chev}</summary>${L.map(c => { const k = COURS.indexOf(c), ok = faites(c) === c.l.length && S.exam[c.id]; return `<button class="row ${ok ? 'fait' : ''}" data-n="${k}">${box(ok)}<span>${k + 1}. ${c.t}<small>${c.d}, ${faites(c)} sur ${c.l.length}${S.exam[c.id] ? ', examen réussi' : ''}</small></span></button>`; }).join('')}</details>`; }).join('')}
<details name="prog"><summary><span><h3>À propos</h3><small>Progression et crédits</small></span>${chev}</summary><div style="padding:0 14px 16px"><div class="stats"><span><b>${nx}</b>problèmes résolus</span><span><b>${S.best}</b>meilleure série</span><span><b>${Object.keys(S.ouv).length}</b>ouvertures récitées</span><span><b>${Object.keys(S.fin).length}</b>finales réussies</span></div>
<p class="info" style="margin-top:14px">${AP && AP.possible && AP.lien.code ? 'Ta progression est gardée sur cet appareil et sur ceux que tu as reliés.' : 'Ta progression reste dans cet appareil.'} Le professeur est un personnage humoristique : ses répliques sont inventées, elles ne sont pas d’Albert Einstein.</p><p class="info" style="margin-top:10px">Moteur d’analyse : Stockfish 19 (licence GPL v3), version web de Nathan Rugg, github.com/nmrugg/stockfish.js. Problèmes : base ouverte de Lichess (CC0). Pièces : Colin M.L. Burnett (licence BSD). Police : Caveat Brush (OFL).</p>${MA ? MA.ligne() : ''}</div></details>${AP ? AP.ligne() : ''}`;
  if (AP) AP.brancher(); if (MA) MA.brancher(); if (RP) { RP.brancher(); RP.marque(); } app.querySelectorAll('[data-n]').forEach(b => b.onclick = () => niveau(COURS[b.dataset.n]));
  on('look', () => apparence(() => show('cours'))); on('champ', () => CHAMPIONS.ecran()); on('mesp', () => ARCHIVES.ecran());
  on('j1', () => s && lecon(s[0], s[1])); on('j0', () => reviser(!rv)); on('coach', coach); on('j2', () => { if (dg && SUJ[dg].th) travailler(dg); else show('pb'); }); on('j3', () => S.partie && S.partie.coach ? partie(S.partie) : SEANCE.ecran());
}
/* Un niveau : ses leçons en petites tuiles, puis l'examen */
function niveau(c) {
  tab = 'cours'; show('cours'); sub = true; scrollTo(0, 0); const f = faites(c), nx = c.l.findIndex((_, i) => !S.les[lid(c, i)]);
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>${COURS.indexOf(c) + 1}. ${c.t}</h2></div><div class="prof" style="max-width:560px;margin:4px 0 12px"></div><div class="grille">${c.l.map((l, i) => `<button class="${S.les[lid(c, i)] ? 'fait' : ''} ${i === nx ? 'choisi' : ''}" data-l="${i}">${box(S.les[lid(c, i)])}<span>${l.t}</span></button>`).join('')}</div><p style="margin-top:14px"><button class="btn ${nx < 0 ? '' : 'alt'}" id="exa" style="width:100%">${S.exam[c.id] ? 'Examen réussi, le repasser' : 'Passer l’examen du niveau'}</button></p>`;
  prof(nx < 0 ? S.exam[c.id] ? 'Niveau terminé, examen réussi. Reviens de temps en temps : une idée revue est une idée retenue.' : 'Toutes les leçons sont vues. Passe l’examen : 8 questions, sans indice, 80 % pour réussir.' : f ? `${c.d}. Il te reste ${c.l.length - f} leçon${c.l.length - f > 1 ? 's' : ''}. La suivante est entourée.` : `${c.d}. Commence par la leçon entourée.`, 'joie');
  on('ret', () => show('cours')); on('exa', () => examen(c)); app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => lecon(c, +b.dataset.l));
}
/* Pourquoi ce coup n'est pas le bon : compare avec le meilleur, puis montre la réponse adverse. Rend { d: chances perdues, t: texte, l: la suite, v: où elle mène } */
async function pourquoiPas(fen, u) {
  const V = vue, a = await ask({ start: fen, u: [] }, { ms: 350, pv: 1 }), h = new Game(fen), m = h.find(u), n0 = nc(h.san(m, 1)); h.make(m); if (V !== vue) return null;
  const o = h.over(), v0 = a.list[0] ? a.list[0].v : 0; if (o) { const d = o === 'mat' ? 0 : perte(v0, 0); return { d, t: d > .03 ? `<p><b>${cap0(mots(n0))} ?</b><br>${SUITE.deux(o === 'pat' ? 'c’est pat, il ne peut plus jouer' : 'la partie s’arrête là', 'la partie est nulle, tu ne gagnes rien')}</p>` : '' }; }
  const b = await ask({ start: fen, u: [u] }, { ms: 400, pv: 1 }); if (V !== vue || !b.list[0]) return null;
  const x = b.list[0], d = perte(v0, -x.v); if (d < .03) return { d, t: '' };
  return { d, l: [u, ...(x.pv || [x.uci])], v: -x.v, t: `<p><b>${cap0(mots(n0))} ?</b><br>${SUITE.explique(fen, u, x.pv || [x.uci], { c: new Game(fen).t, vj: -x.v, b: a.list[0].pv || [], bv: v0, faute: 1 })}</p>` };
}
function lecon(c, i, e = 0) {
  tab = 'cours'; nav(); const L = c.l[i], s = L.s[e], P = { start: s.f, u: [] }; let k = 0, err = 0, fini = !s.l && !s.d && !s.c, bloc = false, auto = 0;
  const el = ecran(L.t, `${s.d ? bi('prec', 'prev', 'Coup précédent') : bi('idee', 'idea', 'Indice', s.l ? '' : 'disabled')}${bi('re', 'redo', 'Recommencer', s.l || s.d ? '' : 'disabled')}${(s.l || s.d || s.c) && !c.fin ? bi('jou', 'jouer', 'Jouer cette position contre moi') : ''}<button class="btn" id="suiv">Continuer</button>`, `<div class="choix2"></div><div class="pq" id="exp"></div><p class="info" id="et">${c.fin ? 'Touche l’échiquier ou « Coup suivant » pour avancer.' : `Étape ${e + 1} sur ${L.s.length}, niveau ${COURS.indexOf(c) + 1} : ${c.t}`}</p>`);
  const g = new Game(s.f), camp = g.t, B = new Board(el, { ori: camp, can: t => !!s.l && !fini && !bloc && t === camp, play, tap: s.d ? () => { suivant(); return true; } : suivre(() => fini) });
  const btn = () => { const b = $('#suiv'); b.disabled = false; b.textContent = s.d && !fini ? 'Coup suivant' : fini ? c.fin ? 'À moi de jouer' : 'Continuer' : 'Passer'; b.className = fini || s.d ? 'btn' : 'btn alt'; };
  B.marks = { a: s.a, h: s.h }; B.set(g); prof(s.x + (s.q ? ` <b>${s.q}</b>` : ''), 'pense', L.t === 'La notation'); btn();
  /* démonstration : on avance de commentaire en commentaire, les coups sans commentaire défilent seuls */
  const voirD = (x, an) => { k = Math.max(0, Math.min(s.d.length, x)); const h = new Game(s.f); let m = 0; for (const [u] of s.d.slice(0, k)) { m = h.find(u); h.make(m); } B.marks = k ? {} : { a: s.a, h: s.h }; B.set(h, m, an); if (!k) prof(s.x, 'pense'); else if (s.d[k - 1][1]) { const h0 = new Game(s.f); for (const [u] of s.d.slice(0, k - 1)) h0.make(h0.find(u)); prof(`<b>${cap0(mots(nc(h0.san(h0.find(s.d[k - 1][0]), 1))))}.</b> ${s.d[k - 1][1]}`, k === s.d.length ? 'joie' : 'pense'); } fini = k >= s.d.length; $('#et').textContent = `Coup ${k} sur ${s.d.length}. ${c.fin ? '' : `Étape ${e + 1} sur ${L.s.length} : ${c.t}`}`; btn(); };
  const suivant = () => { clearTimeout(tm); if (fini) return passer(); let n = k; while (auto && n < s.d.length - 1 && !s.d[n][1]) n++; auto = 0; voirD(n + 1, 1); if (!fini && !s.d[k - 1][1]) { auto = 1; later(function f() { voirD(k + 1, 1); if (!fini && !s.d[k - 1][1]) later(f, 750); else auto = 0; }, 750); } };
  /* question à choix */
  if (s.c) { const O = mele(s.c.map((x, n) => n)); $('.choix2').innerHTML = O.map(n => `<button data-n="${n}"><b>${mots(s.c[n][0])}</b><small hidden>${mots(s.c[n][2])}</small></button>`).join(''); $('.choix2').onclick = ev => { const b = ev.target.closest('[data-n]'); if (!b) return; const x = s.c[+b.dataset.n]; b.className = x[1] ? 'juste' : 'faux'; b.querySelector('small').hidden = false; if (x[1] && !fini) { fini = true; prof(err ? 'Voilà. Lis bien pourquoi.' : pick(BIEN), 'joie'); btn(); } else if (!x[1] && !fini) { err++; prof(pick(['Pas tout à fait. Lis pourquoi, puis choisis encore.', 'Hypothèse réfutée. L’explication est juste là.', 'Non, et c’est intéressant de comprendre pourquoi.']), 'severe'); } const z = $('.bas'); z.scrollTop += Math.max(0, b.getBoundingClientRect().bottom - z.getBoundingClientRect().bottom + 8); }; }
  function play(m) {
    const u = g.uci(m), alt = !k && (s.ou || []).includes(u), f0 = g.fen(); g.make(m); const mat = g.over() === 'mat'; g.undo();
    if (u !== s.l[k] && !alt && !(mat && /[Mm]ate/.test(s.q))) {
      err++; const aide = err > 1 ? ' Besoin d’aide ? Touche l’ampoule.' : '', ko = !k && s.ko && s.ko[u]; if (ko) prof(`${ko}${aide}`, 'severe'); else prof('Je regarde ce qu’il répondrait…', 'severe'); B.draw(); $('#exp').innerHTML = ''; if (ko) { SUITE.poser($('#exp'), SUITE.bouton(B, f0, [u], { c: camp, faute: 1 })); return; }
      bloc = true; pourquoiPas(f0, u).then(x => { bloc = false; if (!x || fini) return; if (!x.t) prof(`<b>${cap0(mots(nc(g.san(m, 1))))}</b> est un bon coup aussi, mais ce n’est pas l’idée de cette leçon. Cherche encore.${aide}`, 'pense'); else { prof(`${pick(COURT)} ${sansP(x.t)}${aide}`, 'severe'); if (x.l) SUITE.poser($('#exp'), SUITE.bouton(B, f0, x.l, { c: camp, faute: 1, v: x.v, fin: 'Je réessaie' })); } }); return;
    }
    B.marks = {}; $('#exp').innerHTML = ''; g.make(m); k++; B.set(g, m);
    if (alt || mat || k >= s.l.length) { fini = true; prof(s.ok, 'joie'); const x = $('#exp'); x.removeAttribute('id'); approfondir(x, new Game(s.f), alt ? u : s.l[0], { B, l: alt ? [u] : s.l, montrer: (l, i) => { const q = new Game(s.f); let y = 0; for (const w of l.slice(0, i)) { y = q.find(w); q.make(y); } B.marks = {}; B.set(q, y, 1); } }); return btn(); }
    prof('Oui ! Continue.', 'joie'); later(() => { const r = g.find(s.l[k++]); g.make(r); B.set(g, r, 1); }, 550);
  }
  on('idee', () => { if (fini || g.t !== camp) return; const u = s.l[k]; B.marks = err > 1 ? { a: u.slice(0, 4) } : { h: u.slice(0, 2) }; err++; B.draw(); if (s.z) prof(s.z, 'pense'); });
  on('re', () => lecon(c, i, e)); on('prec', () => { clearTimeout(tm); auto = 0; let n = k - 1; while (n > 0 && !s.d[n - 1][1]) n--; voirD(n); });
  on('jou', () => partie({ start: s.f, u: [], c: camp, elo: conseil(), ev: {}, ess: () => lecon(c, i, e) }));
  $('#ret').onclick = c.fin || (() => niveau(c));
  const passer = () => {
    if (e + 1 < L.s.length) return lecon(c, i, e + 1);
    if (c.fin) return c.fin(); S.les[lid(c, i)] = 1; auj().l = 1; save();
    if (i + 1 < c.l.length) return lecon(c, i + 1);
    niveau(c);
  };
  on('suiv', () => s.d ? suivant() : passer());
}
const mele = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function examen(c) { // exercices du niveau mélangés, complétés par des problèmes de même force
  tab = 'cours'; nav(); const type = { n1: ['m1'], n2: ['m1'], n3: ['t', 'm2'], n7: ['t', 'd'], n8: ['m1', 'm2'], n4: ['d', 't'], n5: ['d', 'm2'], n6: ['m3', 'd', 't'] }[c.id] || ['m2', 't', 'd'];
  let Q = mele(c.l.flatMap(l => l.s.filter(s => s.l).map(s => ({ f: s.f, l: s.l, ou: s.ou || [], q: s.q, ok: s.ok })))).slice(0, 5);
  Q = Q.concat(mele(PZ.filter(z => type.includes(z.k) && nivPb(z) <= ({ n1: 700, n2: 850, n3: 1200, n7: 1300, n8: 1300, n4: 1400, n9: 1500, n10: 1600, n11: 1700, n5: 1600 }[c.id] || 1900))).slice(0, 8 - Q.length).map(z => ({ f: z.f, l: z.s, ou: [], q: butDe(z), ok: 'Juste.', m: z.k[0] === 'm' })));
  let i = 0, bon = 0; const suite = () => {
    if (i >= Q.length) { const r = bon / Q.length >= .8; if (r) { S.exam[c.id] = 1; save(); } sub = true; document.body.classList.remove('jeu'); app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Examen : ${c.t}</h2></div><div class="prof" style="max-width:560px"></div><div class="stats" style="margin:16px 0"><span><b>${bon} / ${Q.length}</b>bonnes réponses</span></div><button class="btn" id="enc">${r ? 'Retour au programme' : 'Recommencer'}</button>`; prof(r ? '<b>Examen réussi !</b> Tu as gagné le droit de passer au niveau suivant. Et une glace.' : 'Pas encore. Revois les leçons hésitantes et reviens : c’est comme ça qu’on devient fort.', r ? 'joie' : 'severe'); on('ret', () => niveau(c)); return on('enc', () => r ? show('cours') : examen(c)); }
    const z = Q[i++], g = new Game(z.f), camp = g.t; let k = 0, fini = false; const el = ecran('Examen : ' + c.t, '<button class="btn alt" id="suiv">Je ne sais pas</button>', `<div class="pq" id="exp"></div><p class="info">Question ${i} sur ${Q.length}, ${bon} bonne${bon > 1 ? 's' : ''} réponse${bon > 1 ? 's' : ''}</p>`);
    $('#ret').onclick = () => niveau(c); const B = new Board(el, { ori: camp, can: t => !fini && t === camp, play, tap: suivre(() => fini) }); B.set(g); prof(`Les <b>${camp > 0 ? 'Blancs' : 'Noirs'}</b> jouent. <b>${z.q}</b>`, 'pense');
    const fin = (ok, t) => { fini = true; if (ok) bon++; prof(t, ok ? 'joie' : 'severe'); const b = $('#suiv'); b.textContent = 'Suivant'; b.className = 'btn'; b.onclick = suite; };
    const rate = () => { B.marks = { a: z.l[k].slice(0, 4) }; B.draw(); fin(false, `C’était <b>${nc(g.san(g.find(z.l[k]), 1))}</b>. ${cap1(liste(raisons(g, z.l[k], z.l.slice(k), 0, 1))) || 'Observe la flèche.'}`); SUITE.poser($('#exp'), SUITE.bouton(B, g.fen(), z.l.slice(k), { c: camp })); };
    function play(m) { const u = g.uci(m), alt = !k && z.ou.includes(u); g.make(m); const mat = g.over() === 'mat'; g.undo(); if (u !== z.l[k] && !alt && !mat) return rate(); g.make(m); k++; B.set(g, m); if (alt || mat || k >= z.l.length) return fin(true, z.ok); later(() => { const r = g.find(z.l[k++]); g.make(r); B.set(g, r, 1); }, 450); }
    $('#suiv').onclick = () => { if (g.t === camp) rate(); };
  }; suite();
}
const cap1 = x => x ? x.charAt(0).toUpperCase() + x.slice(1) + '.' : '';
function visionneuse(titre, P, notes, intro, extra = '') { // parties et ouvertures
  let n = 0; const el = ecran(titre, `${bi('a', 'first', 'Début')}${bi('b', 'prev', 'Coup précédent')}${bi('c', 'next', 'Coup suivant')}${bi('d', 'last', 'Fin')}${bi('f', 'flip', 'Retourner')}${extra}`, '<div class="coups"></div>');
  const B = new Board(el, { combat: 1, can: () => false, play() {}, tap: e => { const b = el.getBoundingClientRect(); go(e.clientX < b.left + b.width / 3 ? n - 1 : n + 1, 1); return true; } });
  const go = (x, an) => { n = Math.max(0, Math.min(P.u.length, x)); const [g, m] = pos(P, n); B.set(g, m, an); $('.coups').innerHTML = coupsHTML(P, n); const o = $('.coups .on'); if (o) $('.coups').scrollTop = o.offsetTop - $('.coups').offsetTop - 40; const t = !n ? intro : notes[n]; if (t) prof(t, n && n === P.u.length ? 'joie' : 'pense'); if (n === P.u.length && P.vu) P.vu(); };
  on('a', () => go(0)); on('b', () => go(n - 1)); on('c', () => go(n + 1, 1)); on('d', () => go(P.u.length)); on('f', () => { B.ori *= -1; B.draw(); });
  $('.coups').onclick = e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); }; go(0); return B;
}
const lire = m => { const g = new Game(), u = []; for (const s of m.split(' ')) { const x = g.fromSan(s); u.push(g.uci(x)); g.make(x); } return { start: START, u }; };

/* ---------- Problèmes ---------- */
/* Base de Lichess (domaine public) : une ligne par problème, dépliée ici et ajoutée aux problèmes de l'appli */
const THL = { 2: 'Échec double', i: 'Interception', x: 'Rayons X', z: 'Zugzwang', g: 'Défenseur éliminé', p: 'Pièce enfermée', m: 'Coup intermédiaire', k: 'Dégagement', e: 'Enfilade', v: 'Déviation', a: 'Attraction', d: 'Découverte', c: 'Clouage', f: 'Fourchette', P: 'Promotion', q: 'Coup tranquille', h: 'Pièce en prise', D: 'Défense', r: 'Roi exposé', s: 'Sacrifice', C: 'Mat du couloir', E: 'Mat étouffé', A: 'Mat d’Anastasie', B: 'Mat de Boden', R: 'Mat arabe', O: 'Mat de l’Opéra', U: 'Mat des épaulettes', W: 'Queue d’aronde', H: 'Mat du crochet', L: 'Mat du coin', 1: 'Pions', 3: 'Tours', 4: 'Fous', 5: 'Cavaliers', 6: 'Dames', 7: 'Dame et tour' };
const cleDe = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); return (h >>> 0).toString(36); };
const DEJA = new Set(); for (const x of (typeof LZ_BRUT === 'string' ? LZ_BRUT : '').split('\n')) { if (!x) continue; const [n, t, lm, f, s] = x.split('|'), S2 = s.split(' '), mat = t[0] === 'M', tt = [...(mat ? t.slice(1) : t)].map(c => THL[c]); const id = 'L' + cleDe(f); if (DEJA.has(id)) continue; DEJA.add(id); PZ.push({ i: id, k: mat ? 'm' + Math.ceil(S2.length / 2) : 't', th: mat ? tt.find(y => /^(Mat|Queue)/.test(y)) : tt[0], tt, r: +n, lm, f: f + ' 0 1', s: S2 }); }
const PZI = new Map(PZ.map(z => [z.i, z])), nivPb = z => z.r || { m1: 650, m2: 1100, m3: 1500, d: 1250 }[z.k] || (z.s.length > 3 ? 1350 : 1050);
/* Niveau du joueur en problèmes : monte et descend comme un Elo */
const monNiv = () => S.pe || (S.pe = { r: Math.max(500, Math.min(1800, Math.round((S.nivE || 750) - 50))), n: 0 });
function majNiv(z, v) { const m = monNiv(), K = m.n < 12 ? 70 : m.n < 40 ? 36 : 20, d = Math.round(K * (v - 1 / (1 + 10 ** ((nivPb(z) - m.r) / 400)))); m.r = Math.max(300, m.r + d); m.n++; for (const t of z.tt || [z.th]) if (t) { const q = (S.pt = S.pt || {})[t] || (S.pt[t] = [0, 0]); q[0] = q[0] * .95 + v; q[1] = q[1] * .95 + 1; } save(); return d; }
const REP = { Fourchette: 'Indice à retenir : deux cibles à portée d’une seule case.', Clouage: 'Indice : deux pièces adverses alignées, la plus précieuse derrière.', Enfilade: 'Indice : deux pièces alignées, la plus précieuse devant.', Découverte: 'Indice : une batterie, avec ta propre pièce comme ressort.', Promotion: 'Indice : un pion à une case du but.' };
/* L'œil : exercices de repérage calculés sur de vraies positions */
const camps = c => c > 0 ? 'blanches' : 'noires';
function cloues(g, c) { const o = [], k = g.k[c > 0 ? 0 : 1]; for (const d of [-17, -15, 15, 17, -16, -1, 1, 16]) { let p = -1; for (let q = k + d; !(q & 136); q += d) { const v = g.b[q]; if (!v) continue; if (p < 0) { if (v * c < 0) break; p = q; } else { const a = Math.abs(v); if (v * c < 0 && (a === 5 || a === (Math.abs(d) % 16 === 0 || Math.abs(d) === 1 ? 4 : 3))) o.push(p); break; } } } return o; }
const cases = f => { const o = []; for (let s = 0; s < 120; s++) if (!(s & 136) && f(s)) o.push(s); return o; };
const OEIL = [
  [c => `Touche toutes les pièces ${camps(c)} <b>non protégées</b> (pions compris, roi exclu).`, (g, c) => cases(s => g.b[s] * c > 0 && Math.abs(g.b[s]) < 6 && !g.att(s, c)), 'Une pièce non protégée est la cible numéro un de toutes les fourchettes.'],
  [c => `Touche les pièces ${camps(c)} <b>clouées sur leur roi</b>.`, cloues, 'Pars du roi et regarde ses huit directions : c’est la méthode infaillible.'],
  [c => `Touche les cases d’arrivée de <b>tous les échecs</b> possibles des ${c > 0 ? 'Noirs' : 'Blancs'}.`, (g, c) => { const h = new Game(g.fen().replace(/ [wb] .*/, c > 0 ? ' b - - 0 1' : ' w - - 0 1')); if (h.att(h.k[h.t > 0 ? 1 : 0], h.t)) return []; return [...new Set(h.moves().filter(m => { h.make(m); const k = h.check(); h.undo(); return k; }).map(to))]; }, 'Toujours regarder les échecs en premier, même absurdes.'],
  [c => `Touche les pièces ${camps(c)} <b>en prise</b> : attaquées sans défense, ou attaquées par moins cher.`, (g, c) => cases(s => g.b[s] * c > 0 && enPrise(g, s)), 'Ce regard-là, avant chaque coup, vaut des centaines de points Elo.']
];
function oeil() {
  let g, c, q, sol = []; for (let i = 0; i < 400; i++) { g = new Game(pick(PZ).f); c = pick([1, -1]); q = pick(OEIL); sol = q[1](g, c); if (sol.length && sol.length < 7 && !g.check()) break; }
  const el = ecran('L’œil', '<button class="btn" id="suiv">Vérifier</button>', `<p class="info">${q[0](c)}</p>` + chipsPb() + `<p class="info">Repérages réussis : <b>${S.oeil || 0}</b></p>`); sub = false; $('#ret').onclick = () => show('cours'); wirePb();
  let ok = false; const B = new Board(el, { can: () => false, play() {}, tap: suivre(() => ok) }), ch = new Set(); const mark = () => { B.marks.h = [...ch].map(name).join(' '); B.draw(); };
  B.set(g); B.down = e => { if (ok) return; const s = B.at(e); if (s < 0) return; ch.has(s) ? ch.delete(s) : ch.add(s); mark(); }; prof(q[0](c) + ` Il y en a <b>${sol.length}</b>.`, 'pense');
  $('#suiv').onclick = () => { if (ok) return pb(); const bon = sol.filter(s => ch.has(s)).length, faux = [...ch].filter(s => !sol.includes(s)); ok = true; B.ne = Date.now(); ch.clear(); sol.forEach(s => ch.add(s)); mark(); if (bon === sol.length && !faux.length) { S.oeil = (S.oeil || 0) + 1; auj().p++; save(); prof(pick(BIEN) + ' ' + q[2], 'joie'); } else prof(`${bon} sur ${sol.length}${faux.length ? `, et ${faux.length} en trop (${faux.map(name).join(', ')})` : ''}. Les bonnes réponses sont encadrées. ${q[2]}`, 'severe'); $('#suiv').textContent = 'Suivant'; };
}
const TACT = ['Fourchette', 'Clouage', 'Enfilade', 'Découverte', 'Échec double', 'Déviation', 'Attraction', 'Défenseur éliminé', 'Interception', 'Coup intermédiaire', 'Dégagement', 'Rayons X', 'Pièce en prise', 'Pièce enfermée', 'Sacrifice', 'Coup tranquille', 'Roi exposé', 'Promotion', 'Zugzwang', 'Combinaison'];
const GRP = [['À ton niveau', [['mix', 'À mon niveau'], ['faible', 'Mes points faibles'], ['top', 'Meilleur coup'], ['rev', 'À revoir']]], ['Tactiques', TACT.map(t => [t, t]).concat([['d', 'Parade']])], ['Mats', [['m1', 'Mat en 1'], ['m2', 'Mat en 2'], ['m3', 'Mat en 3'], ['m4', 'Mat en 4'], ['m5', 'Mat en 5'], ...['C', 'E', 'A', 'B', 'R', 'O', 'U', 'W', 'H', 'L'].map(k => [THL[k], THL[k]])]], ['Calcul long', [['L4', '4 coups'], ['L5', '5 coups et plus']]], ['Finales', ['1', '3', '4', '5', '6', '7'].map(k => [THL[k], THL[k]])], ['Voir dans sa tête', [['oeil', 'L’œil'], ['tete', 'Suis les coups'], ['coord', 'Les cases'], ['cav', 'Le cavalier voyage']]]], TH = GRP.flatMap(g => g[1]);
const duType = k => k === 'mix' || k === 'top' ? PZ : k === 'rev' ? S.miss.map(i => PZI.get(i)).filter(Boolean) : k === 'faible' ? (() => { const l = faibles(); return l.length ? PZ.filter(z => (z.tt || [z.th]).some(t => l.includes(t))) : PZ; })() : k === 'L4' ? PZ.filter(z => Math.ceil(z.s.length / 2) === 4) : k === 'L5' ? PZ.filter(z => z.s.length > 8) : k === 'd' ? PZ.filter(z => z.k === 'd' || (z.tt || []).includes('Défense')) : PZ.filter(z => z.k === k || z.th === k || (z.tt || []).includes(k));
const faibles = () => Object.entries(S.pt || {}).filter(([, q]) => q[1] >= 2.5).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).slice(0, 3).map(x => x[0]); // les trois thèmes les moins réussis
const chipsPb = () => `<button class="typ" id="typ"><span>Type : <b>${(TH.find(x => x[0] === th) || TH[0])[1]}</b></span><small>Changer</small>${chev}</button>`;
const wirePb = () => on('typ', () => { const vue1 = k => ['mix', 'top', 'oeil', 'tete', 'coord', 'cav'].includes(k) ? '' : k === 'faible' ? faibles().length || '' : duType(k).length, d = fenetre('Choisir un type', GRP.map(([t, l]) => `<details ${l.some(x => x[0] === th) ? 'open' : ''}><summary><span><h3>${t}</h3><small>${l.slice(0, 3).map(x => x[1]).join(', ')}${l.length > 3 ? '…' : ''}</small></span>${chev}</summary><div class="typs">${l.map(([k, n]) => `<button data-k="${k}" aria-pressed="${k === th}">${n}<small>${vue1(k)}</small></button>`).join('')}</div></details>`).join('')); d.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { d.remove(); th = b.dataset.k; show('pb'); }); });
let th = 'mix', dernier = ''; const coupVu = u => Chess.sqOf(u.slice(0, 2)) | Chess.sqOf(u.slice(2, 4)) << 7;
const butDe = z => z.k === 'd' ? 'Tu es en danger : trouve le seul coup qui te sauve.' : z.k === 't' ? z.r ? 'Prends l’avantage.' : 'Gagne des pièces.' : `Fais échec et mat en ${z.k[1]} coup${z.k[1] > 1 ? 's' : ''}.`;
function pb() {
  if (th === 'oeil') return oeil(); if (window.TETE && window.TETE[th]) return window.TETE[th]();
  const l = duType(th), total = l.length, nt = th === 'rev' ? 0 : l.filter(z => S.pz[z.i]).length, chips = chipsPb(), wire = wirePb;
  if (!l.length) { document.body.classList.remove('jeu'); app.innerHTML = `<h1>Problèmes</h1>${chips}<div class="prof" style="max-width:560px"></div>`; prof('Rien à revoir : aucune erreur en attente. Suspect… ou brillant.', 'joie'); return wire(); }
  let c = th === 'rev' ? l : l.filter(z => !S.pz[z.i]); if (!c.length) c = l; if (c.length > 1) c = c.filter(z => z.i !== dernier);
  const cible = monNiv().r + (Math.random() * 160 - 80); c = c.map(z => [Math.abs(nivPb(z) - cible), z]).sort((a, b) => a[0] - b[0]).slice(0, 14).map(x => x[1]); // les plus proches de ton niveau
  const z = pick(c), id = z.i; dernier = id; let juge = 0; const juger = v => { if (juge) return; juge = 1; const d = majNiv(z, v); $('#nv').innerHTML = `Ton niveau en problèmes : <b>${monNiv().r}</b> (${d >= 0 ? '+' : '−'}${Math.abs(d)})`; };
  const el = ecran('Problèmes', `${bi('re', 'redo', 'Recommencer')}<button class="btn" id="idee">Aide-moi</button><button class="btn alt" id="suiv">Solution</button>`, '<div class="pq" id="exp" aria-live="polite"></div>' + chips + `<p class="info"><span id="nv">Problème à <b>${nivPb(z)}</b>, ton niveau : <b>${monNiv().r}</b></span><br>${th === 'rev' ? total + ' à revoir' : `${nt} résolu${nt > 1 ? 's' : ''}${th === 'mix' ? '' : ' sur ' + total}`}, série de <b>${S.serie}</b>, record ${S.best}</p>`);
  sub = false; $('#ret').onclick = () => show('cours'); wire();
  let et = 0, indice = 0, aides = [], g = new Game(z.f), k = 0, aide = 0, rate = 0, fini = false; const camp = g.t;
  let pret = false; const B = new Board(el, { ori: camp, can: t => !fini && t === camp, play, tap: suivre(() => pret) }); B.set(g, z.lm ? coupVu(z.lm) : 0);
  prof(`Tu joues les <b>${camp > 0 ? 'Blancs' : 'Noirs'}</b>${th === 'top' ? '. <b>Quel est le meilleur coup ?</b> Mat, gain, défense : à toi de le découvrir.' : z.k === 'd' ? ' et tu es en danger. <b>Un seul coup te sauve</b> : après tous les autres, tu perds des pièces ou la partie. Cherche d’abord ce qu’il menace.' : `. <b>${butDe(z)}</b> ${pick(['Calcule avant de toucher.', 'Échecs, prises, menaces.', 'Tout est là, sous tes yeux.', ''])}`}`, 'pense');
  const nxt = () => { fini = pret = true; const b = $('#suiv'); b.textContent = 'Problème suivant'; b.className = 'btn'; b.onclick = () => pb(); $('#idee').hidden = true; };
  const dit = h => { $('#exp').innerHTML = mots(h || ''); };
  const lecon1 = async (mot, h1) => { // pourquoi et conséquence dans la bulle, le reste dessous
    const h = new Game(z.f), v0 = vue, nom = `<b>${cap0(mots(nc(h.san(h.find(z.s[0]), 1))))} :</b>`, bulle = l => prof(`${mot} ${nom}<br>${SUITE.explique(z.f, z.s[0], l, { c: camp, vj: z.k[0] === 'm' ? Chess.MATE - z.s.length : z.k === 'd' ? 0 : 200, def: z.k === 'd', pb: 1 })}`, h1); dit('');
    if (z.s.length > 2 || z.k[0] === 'm') bulle(z.s.slice(1)); else { prof(`${mot} Je regarde ce que ça donne…`, h1); ask({ start: z.f, u: [z.s[0]] }, { ms: 350, pv: 1 }).then(q => { if (v0 === vue && !SUITE.en) bulle(q.list[0] ? q.list[0].pv || [q.list[0].uci] : []); }); }
    approfondir($('#exp'), h, z.s[0], { B, bref: 1, def: z.k === 'd', l: z.s, th: z.k === 'd' ? 'parade' : z.k[0] === 'm' ? PRINC[z.th] ? z.th : 'mat' : z.th, montrer: (l, i) => { const q = new Game(z.f); let m = 0; for (const u of l.slice(0, i)) { m = q.find(u); q.make(m); } B.marks = {}; B.set(q, m, 1); } });
  };
  /* un coup refusé : ce qui cloche dans la bulle, et la suite à regarder juste dessous */
  let essai = 0; const refute = (u, f) => {
    const v0 = vue, ns = g.st.length, no = ++essai; dit(''); prof('Je regarde ce qu’il répondrait…', 'severe');
    SUITE.refus(f, u, z.s.slice(k), z.k).then(x => { if (v0 !== vue || fini || g.st.length !== ns || no !== essai || !x) return; prof(`${pick(COURT)} ${x.t}`, 'severe'); if (x.l) SUITE.poser($('#exp'), SUITE.bouton(B, f, x.l, { c: camp, faute: 1, v: x.v, mieux: x.mieux, fin: 'Je réessaie' })); });
  };
  const manque = () => { if (rate) return; juger(0); rate = 1; S.serie = 0; if (!S.miss.includes(id)) S.miss.push(id); noterPb(z); save(); };
  function gagne() { juger(aide ? 0 : et || indice ? .5 : 1); if (!rate && !aide) { S.serie++; S.best = Math.max(S.best, S.serie); S.miss = S.miss.filter(x => x !== id); } S.pz[id] = 1; auj().p++; save(); lecon1(pick(VU) + (rate ? ' Je te le reposerai.' : ''), 'joie'); nxt(); }
  function play(m) {
    const u = g.uci(m); g.make(m); const mat = g.over() === 'mat';
    if (u !== z.s[k] && !mat) { g.undo(); manque(); B.marks = {}; refute(u, g.fen()); return B.draw(); }
    B.marks = {}; k++; et = 0; aides = []; lab(); dit(''); B.set(g, m); if (mat || k >= z.s.length) return gagne();
    prof('Oui. Et maintenant ?', 'joie'); later(() => { const r = g.find(z.s[k++]); g.make(r); B.set(g, r, 1); }, 500);
  }
  const lab = () => { const b = $('#idee'); if (b) b.textContent = et ? et < 4 ? `Aide ${et + 1} sur 4` : 'Aide 4 sur 4' : 'Aide-moi'; };
  on('idee', async () => {
    if (fini || g.t !== camp) return; const v0 = vue, k0 = k, n = et = Math.min(4, et + 1); indice = 1; if (et > 2) aide = 1; lab(); if (n === 1) dit('<p class="info">Je regarde la position…</p>');
    const [t, M] = await SUITE.aider(g, z.s.slice(k), n, z.k[0] === 'm' ? 'm' + Math.ceil((z.s.length - k) / 2) : z.k, k ? '' : z.th); if (v0 !== vue || k0 !== k || fini || n !== et) return;
    aides[n - 1] = t; dit(aides.filter(Boolean).map(x => `<p>${x}</p>`).join('')); B.marks = M || {}; B.draw(); const E = $('#exp').lastChild, z2 = $('.bas'); z2.scrollTop += Math.max(0, E.getBoundingClientRect().bottom - z2.getBoundingClientRect().bottom + 14);
  });
  on('re', () => { if (g.t !== camp && !fini) return; g = new Game(z.f); k = 0; et = 0; aides = []; fini = pret = false; $('#idee').hidden = false; lab(); dit(''); B.marks = {}; B.set(g); });
  $('#suiv').onclick = () => { manque(); fini = true; clearTimeout(tm); prof('Regarde bien, tu le reverras.', 'pense'); const st = () => { if (k >= z.s.length) { lecon1('Voilà. Tu le reverras.', 'pense'); return nxt(); } const m = g.find(z.s[k++]); g.make(m); B.marks = {}; B.set(g, m, 1); later(st, 900); }; st(); };
}

/* ---------- Jouer ---------- */
/* Force : [Elo estimé, profondeur, flou en centipions, part de coups au hasard]. Écarts mesurés par matchs entre niveaux. */
const HAUT = [[2200, 7], [2350, 8], [2500, 9], [2620, 10], [2730, 11], [2830, 12], [2920, 13], [3000, 15], [3100, 18], [3200, 40]]; // Stockfish : [Elo estimé, profondeur], même échelle
const FORCE = [[400, 1, 400, .4], [550, 1, 250, .25], [750, 1, 150, .12], [1000, 2, 150, .05], [1200, 2, 80, 0], [1400, 3, 60, 0], [1550, 4, 40, 0], [1800, 5, 20, 0], [1950, 6, 0, 0], [2200, 40, 0, 0]];
const EMIN = FORCE[0][0], MAISON = FORCE[FORCE.length - 1][0], EMAX = 3200; // au-dessus de 2 200, c'est Stockfish qui joue, réglé sur l'Elo choisi
const rang = e => e < 700 ? 'découvre le jeu' : e < 1000 ? 'débutant' : e < 1300 ? 'joueur occasionnel' : e < 1600 ? 'joueur de club' : e < 1900 ? 'bon joueur de club' : e < 2300 ? 'fort joueur' : e < 2500 ? 'maître' : e < 2700 ? 'grand maître' : e < 2900 ? 'champion du monde' : 'machine imbattable';
function force(e) { // interpolation entre deux paliers mesurés
  if (e > MAISON) { let n = 0; while (n < HAUT.length - 2 && HAUT[n + 1][0] <= e) n++; const t = (e - HAUT[n][0]) / (HAUT[n + 1][0] - HAUT[n][0]), d = HAUT[Math.random() < t ? n + 1 : n][1]; return [SFI.ok ? { ms: d > 20 ? 2000 : 2500, depth: d, multi: 1, haut: 1 } : { ms: 2500, depth: 40, multi: 1, maison: 1 }, 0, 0]; }
  let i = 0; while (i < FORCE.length - 2 && FORCE[i + 1][0] <= e) i++; const a = FORCE[i], b = FORCE[i + 1], t = Math.max(0, Math.min(1, (e - a[0]) / (b[0] - a[0])));
  const L = Math.random() < t ? b : a, d = L[1]; return [{ ms: d > 9 ? 2500 : 1500, depth: d, multi: L[2] ? d > 3 ? 6 : 40 : 1, maison: 1 }, L[2], L[3]];
}
const CAD = [['Sans', 0, 0], ['3 + 2', 180, 2], ['10 + 0', 600, 0], ['15 + 10', 900, 10], ['30 + 0', 1800, 0], ['60 + 30', 3600, 30]]; // minutes + secondes ajoutées à chaque coup
function jouer() {
  const p = S.partie; let cam = S.cam; S.elo = Math.max(EMIN, Math.min(EMAX, S.elo || 800));
  app.innerHTML = `<h1>Jouer</h1><div class="prof" style="max-width:560px;margin:12px 0"></div>${p ? '<p style="margin-bottom:14px"><button class="btn" id="rep">Reprendre la partie en cours</button></p>' : ''}<button class="carte" id="pco">${ic('coach')}<span><b>Partie avec ton coach</b><small>Un objectif, trois idées à comparer, une pause à chaque erreur, un bilan</small></span></button><h2 style="margin:18px 0 10px">Partie libre</h2><div class="regl"><label for="elo">Adversaire : <b id="nn"></b></label><input type="range" id="elo" min="${EMIN}" max="${EMAX}" step="50" value="${S.elo}"><label id="lc">Ta couleur</label><div class="chips" style="margin-top:0" role="group" aria-labelledby="lc">${[[1, 'Blancs'], [-1, 'Noirs'], [0, 'Au hasard']].map(([v, t]) => `<button data-c="${v}" aria-pressed="${v === cam}">${t}</button>`).join('')}</div><label id="lcad">Pendule</label><div class="chips" style="margin-top:0" role="group" aria-labelledby="lcad">${CAD.map(([t], i) => `<button data-cad="${i}" aria-pressed="${i === (S.cad || 0)}">${t}</button>`).join('')}</div><p class="info" id="icad" ${S.cad ? '' : 'hidden'}>Comme en tournoi : ni aide, ni retour en arrière. J’analyse toute la partie à la fin.</p><button class="row ${S.guide ? 'fait' : ''}" id="gd" ${S.cad ? 'hidden' : ''} role="switch" aria-checked="${!!S.guide}" style="padding-inline:0">${box(S.guide)}<span>Guide-moi<small>Einstein t’aide à réfléchir avant ton coup et te prévient avant une gaffe</small></span></button><button class="btn" id="go" style="width:100%;margin-top:10px">Commencer</button></div><div class="duo"><button class="btn alt" id="imp">Analyser une partie</button><button class="btn alt" id="arc">Mes parties</button></div><p class="info" style="max-width:560px;margin-top:12px">Elo estimés à partir de matchs entre les niveaux de l’appli, pas un classement officiel.</p>`;
  prof(S.nivE ? `Ton niveau estimé : <b>${Math.round(S.nivE)}</b>. Je te conseille un adversaire à ${conseil()}.` : 'Je note chacun de tes coups. Touche « Pourquoi ? » pour l’explication.', 'joie');
  const nn = () => { S.elo = +$('#elo').value; $('#nn').textContent = S.elo + ' Elo, ' + rang(S.elo); save(); }; $('#elo').oninput = nn; nn();
  app.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { cam = S.cam = +b.dataset.c; save(); app.querySelectorAll('[data-c]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  on('gd', () => { S.guide = S.guide ? 0 : 1; save(); jouer(); });
  app.querySelectorAll('[data-cad]').forEach(b => b.onclick = () => { S.cad = +b.dataset.cad; save(); app.querySelectorAll('[data-cad]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#gd').hidden = !!S.cad; $('#icad').hidden = !S.cad; });
  on('go', () => S.cad ? window.TOURNOI({ start: START, u: [], c: cam || pick([1, -1]), elo: S.elo }, CAD[S.cad]) : partie({ start: START, u: [], c: cam || pick([1, -1]), elo: S.elo, ev: {} })); on('rep', () => partie(p)); on('pco', () => SEANCE.ecran()); on('imp', () => window.ANALYSE.ecran()); on('arc', () => window.ARCHIVES.ecran());
}

/* ---------- Le jugement d'Einstein ---------- */
const AV = { br: ['Coup brillant', 'joie', '!!'], gr: ['Très bon coup', 'joie', '!'], mi: ['Occasion ratée', 'severe', '✗'], th: ['Théorie', 'joie'], me: ['Meilleur coup', 'joie'], ex: ['Excellent', 'joie'], bo: ['Bon coup', 'joie'], im: ['Imprécision', 'pense', '?!'], er: ['Erreur', 'severe', '?'], ga: ['Gaffe', 'severe', '??'], fo: ['Coup forcé', 'pense'] };
const DIT = {
  br: () => pick(['Un sacrifice qui marche ! Là, c’est toi le génie.', 'Extraordinaire. Tu donnes du matériel et tu gagnes au change.']),
  gr: () => pick(['Le seul bon coup, et tu l’as trouvé !', 'Tous les autres étaient nettement moins bons. Bravo.']),
  mi: () => pick(['Tu avais une belle occasion et elle s’envole. Demande-moi laquelle.', 'L’adversaire t’avait fait un cadeau. Tu ne l’as pas ouvert.']),
  th: n => `Connu et approuvé : ${n}.`, fo: () => 'Tu n’avais pas le choix, je ne t’en félicite donc pas.',
  me: () => pick(['Je n’aurais pas mieux fait.', 'Exactement mon choix.', 'Le calcul est juste.', 'Magnifique économie de moyens.']),
  ex: () => pick(['À un cheveu du meilleur. Et je m’y connais en cheveux.', 'Presque parfait.', 'Très solide.']),
  bo: () => pick(['Ça tient la route.', 'Sain, sans éclat.', 'Rien à craindre, mais il y avait un peu mieux.']),
  im: () => pick(['Un peu mou. Tu laisses filer du terrain.', 'Tu peux être plus exigeant.', 'Il y avait plus précis.']),
  er: () => pick(['Là, tu perds quelque chose. Demande-moi pourquoi.', 'Hypothèse fausse. Cherche ce que l’adversaire menace.']),
  ga: () => pick(['Aïe ! Reprends ce coup, ou demande-moi pourquoi.', 'Non, non, non. L’univers proteste.'])
};
const LIVRE = LIGNESO.split('\n').map(x => x.split(':')).filter(([i], k, L) => !k || L[k - 1][0] !== i).map(([i, l]) => [OUV[i].n, l.match(/..../g).join(' ') + ' ']);
/* Nom français de l'ouverture : on retient la dernière position connue ; ouvDe : la leçon la plus proche */
let NOP = null; const clePos = g => g.fen().split(' ').slice(0, 2).join(' ');
function nomOuv(u) { if (typeof NOMSO === 'undefined') return ''; if (!NOP) { NOP = new Map(NOMSO.split('\n').map(x => x.split('|'))); } const g = new Game(); let t = ''; for (const x of u.slice(0, 24)) { const m = g.find(x); if (!m) break; g.make(m); t = NOP.get(clePos(g)) || t; } return t; }
const LOU = LIGNESO.split('\n').map(x => { const [i, l] = x.split(':'); return [OUV[i], l.match(/..../g)]; }), ouvDe = u => { let k = 2, r = null; for (const [o, l] of LOU) { const n = premier(l, u); if (n > k) { k = n; r = o; } } return r; };
const theorie = u => { const k = u.join(' ') + ' ', l = LIVRE.filter(x => x[1].startsWith(k)); return l.length ? l.length === 1 ? l[0][0] : 'un début de partie classique' : ''; };
const cote = v => 1 / (1 + Math.exp(-Math.max(-1500, Math.min(1500, v)) / 271));
const CRIT = {
  br: 'Un sacrifice de matériel correct, alors que la position restait bonne.', gr: 'Le seul bon coup : le deuxième choix perdait au moins 12 points sur tes chances.', me: 'Le premier choix de mon calcul.', ex: 'Moins de 2 points de pourcentage perdus sur tes chances.', bo: 'Entre 2 et 5 points perdus : sain, mais il y avait mieux.',
  im: 'Entre 5 et 10 points de pourcentage perdus sur tes chances.', er: 'Entre 10 et 15 points de pourcentage perdus sur tes chances.', ga: 'Plus de 15 points de pourcentage perdus sur tes chances d’un coup.', mi: 'Tu étais en position favorable après une occasion, et ce coup la laisse passer sans te mettre en danger.', th: 'Un coup connu des livres d’ouvertures.', fo: 'Un seul coup légal : rien à juger.'
};
const numero = (P, n) => { const g = pos(P, n)[0]; return g.full + (g.t > 0 ? '.' : '…'); };
const TAB = [['br', 'Brillant'], ['gr', 'Fort'], ['er', 'Erreur'], ['mi', 'Raté'], ['ga', 'Gaffe']];
/* Précision d'un coup : 100 si rien n'est perdu, décroît avec la chute des chances de gain (formule publiée par Lichess) */
const preci = d => Math.max(0, Math.min(100, 103.1668 * Math.exp(-4.354 * Math.max(0, d)) - 3.1669));
/* L'icône d'un coup : sur l'échiquier, dans la bulle et au bout d'une flèche. Les chiffres, eux, sont réservés aux points des pièces. */
const DESS = { me: '<path d="M12 3l2.700 5.600 6.100.8-4.500 4.200 1.100 6.100L12 16.800l-5.400 2.900 1.100-6.100L3.200 9.400l6.100-.8z"/>', ex: '<path d="M8.200 10.300L11.700 3c1.700 0 2.700 1.200 2.400 2.800L13.500 9h4.800c1.500 0 2.500 1.300 2.200 2.700l-1.300 6.200c-.3 1.200-1.200 2-2.400 2H8.200zM3.200 10.300h3.300v9.600H3.200z"/>', bo: '<path d="M4.500 12.500l5 5L19.500 7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>', th: '<path d="M2.500 5c3-1 6-.8 8.700.8V19.500C8.500 18 5.500 17.700 2.500 18.700zM21.500 5c-3-1-6-.8-8.700.8V19.500c2.700-1.500 5.700-1.800 8.700-.8z"/>', fo: '<path d="M3.500 12h14M12 5.500l6.500 6.500-6.500 6.500" fill="none" stroke="currentColor" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/>' };
const icone = k => AV[k][2] || `<svg viewBox="0 0 24 24" aria-hidden="true">${DESS[k]}</svg>`, etiq = k => `<span class="avis k-${k}"><i class="ia">${icone(k)}</i>${AV[k][0]}</span>`;
const VAUT = { br: 'il vaut le coup', gr: 'il vaut le coup', me: 'il vaut le coup', ex: 'il vaut le coup', th: 'il vaut le coup', bo: 'il tient la route', im: 'il y a mieux', er: 'il ne vaut pas le coup', mi: 'une occasion s’envole', ga: 'surtout pas', fo: 'c’est le seul possible' };
function classe(av, u, l, rv, g, seul, th) { // av : position avant, l : coups analysés, rv : évaluation après, vue de l'adversaire
  const x = l[0], mat = g.over() === 'mat', best = u === x.uci || mat, d = best ? 0 : perte(x.v, -rv), apres = cote(-rv);
  let k = d < .02 ? 'ex' : d < .05 ? 'bo' : d < .1 ? 'im' : d < .15 ? 'er' : 'ga'; if (best) k = 'me'; if (seul) k = 'fo';
  if (!seul && d >= .1 && cote(x.v) >= .68 && apres >= .4) k = 'mi';
  if (!seul && d < .02) {
    const m = av.find(u), z = to(m), don = PTS[Math.abs(g.b[z])] - (av.b[z] ? PTS[Math.abs(av.b[z])] : 0), y = l.find(q => q.uci !== u), ecart = y ? cote(x.v) - cote(y.v) : 0, st = av.st, repr = st.length && to(st[st.length - 1][0]) === z && av.b[z];
    if (don >= 2 && Math.abs(g.b[z]) !== 6 && !promo(m) && enPrise(g, z) && echange(g, z) > (av.b[z] ? PTS[Math.abs(av.b[z])] : 0) && apres >= .5 && (!y || cote(y.v) < .9)) k = 'br';
    else if (best && ecart >= .12 && !repr && !mat) k = 'gr';
  }
  if (th && d < .1 && k !== 'br') k = 'th'; return [k, d];
}
function echange(g, z) { // ce que le camp au trait gagne en prenant sur z, toutes les reprises comprises
  const v = PTS[Math.abs(g.b[z])]; if (!v || v > 9) return 0; const L = g.moves().filter(m => to(m) === z).sort((a, b) => PTS[Math.abs(g.b[from(a)])] - PTS[Math.abs(g.b[from(b)])]); if (!L.length) return 0; g.make(L[0]); const r = v - echange(g, z); g.undo(); return Math.max(0, r);
}
const cote2 = v => 1 / (1 + Math.exp(-Math.max(-3000, Math.min(3000, v)) / 700)), perte = (a, b) => Math.max(0, cote(a) - cote(b), a < 0 ? .85 * (cote2(a) - cote2(b)) : 0); // compte aussi ce qu'on aggrave quand on est déjà mal
const NOM = ['', 'pion', 'cavalier', 'fou', 'tour', 'dame', 'roi'], LE = ['', 'le pion', 'le cavalier', 'le fou', 'la tour', 'la dame', 'le roi'], UN = ['', 'un pion', 'un cavalier', 'un fou', 'une tour', 'la dame', ''], PTS = [0, 1, 3, 3, 5, 9, 99];
const TIEN = ['', 'ton pion', 'ton cavalier', 'ton fou', 'ta tour', 'ta dame', 'ton roi'], SIEN = ['', 'son pion', 'son cavalier', 'son fou', 'sa tour', 'sa dame', 'son roi'], dits = q => q ? q > 0 ? [TIEN, SIEN] : [SIEN, TIEN] : [LE, LE]; // q : 1 si c'est mon coup, −1 si c'est le sien ; [pièces de celui qui joue, pièces d'en face]
const note = v => Math.abs(v) > 29000 ? (v > 0 ? 'mat en ' : 'mat subi en ') + Math.ceil((Chess.MATE - Math.abs(v)) / 2) : (v >= 0 ? '+' : '−') + (Math.abs(v) / 100).toFixed(1).replace('.', ',');
const listeR = a => { const b = a.map((x, i) => i && /^il /.test(a[0]) ? x.replace(/^il (?=[a-zé])/, '') : x); return b.length > 1 && b.some(x => / et |:|,/.test(x)) ? b.join(' ; ') : liste(b); }; // raisons, sans répéter « il »
const liste = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1];
const suiteFr = (g0, l) => { const g = new Game(g0.fen()); let h = ''; l.forEach((u, i) => { const m = g.find(u); if (!m) return; if (g.t > 0 || !i) h += g.full + (g.t > 0 ? '. ' : '… '); h += nc(g.san(m, 1)) + ', '; g.make(m); }); return h.trim().replace(/,$/, ''); };
const bilanMat = (g0, l) => { // matériel gagné par le camp au trait, compté sur la dernière position calme de la suite
  const g = new Game(g0.fen()), c = g.t, v = () => { let n = 0; for (let s = 0; s < 120; s++) if (!(s & 136) && g.b[s]) n += Math.sign(g.b[s]) * c * (Math.abs(g.b[s]) === 6 ? 0 : PTS[Math.abs(g.b[s])]); return n; };
  const a = v(), V = []; let k = -1; for (const u of l) { const m = g.find(u); if (!m) break; g.make(m); V.push(v() - a); if (calme2(g)) k = V.length - 1; }
  const n = V.length; return !n ? 0 : k >= Math.max(0, n - 4) ? V[k] : V[Math.max(0, n - n % 2 - 1)];
};
const calme2 = g => g.over() === 'mat' || !cases(s => g.b[s] * g.t < -1 && enPrise(g, s)).length; // celui qui doit jouer n'a plus rien à ramasser
function vise(g, s) { // cibles de valeur attaquées par la pièce en s (roi compris)
  const p = g.b[s], c = Math.sign(p), o = []; const h = new Game(g.fen()); h.t = c; h.e = -1;
  for (const m of h.gen()) if (from(m) === s && g.b[to(m)] * c < 0 && !o.includes(to(m))) o.push(to(m));
  return o.filter(q => { const a = Math.abs(g.b[q]); return a === 6 || PTS[a] > PTS[Math.abs(p)] || a > 1 && !g.att(q, -c); });
}
const enPrise = (g, s) => { const p = g.b[s], c = Math.sign(p); if (!p || Math.abs(p) === 6 || !g.att(s, -c)) return false; if (!g.att(s, c)) return true; const h = new Game(g.fen()); h.t = -c; h.e = -1; return h.gen().some(m => to(m) === s && PTS[Math.abs(g.b[from(m)])] < PTS[Math.abs(p)]); };
function raisons(g0, u, l, v, qui) { // pourquoi ce coup est bon, en français ; qui : 1 mon coup, −1 le sien
  const [MI, EN] = dits(qui), g = new Game(g0.fen()), m = g.find(u); if (!m) return []; const R = [], c = g.t, a = from(m), z = to(m), p = Math.abs(g.b[a]), cap = flag(m) === 1 ? 1 : Math.abs(g.b[z]), prise = enPrise(g, a), fuite = g.check();
  const menacees = []; for (let s = 0; s < 120; s++) if (!(s & 136) && s !== a && g.b[s] * c > 1 && enPrise(g, s)) menacees.push(s);
  const net = bilanMat(g0, l); g.make(m);
  if (g.over() === 'mat') return ['c’est échec et mat']; if (v > 29000) { const N = Math.ceil((Chess.MATE - v) / 2); R.push(N > 1 ? `il force le mat en ${N} coups` : 'il force le mat au coup suivant'); }
  if (fuite) R.push('il pare l’échec'); if (promo(m)) R.push(`${MI[1]} se transforme en ${NOM[promo(m)]}`);
  const L0 = g0.st && g0.st[g0.st.length - 1], repr = cap && L0 && to(L0[0]) === z && L0[1];
  if (repr) R.push(`il reprend ${EN[cap]}`); else if (cap && net > 0) R.push(net >= PTS[cap] ? `il gagne ${cap === 5 ? EN[5] : UN[cap]}` : `il prend ${EN[cap]} et l’échange est rentable`); else if (cap && net === 0) R.push(qui ? `il prend ${EN[cap]}, un échange à égalité` : `il échange ${LE[cap]} dans de bonnes conditions`); else if (cap) R.push(`il prend ${EN[cap]}, même ${qui ? qui > 0 ? 's’il récupère' : 'si tu récupères' : 'si l’adversaire récupère'} ensuite ${qui ? 'quelque chose' : 'du matériel'}`);
  else if (net >= 3 && v < 29000) R.push(`la suite ${qui ? qui > 0 ? 'te ' : 'lui ' : ''}fait gagner des pièces`);
  const ck = g.check(), cib = vise(g, z), pris = enPrise(g, z);
  if (!pris && cib.length > 1) R.push(`il attaque deux cibles à la fois : ${liste(cib.slice(0, 2).map(q => EN[Math.abs(g.b[q])]))}`);
  else if (ck && v < 29000) R.push('il donne échec et garde l’initiative'); else if (!pris && cib.length && Math.abs(g.b[cib[0]]) < 6) R.push(`il attaque ${EN[Math.abs(g.b[cib[0]])]} en ${name(cib[0])}`);
  if (prise && !cap && !enPrise(g, z)) R.push(`il met ${MI[p]} en sécurité : ${p === 4 || p === 5 ? 'elle' : 'il'} était en prise`);
  const T0 = Themes.motif(g0.fen(), u);
  if (T0 && !pris && T0.th === 'Enfilade') { const [f, w] = T0.cib; R.unshift(`il enfile ${EN[Math.abs(g.b[f])]} ${name(f)} et ${EN[Math.abs(g.b[w])]} ${name(w)} : quand la pièce de devant s’écarte, celle de derrière tombe`); }
  if (T0 && T0.th === 'Découverte') { const h = new Game(g.fen()); h.t = c; h.e = -1; const y = h.gen().find(x => from(x) !== z && to(x) === T0.cib[0]); if (y) R.unshift(`il démasque ${MI[Math.abs(g.b[from(y)])]} ${name(from(y))}, qui attaque ${EN[Math.abs(g.b[to(y)])]} ${name(to(y))}`); }
  if (v > 29000) { const a1 = fuites(g0, -c).libre, a2 = fuites(g, -c).libre, x = a1.filter(q => !a2.includes(q)); if (x.length) R.push(`il retire ${qui ? 'à ' + EN[6] : 'au roi'} ${x.length > 1 ? 'les cases' : 'la case'} ${liste(x)}`); }
  const sauv = menacees.filter(s => !enPrise(g, s)); if (sauv.length) R.push(`il protège ${MI[Math.abs(g.b[sauv[0]])]} en ${name(sauv[0])}`);
  for (const [f, w] of Themes.alignes(g, z)) if (Math.abs(g.b[f]) > 1 && Themes.V[Math.abs(g.b[w])] > Themes.V[Math.abs(g.b[f])] && Math.abs(g.b[f]) < 6 && !pris) { { const k = R.findIndex(x => x.startsWith('il attaque ') && x.endsWith(name(f))); if (k >= 0) R.splice(k, 1); } R.push(`il cloue ${EN[Math.abs(g.b[f])]} ${name(f)} sur ${EN[Math.abs(g.b[w])]}`); break; }
  if (flag(m) === 2) R.push(`il met ${MI[6]} à l’abri et active ${MI[4]}`);
  const base = c > 0 ? 0 : 7;
  if ((p === 2 || p === 3) && a >> 4 === base && g0.full < 16) R.push('il sort une nouvelle pièce');
  const f7 = c > 0 ? 101 : 21, voit = q => { const h = new Game(g.fen()); h.t = c; h.e = -1; const t0 = h.b[q]; if (t0 * c > 0) return false; if (!t0) h.b[q] = -c; const x = h.gen().some(y => from(y) === z && to(y) === q); h.b[q] = t0; return x; };
  if ((p === 2 || p === 3 || p === 5) && g0.full < 16 && Math.abs(g.b[f7]) === 1 && voit(f7) && !cib.length) R.push(`il vise ${name(f7)}, la case fragile près ${qui ? 'de ' + EN[6] : 'du roi'}`);
  if ((p === 2 || p === 3) && R.length < 3 && !cap && g0.full < 25) { const v = ['e4', 'd4', 'e5', 'd5'].filter(q => voit(Chess.sqOf(q))); if (v.length) R.push(`il contrôle ${liste(v)}`); }
  if ((p === 2 || p === 3) && a >> 4 === base && (a & 7) > 4 && g.c & (c > 0 ? 1 : 4) && !g.b[base * 16 + 5] && !g.b[base * 16 + 6]) R.push('il libère le petit roque');
  if (p === 1 && ['d4', 'e4', 'd5', 'e5'].includes(name(z)) && g0.full < 14 && !cap) R.push('il prend le centre');
  else if ((p === 2 || p === 3) && ['d4', 'e4', 'd5', 'e5'].includes(name(z)) && !cap) R.push('il s’installe au centre');
  if (p === 4) { let o = 1; for (let k = 0; k < 8; k++) if (Math.abs(g.b[k * 16 + (z & 7)]) === 1) o = 0; if (o && (a & 7) !== (z & 7)) R.push('il occupe une colonne ouverte'); if (z >> 4 === (c > 0 ? 6 : 1)) R.push('il pénètre en 7e rangée'); }
  if (p === 1 && !cap && !promo(m)) { let o = 1; for (let k = 1; k < 7; k++) for (const d of [-1, 0, 1]) { const q = (z >> 4) + k * c, f = (z & 7) + d; if (q >= 0 && q < 8 && f >= 0 && f < 8 && g.b[q * 16 + f] === -c) o = 0; } if (o) R.push('il fait avancer un pion passé'); }
  if (p === 6 && flag(m) !== 2 && !fuite && v < 29000) { let q = 0; for (let s = 0; s < 120; s++) if (!(s & 136) && Math.abs(g.b[s]) === 5) q = 1; if (!q) R.push(`il active ${MI[6]}, une vraie pièce en finale`); }
  return R.slice(0, 4);
}
const SANS = v => v < -150 ? 'c’est la défense qui limite le mieux les dégâts' : 'il améliore la position sans rien laisser en prise';
function punition(g0, u, l, v) { // ce que l'adversaire obtient après ton coup ; l = sa meilleure suite, v = son évaluation
  const g = new Game(g0.fen()), m = g.find(u), p = m ? LE[Math.abs(g.b[from(m)])] : ''; if (!m || !l.length) return ''; g.make(m); const r = g.find(l[0]); if (!r) return ''; const s = nc(g.san(r, 1));
  if (v > 29000) return `Après ${s}, le roi est pris dans un <b>mat forcé</b>.`;
  const net = bilanMat(g, l), cap = Math.abs(g.b[to(r)]);
  if (net > 0 && cap) return to(r) === to(m) ? `Avec ${s}, l’autre camp gagne ${p} qui vient de bouger.` : net >= PTS[cap] ? `Avec ${s}, l’autre camp gagne ${LE[cap]}.` : `Avec ${s}, l’autre camp prend ${LE[cap]} et sort gagnant de l’échange.`;
  const h = new Game(g.fen()); h.make(r); const t = vise(h, to(r)).filter(q => Math.abs(h.b[q]) < 7);
  if (t.length > 1 && !enPrise(h, to(r))) return `${s} attaque deux cibles : ${liste(t.slice(0, 2).map(q => LE[Math.abs(h.b[q])]))}.`;
  if (t.length === 1 && Math.abs(h.b[t[0]]) === 6) return `${s} oblige le roi à réagir et donne l’initiative à l’autre camp.`;
  if (t.length === 1 && !enPrise(h, to(r))) return `${s} attaque ${LE[Math.abs(h.b[t[0]])]} en ${name(t[0])} et prend l’initiative.`;
  if (net >= 2) return `Après ${s}, l’autre camp gagne du matériel par force.`; return `La réponse ${s} ${v > 120 ? 'donne l’avantage à l’autre camp' : v > -40 ? 'rétablit l’équilibre' : 'limite les dégâts : il reste moins d’avantage'}${(k => /^(Quitte|Attaque|Entre|Contrôle|Prépare|Occupe|Pénètre|Active|S’installe|Prend|Cloue|Démasque|Vise|Protège|Donne|Met|Sort|Fait|Libère|Retire)(?![\wÀ-ÿ])/.test(k) ? ' : elle ' + k.charAt(0).toLowerCase() + k.slice(1) : '. ' + k)(commente(g, r, null, true).t)}`;
}
const FINI = { mat: 'Échec et mat', pat: 'Pat : partie nulle', materiel: 'Nulle : plus assez de matériel pour mater', repetition: 'Nulle : position répétée trois fois', 50: 'Nulle : 50 coups sans prise ni coup de pion' };
function partie(P, F) { // F = finale d'entraînement
  if (!P.elo) P.elo = [400, 600, 800, 1000, 1200, 1500, 1800, 2000][(P.niv || 2) - 1]; if (!P.ev) P.ev = {};
  const C = P.c, ess = P.ess, lu = P.res, hors = F || ess || lu; // ess : position rejouée pour s'exercer (fonction de retour) ; lu : partie terminée que l'on relit
  const el = ecran(F ? F.t : P.titre || (P.coach ? 'Avec ton coach' : P.elo + ' Elo'), `${bi('a', 'prev', 'Voir le coup précédent')}${bi('z', 'next', 'Voir le coup suivant')}${bi('un', 'undo', 'Reprendre mon coup')}${bi('idee', 'idea', 'Conseil avant de jouer')}<button class="btn" id="pq">Pourquoi ?</button>`, `<div id="cq"></div><button class="val" id="val" hidden></button><div class="pq" id="exp" aria-live="polite"></div><div id="gui"></div><div class="bar" id="bar" role="img" aria-label="Évaluation" hidden><div style="width:50%"></div></div><div class="coups"></div><p class="info" id="nomo"></p><div id="tab"></div><div class="outils">${bi('f', 'flip', 'Retourner')}${bi('bb', 'bar', 'Barre d’évaluation')}${bi('cb', 'epee', 'Combats animés')}${bi('ap', 'pal', 'Apparence')}${bi('gg', 'bous', 'Guide-moi')}${bi('cp', 'copy', 'Copier la partie')}${F && F.d ? bi('met', 'cours', 'Voir la méthode') : ''}${F ? bi('re', 'redo', 'Recommencer') : bi('ab', 'flag', 'Abandonner')}</div><div id="bilan"></div>`);
  { const z = document.createElement('button'); z.id = 'mat'; $('.scene').insertBefore(z, el); z.onclick = () => detailPieces(direct() ? g : pos(P, vu)[0], C, P.start === START); }
  let jeton = 0, lui = null, aJuger = null; const V = vue; let dem = 0, vu = P.u.length, [g, m0] = pos(P, vu), fini = !!lu, pense = false, best = null, conf = 0, ouvert = false;
  const direct = () => vu === P.u.length;
  const B = new Board(el, { ori: C, combat: 1, can: t => direct() && !fini && !pense && t === C, play, trace: essayer, efface: () => { idee = null; valeur(); } });
  const solde = q => (total(inventaire(q, 1)) - total(inventaire(q, -1))) * C;
  let idee = null, nid = 0; // idée : le coup montré par une flèche, avant de le jouer
  function valeur() { // ce que vaut le coup que l'on envisage
    const z = $('#val'), x = idee; if (!z) return; z.hidden = !x; if (!x) return;
    z.innerHTML = `<i class="rond gros ${x.att ? '' : 'k-' + x.k}">${x.att ? '…' : icone(x.k)}</i><span><small>Ton idée :${mots(' ' + x.nom)}</small><b>${x.att ? 'Je calcule…' : `${AV[x.k][0]}, ${VAUT[x.k]}`}</b></span>${x.att ? '' : chev}`; z.onclick = () => { if (!x.att) dire(x); };
  }
  async function dire(x) { // pourquoi cette idée est bonne ou non
    const h = new Game(x.fen); if (x.d < .05) { const R = raisons(h, x.u, [x.u, ...x.pv], x.v, 1); return exp(`<p><b>${cap0(mots(x.nom))} :</b> ${R.length ? listeR(R) : 'un coup solide, qui ne perd rien'}.</p>`); }
    exp('<p class="info">Je regarde ce qu’il répondrait…</p>'); const r = await pourquoiPas(x.fen, x.u); if (V === vue && idee === x) { const t = (r && r.t) || '<p>Il y a mieux, mais rien de grave.</p>'; exp(t); if (r && r.l) $('#exp').append(SUITE.bouton(B, x.fen, r.l, { c: C, faute: 1, v: r.v })); if (window.VOIX) VOIX.dire(t); }
  }
  function essayer(a, z, cle, la) { // une flèche posée sur un coup possible : que vaut-il ?
    if (!la || S.idees === 0) { if (idee && idee.cle === cle) { idee = null; exp(''); valeur(); } return; } const f = B.fd, k = new Game(f), ici = direct(); if (k.over() || (ici && (pense || fini || k.t !== C))) return;
    const l = k.moves().filter(m => from(m) === a && to(m) === z), m = l.find(x => promo(x) === 5) || l[0]; if (!m) return;
    const u = k.uci(m), x = idee = { cle, nom: nc(k.san(m, 1)), u, fen: f, att: 1, d: 0, k: 'bo', pv: [], v: 0 }, vit = () => V === vue && B.fd === f, no = ++nid; if (ici) P.aide = 1; exp(''); valeur(); B.notes[cle] = ['', '…']; B.draw();
    (async () => { // le meilleur coup d'abord, puis celui de la flèche ; même jugement qu'une fois joué
      const n = vu, avant = pos(P, n)[0], b = ici && best && best.length ? best : (await ask({ start: P.start, u: P.u.slice(0, n) }, { ms: 550, multi: 2, pv: 1 })).list; if (!vit() || !b.length) return; const h = pos(P, n)[0], seul = h.moves().length === 1; h.make(h.find(u)); const o = h.over(), U = [...P.u.slice(0, n), u], q = o ? { v: o === 'mat' ? -Chess.MATE : 0, pv: [] } : (await ask({ start: P.start, u: U }, { ms: 550, pv: 1 })).list[0]; if (!vit() || !q) return;
      [x.k, x.d] = classe(avant, u, b, q.v, h, seul, P.start === START && !F ? theorie(U) : ''); x.v = -q.v; x.pv = q.pv || []; x.att = 0; if (B.notes[cle]) { B.notes[cle] = [x.k, icone(x.k)]; B.draw(); } if (idee === x && no === nid) valeur();
    })();
  }
  const bar = v => { const b = $('#bar'); b.hidden = !S.bar; $('#bb').classList.toggle('on', !!S.bar); if (v != null) b.firstElementChild.style.width = Math.max(3, Math.min(97, 100 * cote(v))) + '%'; };
  const exp = h => { clearTimeout(dem); $('#exp').innerHTML = mots(h || ''); ouvert = !!h; $('#cq').innerHTML = ''; if (lu) $('#bilan').hidden = ouvert; };
  const liCoups = () => { const c = $('.coups'); c.hidden = !P.u.length; c.innerHTML = coupsHTML(P, vu); c.querySelectorAll('button').forEach(b => { const e = P.ev[b.dataset.i - 1]; if (e) b.insertAdjacentHTML('beforeend', `<i class="pt k-${e.k}" title="${AV[e.k][0]}"></i>`); }); const o = c.querySelector('.on'); if (o) c.scrollTop = o.offsetTop - c.offsetTop - 40; const z = $('#nomo'), t = !F && P.start === START ? nomOuv(P.u) : '', lo = t && fini ? ouvDe(P.u) : null; z.hidden = !t; z.innerHTML = t ? `${/^Ouverture/.test(t) ? '' : 'Ouverture : '}<b>${t}</b>${lo ? ' <button class="lien" id="lso">Revoir la leçon</button>' : ''}` : ''; on('lso', () => { tab = 'ouv'; nav(); ouvD(lo); }); };
  const maj = (m, a) => { B.set(g, m, a); bandeau(g, C); liCoups(); $('#un').disabled = !P.u.length; $('#a').disabled = !vu; $('#z').disabled = direct(); if (!hors) { S.partie = fini ? null : P; save(); } };
  const analyse = () => { best = null; const j = jeton; ask(P, { ms: 700, multi: 3, pv: 1 }).then(r => { if (V === vue && j === jeton) { best = r.list; if (aJuger && r.list.length) jugeLui(r.list[0].v, r.list[0].pv || []); if (r.list.length && direct()) bar(r.list[0].v * C); guider(); if (CO && direct()) CO.tour(); } }); };
  function jugeLui(rv, rl) { // classe le dernier coup de l'adversaire
    const { n, u, l, av } = aJuger; aJuger = null; const g2 = pos(P, n + 1)[0], x = l[0], th = P.start === START && !F ? theorie(P.u.slice(0, n + 1)) : '', [k, d] = classe(av, u, l, rv, g2, l.length === 1, th);
    P.ev[n] = { c: -C, k, d, s: av.san(av.find(u), 1), b: av.san(av.find(x.uci), 1), bu: x.uci, bl: x.pv || [x.uci], bv: x.v, rl, rv }; if (th) P.ev[n].th = th;
    liCoups(); tableau(); if (vu === n + 1) { badge(); if ('mi er ga'.includes(k) && !ouvert && !CO) parle = n; if ('mi er ga'.includes(k) && !ouvert && !CO) { const t = P.ev[n - 1], f = t && FAUTE.includes(t.k); prof((t ? `Toi : ${avis(t)}${f ? motif(n - 1) : ''}<br>` : '') + `${f ? 'Mais il n’en profite pas ! ' : ''}${etiq(k)} de l’adversaire : <b>${nc(P.ev[n].s)}</b>. À toi d’en profiter !`, 'joie'); } if (!CO) cq(n - 1); } if (!hors) save(); pret(n);
  }
  const badge = () => { bandeau(direct() ? g : pos(P, vu)[0], C); B.marks.k = [vu - 1, vu - 2].filter(n => P.ev[n] && (n === vu - 1 || (P.ev[n].c || C) === C)).map(n => [Chess.sqOf(P.u[n].slice(2, 4)), P.ev[n].k, icone(P.ev[n].k)]); B.draw(); if (idee && idee.fen !== B.fd) idee = null; valeur(); };
  function tableau() {
    const E = Object.values(P.ev); if (!E.length) { $('#tab').innerHTML = ''; return; } const li = c => { const x = E.filter(e => (e.c || C) === c), p = x.length ? (x.reduce((t, e) => t + preci(e.d || 0), 0) / x.length).toFixed(1).replace('.', ',') : '–'; return `<tr class="${c > 0 ? 'bl' : 'no'}"><th scope="row">${c === C ? 'Toi' : 'Lui'} <b>${p}</b></th>${TAB.map(([k]) => `<td><button data-tc="${c}" data-tk="${k}" aria-label="${AV[k][0]}, ${c > 0 ? 'Blancs' : 'Noirs'}">${x.filter(e => e.k === k).length}</button></td>`).join('')}</tr>`; };
    $('#tab').innerHTML = `<table class="prec"><thead><tr><th scope="col"><button class="lien" data-pre>Précision</button></th>${TAB.map(([k, t]) => `<th scope="col"><i class="rond k-${k}" title="${t}" aria-label="${t}">${AV[k][2]}</i></th>`).join('')}</tr></thead><tbody>${li(-1)}${li(1)}</tbody></table><div id="tl"></div>`;
    $('#tab').onclick = ev => { if (ev.target.closest('[data-pre]')) return lexique('pre'); const b = ev.target.closest('[data-tk]'), q = ev.target.closest('[data-tn]'); if (q) return pourquoi(+q.dataset.tn); if (!b) return; const k = b.dataset.tk, l = Object.entries(P.ev).filter(([, e]) => e.k === k && (e.c || C) === +b.dataset.tc);
      $('#tl').innerHTML = `<div class="pq" style="margin-top:8px"><p>${etiq(k)} ${colle(CRIT[k])}</p>${l.length ? `<div class="chips" style="margin-bottom:0">${l.map(([n, e]) => `<button data-tn="${n}">${numero(P, +n)} ${mots(' ' + nc(e.s))}</button>`).join('')}</div>` : '<p class="info">Aucun coup de ce type pour l’instant.</p>'}</div>`; const z = $('.bas'), y = $('#tl'); z.scrollTop += Math.max(0, y.getBoundingClientRect().bottom - z.getBoundingClientRect().bottom); };
  }
  let voulu = -1, parle = -1; // voulu : explication demandée avant la fin du calcul ; parle : coup dont parle Einstein
  const pret = n => { if (voulu === n) pourquoi(n); };
  const dernier = n => { while (n >= 0 && !(P.ev[n] && (P.ev[n].c || C) === C)) n--; return n; }; // dernier de tes coups jugés
  const avis = e => `${etiq(e.k)} <b>${nc(e.s)}</b>. `, FAUTE = 'im er ga mi';
  const PQ = {}, motif = (n, brut) => { const e = P.ev[n], f = pos(P, n)[0].fen(); if (e.k === 'fo' && !brut) return DIT.fo(); const q = f + P.u[n]; if (!PQ[q]) PQ[q] = SUITE.parts(f, P.u[n], e.rl, { c: C, vj: -e.rv, b: e.bl, bv: e.bv, faute: FAUTE.includes(e.k), peut: 1 }); if (brut) return PQ[q]; return `${e.k === 'th' ? `Connu et approuvé : ${e.th}. ` : ''}<br>${SUITE.deux(...PQ[q])}`; }; // pourquoi, puis conséquence
  const cq = (n, force) => { const z = $('#cq'), e = P.ev[n]; if (!z) return; z.innerHTML = ''; if (e && (force || !pense && !ouvert) && (e.c || C) === C && (FAUTE + ' br gr').includes(e.k)) SUITE.poser(z, SUITE.bouton(B, pos(P, n)[0].fen(), [P.u[n], ...e.rl], { c: C, faute: FAUTE.includes(e.k), v: -e.rv })); }; // la suite de mon coup, à portée de doigt
  function pourquoi(n) {
    const e = P.ev[n]; if (!e) { if (n >= 0 && n < P.u.length && n >= P.u.length - 2) { voulu = n; return prof('Une seconde, je finis d’analyser ce coup. L’explication arrive toute seule.', 'pense'); } return prof('Joue d’abord un coup, ensuite je te l’explique.', 'pense'); }
    voulu = -1; parle = n;
    const [h] = pos(P, n), memo = e.bu === P.u[n], moi = (e.c || C) === C, qui0 = moi ? 1 : -1, R = raisons(h, e.bu, e.bl, e.bv, qui0), cp = x => x.charAt(0).toUpperCase() + x.slice(1), pc = v => Math.round(100 * cote(v)), faute = 'im er ga mi'.includes(e.k), S1 = memo ? [] : raisons(h, P.u[n], [P.u[n], ...e.rl], -e.rv, qui0).slice(0, 2);
    const av = pc(e.bv), ap = memo ? av : Math.min(av, pc(-e.rv)), qui = moi ? 'Tes chances de l’emporter' : 'Ses chances de l’emporter';
    const mien = moi ? n : n - 1, sien = moi ? n + 1 : n, ong = [[mien, 'Mon coup'], [sien, 'Son coup']].filter(([i]) => P.ev[i]);
    let t = `${ong.length > 1 ? `<div class="ong">${ong.map(([i, x]) => `<button data-ong="${i}" aria-pressed="${i === n}">${x}<b>${nc(P.ev[i].s)}</b></button>`).join('')}</div>` : ''}<div class="outils mtr"></div><p>${avis(e)}</p>${e.k === 'fo' ? '' : `<div class="ch2"><div><span>Avant</span><div class="jauge"><i style="width:${av}%"></i></div><b>${av} %</b></div><div><span>Après</span><div class="jauge"><i class="${av - ap > 4 ? 'bad' : ''}" style="width:${ap}%"></i></div><b>${ap} %</b></div></div>`}<p class="info">${e.k === 'fo' ? 'Un seul coup était possible.' : e.k === 'mi' || e.k === 'br' || e.k === 'gr' ? (moi ? CRIT[e.k] : CRIT[e.k].replace(/^Tu étais.*/, 'Une occasion que l’adversaire laisse passer.')) : faute && ap >= av ? 'La partie était déjà mal engagée, et ce coup aggrave la situation.' : `${qui}, avant et après ce coup.`} <button class="lien" data-aide="pct">Comprendre</button></p>`;
    if (e.k === 'br') t += '<p>La pièce peut être prise, mais la suite rapporte davantage qu’elle ne coûte.</p>';
    const [p1, q1] = e.k === 'fo' ? ['', ''] : motif(n, 1); if (!faute && !memo && p1) t += `<p>${SUITE.deux(p1, q1)}</p>`; if (faute && S1.length) t += `<p><b>L’idée de ${nc(e.s)} :</b> ${listeR(S1)}. Mais…</p>`;
    let aideP = ''; if (faute) { const O = pasApas(h, [P.u[n], ...e.rl], 6, qui0), q = moi ? ['Toi', 'Lui'] : ['Lui', 'Toi']; const D = defauts(h, P.u[n], e.rl, e.bl, e.bv, e.rv, qui0); t += D.length ? `<h4>Pourquoi ce coup est mauvais</h4><ol class="def">${D.map(x => `<li>${cap0(x[0])}.</li>`).join('')}</ol>` : `<h4>Pourquoi ce coup est mauvais</h4><p>Aucune pièce n’est perdue tout de suite : le défaut est dans la position. Ce coup ne fait pas ce qu’il fallait faire. <b>${cap0(mots(nc(e.b)))}</b>, lui, avait un vrai but : ${R.length ? listeR(R) : 'garder les pièces bien placées et protégées'}.</p>`; t += `<h4>Conséquence</h4><p>${cap0(q1)}.</p>`; if (D.length) aideP = `<p><b>${moi ? 'La prochaine fois' : 'À retenir pour toi'} :</b> ${D[0][1]}</p>`; if (O.length > 1) t += `<div class="pas pun">${O.map((x, i) => `<button data-i="${i + 1}"><i class="${x.w > 0 ? 'bl2' : 'no2'}">${x.w === h.t ? q[0] : q[1]}</i><span><b>${x.san}</b> ${x.t}</span></button>`).join('')}</div>`; t += aideP + `<p class="info">Évaluation : ${note(e.bv)} avec le meilleur coup, ${note(-e.rv)} avec celui-ci.</p>`; }
    { const [p2, q2] = SUITE.parts(h.fen(), e.bu, e.bl.slice(1), { c: C, vj: e.bv, peut: 1 }); t += memo ? e.k === 'fo' ? '' : `<p>${SUITE.deux(p1, q1)}</p>` : `<h4>Le meilleur : ${nc(e.b)}</h4><p>${SUITE.deux(p2, q2)}</p>`; }
    const pl = moi ? plan(h, C) : []; if (pl.length) t += `<p><b>Le plan dans cette position :</b> ${listeR(pl)}.</p>`;
    exp(t); vu = n; const [k] = pos(P, n); B.marks = { a: e.bu.slice(0, 4), b: memo ? '' : P.u[n].slice(0, 4) }; B.set(k, 0); liCoups(); boutons();
    { const z = $('#exp .mtr'), f = h.fen(); if (!memo) z.append(SUITE.bouton(B, f, [P.u[n], ...e.rl], { c: C, faute: faute && moi, v: moi ? -e.rv : e.rv }, moi ? 'Suite de mon coup' : 'Suite de son coup')); z.append(SUITE.bouton(B, f, e.bl, { c: C, v: moi ? e.bv : -e.bv }, memo ? 'Montre-moi la suite' : 'Suite du meilleur')); }
    const aller = (l, i) => { clearTimeout(dem); const q = pos(P, n)[0]; let m = 0; for (const u of l.slice(0, i)) { m = q.find(u); q.make(m); } B.marks = {}; B.set(q, m, 1); };
    document.querySelectorAll('.pun button').forEach(b => b.onclick = () => { document.querySelectorAll('.pas button').forEach(y => y.classList.toggle('on', y === b)); aller([P.u[n], ...e.rl], +b.dataset.i); });
    approfondir($('#exp'), h, e.bu, { B, moi, l: e.bl, montrer: aller });
    document.querySelectorAll('[data-aide]').forEach(b => b.onclick = () => lexique(b.dataset.aide));
    document.querySelectorAll('[data-ong]').forEach(b => b.onclick = () => pourquoi(+b.dataset.ong));
    prof(memo ? `${moi ? 'Ton coup' : 'Son coup'}, <b>${nc(e.s)}</b>, était le meilleur (flèche verte).` : `${moi ? 'Ton coup' : 'Son coup'} : <b>${nc(e.s)}</b>, flèche rouge. Le meilleur : <b>${nc(e.b)}</b>, flèche verte.`, 'pense');
  }
  function boutons() { // en regardant le passé : rejouer d'ici, ou retour
    $('#a').disabled = !vu; $('#z').disabled = direct(); const b = $('#pq'); let r = $('#ici');
    if (direct()) { if (r) r.remove(); b.textContent = 'Pourquoi ?'; return; }
    b.textContent = ouvert ? 'Retour' : 'Pourquoi ?';
    if (!r) { r = document.createElement('button'); r.id = 'ici'; r.className = 'btn alt'; r.textContent = 'Rejouer à partir d’ici'; $('#exp').after(r); r.onclick = () => { if (!lu) return couper(vu); const n = vu, q = pos(P, n)[0]; if (q.over()) return prof('La partie est finie ici : recule d’un coup ou deux.', 'pense'); partie({ start: P.start, u: P.u.slice(0, n), c: q.t, elo: conseil(), ev: {}, ess: () => partie(P), mot: 'Joue la suite à ta façon, contre moi. Cet essai ne compte pas dans tes statistiques.' }); }; }
  }
  function voir(n, garde) { vu = Math.max(0, Math.min(P.u.length, n)); if (!garde) exp(''); B.marks = {}; const [k, m] = direct() ? [g, m0] : pos(P, vu); B.set(k, m); badge(); liCoups(); boutons(); cq(vu - 1); parle = vu - 1; const e = P.ev[vu - 1], moi = e && (e.c || C) === C; if (direct() && !e) prof(fini ? 'Fin de la partie.' : pense ? 'Je réfléchis…' : 'Position actuelle. À toi.', 'joie'); else if (e) prof(moi || !direct() || fini ? avis(e) + motif(vu - 1) : avis(e) + 'Coup de l’adversaire. Touche « Pourquoi ? » pour l’explication.', moi ? AV[e.k][1] : 'pense'); else prof(vu ? `Coup ${Math.ceil(vu / 2)}.` : 'Position de départ.', 'pense'); if (CO && direct() && !pense && !fini && !garde) CO.tour(); }
  function couper(n) { // revenir en arrière pour de bon
    while (n > 0 && pos(P, n)[0].t !== C) n--; if (pos(P, n)[0].t !== C) return; jeton++; P.aide = 1; if (fini) P.x = 1; lui = aJuger = null; clearTimeout(tm); fini = pense = false; conf = 0;
    P.u.length = n; for (const k in P.ev) if (+k >= n) delete P.ev[k]; vu = n; [g, m0] = pos(P, n); B.marks = {}; exp(''); $('#bilan').innerHTML = ''; maj(m0); badge(); boutons(); tableau(); analyse(); prof('On remonte le temps. Relativement facile. À toi de jouer.', 'joie');
  }
  function fin(force) {
    const o = force ? 'ab' : g.over(); if (!o) return false; fini = true; const gagne = o === 'mat' && g.t !== C, nul = o !== 'mat' && o !== 'ab';
    if (F) { const ok = F.o === 'nulle' ? nul || gagne : gagne; if (ok) { S.fin[F.t] = 1; save(); } prof(`<b>${FINI[o]}.</b> ${ok ? pick(BIEN) : F.o === 'nulle' ? 'Il fallait tenir la nulle. Relis la méthode et recommence.' : nul ? 'Tu avais la victoire en main. Recommence, plus lentement.' : 'On reprend depuis le début.'}`, ok ? 'joie' : 'severe'); }
    else {
      if (!P.x && !ess && !P.coach) {
        if (gagne) S.w++; else if (nul) S.n++; else S.p++; const M = Object.values(P.ev).filter(e => (e.c || C) === C);
        if (M.length > 7) { const R0 = S.nivE || P.elo, sc = gagne ? 1 : nul ? .5 : 0; if (!P.aide) S.nivE = Math.max(100, R0 + (S.hist.length < 10 ? 60 : 30) * (sc - 1 / (1 + 10 ** ((P.elo - R0) / 400)))); else if (!S.nivE) S.nivE = R0; S.hist.push({ d: JOUR(), e: P.elo, s: sc, p: Math.round(M.reduce((t, e) => t + preci(e.d || 0), 0) / M.length * 10) / 10, n: Math.round(S.nivE) }); if (S.hist.length > 200) S.hist.shift(); }
      } if (P.coach) auj().g = 1; if (!ess) { auj().g = 1; if (!P.x && P.u.length > 9 && window.ARCHIVES) window.ARCHIVES.ajouter(P, o === 'mat' ? (g.t > 0 ? '0-1' : '1-0') : o === 'ab' ? (C > 0 ? '0-1' : '1-0') : '1/2', 'jeu'); } const f = Object.entries(P.ev).filter(([, e]) => (e.c || C) === C && 'er ga mi'.includes(e.k));
      prof(`<b>${force ? 'Tu abandonnes' : FINI[o]}.</b> ${gagne ? P.elo < EMAX ? 'Victoire méritée ! La prochaine fois, monte l’Elo.' : 'Tu as battu mon meilleur niveau. Chapeau.' : nul ? 'Un équilibre parfait. Presque ennuyeux.' : 'Perdre est une donnée expérimentale. Voyons où ça a basculé.'}`, gagne ? 'joie' : 'pense');
      $('#bilan').innerHTML = `<details open><summary><span><h3>Tes moments clés</h3><small>${f.length ? f.length + ' à revoir, touche pour comprendre' : 'Aucune grosse faute repérée'}</small></span>${chev}</summary>${f.map(([n, e]) => `<button class="row" data-f="${n}"><span></span><span>${Math.floor(n / 2) + 1}${n % 2 ? '…' : '.'}${mots(' ' + nc(e.s))} <small>${AV[e.k][0]}, mieux : ${mots(' ' + nc(e.b))}</small></span></button>`).join('')}</details><p style="margin-bottom:10px"><button class="btn" id="enc" style="width:100%">Nouvelle partie</button></p><button class="btn alt" id="vc" style="width:100%">Voir mon coach</button>`; on('vc', coach); guider();
      $('#bilan').onclick = e => { const b = e.target.closest('[data-f]'); if (b) pourquoi(+b.dataset.f); }; on('enc', () => ess ? partie({ ...P, u: [], ev: {} }) : show('jouer'));
    }
    maj(force ? 0 : m0); badge(); if (CO) CO.fin(); return true;
  }
  function guider() { // questions à se poser avant de jouer
    const z = $('#gui'); $('#gg').classList.toggle('on', !!S.guide); if (!z) return; if (!S.guide || CO || fini || pense || !direct() || !best || g.t !== C) { z.innerHTML = ''; return; }
    const n = P.u.length, cs = (f, c) => cases(s => g.b[s] * c > 0 && Math.abs(g.b[s]) < 6 && f(s, c)).map(s => LE[Math.abs(g.b[s])] + ' ' + name(s)), moi = cs(s => enPrise(g, s), C), lui2 = cs(s => enPrise(g, s), -C), seul = cs((s, c) => Math.abs(g.b[s]) > 1 && !g.att(s, c), -C), cl = cloues(g, -C).map(s => LE[Math.abs(g.b[s])] + ' ' + name(s));
    const ech = [], pri = []; for (const m of g.moves()) { const t = nc(g.san(m, 1)); if (/[+#]$/.test(t)) ech.push(t); else if (g.b[to(m)] && (PTS[Math.abs(g.b[to(m)])] >= PTS[Math.abs(g.b[from(m)])] || !g.att(to(m), -C))) pri.push(t); }
    const rep4 = {}, q = (id, t, h) => { rep4[id] = h; return `<button data-q="${id}" aria-pressed="false">${t}</button>`; }, pl = plan(g, C);
    z.innerHTML = `<div class="gu"><div class="g4">${q('m', 'Menace', g.check() ? 'Ton roi est en échec : il faut parer tout de suite.' : 'Je regarde…')}${q('p', 'Fragile', `${moi.length ? '<b>Chez toi, en danger :</b> ' + liste(moi) + '.' : 'Rien n’est en danger chez toi.'} ${lui2.length ? '<b>Chez lui, à prendre :</b> ' + liste(lui2) + '.' : seul.length ? '<b>Chez lui, sans défense :</b> ' + liste(seul) + '.' : ''} ${cl.length ? '<b>Cloué :</b> ' + liste(cl) + '.' : ''}`)}${q('e', 'Attaque', `${ech.length ? '<b>Échecs :</b> ' + liste(ech.slice(0, 6)) + '.' : 'Aucun échec possible.'} ${pri.length ? '<b>Prises à examiner :</b> ' + liste(pri.slice(0, 6)) + '.' : 'Aucune prise intéressante à première vue.'}`)}${q('l', 'Plan', pl.length ? cap1(listeR(pl)) : 'Position calme : cherche ta pièce la moins utile et donne-lui un meilleur poste.')}</div><p hidden></p></div>`;
    const P4 = z.querySelector('p'); z.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { const f = b.getAttribute('aria-pressed') === 'true'; z.querySelectorAll('[data-q]').forEach(x => x.setAttribute('aria-pressed', !f && x === b)); P4.hidden = f; P4.innerHTML = '<b>' + { m: 'Que menace-t-il ? ', p: 'Qu’est-ce qui est fragile ? ', e: 'Quels échecs, quelles prises ? ', l: 'Quel est ton plan ? ' }[b.dataset.q] + '</b>' + mots(rep4[b.dataset.q]); if (b.dataset.q === 'm' && !f) menace(); });
    let fait = 0; const menace = () => { if (g.check() || fait) return; fait = 1; const f = g.fen().split(' '); f[1] = C > 0 ? 'b' : 'w'; f[3] = '-'; const nf = f.join(' '), h = new Game(nf), ici = best[0].v; ask({ start: nf, u: [] }, { ms: 400, pv: 1 }).then(r => { if (V !== vue || n !== P.u.length || !r.list.length) return; const x = r.list[0], R = raisons(h, x.uci, x.pv || [x.uci], x.v, -1); rep4.m = (x.v > 29000 || x.v + ici > 130 ? `Si tu ne fais rien, il joue <b>${nc(h.san(h.find(x.uci), 1))}</b>${R.length ? ' : ' + listeR(R) : ''}.` : 'Rien de grave pour l’instant. Tu peux suivre ton plan.'); const b = z.querySelector('[data-q=m]'); if (b && b.getAttribute('aria-pressed') === 'true') P4.innerHTML = '<b>Que menace-t-il ? </b>' + mots(rep4.m); }); };
  }
  const attente = f => { const j = jeton; let t0 = Date.now(); const essai = () => { if (V !== vue || j !== jeton) return; if (best && best.length) return f(best); if (Date.now() - t0 > 9000) { t0 = Date.now(); analyse(); } setTimeout(essai, 40); }; essai(); }; // si le calcul s'est perdu en route, on le relance
  function play(m, sur) {
    const avant = pos(P, P.u.length)[0], san = g.san(m, 1), u = g.uci(m), n = P.u.length, seul = g.moves().length === 1, j = jeton; pense = true; conf = 0; exp(''); if (!(best && best.length)) { const t = pos(P, n)[0]; t.make(t.find(u)); B.marks = {}; B.set(t, m); } // le coup se voit tout de suite, même si l'analyse n'est pas finie
    attente(l => { // la position d'avant doit être analysée pour juger le coup
      if (P.u.length !== n) return;
      if (S.guide && !CO && !sur && u !== l[0].uci && !seul) { // prévenir avant une gaffe
        const t = pos(P, n)[0]; t.make(m); if (!t.over()) { B.marks = {}; B.set(t, m); $('#gui').innerHTML = ''; ask({ start: P.start, u: [...P.u, u] }, { ms: 450, pv: 1 }).then(q => { if (V !== vue || j !== jeton || P.u.length !== n) return; const d = perte(l[0].v, -q.list[0].v); if (d < .1) return play(m, 1);
          pense = false; B.set(g, m0); badge(); exp(`<p><b>Tu es sûr de ${nc(san)} ?</b> ${d > .15 ? 'Je vois un gros problème.' : 'Je vois un problème.'} Imagine sa meilleure réponse avant de décider.</p><div class="outils" style="margin-top:10px"><button class="btn" id="gr">Je cherche mieux</button><button class="btn alt" id="gq">Je joue quand même</button></div>`); prof('Attends une seconde…', 'severe'); P.aide = 1; on('gr', () => { exp(''); guider(); prof('Bonne idée. Passe les quatre boutons en revue : menace, fragile, attaque, plan.', 'joie'); }); on('gq', () => play(m, 1)); }); return; } }
      $('#gui').innerHTML = ''; idee = null; $('#val').hidden = true; best = null; const x = l[0], bs = avant.san(avant.find(x.uci), 1), e = { s: san, b: bs, bu: x.uci, bl: x.pv || [x.uci], bv: x.v, rl: [], rv: 0 };
      B.marks = {}; const d0 = solde(g); g.make(m); m0 = m; P.u.push(u); vu = P.u.length; maj(m); boutons(); flotter(B, solde(g) - d0, to(m));
      const juge = (rv, rl) => {
        e.rv = rv; e.rl = rl; e.c = C; const th = P.start === START && !F ? theorie(P.u) : ''; [e.k, e.d] = classe(avant, u, l, rv, g, seul, th); if (e.k === 'th') e.th = th;
        if (g.over() === 'mat') { e.b = e.s; e.bu = u; e.bl = [u]; }
        P.ev[n] = e; if ((!hors || CO) && 'er ga mi'.includes(e.k)) noterFaute(avant, e, u); bar(-rv * C); tableau(); if (direct()) { liCoups(); badge(); parle = n; prof(CO && !FAUTE.includes(e.k) ? CO.bref(n) : avis(e) + motif(n), AV[e.k][1]); } if (!hors) save(); pret(n);
      };
      const o = g.over(); if (o) { juge(o === 'mat' ? -Chess.MATE : 0, []); fin(); return; }
      ask(P, { ms: 650, multi: 2, pv: 1 }).then(q => { if (V !== vue || j !== jeton) return; lui = q.list; juge(q.list[0].v, q.list[0].pv || [q.list[0].uci]); if (CO && direct() && CO.coup(n)) return; riposte(); });
    });
  }
  function riposte() {
    const [opt, bruit, hasard] = F ? [{ ms: 1200, multi: 1 }, 0, 0] : force(P.elo), j = jeton, ok = () => V === vue && j === jeton;
    if (opt.haut && P.u.length < 12) { opt.multi = 4; } // variété des débuts
    const jouer1 = l0 => ask(P, opt).then(r => {
      if (!ok()) return; const l = r.list; let x = l[0];
      if (opt.haut && opt.multi > 1) x = pick(l.filter(y => y.v > l[0].v - 18)); else if (Math.random() < hasard) x = pick(l); else if (bruit) { let b = -1e9; for (const y of l) { const s = y.v + Math.random() * bruit; if (s > b) { b = s; x = y; } } }
      setTimeout(() => {
        if (!ok()) return; const ici = direct(), n = P.u.length, av = pos(P, n)[0], m = g.find(x.uci); aJuger = { n, u: x.uci, l: l0, av };
        const d0 = solde(g); g.make(m); m0 = m; P.u.push(x.uci); pense = false; B.marks = {};
        const o = g.over(); if (o) { jugeLui(o === 'mat' ? -Chess.MATE : 0, []); if (ici) vu = P.u.length; return fin(); }
        if (ici) { vu = P.u.length; maj(m, 1); badge(); flotter(B, solde(g) - d0, to(m)); if (window.VOIX) VOIX.suite(`Je joue ${nc(av.san(m, 1))}.`); } else { liCoups(); boutons(); if (!hors) save(); } analyse();
      }, Math.max(350, B.attente() + 120));
    });
    if (lui && lui.length) { const l = lui; lui = null; jouer1(l); } else ask(P, { ms: 500, multi: 2, pv: 1 }).then(r => ok() && jouer1(r.list));
  }
  on('pq', () => { if (ouvert && !direct()) return voir(P.u.length); if (!direct()) return pourquoi(vu - 1); const N = P.u.length; pourquoi(pense ? N - 1 : parle >= N - 2 && parle >= 0 ? parle : N - 1); });
  on('a', () => voir(vu - 1)); on('z', () => voir(vu + 1)); $('.coups').onclick = e => { const b = e.target.closest('button'); if (b) voir(+b.dataset.i); };
  on('un', () => { if (P.u.length) couper(P.u.length - 1); });
  on('idee', async () => { // en trois temps : où regarder, l'idée et la pièce, le coup
    if (CO) return CO.possibilites(); if (!direct()) voir(P.u.length); if (fini || pense) return; if (!best) return prof('Je calcule encore, une seconde…', 'pense'); P.aide = 1; const x = best[0], u = x.uci, no = conf = Math.min(3, conf + 1), nb = P.u.length, j = jeton;
    if (no < 3) { prof('Je regarde la position…', 'pense'); const [t, M] = await SUITE.conseil(g, x.pv || [u], no, x.v); if (V !== vue || j !== jeton || nb !== P.u.length || no !== conf || !direct() || ouvert) return; B.marks = { ...M, k: B.marks.k }; prof(`${t} <small>Touche encore l’ampoule pour ${no < 2 ? 'aller plus loin' : 'voir le coup'}.</small>`, 'pense'); }
    else { B.marks = { a: u.slice(0, 4), k: B.marks.k }; const R = raisons(g, u, x.pv || [u], x.v, 1); prof(`Je jouerais <b>${nc(g.san(g.find(u), 1))}</b>${R.length ? ' : ' + listeR(R.slice(0, 2)) : ''}.`, 'pense'); } B.draw(); });
  on('f', () => { B.ori *= -1; B.draw(); }); on('bb', () => { S.bar = S.bar ? 0 : 1; save(); bar(best && best[0] ? best[0].v * C : null); });
  const ep = () => $('#cb').classList.toggle('on', !!S.look.anim); ep(); on('cb', () => { S.look.anim = S.look.anim ? 0 : 1; save(); ep(); prof(S.look.anim ? 'Combats animés activés. Que les pions se méfient.' : 'Combats animés désactivés. Le calme avant la théorie.', 'joie'); }); on('ap', () => apparence(() => F ? partie(P, F) : partie(P)));
  on('re', () => finale(F)); on('met', () => methode(F)); let ab = 0; on('ab', () => { if (fini) return; if (!ab++) return prof('Abandonner ? Touche encore le drapeau pour confirmer.', 'severe'); jeton++; voir(P.u.length); fin(true); });
  on('gg', () => { S.guide = S.guide ? 0 : 1; save(); guider(); prof(S.guide ? 'Mode guide activé : quatre questions avant chaque coup, et je t’arrête avant les gaffes.' : 'Mode guide coupé. Tu réfléchis seul, je juge après.', 'joie'); });
  on('cp', () => { const h = new Game(P.start); let t = P.start === START ? '' : `[SetUp "1"]\n[FEN "${P.start}"]\n\n`; P.u.forEach((u, i) => { const m = h.find(u); if (h.t > 0 || !i) t += h.full + (h.t > 0 ? '. ' : '... '); t += h.san(m) + ' '; h.make(m); }); const no = () => prof('La copie est refusée ici : note les coups affichés à l’écran.', 'pense'); try { navigator.clipboard.writeText(t.trim()).then(() => prof('Partie copiée au format PGN, lisible par tous les logiciels d’échecs.', 'joie'), no); } catch (e) { no(); } });
  window.relire = () => { if (V === vue) { liCoups(); if (ouvert) pourquoi(P.ev[vu] ? vu : dernier(P.u.length - 1)); else voir(vu); } };
  const CO = P.coach && !F && !lu && window.SEANCE ? SEANCE.suivre({ P, C, B, get g() { return g; }, get best() { return best; }, get pense() { return pense; }, get fini() { return fini; }, get ouvert() { return ouvert; }, ok: () => V === vue, direct, exp, motif, avis, couper, voir, pourquoi, cq, riposte, jouer: u => { exp(''); play(g.find(u)); } }) : null; if (CO) { $('#gg').hidden = true; $('#idee').title = $('#idee').ariaLabel = 'Trois possibilités à comparer'; }
  $('#gg').classList.toggle('on', !!S.guide); bar(); maj(m0); tableau(); badge(); if (lu) { ['un', 'idee', 'ab', 'gg'].forEach(k => { const b = $('#' + k); if (b) b.hidden = true; }); $('#ret').onclick = P.retour || (() => show('jouer')); $('#bilan').innerHTML = P.bilan || ''; if (P.pret) P.pret({ pourquoi, voir }); return; } if (fin()) return;
  if (ess) { $('#ret').onclick = ess; prof(P.mot || `Tu as les ${C > 0 ? 'Blancs' : 'Noirs'}. Applique le plan de la leçon : je joue l’autre camp. Cette partie ne compte pas dans tes statistiques.`, 'joie'); }
  else if (F) prof(`${F.x} <b>Objectif : ${F.o === 'mat' ? 'mater' : F.o === 'gain' ? 'gagner jusqu’au mat' : 'faire nulle'}.</b>${F.d ? ' <button class="lien" id="met2">Voir la méthode</button>' : ''}`, 'pense'), on('met2', () => methode(F)); else prof(P.u.length ? 'On reprend où on en était.' : C > 0 ? 'À toi l’honneur. Commence par le centre.' : 'Tu as les Noirs : observe d’abord ce que je mijote.', 'joie');
  if (g.t === C) analyse(); else { pense = true; if (!CO || !CO.reprendre()) riposte(); }
}

/* ---------- Ouvertures ---------- */
function ouv() { REPERT.ecran(); }
const premier = (a, b) => { let i = 0; while (i < a.length && a[i] === b[i]) i++; return i; }; // premier coup où deux lignes se séparent
const nomCoup = (u, i) => { const g = new Game(); for (const x of u.slice(0, i)) g.make(g.find(x)); return `${g.full}${g.t > 0 ? '.' : '…'} ${mots(' ' + nc(g.san(g.find(u[i]), 1)))}`.replace(/\s+/g, ' '); };
function ouvD(o, onglet = 'l', num = 0) {
  const P0 = lire(o.m), V = (o.v || []).map(([m, t]) => [lire(m), t]), G = (o.g || []).map(([m, t]) => [lire(m), t]), L = onglet === 'v' ? V[num] : onglet === 'g' ? G[num] : null, P = L ? L[0] : P0, k = L ? premier(P.u, P0.u) : 0;
  P.vu = () => { if (!L) REPERT.lue(o); }; const B = visionneuse(o.n, P, { [P.u.length]: L ? `<b>À retenir.</b> ${L[1]}` : `<b>À retenir.</b> ${o.w}`, ...(L && k ? { [k + 1]: `<b>${onglet === 'g' ? 'Le piège' : 'Il dévie'} : ${nomCoup(P.u, k)}.</b> ${L[1]}` } : {}) }, L ? `${L[1]} Fais défiler les coups.` : `${o.i} Fais défiler les coups, puis récite-les.`, '<button class="btn" id="rec">Réciter</button>'); B.ori = o.c; B.draw();
  const z = $('.bas'), d = document.createElement('div'); d.innerHTML = `<div class="tabs tab4" role="tablist">${[['l', 'La ligne'], ['v', 'S’il dévie'], ['p', 'Les plans'], ['g', 'Pièges']].filter(([x]) => x !== 'g' || G.length).map(([x, t]) => `<button role="tab" data-o="${x}" aria-selected="${x === onglet}">${t}</button>`).join('')}</div>${onglet === 'v' || onglet === 'g' ? `<div class="choix2 cx2">${(onglet === 'v' ? V : G).map(([q, t], i) => `<button data-i="${i}" class="${i === num ? 'choisi' : ''}"><b>${cap0(nomCoup(q.u, Math.min(q.u.length - 1, premier(q.u, P0.u))))}</b></button>`).join('')}</div>` : ''}`;
  z.querySelector('.prof').after(d); d.querySelectorAll('[data-o]').forEach(b => b.onclick = () => ouvD(o, b.dataset.o)); d.querySelectorAll('[data-i]').forEach(b => b.onclick = () => ouvD(o, onglet, +b.dataset.i)); if (L && k) $('#c').onclick(); if (L && k > 1) { for (let i = 1; i <= k; i++) $('#c').onclick(); }
  if (onglet === 'p') { $('#d').click(); prof(`<b>Les Blancs :</b> ${o.p[0]}<br><b>Les Noirs :</b> ${o.p[1]}`, 'pense'); }
  on('rec', () => recite(o, onglet === 'v' ? num + 1 : 0));
  d.insertAdjacentHTML('beforebegin', REPERT.etat(o)); REPERT.brancherEtat(o); z.insertAdjacentHTML('beforeend', '<button class="btn alt" id="avec" style="width:100%">La jouer contre moi</button>'); on('avec', () => SEANCE.avec(o));
}
/* Réciter : la ligne principale d'abord, puis des réponses surprises de l'adversaire */
function recite(o, choix) {
  const Ls = [o.m, ...(o.v || []).map(x => x[0])].map(lire), su = !!S.ouv[o.n], n = choix != null && choix !== -1 ? choix : su ? Math.floor(Math.random() * Ls.length) : 0, P = Ls[n], sec = n ? (o.v[n - 1] || [])[1] : '', dv = n ? premier(P.u, Ls[0].u) : -1;
  const el = ecran(o.n, `${bi('idee', 'idea', 'Indice')}${bi('re', 'redo', 'Recommencer')}<button class="btn alt" id="voir">Revoir les coups</button>`, `<div class="pq" id="exp"></div><div class="coups"></div>`); let k = 0, err = 0; const g = new Game(), Q = { start: START, u: [] }, connue = REPERT.bien(o);
  $('#exp').insertAdjacentHTML('beforebegin', REPERT.etat(o)); REPERT.brancherEtat(o);
  const B = new Board(el, { ori: o.c, can: t => t === o.c && k < P.u.length, play, tap: suivre(() => k >= P.u.length && !!$('#suiv')) }), maj = (m, a) => { B.set(g, m, a); $('.coups').innerHTML = coupsHTML(Q, k); $('.coups').scrollTop = 1e6; };
  const fini = () => { let nv = ''; if (!err) { REPERT.avant(); if (n) { S.ouv2 = S.ouv2 || {}; (S.ouv2[o.n] = S.ouv2[o.n] || {})[n] = 1; } else S.ouv[o.n] = 1; nv = REPERT.reussi(o); } else if (!n) REPERT.ratee(o); const su2 = !err && REPERT.bien(o) && !connue; prof(err ? `Terminé avec ${err} hésitation${err > 1 ? 's' : ''}. Recommence jusqu’au sans-faute.` : `<b>Sans faute !</b> ${su2 ? `<b>${o.n} : bien connue !</b> Tu la sais encore un autre jour.` : n ? sec : o.w}${nv ? ' ' + nv : ''}`, err ? 'pense' : 'joie'); const A = err ? ['Recommencer', () => recite(o, n)] : REPERT.apres(o), b = $('#voir'), e = $('.et4'); if (e) { e.outerHTML = REPERT.etat(o); REPERT.brancherEtat(o); } b.id = 'suiv'; b.className = 'btn'; b.textContent = A[0]; b.onclick = A[1]; };
  const auto = () => { if (k >= P.u.length) return fini(); if (g.t !== o.c) later(() => { const m = g.find(P.u[k]), s = nc(g.san(m, 1)); g.make(m); Q.u.push(P.u[k++]); maj(m, 1); if (k - 1 === dv) prof(`<b>Surprise : ${mots(s)} !</b> Il ne joue pas comme prévu. Quelle est la bonne réponse ?`, 'pense'); auto(); }, 450); };
  function play(m) { const u = g.uci(m); if (u !== P.u[k]) { err++; const f = g.fen(), s = nc(g.san(m, 1)); prof('Ce n’est pas le coup de cette ligne. ' + pick(['Cherche encore.', 'Pense au développement.', 'Rappelle-toi l’idée : ' + (n ? sec : o.i)]), 'severe'); B.draw(); const k0 = k; pourquoiPas(f, u).then(x => { if (x && !x.t && k === k0) prof(`<b>${cap0(mots(s))}</b> est jouable aussi, mais la ligne que tu apprends prévoit autre chose. Cherche encore.`, 'pense'); else if (x && x.l && k === k0) { $('#exp').innerHTML = mots(x.t); $('#exp').append(SUITE.bouton(B, f, x.l, { c: o.c, faute: 1, v: x.v, fin: 'Je réessaie' })); } }); return; } $('#exp').innerHTML = ''; B.marks = {}; g.make(m); Q.u.push(u); k++; maj(m); prof(pick(['Oui.', 'Exact.', 'Parfait.', 'C’est ça.']), 'joie'); auto(); }
  on('idee', () => { if (k < P.u.length && g.t === o.c) { err++; B.marks = { a: P.u[k].slice(0, 4) }; B.draw(); } }); on('re', () => recite(o, n)); on('voir', () => ouvD(o));
  maj(0); prof(`Tu joues les <b>${o.c > 0 ? 'Blancs' : 'Noirs'}</b>. ${n ? 'Attention, il va peut-être dévier.' : 'Récite la variante de mémoire.'}`, 'pense'); auto();
}

/* ---------- Apparence ---------- */
function apparence(retour) {
  const L = S.look, el = ecran('Apparence', '<button class="btn" id="test">Tester un combat</button>', '', 1), F0 = 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 4', DEMO = ['f3e5', 'c6e5', 'c4f7', 'e8f7', 'd1h5', 'e5g6', 'h5g6', 'h7g6'];
  $('#ret').onclick = retour; $('.prof').remove(); let g = new Game(F0), i = 0; const B = new Board(el, { combat: 1, can: () => false, play() {}, tap: () => { $('#test').click(); return true; } }); B.set(g);
  $('#test').onclick = () => { if (B.attente()) return; if (i >= DEMO.length) { g = new Game(F0); i = 0; return B.set(g); } const m = g.find(DEMO[i++]); g.make(m); B.set(g, m, 1); };
  const d = document.createElement('div'); $('.bas').append(d); let ouv = ['a0'];
  const coul = (k, t) => `<label class="cou"><input type="color" data-col="${k}" id="col-${k}" value="${L[k]}">${t}</label>`, sw = (k, t, x) => `<button class="row ${L[k] ? 'fait' : ''}" data-sw="${k}" role="switch" aria-checked="${!!L[k]}">${box(L[k])}<span>${t}<small>${x}</small></span></button>`, bloc = (id, t, x, h) => `<details data-d="${id}" ${ouv.includes(id) ? 'open' : ''}><summary><span><h3>${t}</h3><small>${x}</small></span>${chev}</summary>${h}</details>`;
  const tous = f => Object.values(L.set).every(v => v === f), U = UNIVERS, bete = v => !!U.TOUS[v]; let mode = Object.values(L.set).some(v => /-e$/.test(v)) ? 'e' : 'p'; U.vignettes();
  const avec = (f, c) => { const av = L.set[c[1]]; L.set[c[1]] = f; const h = dessin(c); L.set[c[1]] = av; return h; }, avant = () => { const A = L.av || LOOK0.set; return Object.values(A).some(bete) ? LOOK0.set : A; };
  const duo = (f, a) => a.map((c, i) => `<i style="${i ? 'right' : 'left'}:7%">${avec(f || avant()[c[1]], c)}</i>`).join(''), carte = (cle, id, on, cl, t, x, h) => `<button class="unic" data-${cle}="${id}" aria-pressed="${on}"><span class="vig ${cl}">${h}</span><b>${t}</b>${x ? `<small>${x}</small>` : ''}</button>`;
  /* Qui est qui : les six pièces, leur nom, et comment elles avancent quand on les touche */
  const QUI = { K: ['Le roi', 'avance d’une seule case, dans tous les sens. C’est lui qu’il faut protéger.'], Q: ['La dame', 'va tout droit ou en diagonale, aussi loin qu’elle veut. C’est la plus forte.'], R: ['La tour', 'va tout droit, aussi loin qu’elle veut.'], B: ['Le fou', 'glisse en diagonale, aussi loin qu’il veut.'], N: ['Le cavalier', 'saute en L : deux cases tout droit, puis une sur le côté. Il passe par-dessus les autres.'], P: ['Le pion', 'avance d’une case tout droit, et prend en diagonale.'] };
  let qui = ''; const ROLE = { loup: { K: 'le mâle alpha', Q: 'la louve', R: 'la tanière', P: 'un louveteau' }, renard: { K: 'le mâle', Q: 'la renarde', R: 'le terrier', P: 'un renardeau' }, ours: { K: 'le mâle', Q: 'l’ourse', R: 'la grotte', P: 'un ourson' }, chat: { K: 'le matou', Q: 'la demoiselle', R: 'le château en carton', P: 'un chaton' } };
  const role = k => { const f = L.set[k].split('-')[0], r = bete(L.set[k]) && ROLE[f] && ROLE[f][k]; return r ? `, ${r},` : ''; }, quid = () => qui ? `<b>${QUI[qui][0]}${role(qui)}</b> ${QUI[qui][1]}` : [L.set.B, L.set.N].every(bete) ? '<b>Le fou</b> est de face, la tête penchée, et glisse en diagonale. <b>Le cavalier</b> est de profil et saute en L.' : [L.set.B, L.set.N].every(v => v === 'classique') ? '<b>Le fou</b> a une tête pointue et glisse en diagonale. <b>Le cavalier</b> est un cheval de profil et saute en L.' : 'Touche une pièce : je te dis comment elle avance.';
  function vue2() {
    const F = Object.keys(U.FAM), sans = !Object.values(L.set).some(bete), fig = f => f ? tous(f + '-' + mode) : sans, d2 = f => duo(f && f + '-' + mode, mode === 'e' ? ['wK', 'bN'] : ['wK', 'bN']);
    d.innerHTML = `<div class="tabs tab2" role="group" aria-label="Forme des figurines">${Object.entries(U.MODE).map(([k, t]) => `<button data-mode="${k}" aria-selected="${k === mode}">${t}</button>`).join('')}</div>`
      + `<div class="qui" role="group" aria-label="Qui est qui">${Object.keys(QUI).map(k => `<button data-qui="${k}" aria-pressed="${qui === k}"><i>${dessin('w' + k)}</i>${NOMP[k]}</button>`).join('')}</div><p class="quid" aria-live="polite">${quid()}</p>`
      + bloc('a0', 'Univers', 'Les figurines avec le fond qui leur va', `<div class="unig">${carte('ens', '', sans && !L.uni, 'vg-', 'Classique', 'Tes réglages d’avant', d2(''))}${F.map(f => carte('ens', f, fig(f) && L.uni === U.CHEZ[f], 'vg-' + U.CHEZ[f], U.FAM[f], U.SOUS[f], d2(f))).join('')}</div>`)
      + bloc('a5', 'Fond', L.uni ? U.AMB[L.uni].n : 'Uni', `<div class="unig">${carte('uni', '', !L.uni, 'vg-', 'Uni', 'Tes couleurs', '')}${Object.entries(U.AMB).map(([k, a]) => carte('uni', k, L.uni === k, 'vg-' + k, a.n, a.x, '')).join('')}</div>`)
      + bloc('a6', 'Figurines', F.map(f => fig(f) && U.FAM[f]).find(Boolean) || (sans ? 'Pièces d’origine' : 'Mélange'), `<div class="unig loups">${carte('fig', '', sans, '', 'Pièces d’origine', '', d2(''))}${F.map(f => carte('fig', f, fig(f), '', U.FAM[f], '', d2(f))).join('')}</div>`)
      + bloc('a1', 'Pièce par pièce', 'Mélange les styles et les couleurs', ouv.includes('a1') ? `<div style="padding:0 14px 14px"><div class="chips" style="margin-top:0">${Object.entries(FORMES).map(([k, t]) => `<button data-set="${k}" aria-pressed="${tous(k)}">${t}</button>`).join('')}</div>${Object.keys(NOMP).map(k => `<div class="choix"><span>${NOMP[k]}</span>${[...Object.keys(FORMES), ...F.map(f => f + '-' + mode)].map(f => `<button data-un="${k}:${f}" aria-pressed="${L.set[k] === f}" aria-label="${NOMP[k]} ${FORMES[f] || U.TOUS[f]}">${avec(f, 'w' + k)}</button>`).join('')}</div>`).join('')}<div class="cous">${coul('b', 'Camp blanc')}${coul('n', 'Camp noir')}</div></div>` : '')
      + bloc('a2', 'Échiquier', L.uni ? `Fond « ${U.AMB[L.uni].n} ». Un autre choix ici le remplace` : 'Un thème tout prêt ou tes couleurs', `<div style="padding:0 14px 14px"><div class="chips" style="margin-top:0">${Object.entries(PLATEAUX).map(([k, [t, a, b, c]]) => `<button data-pl="${k}" aria-pressed="${!L.uni && L.cl === a && L.fo === b && L.ca === c}"><i class="ech2" style="background:linear-gradient(90deg,${a} 50%,${b} 50%);border-color:${c}"></i>${t}</button>`).join('')}</div><div class="cous">${coul('cl', 'Cases claires')}${coul('fo', 'Cases foncées')}${coul('ca', 'Cadre')}</div></div>`)
      + bloc('a3', 'Couleur de l’appli', L.uni ? 'Donnée par le fond. Un autre choix ici le remplace' : 'Le fond de tous les écrans', `<div class="chips" style="padding:0 14px 14px;margin:0">${Object.entries(APPLIS).map(([k, [t, , c]]) => `<button data-ap="${k}" aria-pressed="${!L.uni && L.app === k}"><i class="ech2" style="background:${c};border-color:#fff"></i>${t}</button>`).join('')}</div>`)
      + bloc('a4', 'Combats', 'Les pièces se battent quand elles capturent', sw('anim', 'Combats animés', 'Dans les parties, les finales et les parties célèbres') + sw('son', 'Sons de combat', 'Chocs et glissements de pierre'))
      + '<button class="btn alt" id="raz" style="width:100%">Remettre l’apparence d’origine</button>';
    d.querySelectorAll('details').forEach(x => x.ontoggle = () => { const av = ouv.includes('a1'); ouv = [...d.querySelectorAll('details[open]')].map(y => y.dataset.d); if (!av && ouv.includes('a1')) vue2(); });
    d.querySelectorAll('[data-col]').forEach(c => { c.oninput = () => { const k = c.dataset.col; L[k] = c.value; if (k === 'cl' || k === 'fo' || k === 'ca') L.uni = ''; appliquer(L); }; c.onchange = () => maj(); });
  }
  const maj = () => { save(); appliquer(L); vue2(); B.draw(); };
  d.onclick = e => { const b = e.target.closest('button'); if (!b) return; const x = b.dataset; if (x.qui) { qui = qui === x.qui ? '' : x.qui; d.querySelectorAll('[data-qui]').forEach(y => y.setAttribute('aria-pressed', y.dataset.qui === qui)); d.querySelector('.quid').innerHTML = quid(); return; } if (x.ens !== undefined || x.fig !== undefined) { const f = x.ens ?? x.fig; if (f) { if (!Object.values(L.set).some(bete)) L.av = { ...L.set }; for (const k in L.set) L.set[k] = f + '-' + mode; } else L.set = { ...avant() }; if (x.ens !== undefined) L.uni = f ? U.CHEZ[f] : ''; } else if (x.uni !== undefined) L.uni = x.uni; else if (x.mode) { mode = x.mode; for (const k in L.set) if (bete(L.set[k])) L.set[k] = L.set[k].split('-')[0] + '-' + mode; } else if (x.set) for (const k in L.set) L.set[k] = x.set; else if (x.un) { const [k, f] = x.un.split(':'); if (bete(f) && !Object.values(L.set).some(bete)) L.av = { ...L.set }; L.set[k] = f; } else if (x.pl) { [, L.cl, L.fo, L.ca] = PLATEAUX[x.pl]; L.uni = ''; } else if (x.ap) { L.app = x.ap; L.uni = ''; } else if (x.sw) L[x.sw] = L[x.sw] ? 0 : 1; else if (b.id === 'raz') { const { set, ...o } = LOOK0; Object.assign(L, o); L.set = { ...set }; } else return; maj(); };
  vue2();
}

/* ---------- Le roi : ses cases, son mat ---------- */
function fuites(g, c) { // autour du roi du camp c : cases libres, bloquées, contrôlées
  const k = g.k[c > 0 ? 0 : 1], o = { libre: [], bloc: [], ctrl: [] }; for (const d of [15, 16, 17, -1, 1, -15, -16, -17]) { const q = k + d; if (q & 136) continue; if (g.b[q] * c > 0) { o.bloc.push(name(q)); continue; } const v = g.b[q]; g.b[k] = 0; g.b[q] = 0; const a = g.att(q, -c); g.b[k] = 6 * c; g.b[q] = v; o[a ? 'ctrl' : 'libre'].push(name(q)); } return o;
}
function expliqueMat(g) { // pourquoi c'est mat
  const c = g.t, k = g.k[c > 0 ? 0 : 1], f = fuites(g, c), A = cases(s => { if (g.b[s] * c >= 0) return false; const h = new Game(g.fen()); h.t = -c; h.e = -1; return h.gen().some(m => from(m) === s && to(m) === k); });
  return `Le roi en ${name(k)} est attaqué par ${liste(A.map(s => LE[Math.abs(g.b[s])] + ' ' + name(s)))}. ${f.ctrl.length ? `Tu contrôles ${liste(f.ctrl)}. ` : ''}${f.bloc.length ? `${f.bloc.length > 1 ? 'Les cases' : 'La case'} ${liste(f.bloc)} ${f.bloc.length > 1 ? 'sont bouchées' : 'est bouchée'} par ses propres pièces. ` : ''}Et rien ne peut capturer ni s’interposer.`;
}

/* ---------- Explications approfondies ---------- */
/* Pour chaque famille : d = le principe, r = le repérer, c = s'en protéger */
const PRINC = {
  Fourchette: { t: 'La fourchette', d: 'Une seule pièce attaque deux cibles. L’adversaire n’a qu’un coup à jouer : il en sauve une, tu prends l’autre. C’est encore plus fort si l’une des cibles est le roi, car il est obligé de s’en occuper d’abord.', r: 'Cherche deux pièces de valeur sans défense, ou un roi et une pièce, puis demande : « quelle case les touche toutes les deux ? » Pour le cavalier, les deux cibles doivent être sur la même couleur de case.', c: 'Ne laisse pas deux pièces importantes à portée d’une même case. Si tu es fourché, cherche un échec ou une menace plus forte avec l’une des deux pièces attaquées.' },
  Clouage: { t: 'Le clouage', d: 'Une pièce ne peut plus bouger sans exposer une pièce plus précieuse derrière elle. Elle devient une cible immobile, et elle ne protège plus vraiment rien.', r: 'Pars du roi et de la dame adverses et regarde leurs lignes et diagonales : y a-t-il une seule pièce sur le chemin ? Si oui, une tour, un fou ou une dame peut la clouer.', c: 'Interpose une pièce, chasse l’attaquant avec un pion, ou écarte la pièce de derrière. Fais-le tôt, avant qu’un deuxième attaquant arrive.' },
  Enfilade: { t: 'L’enfilade', d: 'C’est un clouage inversé : la pièce la plus précieuse est devant. Attaquée, elle doit s’écarter, et celle qui se cachait derrière tombe.', r: 'Repère un roi ou une dame avec une autre pièce sur la même ligne, même loin derrière. Demande-toi depuis quelle case tu peux tirer sur cette ligne avec échec.', c: 'Évite d’aligner ton roi ou ta dame avec une pièce non protégée. Si c’est le cas, protège la pièce de derrière.' },
  Découverte: { t: 'L’attaque à la découverte', d: 'Une pièce s’écarte et libère la ligne de tir d’une autre. Tu fais donc deux choses en un coup : la pièce qui bouge crée une menace, celle de derrière en crée une seconde.', r: 'Cherche tes « batteries » : une tour, un fou ou une dame, puis une de tes pièces, puis une cible adverse. Demande ensuite où la pièce du milieu ferait le plus de dégâts en partant.', c: 'Quand une pièce adverse vise ton roi ou ta dame à travers une autre, ne compte pas sur l’obstacle : il peut bouger à tout moment. Déplace la cible.' },
  Promotion: { t: 'La promotion', d: 'Un pion près du but vaut presque une dame. L’adversaire doit souvent donner une pièce pour l’arrêter.', r: 'Dès qu’un pion est en 6e ou 7e rangée, regarde à chaque coup s’il peut avancer, ou prendre en diagonale pour promouvoir.', c: 'Bloque un pion passé tôt, de préférence avec un cavalier ou le roi, avant qu’il ne devienne incontrôlable.' },
  mat: { t: 'Construire un mat', d: 'Un mat, c’est deux choses à la fois : le roi est attaqué, et TOUTES ses cases de fuite sont prises. Beaucoup de joueurs ne regardent que l’attaque ; le vrai travail, c’est d’enlever les cases.', r: 'Compte les cases libres autour du roi. S’il en reste une ou deux, cherche le coup qui les contrôle, même si c’est un coup calme sans échec.', c: 'Garde toujours une case de fuite à ton roi, et des pièces capables de revenir le défendre.' },
  parade: { t: 'Défendre avec précision', d: 'On ne défend pas « en général », on défend contre UNE menace précise. Tant qu’elle n’est pas nommée, tous les coups se ressemblent.', r: 'Imagine que l’adversaire joue deux fois de suite : son deuxième coup te montre sa menace. Compare ensuite tes cinq outils : contre-attaquer, capturer, fuir, protéger, interposer.', c: 'Le meilleur coup défensif fait souvent deux choses : il pare, et il améliore ta position ou crée une menace.' },
  prise: { t: 'Gagner une pièce', d: 'Une prise est bonne si, une fois toutes les reprises jouées, tu as reçu plus que tu n’as donné. On compte donc les attaquants, les défenseurs et la valeur de chacun, dans l’ordre.', r: 'À chaque coup, fais la liste des pièces adverses qui ne sont protégées par personne, ou protégées moins de fois qu’elles ne sont attaquées.', c: 'Avant de lâcher ta pièce, vérifie ce que ce coup laisse sans défense derrière lui.' },
  calcul: { t: 'Enchaîner les idées', d: 'Une combinaison assemble plusieurs petites idées : un échec qui oblige, une prise qui écarte un défenseur, une menace finale. L’ordre des coups compte autant que les coups.', r: 'Commence par les coups qui ne laissent pas le choix : échecs, puis prises, puis menaces. Moins il a de réponses, plus tu peux calculer loin.', c: 'Quand l’adversaire peut enchaîner des échecs, réduis d’abord ses possibilités, avant de poursuivre ton propre plan.' },
  ouverture: { t: 'Bien commencer', d: 'Au début, chaque coup doit servir à quelque chose de durable : occuper le centre, sortir une nouvelle pièce, ou mettre le roi à l’abri. Un coup qui fait deux de ces choses est excellent.', r: 'Demande-toi : « quelle pièce n’a pas encore joué ? » C’est souvent elle qui doit bouger.', c: 'Évite de déplacer deux fois la même pièce, ou de sortir la dame trop tôt : l’adversaire gagne du temps en l’attaquant.' },
  finale: { t: 'Jouer la finale', d: 'Avec peu de pièces, le roi devient fort et chaque pion peut devenir une dame. L’activité compte plus que le matériel : une tour ou un roi actifs valent souvent un pion.', r: 'Demande : mon roi peut-il s’approcher du centre ? Ai-je un pion passé ? Ma tour est-elle active ?', c: 'Ne reste pas passif : un défenseur actif sauve bien plus de parties qu’un défenseur qui attend.' },
  Déviation: { t: 'La déviation', d: 'Une pièce adverse garde quelque chose d’important. Tu l’obliges à partir, par une prise ou une menace, et ce qu’elle gardait tombe.', r: 'Cherche les pièces qui ont une seule mission vitale : garder une case de mat, une pièce, ou la dernière rangée. Puis demande : « comment l’obliger à bouger ? »', c: 'Ne confie pas une mission vitale à une seule pièce. Ajoute un deuxième défenseur, ou supprime la menace.' },
  Attraction: { t: 'L’attraction', d: 'Tu sacrifies pour ATTIRER le roi ou une pièce sur une case où un coup plus fort l’attend : fourchette, clouage ou mat.', r: 'Imagine la pièce adverse ailleurs : « si son roi était là, aurais-je mat ? » Puis trouve le sacrifice qui l’y amène.', c: 'Avant de prendre une pièce offerte, regarde ce qui attend la tienne sur cette case.' },
  'Défenseur éliminé': { t: 'Éliminer le défenseur', d: 'Une pièce en protège une autre. Tu prends la première, et la seconde n’a plus de gardien.', r: 'Pour chaque cible protégée, demande : « par qui ? » Puis regarde si tu peux capturer ou échanger ce gardien.', c: 'Protège tes pièces importantes deux fois, ou par un pion.' },
  Interception: { t: 'Couper la ligne', d: 'Tu poses une pièce sur la ligne entre deux pièces adverses : elles ne se protègent plus.', r: 'Repère une tour, un fou ou une dame qui défend DE LOIN. Quelle case se trouve entre elle et ce qu’elle garde ?', c: 'Une protection à distance est fragile : rapproche la pièce qui défend.' },
  'Coup intermédiaire': { t: 'Le coup intermédiaire', d: 'Au lieu de reprendre tout de suite, tu joues d’abord un coup plus urgent, souvent un échec ou une menace. Ensuite seulement, tu reprends.', r: 'Après chaque prise, ne reprends pas par réflexe : un échec ou une attaque de la dame est-il possible avant ?', c: 'Dans un échange, vérifie que l’adversaire n’a pas un échec à placer avant de reprendre.' },
  Dégagement: { t: 'Dégager une case ou une ligne', d: 'Une de TES pièces gêne. Tu la déplaces, souvent en la sacrifiant, pour libérer la case ou la ligne dont une autre a besoin.', r: 'Quand une idée échoue à cause de ta propre pièce, demande-toi comment la faire partir avec un échec ou une menace.', c: 'Méfie-toi des sacrifices bizarres : regarde quelle ligne ils ouvrent.' },
  'Rayons X': { t: 'Les rayons X', d: 'Une pièce à longue portée agit À TRAVERS une autre : elle attaque ou défend la case située derrière.', r: 'Suis tes tours, tes fous et ta dame au-delà de la première pièce rencontrée. Qu’y a-t-il derrière ?', c: 'Quand tu calcules un échange, compte aussi les attaquants cachés derrière d’autres pièces.' },
  'Pièce enfermée': { t: 'La pièce enfermée', d: 'Une pièce sans case de fuite est perdue, même si elle n’est pas encore attaquée.', r: 'Compte les cases libres de chaque pièce adverse, surtout la dame partie loin et les fous derrière leurs pions.', c: 'Avant d’envoyer une pièce loin, prépare son chemin de retour.' },
  'Échec double': { t: 'L’échec double', d: 'Deux pièces donnent échec en même temps. Impossible de capturer les deux ou de bloquer les deux : le roi DOIT bouger.', r: 'Cherche une batterie contre le roi, dont la pièce de devant peut elle aussi donner échec.', c: 'N’attends pas : écarte ton roi des lignes où une batterie le vise.' },
  Sacrifice: { t: 'Le sacrifice', d: 'Tu donnes du matériel pour obtenir mieux : un mat, une pièce plus chère, un pion qui va à dame.', r: 'Pose la question interdite : « et si je prenais quand même ? » Puis calcule les réponses forcées.', c: 'Quand l’adversaire sacrifie, regarde d’abord si tu peux refuser, puis calcule l’acceptation jusqu’au bout.' },
  'Coup tranquille': { t: 'Le coup tranquille', d: 'Pas d’échec, pas de prise : un coup calme qui crée une menace imparable.', r: 'Si tous tes échecs échouent, demande : « quelle case me manque ? » et joue le coup qui la prend.', c: 'Même quand son coup a l’air innocent, demande-toi ce qu’il menace.' },
  Zugzwang: { t: 'Le zugzwang', d: 'L’adversaire serait bien s’il pouvait passer son tour. Mais il doit jouer, et chaque coup abîme sa position.', r: 'En finale, regarde s’il lui reste des coups utiles. Sinon, cherche un coup d’attente.', c: 'Garde toujours un coup de pion en réserve.' },
  'Roi exposé': { t: 'Le roi exposé', d: 'Un roi sans pions devant lui subit des échecs en série. Chaque échec gagne du temps pour amener une pièce de plus.', r: 'Compte les échecs possibles. Choisis celui qui laisse le moins de cases au roi, ou qui gagne une pièce au passage.', c: 'Garde tes pions devant ton roi, et une pièce tout près de lui.' },
  'Pièce en prise': { t: 'La pièce mal défendue', d: 'Une prise est bonne si, une fois toutes les reprises jouées, tu as reçu plus que tu n’as donné. Souvent, le dernier coup adverse vient de laisser quelque chose sans défense.', r: 'Après chaque coup adverse : que vient-il de cesser de protéger ?', c: 'Avant de lâcher ta pièce, vérifie ce que ce coup laisse sans défense derrière lui.' },
  'Mat du couloir': { t: 'Le mat du couloir', d: 'Le roi est enfermé par ses propres pions sur la dernière rangée. Une tour ou une dame y donne mat.', r: 'Le roi adverse a-t-il une case de fuite devant lui ? Sinon, toute pièce lourde qui atteint la dernière rangée mate.', c: 'Donne de l’air à ton roi : un petit coup de pion au bon moment.' },
  'Mat étouffé': { t: 'Le mat étouffé', d: 'Le roi est entouré par ses propres pièces, et un cavalier donne mat : rien ne peut s’interposer devant un cavalier.', r: 'Roi dans le coin, tour à côté de lui : cherche un sacrifice de dame qui force la tour à boucher la dernière case.', c: 'Ne laisse pas ton roi sans aucune case, même entouré d’amis.' },
  Pions: { t: 'La finale de pions', d: 'Tout se calcule : opposition, course, zugzwang. Un seul temps change le résultat.', r: 'Compte les coups jusqu’à la promotion pour chaque camp, puis regarde si un roi peut entrer dans le carré du pion.', c: 'N’entre jamais dans une finale de pions sans l’avoir calculée.' },
  Tours: { t: 'La finale de tours', d: 'L’activité de la tour vaut souvent plus qu’un pion. Tour derrière les pions passés, roi adverse coupé.', r: 'Ta tour peut-elle passer derrière un pion, couper le roi, ou donner des échecs par le côté ?', c: 'Défends activement : une tour passive perd presque toujours.' },
  Fous: { t: 'La finale de fous', d: 'Le fou est fort quand les pions sont des deux côtés, et faible contre ce qui est sur l’autre couleur.', r: 'Regarde la couleur des cases : quels pions sont attaquables, quelle diagonale garde la promotion ?', c: 'Place tes pions sur la couleur que le fou adverse ne contrôle pas.' },
  Cavaliers: { t: 'La finale de cavaliers', d: 'Elle ressemble à une finale de pions : un pion passé éloigné décide souvent, car le cavalier est lent.', r: 'Cherche les fourchettes avec échec et les pions qui obligent le cavalier à courir.', c: 'Garde ton cavalier près des pions passés, jamais au bord.' },
  Dames: { t: 'La finale de dames', d: 'Un pion très avancé vaut mieux que plusieurs pions de retard. Et le danger numéro un, c’est l’échec perpétuel.', r: 'Cherche les échanges de dames gagnants et les échecs qui rapprochent ta dame du pion.', c: 'Abrite ton roi avant de pousser ton pion.' },
  plan: { t: 'Améliorer sa position', d: 'Quand il n’y a rien à gagner tout de suite, le bon coup rend une pièce plus utile, prend une case importante, ou gêne l’adversaire. Ces petits avantages s’additionnent et préparent les tactiques.', r: 'Trouve ta pièce la moins active, choisis la case où elle serait la plus forte, puis cherche le chemin.', c: 'Demande-toi aussi ce que l’adversaire aimerait faire, et si ton coup peut l’en empêcher en même temps.' }
};
const ACC = p => p === 4 || p === 5 ? 'e' : '', pt = p => `${PTS[p]} point${PTS[p] > 1 ? 's' : ''}`, dn = (g, s) => `${LE[Math.abs(g.b[s])]} ${name(s)}`;
const retourne = g => { const f = g.fen().split(' '); f[1] = f[1] === 'w' ? 'b' : 'w'; f[3] = '-'; return f.join(' '); }; // même position, à l'autre de jouer
const mobi = (g, c) => { const h = new Game(g.fen()), o = {}; h.t = c; h.e = -1; for (const m of h.gen()) if (flag(m) !== 2) o[from(m)] = (o[from(m)] || 0) + 1; return o; };
const verdict = v => v > 29000 ? `mat en ${Math.ceil((Chess.MATE - v) / 2)}` : v < -29000 ? 'mat subi' : v > 300 ? 'position gagnante' : v > 120 ? 'net avantage' : v > 40 ? 'léger avantage' : v > -40 ? 'position équilibrée' : v > -120 ? 'léger désavantage' : v > -300 ? 'net désavantage' : 'position perdante';

/* Ce que le coup change sur l'échiquier, chiffres à l'appui */
function change(g0, u, qui) {
  const [MI, EN] = dits(qui), g = new Game(g0.fen()), m = g.find(u), c = g.t, a = from(m), z = to(m), p = Math.abs(g.b[a]), A = mobi(g, c), E = mobi(g, -c), capt = g.b[z]; g.make(m); const B2 = mobi(g, c), F = mobi(g, -c), R = [];
  if (p > 1 && p < 6 && (B2[z] || 0) - (A[a] || 0) > 2) R.push(`${cap0(MI[p])} avait ${A[a] || 0} case${(A[a] || 0) > 1 ? 's' : ''} possible${(A[a] || 0) > 1 ? 's' : ''}, ${ACC(p) ? 'elle' : 'il'} en a maintenant ${B2[z]}.`);
  const ouv = []; for (let s = 0; s < 120; s++) { if (s & 136 || s === z || s === a) continue; const q = g.b[s] * c; if (q > 2 && q < 6 && (B2[s] || 0) - (A[s] || 0) > 2) ouv.push(`${`à ${MI[q]} ${name(s)}`.replace('à le ', 'au ')} (${(B2[s] || 0) - (A[s] || 0)} cases de plus)`); if (q < -1 && q > -6 && (E[s] || 0) - (F[s] || 0) > 2 && !g.check()) R.push(`${cap0(EN[-q])} ${name(s)} perd ${(E[s] || 0) - (F[s] || 0)} cases : ${ACC(-q) ? 'elle' : 'il'} est gêné${ACC(-q)}.`); }
  if (ouv.length) R.unshift(`Le départ de ${qui ? qui > 0 ? 'ta' : 'sa' : 'la'} pièce ouvre la vue ${liste(ouv)}.`);
  if (p === 1 && !capt && !promo(m)) { const l = [15, 17].map(d => z + d * c).filter(q => !(q & 136)); const ut = l.filter(q => (c > 0 ? q >> 4 : 7 - (q >> 4)) > 3 && (q & 7) > 1 && (q & 7) < 6); if (ut.length) R.push(`${cap0(MI[1])} interdit maintenant ${ut.length > 1 ? 'les cases' : 'la case'} ${liste(ut.map(name))} ${qui ? qui > 0 ? 'à ses pièces' : 'à tes pièces' : 'aux pièces adverses'}.`); }
  return R.slice(0, 3);
}
const cap0 = x => x.charAt(0).toUpperCase() + x.slice(1);

/* Commente un coup de la suite : ce qu'il fait, pourquoi, et ce qu'il laisse */
function commente(g0, m, avantDernier, premier, apres, qui) {
  const [MI, EN] = dits(qui), en = s => `${EN[Math.abs(g.b[s])]} ${name(s)}`, g = new Game(g0.fen()), c = g.t, a = from(m), z = to(m), p = Math.abs(g.b[a]), cap = flag(m) === 1 ? 1 : Math.abs(g.b[z]), T = [], n0 = g.moves().length, ech = g.check(), prise = enPrise(g, a), def = cap && g.att(z, -c), ma = avantDernier && avantDernier.cap && avantDernier.z === z;
  g.make(m); if (g.over() === 'mat') return { t: expliqueMat(g).replace('Tu contrôles', 'Sont contrôlées :'), cap, z, mat: 1 };
  if (n0 === 1) T.push('Seul coup légal'); 
  if (ech && !cap) T.push(p === 6 ? MI[6] + ' s’écarte de l’échec' : 'une pièce s’interpose pour parer l’échec');
  if (cap) T.push(`${ma ? 'reprise : ' : ''}${EN[cap]}, ${pt(cap)}${def || ma ? '' : ', sans défense'}`);
  if (promo(m)) T.push('une nouvelle pièce très forte entre en jeu'); if (flag(m) === 2) T.push(`${MI[6]} se met à l’abri et ${MI[4]} entre en jeu`);
  const pris = enPrise(g, z), cib = vise(g, z), al = Themes.alignes(g, z), ck = g.check(); let dit = false;
  for (const [f, w] of al) { const X = Math.abs(g.b[f]), W = Math.abs(g.b[w]); if (X < 2 || W < 2 || pris) continue; if (X < 6 && Themes.V[W] > Themes.V[X] && W > 4) { T.push(`cloue ${en(f)} : ${ACC(X) ? 'elle' : 'il'} ne peut plus bouger sans exposer ${EN[W]}`); dit = true; break; } if (Themes.V[X] > Themes.V[W] && X > 4 && Themes.V[X] > Themes.V[p]) { T.push(`attaque ${en(f)}, et ${en(w)} se trouve juste derrière sur la même ligne`); dit = true; break; } }
  if (!dit && !pris && cib.length > 1) { T.push(`attaque à la fois ${liste(cib.slice(0, 3).map(en))}`); dit = true; }
  else if (!dit && !pris && cib.length && Math.abs(g.b[cib[0]]) < 6) { T.push(`attaque ${en(cib[0])}`); dit = true; }
  if (ck) { const k = g.k[g.t > 0 ? 0 : 1]; if (!g.att(k, c)) {} const h = new Game(g.fen()); h.t = c; h.e = -1; const y = h.gen().filter(x => to(x) === k).map(from); if (!y.includes(z) && y.length) T.push(`démasque l’échec de ${MI[Math.abs(g.b[y[0]])]} ${name(y[0])}`); const n = g.moves().length; T.push(n === 1 ? 'une seule réponse est possible' : `seulement ${n} réponses possibles`); }
  if (prise && !pris && !cap) T.push('quitte une case dangereuse');
  const reste = premier ? [] : cases(s => g.b[s] * c > 1 && Math.abs(g.b[s]) < 6 && s !== z && enPrise(g, s)); // ce que ce camp laisse en prise
  if (reste.length) T.push(`${T.length ? 'mais ' : ''}laisse ${liste(reste.slice(0, 2).map(s => `${MI[Math.abs(g.b[s])]} ${name(s)}`))} en danger`); if (pris && !cap && p > 1) T.push('en acceptant d’être capturé' + ACC(p));
  if (!T.length) { const x = raisons(g0, g0.uci(m), [g0.uci(m)], 0, qui).map(y => y.replace(/^il /, '').replace(/^sort une nouvelle pièce$/, 'entre en jeu')); if (x.length) T.push(x.slice(0, 2).join(' et ')); else { const y = change(g0, g0.uci(m), qui); T.push(y.length ? y[0].replace(/\.$/, '').replace(/^./, k => k.toLowerCase()) : apres ? `prépare ${apres}` : 'aucune menace directe, la position reste solide'); } }
  return { t: cap0(T.join(', ')) + '.', cap, z };
}
function pasApas(g0, l, max = 7, qui = 0) { // [{u, qui, san, t, mat}]
  const g = new Game(g0.fen()), c = g.t, O = []; let d = null, s = 0; const L = g0.st && g0.st[g0.st.length - 1]; if (L && L[1]) d = { cap: 1, z: to(L[0]) };
  for (const u of l.slice(0, max)) { const m = g.find(u); if (!m) break; const san = nc(g.san(m, 1)), w = g.t, ap = (() => { const i = O.length, h = new Game(g.fen()); h.make(h.find(u)); const u1 = l[i + 1], u2 = l[i + 2]; if (!u1 || !u2 || !h.find(u1)) return ''; h.make(h.find(u1)); const m2 = h.find(u2); return m2 ? nc(h.san(m2, 1)) : ''; })(), x = commente(g, m, d, w === c, ap, w === c ? qui : -qui); if (x.cap) s += (w === c ? 1 : -1) * PTS[x.cap]; if (promo(m)) s += (w === c ? 1 : -1) * (PTS[promo(m)] - 1); g.make(m); O.push({ mat: x.mat, u, w, san, t: x.t, s, fin: x.cap && w === c && g.att(to(m), -c) ? PTS[Math.abs(g.b[to(m)])] : 0 }); d = x; }
  let f = O[O.length - 1]; // la dernière prise peut être reprise : on compte le bilan après la reprise
  if (f && f.fin && f.fin < 90) { if (f.s - f.fin > 0 || O.length < 2) { f.t += f.s - f.fin > 0 ? ` Même si cette pièce est reprise, il reste ${f.s - f.fin} point${f.s - f.fin > 1 ? 's' : ''} de gagné${f.s - f.fin > 1 ? 's' : ''}.` : ''; if (f.s - f.fin > 0) f.s -= f.fin; } else O.pop(); }
  return O;
}
function famille(g, u, l, v, th) { if (th && PRINC[th]) return th; if (v > 29000) return 'mat'; const t = Themes.confirme(g.fen(), l); if (PRINC[t]) return t; const n = bilanMat(g, l), m = g.find(u); if (n > 1) return g.b[to(m)] ? 'prise' : 'calcul'; let q = 0; for (const s of cases(s => g.b[s])) { const p = Math.abs(g.b[s]); if (p > 1 && p < 6) q += PTS[p]; } return q <= 20 ? 'finale' : g.full <= 10 ? 'ouverture' : 'plan'; }

/* Pourquoi un coup est mauvais : causes concrètes, puis la question qui l'aurait évité */
function attq(g, s, c) { const h = new Game(g.fen()); h.t = c; h.e = -1; h.b[s] = -c * (Math.abs(h.b[s]) || 1); return [...new Set(h.gen().filter(m => to(m) === s && flag(m) !== 2).map(from))]; } // pièces du camp c qui visent s
function defauts(g0, u, rl, l, v, rv, qui) {
  const [MI, EN] = dits(qui), g = new Game(g0.fen()), m = g.find(u), c = g.t, a = from(m), z = to(m), p = Math.abs(g.b[a]), cap = flag(m) === 1 ? 1 : Math.abs(g.b[z]), R = [], A0 = mobi(g, c), roq = g.c & (c > 0 ? 3 : 12), av = new Game(g0.fen()), dq = s => `${(g.b[s] * c > 0 ? MI : EN)[Math.abs(g.b[s])]} ${name(s)}`; g.make(m);
  const rep = rl[0] && g.find(rl[0]), sr = rep ? nc(g.san(rep, 1)) : '', q = rep ? to(rep) : -1, Q = { pose: 'Avant de poser une pièce, suis toutes les lignes, les diagonales et les sauts de cavalier qui arrivent sur la case. Qui peut la prendre ?', garde: 'Avant de bouger une pièce, demande-toi : « que protégeait-elle ? »', ligne: 'Avant de bouger une pièce, regarde ce qu’il y a derrière elle : ne sert-elle pas de bouclier ?', menace: 'Après chaque coup adverse, demande-toi d’abord : « qu’est-ce qu’il attaque maintenant ? »', roi: 'Compte les cases de fuite de ton roi et les échecs possibles contre lui avant de jouer.', motif: 'Vérifie si deux de tes pièces sont alignées, ou à portée d’une même case adverse.', rate: 'Avant de jouer un coup normal, passe en revue les échecs, les prises et les menaces.', temps: 'Au début, demande-toi quelle pièce n’a pas encore joué.' };
  if (rv > 29000) { const f = fuites(g, c).libre; R.push([`il laisse un <b>mat forcé</b> qui commence par ${sr}. ${f.length > 2 ? '' : f.length ? `${cap0(MI[6])} n’a ${f.length > 1 ? `que ${f.length} cases` : 'qu’une case'} de fuite (${liste(f)})` : `${cap0(MI[6])} n’a aucune case de fuite`}`.trim().replace(/\.$/, ''), Q.roi]); }
  if (p < 6 && enPrise(g, z) && !(cap && PTS[cap] >= PTS[Math.abs(g.b[z])])) { const A = attq(g, z, -c), D = attq(g, z, c), pp = Math.abs(g.b[z]); R.push([`il place ${MI[pp]} en ${name(z)}, attaqué${ACC(pp)} par ${liste(A.slice(0, 3).map(dq))}, ${D.length ? `et même protégé${ACC(pp)}, ${ACC(pp) ? 'elle' : 'il'} vaut plus que l’attaquant` : 'sans aucune protection'}`, Q.pose]); }
  const L = cases(s => g.b[s] * c > 0 && s !== z && Math.abs(g.b[s]) < 6 && (Math.abs(g.b[s]) > 1 || s === q) && enPrise(g, s)).sort((x, y) => (y === q) - (x === q) || Math.abs(g.b[y]) - Math.abs(g.b[x]));
  for (const s of L.slice(0, 2)) {
    const n = dq(s), P = Math.abs(g.b[s]), A1 = attq(g, s, -c), D0 = attq(av, s, c), D1 = attq(g, s, c);
    if (enPrise(av, s) && R.some(x => /était déjà/.test(x[0]))) R.push([`${n} était dans le même cas, face à ${liste(A1.slice(0, 2).map(dq))}`, Q.menace]);
    else if (enPrise(av, s)) R.push([`${n} était déjà attaqué${ACC(P)} par ${liste(A1.slice(0, 2).map(dq))}, et ce coup ne s’en occupe pas`, Q.menace]);
    else if (D0.includes(a) && !D1.includes(z)) R.push([`${MI[p]} quitte ${name(a)}, d’où ${ACC(p) ? 'elle' : 'il'} protégeait ${n}. Cette protection disparaît, et ${liste(A1.slice(0, 2).map(dq))} peut en profiter`, Q.garde]);
    else { const nv = A1.filter(x => !attq(av, s, -c).includes(x)); R.push([nv.length ? `le départ de ${qui ? qui > 0 ? 'ta' : 'sa' : 'la'} pièce ouvre une ligne à ${dq(nv[0])}, qui attaque maintenant ${n}`.replace('à le ', 'au ') : `il laisse ${n} trop peu protégé${ACC(P)} face à ${liste(A1.slice(0, 2).map(dq))}`, nv.length ? Q.ligne : Q.garde]); }
  }
  if (rep && rv < 29000) { const t = Themes.motif(g.fen(), rl[0]), ok = Themes.confirme(g.fen(), rl); if (t && ok === t.th && ['Fourchette', 'Clouage', 'Enfilade', 'Découverte'].includes(ok)) R.push([`il permet ${{ Fourchette: 'une fourchette', Clouage: 'un clouage', Enfilade: 'une enfilade', Découverte: 'une attaque à la découverte' }[ok]} : après ${sr}, ${liste([...new Set(t.cib)].slice(0, 2).map(dq))} ${t.cib.length > 1 ? 'sont visés en même temps' : 'est attaqué par surprise'}`, Q.motif]); }
  if (l[0] && l[0] !== u) { const n = bilanMat(av, l), sb = nc(av.san(av.find(l[0]), 1)); if (v > 29000) R.push([`il laisse passer un <b>mat forcé</b> qui commençait par ${sb}`, Q.rate]); else if (n > 1) { const W = raisons(av, l[0], l, v, qui); R.push([`il laisse passer ${sb}, qui gagnait ${n} points${W.length ? ' : ' + W[0] : ''}`, Q.rate]); } }
  if (R.length < 2) { // défauts de position
    const maison = cases(s => [2, 3].includes(g.b[s] * c) && s >> 4 === (c > 0 ? 0 : 7)).length, B1 = mobi(g, c);
    if (p === 6 && flag(m) !== 2 && roq) R.push([MI[6] + ' bouge et perd définitivement le droit de roquer : il restera plus exposé', Q.roi]);
    if (p === 2 && ((z & 7) === 0 || (z & 7) === 7)) { const n = DNc(z); R.push([`${MI[2]} va au bord de l’échiquier : de ${name(z)}, il ne touche que ${n} cases, contre 8 au centre`, 'Cherche à placer tes cavaliers vers le centre : au bord, ils ne contrôlent presque rien.']); }
    if (g0.full < 12 && p > 1 && p < 6 && g0.st && g0.st.some((x, i) => (g0.st.length - i) % 2 === 0 && to(x[0]) === a) && maison > 1) R.push([`il rejoue une pièce déjà sortie, alors que ${maison} pièces attendent encore à la maison`, Q.temps]);
    if (p === 5 && g0.full < 8 && maison > 2) R.push([`il sort ${MI[5]} très tôt, avec ${maison} pièces encore à la maison : elle va se faire attaquer et perdre du temps`, Q.temps]);
    if (p > 1 && p < 6 && !(p === 2 && R.length) && (A0[a] || 0) - (B1[z] || 0) > 2) R.push([`${MI[p]} devient moins ${ACC(p) ? 'active' : 'actif'} : ${A0[a]} cases possibles avant, ${B1[z] || 0} après`, 'Demande-toi si ta pièce sera plus utile après le coup qu’avant.']);
    if (p === 1 && g0.full < 30) { const k = g.k[c > 0 ? 0 : 1]; if (Math.abs((a & 7) - (k & 7)) < 2 && Math.abs((a >> 4) - (k >> 4)) === 1 && (k & 7) !== 4 && (k & 7) !== 3) R.push([`il avance un pion qui protégeait ${MI[6]} en ${name(k)}, et un pion ne revient jamais en arrière`, Q.roi]); }
  }
  return R.slice(0, 3).map(([t, q]) => [t.replace(/à le /g, 'au '), q]);
}
const DNc = z => [-33, -31, -18, -14, 14, 18, 31, 33].filter(d => !((z + d) & 136)).length;

/* Ajoute dans Z l'explication complète du coup u. o : { moi, l, th, montrer(liste, k) } */
async function approfondir(Z, g0, u, o) {
  const V = vue, fen = g0.fen(), box = document.createElement('div'), vivant = () => V === vue && box.isConnected, moi = o.moi !== false, qa = moi ? 1 : -1, c = g0.t, ga = new Game(fen); ga.make(ga.find(u)); const finie = ga.over();
  const acc = (k, t, x) => `<details class="ap" data-k="${k}"><summary><span>${t}<small>${x}</small></span>${chev}</summary><div class="apc"><p class="info">Je calcule…</p></div></details>`, mot = moi ? ['Toi', 'Lui'] : ['Lui', 'Toi'];
  box.className = 'appro'; const pun = Z.querySelector('.pun'), tete = Z.querySelector('.ong'), bref = document.createElement('div'); bref.className = 'pan'; bref.dataset.p = 'b'; [...Z.childNodes].forEach(x => { if (x !== tete) bref.append(x); }); const dejaB = bref.childNodes.length > 0, seul = !dejaB && !o.bref; if (seul) bref.innerHTML = '<div class="pqc"><p class="info">Je calcule…</p></div>';
  box.innerHTML = `<div class="tabs" role="tablist">${[['b', 'En bref'], ['s', 'La suite'], ['a', 'Autres coups'], ['r', 'À retenir']].map(([k, t]) => `<button role="tab" data-tab="${k}">${t}</button>`).join('')}</div><div class="pan" data-p="s"><div class="punz"></div><h4 class="mh">${pun ? 'Avec le meilleur coup' : 'Coup par coup'}</h4><div class="pas pas2"><p class="info">Je calcule…</p></div></div><div class="pan" data-p="a">${finie ? '' : acc('rep', 'Si la réponse est différente', 'Les autres défenses')}${g0.moves().length > 1 ? acc('alt', 'Si on joue autre chose', 'Les coups tentants et leur défaut') : ''}</div><div class="pan" data-p="r" data-k="pr"><div class="apc"></div></div>`;
  box.querySelector('.tabs').after(bref); if (pun) { box.querySelector('.punz').innerHTML = '<h4>Avec le coup joué</h4>'; box.querySelector('.punz').append(pun); } const mtr = bref.querySelector('.mtr'); if (!mtr && o.B) box.prepend(SUITE.bouton(o.B, fen, () => l, () => ({ c: moi ? c : -c, def: o.def, v: moi ? v0 : -v0 }))); Z.append(box); bref.insertAdjacentHTML('beforeend', '<div class="chg"></div><div class="mn"></div>');
  const voir = (L, v, faute) => o.B ? ` <button class="lien" data-voir="${L.slice(0, 10).join(' ')}" data-v="${Math.round(v)}" data-faute="${faute ? 1 : ''}">Voir la suite</button>` : ''; box.addEventListener('click', e => { const b = e.target.closest('[data-voir]'); if (b) SUITE.film(o.B, fen, b.dataset.voir.split(' '), { c: moi ? c : -c, faute: +b.dataset.faute, v: +b.dataset.v }); });
  const aller = k => { box.querySelectorAll('.pan').forEach(x => x.hidden = x.dataset.p !== k); box.querySelectorAll('.tabs button').forEach(x => x.setAttribute('aria-selected', x.dataset.tab === k)); if (k === 'a') { const d = box.querySelector('.pan[data-p=a] details'); if (d && !box.querySelector('.pan[data-p=a] details[open]')) d.open = true; } }; box.querySelectorAll('.tabs button').forEach(x => x.onclick = () => { aller(x.dataset.tab); const B = box.closest('.bas'); if (B) B.scrollTop += box.getBoundingClientRect().top - B.getBoundingClientRect().top; }); aller('b');
  const Q = s => box.querySelector(s), met = (s, h) => { const e = Q(s); if (e) e.innerHTML = mots(h); };
  const ch = finie ? [] : change(g0, u, qa); met('.chg', ch.length ? `<p><b>Ce que ça change :</b> ${ch.join(' ')}</p>` : '');
  let l = o.l && o.l.length ? o.l : [u], v0 = 0;
  const rangs = () => { const calme = ['plan', 'ouverture', 'finale'].includes(famille(g0, u, l, v0 || 0, o.th)), O = pasApas(g0, l, calme ? 5 : 7, qa), f = O[O.length - 1], dern = f ? f.s : 0; met('.pas2', O.map((x, i) => `<button data-i="${i + 1}"><i class="${x.w > 0 ? 'bl2' : 'no2'}">${x.w === c ? mot[0] : mot[1]}</i><span><b>${x.san}</b> ${x.t}</span></button>`).join('') + (O.length > 1 && !f.mat ? `<p class="info"><b>Bilan de cette suite :</b> ${dern > 0 ? `${mot[0] === 'Toi' ? 'tu gagnes' : 'il gagne'} ${dern} point${dern > 1 ? 's' : ''} de matériel` : dern < 0 ? `${mot[0] === 'Toi' ? 'tu donnes' : 'il donne'} ${-dern} point${dern < -1 ? 's' : ''} de matériel` : 'matériel égal, l’avantage est dans la position'}. Touche un coup pour le voir.</p>` : '')); box.querySelectorAll('.pas2 button').forEach(b => b.onclick = () => { box.querySelectorAll('.pas button').forEach(y => y.classList.toggle('on', y === b)); o.montrer && o.montrer(l, +b.dataset.i); }); };
  if (l.length > 2 || finie) rangs();
  const avant = ask({ start: fen, u: [] }, { ms: 700, multi: 3, pv: 1 }); let R0 = await avant; if (!vivant()) return; let v = R0.list[0].uci === u ? R0.list[0].v : null;
  if (!finie && (l.length < 3 || v === null)) { const q = R0.list.find(x => x.uci === u && x.pv); if (q && v === null) v = q.v; if (l.length < 3) { if (q) l = q.pv; else { const r = await ask({ start: fen, u: [u] }, { ms: 500, pv: 1 }); if (!vivant()) return; v = -r.list[0].v; l = [u, ...(r.list[0].pv || [])]; } } }
  if (!(o.l && o.l.length > 2)) rangs(); if (v === null) v = R0.list[0].v; v0 = v; if (seul) met('.pqc', `<p>${SUITE.explique(fen, u, finie ? [] : l.slice(1), { c: moi ? c : -c, vj: finie === 'mat' ? 30000 : v })}</p>`);
  const fam = famille(g0, u, l, v, o.th), P = PRINC[fam]; met('[data-k=pr] .apc', `<p><b>${P.t}.</b> ${P.d}</p><p><b>Le repérer :</b> ${P.r}</p><p><b>${['parade', 'calcul', 'ouverture', 'finale', 'plan'].includes(fam) ? 'À garder en tête' : 'S’en protéger'} :</b> ${P.c}</p>`);
  const dt = (k, f) => { const d = Q(`[data-k=${k}]`); if (d) d.ontoggle = () => { if (d.open && !d.fait) { d.fait = 1; f(d.querySelector('.apc')); } }; };
  dt('rep', async z => { // autres réponses de l'adversaire
    const n = ga.moves().length; if (n === 1) { z.innerHTML = '<p>Il n’y en a pas : une seule réponse était légale. C’est ce qui rend ce coup si fort.</p>'; return; }
    const r = await ask({ start: fen, u: [u] }, { ms: 1100, multi: 4, pv: 1 }); if (!vivant()) return; let h = ''; for (const x of r.list.filter(x => x.pv && x.uci !== l[1]).slice(0, 2)) { const g = new Game(ga.fen()), s = nc(g.san(g.find(x.uci), 1)); g.make(g.find(x.uci)); const y = x.pv[1]; if (!y) { h += `<p><b>${cap0(mots(s))} :</b> ${verdict(-x.v)}.</p>`; continue; } const sy = nc(g.san(g.find(y), 1)), W = raisons(g, y, x.pv.slice(1), -x.v, qa), net = bilanMat(g, x.pv.slice(1)); h += `<p><b>S’il y a ${s} :</b> la bonne réplique est <b>${sy}</b>${W.length ? ', car ' + listeR(W.slice(0, 2)) : ''}. Résultat : ${verdict(-x.v)}${net > 1 ? `, et ${net} points de matériel récupérés` : ''}.${voir([u, ...x.pv], moi ? -x.v : x.v)}</p>`; }
    z.innerHTML = mots((h || '<p>Les autres réponses mènent à la même chose.</p>') + `<p class="info">${n} réponses étaient possibles ; voici les plus solides.</p>`);
  });
  dt('alt', async z => { // autres coups à la place de u
    const b0 = R0.list[0].v, L = R0.list.filter(x => x.pv && x.uci !== u).slice(0, 2).map(x => ({ u: x.uci, v: x.v, l: x.pv.slice(1) })), dej = new Set([u, ...L.map(x => x.u)]);
    const tent = g0.moves().map(m => { const g = new Game(fen), k = PTS[Math.abs(g.b[to(m)])] || 0; g.make(m); return { u: g0.uci(m), k: k + (g.check() ? 2 : 0) }; }).filter(x => x.k && !dej.has(x.u)).sort((x, y) => y.k - x.k)[0];
    if (tent) { const r = await ask({ start: fen, u: [tent.u] }, { ms: 450, pv: 1 }); if (!vivant()) return; if (r.list[0]) L.push({ u: tent.u, v: -r.list[0].v, l: r.list[0].pv || [r.list[0].uci], t: 1 }); }
    for (const x of L) if (!x.l.length) { const h = new Game(fen); h.make(h.find(x.u)); if (h.over()) continue; const r = await ask({ start: fen, u: [x.u] }, { ms: 350, pv: 1 }); if (!vivant()) return; if (r.list[0]) x.l = r.list[0].pv && r.list[0].pv.length ? r.list[0].pv : [r.list[0].uci]; } // toujours montrer la réfutation
    z.innerHTML = mots(L.map(x => { const g = new Game(fen), s = nc(g.san(g.find(x.u), 1)), d = perte(b0, x.v), W = raisons(g, x.u, [x.u, ...x.l], x.v, qa); return `<p><b>${cap0(mots(s))}</b>${x.t ? ' (tentant)' : ''} : ${d < .05 ? `${d < .02 ? 'presque aussi bon' : 'jouable, un peu moins précis'}${W.length ? ' : ' + listeR(W.slice(0, 2)) : ''}.` : `${W.length ? `l’idée se comprend (${W[0]}), mais ` : ''}${x.l.length ? (() => { const D = defauts(g, x.u, x.l, R0.list[0].pv || [], b0, -x.v, qa); return D.length ? cap0(D[0][0]) + '. ' + punition(g, x.u, x.l, -x.v) : punition(g, x.u, x.l, -x.v); })().replace(/^[^RDTFC]/, k => W.length ? k.toLowerCase() : k.toUpperCase()) : 'la partie s’arrête là, sans l’avantage que tu pouvais obtenir.'}`} <small>${verdict(x.v) === verdict(b0) ? `${cap0(verdict(b0))} dans les deux cas.` : `${cap0(verdict(x.v))}, contre ${verdict(b0)} avec le meilleur coup.`}</small>${voir([x.u, ...x.l], moi ? x.v : -x.v, moi)}</p>`; }).join('') || '<p>Aucun autre coup sérieux dans cette position.</p>');
  });
  if (finie) return; let h = ''; // menace évitée, puis menace créée
  if (!g0.check()) { const f = retourne(g0), r = await ask({ start: f, u: [] }, { ms: 300, pv: 1 }); if (!vivant()) return; const x = r.list[0]; if (x && x.uci !== l[1] && (x.v > 29000 || x.v + v > 140)) { const g = new Game(f), W = raisons(g, x.uci, x.pv || [x.uci], x.v, -qa); if (W.length) h += `<p><b>Le danger à voir avant :</b> ${moi ? 'si tu ne faisais rien, il jouerait' : 'si on ne faisait rien, l’autre camp jouerait'} <b>${nc(g.san(g.find(x.uci), 1))}</b>${W.length ? ' : ' + listeR(W.slice(0, 2)) : ''}.</p>`; met('.mn', h); } }
  if (!ga.check() && v < 29000) { const f = retourne(ga), r = await ask({ start: f, u: [] }, { ms: 300, pv: 1 }); if (!vivant()) return; const x = r.list[0]; if (x && (x.v > 29000 || x.v - v > 140) && !(x.uci.slice(0, 2) === u.slice(2, 4) && !new Game(f).b[Chess.sqOf(x.uci.slice(2, 4))])) { const g = new Game(f), W = raisons(g, x.uci, x.pv || [x.uci], x.v, qa); h += `<p><b>La menace créée :</b> ${moi ? 's’il ne réagit pas, tu joueras' : 'si on ne réagit pas, la suite est'} <b>${nc(g.san(g.find(x.uci), 1))}</b>${W.length ? ' : ' + listeR(W.slice(0, 2)) : ''}.</p>`; } }
  met('.mn', h);
}

/* ---------- Coach individuel ---------- */
const JOUR = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); }, PAS = [1, 3, 7, 21];
const dateFr = n => new Date(n * 864e5).toLocaleDateString('fr-FR', { timeZone: 'UTC', day: 'numeric', month: 'long' });
/* n : nom, c : conseil, th : problèmes à faire, les : leçons à revoir */
const SUJ = {
  prise: { n: 'Pièces laissées en prise', c: 'Avant de lâcher ta pièce, demande : « que laisse ce coup sans défense ? »', th: 'oeil', les: ['n2-1', 'n2-3', 'n7-0'] },
  Fourchette: { n: 'Fourchettes', c: 'Cherche la case d’où une pièce touche deux cibles, pour toi comme pour lui.', th: 'Fourchette', les: ['n7-4', 'n7-5', 'n3-0'] },
  Clouage: { n: 'Clouages', c: 'Repère trois pièces en ligne : attaquant, pièce modeste, pièce précieuse.', th: 'Clouage', les: ['n7-1', 'n7-2', 'n7-3'] },
  Enfilade: { n: 'Enfilades', c: 'Ne laisse pas roi et dame, ou dame et tour, sur la même ligne.', th: 'Enfilade', les: ['n7-6', 'n3-2'] },
  Découverte: { n: 'Attaques à la découverte', c: 'Regarde ce qui se cache DERRIÈRE la pièce qui peut bouger.', th: 'Découverte', les: ['n7-7', 'n3-3'] },
  mat: { n: 'Mats manqués ou subis', c: 'Regarde tous les échecs, même absurdes, avant de choisir.', th: 'm2', les: ['n3-8', 'n8-0', 'n3-4'] },
  calcul: { n: 'Combinaisons', c: 'Va au bout de la ligne : échecs, prises, menaces.', th: 'Combinaison', les: ['n6-0', 'n7-12', 'n3-6'] },
  ouverture: { n: 'Début de partie', c: 'Centre, développement, roque : rien d’autre avant le dixième coup.', les: ['n2-0', 'n6-4'] },
  finale: { n: 'Finales', c: 'Roi au centre, pions passés en avant, tour derrière.', les: ['n5-7', 'n5-1', 'n5-4'] },
  plan: { n: 'Choix du plan', c: 'Quand rien ne se passe, améliore ta pire pièce.', les: ['n4-10', 'n4-9', 'n4-0'] }
};
function sujet(h, e, u) { // de quelle famille est la faute ?
  if (e.bv > 29000 || e.rv > 29000) return 'mat'; const g = new Game(h.fen()); let t = Themes.confirme(h.fen(), e.bl); if (SUJ[t]) return t;
  g.make(g.find(u)); if (e.rl.length) { t = Themes.confirme(g.fen(), e.rl); if (SUJ[t]) return t; const m = g.find(e.rl[0]); if (m && g.b[to(m)] && bilanMat(g, e.rl) > 0) return 'prise'; }
  if (bilanMat(h, e.bl) >= 2) return 'calcul'; let n = 0; for (let s = 0; s < 120; s++) if (!(s & 136)) { const p = Math.abs(h.b[s]); if (p > 1 && p < 6) n += PTS[p]; }
  return n <= 20 ? 'finale' : h.full <= 10 ? 'ouverture' : 'plan';
}
const fauteDe = (c, w) => { S.fautes.push({ c, d: JOUR(), w }); if (S.fautes.length > 120) S.fautes.splice(0, S.fautes.length - 120); };
function noterFaute(h, e, u) {
  const k = h.fen().split(' ').slice(0, 2).join(' '); if (S.rev[k]) { S.rev[k].s = 0; S.rev[k].d = JOUR() + 1; return; } const c = sujet(h, e, u); fauteDe(c, e.k === 'ga' ? 1.5 : 1);
  S.rev[k] = { f: h.fen(), u, l: e.bl.slice(0, 5), v: e.bv, c, s: 0, d: JOUR() + 1, q: JOUR() }; const l = Object.keys(S.rev).filter(x => !S.rev[x].p); if (l.length > 80) delete S.rev[l[0]];
}
function noterPb(z) { S.rev['p' + z.i] = { p: z.i, s: 0, d: JOUR() + 1, q: JOUR() }; fauteDe(SUJ[z.th] ? z.th : z.k[0] === 'm' ? 'mat' : z.k === 'd' ? 'prise' : 'calcul', .5); }
const dus = () => Object.entries(S.rev).filter(([, r]) => r.d <= JOUR());
function diagnostic() { const o = {}; for (const f of S.fautes) if (SUJ[f.c]) o[f.c] = (o[f.c] || 0) + f.w * .95 ** (JOUR() - f.d); return Object.entries(o).filter(([, v]) => v > .2).sort((a, b) => b[1] - a[1]); }
const lireLes = id => { const [n, i] = id.split('-'), c = COURS.find(x => x.id === n); return c && c.l[i] ? [c, +i] : null; };
const travailler = c => { const s = SUJ[c]; if (s && s.th) { th = s.th; show('pb'); } else show(c === 'finale' ? 'fin' : c === 'ouverture' ? 'ouv' : 'cours'); };

function reviser(tous, retour = coach) { // tous : vrai = tout, ou la liste des positions à revoir
  const Q = Array.isArray(tous) ? tous.filter(k => S.rev[k]) : (tous ? Object.entries(S.rev) : dus()).sort((a, b) => a[1].d - b[1].d).map(x => x[0]); if (!Q.length) return retour(); let i = 0, bon = 0; tab = 'cours'; nav();
  const suite = () => {
    while (i < Q.length && !S.rev[Q[i]]) i++; if (i >= Q.length) { retour(); return prof(`Révision finie : <b>${bon}</b> sur ${Q.length} du premier coup. ${bon === Q.length ? 'Tes anciennes erreurs te craignent.' : 'Les hésitations reviendront demain.'}`, 'joie'); }
    const k = Q[i++], r = S.rev[k], z = r.p ? PZI.get(r.p) : { f: r.f, s: r.l.slice(0, 1) }; if (!z) { delete S.rev[k]; return suite(); }
    const el = ecran('Révision', `<button class="btn" id="idee">Aide-moi</button><button class="btn alt" id="suiv">Je ne sais pas</button>`, `<div class="pq" id="exp"></div><p class="info">Exercice ${i} sur ${Q.length}. Réussis-le ${PAS.length} fois à intervalles croissants et il est acquis (étape ${r.s + 1}).</p>`); $('#ret').onclick = retour;
    const g = new Game(z.f), camp = g.t, V = vue; let n = 0, rate = 0, fini = false, bloc = false; const B = new Board(el, { ori: camp, can: t => !fini && !bloc && t === camp, play, tap: suivre(() => fini) }); B.set(g);
    prof(r.p ? `Un problème que tu avais raté. Les <b>${camp > 0 ? 'Blancs' : 'Noirs'}</b> jouent. <b>${butDe(z)}</b>` : `Position de ta partie du ${dateFr(r.q)}. Tu avais joué <b>${nc(g.san(g.find(r.u), 1))}</b>. <b>Trouve mieux.</b>`, 'pense');
    const fin = ok => { fini = true; if (ok && !rate) { bon++; r.s++; fauteDe(r.c || 'calcul', -.4); if (r.s >= PAS.length) { delete S.rev[k]; S.acquis++; } else r.d = JOUR() + PAS[r.s]; } else { r.s = 0; r.d = JOUR() + 1; } auj().r++; save(); const b = $('#suiv'); b.textContent = 'Suivant'; b.className = 'btn'; b.onclick = suite; $('#idee').hidden = true; };
    const dire = (ok, t) => { const h = new Game(z.f); $('#exp').innerHTML = mots(r.c ? `<p class="info">Famille : ${SUJ[r.c].n}. ${SUJ[r.c].c}</p>` : ''); approfondir($('#exp'), new Game(z.f), z.s[0], { l: r.l || z.s, B, bref: 1, def: z.k === 'd', th: r.c || (z.k === 'd' ? 'parade' : z.k && z.k[0] === 'm' ? 'mat' : z.th), montrer: (l, i) => { const q = new Game(z.f); let m = 0; for (const u of l.slice(0, i)) { m = q.find(u); q.make(m); } B.marks = {}; B.set(q, m, 1); } }); prof(`${t} <b>${cap0(mots(nc(h.san(h.find(z.s[0]), 1))))} :</b><br>${SUITE.explique(z.f, z.s[0], (r.l || z.s).slice(1), { c: camp, vj: r.v || (z.k && z.k[0] === 'm' ? Chess.MATE - z.s.length : 0), def: z.k === 'd', pb: r.p ? 1 : 0 })}`, ok ? 'joie' : 'severe'); };
    const echec = u => { // u : le coup refusé ; on dit pourquoi, et on peut regarder la suite
      rate++; if (rate < 2) { B.marks = {}; B.draw(); $('#exp').innerHTML = ''; if (!u) return prof(pick(NON) + ' Encore un essai.', 'severe'); prof('Je regarde ce qu’il répondrait…', 'severe'); const f = g.fen(), ns = g.st.length; SUITE.refus(f, u, r.p ? z.s.slice(n) : r.l && r.l.length ? r.l : z.s, z.k || 't').then(x => { if (V !== vue || fini || g.st.length !== ns || !x) return; prof(`${pick(COURT)} ${x.t} Encore un essai.`, 'severe'); if (x.l) SUITE.poser($('#exp'), SUITE.bouton(B, f, x.l, { c: camp, faute: 1, v: x.v, mieux: x.mieux, fin: 'Je réessaie' })); }); return; } B.marks = { a: z.s[n].slice(0, 4) }; B.draw(); fin(false); dire(false, 'On se revoit demain sur celle-ci.');
    };
    const bravo = m => { B.marks = {}; g.make(m); n++; B.set(g, m); et = 0; aides = []; $('#exp').innerHTML = ''; if (n >= z.s.length || g.over() === 'mat') { fin(true); return dire(true, rate ? 'Voilà. Mais il t’a fallu deux essais : on la reverra demain.' : pick(VU) + (S.rev[k] ? ` Prochaine révision le ${dateFr(r.d)}.` : ' <b>Acquis !</b> Cette erreur est derrière toi.')); } prof('Oui, continue.', 'joie'); later(() => { const q = g.find(z.s[n++]); g.make(q); B.set(g, q, 1); }, 500); };
    function play(m) {
      const u = g.uci(m); g.make(m); const mat = g.over() === 'mat'; g.undo(); if (u === z.s[n] || mat) return bravo(m); if (r.p) return echec(u);
      bloc = true; ask({ start: z.f, u: [u] }, { ms: 600 }).then(q => { if (V !== vue) return; bloc = false; if (q.list.length && cote(r.v) - cote(-q.list[0].v) < .05) { bravo(m); return prof(`Ton coup est aussi bon que le mien. ${pick(BIEN)}`, 'joie'); } echec(u); });
    }
    let et = 0, aides = []; on('idee', async () => {
      if (fini || g.t !== camp) return; const q = et = Math.min(4, et + 1), n0 = n; if (et > 2) rate = Math.max(rate, 1); if (q === 1) $('#exp').innerHTML = '<p class="info">Je regarde la position…</p>';
      const [t, M] = await SUITE.aider(g, r.p ? z.s.slice(n) : r.l && r.l[0] === z.s[0] ? r.l : z.s, q, z.k || (r.c === 'mat' && r.v > 29000 ? 'm2' : 't'), z.th || r.c, r.p ? '' : r.u); if (V !== vue || fini || q !== et || n0 !== n) return;
      aides[q - 1] = t; $('#exp').innerHTML = mots(aides.filter(Boolean).map(x => `<p>${x}</p>`).join('')); B.marks = M || {}; B.draw(); $('#idee').textContent = et < 4 ? `Aide ${et + 1} sur 4` : 'Aide 4 sur 4'; const E = $('#exp').lastChild, y = $('.bas'); y.scrollTop += Math.max(0, E.getBoundingClientRect().bottom - y.getBoundingClientRect().bottom + 14);
    }); $('#suiv').onclick = () => { rate = 1; echec(); };
  }; suite();
}

const courbe = (v, u, min, max) => { // petite courbe : dernière valeur mise en avant
  const W = 320, H = 96, a = Math.min(min, ...v), b = Math.max(max, ...v), X = i => 8 + i * (W - 60) / Math.max(1, v.length - 1), Y = y => H - 14 - (y - a) / (b - a || 1) * (H - 30);
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="De ${Math.round(v[0])} à ${Math.round(v[v.length - 1])}${u}" style="width:100%;display:block"><path d="M8 ${H - 14}H${W - 52}" stroke="#ffffff40"/><path d="${v.map((y, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(y).toFixed(1)).join('')}" fill="none" stroke="var(--jaune)" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(v.length - 1)}" cy="${Y(v[v.length - 1])}" r="4.500" fill="var(--jaune)"/><text x="${X(v.length - 1) + 9}" y="${Y(v[v.length - 1]) + 5}" fill="var(--ink)" font-size="15" font-weight="700">${Math.round(v[v.length - 1])}${u}</text></svg>`;
};
function coach() {
  tab = 'cours'; sub = true; vue++; clearTimeout(tm); document.body.classList.remove('jeu'); nav(); scrollTo(0, 0);
  const D = diagnostic(), d = dus().length, tot = Object.keys(S.rev).length, top = D[0] && D[0][0], H = S.hist, sj = top && SUJ[top], le = sj && (sj.les.map(lireLes).find(x => x && !S.les[lid(...x)]) || lireLes(sj.les[0])), mx = D.length ? D[0][1] : 1;
  app.innerHTML = `<div class="top">${bi('ret', 'back', 'Retour')}<h2>Mon coach</h2>${bi('aide', 'aide', 'Aide : pièces et symboles')}</div><div class="prof" style="max-width:700px;margin-bottom:16px"></div><div class="jour">
${d ? `<button id="k1">${ic('redo')}<span>Réviser mes erreurs<small>${d} exercice${d > 1 ? 's' : ''} pour aujourd’hui</small></span></button>` : tot ? `<button id="k1">${ic('redo')}<span>M’avancer dans mes révisions<small>${tot} en attente, rien d’obligatoire aujourd’hui</small></span></button>` : ''}
${sj ? `<button id="k2">${ic('pb')}<span>Travailler : ${sj.n.toLowerCase()}<small>${sj.th ? 'Des exercices ciblés' : 'À pratiquer sur l’échiquier'}</small></span></button>` : ''}${le ? `<button id="k3">${ic('cours')}<span>Leçon conseillée<small>${le[0].l[le[1]].t}</small></span></button>` : ''}
<button id="k4">${ic('jouer')}<span>Partie avec ton coach<small>Objectif : ${SEANCE.objectif().toLowerCase()}</small></span></button></div>
<details open><summary><span><h3>Ton diagnostic</h3><small>${D.length ? 'Ce qui te coûte le plus en ce moment' : 'Joue deux ou trois parties pour le remplir'}</small></span>${chev}</summary><div style="padding:0 14px 16px">${D.length ? D.slice(0, 6).map(([c, v]) => `<button class="dg" data-dg="${c}"><span>${SUJ[c].n}</span><i><b style="width:${Math.max(6, 100 * v / mx)}%"></b></i></button>`).join('') + '<p class="info" style="margin-top:8px">Les fautes récentes comptent plus que les anciennes. Touche une ligne pour t’entraîner.</p>' : '<p class="info">Chaque erreur de tes parties sera classée ici, puis transformée en exercice.</p>'}</div></details>
<details ${H.length > 1 ? 'open' : ''}><summary><span><h3>Ta progression</h3><small>${H.length} partie${H.length > 1 ? 's' : ''}, ${S.acquis} erreur${S.acquis > 1 ? 's' : ''} corrigée${S.acquis > 1 ? 's' : ''} pour de bon</small></span>${chev}</summary><div style="padding:0 14px 16px">${H.length > 1 ? `<div class="deux"><div><h4>Niveau estimé (Elo)</h4>${courbe(H.slice(-40).map(h => h.n), '', S.nivE - 100, S.nivE + 100)}</div><div><h4>Précision (%)</h4>${courbe(H.slice(-40).map(h => h.p), '', 40, 100)}</div></div><p class="info">Niveau estimé contre l’ordinateur de l’appli, pas un classement officiel. Les parties où tu reprends des coups ou demandes conseil ne comptent que pour la précision.</p>` : '<p class="info">Tes courbes apparaîtront après deux parties terminées.</p>'}</div></details>
${window.APPAREILS ? APPAREILS.ligne() : ''}`;
  prof(sj ? `Mon constat : <b>${sj.n.toLowerCase()}</b>. ${sj.c}${d ? ` Et tu as <b>${d}</b> révision${d > 1 ? 's' : ''} à faire.` : ''}` : 'Je note chaque erreur de tes parties, je te la repose après 1, 3, 7 puis 21 jours, et je te dis quoi travailler. Joue, je m’occupe du reste.', 'pense');
  on('ret', () => show('cours')); on('aide', lexique); on('k1', () => reviser(!d)); on('k2', () => travailler(top)); on('k3', () => lecon(...le)); on('k4', () => SEANCE.ecran());
  app.querySelectorAll('[data-dg]').forEach(b => b.onclick = () => travailler(b.dataset.dg)); if (window.APPAREILS) APPAREILS.brancher();
}
const conseil = () => Math.max(EMIN, Math.min(EMAX, Math.round((S.nivE || S.elo || 800) / 50) * 50));
/* Transfert : progression compressée en texte */
const GARDE = ['pe', 'pt', 'noms', 'ouv2', 'ch', 'tete', 'les', 'exam', 'pz', 'miss', 'best', 'ouv', 'fin', 'w', 'n', 'p', 'oeil', 'rev', 'fautes', 'acquis', 'hist', 'nivE', 'elo', 'look', 'ovc', 'ovs'];
const flux = async (u8, T) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new T('deflate-raw'))).arrayBuffer());
async function coder() { const o = {}; GARDE.forEach(k => o[k] = S[k]); let d = new TextEncoder().encode(JSON.stringify(o)), p = 'ECHECS0.'; if (window.CompressionStream) { d = await flux(d, CompressionStream); p = 'ECHECS1.'; } let s = ''; d.forEach(c => s += String.fromCharCode(c)); return p + btoa(s) + '.FIN'; }
async function decoder(t) { const m = t.replace(/\s/g, '').match(/ECHECS([01])\.([A-Za-z0-9+/=]+)\.FIN/); if (!m) throw 0; let d = Uint8Array.from(atob(m[2]), c => c.charCodeAt(0)); if (m[1] === '1') d = await flux(d, DecompressionStream); const o = JSON.parse(new TextDecoder().decode(d)); if (!o || typeof o.les !== 'object') throw 0; return o; }
function fusion(o) {
  for (const k of ['les', 'exam', 'pz', 'ouv', 'fin']) for (const x in o[k] || {}) S[k][x] = 1; for (const k of ['best', 'w', 'n', 'p', 'oeil', 'acquis']) S[k] = Math.max(+S[k] || 0, +o[k] || 0);
  S.miss = [...new Set([...S.miss, ...(o.miss || [])])]; for (const k in o.rev || {}) { const r = o.rev[k]; if (!S.rev[k] && r && (r.p ? PZI.has(r.p) : typeof r.f === 'string' && new Game(r.f).find(r.u) && SUJ[r.c])) S.rev[k] = r; }
  const cle = x => JSON.stringify(x), un = (a, b) => [...new Map([...a, ...b].map(x => [cle(x), x])).values()]; S.fautes = un(S.fautes, (o.fautes || []).filter(f => SUJ[f.c] && isFinite(f.w))).sort((a, b) => a.d - b.d).slice(-120);
  if (o.pe && isFinite(o.pe.r) && isFinite(o.pe.n) && (!S.pe || o.pe.n > S.pe.n)) S.pe = { r: Math.round(+o.pe.r), n: Math.round(+o.pe.n) }; for (const k in o.pt || {}) if (Object.values(THL).includes(k) && Array.isArray(o.pt[k]) && o.pt[k].every(isFinite) && (!(S.pt = S.pt || {})[k] || o.pt[k][1] > S.pt[k][1])) S.pt[k] = o.pt[k].slice(0, 2); for (const n in o.ouv2 || {}) if (OUV.some(x => x.n === n)) { S.ouv2 = S.ouv2 || {}; S.ouv2[n] = S.ouv2[n] || {}; for (const k in o.ouv2[n]) if (+k > 0) S.ouv2[n][+k] = 1; } S.ovc = [...new Set([...(S.ovc || []), ...(Array.isArray(o.ovc) ? o.ovc.filter(n => OUV.some(x => x.n === n)) : [])])]; for (const n in o.ovs || {}) { const x = o.ovs[n], y = (S.ovs = S.ovs || {})[n] || {}; if (x && OUV.some(q => q.n === n)) S.ovs[n] = { l: x.l || y.l ? 1 : 0, d: x.d || y.d ? 1 : 0, r: Math.max(+x.r || 0, +y.r || 0), j: Math.max(+x.j || 0, +y.j || 0), q: Math.max(+x.q || 0, +y.q || 0) }; } for (const k in o.ch || {}) if (typeof CHAMP !== 'undefined' && CHAMP.some(p => p.i === k) && +o.ch[k] > 0) { S.ch = S.ch || {}; S.ch[k] = Math.max(S.ch[k] || 0, Math.min(100, Math.round(+o.ch[k]))); } for (const k of ['niv', 'serie', 'cases', 'cav']) if (o.tete && +o.tete[k] > 0) { S.tete = S.tete || {}; S.tete[k] = Math.max(S.tete[k] || 0, +o.tete[k]); } if (Array.isArray(o.noms)) S.noms = [...new Set([...(S.noms || []), ...o.noms.filter(x => typeof x === 'string').map(x => x.slice(0, 40))])].slice(0, 6);
  const H = (o.hist || []).filter(h => isFinite(h.n) && isFinite(h.p)); if (H.length > S.hist.length) S.nivE = +o.nivE || S.nivE; S.hist = un(S.hist, H).sort((a, b) => a.d - b.d).slice(-200);
}

/* Plan de jeu lu dans la position */
function plan(g, c) {
  const b = g.b, R = [], sq = (f, r) => r * 16 + f, av = r => c > 0 ? r : 7 - r, P0 = [], own = [], opp = []; let mat = 0, dam = 0, tours = 0, cavs = 0, lourd = 0;
  for (let s = 0; s < 120; s++) { if (s & 136 || !b[s]) continue; const p = b[s] * c, a = Math.abs(p), sg = Math.sign(p); if (a < 6) mat += sg * PTS[a]; if (a > 1 && a < 6) lourd += PTS[a]; if (a === 5) dam++; if (p === 1) own.push(s); if (p === -1) opp.push(s); if (p === 4) tours++; if (p === 2) cavs++; if ((p === 2 || p === 3) && av(s >> 4) === 0) P0.push(s); }
  const k = g.k[c > 0 ? 0 : 1], ko = g.k[c > 0 ? 1 : 0], roque = g.c & (c > 0 ? 3 : 12), col = (l, f) => l.some(s => (s & 7) === f);
  if (g.full < 14 && P0.length > 1) R.push(`sortir tes pièces encore à la maison : ${liste(P0.slice(0, 3).map(s => LE[Math.abs(b[s])] + ' ' + name(s)))}`);
  if (g.full < 18 && roque && (k & 7) === 4) R.push('mettre ton roi à l’abri en roquant'); if (mat >= 3) R.push('échanger des pièces, car tu as l’avantage de matériel'); if (mat <= -3) R.push('garder les pièces et compliquer, car tu as moins de matériel');
  if (lourd > 24 && mat > -3) { let v = 0; for (let f = Math.max(0, (ko & 7) - 1); f <= Math.min(7, (ko & 7) + 1); f++) if (!opp.some(s => (s & 7) === f && Math.abs((s >> 4) - (ko >> 4)) < 3)) v++; if (v > 1 && g.full > 8) R.push(`attaquer le roi adverse en ${name(ko)}, qui manque de pions devant lui`); }
  if (tours) { let F = -1; for (const f of [4, 3, 2, 5, 1, 6, 0, 7]) if (!col(own, f) && ![...Array(8)].some((_, r) => b[sq(f, r)] === c * 4)) { if (F < 0 || col(opp, F) && !col(opp, f)) F = f; } if (F >= 0) R.push(`placer une tour sur la colonne ${'abcdefgh'[F]}, ${col(opp, F) ? 'à moitié ouverte' : 'ouverte'}`); }
  const pas = own.filter(s => !opp.some(o => Math.abs((o & 7) - (s & 7)) < 2 && av(o >> 4) > av(s >> 4))).sort((x, y) => av(y >> 4) - av(x >> 4)); if (pas.length && av(pas[0] >> 4) > 2) R.push(`faire avancer ton pion passé en ${name(pas[0])}, soutenu par une tour ou ton roi`);
  const iso = opp.find(s => !col(opp, (s & 7) - 1) && !col(opp, (s & 7) + 1) && av(s >> 4) < 6); if (iso !== undefined) R.push(`viser le pion isolé en ${name(iso)}`);
  if (cavs) for (const s of own) for (const d of [-1, 1]) { const q = s + 16 * c + d; if (q & 136 || b[q] || av(q >> 4) < 3 || av(q >> 4) > 5 || (q & 7) < 2 || (q & 7) > 5) continue; if (!opp.some(o => Math.abs((o & 7) - (q & 7)) === 1 && av(o >> 4) > av(q >> 4)) && !R.some(x => x.startsWith('installer'))) R.push(`installer un cavalier en ${name(q)}, où aucun pion ne pourra le chasser`); }
  if (!dam && lourd < 27) R.push('amener ton roi vers le centre, il devient une pièce d’attaque');
  const h = new Game(g.fen()); h.t = c; h.e = -1; const mob = {}; for (const m of h.gen()) mob[from(m)] = (mob[from(m)] || 0) + 1; let w = -1, wm = 4; for (let s = 0; s < 120; s++) if (!(s & 136)) { const p = b[s] * c; if ((p === 2 || p === 3) && !P0.includes(s) && (mob[s] || 0) < wm) { wm = mob[s] || 0; w = s; } } if (w >= 0 && g.full > 8) R.push(`améliorer ${LE[Math.abs(b[w])]} en ${name(w)}, ta pièce la moins active`);
  return R.slice(0, 2);
}

/* ---------- Finales ---------- */
const OBJ = { mat: 'Mater', gain: 'Gagner', nulle: 'Tenir la nulle' }, NIVF = ['', 'à savoir', 'moyen', 'avancé', 'difficile'];
function fin() {
  const G = ['Mats', 'Pions', 'Tours', 'Dames', 'Fous et cavaliers', 'Convertir'], D = { Mats: 'Mater le roi seul', Pions: 'Opposition, carré, percée', Tours: 'Lucena, Philidor, Vancura', Dames: 'Contre un pion, et le perpétuel', 'Fous et cavaliers': 'Bons coins, mauvais coins', Convertir: 'Gagner une position gagnée' }, k0 = G.find(k => FIN.some(f => f.g === k && !S.fin[f.t]));
  app.innerHTML = `<h1>Finales</h1><div class="prof" style="max-width:560px;margin:12px 0"></div>${G.map(k => { const l = FIN.filter(f => f.g === k).sort((a, b) => a.n - b.n); return `<details name="fin" ${k === k0 ? 'open' : ''}><summary><span><h3>${k}</h3><small>${D[k]}, ${l.filter(f => S.fin[f.t]).length} sur ${l.length}</small></span>${chev}</summary><div class="grille dans">${l.map(f => `<button class="${S.fin[f.t] ? 'fait' : ''}" data-f="${FIN.indexOf(f)}">${box(S.fin[f.t])}<span>${f.t}<small>${OBJ[f.o]}, ${NIVF[f.n]}</small></span></button>`).join('')}</div></details>`; }).join('')}`;
  prof('Ici, tu joues la finale jusqu’au bout et je défends de mon mieux. C’est là que se gagnent les demi-points.', 'joie');
  app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => finale(FIN[b.dataset.f]));
}
const methode = F => lecon({ id: '_f', t: F.t, fin: () => finale(F), l: [{ t: F.t, s: [{ x: `<b>La méthode.</b> ${F.x}`, f: F.d.f || F.f, d: F.d.l }] }] }, 0); // démonstration avant de jouer
const finale = F => partie({ start: F.f, u: [], c: F.c, elo: 2000, ev: {} }, F);

/* Ce que les autres fichiers de l'appli utilisent */
window.EIN = { outils: { diagnostic, calme: calme2, enPrise, attq, fuites, cloues, retourne, mobi, vise, ACC, PRINC, inventaire, total, enPoints, crayon, CRAY, figurine, flotter }, resteJour, $, app, esc, pick, S, save, auj, ic, bi, box, chev, I, mots, nc, prof, fenetre, lexique, ask, SFI, Board, suivre, ecran, on, later, coupsHTML, pos, lire, show, nav, mele, cap0, cap1, visionneuse, recite, raisons, liste, listeR, classe, perte, cote, preci, note, verdict, defauts, punition, approfondir, pasApas, pourquoiPas, conseil, force, bilanMat, famille, theorie, nomOuv, ouvDe, ouvD, numero, plan, partie, niveau, AV, CRIT, DIT, BIEN, NON, FINI, PTS, LE, NOM, PZ, PZI, nivPb, monNiv, majNiv, chipsPb, wirePb, pb, cases, coupVu, noterFaute, noterPb, reviser, lecon, sujet, attendre: ms => new Promise(r => setTimeout(r, ms)), fauteDe, SUJ, JOUR, dateFr, coach, travailler, bandeau, detailPieces, get vue() { return vue; }, coder, decoder, fusion, NEUF, habiller: () => appliquer(S.look), get tab() { return tab; }, get sub() { return sub; }, set sub(x) { sub = x; }, set tab(x) { tab = x; } };
}
