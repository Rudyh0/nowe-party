// Natuurkunde voor de poppetjes, met een knipoog naar GTA 4: ze hebben gewicht.
// Gewicht: leunen, natrillen, door de knieën zakken en met de armen maaien als ze bijna omgaan.
// Lappenpop: na een harde klap valt het hele lijf los over de grond, met armen en benen die nog proberen te redden wat er te redden valt.
// Alles is alleen beeld. De plek van een speler (obj.position) blijft van het spel zelf, dus het verandert niets aan wie er wint.
import { THREE, klem } from './hulp.js';

const S = Math.sin, C = Math.cos, OP = new THREE.Vector3(0, 1, 0), NEER = new THREE.Vector3(0, -1, 0);
const STIJF = new Set(['zit', 'stuur', 'roei', 'hengel', 'lig', 'duim']);   // wie zit, wiebelt niet uit zichzelf

export class Gewicht {
  constructor() { this.x = this.z = this.vx = this.vz = 0; this.ax = this.az = 0; this.k = this.kv = 0; this.ux = this.uy = this.uz = 0; this.p = null; this.maai = 0; this.pitch = this.roll = 0; }
  stoot(dx, dz, kracht = 3) { this.vx += dx * kracht; this.vz += dz * kracht; }
  // p = de houding die eraan komt. Past hem aan en onthoudt hoe scheef het hele lijf staat.
  update(pop, dt, p) {
    const o = pop.obj.position, s = pop.obj.scale.x || 1; if (!this.p) { this.p = o.clone(); return; } if (!(dt > 0)) { this.p.copy(o); return; }
    let ux = (o.x - this.p.x) / dt / s, uy = (o.y - this.p.y) / dt / s, uz = (o.z - this.p.z) / dt / s; this.p.copy(o); if (Math.abs(ux) + Math.abs(uz) > 45 || Math.abs(uy) > 45) { ux = this.ux; uy = 0; uz = this.uz; }   // verplaatst door het spel: geen klap
    const h = Math.min(dt, 0.05), f = 1 - Math.exp(-h * 26), dx = (ux - this.ux) * f, dz = (uz - this.uz) * f, land = this.uy < -2.6 && uy > this.uy * 0.35 ? -this.uy : 0; this.ux += dx; this.uz += dz; this.uy = uy;
    if (land) this.kv += Math.min(3.4, land * 0.3); const los = STIJF.has(pop.pose) ? 0 : pop.emoteNu ? 0.25 : 1;
    // het bovenlijf blijft achter bij elke verandering (traagheid) en leunt daarna juist mee
    const g = 1 - Math.exp(-h * 7); this.ax += (dx / h - this.ax) * g; this.az += (dz / h - this.az) * g; const tx = klem(this.ax * 0.01 + this.ux * 0.03, -0.3, 0.3), tz = klem(this.az * 0.01 + this.uz * 0.03, -0.3, 0.3), W = 7.6, D = 2 * 0.25 * W;
    this.vx -= dx * 0.85; this.vz -= dz * 0.85; this.vx += (-(this.x - tx) * W * W - this.vx * D) * h; this.vz += (-(this.z - tz) * W * W - this.vz * D) * h; this.x += this.vx * h; this.z += this.vz * h; const L = Math.hypot(this.x, this.z); if (L > 0.72) { this.x *= 0.72 / L; this.z *= 0.72 / L; }
    this.kv += (-this.k * 260 - this.kv * 15) * h; this.k = klem(this.k + this.kv * h, -0.05, 0.2);
    const y = pop.obj.rotation.y, lx = (this.x * C(y) - this.z * S(y)) * los, lz = (this.x * S(y) + this.z * C(y)) * los; this.pitch = lz * 0.42; this.roll = -lx * 0.42;
    const plus = (n, a, b, c) => { const q = p[n] || [0, 0, 0]; p[n] = [q[0] + a, q[1] + b, q[2] + c]; }; plus('romp', lz * 0.62, 0, -lx * 0.62); plus('hoofd', -lz * 0.55, 0, lx * 0.55);
    // bijna om: armen wijd en maaien, en een pas opzij om overeind te blijven
    const A = klem((Math.min(L, 0.72) - 0.17) * 2.6, 0, 1) * los; this.maai += (A - this.maai) * (1 - Math.exp(-h * (A > this.maai ? 22 : 5))); const m = this.maai, t = pop.t * 19;
    if (m > 0.25) p.hard = 1; if (m > 0.02) { plus('aL', C(t) * m * 0.8 - m * 0.3, 0, m * (1.25 + S(t) * 0.5)); plus('aR', C(t + 2.4) * m * 0.8 - m * 0.3, 0, -m * (1.25 + S(t + 2.4) * 0.5)); plus('bL', -S(t * 0.7) * m * 0.45, 0, m * 0.16); plus('bR', S(t * 0.7) * m * 0.45, 0, -m * 0.16); plus('kL', m * 0.35, 0, 0); plus('kR', m * 0.35, 0, 0); }
    const zak = Math.max(0, this.k) * (los ? 1 : 0); if (zak > 0.003) { const b = Math.acos(1 - Math.min(0.2, zak) / 0.42); p.y -= zak; plus('bL', -b, 0, 0.05); plus('bR', -b, 0, -0.05); plus('kL', b * 2, 0, 0); plus('kR', b * 2, 0, 0); plus('aL', 0, 0, zak * 2.4); plus('aR', 0, 0, -zak * 2.4); }
  }
  leeg() { this.x = this.z = this.vx = this.vz = this.k = this.kv = this.ax = this.az = this.ux = this.uy = this.uz = 0; this.p = null; }
}

