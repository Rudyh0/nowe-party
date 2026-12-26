// De natuurkunde van een skeeballbaan, zonder beeld: rollen over het hout, via de bult omhoog, op het schuine bord tussen de ringen en door een gat naar beneden.
// x opzij, y omhoog, z naar de speler toe. Op het bord rekenen we met u (opzij), v (langs het bord omhoog) en h (hoogte boven het bord).
export const RB = 0.095, LB = 0.72, LY = 0.62, VOOR = 2.5, BULT = -1.15, BR = 0.62, BHOEK = 1.08, G = 9.81;   // LB: halve breedte van de baan, BULT: waar de bult begint, BR: straal van de bult
export const LIP = { z: BULT - Math.sin(BHOEK) * BR, y: LY + BR * (1 - Math.cos(BHOEK)) }, KANTEL = 0.67, BB = 1.06, BV = 2.6, BORD = { z: LIP.z - 0.25, y: 0.875 }, ACHTER = -4.12, MUUR = 1.42;   // BB: halve breedte van het bord, BV: lengte van het bord
const C = Math.cos(KANTEL), S = Math.sin(KANTEL), BY = LY + BR;   // BY: hoogte van het middelpunt van de bult
export const DIK = 0.02;   // halve dikte van een ringwand
// ringen: u, v, straal van de binnenkant, hoogte van de wand. Bij elke ring hoort een gat op het laagste punt.
export const RINGEN = [{ u: 0, v: 1.06, r: 0.8, h: 0.11, p: 20 }, { u: 0, v: 1.16, r: 0.56, h: 0.11, p: 30 }, { u: 0, v: 1.205, r: 0.32, h: 0.11, p: 40 }, { u: 0, v: 1.345, r: 0.145, h: 0.16, p: 50 }, { u: -0.86, v: 2.05, r: 0.145, h: 0.16, p: 100 }, { u: 0.86, v: 2.05, r: 0.145, h: 0.16, p: 100 }];
const RG = 0.125; for (const r of RINGEN) r.gat = { u: r.u, v: r.p >= 50 ? r.v : r.v - r.r + RG + 0.01, r: RG };
export const SCHOTJES = [-1, 1].map((k) => [k * BB, 2.4, k * 0.86, 2.25]);   // schuine schotjes boven de hoekringen, zodat daar nooit een bal blijft hangen
export const opBord = (u, v, h = 0) => [u, BORD.y + v * S + h * C, BORD.z - v * C + h * S];
export const opBult = (z) => (z >= BULT ? LY : BY - Math.sqrt(Math.max(0, BR * BR - (z - BULT) ** 2)));
const V0 = 3.1, V1 = 3.7;
export class Skeebaan {
  constructor(feit, v) { this.v = v; this.feit = feit || (() => {}); this.ballen = []; this.rest = 0; }
  // kracht 0,62 en recht: precies in de 50
  gooi(b, kracht, hoek, x = 0, z = VOOR - 0.15) {
    const v = this.v || V0 + V1 * kracht, d = z - BORD.z + 0.98, naar = Math.max(-0.95, Math.min(0.95, hoek * 1.75)), vz = v / Math.sqrt(1 + ((naar - x) / d) ** 2); Object.assign(b, { x, y: LY + RB + 0.02, z, vx: (naar - x) / d * vz, vy: 0, vz: -vz, wx: -v / RB, wy: 0, wz: 0, t: 0, stil: 0, duw: 0, klaar: false, in: null }); if (!this.ballen.includes(b)) this.ballen.push(b); return b;
  }
  stap(dt) { this.rest = Math.min(this.rest + dt, 0.08); const h = 1 / 360; while (this.rest >= h) { this.rest -= h; for (const b of this.ballen) this.klein(b, h); this.samen(); if (this.ballen.some((b) => b.klaar)) this.ballen = this.ballen.filter((b) => !b.klaar); } }
  // botsing met een vlak of punt: normaal (nx, ny, nz) en hoe diep de bal erin zit; met wrijving, zodat de bal echt gaat rollen
  raak(b, nx, ny, nz, diep, e, naam, mu = 0.32) {
    b.x += nx * diep; b.y += ny * diep; b.z += nz * diep; const vn = b.vx * nx + b.vy * ny + b.vz * nz; if (vn >= 0) return; const terug = vn < -0.45 ? e : 0, j = -(1 + terug) * vn; if (vn < -0.7) this.feit(naam, b, -vn); b.vx += j * nx; b.vy += j * ny; b.vz += j * nz;
    // snelheid op het raakpunt: v + w x (-r n)
    const rx = -RB * nx, ry = -RB * ny, rz = -RB * nz; let sx = b.vx + b.wy * rz - b.wz * ry, sy = b.vy + b.wz * rx - b.wx * rz, sz = b.vz + b.wx * ry - b.wy * rx; const sn = sx * nx + sy * ny + sz * nz; sx -= sn * nx; sy -= sn * ny; sz -= sn * nz; const s = Math.hypot(sx, sy, sz); if (s < 1e-5) return; const i = Math.min(s * 2 / 7, mu * j) / s, ix = -sx * i, iy = -sy * i, iz = -sz * i; b.vx += ix; b.vy += iy; b.vz += iz; const q = 2.5 / (RB * RB); b.wx += (ry * iz - rz * iy) * q; b.wy += (rz * ix - rx * iz) * q; b.wz += (rx * iy - ry * ix) * q;
  }
  klein(b, h) {
    b.t += h; b.vy -= G * h; b.x += b.vx * h; b.y += b.vy * h; b.z += b.vz * h; const w = 1 - 0.05 * h; b.vx *= w; b.vz *= w;
    if (b.z > LIP.z - 0.02) {   // op de baan: hout, bult en de randen
      if (b.z >= BULT) { if (b.y < LY + RB) this.raak(b, 0, 1, 0, LY + RB - b.y, 0.25, 'hout'); }
      else { const dy = BY - b.y, dz = BULT - b.z, d = Math.hypot(dy, dz), a = Math.atan2(dz, dy); if (a <= BHOEK && d > BR - RB && b.y < BY) this.raak(b, 0, dy / d, dz / d, d - BR + RB, 0.1, 'hout'); }
      if (Math.abs(b.x) > LB - RB && b.y < opBult(Math.max(b.z, LIP.z)) + 0.28) { const s = Math.sign(b.x); this.raak(b, -s, 0, 0, Math.abs(b.x) - LB + RB, 0.45, 'rand'); }
    }
    this.punt(b, b.x, LIP.y, LIP.z, 0, 0.3, 'hout'); if (b.z < LIP.z && b.z > LIP.z - RB && b.y < LIP.y && b.y > 0.2) this.raak(b, 0, 0, -1, b.z - LIP.z + RB, 0.2, 'hout');   // de lip en de achterkant van de bult
    if (Math.abs(b.x) > LB - RB * 0.5 && Math.abs(b.z - LIP.z) < RB && b.y < MUUR) this.raak(b, 0, 0, b.z < LIP.z ? -1 : 1, RB - Math.abs(b.z - LIP.z), 0.25, 'rand');   // de schotten naast de bult
    if (b.z < LIP.z) {
      if (Math.abs(b.x) > BB - RB) { const s = Math.sign(b.x); this.raak(b, -s, 0, 0, Math.abs(b.x) - BB + RB, 0.4, 'rand'); } if (b.z < ACHTER + RB) this.raak(b, 0, 0, 1, ACHTER + RB - b.z, 0.15, 'net');
      const dy = b.y - BORD.y, dz = b.z - BORD.z, v = dy * S - dz * C, hh = dy * C + dz * S;
      if (v > 0 && v < BV && hh < 0.4) this.bord(b, v, hh); else if (v <= 0) this.punt(b, b.x, BORD.y, BORD.z, 0, 0.2, 'hout');
      if (b.y < 0.5) { b.klaar = true; this.feit('punt', b, b.in ? b.in.p : 10); return; }
    } else if (b.z > VOOR + 0.05) { b.klaar = true; this.feit('terug', b); return; }
    // een bal die blijft liggen krijgt een tikje; helpt dat niet, dan telt waar hij ligt
    if (Math.hypot(b.vx, b.vy, b.vz) < 0.06) { b.stil += h; if (b.stil > 0.3) { b.stil = 0; b.duw++; if (b.duw > 4) { b.klaar = true; this.feit('punt', b, 10); return; } b.vx += (b.x > 0 ? -1 : 1) * 0.35 * (b.duw % 2 ? 1 : -1); b.vy += 0.5; b.vz += 0.3; } } else b.stil = Math.max(0, b.stil - h * 0.5);
    if (!Number.isFinite(b.x + b.y + b.z) || b.y < -2 || b.t > 9) { b.klaar = true; this.feit('punt', b, 10); }
  }
  bord(b, v, hh) {
    // boven een gat houdt alleen de rand van het gat de bal nog tegen
    let gat = null; for (const r of RINGEN) if (Math.hypot(b.x - r.gat.u, v - r.gat.v) < r.gat.r) { gat = r; break; }
    if (gat && hh < RB) { const g = gat.gat, du = b.x - g.u, dv = v - g.v, d = Math.hypot(du, dv) || 1e-6, a = g.r - d; if (hh > -0.02) { const l = Math.hypot(a, hh) || 1e-6; if (l < RB) this.kaats(b, -du / d * a / l, -dv / d * a / l, hh / l, RB - l, 0, 'gat'); this.rem(b, 6 / 360); } else if (d > g.r - RB) this.kaats(b, -du / d, -dv / d, 0, d - g.r + RB, 0.1, 'gat'); if (hh < -RB * 0.9 && !b.in) { b.in = gat; this.feit('gat', b, gat.p); } if (hh < -0.27) { b.klaar = true; this.feit('punt', b, gat.p); return; } }
    else if (hh < RB && hh > -0.2 && !b.in) { this.kaats(b, 0, 0, 1, RB - hh, 0.2, 'bord'); this.rem(b, 1.5 / 360); }
    if (hh > RB * 1.02 && hh < 0.3 && Math.abs(b.vx) < 0.12) b.vx += (b.x >= 0 ? 1 : -1) * 1.6 / 360;   // bovenop een ring blijft een bal nooit liggen
    if (hh > 0.3) return; for (const r of RINGEN) { const du = b.x - r.u, dv = v - r.v, d = Math.hypot(du, dv) || 1e-6; if (Math.abs(d - r.r - DIK) > RB + DIK) continue; const q = Math.max(r.r, Math.min(r.r + 2 * DIK, d)), top = Math.max(0, Math.min(r.h, hh)), a = d - q, c = hh - top, l = Math.hypot(a, c); if (l < 1e-6) { const s = d < r.r + DIK ? -1 : 1; this.kaats(b, du / d * s, dv / d * s, 0, RB, 0.18, 'ring'); } else if (l < RB) this.kaats(b, du / d * a / l, dv / d * a / l, c / l, RB - l, 0.18, 'ring'); }
    if (hh < 0.2) for (const [u0, v0, u1, v1] of SCHOTJES) { const ex = u1 - u0, ey = v1 - v0, f = Math.max(0, Math.min(1, ((b.x - u0) * ex + (v - v0) * ey) / (ex * ex + ey * ey))), a = b.x - u0 - ex * f, c = v - v0 - ey * f, l = Math.hypot(a, c) || 1e-6; if (l < RB + DIK) this.kaats(b, a / l, c / l, 0, RB + DIK - l, 0.3, 'ring'); }
  }
  rem(b, k) { b.vx *= 1 - k; b.vy *= 1 - k; b.vz *= 1 - k; b.wx *= 1 - k; b.wy *= 1 - k; b.wz *= 1 - k; }   // rubber en vilt remmen de bal af
  // een botsing in de richtingen van het bord omzetten naar de wereld
  kaats(b, nu, nv, nh, diep, e, naam) { this.raak(b, nu, nv * S + nh * C, -nv * C + nh * S, diep, e, naam); }
  punt(b, px, py, pz, r, e, naam) { const dx = b.x - px, dy = b.y - py, dz = b.z - pz, d = Math.hypot(dx, dy, dz) || 1e-6; if (d < RB + r) this.raak(b, dx / d, dy / d, dz / d, RB + r - d, e, naam); }
  samen() { const l = this.ballen; for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) { const a = l[i], b = l[j], dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, d = Math.hypot(dx, dy, dz); if (d >= RB * 2 || d < 1e-6) continue; const nx = dx / d, ny = dy / d, nz = dz / d, o = RB - d / 2, v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny + (b.vz - a.vz) * nz; a.x -= nx * o; a.y -= ny * o; a.z -= nz * o; b.x += nx * o; b.y += ny * o; b.z += nz * o; if (v < 0) { const q = -v * 0.9; a.vx -= nx * q; a.vy -= ny * q; a.vz -= nz * q; b.vx += nx * q; b.vy += ny * q; b.vz += nz * q; if (v < -0.6) this.feit('bal', b, -v); } } }
}
