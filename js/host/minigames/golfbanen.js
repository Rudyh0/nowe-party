// Neongolf: de banen en de natuurkunde van het balletje, los van het beeld. Een baan is een raster van vakken van 1 bij 1, met muren langs de randen en 'dingen' die iets met de bal doen.
// Alles hangt alleen af van de tijd, zodat de computerspelers een slag vooraf kunnen doorrekenen.
export const R = 0.2, GAT = 0.4, ZW = 17, B = 24, H = 12, VMAX = 17.5, GRAS = 1, ZAND = 2, IJS = 3, DIEP = 4;
const TAU = Math.PI * 2, klem = (v, a, b) => (v < a ? a : v > b ? b : v), zacht = (t) => t * t * (3 - 2 * t);
export const snelheid = (k) => 1.1 + klem(k, 0, 1) ** 1.3 * (VMAX - 1.1);

export class Baan {
  constructor(def, spiegel = false, dobbel = Math.random) {
    this.def = def; this.id = def.id; this.naam = def.naam; this.sp = spiegel; this.cel = new Uint8Array(B * H); this.diag = new Uint8Array(B * H); this.muren = []; this.dingen = []; this.hf = null; def.bouw(this, dobbel); this.tee = [def.tee[0], this.z(def.tee[1])]; this.gat = [def.gat[0], this.z(def.gat[1])]; this.route = def.route.map(([x, z]) => [x, this.z(z)]); this.rand(); this.index();
    this.lengte = [0]; for (let i = this.route.length - 1; i > 0; i--) this.lengte.unshift(this.lengte[0] + Math.hypot(this.route[i][0] - this.route[i - 1][0], this.route[i][1] - this.route[i - 1][1]));
  }
  z(z) { return this.sp ? H - z : z; }
  // ------------------------------------------------------------ bouwen
  vak(x0, z0, x1, z1, k = GRAS) { if (this.sp) [z0, z1] = [H - z1, H - z0]; for (let x = x0; x < x1; x++) for (let z = z0; z < z1; z++) this.cel[z * B + x] = k; return this; }
  hoek(x, z, soort, n = 1) {   // een schuin afgesneden hoek; soort: a linksboven, b rechtsboven, c linksonder, d rechtsonder
    if (this.sp) { z = H - z; soort = { a: 'c', b: 'd', c: 'a', d: 'b' }[soort]; } const r = soort === 'b' || soort === 'd', o = soort === 'c' || soort === 'd'; for (let i = 0; i < n; i++) for (let j = 0; j < n - i; j++) { const k = (o ? z - 1 - j : z + j) * B + (r ? x - 1 - i : x + i); if (i + j === n - 1) this.diag[k] = ' abcd'.indexOf(soort); else this.cel[k] = 0; } return this;
  }
  hoogte(f) { this.hf = this.sp ? (x, z) => f(x, H - z) : f; return this; }
  muur(x0, z0, x1, z1, o = {}) { this.muren.push({ x0, z0: this.z(z0), x1, z1: this.z(z1), extra: true, ...o }); return this; }
  ding(t, o) { const d = { t, ...o }; for (const k of ['z']) if (d[k] !== undefined) d[k] = this.z(d[k]); if (this.sp) { for (const k of ['v', 'az', 'h', 'uz']) if (d[k] !== undefined && !(k === 'v' && t !== 'balk' && t !== 'draai')) d[k] = -d[k]; if (d.pad) d.pad = d.pad.map(([x, y, z]) => [x, y, H - z]); if (d.zUit !== undefined) d.zUit = H - d.zUit; } this.dingen.push(d); return this; }

