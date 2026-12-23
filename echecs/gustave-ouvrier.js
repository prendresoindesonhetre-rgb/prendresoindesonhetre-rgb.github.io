/* La voix d'Einstein, dans l'ombre : trois ouvriers à la chaîne. « parole » choisit les sons d'après le texte, « bas » puis « haut » en font une voix.
   Le calcul est dans gustave.wasm. Modèle : Pocket TTS, de Kyutai (CC BY 4.0), arrondi pour tourner ici. */
'use strict';
let x, role, port, n0 = 0; const F = () => new Float32Array(x.memory.buffer), dire = m => postMessage(m), pause = new MessageChannel();
const aligne = (a, b) => { new Uint8Array(x.memory.buffer).set(a, b); return b + a.length; };

async function charger(d) { // les morceaux gardés sur l'appareil vont dans la mémoire du calcul
  x = (await WebAssembly.instantiate(d.module, { m: { cos: Math.cos, sin: Math.sin, exp: Math.exp } })).exports; const p = x.prendre(d.taille + 64), c = await caches.open(d.boite); let q = p;
  for (const u of d.morceaux) { const r = await c.match(u); if (!r) throw Error('manque ' + u); q = aligne(new Uint8Array(await r.arrayBuffer()), q); }
  const lu = role === 'parole' ? x.lm_pret(p) : x.mimi_pret(p, role === 'bas' ? 1 : 2); if (q - p !== d.taille || (role === 'bas' ? lu < d.taille / 2 : lu !== d.taille)) throw Error('voix abîmée');
}

/* ---------- 1. La parole ---------- */
let M, PJ, PZ, PN, PO; const file = []; let en = null, tourne = 0;
class Mots { // un mot → ses morceaux connus, au meilleur découpage
  constructor(d) { this.id = new Map(d.m.map((m, i) => [m, i])); this.n = d.n; this.l = Math.max(...d.m.map(m => [...m].length)); this.bas = Math.min(...d.n) - 10; this.su = new Map(); }
  mot(w) {
    if (this.su.has(w)) return this.su.get(w); const c = [...w], N = c.length, S = new Array(N + 1).fill(-Infinity), P = new Array(N + 1); S[0] = 0;
    for (let i = 0; i < N; i++) { let s = '', un = false; for (let j = i; j < N && j - i < this.l; j++) { s += c[j]; const k = this.id.get(s); if (k === undefined || k < 260) continue; if (j === i) un = true; const v = S[i] + this.n[k]; if (v > S[j + 1]) { S[j + 1] = v; P[j + 1] = [i, k]; } } if (!un) { const v = S[i] + this.bas; if (v > S[i + 1]) { S[i + 1] = v; P[i + 1] = [i, -1]; } } }
    const R = []; for (let j = N; j > 0; j = P[j][0]) { const [i, k] = P[j]; if (k >= 0) R.unshift(k); else R.unshift(...[...new TextEncoder().encode(c[i])].map(b => 4 + b)); } this.su.set(w, R); return R;
  }
  jetons(t) { return t.replace(/ /g, '▁').replace(/^(?!▁)/, '▁').split(/(?=▁)/).flatMap(w => this.mot(w)); }
}
const MAX = 50, bout = t => { t = t.trim(); if (!/[.!?]$/.test(t)) t = t.replace(/[\s,]+$/, '') + '.'; return t.charAt(0).toUpperCase() + t.slice(1); };
function decouper(t) { // des phrases entières, 50 jetons au plus ; la première seule, pour commencer vite
  const L = [], N = s => M.jetons(s).length, long = s => { if (N(s) <= MAX) return [s]; for (const r of [/(?<=,)\s+/, /\s+(?=(?:et|mais|car|puis|ou|donc|parce que|pour|qui|que|quand|si) )/, /\s+/]) { const P = s.split(r); if (P.length < 2) continue; const R = []; for (const p of P) { const k = R.length - 1; if (k >= 0 && N(R[k] + ' ' + p) <= MAX) R[k] += ' ' + p; else R.push(p); } if (R.length > 1 && R.every(p => N(p) <= MAX)) return R; } return [s]; };
  for (const p of t.split(/(?<=[.!?])\s+/).filter(p => /[\wÀ-ÿ]/.test(p)).flatMap(long)) { const k = L.length - 1, m = k < 0 ? 99 : N(L[k] + ' ' + p); if (k >= 0 && (N(L[k]) < 9 || k > 0) && m <= MAX) L[k] += ' ' + p; else L.push(p); } return L.map(bout);
}
const graine = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); return h >>> 0; }; // la même phrase est toujours dite pareil
function* morceau({ n, t, J, g, temp, pas, m }) {
  const mots = t.split(/\s+/).length, max = Math.ceil((J.length / 3 + 2) * 12.5), apres = mots <= 4 ? 5 : 3, sd = Math.sqrt(temp);
  const al = () => { g = g + 0x6D2B79F5 | 0; let t = Math.imul(g ^ g >>> 15, 1 | g); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }, hasard = () => sd * Math.sqrt(-2 * Math.log(1 - al())) * Math.cos(6.283185307179586 * al());
  x.lm_debut(); for (let i = 0; i < J.length; i += 16) { const T = J.slice(i, i + 16); new Int32Array(x.memory.buffer).set(T, PJ >> 2); if (!x.lm_texte(PJ, T.length)) return; yield; }
  let fin = -1, z = null; port.postMessage({ n, debut: 1, m });
  for (let i = 0; i < max; i++) {
    const f = F(); for (let j = 0; j < 32; j++) f[(PN >> 2) + j] = hasard(); if (z) f.set(z, PZ >> 2); const e = x.lm_pas(z ? PZ : 0, PN, pas, PO);
    if (e > -4 && fin < 0 && i >= 6) fin = i; if (fin >= 0 && i >= fin + apres) break; z = F().slice(PO >> 2, (PO >> 2) + 32); port.postMessage({ n, z }); yield;
  }
}
function pasSuivant() { // un petit pas, puis on écoute si l'on nous demande de nous taire
  if (en && en.n < n0) en = null; while (!en && file.length) { const a = file.shift(); if (a.n >= n0) en = { ...a, it: a.fin ? null : morceau(a) }; }
  if (!en) { tourne = 0; return; } if (!en.it) { port.postMessage({ n: en.n, fin: 1 }); en = null; } else if (en.it.next().done) { port.postMessage({ n: en.n, bout: 1 }); en = null; } pause.port2.postMessage(0);
}
function parler(d) { // d : { n, L: [[texte, numéro]…], temp, pas, fois } ; le numéro revient au moment où ce texte se fait entendre
  const L = d.L.flatMap(([x, m]) => decouper(x).map((t, i) => ({ n: d.n, t, m: i ? -1 : m, J: M.jetons(t), g: graine(t) + (d.fois || 0) * 7919 >>> 0, temp: d.temp, pas: d.pas }))); for (let i = file.length - 1; i >= 0; i--) if (file[i].fin && file[i].n === d.n) file.splice(i, 1);
  port.postMessage({ n: d.n, prevu: L.reduce((s, a) => s + 9.5 + a.J.length * 1.63, 0), t0: d.t0 }); file.push(...L, { n: d.n, fin: 1 }); if (!tourne) { tourne = 1; pause.port2.postMessage(0); }
}