// ---------------------------------------------------------------- lappenpop
// Vijftien punten met stokken ertussen. L is de kant van +x.
const [HEUP, NEK, KOP, SL, SR, EL, ER, HL, HR, DL, DR, KL, KR, VL, VR] = Array.from({ length: 15 }, (_, i) => i);
const STRAAL = [0.17, 0.15, 0.35, 0.07, 0.07, 0.055, 0.055, 0.075, 0.075, 0.09, 0.09, 0.075, 0.075, 0.09, 0.09], LICHT = [0.5, 0.6, 0.75, 0.7, 0.7, 1.2, 1.2, 1.5, 1.5, 0.7, 0.7, 1.1, 1.1, 1.35, 1.35];
const VAST = [HEUP, NEK, SL, SR, DL, DR];
const MIN = [[KL, KR, 0.13], [VL, VR, 0.17], [HL, HEUP, 0.23], [HR, HEUP, 0.23], [HL, KOP, 0.4], [HR, KOP, 0.4], [EL, HEUP, 0.22], [ER, HEUP, 0.22], [KL, KOP, 0.45], [KR, KOP, 0.45], [VL, HEUP, 0.22], [VR, HEUP, 0.22], [KL, NEK, 0.24], [KR, NEK, 0.24]];
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _x = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _qi = new THREE.Quaternion(), _m = new THREE.Matrix4(), _w = new THREE.Vector3();
const LEDEN = [['aL', 'eL', SL, EL, HL], ['aR', 'eR', SR, ER, HR], ['bL', 'kL', DL, KL, VL], ['bR', 'kR', DR, KR, VR]], GEWR = ['lijf', 'romp', 'hoofd', 'aL', 'aR', 'eL', 'eR', 'bL', 'bR', 'kL', 'kR'];
const STAP = 1 / 90, OPTIJD = 0.6;