  // welke randen van een vak hebben vloer? volgorde: boven, rechts, onder, links
  randen(x, z) { if (x < 0 || z < 0 || x >= B || z >= H) return 0; const k = this.cel[z * B + x]; if (!k) return 0; if (k === DIEP) return 16; return [15, 6, 12, 3, 9][this.diag[z * B + x]]; }
  rand() {   // muren langs de vloer, behalve bij een afgrond
    const l = []; for (let z = 0; z < H; z++) for (let x = 0; x < B; x++) {
      const e = this.randen(x, z), g = this.diag[z * B + x]; if (g && e && e !== 16) l.push([[x, z + 1, x + 1, z], [x, z, x + 1, z + 1], [x, z, x + 1, z + 1], [x, z + 1, x + 1, z]][g - 1]);
      for (const [bit, bx, bz, tegen, s] of [[1, 0, -1, 4, [x, z, x + 1, z]], [2, 1, 0, 8, [x + 1, z, x + 1, z + 1]], [4, 0, 1, 1, [x, z + 1, x + 1, z + 1]], [8, -1, 0, 2, [x, z, x, z + 1]]]) if (e !== 16 && e & bit) { const q = this.randen(x + bx, z + bz); if (q !== 16 && !(q & tegen)) l.push(s); }
    }
    // aan elkaar grenzende stukken in dezelfde richting worden één muur, anders hapert de bal op de naden
    for (let anders = true; anders;) { anders = false; for (let i = 0; i < l.length && !anders; i++) for (let j = i + 1; j < l.length; j++) { const a = l[i], b = l[j], p = [[a[0], a[1]], [a[2], a[3]]], q = [[b[0], b[1]], [b[2], b[3]]]; let hit = null; for (const m of [0, 1]) for (const n of [0, 1]) if (p[m][0] === q[n][0] && p[m][1] === q[n][1]) hit = [p[1 - m], q[1 - n], p[m]]; if (!hit) continue; const [u, v, w] = hit; if ((u[0] - w[0]) * (v[1] - w[1]) - (u[1] - w[1]) * (v[0] - w[0]) !== 0) continue; if ((u[0] - w[0]) * (v[0] - w[0]) + (u[1] - w[1]) * (v[1] - w[1]) > 0) continue; l[i] = [...u, ...v]; l.splice(j, 1); anders = true; break; } }
    this.muren.push(...l.map(([x0, z0, x1, z1]) => ({ x0, z0, x1, z1 })));
  }
  index() {
    for (const m of this.muren) { const L = Math.hypot(m.x1 - m.x0, m.z1 - m.z0), n = Math.max(1, Math.round(L)); let t = 0; for (let i = 0; i <= n; i++) { const x = m.x0 + (m.x1 - m.x0) * i / n, z = m.z0 + (m.z1 - m.z0) * i / n; t = Math.max(t, this.h(x, z)); } m.top = t + (m.hoog ?? 0.36); }
    this.per = Array.from({ length: B * H }, () => []); for (const m of this.muren) for (let z = 0; z < H; z++) for (let x = 0; x < B; x++) { const L2 = (m.x1 - m.x0) ** 2 + (m.z1 - m.z0) ** 2, f = klem(((x + 0.5 - m.x0) * (m.x1 - m.x0) + (z + 0.5 - m.z0) * (m.z1 - m.z0)) / L2, 0, 1); if (Math.hypot(m.x0 + (m.x1 - m.x0) * f - x - 0.5, m.z0 + (m.z1 - m.z0) * f - z - 0.5) < 1.1) this.per[z * B + x].push(m); }
  }
  h(x, z) { return this.hf ? this.hf(x, z) : 0; }
  soort(x, z) { const i = Math.floor(x), j = Math.floor(z); if (i < 0 || j < 0 || i >= B || j >= H) return 0; const k = this.cel[j * B + i]; if (!k || k === DIEP) return 0; const g = this.diag[j * B + i]; if (g) { const a = x - i, b = z - j; if (g === 1 ? a + b < 1 : g === 2 ? a - b > 0 : g === 3 ? b - a > 0 : a + b > 1) return 0; } return k; }
  // hoe ver is het nog, langs de route
  rest(x, z) { const r = this.route; let m = 1e9; for (let i = 1; i < r.length; i++) { const dx = r[i][0] - r[i - 1][0], dz = r[i][1] - r[i - 1][1], L2 = dx * dx + dz * dz, f = klem(((x - r[i - 1][0]) * dx + (z - r[i - 1][1]) * dz) / L2, 0, 1), d = Math.hypot(r[i - 1][0] + dx * f - x, r[i - 1][1] + dz * f - z); m = Math.min(m, d * 1.4 + Math.max(0, d - 2.3) * 9 + this.lengte[i] + Math.sqrt(L2) * (1 - f)); } return m; }
  plekken(n) { const l = []; for (let i = 0; i < n; i++) { const k = i % 4, r = Math.floor(i / 4); l.push([this.tee[0] + (r - (Math.ceil(n / 4) - 1) / 2) * 0.56, this.tee[1] + (k - (Math.min(4, n) - 1) / 2) * 0.6]); } return l; }