/* ---------- 2. Le son ---------- */
let QZ, QT, QS, sortie, vite = 1.5, D = null; const FORT = 2.3;
function etireur(v) { // plus lent sans changer la voix : on répète de tout petits bouts, là où ils se ressemblent
  const H = 360, W = 720, C = 200, S = Math.round(H * v), f = Float32Array.from({ length: W }, (_, i) => .5 - .5 * Math.cos(2 * Math.PI * i / W)); let e = new Float32Array(0), p = 0, q = null, o = new Float32Array(W);
  return (a, fin) => {
    const E = new Float32Array(e.length + a.length + (fin ? W * 2 : 0)); E.set(e); E.set(a, e.length); e = E; const R = [];
    while (p + W + C + H < e.length) {
      let b = p; if (q !== null) { let m = -1e9; const c = q + H; for (let d = Math.max(0, p - C); d <= p + C; d += 2) { let s = 0, u = 1e-6; for (let i = 0; i < H; i += 3) { s += e[c + i] * e[d + i]; u += e[d + i] * e[d + i]; } s /= Math.sqrt(u); if (s > m) { m = s; b = d; } } }
      for (let i = 0; i < W; i++) o[i] += e[b + i] * f[i]; R.push(o.slice(0, H)); o.copyWithin(0, H); o.fill(0, H); q = b; p += S;
    }
    const k = Math.max(0, Math.min(p - C, q === null ? 0 : q)); if (k > 24000) { e = e.slice(k); p -= k; q -= k; } const r = new Float32Array(R.length * H); R.forEach((a, i) => r.set(a, i * H)); return r;
  };
}
const neuf = n => ({ n, g: 0, prevu: 0, t: 0, faits: 0, calme: [], parti: 0, lance: 0, et: null, m: -1 });
function envoyer(a) { if (!a.length) return; D.g += a.length; const q = { n: D.n, a }; if (D.m >= 0) { q.m = D.m; D.m = -1; } sortie.postMessage(q, [a.buffer]); }
function pousser(a, fin) { if (D.et) a = D.et(a, fin); envoyer(a); }
function trier(a) { // coupe les blancs du début et de la fin de chaque phrase, garde ceux du milieu
  let m = 0; for (let i = 0; i < a.length; i++) { const v = Math.abs(a[i]); if (v > m) m = v; } const muet = m < .003; for (let i = 0; i < a.length; i++) { let v = a[i] * FORT; if (v > .7) v = .7 + .28 * Math.tanh((v - .7) / .28); else if (v < -.7) v = -.7 + .28 * Math.tanh((v + .7) / .28); a[i] = v; }
  if (!D.parti) { if (muet) { D.calme = [a]; return; } D.parti = 1; const c = D.calme[0]; D.calme = []; if (c) pousser(monte(c)); else monte(a); return pousser(a); }
  if (muet) { D.calme.push(a); return; } D.calme.forEach(c => pousser(c)); D.calme = []; pousser(a);
}
const monte = a => { for (let i = 0; i < 120 && i < a.length; i++) a[i] *= i / 120; return a; };
function finMorceau() { const c = D.calme.slice(0, 3); D.calme = []; if (D.parti) c.forEach(a => pousser(a)); D.parti = 0; }
function pret() { // assez d'avance pour ne pas s'arrêter en route ?
  if (D.lance) return; const k = D.et ? 1.2 : 1, s = D.g / 24000, tot = Math.max(s, D.prevu * .088 * k), v = Math.min(vite, D.faits > 1 ? (D.faits - 1) * 80 / Math.max(1, Date.now() - D.t1) : 9) * k; if (s >= Math.max(0, 1 - v * .92) * tot + (v > 2 ? .16 : .4) || (s > 3 && Date.now() - D.t > 9000)) { // jamais plus de 9 secondes de silence, quitte à souffler entre deux phrases
    D.lance = 1; sortie.postMessage({ n: D.n, joue: 1 }); }
}
function relais(d) { // « bas » : la moitié grave du travail, puis on passe la suite
  if (d.n < n0) return; if (d.debut) x.mimi_debut(); if (!d.z) return sortie.postMessage(d); F().set(d.z, QZ >> 2); x.mimi_bas(QZ, QT); const t = F().slice(QT >> 2, (QT >> 2) + 8192); sortie.postMessage({ n: d.n, t }, [t.buffer]);
}
function recu(d) {
  if (d.n < n0) return; if (!D || D.n !== d.n) { D = neuf(d.n); D.et = lent < 1 ? etireur(lent) : null; }
  if (d.prevu !== undefined) { D.g = D.lance = 0; D.prevu = d.prevu; D.t = D.t || Date.now(); return; } // un texte de plus
  if (d.debut) { x.mimi_debut(); if (d.m >= 0) D.m = d.m; return; }
  if (d.t) { F().set(d.t, QT >> 2); x.mimi_haut(QT, QS); if (!D.faits++) D.t1 = Date.now(); trier(F().slice(QS >> 2, (QS >> 2) + 1920)); return pret(); }
  if (d.bout) { finMorceau(); return pret(); }
  if (d.fin) { if (D.et) envoyer(D.et(new Float32Array(0), 1)); sortie.postMessage({ n: D.n, fin: 1 }); const s = (Date.now() - D.t) / 1000; if (D.faits > 20 && s > 0) { const v = D.faits * .08 / s; vite += (v - vite) * (v < vite ? .8 : .4); dire({ vite }); } D.t = D.faits = 0; }
}
let lent = 1;

onmessage = async ({ data: d }) => {
  try {
    if (d.role) {
      role = d.role; port = d.port; await charger(d);
      if (role === 'parole') { M = new Mots(d.mots); PJ = x.prendre(1024); PZ = x.prendre(128); PN = x.prendre(128); PO = x.prendre(128); pause.port1.onmessage = pasSuivant; }
      else { const f = role === 'bas' ? relais : recu; QZ = x.prendre(128); QT = x.prendre(32768); QS = x.prendre(7680); sortie = d.sortie; vite = d.vite || vite; port.onmessage = e => { try { f(e.data); } catch (r) { dire({ erreur: String(r) }); } }; }
      return dire({ pret: 1 });
    }
    if (d.stop) { n0 = d.stop; if (en && en.n < n0) en = null; return; } if (d.lent) { lent = d.lent; return; } if (d.L) parler(d);
  } catch (e) { dire({ erreur: String(e && e.message || e) }); }
};
