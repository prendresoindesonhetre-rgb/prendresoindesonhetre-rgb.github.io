/* La voix d'Einstein : ce qui sort du haut-parleur. Reçoit le son par petits bouts et le joue sans trou, sans claquement. */
class Sortie extends AudioWorkletProcessor {
  constructor() { super(); this.n0 = 0; this.vider(0); this.queue = null; this.v = 0; this.temoin = 0; this.port.onmessage = ({ data: d }) => { if (d.port) d.port.onmessage = e => this.recu(e.data); if (d.temoin) this.temoin = 1; if (d.stop) this.stop(d.stop); }; }
  vider(n) { this.n = n; this.F = []; this.p = 0; this.reste = 0; this.joue = this.fin = this.dit = this.attend = 0; this.marge = 9600; }
  stop(n) { this.n0 = n; if (this.n >= n) return; if (this.joue && this.F.length) { const q = new Float32Array(256); let i = 0, p = this.p; for (const a of this.F) { while (p < a.length && i < 256) q[i++] = a[p++]; p = 0; if (i >= 256) break; } for (let k = 0; k < 256; k++) q[k] *= this.v * (1 - k / 256); this.queue = q; } this.vider(n); this.v = 0; }
  recu(d) { if (d.n < this.n0) return; if (d.n !== this.n) this.vider(d.n); if (d.a) { if (d.m >= 0) d.a.m = d.m; this.F.push(d.a); this.reste += d.a.length; this.fin = 0; } if (d.joue) this.joue = 1; if (d.fin) { this.fin = 1; this.joue = 1; } }
  process(_, S) {
    const o = S[0][0], N = o.length; let i = 0; if (this.queue) { const q = this.queue; o.set(q.subarray(0, N)); this.queue = q.length > N ? q.subarray(N) : null; this.temoigne(o); return true; }
    if (this.attend && (this.reste > this.marge || this.fin)) this.attend = 0;
    if (this.joue && !this.attend) {
      while (i < N && this.F.length) { const a = this.F[0]; if (!this.p && a.m >= 0) { this.port.postMessage({ marque: a.m, n: this.n }); a.m = -1; } const court = !this.fin && this.reste < 480; o[i++] = a[this.p++] * this.v; this.v += ((court ? 0 : 1) - this.v) * .012; this.reste--; if (this.p >= a.length) { this.F.shift(); this.p = 0; } }
      if (i && !this.dit) { this.dit = 1; this.port.postMessage({ debut: this.n }); }
      if (i < N) { if (this.fin) { this.port.postMessage({ fini: this.n }); this.vider(this.n); this.v = 0; } else if (this.dit) { this.attend = 1; this.marge = Math.min(72000, this.marge * 2); this.v = 0; this.port.postMessage({ trou: this.n }); } }
    }
    this.temoigne(o); return true;
  }
  temoigne(o) { if (this.temoin) this.port.postMessage({ son: o.slice() }); }
}
registerProcessor('gustave', Sortie);
