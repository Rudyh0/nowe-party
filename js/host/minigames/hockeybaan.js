// De natuurkunde van een airhockeytafel, zonder beeld. x loopt van links (-A) naar rechts (A), z van achter (-W) naar voren (W).
export const A = 1.25, RP = 0.1, RM = 0.155, RC = 0.28;   // halve lengte, puck, duwer en ronde hoek
export const BREED = { 1: 0.84, 2: 1.12, 3: 1.56 }, DOEL = { 1: 0.3, 2: 0.38, 3: 0.47 };   // halve breedte van tafel en doel, per aantal spelers aan een kant
const klem = (v, a, b) => Math.max(a, Math.min(b, v));
const STAP = 1 / 300, VM = 8.5, VP = 6.6;

export class Hockeybaan {
  constructor(k) { this.k = k; this.W = BREED[k]; this.G = DOEL[k]; this.duwers = []; this.pucks = []; }
  // kant: -1 links, 1 rechts; i: de hoeveelste aan die kant (van achter naar voren)
  duwer(kant, i) { const { W, k } = this, br = 2 * W / k, o = k > 1 ? 0.1 : 0, D = { kant, i, z0: Math.max(-W + RM, -W + i * br + RM - o), z1: Math.min(W - RM, -W + (i + 1) * br - RM + o), x0: kant < 0 ? -A + RM : RM + 0.01, x1: kant < 0 ? -RM - 0.01 : A - RM, vx: 0, vz: 0, wvx: 0, wvz: 0, mv: VM }; D.x = D.tx = kant * (A - 0.34); D.z = D.tz = (D.z0 + D.z1) / 2; D.hx = D.x; D.hz = D.z; this.duwers.push(D); return D; }
  puck(x = 0, z = 0, vx = 0, vz = 0) { const p = { x, z, vx, vz, uit: 0, stil: 0, helft: 0, draai: 0, ws: 0 }; this.pucks.push(p); return p; }
  // Doel van de duwer, van -1 tot 1 over zijn eigen vak (x naar rechts, y van je af).
  mik(D, x, y) { D.tx = (D.x0 + D.x1) / 2 + klem(x, -1, 1) * (D.x1 - D.x0) / 2; D.tz = (D.z0 + D.z1) / 2 - klem(y, -1, 1) * (D.z1 - D.z0) / 2; }
  // Een vinger volgen: het doel schuift dit beeldje gelijkmatig van de vorige naar de nieuwe plek, en de duwer krijgt die snelheid meteen mee. Zo loopt hij niet achter en schokt hij niet.
  volg(D, x, y, dt) { const ox = D.tx, oz = D.tz; this.mik(D, x, y); const vx = (D.tx - ox) / dt, vz = (D.tz - oz) / dt; if (Math.hypot(vx, vz) < 30) { D.wvx = vx; D.wvz = vz; D.tx = ox; D.tz = oz; } }
  // Eén beeldje verder. feit(soort, sterkte, puck, duwer) meldt 'tik', 'wand' en 'goal'.
  // Altijd precies tot het eind van het beeldje, in gelijke stukjes. Met een restje dat blijft liggen schokt alles een klein beetje.
  stap(dt, feit) { const d = Math.min(dt, 0.1), n = Math.ceil(d / STAP - 0.01); for (let i = 0; i < n; i++) this.klein(d / n, feit); }
  klein(h, feit) {
    const { W, G } = this;
    for (const D of this.duwers) {
      const mee = D.wvx || D.wvz ? 1 : 0; if (mee) { D.tx += D.wvx * h; D.tz += D.wvz * h; } let vx = D.wvx + (D.tx - D.x) * 34, vz = D.wvz + (D.tz - D.z) * 34; const v = Math.hypot(vx, vz), m = D.mv; if (v > m) { vx *= m / v; vz *= m / v; } const g = Math.min(1, h * (mee ? 140 : 60)); D.vx += (vx - D.vx) * g; D.vz += (vz - D.vz) * g; D.x += D.vx * h; D.z += D.vz * h;
      if (D.x < D.x0) { D.x = D.x0; D.vx = Math.max(0, D.vx); } if (D.x > D.x1) { D.x = D.x1; D.vx = Math.min(0, D.vx); } if (D.z < D.z0) { D.z = D.z0; D.vz = Math.max(0, D.vz); } if (D.z > D.z1) { D.z = D.z1; D.vz = Math.min(0, D.vz); }
      for (const E of this.duwers) { if (E === D) break; if (E.kant !== D.kant) continue; const dx = D.x - E.x, dz = D.z - E.z, d = Math.hypot(dx, dz) || 1e-4, o = RM * 2.7 - d; if (o > 0) { const nx = dx / d, nz = dz / d; D.x += nx * o / 2; D.z += nz * o / 2; E.x -= nx * o / 2; E.z -= nz * o / 2; } }
    }
    for (const p of this.pucks) {
      if (p.uit) continue; const f = Math.exp(-0.26 * h); p.vx *= f; p.vz *= f; p.x += p.vx * h; p.z += p.vz * h; p.draai += p.ws * h; p.ws *= Math.exp(-0.5 * h);
      for (let r = 0; r < 3; r++) {
        let raak = false; for (const D of this.duwers) {
          const dx = p.x - D.x, dz = p.z - D.z, d = Math.hypot(dx, dz) || 1e-4, o = RP + RM - d; if (o <= 0) continue; raak = true; const nx = dx / d, nz = dz / d; p.x += nx * o; p.z += nz * o; const rv = (p.vx - D.vx) * nx + (p.vz - D.vz) * nz;
          if (rv < 0) { p.vx -= 1.82 * rv * nx; p.vz -= 1.82 * rv * nz; const tv = (p.vx - D.vx) * -nz + (p.vz - D.vz) * nx; p.ws += (tv * 6 - p.ws) * 0.4; if (rv < -0.25) feit?.('tik', -rv, p, D); p.laatste = D; }
          // Klem tegen de rand? Dan moet de duwer wijken, zodat niets door elkaar gaat.
          if (this.wand(p, feit)) { const ex = p.x - D.x, ez = p.z - D.z, e = Math.hypot(ex, ez) || 1e-4, q = RP + RM - e; if (q > 0) { D.x -= ex / e * q; D.z -= ez / e * q; D.vx *= 0.3; D.vz *= 0.3; } }
        } if (this.wand(p, feit)) raak = true; if (!raak) break;
      }
      const v = Math.hypot(p.vx, p.vz); if (v > VP) { p.vx *= VP / v; p.vz *= VP / v; }
      if (Math.abs(p.x) > A + RP * 1.15 && Math.abs(p.z) < G) { p.uit = Math.sign(p.x); feit?.('goal', v, p); }
    }
  }
  wand(p, feit) {
    const { W, G } = this, X = A - RP, Z = W - RP, ax = Math.abs(p.x), az = Math.abs(p.z), sx = Math.sign(p.x), sz = Math.sign(p.z); let hit = 0; const kets = (nx, nz) => { const rv = p.vx * nx + p.vz * nz; if (rv < 0) { p.vx -= 1.9 * rv * nx; p.vz -= 1.9 * rv * nz; if (rv < -0.3) feit?.('wand', -rv, p); } hit = 1; };
    if (ax > A - RC && az > W - RC) { const dx = ax - (A - RC), dz = az - (W - RC), d = Math.hypot(dx, dz), o = d - (RC - RP); if (o > 0) { p.x -= sx * dx / d * o; p.z -= sz * dz / d * o; kets(-sx * dx / d, -sz * dz / d); } return hit; }
    if (az > Z) { p.z = sz * Z; kets(0, -sz); }
    if (ax > X) { if (az < G - RP * 0.98) return hit; if (az < G) { const dx = p.x - sx * A, dz = p.z - sz * G, d = Math.hypot(dx, dz) || 1e-4; if (d < RP) { p.x += dx / d * (RP - d); p.z += dz / d * (RP - d); kets(dx / d, dz / d); } } else { p.x = sx * X; kets(-sx, 0); } }
    return hit;
  }
  // Precies op de middenlijn komt niemand er goed bij. Ligt een puck daar stil, dan blaast de tafel hem naar iemands kant.
  // En ligt hij klem in een hoek of tegen de rand, dan geeft de tafel hem na een seconde een zetje terug het veld in.
  blaas(dt) {
    const M = 0.12; for (const p of this.pucks) {
      if (p.uit) { p.ligt = 0; continue; } if (Math.abs(p.x) < M && Math.abs(p.vx) < 0.3) p.vx += (Math.sign(p.vx) || Math.sign(p.x) || 1) * 0.5 * dt;
      const hoek = Math.abs(p.x) > A - 0.34 && Math.abs(p.z) > this.W - 0.34, rand = Math.abs(p.x) > A - RP - 0.03 || Math.abs(p.z) > this.W - RP - 0.03; p.ligt = hoek || (rand && Math.hypot(p.vx, p.vz) < 0.3) ? (p.ligt || 0) + dt : 0;
      if (p.ligt > 1.1) { p.ligt = 0; p.vx = -Math.sign(p.x) * 1.5; p.vz = -Math.sign(p.z) * 1.1; }
    }
  }
}
