// Skeeball: veeg de bal over de baan omhoog, de ringen in. Iedereen een eigen baan in een eigen vak.
import { MiniSpel, V, THREE, bouw, KLEUR, tint, klem, tussen, basisLicht, Poppetje, ui, neon, Lampjes, TAU, zacht } from './basis.js';
import { indeling } from './western.js';

const BALLEN = 10, KANTEL = 0.72, BORD = V(0, 2.1, -5.4);   // midden van het schuine bord
// ringen op het bord: [x, y op het bord, straal, punten]
const RINGEN = [[0, 0.62, 0.34, 50], [0, 0.62, 0.72, 40], [0, 0.42, 1.14, 30], [0, 0.18, 1.56, 20], [-1.32, 1.62, 0.3, 100], [1.32, 1.62, 0.3, 100]];
const opBord = (x, y, h = 0) => V(BORD.x + x, BORD.y + y * Math.sin(KANTEL) + h * Math.cos(KANTEL), BORD.z - y * Math.cos(KANTEL) + h * Math.sin(KANTEL));
export class Skeeball extends MiniSpel {
  constructor(c) {
    super(c, { fov: 42 }); const s = this.scene, L = this.L, n = this.spelers.length; s.background = new THREE.Color('#2a1024'); this.omgevingSterk = 0.45; basisLicht(s, { vanaf: [2, 12, 8], bereik: 13, zon: 1.8, hemel: 0.95, lucht: '#ffe3c4', grond: '#6a1a2a', map: 2048 });
    this.w = this.spelers.map((sp, i) => { const x = (i - (n - 1) / 2) * 5, g = new THREE.Group(); g.position.x = x; s.add(g); g.add(bouw((b) => {
      b.doos(3.4, 0.5, 9.4, '#c98a4a', { y: 0.05, z: 0.9, r: 0.04, onder: '#8a5530', laag: 'glans' }); for (let q = -1; q <= 1; q++) b.doos(0.04, 0.02, 9.2, '#8a5530', { x: q * 0.85, y: 0.31, z: 0.9, r: 0 }); for (const k of [-1, 1]) { b.doos(0.28, 0.9, 9.6, sp.kleur, { x: k * 1.86, y: 0.3, z: 0.9, r: 0.08, laag: 'glans' }); b.doos(0.32, 4.4, 5.2, sp.kleur, { x: k * 2.16, y: 2.2, z: -5.7, r: 0.12, laag: 'glans' }); } b.doos(3.5, 0.4, 1.4, '#e8b06a', { y: 0.52, z: -3.7, rx: 0.42, r: 0.05, laag: 'glans' });
      b.groep({ x: BORD.x, y: BORD.y, z: BORD.z, rx: KANTEL - Math.PI / 2 + 0 }, () => {}); b.doos(4.4, 5.6, 0.3, '#5a0c1d', { y: 4.4, z: -8.4, r: 0.1 }); b.doos(4.6, 1.5, 0.5, KLEUR.goud, { y: 6.2, z: -8.1, r: 0.15, laag: 'glans' }); }));
      const bord = new THREE.Group(); bord.position.copy(BORD); bord.rotation.x = -(Math.PI / 2 - KANTEL); bord.add(bouw((b) => { b.doos(4.05, 4.6, 0.2, '#1d6b44', { y: 0.35, z: -0.12, r: 0.06 }); for (const [a, q, r, p] of [...RINGEN].reverse()) { const k = { 100: KLEUR.rood, 50: KLEUR.rood, 40: KLEUR.goud, 30: '#fff4dc', 20: '#2f9bff' }[p]; b.cil(r, r, 0.03, p >= 50 ? '#14080c' : tint('#1d6b44', p === 40 ? -0.35 : p === 30 ? -0.15 : 0.1), { x: a, y: q, z: 0.01 + p * 0.0006, rx: Math.PI / 2, seg: 32 }); b.ring(r, 0.065, k, { x: a, y: q, z: 0.13, laag: 'glans' }); } })); g.add(bord); for (const [a, q, r, p] of RINGEN) { const t = neon(String(p), { w: 200, h: 110, breed: p === 100 ? 0.5 : 0.52, achter: null, gloed: false, kleur: '#fff' }); t.position.set(a, p === 100 ? q + 0.46 : p === 50 ? q : q - r + 0.17, 0.2); bord.add(t); }
      g.add(neon('SKEEBALL', { w: 640, h: 170, breed: 4.1, kleur: '#fff', achter: '#8a0d20', rand: KLEUR.goud, y: 6.2, z: -7.8 })); const p = new Poppetje({ ...sp.pop, obj: 'geen' }, { geenFiets: true }); p.obj.position.set(-2.9, -0.2, 3.6); p.obj.rotation.y = Math.PI - 0.5; g.add(p.obj); L.lijn([[x - 2.3, 5.4, -7.8], [x + 2.3, 5.4, -7.8], [x + 2.3, 7.0, -7.8], [x - 2.3, 7.0, -7.8], [x - 2.3, 5.4, -7.8]], 0.32, [KLEUR.goud, '#fff'], { soort: 'loop', snel: 1.6, maat: 0.32 }); for (const k of [-1, 1]) L.lijn([[x + k * 1.86, 0.82, 5.4], [x + k * 1.86, 0.82, -3.4]], 0.5, [KLEUR.goud, KLEUR.rood], { soort: 'loop', snel: 1.4, maat: 0.28 }); const cam = new THREE.PerspectiveCamera(42, 1, 0.1, 80); cam.position.set(x, 5.6, 8.2); cam.lookAt(x, 2.0, -3.6); return { s: sp, g, p, cam, n: 0, over: BALLEN, bezig: 0, ballen: [], x0: x, wachten: 0 }; });
    s.add(bouw((b) => { b.doos(60, 0.1, 40, '#7d0b1d', { y: -0.25, r: 0 }); b.doos(60, 14, 0.4, '#3a1230', { y: 6, z: -9.2, r: 0 }); })); this.lampenAf(); this.zetCamera([0, 6, 12], [0, 2, -3]); this.teken = (rd, b, h, motor) => this.tekenVakken(rd, b, h, motor);
  }
  besturing() { return { s: 'veeg', titel: 'Veeg de bal omhoog', sub: `Nog ${BALLEN} ballen. Niet te hard!`, stand: 0 }; }
  klaarzetten() { this.vak = ui.vakken(this.w.map((w) => w.s)); this.w.forEach((w, i) => { w.v = this.vak[i]; }); }
  // De telefoon stuurt 'gooi' zonder vraagnummer, omdat je vaker mag gooien
  gooi(s, d) {
    const w = this.w.find((x) => x.s === s); if (!w || !this.loopt || w.over < 1 || w.wachten > 0) return; w.over--; w.wachten = 0.55; this.bij(s, { sub: w.over ? `Nog ${w.over} ${w.over === 1 ? 'bal' : 'ballen'}.` : 'Dat was je laatste bal.', dicht: w.over < 1 }); w.p.pose = ''; w.p.zet('gooi'); this.klok.wacht(0.5).then(() => w.p.zet('staan')); this.fx('rolbal', { min: 0 }); const m = bouw((b) => { b.bol(0.24, '#fff4dc', { laag: 'glans' }); b.ring(0.235, 0.02, s.kleur, { laag: 'glans' }); }); w.g.add(m);
    // kracht 0,62 komt precies in het midden uit; de hoek wordt gedempt zodat scheef vegen niet meteen mis is
    const kracht = klem(Number(d.kracht) || 0.5, 0.1, 1), hoek = klem(Number(d.hoek) || 0, -0.6, 0.6), x = klem(hoek * 2.9, -1.75, 1.75) + tussen(-0.09, 0.09), y = 0.62 + (kracht - 0.6) * 3.9 + tussen(-0.12, 0.12); w.ballen.push({ m, t: 0, x, y: klem(y, -1.6, 2.35), duur: 1.05 - kracht * 0.35, fase: 0 });
  }
  bot(s, dt) { const w = this.w.find((x) => x.s === s); w.denk = (w.denk ?? tussen(0.5, 1.5)) - dt; if (w.denk < 0) { w.denk = tussen(1.4, 2.6); this.gooi(s, { kracht: 0.6 + (Math.random() + Math.random() - 1) * 0.26, hoek: (Math.random() + Math.random() - 1) * 0.32 }); } }
  punten(x, y) { for (const [a, b, r, p] of RINGEN) if (p === 100 && Math.hypot(x - a, y - b) < r * 1.06) return p; for (const [a, b, r, p] of RINGEN) if (Math.hypot(x - a, y - b) < r) return p; return 10; }
  update(dt) {
    for (const w of this.w) {
      w.wachten -= dt; w.p.update(dt); for (const b of w.ballen.slice()) {
        b.t += dt; const m = b.m; if (b.fase === 0) { const f = Math.min(1, b.t / b.duur); m.position.set(b.x * 0.55 * f, 0.56 + (f > 0.86 ? (f - 0.86) * 3.4 : 0), 4.6 - 8.6 * f); m.rotation.x -= dt * 16; if (f >= 1) { b.fase = 1; b.t = 0; b.a = m.position.clone(); b.b = opBord(b.x, b.y, 0.25); this.fx('zwiep', { min: 0.05 }); } }
        else if (b.fase === 1) { const f = Math.min(1, b.t / 0.42); m.position.lerpVectors(b.a, b.b, f); m.position.y += Math.sin(f * Math.PI) * 0.95; if (f >= 1) { b.fase = 2; b.t = 0; b.p = this.punten(b.x, b.y); const r = RINGEN.filter((q) => q[3] === b.p).sort((p, q) => Math.abs(p[0] - b.x) - Math.abs(q[0] - b.x))[0]; b.c = b.p >= 50 ? opBord(r[0], r[1], 0.1) : b.p === 10 ? opBord(klem(b.x, -1.7, 1.7), -1.75, 0.25) : opBord(b.x * 0.4, r[1] - r[2] + 0.2, 0.22); this.fx(b.p === 10 ? 'bal' : 'gat', { n: { 100: 3, 50: 3, 40: 2, 30: 1, 20: 0 }[b.p] || 0, min: 0 }); w.n += b.p; w.v?.score(w.n); const q = m.position.clone().add(V(w.x0, 0, 0)).project(w.cam); w.v?.plus(`+${b.p}`, (q.x + 1) / 2, (1 - q.y) / 2); this.bij(w.s, { stand: w.n }); if (b.p >= 50) { this.deeltjes.spuit({ pos: m.position.clone().add(V(w.x0, 0.3, 0)), n: b.p, snel: 5 }); this.groep.tril(w.s, [40, 30, 60]); w.p.emote('juich', 1); if (b.p === 100) this.fx('jackpot', { min: 0.5 }); } } }
        else { const f = Math.min(1, b.t / 0.5); m.position.lerpVectors(b.b, b.c, zacht(f)); m.position.y += Math.abs(Math.sin(f * Math.PI * 2)) * 0.14 * (1 - f); m.scale.setScalar(b.p >= 50 ? 1 - f * 0.7 : 1); if (b.t > 0.6) { w.g.remove(m); m.traverse((x) => x.geometry?.dispose()); w.ballen.splice(w.ballen.indexOf(b), 1); } }
      }
    } if (this.loopt && this.w.every((w) => w.over < 1 && !w.ballen.length)) this.klaar = true; super.update(dt);
  }
  tekenVakken(rd, b, h, motor) { const V2 = this.vak || indeling(this.w.length); rd.shadowMap.autoUpdate = false; this.w.forEach((w, i) => { const v = V2[i]; rd.shadowMap.needsUpdate = i === 0; motor.tekenVak(this.scene, w.cam, v.x * b, v.y * h, v.w * b, v.h * h); }); rd.shadowMap.autoUpdate = true; rd.setScissorTest(false); }
  uitslag() { return this.w.map((w) => ({ spelers: [w.s], score: w.n, tekst: `${w.n} punten`, niks: !w.n })); }
}
export { Lampjes, TAU };
