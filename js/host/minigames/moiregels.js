// De regels van MOI!, los van het beeld. De spelers zijn hier gewoon nummers, 0 tot en met n - 1.
import { maakStok, magOp, zelfde, joker } from '../../gedeeld/kaarten.js';

export class Potje {
  constructor(n, start, dobbel = Math.random) {
    this.n = n; this.dobbel = dobbel; this.teller = 0; this.stok = []; this.weg = []; this.nieuweStok(); this.hand = Array.from({ length: n }, () => []); for (let q = 0; q < start; q++) for (let i = 0; i < n; i++) this.hand[i].push(this.trek());
    let t = this.trek(); while (typeof t.n !== 'number') { this.weg.push(t); t = this.trek(); } this.top = t; this.kl = t.t; this.beurt = 0; this.kant = 1; this.schuld = 0; this.gepakt = false; this.winnaar = null;
  }
  schud(l) { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(this.dobbel() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; }
  nieuweStok() { const l = maakStok(this.n > 6 ? 2 : 1); for (const k of l) k.i = this.teller++; this.stok.push(...this.schud(l)); }
  trek() { if (!this.stok.length) { if (this.weg.length) this.stok = this.schud(this.weg.splice(0)); else this.nieuweStok(); } return this.stok.pop(); }
  geef(i, n) { const l = []; for (let q = 0; q < n; q++) l.push(this.trek()); this.hand[i].push(...l); return l; }
  volgende(stap = 1) { this.beurt = (((this.beurt + this.kant * stap) % this.n) + this.n) % this.n; this.gepakt = false; }

  mag(i, k) { return i === this.beurt && magOp(k, this.top, this.kl, this.schuld); }
  tussen(i, k) { return i !== this.beurt && !this.schuld && zelfde(k, this.top); }   // precies dezelfde kaart mag je er altijd tussen gooien
  kan(i) { return this.hand[i].filter((k) => this.mag(i, k)); }
  leg(i, id, t = null) {
    if (this.winnaar !== null) return null; const q = this.hand[i].findIndex((k) => k.i === id); if (q < 0) return null; const k = this.hand[i][q], er = this.tussen(i, k); if (!er && !this.mag(i, k)) return null; if (joker(k) && !(t >= 0 && t <= 3)) return null;
    this.hand[i].splice(q, 1); this.weg.push(this.top); this.top = k; this.kl = joker(k) ? t : k.t; this.beurt = i; let stap = 1; const uit = { k, er, sla: null, rondje: null };
    if (k.n === 'pauze') stap = 2; else if (k.n === 'keer') { if (this.n === 2) stap = 2; else this.kant *= -1; } else if (k.n === 'pak') this.schuld += 2;
    if (!this.hand[i].length) { this.winnaar = i; return uit; }
    if (k.n === 'rondje') { uit.rondje = []; for (let j = 0; j < this.n; j++) if (j !== i) uit.rondje.push([j, this.geef(j, 1)]); }
    if (stap === 2) uit.sla = (((i + this.kant) % this.n) + this.n) % this.n; this.volgende(stap); return uit;
  }
  // Pakken. Staat er nog wat open, dan pak je alles en is de volgende. Anders pak je er één; past die niet, dan ben je klaar. Nog een keer drukken is passen.
  // zelf: wacht altijd op de speler, ook als er niks past. Anders zou je aan het doorschuiven zien dat je niks had.
  pak(i, zelf = false) {
    if (this.winnaar !== null || i !== this.beurt) return null; if (this.schuld) { const l = this.geef(i, this.schuld), straf = this.schuld; this.schuld = 0; this.volgende(); return { l, straf, door: true }; } if (this.gepakt) { this.volgende(); return { l: [], door: true, pas: true }; }
    const l = this.geef(i, 1); this.gepakt = true; const door = !zelf && !this.kan(i).length; if (door) this.volgende(); return { l, door };
  }
  meest(i) { const t = [0, 0, 0, 0]; for (const k of this.hand[i]) if (k.t >= 0) t[k.t]++; return t.indexOf(Math.max(...t)); }
  // Wat zou een computerspeler doen? Jokers en pestkaarten bewaart hij, tenzij de volgende bijna uit is.
  kies(i, slim = 1) {
    const l = this.kan(i); if (!l.length) return null; const v = (((i + this.kant) % this.n) + this.n) % this.n, nood = this.hand[v].length <= 2, w = (k) => (joker(k) ? (nood ? 1 : -4) : typeof k.n === 'number' ? 1 : nood ? 5 : 0.4) + (k.t >= 0 ? this.hand[i].filter((q) => q.t === k.t).length * 0.35 : 0) + this.dobbel() * [4, 1.6, 0.5][slim]; let best = l[0], m = -99; for (const k of l) { const q = w(k); if (q > m) { m = q; best = k; } } return best;
  }
}
