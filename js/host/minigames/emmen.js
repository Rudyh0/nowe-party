// Het filmpje voor Neongolf: een winteravond op het plein in Emmen, met het theater en de dierentuin op de achtergrond. Iedereen loopt het zwarte gebouwtje in.
import { THREE, bouw, KLEUR, klem, TAU, zaadje, neon, basisLicht, sneeuwval, doek, textuur, vlag, gloed, V, D, geluid, Lampjes, zacht } from './basis.js';
import { Binnenkomst } from './binnen.js';
import { Borden, Publiek, mat4, bank, rondeBoom } from '../straat.js';

const P = Math.PI, SN = KLEUR.sneeuw, GLAS = ['#1fa48f', '#7fe6d0', '#d9fff4', '#12706a', '#0d4a4c', '#3cc4ab'], DEUR = [9.4, 0.4];
// De golvende daklijn: van het lage dak links in één zwaai omhoog en rechts weer steil naar beneden
const golf = (x) => { if (x < -7) return 0; if (x < 9) return 7.6 * zacht(klem((x + 7) / 16, 0, 1)); return 7.6 * Math.sqrt(Math.max(0, 1 - ((x - 9) / 8.4) ** 2.6)); };
function theater(b, L, U) {
  const r = zaadje(14), Z = -17, H = 6.4; b.groep({ z: Z }, (g) => {
    g.doos(47, H, 14, '#20343a', { x: -1, y: H / 2, z: -7, r: 0 });
    // glazen gevel in veel tinten groen, achter glas brandt licht
    for (let i = 0; i < 56; i++) for (let j = 0; j < 4; j++) { const x = -23.6 + i * 0.82, q = r(), aan = q < 0.42; g.doos(0.76, 1.2, 0.06, aan ? ['#ffe3a0', '#c9fff0', '#8ff0da'][Math.floor(r() * 3)] : GLAS[Math.floor(r() * 6)], { x, y: 1.0 + j * 1.3, z: 0.05, r: 0, laag: aan ? 'gloei' : 'glans' }); }
    g.doos(47.6, 0.75, 0.7, '#f4f7fa', { x: -1, y: H + 0.05, z: 0.15, r: 0.05 }); g.doos(47.8, 0.16, 0.9, SN, { x: -1, y: H + 0.48, z: 0.1, r: 0.05 }); for (const x of [-24.6, 22.6]) g.doos(0.75, H, 0.7, '#f4f7fa', { x, y: H / 2, z: 0.15, r: 0.05 }); g.doos(24, 0.5, 1.3, '#f4f7fa', { x: -11, y: 3.0, z: 0.4, r: 0.1 }); g.doos(24, 0.12, 1.3, SN, { x: -11, y: 3.3, z: 0.4, r: 0.05 });
    // het golvende dak: groen gras met sneeuw, aan de voorkant een lappendeken van groen glas
    const s = new THREE.Shape(); s.moveTo(-7, 0); for (let i = 0; i <= 60; i++) { const x = -7 + i * 24.4 / 60; s.lineTo(x, golf(x)); } s.lineTo(17.4, 0); g.vorm(s, 13, '#4f7f3a', { y: H + 0.2, z: -7.2 }); g.vorm(s, 0.3, '#14514f', { y: H + 0.2, z: -0.55 }); for (let x = -5.6; x < 17; x += 1.02) for (let y = 0.6; y < 7.6; y += 0.92) if (golf(x - 0.45) > y + 0.5 && golf(x + 0.45) > y + 0.5) { const q = r(), aan = q < 0.3; g.doos(0.95, 0.85, 0.08, aan ? ['#d9fff4', '#9ff5e0', '#ffe9b0'][Math.floor(r() * 3)] : GLAS[Math.floor(r() * 6)], { x, y: H + 0.2 + y, z: -0.36, r: 0, laag: aan ? 'gloei' : 'glans' }); }
    for (let i = 0; i < 48; i++) { const a = -8.2 + i * 25.8 / 48, c = a + 25.8 / 48, p = V(a, H + 0.25 + golf(a), -0.1), q = V(c, H + 0.25 + golf(Math.min(c, 17.39)), -0.1); g.tussen(p, q, 0.33, '#f8fafc', { seg: 7 }); if (i % 2 === 0 && golf(a) > 0.6 && a < 13) g.bol(1.1, SN, { x: a, y: H + 0.12 + golf(a), z: -2.2 - (i % 5) * 1.9, sy: 0.16, sz: 1.5, seg: 10 }); }
    // ledscherm en ingang
    g.doos(6.6, 3.5, 0.3, '#f4f7fa', { x: 8.2, y: 3.0, z: 0.5, r: 0.06 }); g.doos(6.1, 3.0, 0.1, '#160a30', { x: 8.2, y: 3.0, z: 0.66, r: 0.02 }); for (let i = 0; i < 5; i++) g.doos(0.95, 2.1, 0.1, '#ffe3a0', { x: -14.6 + i * 1.15, y: 1.15, z: 0.12, r: 0, laag: 'gloei' });
    for (const [x, k] of [[-17.5, '#c2452c'], [-9.2, '#2f6aa8']]) { g.cil(0.16, 0.2, 4.4, k, { x, y: 2.2, z: 2.4, seg: 10 }); for (let i = 0; i < 6; i++) g.ring(0.2, 0.07, ['#ffc53d', '#39c47a', '#fff'][i % 3], { x, y: 0.6 + i * 0.66, z: 2.4, rx: P / 2 }); for (const q of [-1, 1]) g.staaf(0.12, 1.0, '#ffc53d', { x: x + q * 0.5, y: 4.3, z: 2.4, rz: q * 0.9 }); g.bol(0.34, k, { x, y: 4.5, z: 2.4 }); }
  });
  L.lijn([[-24.3, 6.95, Z + 0.7], [22.3, 6.95, Z + 0.7]], 0.7, [KLEUR.goud, '#fff2c0'], { soort: 'twinkel', maat: 0.5 }); const boog = []; for (let i = 0; i <= 30; i++) { const x = -7.5 + i * 24.6 / 30; boog.push([x, 6.95 + golf(Math.min(x, 17.35)), Z + 0.35]); } L.lijn(boog, 0.6, ['#9ff5e0', '#fff'], { soort: 'loop', snel: 1.2, maat: 0.5 });
}
// Het zwarte gebouwtje met neonranden: hier ga je naar binnen
function hok(b) {
  const [x, z] = DEUR; b.groep({ x, z: z - 2.6 }, (g) => {
    g.doos(7.4, 3.7, 0.3, '#0d0b18', { y: 1.85, z: -2.6, r: 0.02 }); for (const k of [-1, 1]) g.doos(0.3, 3.7, 5.2, '#0d0b18', { x: k * 3.55, y: 1.85, r: 0.02 }); for (const k of [-1, 1]) g.doos(2.5, 3.7, 0.3, '#12101f', { x: k * 2.45, y: 1.85, z: 2.55, r: 0.02 }); g.doos(2.4, 1.0, 0.3, '#12101f', { y: 3.2, z: 2.55, r: 0.02 }); g.doos(7.7, 0.24, 5.6, '#1a1730', { y: 3.8, r: 0.03 }); g.doos(7.5, 0.16, 5.4, SN, { y: 3.98, r: 0.06 }); g.doos(7.1, 0.06, 5.0, '#0a0714', { y: 0.04, r: 0 });
    // neonbuizen langs de randen en de deur
    for (const [y, k] of [[3.66, '#ff4fd2'], [0.12, '#38e1ff']]) { g.doos(7.5, 0.1, 0.1, k, { y, z: 2.76, r: 0.04, laag: 'gloei' }); for (const q of [-1, 1]) g.doos(0.1, 0.1, 5.3, k, { x: q * 3.76, y, r: 0.04, laag: 'gloei' }); } for (const q of [-1, 1]) { g.doos(0.1, 3.5, 0.1, '#ff4fd2', { x: q * 3.72, y: 1.9, z: 2.76, r: 0.04, laag: 'gloei' }); g.doos(0.12, 2.75, 0.12, '#7dff5a', { x: q * 1.28, y: 1.38, z: 2.76, r: 0.05, laag: 'gloei' }); } g.doos(2.68, 0.12, 0.12, '#7dff5a', { y: 2.78, z: 2.76, r: 0.05, laag: 'gloei' });
    // binnen: donker, met wat neon verderop
    g.doos(6.6, 3.2, 0.06, '#150830', { y: 1.8, z: -2.35, r: 0 }); for (let i = 0; i < 7; i++) g.ring(0.35 + i * 0.22, 0.035, ['#ff4fd2', '#38e1ff', '#7dff5a', '#ffe14a'][i % 4], { y: 1.5, z: -2.2 + i * 0.12, laag: 'gloei' }); for (let i = 0; i < 18; i++) g.bol(0.045, ['#ff4fd2', '#38e1ff', '#7dff5a', '#ffe14a'][i % 4], { x: Math.sin(i * 2.4) * 2.8, y: 0.5 + (i * 0.37) % 2.6, z: -2.1, laag: 'gloei', seg: 7 });
    // lichtgevende ballen langs het pad
    for (let i = 0; i < 5; i++) for (const q of [-1, 1]) { const k = ['#ff4fd2', '#38e1ff', '#7dff5a', '#ffe14a'][(i + (q > 0 ? 2 : 0)) % 4]; g.bol(0.17, k, { x: q * (1.7 + i * 0.16), y: 0.2, z: 3.4 + i * 1.05, laag: 'gloei', seg: 12 }); g.cil(0.2, 0.24, 0.06, '#1a1730', { x: q * (1.7 + i * 0.16), y: 0.03, z: 3.4 + i * 1.05 }); }
    // golfclub en bal op het dak
    g.tussen(V(2.0, 4.1, 1.8), V(3.0, 6.0, 1.8), 0.07, '#ffe14a', { laag: 'gloei' }); g.doos(0.75, 0.2, 0.26, '#ffe14a', { x: 1.75, y: 4.14, z: 1.8, r: 0.06, laag: 'gloei' }); g.bol(0.3, '#ffffff', { x: 1.0, y: 4.36, z: 1.8, laag: 'gloei' });
  });
}
const plaveisel = () => doek(512, 512, (x) => { const r = zaadje(7); for (let j = 0; j < 32; j++) for (let i = 0; i < 8; i++) { const k = 150 + Math.floor(r() * 55); x.fillStyle = `rgb(${k},${k - 4},${k - 8})`; x.fillRect(i * 64 + (j % 2) * 32 - 32, j * 16, 63, 15); x.fillRect(i * 64 + (j % 2) * 32 + 32, j * 16, 63, 15); } x.globalAlpha = 0.45; for (let i = 0; i < 60; i++) { x.fillStyle = '#fff'; x.beginPath(); x.ellipse(r() * 512, r() * 512, 4 + r() * 26, 2 + r() * 9, r() * 0.6, 0, TAU); x.fill(); } x.globalAlpha = 1; });

