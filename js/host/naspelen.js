// Een vinger die over de telefoon beweegt vloeiend naspelen op het grote scherm.
// Berichten komen met horten en stoten binnen. We zetten ze op volgorde van hun eigen tijdstip en spelen ze een fractie later na, met alle
// tussenstappen erbij. Die vertraging past zich aan de telefoon en de verbinding aan: zo'n 12 tot 20 milliseconden rechtstreeks, hooguit 120 op een slecht netwerk.
const klem = (v, a, b) => Math.max(a, Math.min(b, v));
export class Naspeler {
  constructor() { this.rij = []; this.vorig = null; this.af = 0; this.jit = 0; this.tus = 17; this.wacht = 24; this.klok = null; this.x = 0; this.y = 0; }
  // Een stand van de telefoon: x, y en het tijdstip volgens de telefoon (ms). nu: het tijdstip hier.
  neem(x, y, t, nu = performance.now()) {
    const af = nu - t, l = this.rij.at(-1) || this.vorig; if (!l || t < l.t - 500 || Math.abs(af - this.af) > 4000) { this.rij.length = 0; this.vorig = { t, x, y }; this.af = af; this.jit = 0; this.klok = null; this.x = x; this.y = y; return; }
    this.af = Math.min(this.af + 0.02, af); const jit = af - this.af; this.jit = jit > this.jit ? jit : this.jit + (jit - this.jit) * 0.02;
    // tus: zoveel tijd zit er tussen twee metingen van deze telefoon (8 ms bij een snel scherm, 17 bij een gewoon). Korter wachten dan dat geeft trapjes.
    const d = t - l.t; if (d > 2 && d < 50) this.tus += (d - this.tus) * (d > this.tus ? 0.25 : 0.06);
    if (t - l.t > 60) this.rij.push({ t: t - 22, x: l.x, y: l.y });   // na stilstaan begint de beweging pas nu
    if (this.rij.length < 200) this.rij.push({ t, x, y });
  }
  // Eén beeldje verder. Geeft true zodra er iets is om te volgen; x en y zijn dan waar de vinger nu is.
  stap(dt, nu = performance.now()) {
    if (!this.vorig) return false; this.wacht += (Math.min(this.jit + this.tus + 3, 120) - this.wacht) * (1 - Math.exp(-dt * 3));
    // De eigen klok loopt gelijkmatig met het beeld mee en wordt zachtjes bijgestuurd: een beeldje dat iets te vroeg of te laat komt zie je dan niet terug.
    const wil = nu - this.af - this.wacht; if (this.klok === null || Math.abs(wil - this.klok) > 150) this.klok = wil; else { this.klok += dt * 1000; this.klok += (wil - this.klok) * (1 - Math.exp(-dt * 6)); }
    const R = this.rij, T = this.klok; while (R.length && R[0].t <= T) this.vorig = R.shift(); const p = this.vorig, q = R[0]; if (q && q.t > p.t) { const f = klem((T - p.t) / (q.t - p.t), 0, 1); this.x = p.x + (q.x - p.x) * f; this.y = p.y + (q.y - p.y) * f; } else { this.x = p.x; this.y = p.y; }
    return true;
  }
}
