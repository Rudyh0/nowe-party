// Een pooltafel: natuurkunde, richtlijn en een slimme keuze voor computerspelers. Wordt gebruikt door het grote scherm en de telefoon.
export const HX = 1.6, HZ = 0.8, BR = 0.072, VMAX = 7.8;   // halve lengte, halve breedte, straal van een bal
export const POCKETS = [[-HX, -HZ], [0, -HZ - 0.045], [HX, -HZ], [-HX, HZ], [0, HZ + 0.045], [HX, HZ]];
const HOEK = 0.178, ZIJ = 0.135, WRIJF = 0.62, ROL = 0.5, BAND = 0.78, BOTS = 0.95;
// nummer: [kleur, gestreept]
export const BAL = { 0: ['#fffdf4', 0], 1: ['#ffc81f', 0], 3: ['#ee2f3c', 0], 5: ['#ff8420', 0], 6: ['#1fb35c', 0], 12: ['#a14fff', 1], 8: ['#17151d', 0] };
export const NRS = [0, 1, 3, 5, 6, 12, 8], KLEUREN = [1, 3, 5, 6, 12];
export const snelheid = (k) => 0.35 + (VMAX - 0.35) * Math.max(0, Math.min(1, k)) ** 1.45;
export const kracht = (v) => Math.max(0.03, Math.min(1, ((Math.max(0.36, v) - 0.35) / (VMAX - 0.35)) ** (1 / 1.45)));

export class Tafel {
  constructor(ruis = Math.random) {
    this.b = NRS.map((nr) => ({ nr, x: 0, z: 0, vx: 0, vz: 0, weg: false })); const D = BR * 2 + 0.002, rij = [[0, 0], [1, -0.5], [1, 0.5], [2, -1], [2, 1], [2, 0]]; this.wit.x = -HX / 2;
    rij.forEach(([r, k], i) => { const b = this.b[i + 1]; b.x = HX / 2 + r * D * 0.866 + (ruis() - 0.5) * 0.002; b.z = k * D + (ruis() - 0.5) * 0.002; });
  }
  get wit() { return this.b[0]; }
  bal(nr) { return this.b.find((b) => b.nr === nr); }
  get over() { return this.b.filter((b) => !b.weg && b.nr && b.nr !== 8).length; }   // hoeveel gekleurde ballen er nog liggen
  get stil() { return this.b.every((b) => b.weg || (!b.vx && !b.vz)); }
  sla(h, k) { const v = snelheid(k); this.wit.vx = Math.cos(h) * v; this.wit.vz = Math.sin(h) * v; }
  vrij(x, z, zonder) { return this.b.every((b) => b.weg || b === zonder || Math.hypot(b.x - x, b.z - z) > BR * 2 + 0.004); }
  leg(b, x, z = 0) {   // terug op tafel, op het eerste vrije plekje rond het punt
    b.weg = false; b.vx = b.vz = 0; for (let i = 0; i < 400; i++) { const r = Math.floor(i / 12) * 0.05 + (i ? 0.05 : 0), a = i * 0.5236, px = Math.max(-HX + 0.25, Math.min(HX - 0.25, x + Math.cos(a) * r)), pz = Math.max(-HZ + 0.2, Math.min(HZ - 0.2, z + Math.sin(a) * r)); if (this.vrij(px, pz, b)) { b.x = px; b.z = pz; return; } } b.x = x; b.z = z;
  }
  stap(dt, meld = () => {}) {   // meld(soort, bal, kracht, pocket)
    const l = this.b; for (const b of l) {
      if (b.weg || (!b.vx && !b.vz)) continue; const v = Math.hypot(b.vx, b.vz), n = Math.max(0, v - (WRIJF + ROL * v) * dt); if (n < 0.02) { b.vx = b.vz = 0; continue; } b.vx *= n / v; b.vz *= n / v; b.x += b.vx * dt; b.z += b.vz * dt;
      let p = -1; const ax = Math.abs(b.x), az = Math.abs(b.z); if (Math.hypot(ax - HX, az - HZ) < HOEK) p = b.z < 0 ? (b.x < 0 ? 0 : 2) : b.x < 0 ? 3 : 5; else if (ax < ZIJ && az > HZ - BR + 0.012) p = b.z < 0 ? 1 : 4; if (p >= 0) { b.weg = true; const q = Math.hypot(b.vx, b.vz); b.vx = b.vz = 0; meld('pocket', b, q, p); continue; }
      if (ax > HX - BR && b.x * b.vx > 0) { b.x = Math.sign(b.x) * (HX - BR); meld('band', b, Math.abs(b.vx)); b.vx *= -BAND; b.vz *= 0.97; } if (az > HZ - BR && ax >= ZIJ && b.z * b.vz > 0) { b.z = Math.sign(b.z) * (HZ - BR); meld('band', b, Math.abs(b.vz)); b.vz *= -BAND; b.vx *= 0.97; }
    }
    for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) {
      const a = l[i], b = l[j]; if (a.weg || b.weg || !(a.vx || a.vz || b.vx || b.vz)) continue; let dx = b.x - a.x, dz = b.z - a.z; const d = Math.hypot(dx, dz); if (d >= BR * 2 || d < 1e-6) continue; dx /= d; dz /= d; const o = (BR * 2 - d) / 2; a.x -= dx * o; a.z -= dz * o; b.x += dx * o; b.z += dz * o; const v = (a.vx - b.vx) * dx + (a.vz - b.vz) * dz; if (v <= 0) continue; const e = v * (1 + BOTS) / 2; a.vx -= dx * e; a.vz -= dz * e; b.vx += dx * e; b.vz += dz * e; meld('tik', b, v, a);
    }
  }
}