  // ------------------------------------------------------------ de bal
  bal(x, z) { return { x, z, y: this.h(x, z), vx: 0, vy: 0, vz: 0, op: true, stil: 0, rust: true, klaar: false, uit: false, pad: null, s: 0, rol: 0, wat: null }; }
  sla(b, hoek, kracht) { const v = snelheid(kracht); b.vx = Math.cos(hoek) * v; b.vz = Math.sin(hoek) * v; b.vy = 0; b.op = true; b.rust = false; b.stil = 0; b.rol = 0; }
  bots(b, x0, z0, x1, z1, e, wx = 0, wz = 0, w = 0, mx = 0, mz = 0) {   // bal tegen een muurtje; w: draaisnelheid om (mx, mz)
    const dx = x1 - x0, dz = z1 - z0, L2 = dx * dx + dz * dz || 1e-9, f = klem(((b.x - x0) * dx + (b.z - z0) * dz) / L2, 0, 1), px = x0 + dx * f, pz = z0 + dz * f; let nx = b.x - px, nz = b.z - pz; const d = Math.hypot(nx, nz); if (d >= R || d < 1e-6) return 0; nx /= d; nz /= d; b.x = px + nx * R; b.z = pz + nz * R; if (w) { wx -= w * (pz - mz); wz += w * (px - mx); } const vn = (b.vx - wx) * nx + (b.vz - wz) * nz; if (vn >= 0) return 0; b.vx -= (1 + e) * vn * nx; b.vz -= (1 + e) * vn * nz; return -vn;
  }
  // Eén tijdstap. t is de speltijd; meld(soort, kracht, ding) vertelt wat er gebeurde.
  stap(b, t, dt, meld = null) {
    if (b.klaar || b.uit) return; b.rol += dt;
    if (b.pad) { const p = b.pad; b.s += p.v * dt; if (p.t === 'loop') { const f = b.s / (TAU * p.R); if (f >= 1) { b.x = p.x + 0.12; b.z = b.lz + (p.zUit - p.z); b.y = this.h(b.x, b.z); b.vx = p.v0; b.vz = 0; b.vy = 0; b.op = true; b.pad = null; } else { const a = f * TAU; b.x = p.x + Math.sin(a) * p.R; b.y = p.R * (1 - Math.cos(a)); b.z = b.lz + (p.zUit - p.z) * zacht(f); } } else { const l = p.pad; let s = b.s, i = 0; while (i < l.length - 2 && s > p.L[i]) { s -= p.L[i]; i++; } if (i >= l.length - 2 && s >= p.L[i]) { const q = l[l.length - 1]; b.x = q[0]; b.y = q[1]; b.z = q[2]; b.vx = p.ux; b.vz = p.uz; b.vy = 0; b.op = false; b.pad = null; meld?.('eruit', 1, p); } else { const f = s / p.L[i], a = l[i], c = l[i + 1]; b.x = a[0] + (c[0] - a[0]) * f; b.y = a[1] + (c[1] - a[1]) * f; b.z = a[2] + (c[2] - a[2]) * f; } } return; }
    let mu = 1.25; const k0 = this.soort(b.x, b.z); if (b.op) mu = k0 === ZAND ? 9.5 : k0 === IJS ? 0.25 : 1.25; const c = k0 === ZAND ? 1.5 : k0 === IJS ? 0.12 : 0.52;
    for (const d of this.dingen) this.effect(d, b, t, dt, meld);
    if (b.pad) return;
    if (b.op) {
      let gx = 0, gz = 0; if (this.hf) { const e = 0.03; gx = (this.hf(b.x + e, b.z) - this.hf(b.x - e, b.z)) / (2 * e); gz = (this.hf(b.x, b.z + e) - this.hf(b.x, b.z - e)) / (2 * e); const f = ZW / (1 + gx * gx + gz * gz); b.vx -= gx * f * dt; b.vz -= gz * f * dt; }
      const v = Math.hypot(b.vx, b.vz), rem = (mu + c * v) * dt, f = v > rem ? (v - rem) / v : 0; b.vx *= f; b.vz *= f; const vs = gx * b.vx + gz * b.vz; b.x += b.vx * dt; b.z += b.vz * dt; const k = this.soort(b.x, b.z);
      if (!k) { b.op = false; b.vy = vs; } else { const y = this.h(b.x, b.z); if (this.hf) { const e = 0.03, ax = (this.hf(b.x + e, b.z) - this.hf(b.x - e, b.z)) / (2 * e), az = (this.hf(b.x, b.z + e) - this.hf(b.x, b.z - e)) / (2 * e); if ((vs - ax * b.vx - az * b.vz) / dt > ZW * 1.1 && vs > 0.4) { b.op = false; b.vy = vs; } } if (b.op) { b.y = y; b.vy = 0; } }
      // stil liggen
      if (b.op && v < 0.07 && Math.hypot(gx, gz) < 0.06) { b.stil += dt; if (b.stil > 0.12) { b.vx = b.vz = 0; b.rust = true; } } else b.stil = 0;
    } else {
      b.vy -= ZW * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; const k = this.soort(b.x, b.z); if (k) { const y = this.h(b.x, b.z); if (b.y <= y && b.y > y - 0.5) { let gx = 0, gz = 0; if (this.hf) { const e = 0.03; gx = (this.hf(b.x + e, b.z) - this.hf(b.x - e, b.z)) / (2 * e); gz = (this.hf(b.x, b.z + e) - this.hf(b.x, b.z - e)) / (2 * e); } const L = Math.sqrt(1 + gx * gx + gz * gz), nx = -gx / L, ny = 1 / L, nz = -gz / L, vn = b.vx * nx + b.vy * ny + b.vz * nz, e = -vn < 1.8 ? 0 : 0.4; if (vn < 0) { b.vx -= (1 + e) * vn * nx; b.vy -= (1 + e) * vn * ny; b.vz -= (1 + e) * vn * nz; if (vn < -1) meld?.('grond', -vn); } b.y = y; if (!e) { b.op = true; b.vy = 0; } } }
      if (b.y < -1.6) { b.uit = true; return; }
    }
    const i = Math.floor(b.x), j = Math.floor(b.z), l = i >= 0 && j >= 0 && i < B && j < H ? this.per[j * B + i] : this.muren; for (const m of l) if (b.y < m.top && b.y > m.top - 1.4) { const q = this.bots(b, m.x0, m.z0, m.x1, m.z1, 0.76); if (q > 0.5) meld?.('muur', q); }
    if (b.op) { const dx = this.gat[0] - b.x, dz = this.gat[1] - b.z, d = Math.hypot(dx, dz), v = Math.hypot(b.vx, b.vz); if (d < GAT && (v < 9 || (d < 0.17 && v < 13))) { b.klaar = true; b.rust = true; meld?.('gat', v); return; } if (d < 1.0 && v < 3.4) { const f = 4.4 * (1 - d) * dt / d; b.vx += dx * f; b.vz += dz * f; if (d < 0.75) b.stil = 0; } }
    if (b.rol > 15 && b.op) { b.vx = b.vz = 0; b.rust = true; }
  }
  // ------------------------------------------------------------ dingen op de baan
  effect(d, b, t, dt, meld) {
    switch (d.t) {
      case 'bumper': { if (b.y > 0.8) return; const dx = b.x - d.x, dz = b.z - d.z, q = Math.hypot(dx, dz), m = d.r + R; if (q >= m || q < 1e-6) return; const nx = dx / q, nz = dz / q, vn = b.vx * nx + b.vz * nz; b.x = d.x + nx * m; b.z = d.z + nz * m; if (vn < 0) { const uit = Math.max(5.2, -vn * 1.12); b.vx += (uit - vn) * nx; b.vz += (uit - vn) * nz; const v = Math.hypot(b.vx, b.vz); if (v > VMAX) { b.vx *= VMAX / v; b.vz *= VMAX / v; } meld?.('bumper', uit, d); } return; }
      case 'boost': { if (!b.op) return; const c = Math.cos(d.h), s = Math.sin(d.h), a = (b.x - d.x) * c + (b.z - d.z) * s, z = -(b.x - d.x) * s + (b.z - d.z) * c; if (Math.abs(a) > d.d / 2 || Math.abs(z) > d.b / 2) return; const v = b.vx * c + b.vz * s; if (v < d.max) { b.vx += c * d.k * dt; b.vz += s * d.k * dt; b.vx += s * (b.vx * s - b.vz * c) * -2.5 * dt; } if (b.boost !== d) meld?.('boost', 1, d); b.boost = d; return; }
      case 'wind': { if (Math.abs(b.x - d.x) < d.b / 2 && Math.abs(b.z - d.z) < d.d / 2) { b.vx += d.ax * dt; b.vz += (d.az || 0) * dt; b.stil = 0; } return; }
      case 'draai': { const dx = b.x - d.x, dz = b.z - d.z; if (!b.op || dx * dx + dz * dz > d.r * d.r) return; const wx = -d.v * dz, wz = d.v * dx, f = Math.min(1, dt * 2.6); b.vx += (wx - b.vx) * f; b.vz += (wz - b.vz) * f; b.stil = 0; return; }
      case 'balk': { if (b.y > 0.7) return; const a = d.v * t + (d.f || 0), n = d.n || 2, r2 = (b.x - d.x) ** 2 + (b.z - d.z) ** 2; if (r2 > (d.l + R + 0.1) ** 2) return; for (let i = 0; i < n; i++) { const h = a + i * TAU / n, q = this.bots(b, d.x, d.z, d.x + Math.cos(h) * d.l, d.z + Math.sin(h) * d.l, 0.7, 0, 0, d.v, d.x, d.z); if (q > 0.5) meld?.('muur', q, d); } return; }
      case 'schuif': { if (b.y > 0.8) return; const p = this.schuif(d, t), x = p.x, z = p.z, a = d.b / 2, c = d.d / 2; if (Math.abs(b.x - x) > a + R || Math.abs(b.z - z) > c + R) return; for (const [i, j, k, l] of [[-a, -c, a, -c], [a, -c, a, c], [a, c, -a, c], [-a, c, -a, -c]]) { const q = this.bots(b, x + i, z + j, x + k, z + l, 0.7, p.vx, p.vz); if (q > 0.5) meld?.('muur', q, d); } return; }
      case 'wiek': case 'bek': { if (b.y > 1.2 || !this.dicht(d, t)) return; const q = this.bots(b, d.x, d.z - d.b / 2, d.x, d.z + d.b / 2, 0.8); if (q > 0.4) meld?.(d.t, q, d); return; }
      case 'pijp': { if (b.y > 0.6 || (b.x - d.x) ** 2 + (b.z - d.z) ** 2 > d.r * d.r) return; b.pad = d; b.s = 0; d.L ??= d.pad.slice(1).map((q, i) => Math.hypot(q[0] - d.pad[i][0], q[1] - d.pad[i][1], q[2] - d.pad[i][2])); meld?.('erin', 1, d); return; }
      case 'loop': { if (!b.op || b.vx <= 0 || b.x < d.x - 0.05 || b.x > d.x + 0.35 || Math.abs(b.z - d.z) > d.b / 2) return; const v = b.vx; if (v * v < 2 * ZW * d.R * 1.35) { b.vx = -v * 0.75; b.x = d.x - 0.08; meld?.('terug', v, d); return; } b.pad = { ...d, v: v * 0.86, v0: v * 0.93 }; b.s = 0; b.lz = klem(b.z, d.z - d.b / 2 + 0.25, d.z + d.b / 2 - 0.25); meld?.('loop', v, d); return; }
      case 'spring': { if (!b.op || (b.x - d.x) ** 2 + (b.z - d.z) ** 2 > d.r * d.r) return; b.op = false; b.vy = d.vy; if (d.vx !== undefined) { b.vx = d.vx; b.vz = d.vz || 0; } meld?.('spring', 1, d); }
    }
  }
  schuif(d, t) { const f = Math.sin(d.w * t + (d.f || 0)), g = Math.cos(d.w * t + (d.f || 0)) * d.w; return { x: d.x + (d.ax || 0) * f, z: d.z + (d.az || 0) * f, vx: (d.ax || 0) * g, vz: (d.az || 0) * g }; }
  fase(d, t) { return ((t / d.per + (d.f || 0)) % 1 + 1) % 1; }
  dicht(d, t) { return this.fase(d, t) < d.toe; }
}

