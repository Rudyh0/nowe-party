// De natuurkunde van een muntenschuiver, zonder beeld. Een munt is een platte schijf die nooit op zijn kant blijft staan: daardoor kunnen er
// honderden tegelijk liggen, schuiven en stapelen zonder dat de laptop het zwaar krijgt.
// x is opzij, y omhoog, z naar de speler toe. Achter staat het schuifplateau (bovenkant op y = HP), daarvoor ligt de vaste bodem (y = 0) tot de rand op z = VOOR.
export const HP = 0.2, VOOR = 1.05, WAND = -0.95, SLAG = [-0.42, 0.06], RM = 0.125, DM = 0.034;   // WAND: achterwand die de munten op het plateau tegenhoudt, SLAG: voorkant van het plateau, ingetrokken en uitgeschoven
export const RAND = 0.02;
const lang = (a, b) => Math.sqrt(a * a + b * b);   // Math.hypot is hier een stuk trager

export class Schuifbak {
  // W: halve breedte. muren: x-plekken van tussenschotjes boven de voorste rand (alleen voor het beeld en de telling)
  constructor(W, feit) { this.W = W; this.feit = feit || (() => {}); this.l = []; this.t = 0; this.zf = SLAG[0]; this.vf = 0; this.rest = 0; this.cel = 0.5; this.tempo = 1; this.nr = 0; this.vrij = []; }
  // soort: 0 munt, 1.. prijs. r: straal, d: dikte, m: gewicht
  leg(x, y, z, o = {}) { const p = { x, y, z, px: x, py: y, pz: z, vx: o.vx || 0, vy: o.vy || 0, vz: o.vz || 0, r: o.r ?? RM, d: o.d ?? DM, m: o.m ?? 1, soort: o.soort || 0, van: o.van ?? -1, val: 0, tx: 0, tz: 0, ta: 0, tb: 0, gier: Math.random() * 6.28, wv: 0, id: this.nr++, sx: 0, sz: 0, sn: 0, op: 0, rol: o.rol || 0, rolv: o.rolv || 0, lucht: 1 }; this.l.push(p); return p; }
  stap(dt) { this.rest = Math.min(this.rest + dt, 0.07); const h = 1 / 90; while (this.rest >= h) { this.rest -= h; this.klein(h); } }
  klein(h) {
    const l = this.l, W = this.W, n = l.length; this.t += h * this.tempo; const f = 0.5 - 0.5 * Math.cos(this.t * 1.45), zf = SLAG[0] + (SLAG[1] - SLAG[0]) * f; this.vf = (zf - this.zf) / h; const dz = zf - this.zf; this.zf = zf;
    // voorspellen
    for (let i = 0; i < n; i++) { const p = l[i]; p.px = p.x; p.py = p.y; p.pz = p.z; p.vy -= 9 * h; if (p.vy < -5) p.vy = -5; p.x += p.vx * h; p.y += p.vy * h; p.z += p.vz * h; p.sx = p.sz = p.sn = 0; p.op = 0; p.bodem = 0; }
    // buren zoeken met een raster
    // kop[vak] is de eerste munt in dat vak, vlg[munt] de volgende: zo hoeft er niets opgeruimd te worden
    const c = this.cel, kol = Math.ceil((W * 2 + 1) / c) + 2, rijen = Math.ceil(5 / c) + 2, V = kol * rijen; if (!this.kop || this.kop.length < V) this.kop = new Int32Array(V); if (!this.vlg || this.vlg.length < n) this.vlg = new Int32Array(n + 256); const kop = this.kop.fill(-1), vlg = this.vlg; for (let i = n - 1; i >= 0; i--) { const p = l[i]; if (p.val) continue; const k = Math.min(V - 1, Math.max(0, Math.floor((p.x + W + 1) / c) + kol * Math.floor((p.z + 2) / c))); vlg[i] = kop[k]; kop[k] = i; p.k = k; }
    const paren = (this.P ??= []); let m = 0; for (let i = 0; i < n; i++) { const p = l[i]; if (p.val) continue; for (let e = 0; e < 5; e++) { const vak = p.k + (e < 2 ? e : kol + e - 3); if (vak >= V) continue; for (let j = kop[vak]; j >= 0; j = vlg[j]) { if (e === 0 && j <= i) continue; const o = l[j], R = p.r + o.r, dx = o.x - p.x, ez = o.z - p.z; if (dx * dx + ez * ez < R * R * 1.1 && Math.abs(o.y - p.y) < (p.d + o.d) * 0.75) { paren[m++] = p; paren[m++] = o; } } } } paren.length = m;
    for (let r = 0; r < 5; r++) {
      const laatst = r === 4; for (let k = 0; k < m; k += 2) {
        const a = paren[k], b = paren[k + 1], R = a.r + b.r, H = (a.d + b.d) / 2, dx = b.x - a.x, dy = b.y - a.y, ez = b.z - a.z, d2 = dx * dx + ez * ez; if (d2 >= R * R || dy >= H || dy <= -H) continue; const d = Math.sqrt(d2) || 1e-5, u = d / R, v = Math.abs(dy) / H, u2 = u * u, v2 = v * v, s = u2 * u2 + v2 * v2; if (s >= 1) continue;
        // platte schijven als superellips: midden op elkaar duwt omhoog, naast elkaar duwt opzij, en de overgang daartussen is vloeiend
        const q = Math.sqrt(Math.sqrt(s)) || 0.02, gu = 4 * u2 * u / R, gv = 4 * v2 * v / H, L = lang(gu, gv) || 1e-6, nd = gu / L, ny = gv / L * Math.sign(dy || (b.id > a.id ? 1 : -1)), diep = Math.min(0.03, (1 - q) / Math.max(1e-4, (nd * u / d * d / R + Math.abs(ny) * v / H * H / H) || 1e-4) * 0.62), wa = 1 / a.m, wb = 1 / b.m, w = wa + wb, nx = nd * dx / d, nz = nd * ez / d; const pa = diep * wa / w, pb = diep * wb / w;
        a.x -= nx * pa; a.z -= nz * pa; a.y -= ny * pa; b.x += nx * pb; b.z += nz * pb; b.y += ny * pb;
        // wrijving tussen lagen: de bovenste gaat mee met de onderste
        if (Math.abs(ny) > 0.35) { const o = ny > 0 ? b : a, e = ny > 0 ? a : b; let rx = (o.x - o.px) - (e.x - e.px), rz = (o.z - o.pz) - (e.z - e.pz); const rl = lang(rx, rz), mx = diep * 0.55 + 0.00035; if (rl > 1e-7) { const g = Math.min(1, mx / rl) * 0.5; rx *= g; rz *= g; o.x -= rx * o.m / (o.m + e.m) * 2 * 0.8; o.z -= rz * 0.8; e.x += rx * 0.2; e.z += rz * 0.2; } if (laatst) { o.sx += (e.x - o.x) / o.r; o.sz += (e.z - o.z) / o.r; o.sn++; o.op = 1; } }
      }
      for (let i = 0; i < n; i++) { const p = l[i]; if (p.val) continue; this.vloer(p, dz, laatst); }
    }
    for (let i = n - 1; i >= 0; i--) {
      const p = l[i]; p.vx = (p.x - p.px) / h; p.vy = (p.y - p.py) / h; p.vz = (p.z - p.pz) / h; const steun = p.bodem || p.op; if (steun) { p.lucht = 0; const dm = p.bodem ? 0.8 : 0.9; if (!p.bodem) { p.vx *= dm; p.vz *= dm; } if (p.vy > 0.35) p.vy = 0.35; } else p.lucht += h; const v = lang(p.vx, p.vz); if (v > 2.2) { p.vx *= 2.2 / v; p.vz *= 2.2 / v; }
      // kantelen is alleen voor het oog: een munt helt weg van waar hij wordt opgetild, en tuimelt als hij valt
      let ta = 0, tb = 0; if (!p.val && !p.bodem && p.sn) { ta = p.sz / p.sn * 0.26; tb = -p.sx / p.sn * 0.26; } const over = p.z - VOOR; if (!p.val && over > -p.r * 0.9 && p.y < HP) ta += Math.max(0, over / p.r + 0.35) * 0.5; const g = Math.min(1, h * (p.val ? 0 : 14)); p.ta += (ta - p.ta) * g; p.tb += (tb - p.tb) * g; if (p.val) { p.ta += p.wv * h; } if (p.rol && steun) p.rol *= 1 - h * 10; else if (p.rol) p.rol += p.rolv * h;
      if (!p.val && p.z > VOOR + p.r * 0.06 && p.y < 0.3) { p.val = 1; p.vz = Math.max(p.vz, 0.35); p.wv = 5 + Math.random() * 5; this.feit('over', p); } if (p.y < -0.85) { l.splice(i, 1); this.feit('binnen', p); } else if (!Number.isFinite(p.x + p.y + p.z)) l.splice(i, 1);
    }
  }
  vloer(p, dz, laatst) {
    const { W, zf } = this, hd = p.d / 2; if (p.x < -W + p.r) p.x = -W + p.r; if (p.x > W - p.r) p.x = W - p.r;
    const opPlat = p.z < zf; if (opPlat) { const y = HP + hd; if (p.y < y) { if (p.y > y - 0.1) { p.y = y; p.bodem = 1; const g = 0.82; const rx = p.x - p.px, rz = p.z - p.pz - dz; p.x -= rx * g; p.z -= rz * g; } else { p.z = Math.max(p.z, zf); } } if (p.z < WAND + p.r) p.z = WAND + p.r; }
    if (p.y < HP - 0.004 && p.z - p.r < zf && !opPlat) p.z = zf + p.r;   // de voorkant van het plateau duwt alles op de bodem naar voren
    else if (p.y < HP + hd * 0.7 && !opPlat && p.z - p.r * 0.55 < zf && p.y > HP - 0.1 && p.y > hd * 3) { p.z += 0.0016; }
    if (!opPlat || p.y < HP - 0.1) { if (p.y < hd && p.z < VOOR + p.r * 0.05) { p.y = hd; p.bodem = 1; const g = 0.86; p.x -= (p.x - p.px) * g * 0.6; p.z -= (p.z - p.pz) * g * (p.z - p.r < zf + 0.002 ? 0 : 0.6); } }
    void laatst;
  }
  get aantal() { return this.l.length; }
}
