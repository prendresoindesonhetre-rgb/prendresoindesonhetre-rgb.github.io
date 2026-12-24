/* « La méthode », à portée de main du début à la fin d'un exercice, même au milieu, même après une erreur. On la lit, puis on revient exactement où l'on en était.
   Un problème : quatre regards, toujours dans le même ordre, sur la position du moment ; jamais la réponse. Une finale : l'exemple expliqué, coup par coup. Une leçon : sa consigne */
window.METHODE = (() => {
const { $, S, PRINC, mots, nc, cap0, liste, pos, dessine } = { ...EIN, PRINC: EIN.outils.PRINC }, { enPrise, fuites } = EIN.outils, { Game, from, to, name, flag, sqOf } = Chess;
const LE = ['', 'son pion', 'son cavalier', 'son fou', 'sa tour', 'sa dame', 'son roi'], PTS = [0, 1, 3, 3, 5, 9, 0], combien = (n, f) => `${['', f ? 'Une seule' : 'Un seul', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf'][n] || n} possible${n > 1 ? 's' : ''}`;
const ouvrir = (B, fen, K, c, fin = 'J’ai compris') => SUITE.cartes(B, fen, K, { c, fin, passer: fin });
/* k : le type du problème ; th : son motif ; c : mon camp */
function regards(g, z, c) {
  const M = g.moves(), rs = g.k[c > 0 ? 1 : 0], E = M.filter(m => { const h = new Game(g.fen()); h.make(h.find(g.uci(m))); return h.check(); }), P = M.filter(m => g.b[to(m)] || flag(m) === 1).sort((a, b) => PTS[Math.abs(g.b[to(b)])] - PTS[Math.abs(g.b[to(a)])]), K = [], fl = (L, t) => L.slice(0, 9).map(m => [from(m), to(m), 1, 0, t]), pose = L => [...new Map(L.map(m => [from(m) * 128 + to(m), m])).values()];
  const e = pose(E), p = pose(P), libres = fuites(g, -c).libre || [], mat = z.k && z.k[0] === 'm';
  if (z.k === 'd') { // une défense : d'abord ce qu'il menace
    const d = []; for (let s = 0; s < 120; s++) if (!(s & 136) && g.b[s] * c > 0 && Math.abs(g.b[s]) < 6 && enPrise(g, s)) d.push(s);
    K.push({ n: 'Menace', t: `<b>1. Que menace-t-il ?</b> ${d.length ? `Regarde tes pièces entourées : elles sont en danger.` : 'Rien n’est à prendre tout de suite. Imagine que tu passes ton tour : que ferait-il ?'}`, s: { o: d.map(s => [s, 1]), f: [], x: [], q: [] } });
  }
  K.push({ n: 'Échecs', t: `<b>${K.length + 1}. Tes échecs.</b> ${e.length ? `${combien(e.length)} : ${e.length > 1 ? 'suis les flèches' : 'suis la flèche'}. ${e.length > 1 ? 'Pour chacun, demande-toi' : 'Demande-toi'} : où va son roi ?` : 'Aucun ici. On passe au regard suivant.'}`, s: { o: [[rs, -1]], f: fl(e, 'coup'), x: [], q: [] } });
  if (mat) K.push({ n: 'Son roi', t: `<b>${K.length + 1}. Son roi.</b> ${libres.length ? `Il peut encore aller en ${liste(libres)}. Un mat, c’est un échec, et plus aucune de ces cases.` : 'Il n’a déjà plus aucune case libre ! Il suffit d’un échec qu’on ne peut ni prendre, ni bloquer.'}`, s: { o: [[rs, -1]], f: [], x: [], q: libres.map(s => [sqOf(s), -1]) } });
  K.push({ n: 'Prises', t: `<b>${K.length + 1}. Tes prises.</b> ${p.length ? `${combien(p.length, 1)}. ${p.length > 1 ? 'Regarde-les toutes, même celles qui ont l’air de perdre une pièce.' : 'Que se passe-t-il juste après ?'}` : 'Aucune prise ici.'}`, s: { o: [], f: fl(p, 'att'), x: [], q: [] } });
  if (!mat) { const f = []; for (let s = 0; s < 120; s++) if (!(s & 136) && g.b[s] * c < 0 && Math.abs(g.b[s]) < 6 && Math.abs(g.b[s]) > 1 && !g.att(s, -c)) f.push(s); K.push({ n: 'Fragile', t: `<b>${K.length + 1}. Ce qui est fragile chez lui.</b> ${f.length ? `${cap0(liste(f.slice(0, 4).map(s => LE[Math.abs(g.b[s])] + ' ' + name(s))))} : personne ne ${f.length > 1 ? 'les' : Math.abs(g.b[f[0]]) > 3 ? 'la' : 'le'} protège. ` : 'Toutes ses pièces sont protégées. '}${libres.length < 2 ? 'Et son roi n’a presque plus de cases.' : 'Cherche le coup qui en vise deux à la fois.'}`, s: { o: [...f.map(s => [s, -1]), ...(libres.length < 2 ? [[rs, -1]] : [])], f: [], x: [], q: [] } }); }
  const t = z.k === 'd' ? 'parade' : mat ? PRINC[z.th] ? z.th : 'mat' : z.th, x = PRINC[t]; K.push({ n: 'L’idée', t: x ? `<b>${K.length + 1}. L’idée à chercher : ${x.t.charAt(0).toLowerCase() + x.t.slice(1)}.</b> ${x.d.split(/(?<=\.) /)[0]}<br><b>Comment la trouver :</b> ${x.r}` : `<b>${K.length + 1}. L’idée à chercher.</b> Un coup qui fait deux choses à la fois : une menace, et une autre. Il ne pourra parer qu’une des deux.`, s: null, h: 'joie' });
  return K;
}
const probleme = (B, g, z, c) => ouvrir(B, g.fen(), regards(g, z, c), c, 'Je cherche');
/* La démonstration d'une finale : les coups sans commentaire défilent avec le suivant */
function finale(B, F, c) {
  const f = F.d && F.d.f || F.f, K = [{ n: 'But', t: `<b>La méthode.</b> ${F.x}${F.d ? '<br>Regarde-la sur un exemple.' : ''}`, u: [], s: null }]; if (F.d) { const h = new Game(f), camp = h.t; let U = [], n = 0; for (const [u, t] of F.d.l) { const m = h.find(u); if (!m) break; const g0 = new Game(h.fen()), nom = LECON.enMots(g0, g0.find(u)); h.make(m); U = [...U, u]; if (t) K.push({ n: String(++n), t: `<b>${cap0(nom)}.</b> ${t}`, u: U, s: dessine(g0, g0.find(u), t, camp) || null }); } K[K.length - 1].h = 'joie'; }
  ouvrir(B, f, K, c, 'Je reprends');
}
const lecon = (B, f, t, s, c) => ouvrir(B, f, [{ n: 'Consigne', t, s }], c, 'Je continue');
return { probleme, finale, lecon, regards };
})();
