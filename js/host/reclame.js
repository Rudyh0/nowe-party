// De reclame van Van Slooten Tweewielers: een aapje met een trommel op een witte achtergrond.
// De slagen volgen de klok van het geluid zelf, zodat de stokken precies op de drie poms van de jingle neerkomen.
import { THREE, bouw, KLEUR, klem, TAU, bord as neon } from '../gedeeld/hulp.js';
import { basisLicht } from '../gedeeld/licht.js';
import { Toneel } from './motor.js';
import { geluid } from './geluid.js';

export const POMS = [4.1, 4.95, 5.82];   // op deze seconden klinkt een pom
const P = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), ZANG = [1.3, 3.5], TEL = 0.835;
const VACHT = '#8a5530', LICHT = '#f1c79a', DUUR = 7.15;
const glad = (t) => { t = klem(t, 0, 1); return t * t * (3 - 2 * t); };
export class Reclame extends Toneel {
  constructor() {
    super({ fov: 30 }); const s = this.scene; s.background = new THREE.Color(1.25, 1.25, 1.25); this.omgevingSterk = 0.6; basisLicht(s, { vanaf: [4, 11, 8], bereik: 6, zon: 1.7, hemel: 1.35, lucht: '#ffffff', grond: '#e9e4de', map: 1024 }); const vl = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.22 })); vl.rotation.x = -P / 2; vl.receiveShadow = true; s.add(vl);
    const A = this.aap = new THREE.Group(); s.add(A); this.lijf = new THREE.Group(); this.kop = new THREE.Group(); A.add(this.lijf); this.lijf.add(this.kop);
    // zittend lijf met de benen wijd
    this.lijf.add(bouw((b) => { b.bol(0.82, VACHT, { y: 0.98, sy: 1.12, sz: 0.86 }); b.bol(0.62, LICHT, { y: 0.92, z: 0.27, sy: 1.12, sz: 0.8 }); b.doos(0.44, 0.24, 0.12, '#1d6fd1', { y: 1.68, z: 0.72, r: 0.05, laag: 'glans' }); for (const k of [-1, 1]) b.kegel(0.19, 0.36, KLEUR.rood, { x: k * 0.21, y: 1.68, z: 0.74, rz: k * P / 2, laag: 'glans' }); b.bol(0.1, KLEUR.goud, { y: 1.68, z: 0.82, laag: 'glans' }); }));
    A.add(bouw((b) => { for (const k of [-1, 1]) { b.tussen(V(k * 0.5, 0.36, 0.1), V(k * 1.18, 0.3, 1.0), 0.27, VACHT, { seg: 16 }); b.bol(0.27, VACHT, { x: k * 1.18, y: 0.3, z: 1.0 }); b.bol(0.3, VACHT, { x: k * 0.5, y: 0.38, z: 0.1 }); b.groep({ x: k * 1.3, y: 0.34, z: 1.3, ry: k * 0.35 }, (g) => { g.bol(0.32, LICHT, { sx: 0.85, sy: 1.15, sz: 0.5, y: 0.08 }); for (let i = 0; i < 4; i++) g.bol(0.1, LICHT, { x: (i - 1.5) * 0.15, y: 0.42 - Math.abs(i - 1.5) * 0.04, z: 0.02 }); g.bol(0.12, LICHT, { x: -k * 0.32, y: 0.12 }); }); } }));
    // staart
    const st = new THREE.CatmullRomCurve3([V(0, 0.3, -0.6), V(0.9, 0.18, -0.9), V(1.55, 0.6, -0.7), V(1.5, 1.35, -0.5), V(1.05, 1.5, -0.45), V(1.1, 1.15, -0.45)]); this.staart = new THREE.Mesh(new THREE.TubeGeometry(st, 40, 0.1, 10), new THREE.MeshStandardMaterial({ color: VACHT, roughness: 0.75 })); this.staart.castShadow = true; A.add(this.staart);
    // kop
    this.kop.position.set(0, 2.42, 0.08); this.kop.add(bouw((b) => {
      b.bol(0.8, VACHT, { sx: 1.04 }); for (const k of [-1, 1]) { b.bol(0.33, VACHT, { x: k * 0.92, y: 0.06, sz: 0.5 }); b.bol(0.22, '#f3a98a', { x: k * 0.94, y: 0.06, z: 0.09, sz: 0.4 }); b.bol(0.36, LICHT, { x: k * 0.25, y: 0.16, z: 0.5, sz: 0.85 }); b.bol(0.13, '#f59a86', { x: k * 0.5, y: -0.2, z: 0.6, sz: 0.4 }); } b.bol(0.5, LICHT, { y: -0.27, z: 0.46, sx: 1.12, sy: 0.78, sz: 0.86 }); b.bol(0.075, '#4a2a18', { x: -0.07, y: -0.1, z: 0.89, sy: 0.6 }); b.bol(0.075, '#4a2a18', { x: 0.07, y: -0.1, z: 0.89, sy: 0.6 });
      for (let i = 0; i < 5; i++) b.staaf(0.06, 0.2, VACHT, { x: (i - 2) * 0.1, y: 0.86 - Math.abs(i - 2) * 0.03, z: 0.1, rz: -(i - 2) * 0.32 });
    })); this.ogen = [-1, 1].map((k) => { const g = new THREE.Group(); g.position.set(k * 0.25, 0.2, 0.74); g.add(bouw((b) => { b.bol(0.16, '#ffffff', { sz: 0.6, sy: 1.15, laag: 'glans' }); b.bol(0.095, '#1c1418', { z: 0.075, sz: 0.6, laag: 'glans' }); b.bol(0.032, '#fff', { x: 0.035, y: 0.05, z: 0.13, laag: 'gloei', seg: 8 }); })); this.kop.add(g); return g; }); this.brauw = [-1, 1].map((k) => { const m = bouw((b) => b.staaf(0.035, 0.18, '#5d3620', { rz: P / 2 })); m.position.set(k * 0.25, 0.47, 0.76); this.kop.add(m); return m; });
    this.mond = new THREE.Group(); this.mond.position.set(0, -0.36, 0.855); this.mond.add(bouw((b) => { b.bol(0.24, '#6b1420', { sz: 0.35, laag: 'glans' }); b.bol(0.15, '#ff7a86', { y: -0.09, z: 0.04, sy: 0.6, sz: 0.4, laag: 'glans' }); })); this.kop.add(this.mond);
    // trommel tussen de benen
    this.trom = new THREE.Group(); this.trom.position.set(0, 0, 1.18); this.trom.add(bouw((b) => { b.cil(0.66, 0.6, 0.86, KLEUR.rood, { y: 0.45, laag: 'glans', seg: 40 }); for (const y of [0.06, 0.88]) b.ring(y > 0.5 ? 0.67 : 0.61, 0.055, KLEUR.goud, { y, rx: P / 2, laag: 'metaal' }); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, c = (i + 0.5) / 10 * TAU, e = (i + 1) / 10 * TAU; b.tussen(V(Math.cos(a) * 0.69, 0.84, Math.sin(a) * 0.69), V(Math.cos(c) * 0.63, 0.1, Math.sin(c) * 0.63), 0.016, '#fff4dc', { seg: 5 }); b.tussen(V(Math.cos(c) * 0.63, 0.1, Math.sin(c) * 0.63), V(Math.cos(e) * 0.69, 0.84, Math.sin(e) * 0.69), 0.016, '#fff4dc', { seg: 5 }); } })); this.vel = bouw((b) => b.cil(0.64, 0.64, 0.05, '#fffaf0', { y: 0.9, seg: 40 })); this.trom.add(this.vel); s.add(this.trom);
    // armen en stokken: elk beeldje opnieuw tussen schouder, elleboog, hand en stokpunt gelegd
    const staaf = (r, k, laag) => { const g = bouw((b) => b.cil(r, r, 1, k, { seg: 14, laag })); s.add(g); return g; }, bol = (r, k) => { const g = bouw((b) => b.bol(r, k)); s.add(g); return g; }; this.arm = [-1, 1].map((k) => ({ k, boven: staaf(0.17, VACHT), onder: staaf(0.15, VACHT), el: bol(0.17, VACHT), sch: bol(0.21, VACHT), hand: bol(0.2, LICHT), stok: staaf(0.04, '#d9a05a', 'glans'), punt: bouw((b) => b.bol(0.085, '#c98a45', { sy: 1.2, laag: 'glans' })) })); for (const a of this.arm) s.add(a.punt);
    // teksten die op de slagen in beeld springen
    const T = (t, o) => { const m = neon(t, { w: 1024, h: 220, achter: null, gloed: false, ...o }); m.visible = false; s.add(m); return m; }; this.titel = T('Van Slooten\nTweewielers', { h: 420, breed: 5.6, kleur: ['#1d6fd1', '#e0263c'], y: 4.62, z: -0.9 }); this.pom = [T('POM!', { w: 512, breed: 2.7, kleur: '#ffc53d', x: 1.95, y: 1.75, z: 1.2 }), T('POM!', { w: 512, breed: 2.7, kleur: '#23c268', x: -1.95, y: 1.75, z: 1.2 }), T('POM!!!', { w: 640, breed: 3.4, kleur: '#e0263c', x: 0, y: 0.62, z: 2.6 })]; this.pom[0].rotation.z = -0.16; this.pom[1].rotation.z = 0.16;
    this.golven = POMS.map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 48), new THREE.MeshBasicMaterial({ color: '#ffc53d', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })); m.rotation.x = -P / 2; m.position.set(0, 0.95, 1.18); s.add(m); return m; });
    this.eigen = 0; this.geslagen = 0; this.loopt = false; this.zetCamera([0, 2.6, 10.6], [0, 2.3, 0]); this.houding(0);
  }
  tijd() { return geluid.reclameTijd() ?? this.eigen; }
  begin() { this.eigen = 0; this.geslagen = 0; this.loopt = true; }
  get klaar() { return this.tijd() >= DUUR; }
  // Eén slag: 0 = stok op het vel, 1 = hoog in de lucht. Omhoog kost tijd, omlaag gaat snel, en hij raakt precies op tijd.
  hoogte(t, k) { let h = 0.32 + 0.05 * Math.sin(t / TEL * TAU); POMS.forEach((p, i) => { if (!(i === 2 || (i === 0 ? k > 0 : k < 0))) return; const d = t - p, H = i === 2 ? 1.25 : 1; if (d > -0.56 && d <= -0.13) h = 0.32 + (H - 0.32) * glad((d + 0.56) / 0.43); else if (d > -0.13 && d <= 0) h = H * (1 - ((d + 0.13) / 0.13) ** 2); else if (d > 0 && d < 0.4) h = d < 0.05 ? 0 : 0.32 * glad((d - 0.05) / 0.2) + Math.sin((d - 0.05) / 0.35 * P) * 0.16; }); return h; }
  houding(t) {
    const slag = POMS.map((p) => t - p), klap = slag.reduce((m, d) => Math.max(m, d >= 0 ? Math.exp(-d * 9) : 0), 0), tel = Math.max(0, t) / TEL * P, zing = t > ZANG[0] && t < ZANG[1] ? 0.35 + 0.65 * Math.abs(Math.sin((t - ZANG[0]) * 11.5)) : slag.some((d) => d > -0.03 && d < 0.3) ? 1 : 0.12;
    const wip = Math.abs(Math.sin(tel)); this.lijf.position.y = wip * 0.05 - klap * 0.09; this.lijf.scale.set(1 + klap * 0.05, 1 - klap * 0.06, 1 + klap * 0.05); this.lijf.rotation.z = Math.sin(tel) * 0.05; this.kop.rotation.set(0.05 + klap * 0.2 - 0.08 * wip, 0, Math.sin(tel) * 0.13); this.kop.position.y = 2.42 + wip * 0.04; this.staart.rotation.y = Math.sin(tel) * 0.12;
    const knip = (t % 1.9) > 1.8 ? 0.1 : 1; for (const [i, o] of this.ogen.entries()) { o.scale.y = klap > 0.35 ? 0.16 : knip; this.brauw[i].position.y = 0.47 + (slag.some((d) => d > -0.5 && d < 0) ? 0.12 : 0) - klap * 0.06; this.brauw[i].rotation.z = (i ? 1 : -1) * klap * 0.4; } this.mond.scale.set(0.8 + zing * 0.35, 0.12 + zing * 0.95, 1);
    const L1 = 0.78, L2 = 0.74, ver = this.lijf.position.y; for (const a of this.arm) {
      const h = this.hoogte(t, a.k), S = V(a.k * 0.7, 1.52 + ver, 0.18), hand = V(a.k * (0.62 + h * 0.42), 1.2 + h * 1.35, 1.02 - h * 0.22), hoek = -0.2 + h * 1.55, punt = hand.clone().add(V(-a.k * 0.42 * Math.max(0.2, 1 - h * 0.55), Math.sin(hoek) * 0.62, Math.cos(hoek) * 0.3 + 0.02)); if (h < 0.4) punt.y = 0.99 + h * 1.15;
      const d = hand.clone().sub(S), D = Math.min(d.length(), L1 + L2 - 0.02), a1 = Math.acos(klem((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D), -1, 1)), r = d.clone().normalize(), op = V(a.k * 0.9, -0.55, -0.35), zij = op.sub(r.clone().multiplyScalar(op.dot(r))).normalize(), E = S.clone().addScaledVector(r, Math.cos(a1) * L1).addScaledVector(zij, Math.sin(a1) * L1);
      this.leg(a.boven, S, E); this.leg(a.onder, E, hand); this.leg(a.stok, hand.clone().add(hand.clone().sub(punt).multiplyScalar(0.22)), punt); a.sch.position.copy(S); a.el.position.copy(E); a.hand.position.copy(hand); a.punt.position.copy(punt); a.puntY = punt.y;
    }
    this.vel.position.y = -klap * 0.05; this.trom.scale.set(1 + klap * 0.07, 1 - klap * 0.09, 1 + klap * 0.07); const pop = (m, d, na = 0.62) => { m.visible = d >= 0 && d < na; if (m.visible) m.scale.setScalar(d < 0.09 ? 0.3 + d / 0.09 * 0.95 : 1.25 - Math.min(1, (d - 0.09) / 0.12) * 0.25); }; this.pom.forEach((m, i) => pop(m, slag[i], i === 2 ? 1.2 : 0.62)); pop(this.titel, t - 1.32, 99); this.golven.forEach((m, i) => { const d = slag[i]; m.visible = d >= 0 && d < 0.6; if (m.visible) { m.scale.setScalar(0.6 + d * 5); m.material.opacity = 0.9 * (1 - d / 0.6); } });
  }
  leg(m, a, b) { const d = b.clone().sub(a), L = d.length() || 0.001; m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.divideScalar(L)); m.scale.set(1, L, 1); }
  update(dt) { if (this.loopt) this.eigen += dt; const t = this.loopt ? this.tijd() : 0; this.houding(t); while (this.geslagen < 3 && t >= POMS[this.geslagen]) { const i = this.geslagen++; this.schud = i === 2 ? 0.16 : 0.07; this.deeltjes.spuit({ pos: V(0, 1.1, 1.3), n: i === 2 ? 70 : 24, snel: i === 2 ? 6 : 4, maat: 0.14 }); } super.update(dt); }
}