export class EmmenPlein extends Binnenkomst {
  constructor(c) {
    super(c); this.diepte = 1; this.spiegel = [{ y: 0, vak: [-40, 40, -30, 30], kracht: 0.45, ruw: 0.06, vlek: 0.85 }]; const s = this.scene, L = new Lampjes(), U = new Borden(), T = textuur(plaveisel(), { herhaal: [14, 9] }); s.fog = new THREE.Fog('#5a5a8c', 46, 120); this.lu = D.lucht('#101a44', '#4d4f92', '#ff8f6a', 170); s.add(this.lu); basisLicht(s, { vanaf: [-9, 18, 14], bereik: 20, zon: 1.5, hemel: 0.95, kleur: '#ffe2c4', lucht: '#c9d4ff', grond: '#6a6a80' });
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(90, 60), new THREE.MeshStandardMaterial({ map: T, roughness: 0.85 })); gr.rotation.x = -P / 2; gr.position.z = -6; gr.receiveShadow = true; s.add(gr); s.add(bouw((b) => theater(b, L, U)), bouw(hok));
    s.add(bouw((b) => {   // groene perken met bomen, bankjes, wegwijzer en de glijbaan bij de speeltuin
      for (const [x, z, r] of [[-13, -6, 2.6], [-5.5, -9.5, 2.1], [-19, -10, 2.3], [17.5, -7, 2.4], [-15, 3.5, 2.3]]) { b.cil(r, r + 0.12, 0.32, '#dfe4ea', { x, y: 0.16, z, seg: 30 }); b.cil(r - 0.22, r - 0.22, 0.36, '#3f7a44', { x, y: 0.17, z, seg: 28 }); b.cil(r - 0.6, r - 0.5, 0.42, SN, { x: x + 0.2, y: 0.18, z: z - 0.1, seg: 22 }); rondeBoom(b, L, x, 0.3, z, 3.4, '#2f8a50'); }
      bank(b, -9.5, 0, -3.6, 0.3); bank(b, -2.2, 0, -7.2, -0.2); b.cil(0.09, 0.11, 5.6, '#17191f', { x: -8.6, y: 2.8, z: 3.4, seg: 10 }); b.bol(0.16, SN, { x: -8.6, y: 5.65, z: 3.4, sy: 0.6 });
      for (let i = 0; i < 4; i++) b.cil(0.07, 0.08, 3.6, '#8b95a5', { x: 20.4 + (i % 2) * 1.6, y: 1.8, z: -11.6 + Math.floor(i / 2) * 1.6 }); b.doos(2.2, 1.7, 2.2, '#2f9bff', { x: 21.2, y: 4.1, z: -10.8, r: 0.1 }); b.kegel(1.9, 1.3, SN, { x: 21.2, y: 5.6, z: -10.8, seg: 4, ry: P / 4 }); for (let i = 0; i < 9; i++) b.tussen(V(20.4 - i * 0.62, 3.9 - i * 0.42, -10.4 + i * 0.1), V(20.4 - (i + 1) * 0.62, 3.9 - (i + 1) * 0.42, -10.4 + (i + 1) * 0.1), 0.5, '#c5cede', { seg: 12, laag: 'glans' });
    })); for (const [i, t] of ['WILDLANDS', 'THEATER', 'CENTRUM', 'STATION', 'NEONGOLF'].entries()) U.zet(t, mat4({ x: -8.6 + (i % 2 ? -0.95 : 0.95), y: 5.1 - i * 0.44, z: 3.5, ry: i % 2 ? 0.12 : -0.12 }), 1.8, { dubbel: 1, k: i === 4 ? ['#2a0a4a', '#ff8fe8', '#ff4fd2'] : ['#16284a', '#fff', '#dfe8ff'] });
    s.add(U.maak()); const N = (t, o) => { const m = neon(t, o); s.add(m); return m; }; N('WILDLANDS', { w: 900, h: 200, breed: 8, kleur: '#ffffff', achter: null, x: -12, y: 7.6, z: -16.5 }); N('ATLAS THEATER', { w: 1100, h: 190, breed: 8.6, kleur: '#ffffff', achter: null, x: 8.4, y: 7.5, z: -16.2 }); N('VANAVOND:\nNEONGOLF', { w: 640, h: 320, breed: 5.8, kleur: ['#9ff5e0', '#ff8fe8'], achter: '#160a30', x: 8.2, y: 3.0, z: -16.2 });
    N('NEONGOLF', { w: 900, h: 220, breed: 5.4, kleur: '#ff8fe8', achter: '#0d0b18', rand: '#ff4fd2', x: DEUR[0], y: 5.0, z: DEUR[1] + 0.1 }); s.add(bouw((b) => { for (const k of [-1, 1]) b.cil(0.06, 0.06, 1.2, '#2a2740', { x: DEUR[0] + k * 1.9, y: 4.4, z: DEUR[1] }); })); N('GLOW IN THE DARK', { w: 900, h: 150, breed: 2.3, kleur: '#7dff5a', achter: null, x: DEUR[0], y: 3.2, z: DEUR[1] + 0.13 }); const gl = gloed('#a64fff', 7); gl.position.set(DEUR[0], 1.4, DEUR[1] - 0.6); s.add(gl);
    // schuifdeuren
    this.deur = [-1, 1].map((k) => { const d = bouw((b) => { b.doos(1.2, 2.66, 0.12, '#1a1730', { y: 1.35, r: 0.02 }); b.doos(0.86, 2.1, 0.13, '#3a1f6a', { y: 1.45, r: 0.02, laag: 'glans' }); b.doos(0.06, 0.7, 0.2, '#ff4fd2', { x: -k * 0.42, y: 1.3, r: 0.02, laag: 'gloei' }); }); d.position.set(DEUR[0] + k * 0.6, 0, DEUR[1] - 0.05); d.userData.levend = true; s.add(d); return { d, k }; });
    this.vl = [['drenthe', -21.5, -12.5], ['drenthe', 15.2, -12.5]].map(([k, x, z]) => { const f = vlag(k, 2.2, 1.5, { stok: 6.5 }); f.position.set(x, 0, z); s.add(f); return f; }); const pl = []; for (let i = 0; i < 26; i++) { const x = -20 + (i * 7.3) % 39, z = -14.4 + (i * 3.7) % 5.5; if ((Math.abs(x - 9) < 5 && z > -9) || [[-13, -6, 2.6], [-5.5, -9.5, 2.1], [-19, -10, 2.3], [17.5, -7, 2.4], [-9.5, -3.6, 0.9], [-2.2, -7.2, 0.9]].some(([a, c, w]) => Math.hypot(a - x, c - z) < w + 0.55)) continue; pl.push({ x, y: 0, z, ry: Math.sin(i * 2) * 1.4, s: 1.3, doe: i % 5 ? 'staan' : 'juich' }); } for (let i = 0; i < 6; i++) { // drie lopen er achterlangs, drie heen en weer over het open stuk: niemand hoeft door een boombak
      if (i < 3) { const z = -12.5 - i * 0.75, v = (i % 2 ? 1 : -1) * (1.1 + i * 0.2); pl.push({ x: 0, y: 0, z, s: 1.3, doe: (t) => ({ x: (((t * v + i * 15) % 44) + 44) % 44 - 22, z, ry: v > 0 ? P / 2 : -P / 2 }) }); } else { const z = -1.7 + (i - 3) * 0.8, v = 1.0 + i * 0.12, W = 13; pl.push({ x: 0, y: 0, z, s: 1.3, doe: (t) => { const q = (t * v + i * 9) % (W * 2), heen = q < W; return { x: -7.6 + (heen ? q : W * 2 - q), z, ry: heen ? P / 2 : -P / 2 }; } }); } } this.pub = new Publiek(pl); s.add(this.pub.obj);
    s.add(L.maak()); s.add(sneeuwval(320, 46, 16, 34)); this.lopers(); this.zetCamera([-14.5, 5.8, 17], [1.5, 5.6, -16]); this.loopjes(0);
  }
  get deurplek() { return V(DEUR[0], 1.4, DEUR[1] - 0.4); }
  // het pad over het plein naar de deur
  pad(f) { const a = V(-9.5, 0, 9.2), b = V(1.5, 0, 9.4), c = V(8.6, 0, 7.6), d = V(DEUR[0], 0, DEUR[1] - 3.6); if (f < 0.42) return a.lerp(b, f / 0.42); if (f < 0.66) return b.lerp(c, (f - 0.42) / 0.24); return c.lerp(d, (f - 0.66) / 0.34); }
  update(dt) { this.tijd += dt; for (const f of this.vl) f.wapper(this.t); this.pub.beweeg(dt); this.loopjes(dt); const o = zacht(klem((this.tijd - 2.6) / 0.6, 0, 1)); for (const { d, k } of this.deur) d.position.x = DEUR[0] + k * (0.6 + o * 1.12); super.update(dt); this.lu.position.x = this.camera.position.x * 0.5; }
  async speel() {
    const K = this.klok, duur = this.looptijd; geluid.fx('jingle', { v: 0.6 }); K.wacht(2.6).then(() => geluid.fx('deur')); await this.vlieg(K, [-7.5, 3.4, 16.4], [5.5, 4.4, -10], 2.9); await this.vlieg(K, [4.6, 2.3, 11.4], [9.0, 2.5, 0], Math.max(1.6, duur - 5.0)); geluid.fx('whoosh'); await this.vlieg(K, [DEUR[0], 1.75, 6.4], [DEUR[0], 1.6, -4], 1.0); await this.vlieg(K, [DEUR[0], 1.55, -1.3], [DEUR[0], 1.5, -8], 1.0, (f) => f * f);
  }
}