// ------------------------------------------------------------ zeven banen
const PI = Math.PI;
export const BANEN = [
  { id: 'krokodil', naam: 'De Krokodil', tip: 'Wacht tot zijn bek open is!', k: ['#39ff88', '#ffe14a'], tee: [1.9, 10], gat: [3.4, 2], route: [[1.9, 10], [21.6, 10], [21.6, 2], [3.4, 2]],
    bouw(v) { v.vak(0, 8, 24, 12).vak(19, 0, 24, 12).vak(1, 0, 24, 4).hoek(24, 12, 'd', 3).hoek(24, 0, 'b', 3).hoek(0, 8, 'a').hoek(0, 12, 'c').hoek(1, 0, 'a').hoek(1, 4, 'c').vak(6, 0, 9, 2, ZAND).hoogte((x, z) => (z < 6 ? 0.95 * Math.exp(-(((x - 13) / 1.5) ** 2)) : 0)); v.ding('bek', { x: 10.5, z: 10, b: 4, per: 3.0, toe: 0.46 }).ding('boost', { x: 15, z: 10, b: 2.4, d: 1.8, h: 0, k: 40, max: 12 }).ding('bumper', { x: 21.5, z: 6, r: 0.6 }); } },
  { id: 'slurf', naam: 'De Olifantenslurf', tip: 'Mik op de slurf, of spring over de kloof.', k: ['#4fd8ff', '#ff5fd2'], tee: [1.8, 6], gat: [22, 6], route: [[1.8, 6], [7.6, 4.4], [16.8, 5.8], [22, 6]],
    bouw(v) { v.vak(0, 2, 9, 10).vak(9, 7, 11, 10).vak(11, 7, 14, 10, DIEP).vak(14, 1, 24, 11).hoek(0, 2, 'a', 2).hoek(0, 10, 'c', 2).hoek(24, 1, 'b', 3).hoek(24, 11, 'd', 3).hoek(14, 1, 'a', 2).hoogte((x, z) => (x > 7.4 && x < 11.01 && z > 6.9 ? 1.05 * klem((x - 7.4) / 3.6, 0, 1) ** 1.4 : 0)).muur(6.4, 2.6, 8.2, 3.85).muur(8.2, 4.95, 6.4, 6.2); v.ding('pijp', { x: 8.0, z: 4.4, r: 0.58, v: 10, dier: 1, pad: [[8.0, 0.1, 4.4], [8.35, 0.75, 4.4], [8.8, 1.9, 4.4], [9.7, 2.6, 4.4], [11.5, 2.5, 4.4], [13.5, 2.35, 4.4], [14.3, 1.9, 4.5], [15.2, 1.0, 5.0]], ux: 4.4, uz: 2.1, kleur: '#ff5fd2' }).ding('balk', { x: 19.2, z: 6, l: 1.9, v: 1.5 }).ding('bumper', { x: 17.2, z: 2.9, r: 0.5 }).ding('bumper', { x: 17.2, z: 9.1, r: 0.5 }); } },
  { id: 'looping', naam: 'De Slangenlooping', tip: 'Sla hard genoeg, anders rol je terug.', k: ['#b66bff', '#39ff88'], tee: [1.8, 10], gat: [21.6, 2.9], route: [[1.8, 10], [7, 10], [7.4, 8], [16, 9], [21.4, 9], [21.6, 2.9]],
    bouw(v) { v.vak(0, 7, 16, 11).vak(16, 7, 18, 11, DIEP).vak(18, 7, 19, 11).vak(19, 1, 24, 11).hoek(24, 11, 'd', 3).hoek(24, 1, 'b').hoek(19, 1, 'a').hoek(0, 11, 'c').hoek(0, 7, 'a').hoogte((x) => (x > 12.6 && x < 16.01 ? 1.0 * ((x - 12.6) / 3.4) ** 1.5 : 0)).muur(7.0, 7, 7.0, 9.0, { hoog: 0.7 }).muur(7.42, 9.0, 7.42, 11, { hoog: 0.7 }).muur(4.4, 9.0, 7.42, 9.0).vak(20, 5, 21, 6, ZAND); v.ding('boost', { x: 4.6, z: 10, b: 1.8, d: 1.9, h: 0, k: 46, max: 12.5 }).ding('loop', { x: 7, z: 10, b: 2, R: 1.75, zUit: 8 }).ding('boost', { x: 10.4, z: 8, b: 1.8, d: 1.6, h: 0, k: 44, max: 12 }).ding('schuif', { x: 21.5, z: 5.0, b: 1.7, d: 0.4, ax: 1.4, w: 1.5 }); } },
  { id: 'molen', naam: 'De Molen', tip: 'Tussen de wieken door, daarna flipperen.', k: ['#ff8a3a', '#4fd8ff'], tee: [1.8, 6], gat: [22.2, 6], route: [[1.8, 6], [10, 6], [13.4, 6], [16, 7.6], [22.2, 6]],
    bouw(v) { v.vak(0, 3, 9, 9).vak(9, 5, 11, 7).vak(11, 0, 24, 12).hoek(0, 3, 'a', 2).hoek(0, 9, 'c', 2).hoek(11, 0, 'a', 3).hoek(11, 12, 'c', 3).hoek(24, 0, 'b', 4).hoek(24, 12, 'd', 4).hoek(9, 3, 'b').hoek(9, 9, 'd').vak(20, 5, 21, 7, ZAND); v.ding('wiek', { x: 10, z: 6, b: 2, per: 1.5, toe: 0.42 }); for (const [x, z, r] of [[14.6, 2.9, 0.55], [14.6, 9.1, 0.55], [17.4, 6, 0.65], [20.2, 2.9, 0.5], [20.2, 9.1, 0.5]]) v.ding('bumper', { x, z, r }); } },
  { id: 'vulkaan', naam: 'De Vulkaan', tip: 'Te zacht en je rolt terug naar beneden.', k: ['#ff4d3a', '#ffc53d'], tee: [1.8, 6], gat: [16.6, 6], route: [[1.8, 6], [16.6, 6]],
    bouw(v) { v.vak(0, 1, 24, 11).hoek(0, 1, 'a', 3).hoek(0, 11, 'c', 3).hoek(24, 1, 'b', 3).hoek(24, 11, 'd', 3).vak(6, 1, 9, 3, DIEP).vak(6, 9, 9, 11, DIEP).hoogte((x, z) => { const r = Math.hypot(x - 16.6, z - 6); return r > 4.6 ? 0 : r > 1.35 ? 1.5 * zacht((4.6 - r) / 3.25) : 1.5 - 0.5 * (1 - (r / 1.35) ** 2); }); v.ding('schuif', { x: 9.6, z: 6, b: 0.5, d: 1.5, az: 2.6, w: 1.15 }).ding('schuif', { x: 11.4, z: 6, b: 0.5, d: 1.5, az: 2.6, w: 1.15, f: PI }); } },
  { id: 'draaischijf', naam: 'De Carrousel', tip: 'De schijf neemt je bal mee.', k: ['#ff5fd2', '#ffe14a'], tee: [1.8, 6], gat: [22, 6], route: [[1.8, 6], [12, 6], [22, 6]],
    bouw(v) { v.vak(0, 1, 24, 11).hoek(0, 1, 'a', 3).hoek(0, 11, 'c', 3).hoek(24, 1, 'b', 3).hoek(24, 11, 'd', 3).vak(9, 9, 15, 11, IJS); v.ding('draai', { x: 12, z: 6, r: 3.4, v: 1.25 }).ding('balk', { x: 12, z: 6, l: 2.7, v: 1.25, n: 3 }).ding('wind', { x: 12, z: 1.8, b: 5, d: 1.6, ax: -9 }).ding('bumper', { x: 18.4, z: 3.6, r: 0.55 }).ding('bumper', { x: 18.4, z: 8.4, r: 0.55 }); } },
  { id: 'buizen', naam: 'De Buizenpost', tip: 'Drie buizen. Eén komt vlak bij de hole uit.', k: ['#4f8cff', '#39ff88'], tee: [1.8, 6], gat: [22, 6], route: [[1.8, 6], [8.1, 6], [16.4, 6], [22, 6]],
    bouw(v, dobbel) {
      v.vak(0, 0, 9, 12).vak(15, 0, 24, 12).hoek(0, 0, 'a', 3).hoek(0, 12, 'c', 3).hoek(9, 0, 'b').hoek(9, 12, 'd').hoek(24, 0, 'b', 3).hoek(24, 12, 'd', 3).hoek(15, 0, 'a').hoek(15, 12, 'c').vak(17, 9, 20, 12, ZAND); const uit = [[16.4, 6, 6.2, 0], [16.4, 1.7, 5.0, 0.4], [16.4, 10.3, 7.5, -0.6]], in_ = [2, 6, 10], kl = ['#ff5fd2', '#ffe14a', '#39ff88'];
      for (let i = 2; i > 0; i--) { const j = Math.floor(dobbel() * (i + 1)); [uit[i], uit[j]] = [uit[j], uit[i]]; } in_.forEach((z, i) => { const [x, u, ux, uz] = uit[i], h = 0.9 + i * 0.75; v.ding('pijp', { x: 8.0, z, r: 0.62, v: 10.5, kleur: kl[i], pad: [[8.0, 0.1, z], [8.9, 0.35, z], [9.8, h, z + (u - z) * 0.12], [11.4, h + 0.35, z + (u - z) * 0.4], [13.2, h + 0.35, z + (u - z) * 0.72], [14.8, Math.max(0.8, h * 0.8), u], [16.4, 0.7, u]], ux, uz }); }); v.ding('balk', { x: 19.4, z: 6, l: 1.7, v: -1.7 }).muur(6.6, 3.4, 8.7, 4.0).muur(6.6, 8.6, 8.7, 8.0);
    } },
];
export function kiesBaan(vorige, dobbel = Math.random) { const l = BANEN.filter((b) => b.id !== vorige); return new Baan(l[Math.floor(dobbel() * l.length)], dobbel() < 0.5, dobbel); }

