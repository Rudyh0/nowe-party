// De natuurkunde van één bowlingbaan: bal, goten, tien kegels en de machine erachter. Zonder beeld, zodat het ook los te testen is.
// Maten: twee keer zo groot als echt. x is opzij, y omhoog, de kegels staan bij z = KZ en de speler gooit vanaf z = STRT.
import { Natuur } from '../natuur.js';

export const BR = 2.1, KZ = -11.2, STEEK = 0.6, RB = 0.225, STRT = 5.2, DEK = KZ - 2.15, KUIL = KZ - 3.75, GB = 0.56, KH = 0.8, MIDDEN = 0.37 * KH;   // DEK: einde van de baan, daarachter ligt de kuil
export const RACK = [0, 1, 2, 3].flatMap((r) => Array.from({ length: r + 1 }, (_, i) => [(i - r / 2) * STEEK, KZ - r * STEEK * 0.866]));
export const PROFIEL = [[0, 0], [0.085, 0], [0.098, 0.03], [0.13, 0.13], [0.16, 0.25], [0.168, 0.33], [0.158, 0.43], [0.125, 0.55], [0.085, 0.66], [0.068, 0.74], [0.072, 0.8], [0.088, 0.88], [0.085, 0.94], [0.055, 0.985], [0, 1]].map(([r, y]) => [r * KH, y * KH]);
const HUL = PROFIEL.slice(1, 9).flatMap(([r, y]) => Array.from({ length: 12 }, (_, i) => { const a = (i + (y > 0.2 * KH ? 0.5 : 0)) / 12 * Math.PI * 2; return [Math.cos(a) * r, y - MIDDEN, Math.sin(a) * r]; }));
const KEGEL = { vormen: [{ hul: HUL }, { cap: [0.07 * KH, 0.06 * KH], p: [0, 0.74 * KH - MIDDEN, 0] }, { bol: 0.09 * KH, p: [0, 0.91 * KH - MIDDEN, 0] }], massa: 1, traag: [0.072 * KH * KH, 0.0095 * KH * KH, 0.072 * KH * KH], wrijving: 0.3, veer: 0.42, demp: 0.05, draaidemp: 0.25, groep: 2 };
const VLOER = 1, LOS = 2, ARM = 4, BAL = 8;

