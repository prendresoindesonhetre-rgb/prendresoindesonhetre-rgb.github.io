/* Règles d'échecs + moteur de recherche. Utilisé par la page, par un Worker et par les tests Node.
   Échiquier 0x88 : case = rangée*16 + colonne. Pièces 1..6 = P C F T D R, négatif = noirs. */
(function (root) {
'use strict';
const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6;
const LET = ' pnbrqk';
const DN = [-33, -31, -18, -14, 14, 18, 31, 33], DB = [-17, -15, 15, 17], DR = [-16, -1, 1, 16], DK = DB.concat(DR);
const DIRS = [null, null, DN, DB, DR, DK, DK];
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const name = s => 'abcdefgh'[s & 7] + ((s >> 4) + 1);
const sqOf = n => (n.charCodeAt(1) - 49) * 16 + n.charCodeAt(0) - 97;
/* coup : from | to<<7 | promo<<14 | flag<<17 (1 = en passant, 2 = roque, 3 = double pas) */
const from = m => m & 127, to = m => (m >> 7) & 127, promo = m => (m >> 14) & 7, flag = m => (m >> 17) & 3;
const mk = (f, t, p, g) => f | (t << 7) | (p << 14) | (g << 17);

let seed = 20261221;
const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed | 0; };
const Z = [], ZL = [];
for (let i = 0; i < 13; i++) { Z.push(Int32Array.from({ length: 128 }, rnd)); ZL.push(Int32Array.from({ length: 128 }, rnd)); }
const ZT = rnd(), ZTL = rnd(), ZC = Int32Array.from({ length: 16 }, rnd), ZCL = Int32Array.from({ length: 16 }, rnd);
const ZE = Int32Array.from({ length: 128 }, rnd), ZEL = Int32Array.from({ length: 128 }, rnd);
const CR = new Uint8Array(128).fill(15); CR[0] = 13; CR[4] = 12; CR[7] = 14; CR[112] = 7; CR[116] = 3; CR[119] = 11;

class Game {
  constructor(fen) { this.load(fen || START); }
  load(fen) {
    const a = fen.trim().split(/\s+/);
    this.b = new Int8Array(128); this.k = [0, 0]; this.h = 0; this.l = 0; this.st = [];
    a[0].split('/').forEach((row, i) => {
      let f = 0;
      for (const c of row) {
        if (c >= '1' && c <= '8') f += +c;
        else { const t = LET.indexOf(c.toLowerCase()), s = (7 - i) * 16 + f++; this.b[s] = c === c.toLowerCase() ? -t : t; if (t === K) this.k[c === 'K' ? 0 : 1] = s; }
      }
    });
    this.t = a[1] === 'b' ? -1 : 1; this.c = 0;
    for (const c of a[2] || '-') this.c |= { K: 1, Q: 2, k: 4, q: 8 }[c] || 0;
    this.e = a[3] && a[3] !== '-' ? sqOf(a[3]) : -1;
    this.half = +a[4] || 0; this.full = +a[5] || 1;
    for (let s = 0; s < 128; s++) if (!(s & 136) && this.b[s]) this.x(this.b[s], s);
    if (this.t < 0) { this.h ^= ZT; this.l ^= ZTL; }
    this.h ^= ZC[this.c]; this.l ^= ZCL[this.c];
    if (this.e >= 0) { this.h ^= ZE[this.e]; this.l ^= ZEL[this.e]; }
    return this;
  }
  x(p, s) { this.h ^= Z[p + 6][s]; this.l ^= ZL[p + 6][s]; }
  fen() {
    let o = '';
    for (let r = 7; r >= 0; r--) {
      let e = 0;
      for (let f = 0; f < 8; f++) { const p = this.b[r * 16 + f]; if (!p) e++; else { if (e) o += e; e = 0; const c = LET[Math.abs(p)]; o += p > 0 ? c.toUpperCase() : c; } }
      if (e) o += e; if (r) o += '/';
    }
    const c = (this.c & 1 ? 'K' : '') + (this.c & 2 ? 'Q' : '') + (this.c & 4 ? 'k' : '') + (this.c & 8 ? 'q' : '');
    return `${o} ${this.t > 0 ? 'w' : 'b'} ${c || '-'} ${this.e >= 0 ? name(this.e) : '-'} ${this.half} ${this.full}`;
  }
  att(s, side) { // la case s est-elle attaquée par le camp side ?
    const b = this.b;
    for (const d of side > 0 ? [-15, -17] : [15, 17]) { const q = s + d; if (!(q & 136) && b[q] === side * P) return true; }
    for (let i = 0; i < 8; i++) { let q = s + DN[i]; if (!(q & 136) && b[q] === side * N) return true; q = s + DK[i]; if (!(q & 136) && b[q] === side * K) return true; }
    for (let i = 0; i < 8; i++) {
      const d = DK[i], z = i < 4 ? B : R;
      for (let q = s + d; !(q & 136); q += d) { const p = b[q]; if (p) { if (p === side * z || p === side * Q) return true; break; } }
    }
    return false;
  }
  check() { return this.att(this.k[this.t > 0 ? 0 : 1], -this.t); }
  gen(caps) { // coups pseudo-légaux
    const o = [], b = this.b, t = this.t;
    for (let s = 0; s < 120; s++) {
      if (s & 136) { s += 7; continue; }
      const p = b[s] * t; if (p <= 0) continue;
      if (p === P) {
        const d = 16 * t, r = s >> 4, last = r === (t > 0 ? 6 : 1);
        const add = (q, g) => { if (last) { o.push(mk(s, q, Q, 0)); if (!caps) o.push(mk(s, q, N, 0), mk(s, q, R, 0), mk(s, q, B, 0)); } else o.push(mk(s, q, 0, g)); };
        if (!b[s + d] && (!caps || last)) { add(s + d, 0); if (r === (t > 0 ? 1 : 6) && !b[s + 2 * d]) add(s + 2 * d, 3); }
        for (const e of [d - 1, d + 1]) { const q = s + e; if (q & 136) continue; if (b[q] * t < 0) add(q, 0); else if (q === this.e) add(q, 1); }
      } else {
        const ds = DIRS[p], slide = p > N && p < K;
        for (let i = 0; i < ds.length; i++) for (let q = s + ds[i]; !(q & 136); q += ds[i]) {
          const v = b[q] * t; if (v > 0) break;
          if (v < 0 || !caps) o.push(mk(s, q, 0, 0));
          if (v < 0 || !slide) break;
        }
        if (p === K && !caps) {
          const kr = t > 0 ? 1 : 4, qr = t > 0 ? 2 : 8;
          if (this.c & (kr | qr) && !this.att(s, -t)) {
            if (this.c & kr && !b[s + 1] && !b[s + 2] && !this.att(s + 1, -t)) o.push(mk(s, s + 2, 0, 2));
            if (this.c & qr && !b[s - 1] && !b[s - 2] && !b[s - 3] && !this.att(s - 1, -t)) o.push(mk(s, s - 2, 0, 2));
          }
        }
      }
    }
    return o;
  }
  make(m) { // renvoie false (et annule) si le roi reste en prise
    const f = from(m), q = to(m), g = flag(m), b = this.b, t = this.t, p = b[f];
    let cs = q, cap = b[q]; if (g === 1) { cs = q - 16 * t; cap = b[cs]; }
    this.st.push([m, cap, this.c, this.e, this.half, this.h, this.l]);
    if (cap) { this.x(cap, cs); b[cs] = 0; }
    this.x(p, f); b[f] = 0; const np = promo(m) ? promo(m) * t : p; b[q] = np; this.x(np, q);
    if (p === K * t) {
      this.k[t > 0 ? 0 : 1] = q;
      if (g === 2) { const [a, z] = q > f ? [f + 3, f + 1] : [f - 4, f - 1]; b[z] = b[a]; b[a] = 0; this.x(R * t, a); this.x(R * t, z); }
    }
    this.h ^= ZC[this.c]; this.l ^= ZCL[this.c]; this.c &= CR[f] & CR[q]; this.h ^= ZC[this.c]; this.l ^= ZCL[this.c];
    if (this.e >= 0) { this.h ^= ZE[this.e]; this.l ^= ZEL[this.e]; }
    this.e = -1;
    if (g === 3 && (b[q + 1] === -t * P && !((q + 1) & 136) || b[q - 1] === -t * P && !((q - 1) & 136))) { this.e = f + 16 * t; this.h ^= ZE[this.e]; this.l ^= ZEL[this.e]; }
    this.half = cap || p === P * t ? 0 : this.half + 1; if (t < 0) this.full++;
    this.t = -t; this.h ^= ZT; this.l ^= ZTL;
    if (this.att(this.k[t > 0 ? 0 : 1], -t)) { this.undo(); return false; }
    return true;
  }
  undo() {
    const u = this.st.pop(); if (!u) return 0;
    const m = u[0], f = from(m), q = to(m), g = flag(m), b = this.b, t = this.t = -this.t;
    const p = promo(m) ? P * t : b[q]; b[f] = p; b[q] = 0; if (u[1]) b[g === 1 ? q - 16 * t : q] = u[1];
    if (p === K * t) { this.k[t > 0 ? 0 : 1] = f; if (g === 2) { const [a, z] = q > f ? [f + 3, f + 1] : [f - 4, f - 1]; b[a] = b[z]; b[z] = 0; } }
    this.c = u[2]; this.e = u[3]; this.half = u[4]; this.h = u[5]; this.l = u[6]; if (t < 0) this.full--;
    return m;
  }
  moves() { return this.gen().filter(m => this.make(m) && (this.undo(), true)); }
  uci(m) { return name(from(m)) + name(to(m)) + (promo(m) ? LET[promo(m)] : ''); }
  find(u) { return this.moves().find(m => this.uci(m) === u) || 0; }
  san(m, fr) {
    const L = fr ? ' PCFTDR' : ' PNBRQK', p = Math.abs(this.b[from(m)]), cap = this.b[to(m)] || flag(m) === 1;
    let s;
    if (flag(m) === 2) s = to(m) > from(m) ? 'O-O' : 'O-O-O';
    else if (p === P) s = (cap ? name(from(m))[0] + 'x' : '') + name(to(m)) + (promo(m) ? '=' + L[promo(m)] : '');
    else {
      const same = this.moves().filter(x => x !== m && to(x) === to(m) && this.b[from(x)] === this.b[from(m)]), n = name(from(m));
      let d = ''; if (same.length) d = !same.some(x => (from(x) & 7) === (from(m) & 7)) ? n[0] : !same.some(x => from(x) >> 4 === from(m) >> 4) ? n[1] : n;
      s = L[p] + d + (cap ? 'x' : '') + name(to(m));
    }
    this.make(m); if (this.check()) s += this.moves().length ? '+' : '#'; this.undo(); return s;
  }
  fromSan(s) { const c = x => x.replace(/[+#!?x=]/g, ''); const w = c(s); return this.moves().find(m => c(this.san(m)) === w) || 0; }
  reps() { let n = 1; const S = this.st; for (let i = S.length - 2; i >= 0 && i >= S.length - this.half; i -= 2) if (S[i][5] === this.h && S[i][6] === this.l) n++; return n; }
  poor() { // matériel insuffisant pour mater
    let n = 0; for (let s = 0; s < 120; s++) if (!(s & 136)) { const p = Math.abs(this.b[s]); if (p === P || p === R || p === Q) return false; if (p === N || p === B) n++; }
    return n < 2;
  }
  over() { // null | 'mat' | 'pat' | 'materiel' | 'repetition' | '50'
    if (!this.moves().length) return this.check() ? 'mat' : 'pat';
    if (this.poor()) return 'materiel'; if (this.reps() >= 3) return 'repetition'; if (this.half >= 100) return '50';
    return null;
  }
}

/* ---------- Évaluation ---------- */
const VAL = [0, 100, 325, 335, 500, 975, 0];
const T = [null,
 [0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,27,27,10,5,5, 0,0,5,24,24,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-24,-24,10,10,5, 0,0,0,0,0,0,0,0],
 [-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30, -30,5,15,20,20,15,5,-30, -30,0,15,20,20,15,0,-30, -30,5,12,15,15,12,5,-30, -40,-20,0,5,5,0,-20,-40, -50,-35,-30,-30,-30,-30,-35,-50],
 [-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10, -10,5,5,10,10,5,5,-10, -10,0,12,10,10,12,0,-10, -10,10,10,10,10,10,10,-10, -10,8,0,2,2,0,8,-10, -20,-10,-12,-10,-10,-12,-10,-20],
 [0,0,0,0,0,0,0,0, 8,12,12,12,12,12,12,8, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,3,8,8,5,0,0],
 [-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10, -5,0,5,5,5,5,0,-5, 0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10, -20,-10,-10,-3,-5,-10,-10,-20],
 [-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10, 15,15,-5,-10,-10,-5,15,15, 15,30,15,-5,0,-5,33,15]];
const PASS = [0, 5, 10, 20, 40, 75, 130, 0], cen = s => { const f = s & 7, r = s >> 4; return Math.max(3 - f, f - 4) + Math.max(3 - r, r - 4); };
const wp = new Int8Array(10), bp = new Int8Array(10), wm = new Int8Array(10), bm = new Int8Array(10);
function evalu(g) {
  const b = g.b; let mg = 0, ph = 0, np = 0, wb = 0, bb = 0, wmat = 0, bmat = 0, eg = 0;
  wp.fill(0); bp.fill(0); wm.fill(9); bm.fill(-1);
  for (let s = 0; s < 120; s++) { if (s & 136) { s += 7; continue; } const p = b[s], f = (s & 7) + 1, r = s >> 4; if (p === P) { wp[f]++; if (r < wm[f]) wm[f] = r; np++; } else if (p === -P) { bp[f]++; if (r > bm[f]) bm[f] = r; np++; } }
  for (let s = 0; s < 120; s++) {
    if (s & 136) { s += 7; continue; }
    const p = b[s]; if (!p) continue;
    const w = p > 0, a = w ? p : -p, sg = w ? 1 : -1, f = (s & 7) + 1, r = s >> 4, i = w ? (7 - r) * 8 + f - 1 : r * 8 + f - 1;
    if (a === K) { mg += sg * T[6][i]; eg += sg * (30 - 12 * cen(s)); continue; }
    if (a === P) {
      const own = w ? wp : bp, opm = w ? bm : wm; let v = 100, e = 105;
      if (own[f] > 1) { v -= 9; e -= 14; } if (!own[f - 1] && !own[f + 1]) { v -= 12; e -= 12; }
      const free = w ? bm[f] <= r && bm[f - 1] <= r && bm[f + 1] <= r : wm[f] >= r && wm[f - 1] >= r && wm[f + 1] >= r;
      const adv = w ? r : 7 - r; if (free) { v += PASS[adv] / 2; e += PASS[adv] * 1.3; }
      mg += sg * (v + T[1][i]); eg += sg * (e + adv * 4);
    } else {
      let v = VAL[a] + T[a][i], mob = 0; if (w) wmat += VAL[a]; else bmat += VAL[a];
      ph += a === Q ? 4 : a === R ? 2 : 1;
      if (a === B) { if (w) wb++; else bb++; }
      if (a === B || a === R) { const ds = DIRS[a]; for (let j = 0; j < 4; j++) for (let q = s + ds[j]; !(q & 136); q += ds[j]) { mob++; if (b[q]) break; } v += (mob - 6) * (a === B ? 4 : 2.5); }
      if (a === R) { if (!(w ? wp : bp)[f]) v += (w ? bp : wp)[f] ? 9 : 20; if (r === (w ? 6 : 1)) v += 18; }
      mg += sg * v; eg += sg * v;
    }
  }
  const pair = (wb > 1 ? 35 : 0) - (bb > 1 ? 35 : 0); mg += pair; eg += pair;
  if (ph > 8) for (const w of [1, -1]) { // abri du roi
    const k = g.k[w > 0 ? 0 : 1], f = (k & 7) + 1, r = k >> 4; let d = 0;
    if (f < 4 || f > 5) for (let x = f - 1; x <= f + 1; x++) if (x > 0 && x < 9 && !(b[(r + w) * 16 + x - 1] === w * P || b[(r + 2 * w) * 16 + x - 1] === w * P)) d += 13;
    mg -= w * d;
  }
  if (!np || ph < 9) { // pousser le roi faible au bord
    const d = wmat - bmat, W = g.k[0], L = g.k[1];
    if (Math.abs(d) > 350) { const wk = d > 0 ? L : W; eg += Math.sign(d) * (10 * cen(wk) + 4 * (14 - Math.abs((W & 7) - (L & 7)) - Math.abs((W >> 4) - (L >> 4)))); }
  }
  if (!wp.some(x => x) && wmat < 400 && mg > 0) { mg /= 8; eg /= 8; } if (!bp.some(x => x) && bmat < 400 && mg < 0) { mg /= 8; eg /= 8; }
  ph = Math.min(24, ph); return Math.round(g.t * (mg * ph + eg * (24 - ph)) / 24) + 8;
}

/* ---------- Recherche ---------- */
const MATE = 30000, SZ = 1 << 19;
const tk = new Int32Array(SZ), tm = new Int32Array(SZ), tv = new Int16Array(SZ), td = new Int8Array(SZ), tf = new Uint8Array(SZ);
const hist = new Int32Array(13 * 128); let kill = [], nodes, stop, limit;
const STOP = { stop: 1 };
function score(g, m, best, ply) {
  if (m === best) return 1e9; const c = g.b[to(m)], a = Math.abs(g.b[from(m)]);
  if (c || flag(m) === 1) return 1e7 + VAL[Math.abs(c) || 1] * 10 - VAL[a] / 10; if (promo(m)) return 9e6 + promo(m);
  const k = kill[ply]; if (k) { if (m === k[0]) return 8e6; if (m === k[1]) return 7e6; } return hist[(g.b[from(m)] + 6) * 128 + to(m)];
}
const RED = Array.from({ length: 64 }, (_, d) => Array.from({ length: 64 }, (_, n) => d && n ? Math.floor(.5 + Math.log(d) * Math.log(n) / 2.1) : 0));
function order(g, l, best, ply) { // tri par insertion : rapide sur des listes courtes
  const n = l.length, s = new Array(n); for (let i = 0; i < n; i++) s[i] = score(g, l[i], best, ply);
  for (let i = 1; i < n; i++) { const m = l[i], v = s[i]; let j = i - 1; while (j >= 0 && s[j] < v) { l[j + 1] = l[j]; s[j + 1] = s[j]; j--; } l[j + 1] = m; s[j + 1] = v; }
  return l;
}
function tick() { if ((++nodes & 1023) === 0 && Date.now() > limit) throw STOP; }
function qs(g, a, z, ply) {
  tick(); const chk = g.check(); let v = -MATE + ply;
  if (!chk) { v = evalu(g); if (v >= z || ply > 60) return v; if (v > a) a = v; }
  const st = v; let n = 0;
  for (const m of order(g, g.gen(!chk), 0, 99)) {
    if (!chk && !promo(m) && st + VAL[Math.abs(g.b[to(m)]) || 1] + 180 < a) continue;
    if (!g.make(m)) continue; n++; const x = -qs(g, -z, -a, ply + 1); g.undo();
    if (x > v) { v = x; if (x > a) { a = x; if (a >= z) break; } }
  }
  return v;
}
function search(g, d, a, z, ply, nul) {
  tick(); if (ply && (g.half >= 100 || g.reps() > 1 || g.poor())) return 0;
  const chk = g.check(); if (chk) d++; if (d <= 0) return qs(g, a, z, ply);
  const i = g.h & (SZ - 1); let best = 0;
  if (tk[i] === g.l) { best = tm[i]; if (ply && td[i] >= d) { let v = tv[i]; if (v > 29000) v -= ply; else if (v < -29000) v += ply; if (tf[i] === 0 || tf[i] === 1 && v >= z || tf[i] === 2 && v <= a) return v; } }
  const pv = z - a > 1, ev = chk ? -MATE : evalu(g);
  if (!pv && !chk && ply && d <= 6 && Math.abs(z) < 29000 && ev - 85 * d >= z) return ev; // position déjà largement suffisante
  if (nul && !chk && d > 2 && z < 29000 && ev >= z && big(g)) { // coup nul
    const e = g.e, h = g.h, l = g.l; g.st.push([0, 0, g.c, e, g.half, h, l]); if (e >= 0) { g.h ^= ZE[e]; g.l ^= ZEL[e]; } g.e = -1; g.t = -g.t; g.h ^= ZT; g.l ^= ZTL; const hf = g.half; g.half = 0;
    let v; try { v = -search(g, d - 3 - (d / 5 | 0), -z, -z + 1, ply + 1, false); } finally { g.st.pop(); g.t = -g.t; g.e = e; g.h = h; g.l = l; g.half = hf; }
    if (v >= z) return z;
  }
  let v = -MATE + ply, bm = 0, n = 0; const a0 = a;
  for (const m of order(g, g.gen(), best, ply)) {
    const quiet = !g.b[to(m)] && !promo(m) && flag(m) !== 1, pc = g.b[from(m)];
    if (!g.make(m)) continue; n++; let x; const gc = g.check();
    if (n > 1 && quiet && !chk && !gc && ply && v > -29000 && d <= 4 && (ev + 60 + 95 * d <= a || !pv && n > 5 + 2 * d * d)) { g.undo(); continue; } // coup calme sans espoir
    if (n === 1) x = -search(g, d - 1, -z, -a, ply + 1, true);
    else {
      const red = n > 3 && d > 2 && quiet && !chk && !gc ? Math.min(d - 2, Math.max(0, RED[Math.min(63, d)][Math.min(63, n)] - (pv ? 1 : 0))) : 0;
      x = -search(g, d - 1 - red, -a - 1, -a, ply + 1, true);
      if (x > a && (red || x < z)) x = -search(g, d - 1, -z, -a, ply + 1, true);
    }
    g.undo();
    if (x > v) { v = x; bm = m; if (x > a) { a = x; if (a >= z) { if (quiet) { const k = kill[ply] || (kill[ply] = [0, 0]); if (k[0] !== m) { k[1] = k[0]; k[0] = m; } const h = (pc + 6) * 128 + to(m); hist[h] += d * d; if (hist[h] > 6e6) for (let q = 0; q < hist.length; q++) hist[q] >>= 1; } break; } } }
  }
  if (!n) return chk ? -MATE + ply : 0;
  tk[i] = g.l; tm[i] = bm; td[i] = d; tv[i] = v > 29000 ? v + ply : v < -29000 ? v - ply : v; tf[i] = v >= z ? 1 : v <= a0 ? 2 : 0;
  return v;
}
const big = g => { for (let s = 0; s < 120; s++) if (!(s & 136)) { const p = g.b[s] * g.t; if (p > 1 && p < 6) return true; } return false; };
/* Analyse : renvoie les coups classés {m,uci,v}. o = {ms, depth, multi} ; v en centipions, camp au trait. */
function think(g0, o) {
  const g = new Game(g0.fen()); g.st = g0.st.slice(); // historique pour les répétitions
  const top = g.st.length; nodes = 0; limit = Date.now() + (o.ms || 1000); kill = []; hist.fill(0);
  let list = g.moves().map(m => ({ m, uci: g.uci(m), v: 0 })), depth = 0; if (!list.length) return { list, depth };
  const multi = o.multi || 1;
  for (let d = 1; d <= (o.depth || 40); d++) {
    const cur = list.map(x => ({ ...x }));
    try {
      const done = [];
      for (const x of cur) {
        const lo = done.length >= multi ? done[multi - 1].v : -MATE; g.make(x.m);
        x.v = done.length >= multi ? -search(g, d - 1, -lo - 1, -lo, 1, true) : -search(g, d - 1, -MATE, MATE, 1, true);
        if (done.length >= multi && x.v > lo) x.v = -search(g, d - 1, -MATE, -lo, 1, true);
        g.undo(); done.push(x); done.sort((p, q) => q.v - p.v);
      }
      list = done; depth = d;
    } catch (e) { if (e !== STOP) throw e; while (g.st.length > top) if (g.st[g.st.length - 1][0]) g.undo(); else g.st.pop(); g.load(g0.fen()); g.st = g0.st.slice(); break; }
    if (Math.abs(list[0].v) > 29000 && d > MATE - Math.abs(list[0].v)) break;
    if (list.length === 1 && multi === 1 && d > 3) break;
  }
  return { list, depth, nodes };
}
/* Suite probable à partir d'un coup, relue dans la table de recherche */
function line(g0, u, n) {
  const g = new Game(g0.fen()), o = []; let m = g.find(u);
  while (m && o.length < n) { o.push(g.uci(m)); g.make(m); if (g.over()) break; const i = g.h & (SZ - 1); m = tk[i] === g.l && tm[i] ? g.find(g.uci(tm[i])) : 0; }
  return o;
}
const api = { line, Game, think, START, name, sqOf, from, to, promo, flag, MATE, evalu };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Chess = api;
if (typeof WorkerGlobalScope !== 'undefined' && root instanceof WorkerGlobalScope) root.onmessage = e => {
  const { id, start, ucis, opt } = e.data, g = new Game(start); for (const u of ucis) g.make(g.find(u));
  const r = think(g, opt), list = r.list.slice(0, 40).map(x => ({ ...x }));
  if (opt.pv) for (const x of list.slice(0, 3)) x.pv = line(g, x.uci, 7);
  root.postMessage({ id, list, depth: r.depth });
};
})(typeof self !== 'undefined' ? self : this);