// De ruimte waarin iemand mag vallen: wanden (x0, x1, z0, z1) en blokken, rond {x, z, r, h} of recht {x, z, hx, hz, h}. blok is een functie, want blokken kunnen verdwijnen.
export const ruimte = ({ x0 = -1e6, x1 = 1e6, z0 = -1e6, z1 = 1e6, blok }) => (p, r) => {
  p.x = Math.min(x1 - r, Math.max(x0 + r, p.x)); p.z = Math.min(z1 - r, Math.max(z0 + r, p.z)); if (!blok) return;
  for (const b of blok()) {
    const dx = p.x - b.x, dz = p.z - b.z, op = b.h + r - p.y; if (op <= 0) continue; if (b.r) { const d = Math.hypot(dx, dz) || 1e-4, m = b.r + r - d; if (m <= 0) continue; if (op < m) p.y += op; else { p.x += dx / d * m; p.z += dz / d * m; } continue; }
    const mx = b.hx + r - Math.abs(dx), mz = b.hz + r - Math.abs(dz); if (mx <= 0 || mz <= 0) continue; if (op < mx && op < mz) p.y += op; else if (mx < mz) p.x += Math.sign(dx || 1) * mx; else p.z += Math.sign(dz || 1) * mz;
  }
};
export class Lappenpop {
  // vx, vy, vz: snelheid van de klap. draai: hoe hard hij kukelt. onder: geraakt aan de benen, dus het hoofd gaat de andere kant op.
  // grond: hoogte van de vloer. val: in het niets, hij tuimelt tot sta(). duur: zo lang voor hij opkrabbelt.
  constructor(pop, o = {}) {
    this.pop = pop; this.o = { vx: 0, vy: 3, vz: 0, draai: 5, duur: 0.8, glad: 0.1, ...o }; this.t = 0; this.rest = 0; this.fase = 'los'; const g = pop.g, obj = pop.obj, s = this.s = obj.scale.x || 1; this.grond = o.val ? -1e6 : o.grond ?? obj.position.y; this.r = Math.random() * 6;
    obj.updateWorldMatrix(true, true); _m.copy(obj.parent ? obj.parent.matrixWorld : _m.identity()).invert(); const w = (n, x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(n.matrixWorld).applyMatrix4(_m);
    this.p = [w(g.lijf, 0, 0, 0), w(g.hoofd, 0, 0, 0), w(g.hoofd, 0, 0.36, 0), w(g.aL, 0, 0, 0), w(g.aR, 0, 0, 0), w(g.eL, 0, 0, 0), w(g.eR, 0, 0, 0), w(g.hL, 0, 0, 0), w(g.hR, 0, 0, 0), w(g.bL, 0, 0, 0), w(g.bR, 0, 0, 0), w(g.kL, 0, 0, 0), w(g.kR, 0, 0, 0), w(g.kL, 0, -0.21, 0), w(g.kR, 0, -0.21, 0)];
    // de vaste maten van het lijf, los van de houding waarin hij toevallig stond
    const L = (a, b) => a.distanceTo(b) * s, rust = { [HEUP]: _a.clone().set(0, 0, 0), [NEK]: g.hoofd.position.clone(), [SL]: g.aL.position.clone(), [SR]: g.aR.position.clone(), [DL]: g.bL.position.clone(), [DR]: g.bR.position.clone() }; this.stok = [];
    for (let i = 0; i < VAST.length; i++) for (let j = i + 1; j < VAST.length; j++) this.stok.push([VAST[i], VAST[j], L(rust[VAST[i]], rust[VAST[j]]), 1]); const kop = rust[NEK].clone(); kop.y += 0.36; this.stok.push([NEK, KOP, 0.36 * s, 1], [KOP, SL, L(kop, rust[SL]), 0.22], [KOP, SR, L(kop, rust[SR]), 0.22], [KOP, HEUP, kop.y * s, 0.12]);
    for (const [, b, i, j, k] of LEDEN) this.stok.push([i, j, g[b].position.length() * s, 1], [j, k, (k === HL || k === HR ? 0.2 : 0.21) * s, 1]);
    // beginsnelheid: de klap plus een kukel om de heup
    const { vx, vy, vz, draai } = this.o, V = Math.hypot(vx, vz) || 1, d = o.onder ? -1 : 1, ax = vz / V * draai * d, az = -vx / V * draai * d; this.q = this.p.map((p) => { _a.copy(p).sub(this.p[HEUP]).divideScalar(s); return p.clone().sub(_b.set(vx - az * _a.y, vy + az * _a.x - ax * _a.z, vz + ax * _a.y).multiplyScalar(STAP)); });
    this.volg = obj.position.clone(); this.kijk = new THREE.Vector3(vx / V, 0, vz / V); this.bewaar = null;
  }
  land(grond, duur) { this.o.val = false; this.grond = grond; this.o.duur = this.t + duur; }   // na een vlucht toch ergens neerkomen
  sta() { if (this.fase === 'los') { this.fase = 'op'; this.t = 0; const g = this.pop.g; this.bewaar = { p: g.wortel.position.clone(), q: g.wortel.quaternion.clone(), g: GEWR.map((n) => g[n].quaternion.clone()) }; } }
  // Na de gewone beweging: zolang hij los is, bepalen de punten de houding. Bij het opstaan loopt dat soepel over in de gewone houding.
  na(dt) {
    this.t += dt; const g = this.pop.g; if (this.fase === 'op') { const f = klem(this.t / OPTIJD, 0, 1), e = f * f * (3 - 2 * f), B = this.bewaar; g.wortel.position.lerpVectors(B.p, _a.copy(g.wortel.position), e); g.wortel.quaternion.slerpQuaternions(B.q, _q.copy(g.wortel.quaternion), e); GEWR.forEach((n, i) => { g[n].quaternion.slerpQuaternions(B.g[i], _q.copy(g[n].quaternion), Math.min(1, e * 1.25)); }); return f < 1; }
    this.rest = Math.min(0.12, this.rest + dt); while (this.rest >= STAP) { this.rest -= STAP; this.reken(STAP); } this.meeloop(dt); if (!Number.isFinite(this.p[HEUP].x + this.p[KOP].y + this.p[VL].z)) return false; this.zet(klem(this.t / 0.09, 0.35, 1)); if (!this.o.val && this.t > this.o.duur) this.sta(); return true;
  }
  as() { const p = this.p; _y.copy(p[NEK]).sub(p[HEUP]).normalize(); _x.copy(p[SL]).sub(p[SR]); _z.crossVectors(_x, _y).normalize(); _x.crossVectors(_y, _z); }
  reken(h) {
    const { p, q, s, o } = this, G = 23 * s * h * h, vloer = this.grond, lucht = p[HEUP].y - vloer > 0.62 * s; this.hoog = lucht; for (let i = 0; i < 15; i++) { _a.copy(p[i]).sub(q[i]).multiplyScalar(lucht ? 0.999 : 0.994); const L = _a.length(), M = 26 * s * h; if (L > M) _a.multiplyScalar(M / L); q[i].copy(p[i]); p[i].add(_a); p[i].y -= G; }
    // spieren: in de lucht maaien, vlak voor de grond de handen vooruit, op de grond slap en languit
    this.as(); const t = this.t * 15 + this.r, na = this.t - (this.landT ?? this.t), k = (lucht ? 95 : 70 * Math.exp(-na * 3.2) + 9) * h * h, trek = (i, bij, x, y, z, kr) => { _w.copy(p[bij]).addScaledVector(_x, x * s).addScaledVector(_y, y * s).addScaledVector(_z, z * s).sub(p[i]); p[i].addScaledVector(_w, Math.min(0.5, kr)); }; if (!lucht) this.landT ??= this.t;
    for (const [m, sc, ha, el, dij, kn, vo, f] of [[1, SL, HL, EL, DL, KL, VL, 0], [-1, SR, HR, ER, DR, KR, VR, 2.6]]) {
      if (lucht) { trek(ha, sc, m * (0.3 + 0.08 * S(t + f)), 0.12 + 0.24 * S(t + f), 0.2 * C(t + f) + 0.08, k); trek(vo, dij, m * 0.12, -0.32, 0.24 * S(t * 0.8 + f), k); if (p[ha].y - vloer < 1.3 * s) p[ha].addScaledVector(this.kijk, 0.16 * s * k); } else { trek(ha, sc, m * 0.32, 0.05 + m * 0.06, 0.05, k); trek(vo, dij, m * 0.12, -0.4, 0.02, k); }
      _w.copy(p[dij]).add(p[vo]).multiplyScalar(0.5).addScaledVector(_z, 0.1 * s).sub(p[kn]); p[kn].addScaledVector(_w, 0.05); _w.copy(p[sc]).add(p[ha]).multiplyScalar(0.5).addScaledVector(_z, -0.06 * s).sub(p[el]); p[el].addScaledVector(_w, 0.03);   // knieën buigen naar voren, ellebogen naar achteren
    }
    for (let n = 0; n < 5; n++) {
      for (const [i, j, L, st] of this.stok) { _a.copy(p[j]).sub(p[i]); const d = _a.length() || 1e-4, a = LICHT[i], b = LICHT[j]; _a.multiplyScalar((d - L) / d / (a + b) * st); p[i].addScaledVector(_a, a); p[j].addScaledVector(_a, -b); }
      for (const [i, j, L] of MIN) { _a.copy(p[j]).sub(p[i]); const d = _a.length() || 1e-4, W = L * s; if (d < W) { _a.multiplyScalar((d - W) / d * 0.5); p[i].add(_a); p[j].sub(_a); } }
      for (let i = 0; i < 15; i++) { const r = vloer + STRAAL[i] * s; if (p[i].y < r) { if (!n) { const v = p[i].y - q[i].y; if (v < -0.022 * s) { this.o.plof?.(-v / h); q[i].y = r + v * 0.34; } else q[i].y = r; q[i].x += (p[i].x - q[i].x) * o.glad; q[i].z += (p[i].z - q[i].z) * o.glad; } p[i].y = r; } if (o.ruimte) o.ruimte(p[i], STRAAL[i] * s); }
    }
  }
  // De plek van het spel is de baas: de pop schuift mee en wordt er zacht naartoe getrokken.
  meeloop(dt) { const o = this.pop.obj.position, { p, q } = this, dx = o.x - this.volg.x, dy = o.y - this.volg.y, dz = o.z - this.volg.z, ver = Math.hypot(dx, dz) > 2.5 * this.s; this.volg.copy(o); if (ver) { for (let i = 0; i < 15; i++) { p[i].x += dx; p[i].z += dz; q[i].x += dx; q[i].z += dz; } } void dy;
    const f = 1 - Math.exp(-dt * (this.o.val ? 12 : 5.5)), x = (o.x - p[HEUP].x) * f, z = (o.z - p[HEUP].z) * f, y = this.o.val ? (o.y + 0.55 * this.s - p[HEUP].y) * f : 0; for (let i = 0; i < 15; i++) { p[i].x += x; p[i].y += y; p[i].z += z; q[i].x += x; q[i].y += y; q[i].z += z; } }
  zet(f) {
    const { p, s } = this, g = this.pop.g, obj = this.pop.obj; this.as(); _m.makeBasis(_x, _y, _z); _q.setFromRotationMatrix(_m); _qi.copy(obj.quaternion).invert().multiply(_q);   // _q: lijf in de wereld
    g.wortel.quaternion.slerp(_qi, f); _a.copy(p[HEUP]).sub(obj.position).applyQuaternion(_q2.copy(obj.quaternion).invert()).divideScalar(s); _b.set(0, g.lijf.position.y, 0).applyQuaternion(g.wortel.quaternion); this.pop._vx = _b.x; this.pop._vz = _b.z; g.wortel.position.lerp(_a.sub(_b), f);
    const nul = _q2.identity(); g.lijf.quaternion.slerp(nul, f); g.romp.quaternion.slerp(nul, f); const W = _q.clone(), Wi = W.clone().invert(); _a.copy(p[KOP]).sub(p[NEK]).normalize().applyQuaternion(Wi); g.hoofd.quaternion.slerp(_q2.setFromUnitVectors(OP, _a), f);
    for (const [a, b, i, j, k] of LEDEN) { _a.copy(p[j]).sub(p[i]).normalize().applyQuaternion(Wi); _q2.setFromUnitVectors(NEER, _a); g[a].quaternion.slerp(_q2, f); _q.copy(W).multiply(_q2).invert(); _b.copy(p[k]).sub(p[j]).normalize().applyQuaternion(_q); g[b].quaternion.slerp(_q2.setFromUnitVectors(NEER, _b), f); }
  }
}