// Waar gaat de witte bal heen? ballen: [{ x, z, nr }] zonder de witte. Geeft het punt van de botsing en de richting van de geraakte bal.
export function mik(x, z, h, ballen) {
  const dx = Math.cos(h), dz = Math.sin(h); let t = 1e9, raak = null; for (const b of ballen) { const px = b.x - x, pz = b.z - z, l = px * dx + pz * dz; if (l <= 0) continue; const q = px * px + pz * pz - l * l, R2 = BR * BR * 4; if (q >= R2) continue; const s = l - Math.sqrt(R2 - q); if (s < t) { t = Math.max(0, s); raak = b; } }
  const tx = dx ? ((dx > 0 ? HX - BR : BR - HX) - x) / dx : 1e9, tz = dz ? ((dz > 0 ? HZ - BR : BR - HZ) - z) / dz : 1e9, tb = Math.max(0, Math.min(tx, tz)); if (tb < t) { t = tb; raak = null; }
  const u = { x: x + dx * t, z: z + dz * t, t, raak, dx: 0, dz: 0 }; if (raak) { const d = Math.hypot(raak.x - u.x, raak.z - u.z) || 1; u.dx = (raak.x - u.x) / d; u.dz = (raak.z - u.z) / d; } else { u.dx = tx < tz ? -dx : dx; u.dz = tx < tz ? dz : -dz; } return u;
}

// De beste stoot voor een computerspeler: [hoek, kracht, hoe zeker]
export function stoot(T) {
  const w = T.wit, over = T.over, l = T.b.filter((b) => !b.weg && b.nr), doel = l.filter((b) => (over ? b.nr !== 8 : b.nr === 8)), pad = (x0, z0, x1, z1, niet, m) => { const L = Math.hypot(x1 - x0, z1 - z0), dx = (x1 - x0) / L, dz = (z1 - z0) / L; return l.every((b) => { if (b === niet) return true; const s = (b.x - x0) * dx + (b.z - z0) * dz; if (s < 0 || s > L) return Math.hypot(b.x - x0, b.z - z0) > BR * 2 * m || s < 0; return Math.abs((b.x - x0) * dz - (b.z - z0) * dx) > BR * 2 * m; }); };
  let best = null; for (const b of doel) POCKETS.forEach(([px, pz], i) => {
    let dx = px * 0.985 - b.x, dz = pz * 0.985 - b.z; const d2 = Math.hypot(dx, dz) || 1e-6; dx /= d2; dz /= d2; const zij = i === 1 || i === 4; if (zij && Math.abs(dz) < 0.62) return; const gx = b.x - dx * BR * 2, gz = b.z - dz * BR * 2, d1 = Math.hypot(gx - w.x, gz - w.z) || 1e-6, c = ((gx - w.x) * dx + (gz - w.z) * dz) / d1; if (c < 0.2 || Math.abs(gx) > HX - BR || Math.abs(gz) > HZ - BR) return; if (!pad(b.x, b.z, px, pz, b, 0.99) || !pad(w.x, w.z, gx, gz, b, 0.99)) return;
    const s = c * 1.3 - d2 * 0.35 - d1 * 0.12 - (zij ? 0.15 : 0); if (!best || s > best[2]) best = [Math.atan2(gz - w.z, gx - w.x), kracht((1.15 + d2 * 0.75) / Math.max(0.35, c) + d1 * 0.6 + 0.3), s];
  });
  if (best) return best; let b = doel[0] || l[0], m = 1e9; for (const q of doel) { const d = Math.hypot(q.x - w.x, q.z - w.z) + (pad(w.x, w.z, q.x, q.z, q, 0.9) ? 0 : 5); if (d < m) { m = d; b = q; } } return b ? [Math.atan2(b.z - w.z, b.x - w.x), 0.55, -9] : [0, 0.5, -9];
}