export class Baan {
  constructor() {
    const W = this.W = new Natuur({ g: 22, stap: 1 / 240, rondes: 8, plekrondes: 4, max: 14 }), len = STRT - DEK, mz = (STRT + DEK) / 2, vast = (vormen, o = {}) => W.voeg({ soort: 'vast', vormen, wrijving: 0.45, veer: 0.25, groep: VLOER, ...o });
    vast([{ doos: [BR / 2, 0.25, len / 2], p: [0, -0.25, mz], wrijving: 0.3 }]); vast([{ doos: [6, 0.25, 2.6], p: [0, -0.24, STRT + 2.6] }]);
    for (const k of [-1, 1]) {
      const x = k * (BR / 2 + GB / 2), g = (a) => [Math.sin(a / 2) * 0, 0, Math.sin(a / 2), Math.cos(a / 2)]; vast([{ doos: [0.15, 0.06, len / 2], p: [x, -0.35, mz], wrijving: 0.1 }, ...[-1, 1].map((e) => ({ doos: [0.16, 0.05, len / 2], p: [x + e * 0.235, -0.225, mz], q: g(e * 0.82), wrijving: 0.1 }))]);
      vast([{ doos: [0.3, 0.6, len / 2], p: [k * (BR / 2 + GB + 0.3), -0.5, mz] }, { doos: [0.7, 0.3, len / 2], p: [k * (BR / 2 + GB / 2), -0.71, mz] }]); vast([{ doos: [0.2, 2.1, 2.5], p: [k * (BR / 2 + GB + 0.2), 0.8, KZ - 1.6], veer: 0.45 }]);
    }
    vast([{ doos: [3, 0.45, 0.06], p: [0, -0.72, DEK + 0.08] }]); vast([{ doos: [3, 0.2, 1.2], p: [0, -1.25, (DEK + KUIL) / 2] }]); vast([{ doos: [3, 1.8, 0.2], p: [0, 0.6, KUIL - 0.2], veer: 0.05, wrijving: 0.9 }]);   // kuil met een dik kussen erachter
    this.kegels = RACK.map(([x, z]) => { const l = W.voeg({ ...KEGEL, p: [x, MIDDEN, z] }); return { l, x0: x, z0: z, om: false, weg: false, hoog: 0, p: { x, y: 0, z }, q: { x: 0, y: 0, z: 0, w: 1 }, v: { x: 0, y: 0, z: 0 } }; });
    const im = 0.4 * 4.3 * RB * RB; this.bal = W.voeg({ p: [0, RB, STRT + 1], vormen: [{ bol: RB, wrijving: 0.28, veer: 0.32 }], massa: 4.3, traag: [im, im, im], draaidemp: 0.02, groep: BAL });
    // de hark: een balk over de hele breedte, met bezems die tot in de goten komen
    this.hark = W.voeg({ soort: 'stuur', p: [0, 3, KZ + 0.75], vormen: [{ doos: [BR / 2 + GB, 0.36, 0.06], p: [0, 0.4, 0] }, ...[-1, 1].map((k) => ({ doos: [GB / 2 - 0.06, 0.16, 0.05], p: [k * (BR / 2 + GB / 2), -0.1, 0] }))], wrijving: 0.2, veer: 0.05, groep: ARM, raakt: LOS });
    this.b = { x: 0, y: RB, z: STRT + 1 }; this.bq = { x: 0, y: 0, z: 0, w: 1 }; this.bv = { x: 0, y: 0, z: 0 }; this.curve = 0; this.rolt = false; this.klap = 0; this.hy = 3; this.hz = KZ + 0.75; this.zetHark(3, KZ + 0.75, 1); this.zetAlles(); this.balKlaar();
  }
  // Tien nieuwe kegels op hun plek.
  zetAlles() { for (const k of this.kegels) { k.weg = k.om = k.vast = false; if (k.l.soort !== 'los') k.l.maak('los'); this.leg(k, k.x0, 0, k.z0); } }
  leg(k, x, y, z) { if (!k.l.er) k.l = this.W.voeg({ ...KEGEL, p: [x, y + MIDDEN, z] }); k.l.zetPlek(x, y + MIDDEN, z).zetStand(0, 0, 0, 1).zetSnel(0, 0, 0).zetDraai(0, 0, 0); k.p.x = x; k.p.y = y; k.p.z = z; k.q.x = k.q.y = k.q.z = 0; k.q.w = 1; k.hoog = y; }
  weg(k) { k.weg = true; k.l.weg(); }
  balKlaar(x = 0) { this.rolt = false; this.bal.zetPlek(x, -5, STRT + 3).zetSnel(0, 0, 0).zetDraai(0, 0, 0); this.bal.maak('vast'); this.goot = 0; }
  gooi(x, v, vx, curve, y = RB + 0.03, z = STRT - 0.35) { this.bal.maak('los'); this.bal.zetPlek(x, Math.max(RB + 0.02, y), z).zetSnel(vx, -0.5, -v).zetDraai(-v / RB * 0.6, 0, -curve * 4); this.curve = curve; this.rolt = true; this.goot = 0; this.geraakt = false; this.klap = 0; }
  zetHark(y, z, h) { const a = this.hark; a.zetPlek(0, this.hy, this.hz); a.zetSnel(0, (y - this.hy) / h, (z - this.hz) / h); this.hy = y; this.hz = z; }
  // Een kegel die de machine vasthoudt, hangt stil in de lucht en doet niet mee.
  pak(k) { k.vast = true; k.l.maak('vast'); } til(k, y) { k.hoog = y; k.p.y = y; k.l.zetPlek(k.p.x, y + MIDDEN, k.p.z); } laatLos(k) { k.vast = false; this.leg(k, k.p.x, 0, k.p.z); k.l.maak('los'); k.l.zetSnel(0, 0, 0).zetDraai(0, 0, 0); }
  // Hoe schuin een kegel staat: 1 is recht, 0 is plat.
  static recht(q) { return 1 - 2 * (q.x * q.x + q.z * q.z); }
  stap(dt, harkNaar) {
    let hard = 0, tik = 0; const n = this.W.loop(dt, (h) => {
      const b = this.bal; if (this.rolt) { b.plek(this.b); b.snel(this.bv); if (this.b.z < STRT - 5 && this.b.z > KZ + 0.6 && Math.abs(this.b.x) < BR / 2 && this.curve) { b.zetSnel(this.bv.x + this.curve * h * 1.5, this.bv.y, this.bv.z); } if (!this.goot && Math.abs(this.b.x) > BR / 2 + 0.05 && this.b.z > DEK) this.goot = Math.sign(this.b.x); if (this.goot && this.b.z > DEK && this.b.z < STRT) b.zetSnel(this.bv.x * 0.98, Math.min(this.bv.y, 0.5), Math.min(this.bv.z, -6)); }
      if (harkNaar) { const [y, z] = harkNaar(h); this.zetHark(y, z, h); } else if (this.hy !== this._hy) { this.zetHark(this.hy, this.hz, h); this._hy = this.hy; }
      for (const k of this.kegels) { if (k.weg || k.vast) continue; const a = k.v.x, c = k.v.y, d = k.v.z; k.l.snel(k.v); const s = Math.hypot(k.v.x - a, k.v.y - c + 22 * h * 0, k.v.z - d); if (s > 0.9) { tik = Math.max(tik, s); if (!this.geraakt && this.rolt) { this.geraakt = true; hard = s; } } }
    });
    if (n) { this.bal.plek(this.b); this.bal.stand(this.bq); this.bal.snel(this.bv); for (const k of this.kegels) { if (k.weg || k.vast) continue; k.l.stand(k.q); k.l.plek(k.p); const q = k.q, m = MIDDEN, ux = 2 * (q.x * q.y - q.w * q.z), uy = 1 - 2 * (q.x * q.x + q.z * q.z), uz = 2 * (q.y * q.z + q.w * q.x); k.p.x -= ux * m; k.p.y -= uy * m; k.p.z -= uz * m; k.recht = uy; if (k.p.y < -2.5) { k.l.zetPlek(k.x0, -0.8, (DEK + KUIL) / 2).zetSnel(0, 0, 0); } } }
    this.tik = tik; return hard;
  }
  // Welke kegels liggen er om? Ook een kegel die van het dek is geschoven telt.
  tel() { let n = 0; for (const k of this.kegels) { if (k.weg) continue; k.om = k.recht < 0.8 || k.p.y < -0.08 || k.p.y > 0.25; if (k.om) n++; } return n; }
  // Is de worp beslist? Staande kegels moeten stilstaan; wat al ligt mag nog wat narollen.
  get stil() { return this.kegels.every((k) => { if (k.weg || k.vast || k.p.z < DEK - 0.1 || k.p.y < -0.5) return true; k.l.snel(k.v); const s = Math.hypot(k.v.x, k.v.y, k.v.z); if (k.recht < 0.5) return s < 1; k.l.draai(_d); return s < 0.2 && Math.hypot(_d.x, _d.y, _d.z) < 0.5; }); }
}
const _d = { x: 0, y: 0, z: 0 };
