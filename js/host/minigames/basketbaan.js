// De natuurkunde van een basketbalkast, zonder beeld: ballen tegen bord, ring, net, schuine bodem en elkaar.
// x opzij, y omhoog, z naar de speler toe. De ring hangt achterin en kan heen en weer schuiven.
export const RB = 0.135, RING = 0.235, DIK = 0.017, RY = 2.36, RZ = -0.92, BORD = { z: -1.19, b: 0.56, y0: 2.2, y1: 3.02 }, BB = 0.71, ACHTER = -1.36, VOORZ = 1.2, G = 8.4, HAND = [0, 1.66, 1.5], HOEK = 1.0;   // BB: halve breedte binnen de netten, HAND: waar de bal wordt losgelaten, HOEK: hoe steil
export const bodem = (z) => 0.68 + (VOORZ - z) * 0.105;   // loopt af naar de speler
const NY = Math.cos(Math.atan(0.105)), NZ = Math.sin(Math.atan(0.105));
// De snelheid waarmee een worp precies in het midden van de ring valt.
export const RAAK = (() => { const dx = HAND[2] - RZ, dy = RY - HAND[1]; return Math.sqrt(G * dx * dx / (2 * Math.cos(HOEK) ** 2 * (dx * Math.tan(HOEK) - dy))); })();
export const VLUCHT = (HAND[2] - RZ) / (RAAK * Math.cos(HOEK));   // hoe lang de bal onderweg is
// MIK: zoveel meter opzij komt de bal bij de ring per radiaal schuin vegen. MIDDEN en GEVOEL: hoe hard hij gaat bij een gewone veeg, en hoeveel een hardere veeg uitmaakt.
// HULP: van een zijwaartse misser blijft dit deel over, zodat een veeg die er bijna goed uitziet ook bijna goed is.
export const MIK = 0.75, HULP = 0.65, MIDDEN = 1.062, GEVOEL = 0.45, GEWOON = 0.6;
// Waar de ring op tijdstip t hangt: eerst stil, na twintig seconden gaat hij schuiven, en op het eind iets sneller.
export const ringOp = (t) => { const a = Math.max(0, Math.min(1, (t - 20) / 3)), f = t < 42 ? (t - 20) * 1.0 : 22 + (t - 42) * 1.4; return Math.sin(f) * 0.29 * a; };
// Tussen 'recht erin' en 'via het bord' zit een smal randje waar de bal precies op de achterkant van de ring klapt. Midden in de goede kracht voelt dat oneerlijk, dus dat slaan we over.
const GAT = [1.043, 1.0625], snelheid = (kracht) => { const f = MIDDEN + (kracht - GEWOON) * GEVOEL; return f > GAT[0] && f < GAT[1] ? GAT[f - GAT[0] < GAT[1] - f ? 0 : 1] : f; };
export class Basketbaan {
  constructor(n, feit) { this.feit = feit || (() => {}); this.ring = 0; this.ringv = 0; this.rest = 0; this.ballen = Array.from({ length: n }, (_, i) => ({ x: (i - (n - 1) / 2) * 0.3, y: bodem(1.0) + RB, z: VOORZ - RB - 0.02, vx: 0, vy: 0, vz: 0, in: false, vlucht: false, raakt: 0, qx: 0, qz: 0, wx: 0, wy: 0, wz: 0, net: 0, t: 0 })); }
  // mee: zover schuift de ring op terwijl de bal in de lucht hangt. Je mikt dus gewoon op de ring zoals je hem ziet.
  gooi(b, kracht, hoek, mee = 0) { const v = RAAK * snelheid(kracht), yaw = Math.atan2(this.ring + (hoek * MIK - this.ring) * HULP + mee, HAND[2] - RZ); b.x = HAND[0]; b.y = HAND[1]; b.z = HAND[2]; b.vx = Math.sin(yaw) * v * Math.cos(HOEK); b.vz = -Math.cos(yaw) * v * Math.cos(HOEK); b.vy = v * Math.sin(HOEK); b.wx = 9; b.wy = 0; b.wz = 0; b.vlucht = true; b.in = false; b.raakt = 0; b.net = 0; b.t = 0; b.telt = false; b.vast = false; }
  stap(dt) { const d = Math.min(dt, 0.08), n = Math.ceil(d * 240 - 0.01); for (let i = 0; i < n; i++) this.klein(d / n); }
  klein(h) {
    this.ring += this.ringv * h; const l = this.ballen; for (const b of l) {
      if (b.vast) continue; b.t += h; const oy = b.y; b.vy -= G * h; const f = 1 - 0.04 * h; b.vx *= f; b.vy *= f; b.vz *= f; b.x += b.vx * h; b.y += b.vy * h; b.z += b.vz * h;
      // de ring: het dichtstbijzijnde punt op de cirkel
      const dx = b.x - this.ring, dz = b.z - RZ, d = Math.hypot(dx, dz) || 1e-5; if (Math.abs(b.y - RY) < RB + DIK && !b.telt) { const px = this.ring + dx / d * RING, pz = RZ + dz / d * RING; this.punt(b, px, RY, pz, DIK, 0.55, 'ring', h); }
      if (oy > RY && b.y <= RY && d < RING - 0.03 && b.vlucht && !b.telt) { b.telt = true; b.net = 0.3; this.feit('raak', b); }
      if (b.net > 0) { b.net -= h; if (b.y > RY - 0.42) { b.vx += ((this.ring - b.x) * 60 - b.vx * 12) * h; b.vz += ((RZ - b.z) * 60 - b.vz * 12) * h; if (b.vy < -1.9) b.vy += (-1.9 - b.vy) * Math.min(1, 14 * h); } }
      // het bord, de wanden en de bodem. Boven het bord hangt de kap: een te harde worp stuitert daar terug, over de ring heen.
      if (b.y >= BORD.y1 + RB * 0.5 && b.z < BORD.z + RB) { b.z = BORD.z + RB; if (b.vz < 0) { if (b.vz < -0.6) this.feit('bord', b); b.vz *= -0.75; } }
      if (b.z - RB < BORD.z && b.z > BORD.z - 0.1 && Math.abs(b.x - this.ring) < BORD.b + RB * 0.5 && b.y > BORD.y0 - RB * 0.5 && b.y < BORD.y1 + RB * 0.5) { b.z = BORD.z + RB; if (b.vz < 0) { if (b.vz < -0.6) this.feit('bord', b); b.vz *= -0.62; b.vx *= 0.92; b.wx *= -0.4; } }
      if (Math.abs(b.x) > BB - RB) { const s = Math.sign(b.x); b.x = s * (BB - RB); if (b.vx * s > 0) { if (Math.abs(b.vx) > 0.8) this.feit('wand', b); b.vx *= -0.38; } } if (b.z < ACHTER + RB) { b.z = ACHTER + RB; if (b.vz < 0) b.vz *= -0.42; } if (b.z > VOORZ - RB && !(b.vlucht && b.t < 0.2)) { if (b.y < 1.5 || b.vz > 0) { b.z = Math.min(b.z, VOORZ - RB); if (b.vz > 0) b.vz *= -0.24; } }
      const y = bodem(b.z) + RB / NY; if (b.y < y) { b.y = y; const vn = b.vy * NY + b.vz * NZ; if (vn < 0) { const e = vn < -0.7 ? 0.58 : 0; if (vn < -0.9) this.feit('stuit', b); b.vy -= (1 + e) * vn * NY; b.vz -= (1 + e) * vn * NZ; } b.vx *= 1 - 0.5 * h; b.vz *= 1 - 0.35 * h; b.wx += (-b.vz / -RB - b.wx) * Math.min(1, h * 9); b.wz += (-b.vx / RB - b.wz) * Math.min(1, h * 9); if (b.vlucht && b.t > 0.3) { b.vlucht = false; if (!b.telt) this.feit('mis', b); } }
      if (!Number.isFinite(b.x + b.y + b.z)) { b.x = 0; b.y = 1; b.z = 0.8; b.vx = b.vy = b.vz = 0; }
    }
    for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) { const a = l[i], b = l[j]; if (a.vast || b.vast) continue; const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, d = Math.hypot(dx, dy, dz); if (d < RB * 2 && d > 1e-6) { const nx = dx / d, ny = dy / d, nz = dz / d, o = (RB * 2 - d) / 2, v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny + (b.vz - a.vz) * nz; a.x -= nx * o; a.y -= ny * o; a.z -= nz * o; b.x += nx * o; b.y += ny * o; b.z += nz * o; if (v < 0) { const q = -v * (v < -0.5 ? 0.85 : 0.5); a.vx -= nx * q; a.vy -= ny * q; a.vz -= nz * q; b.vx += nx * q; b.vy += ny * q; b.vz += nz * q; if (v < -0.9) this.feit('stuit', b); } } }
  }
  punt(b, px, py, pz, r, e, naam) { const dx = b.x - px, dy = b.y - py, dz = b.z - pz, d = Math.hypot(dx, dy, dz) || 1e-5; if (d >= RB + r) return; const nx = dx / d, ny = dy / d, nz = dz / d, o = RB + r - d; b.x += nx * o; b.y += ny * o; b.z += nz * o; const v = (b.vx - this.ringv) * nx + b.vy * ny + b.vz * nz; if (v < 0) { if (v < -0.5) { this.feit(naam, b); b.raakt++; } b.vx -= (1 + e) * v * nx; b.vy -= (1 + e) * v * ny; b.vz -= (1 + e) * v * nz; } }
  // De bal die het dichtst bij de hand ligt en is uitgerold.
  vrij() { let g = null; for (const b of this.ballen) if (!b.vast && !b.vlucht && b.z > 0.55 && b.t > 0.35 && (!g || b.z > g.z)) g = b; return g; }
}