// ------------------------------------------------------------ vooraf doorrekenen, voor de computerspelers
export function proef(baan, van, t0, hoek, kracht, max = 9) { const b = baan.bal(van.x, van.z); baan.sla(b, hoek, kracht); const dt = 1 / 90; let t = t0; for (let i = 0; i < max / dt && !b.rust && !b.klaar && !b.uit; i++) { baan.stap(b, t, dt); t += dt; } return b.klaar ? -2 : b.uit ? baan.rest(van.x, van.z) + 7 : baan.rest(b.x, b.z); }
export class Denker {
  constructor(baan, van, t, n = 46) { Object.assign(this, { baan, van: { x: van.x, z: van.z }, t, n, i: 0, best: null, w: 1e9 }); const r = baan.route; let k = r.length - 1, m = 1e9; for (let i = 1; i < r.length; i++) { const L = baan.rest(van.x, van.z); if (baan.lengte[i] < L - 0.6 && baan.lengte[i] >= 0 && L - baan.lengte[i] < m) { m = L - baan.lengte[i]; k = i; } } this.mik = Math.atan2(r[k][1] - van.z, r[k][0] - van.x); }
  // een paar proefslagen; geeft true als hij klaar is met denken
  denk(keer = 2) { for (let q = 0; q < keer && this.i < this.n; q++, this.i++) { let h, k; if (this.i < this.n * 0.6 || !this.best) { h = this.i % 3 === 2 ? Math.random() * TAU : this.mik + (Math.random() - 0.5) * (this.i % 3 ? 1.5 : 0.5); k = 0.12 + Math.random() * 0.88; } else { h = this.best[0] + (Math.random() - 0.5) * 0.16; k = klem(this.best[1] + (Math.random() - 0.5) * 0.16, 0.03, 1); } const w = proef(this.baan, this.van, this.t, h, k) + k * 0.15; if (w < this.w) { this.w = w; this.best = [h, k]; } if (this.w < -1 && this.i > 8) this.i = this.n; } return this.i >= this.n; }
}
