// Bowlen: twee worpen op tien kegels. Elke strike levert een extra worp op, tot hooguit drie worpen.
// Bal, kegels en hark volgen echte natuurkunde (bowlbaan.js); hier staan het beeld, de machine en de regels van het spel.
import { MiniSpel, V, THREE, bouw, KLEUR, tint, klem, tussen, zacht, basisLicht, Poppetje, ui, neon, Sier, geluid } from './basis.js';
import { indeling } from './western.js';
import { laadNatuur } from '../natuur.js';
import { Baan, RACK, PROFIEL, BR, KZ, RB, STRT, DEK, KUIL, GB, KH } from './bowlbaan.js';

const AFST = 5.4, H = AFST / 2, RAND = BR / 2 + GB, LEN = STRT - DEK, MZ = (STRT + DEK) / 2, HARK0 = KZ + 0.62, HARK1 = DEK - 0.4, HANG = 1.55, REK = [-RAND - 0.5, 0.62, STRT + 1.95], WACHT = STRT + 1.5, WX = -0.98;   // HANG: zo hoog tilt de machine de kegels
const kegelGeo = (() => { let g = null; return () => { if (!g) { const m = bouw((b) => { b.draai(PROFIEL, '#fffaf0', { laag: 'glans', seg: 20 }); for (const y of [0.68, 0.755]) b.cil(0.0785 * KH, y < 0.7 ? 0.088 * KH : 0.0735 * KH, 0.03 * KH, KLEUR.rood, { y: y * KH, laag: 'glans', seg: 18, r: 0 }); }).children[0]; g = m; g.geometry.userData.gedeeld = true; } return g; }; })();
const driehoek = (w, h) => { const v = new THREE.Shape(); v.moveTo(-w, 0); v.lineTo(w, 0); v.lineTo(0, h); return v; };
const gootVorm = () => { const v = new THREE.Shape(), r = GB / 2 - 0.012; v.moveTo(-GB / 2, 0); v.lineTo(-GB / 2, -0.36); v.lineTo(GB / 2, -0.36); v.lineTo(GB / 2, 0); v.lineTo(r, 0); v.absarc(0, 0, r, 0, -Math.PI, true); v.lineTo(-GB / 2, 0); return v; };
const ster = (r) => { const v = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, q = i % 2 ? r * 0.45 : r; v[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } return v; };

// Alles wat vaststaat aan één baan, van 2,7 m links tot 2,7 m rechts van het midden. ballen: kleuren op het rek naast de aanloop.
function laan(b, kl, i, ballen) {
  const hout = ['#e2b071', '#dba764', '#e8ba7e', '#d79f5c', '#deac6a'], donker = tint(kl, -0.45), buis = (GB / 2 + BR / 2);
  for (let q = 0; q < 14; q++) { let z = STRT, k = (q * 7 + i) % 5; const st = [2.1 + (q * 37 % 11) * 0.16, 5.4, 4.9]; for (let j = 0; z > DEK; j++) { const l = Math.min(z - DEK, st[j % 3]); b.doos(BR / 14 - 0.003, 0.1, l - 0.004, hout[(k + j * 2) % 5], { x: -BR / 2 + (q + 0.5) * BR / 14, y: -0.05, z: z - l / 2, r: 0, laag: 'glans', stof: 'hout' }); z -= l; } }
  b.doos(BR, 0.2, 0.06, '#5a3a22', { y: -0.16, z: DEK + 0.04, r: 0 });
  for (let q = -3; q <= 3; q++) { b.vorm(driehoek(0.05, 0.3), 0.004, '#8a2a1a', { x: q * 0.3, y: 0.004, z: STRT - 4.6 - (3 - Math.abs(q)) * 0.42, rx: -Math.PI / 2 }); b.cil(0.03, 0.03, 0.006, '#5a2a1a', { x: q * 0.3, y: 0.003, z: STRT - 2.2, seg: 10 }); } for (const [x, z] of RACK) b.cil(0.075, 0.075, 0.004, '#c9a06a', { x, y: 0.002, z, seg: 14 });
  b.doos(BR + GB * 2, 0.02, 0.06, '#2b1418', { y: 0.006, z: STRT + 0.02, r: 0 });
  for (const k of [-1, 1]) {
    b.vorm(gootVorm(), LEN, '#3a3058', { x: k * buis, z: MZ, laag: 'glans' });
    // tussenstuk met een lichtstrook en pijlen naar de kegels
    b.doos(H - RAND, 0.46, STRT - KZ - 0.8, donker, { x: k * (RAND + H) / 2, y: -0.13, z: (STRT + KZ + 0.8) / 2, r: 0, laag: 'glans' }); b.doos(0.05, 0.03, STRT - KZ - 1, k > 0 ? '#ff5fb0' : '#5fc8ff', { x: k * (RAND + 0.05), y: 0.105, z: (STRT + KZ + 0.8) / 2, r: 0, laag: 'gloei' }); for (let j = 0; j < 7; j++) b.vorm(driehoek(0.19, 0.34), 0.02, tint(kl, 0.18), { x: k * (RAND + 0.6), y: 0.106, z: STRT - 2.3 - j * 1.9, rx: -Math.PI / 2, laag: 'glans' });
    // zijwanden van de kegelbak
    b.doos(H - RAND, 3.8, KZ + 0.86 - KUIL + 0.4, tint(kl, -0.35), { x: k * (RAND + H) / 2, y: 0.65, z: (KZ + 0.86 + KUIL - 0.4) / 2, r: 0.03, laag: 'glans' }); b.doos(0.09, 2.0, 0.03, k > 0 ? '#ff5fb0' : '#5fc8ff', { x: k * (RAND + 0.12), y: 1.1, z: KZ + 0.87, r: 0.01, laag: 'gloei' }); b.vorm(ster(0.3), 0.03, KLEUR.goud, { x: k * (RAND + 0.62), y: 1.5, z: KZ + 0.87, laag: 'gloei' }); b.vorm(ster(0.16), 0.03, '#fff', { x: k * (RAND + 0.62), y: 0.85, z: KZ + 0.87, laag: 'gloei' }); b.doos(0.02, 0.5, 2.2, '#c5cede', { x: k * (RAND + 0.004), y: 0.24, z: KZ - 1.0, r: 0, laag: 'metaal' });
  }
  // kuil met een ribbelband, achterwand en dak van de machine
  b.doos(RAND * 2, 0.1, 1.8, '#15101f', { y: -1.1, z: (DEK + KUIL) / 2 - 0.1, r: 0 }); for (let q = 0; q < 6; q++) b.doos(RAND * 2, 0.03, 0.06, '#2c2440', { y: -1.04, z: DEK - 0.15 - q * 0.26, r: 0 }); b.doos(RAND * 2, 3.7, 0.12, '#120a1e', { y: 0.7, z: KUIL - 0.36, r: 0 }); b.doos(RAND * 2, 0.08, 0.1, '#8a5cff', { y: 1.86, z: KUIL - 0.24, r: 0.02, laag: 'gloei' });
  b.doos(AFST, 0.16, 4.7, '#241748', { y: 2.62, z: KZ - 1.4, r: 0 }); b.doos(RAND * 2, 0.06, 0.08, '#fff3dc', { y: 2.5, z: KZ + 0.72, r: 0.02, laag: 'gloei' });
  // het masker aan de voorkant, met een sterrenhemel en twee kegels naast de naam
  b.doos(AFST - 0.02, 1.8, 0.16, '#2c1466', { y: 3.1, z: KZ + 0.98, r: 0.05, laag: 'glans' }); b.doos(AFST - 0.06, 0.07, 0.06, KLEUR.goud, { y: 2.26, z: KZ + 1.05, r: 0.02, laag: 'metaal' }); b.doos(AFST - 0.06, 0.07, 0.06, KLEUR.goud, { y: 3.96, z: KZ + 1.05, r: 0.02, laag: 'metaal' }); for (let q = 0; q < 22; q++) { const x = ((q * 1.37 + i * 0.7) % (AFST - 0.5)) - H + 0.25, y = 2.45 + (q * 0.61 % 1.35); b.vorm(ster(0.03 + (q % 3) * 0.014), 0.01, ['#ffe9a8', '#9ad8ff', '#ff9ad0'][q % 3], { x, y, z: KZ + 1.066, laag: 'gloei' }); }
  for (const k of [-1, 1]) b.groep({ x: k * 2.24, y: 2.62, z: KZ + 1.1, rz: -k * 0.16, s: 1.15 }, (g) => { g.draai(PROFIEL, '#fffaf0', { laag: 'glans', seg: 14, sz: 0.35 }); g.cil(0.063, 0.065, 0.05, KLEUR.rood, { y: 0.585, sz: 0.4, laag: 'glans', seg: 14 }); });
  // de ballenbaan links van de aanloop: hieruit komt je bal weer terug
  const [rx, ry, rz] = REK; b.doos(0.62, 0.34, 2.9, '#241748', { x: rx, y: 0.18, z: rz - 0.35, r: 0.08, laag: 'glans' }); b.doos(0.66, 0.05, 2.94, KLEUR.goud, { x: rx, y: 0.36, z: rz - 0.35, r: 0.02, laag: 'metaal' }); for (const k of [-1, 1]) { b.staaf(0.03, 2.0, '#c5cede', { x: rx + k * 0.13, y: ry - 0.18, z: rz - 0.05, rx: Math.PI / 2, laag: 'metaal' }); for (const e of [-0.75, 0.75]) b.cil(0.025, 0.025, 0.12, '#c5cede', { x: rx + k * 0.13, y: ry - 0.24, z: rz + e, laag: 'metaal' }); }
  b.groep({ x: rx, y: 0.36, z: rz - 1.38 }, (g) => { g.kap(0.36, Math.PI / 2, kl, { sy: 1.55, sz: 1.35, laag: 'glans' }); g.cil(0.235, 0.235, 0.12, '#0c0618', { y: 0.26, z: 0.34, rx: Math.PI / 2 }); g.ring(0.24, 0.03, KLEUR.goud, { y: 0.26, z: 0.4, laag: 'metaal' }); g.vorm(ster(0.1), 0.02, KLEUR.goud, { y: 0.52, z: 0.2, rx: -0.85, laag: 'gloei' }); });
  ballen.forEach((k, j) => { b.bol(RB * 0.97, k, { x: rx, y: ry + 0.02, z: rz + 0.72 - j * 0.45, laag: 'glans' }); }); b.doos(0.4, 0.2, 0.05, '#241748', { x: rx, y: ry - 0.05, z: rz + 0.99, r: 0.02, laag: 'glans' });
}
const BALKL = ['#ff3d4f', '#2f9bff', '#ffc53d', '#23c268', '#9a6bff', '#ff8a24', '#ff7ac0'], CLUBS = ['DE GOOTGOOIERS', 'KEGELCLUB PEIZE', 'TEAM EIERBAL', 'DE SPAREDAMES'];

export class Bowlen extends MiniSpel {
  static nodig = laadNatuur;
  constructor(c) {
    super(c, { fov: 40 }); this.spiegel = [{ y: 0, vak: [-80, 80, -40, 11], kracht: 0.5, ruw: 0.02 }]; this.contactVloer = [{ y: 0.012, vak: [-20, 20, 5.3, 10.6] }]; const s = this.scene, L = this.L, n = this.spelers.length, zij = n > 4 ? 1 : 2; s.background = new THREE.Color('#120a2a'); this.omgevingSterk = 0.5; basisLicht(s, { vanaf: [3, 13, 2], bereik: 16, zon: 1.6, hemel: 0.85, lucht: '#dcd0ff', grond: '#5a2a5a', map: 2048 });
    const br = (n + zij * 2) * AFST / 2; s.add(bouw((b) => {
      b.doos(80, 0.1, 60, '#1b0f38', { y: -1.4, r: 0 }); for (let x = -br - 4; x < br + 4; x += 0.42) b.doos(0.415, 0.12, 6.4, ['#c98f52', '#c08648', '#d09a5c', '#b97e42'][Math.round(x * 7 + 900) % 4], { x: x + 0.21, y: -0.05, z: STRT + 3.24, r: 0, laag: 'glans', stof: 'hout' });
      for (let i = -n; i <= n; i++) for (let q = -3; q <= 3; q++) for (const z of [1.4, 3.4]) b.cil(0.03, 0.03, 0.004, '#5a2a1a', { x: i * AFST + (n % 2 ? 0 : AFST / 2) + q * 0.3, y: 0.012, z: STRT + z, seg: 8 });
      b.doos(80, 16, 0.4, '#1c1040', { y: 6, z: KZ - 5.4, r: 0 }); for (const k of [-1, 1]) { b.doos(0.5, 16, 30, '#241352', { x: k * (br + 1.2), y: 6, z: -4, r: 0 }); b.doos(1.0, 0.9, 16, '#3a1a78', { x: k * (br + 0.5), y: 0.2, z: -3, r: 0.05, laag: 'glans' }); }
    }));
    this.w = this.spelers.map((sp, i) => {
      const x = (i - (n - 1) / 2) * AFST, g = new THREE.Group(); g.position.x = x; s.add(g); g.add(bouw((b) => laan(b, sp.kleur, i, [BALKL[i % 7], BALKL[(i + 3) % 7]])));
      const nb = neon(sp.naam, { w: 620, h: 180, breed: 3.3, kleur: '#fff', achter: '#1b0a38', rand: sp.kleur, x: 0, y: 3.12, z: KZ + 1.1 }); g.add(nb); L.lijn([[x - 2.5, 2.16, KZ + 1.06], [x + 2.5, 2.16, KZ + 1.06]], 0.28, [KLEUR.goud, '#ff7ac0'], { soort: 'loop', snel: 1.7, maat: 0.34, richt: 'neer' }); for (const k of [-1, 1]) L.lijn([[x + k * (RAND + 0.18), 0.13, STRT - 0.2], [x + k * (RAND + 0.18), 0.13, KZ + 1.0]], 0.62, ['#ff5fb0', '#5fc8ff'], { soort: 'loop', snel: 1.5, maat: 0.32 });
      const licht = new THREE.PointLight('#fff0dc', 9, 5, 1.5); licht.position.set(0, 2.3, KZ + 0.5); if (n <= 3) g.add(licht);
      const p = new Poppetje({ ...sp.pop, obj: 'geen' }, { geenFiets: true }); p.obj.position.set(WX, 0.01, WACHT); p.obj.rotation.y = Math.PI; p.pose = 'bal'; p.update(0, true); g.add(p.obj);
      const B = new Baan(), kg = this.inst(kegelGeo(), 10, g), bal = bouw((b) => { b.bol(RB, sp.kleur, { laag: 'glans', seg: 28 }); b.ring(RB * 0.995, 0.008, tint(sp.kleur, 0.45), { laag: 'glans', rx: 0.9, ry: 0.4 }); for (const [a, d] of [[-0.05, 0.05], [0.05, 0.05], [0, -0.035]]) b.cil(0.027, 0.027, 0.02, '#120a1a', { x: a, y: RB * 0.965, z: d, seg: 10, r: 0 }); }); g.add(bal);
      // de hark: plaat met borstels, aan twee armen
      const hark = bouw((b) => { b.doos(RAND * 2 - 0.05, 0.62, 0.09, '#d9e0ec', { y: 0.45, r: 0.03, laag: 'metaal' }); b.doos(RAND * 2 - 0.2, 0.2, 0.11, KLEUR.rood, { y: 0.5, r: 0.02, laag: 'glans' }); b.doos(BR + 0.1, 0.11, 0.07, '#2a2036', { y: 0.095, r: 0.01, stof: 'bont' }); for (const k of [-1, 1]) { b.doos(GB - 0.1, 0.36, 0.07, '#2a2036', { x: k * (BR / 2 + GB / 2), y: -0.08, r: 0.02, stof: 'bont' }); b.doos(0.09, 2.6, 0.09, '#8d97a8', { x: k * (RAND - 0.16), y: 1.9, r: 0.02, laag: 'metaal' }); } }); g.add(hark);
      // de tafel die de staande kegels optilt, met tien grijpers
      const tafel = bouw((b) => { b.doos(RAND * 2 - 0.1, 0.12, 2.35, '#4a4266', { y: 0.2, z: KZ - 0.78, r: 0.04, laag: 'metaal' }); b.doos(RAND * 2 - 0.16, 0.05, 0.06, KLEUR.goud, { y: 0.2, z: KZ + 0.41, r: 0.01, laag: 'gloei' }); for (const k of [-1, 1]) b.cil(0.06, 0.06, 2, '#8d97a8', { x: k * 1.0, y: 1.2, z: KZ - 0.78, laag: 'metaal' }); }); g.add(tafel); const grijp = this.inst(bouw((b) => { b.cil(0.13, 0.17, 0.26, '#c5cede', { y: 0.02, open: true, laag: 'metaal' }); b.cil(0.13, 0.13, 0.03, '#6a6286', { y: 0.14, laag: 'metaal' }); }).children[0], 10, g);
      const doekje = bouw((b) => { for (let q = 0; q < 15; q++) b.cil(0.115, 0.125, 2.5, q % 2 ? '#2a1840' : '#33204e', { x: (q - 7) * 0.21, y: -1.25, sz: 0.55, seg: 10, stof: 'stof' }); b.doos(RAND * 2 - 0.1, 0.09, 0.14, '#5a4a7a', { y: 0, r: 0.02, laag: 'metaal' }); }); doekje.position.set(0, 1.55, KUIL - 0.02); g.add(doekje); for (const m of [bal, hark, tafel, doekje]) m.userData.levend = true;
      const cam = new THREE.PerspectiveCamera(40, 1, 0.1, 90), w = { s: sp, g, p, B, kg, bal, hark, tafel, grijp, doekje, zwaai: 0, zwaaiv: 0, cam, x0: x, n: 0, worp: 0, max: 2, beurten: [], fase: 'wacht', t: 0, bp: V(0, 0, 0), balBij: 'hand', cz: STRT + 5.4, cy: 2.9 }; for (let q = 0; q < 6; q++) B.stap(1 / 60); this.toonBaan(w); this.toonBal(w, 0); return w;
    });
    // lege banen ernaast, met de naam van een kegelclub
    const los = []; for (const k of [-1, 1]) for (let j = 0; j < zij; j++) { const x = k * ((n - 1) / 2 + 1 + j) * AFST, i = (k > 0 ? zij : 0) + j; s.add(bouw((b) => b.groep({ x }, (q) => laan(q, ['#7a5cff', '#ff5fa2', '#ff9a3d', '#28c2a0'][i], i + 5, BALKL.slice(i, i + 3))))); s.add(neon(CLUBS[i], { w: 620, h: 180, breed: 3.3, kleur: '#ffe9a8', achter: '#1b0a38', rand: ['#7a5cff', '#ff5fa2', '#ff9a3d', '#28c2a0'][i], x, y: 3.12, z: KZ + 1.1 })); L.lijn([[x - 2.5, 2.16, KZ + 1.06], [x + 2.5, 2.16, KZ + 1.06]], 0.28, [KLEUR.goud, '#ff7ac0'], { soort: 'loop', snel: 1.7, maat: 0.34, richt: 'neer' }); for (const [a, z] of RACK) if ((i * 3 + los.length) % 4 || a < 0.4) los.push([x + a, z]); }
    const kk = this.inst(kegelGeo(), los.length, s); los.forEach(([x, z], i) => kk.setMatrixAt(i, new THREE.Matrix4().setPosition(x, 0, z)));
    this.sier = new Sier(s, L, 14); this.sier.maak((b) => { for (let x = -br - 1; x <= br + 1; x += 1.6) b.cil(0.5, 0.5, 12, Math.round(x / 1.6) % 2 ? '#2a1660' : '#3a1a78', { x, y: 9.2, z: KZ - 4.9, seg: 10 }); }); for (const k of [-1, 1]) for (let j = 0; j < 3; j++) this.sier.pl.push({ x: k * (((n - 1) / 2 + 1) * AFST - 0.3 + j * 0.75), y: 0.01, z: STRT + 1.0 + (j % 2) * 0.55, ry: Math.PI - k * 0.5 * (j - 1), s: 1.05, doe: j % 2 ? 'juich' : 'staan' }); this.sier.klaar(); s.add(neon('KEGELN BIJ EPPO', { w: 1200, h: 190, breed: 11, kleur: KLEUR.goud, achter: '#3a0a4a', rand: '#ff7ac0', y: 7.2, z: KZ - 4.2 })); this.lampenAf(); this.zetCamera([0, 6, 12], [0, 1, -8]); this.teken = (rd, b, h, motor) => this.tekenVakken(rd, b, h, motor);
  }
  inst(m, n, g) { const i = new THREE.InstancedMesh(m.geometry, m.material, n); i.frustumCulled = false; i.castShadow = i.receiveShadow = true; i.userData.levend = true; m.geometry.userData.gedeeld = true; g.add(i); return i; }
  // Kegels, hark en tafel op hun plek zetten zoals de natuurkunde zegt.
  toonBaan(w) {
    const B = w.B; B.kegels.forEach((k, i) => { _q.set(k.q.x, k.q.y, k.q.z, k.q.w); _m.compose(_p.set(k.p.x, k.p.y, k.p.z), _q, k.weg ? NUL : EEN); w.kg.setMatrixAt(i, _m); _m.compose(_p.set(k.weg ? k.x0 : k.vast || w.mik ? k.p.x : k.x0, (w.ty ?? 2.5) + 0.02, k.weg ? k.z0 : k.vast || w.mik ? k.p.z : k.z0), NIKS, EEN); w.grijp.setMatrixAt(i, _m); }); w.kg.instanceMatrix.needsUpdate = w.grijp.instanceMatrix.needsUpdate = true;
    w.hark.position.set(0, B.hy, B.hz); w.tafel.position.y = w.ty ?? 2.5; w.doekje.rotation.x = w.zwaai;
  }
  // Waar is de bal: in de handen, op de baan, onderweg terug of op het rek.
  toonBal(w, dt) {
    const B = w.B, b = w.bal, p = w.p; b.visible = true; if (w.balBij === 'hand' || w.balBij === 'pak') {
      p.obj.updateMatrixWorld(true); const swing = p.pose === 'bowl'; p.g.hR.getWorldPosition(_a); if (swing) { p.g.aR.getWorldPosition(_b); _c.subVectors(_a, _b).normalize(); _a.addScaledVector(_c, RB * 0.72); } else { p.g.hL.getWorldPosition(_b); _a.add(_b).multiplyScalar(0.5); _c.set(0, 0, 1).transformDirection(p.obj.matrixWorld); _a.addScaledVector(_c, 0.075); _a.y += 0.05; } _a.x -= w.x0; _a.y = Math.max(RB + 0.015, _a.y);
      if (w.balBij === 'pak') { w.pf = Math.min(1, w.pf + dt / 0.32); const f = zacht(w.pf); b.position.lerpVectors(w.van, _a, f); b.position.y += Math.sin(f * Math.PI) * 0.25; if (w.pf >= 1) w.balBij = 'hand'; } else b.position.copy(_a); b.rotation.x = swing ? p.nu.aR[0] : 0; w.bp.copy(b.position);
    } else if (w.balBij === 'baan') { b.position.set(B.b.x, B.b.y, B.b.z); b.quaternion.set(B.bq.x, B.bq.y, B.bq.z, B.bq.w); if (B.b.y < -0.6 && B.b.z < DEK) b.visible = B.b.z > KUIL + 0.1; }
    else if (w.balBij === 'rek') { w.rf = Math.min(1, w.rf + dt / 0.85); const f = 1 - (1 - w.rf) ** 2, z = REK[2] - 1.35 + f * 1.05; b.position.set(REK[0], REK[1] + 0.02, z); b.rotation.set(z / RB, 0, 0); } else b.visible = false;
  }
  besturing() { return { s: 'veeg', titel: 'Bowlen!', sub: 'Veeg recht omhoog. Net naast het midden raakt het best.', stand: 0 }; }
  klaarzetten() { geluid.voorbereid('balrijd', 'kegels', 'kegel'); this.vak = ui.vakken(this.w.map((w) => w.s)); this.w.forEach((w, i) => { w.v = this.vak[i]; const d = document.createElement('div'); d.className = 'worpen'; w.v.el.append(d); w.d = d; this.bordje(w); }); }
  bordje(w) { w.d.innerHTML = Array.from({ length: 3 }, (_, i) => `<i class="${i >= w.max ? 'leeg' : i === w.worp && w.fase !== 'klaar' ? 'nu' : ''}">${w.beurten[i] === undefined ? '' : w.beurten[i] === 'X' ? 'X' : w.beurten[i]}</i>`).join(''); }
  // De telefoon stuurt de veeg als kracht (0 tot 1) en hoek (in radialen).
  gooi(s, d) {
    const w = this.w.find((x) => x.s === s); if (!w || !this.loopt || w.fase !== 'wacht') return; const kracht = klem(Number(d.kracht) || 0.5, 0.15, 1), hoek = klem(Number(d.hoek) || 0, -0.7, 0.7), naar = klem(hoek * 2.5, -1.7, 1.7) + tussen(-0.05, 0.05); w.wil = { v: 11 + kracht * 7, naar, van: klem(naar * 0.25, -0.5, 0.5), curve: -hoek * 0.5 }; w.fase = 'aanloop'; w.t = 0; w.p.stopEmote(); w.p.pose = ''; w.p.zet('bowl'); this.bij(s, { sub: 'Daar gaat ie!', dicht: true }); this.fx('zwiep');
  }
  bot(s, dt) { const w = this.w.find((x) => x.s === s); if (w.fase !== 'wacht') { w.denk = null; return; } w.denk = (w.denk ?? tussen(0.8, 2.2)) - dt; if (w.denk < 0) { const m = [0.72, 0.5, 0.3][this.sterkte], over = w.B.kegels.filter((k) => !k.weg), mid = over.length < 10 ? over.reduce((a, k) => a + k.p.x, 0) / over.length : (Math.random() < 0.5 ? 1 : -1) * 0.17; this.gooi(s, { kracht: tussen(0.5, 0.95), hoek: mid / 2.5 + (Math.random() + Math.random() - 1) * m }); } }
  telUit(w) {   // worp klaar: tellen, en bepalen wat er nog mag
    const B = w.B, stonden = B.kegels.filter((k) => !k.weg).length, om = B.tel(), vol = stonden === 10; w.n += om; w.beurten.push(vol && om === 10 ? 'X' : om === stonden && om ? '/' : String(om)); w.worp++; const strike = vol && om === 10, alles = om === stonden && om > 0; if (strike && w.max < 3) w.max++;
    w.v?.score(w.n); const roep = strike ? 'STRIKE!' : alles ? 'SPARE!' : om ? `+${om}` : B.goot ? 'GOOT!' : 'MIS!', p = document.createElement('div'); p.className = `bowlroep ${strike || alles ? 'mooi' : ''}`; p.textContent = roep; w.v?.el.append(p); setTimeout(() => p.remove(), 1700); this.bij(w.s, { stand: w.n, sub: strike ? 'STRIKE! Je krijgt een extra worp.' : alles ? 'Spare! Alles om.' : `${om} ${om === 1 ? 'kegel' : 'kegels'} om.` });
    if (strike) { this.fx('jackpot', { min: 0.5 }); this.fx('applaus', { n: 60, min: 0.5 }); w.p.zet('staan'); w.p.emote('juich', 1.9); this.groep.tril(w.s, [80, 40, 80, 40, 200]); this.deeltjes.spuit({ pos: V(w.x0, 1.6, KZ + 0.3), n: 110, snel: 7 }); this.sier.juich(2.4); } else if (alles) { this.fx('goed', { min: 0.2 }); w.p.zet('staan'); w.p.emote('juich', 1.4); this.deeltjes.spuit({ pos: V(w.x0, 1.4, KZ + 0.3), n: 50, snel: 5 }); this.sier.juich(1.4); } else { w.p.zet(om ? 'staan' : 'balen'); if (om) this.fx('klaar', { min: 0.1 }); }
    w.juich = strike ? 1.9 : alles ? 1.4 : om ? 0.3 : 1.0; w.fase = 'vegen'; w.t = 0; const door = w.worp < w.max; w.mach = { t: 0, hou: !alles, door }; this.bordje(w);
  }
  // De machine na een worp: hark omlaag, staande kegels optillen, de rest de kuil in harken en alles weer neerzetten.
  // Geeft de plek van de hark op tijdstip t; de rest gebeurt eromheen.
  hark(M) { const v = M.s0, t = M.t, neer = zacht(klem((t - 0.45) / 0.4, 0, 1)), op = zacht(klem((t - v - 1.65) / 0.4, 0, 1)), heen = klem((t - v) / 1.0, 0, 1), terug = klem((t - v - 1.1) / 0.55, 0, 1), f = 0.5 - 0.5 * Math.cos(Math.PI * heen), g = zacht(terug); return [2.45 * (1 - neer + op), HARK0 + (HARK1 - HARK0) * f * (1 - g)]; }
  machine(w, dt) {
    const M = w.mach, B = w.B; M.s0 ??= M.hou && M.door ? 1.75 : 1.0; const t = M.t, v = M.s0, hou = M.hou && M.door; if (t > 0.45 && !M.a) { M.a = 1; this.fx('zoef', { v: 0.35, min: 0.2 }); } let ty = 2.5;
    if (hou) {   // grijpers omlaag, vastpakken en optillen
      w.mik = true; const neer = zacht(klem((t - 0.85) / 0.4, 0, 1)), op = zacht(klem((t - 1.3) / 0.4, 0, 1)); ty = 2.5 - (2.5 - KH) * neer + (HANG + 0.0) * op; if (t > 1.27 && !M.pak) { M.pak = 1; this.fx('klik', { min: 0.1, v: 0.5 }); for (const k of B.kegels) if (!k.weg && !k.om) { B.leg(k, k.p.x, 0, k.p.z); B.pak(k); } } if (M.pak && t < v + 1.2) for (const k of B.kegels) if (k.vast) B.til(k, HANG * op);
    } if (t > v && !M.b) { M.b = 1; this.fx('rolbal', { min: 0.2, v: 0.6 }); }
    if (t > v + 1.02 && !M.c) { M.c = 1; for (const k of B.kegels) if (!k.weg && !k.vast) B.weg(k); if (!hou) for (const k of B.kegels) { k.weg = k.om = false; B.leg(k, k.x0, HANG, k.z0); B.pak(k); B.til(k, HANG); } }
    if (M.c) { const neer = zacht(klem((t - v - 1.2) / 0.45, 0, 1)), op = zacht(klem((t - v - 1.75) / 0.4, 0, 1)); ty = KH + HANG * (1 - neer) + (2.5 - KH) * op; if (!M.d) { for (const k of B.kegels) if (k.vast) B.til(k, HANG * (1 - neer)); if (neer >= 1) { M.d = 1; for (const k of B.kegels) if (k.vast) B.laatLos(k); this.fx('kegel', { min: 0.05, v: 0.45 }); } } }
    w.ty = ty; if (t > v + 2.2) { w.mach = null; w.mik = false; w.ty = 2.5; }
  }
  update(dt) {
    for (const w of this.w) {
      w.t += dt; const B = w.B, p = w.p, o = p.obj;
      if (w.fase === 'aanloop') { const f = klem(w.t / 0.5, 0, 1); o.position.z = WACHT + (STRT + 0.42 - WACHT) * (f * (0.6 + 0.4 * f)); o.rotation.y = Math.PI - 0.35 * Math.sin(f * Math.PI); o.position.x = (w.wil.van - 0.235 - w.van0) * zacht(f) + w.van0; p.update(dt); this.toonBal(w, dt); if (w.t >= 0.5) { const q = w.wil, z = w.bp.z, af = z - KZ; o.rotation.y = Math.PI; w.balBij = 'baan'; B.gooi(q.van, q.v, (q.naar - q.van) * q.v / af, q.curve, w.bp.y, z); w.fase = 'rolt'; w.t = 0; w.los = 0; this.fx('balrijd', { min: 0.05 }); this.groep.tril(w.s, 30); } }
      else p.update(dt);
      if (w.fase === 'rolt') {
        const hard = B.stap(dt); if (hard) w.raakT = 0.09; if (w.raakT > 0 && (w.raakT -= dt) <= 0) { const om = B.kegels.filter((k) => !k.weg && Math.hypot(k.v.x, k.v.z) > 0.8).length; this.fx('kegels', { n: om > 6 ? 2 : om > 2 ? 1 : 0, min: 0.05 }); this.groep.tril(w.s, 60 + om * 8); } else if (B.tik > 1.6 && !(w.raakT > 0)) this.fx('kegel', { min: 0.07, v: klem(B.tik / 9, 0.2, 0.6) }); if (B.goot && !w.los) { w.los = 1; this.fx('womp', { min: 0.3 }); } if (B.b.z < KUIL + 0.5 && !w.bons) { w.bons = true; w.zwaaiv = -2.6; this.fx('bots', { v: 0.35, min: 0.1 }); }
        w.stilT = B.b.z < DEK - 0.2 && B.stil ? (w.stilT || 0) + dt : 0; if (w.stilT > 0.4 || w.t > 5) { w.stilT = 0; w.balBij = 'weg'; w.bons = false; this.telUit(w); B.balKlaar(); }
      } else if (w.mach) { const M = w.mach; if (M.t > 0.3 && M.t < 0.85) for (const k of B.kegels) if (!k.weg && !k.vast && k.om && k.p.z > KZ + 0.3) { k.l.wakker(); k.l.zetSnel(0, 0, -1.8); } B.stap(dt, (h) => { M.t += h; return this.hark(M); }); if (B.tik > 1.8) this.fx('kegel', { min: 0.09, v: 0.25 }); this.machine(w, dt); } else if (w.rust > 0) { w.rust -= dt; B.stap(dt); }
      if (w.fase === 'vegen') {   // teruglopen, de bal van het rek pakken en klaarstaan
        const a = w.juich, d = 0.95, f = klem((w.t - a) / d, 0, 1), klaar = w.worp >= w.max; if (w.t > a && f < 1) { p.stopEmote(); p.zet('staan'); p.snelheid = 1.1; w.vz ??= [o.position.x, o.position.z]; } else if (p.snelheid) { p.snelheid = 0; } if (w.vz) { o.position.x = w.vz[0] + (WX - w.vz[0]) * zacht(f); o.position.z = w.vz[1] + (WACHT - w.vz[1]) * f; const weg = f < 1 ? Math.PI * (1 - klem((w.t - a) / 0.22, 0, 1)) : klem((w.t - a - d) / 0.25, 0, 1) * Math.PI; o.rotation.y = weg; }
        const pk = Math.max(a + d + 0.3, 1.9); if (!klaar && w.t > Math.max(a + d - 0.85, 0.9) && w.balBij === 'weg') { w.balBij = 'rek'; w.rf = 0; } if (!klaar && w.t > pk && w.balBij === 'rek') { w.balBij = 'pak'; w.pf = 0; w.van = w.bal.position.clone(); p.zet('bal'); }
        if (klaar && w.t > 1.6 && f >= 1) { w.fase = 'klaar'; w.vz = null; o.rotation.y = Math.PI; this.bij(w.s, { sub: `Klaar! ${w.n} ${w.n === 1 ? 'punt' : 'punten'}.`, dicht: true }); this.bordje(w); }
        else if (!klaar && !w.mach && w.balBij === 'hand') { w.fase = 'wacht'; w.t = 0; w.vz = null; w.rust = 0.4; o.rotation.y = Math.PI; this.bij(w.s, { sub: w.worp === 2 ? 'Bonusworp!' : 'Nog een worp.', dicht: false }); this.groep.tril(w.s, [40, 40, 40]); this.bordje(w); }
      } if (w.fase !== 'aanloop') { w.van0 = o.position.x; this.toonBal(w, dt); }
      w.zwaaiv += (-w.zwaai * 60 - w.zwaaiv * 2.6) * dt; w.zwaai = klem(w.zwaai + w.zwaaiv * dt, -0.3, 0.12); this.toonBaan(w);
      // de camera rolt achter de bal aan naar de kegels, en blijft tot de machine klaar is met harken
      const volg = w.fase === 'rolt' || (w.fase === 'vegen' && (w.mach ? w.mach.t < (w.mach.s0 ?? 1) + 1.5 : false)), bz = w.fase === 'rolt' ? B.b.z : KZ, doel = volg ? Math.max(KZ + 4.7, bz + 3.6) : STRT + 5.4, f = 1 - Math.exp(-dt * (volg ? 5 : 2.8)); w.cz += (doel - w.cz) * f; w.cy += ((volg ? 2.3 : 2.9) - w.cy) * f; const over = Math.abs(o.position.x) < 0.8 ? 1.1 * Math.exp(-(((w.cz - o.position.z - 0.4) / 1.5) ** 2)) : 0; w.cam.position.set(w.x0, w.cy + over, w.cz); w.cam.lookAt(w.x0, 0.45 + over * 0.5, w.cz - 7.2);   // met een boogje over het hoofd heen
    }
    if (this.loopt && this.w.every((w) => w.fase === 'klaar')) this.klaar = true; super.update(dt);
  }
  tekenVakken(rd, b, h, motor) { const V2 = this.vak || indeling(this.w.length); rd.shadowMap.autoUpdate = false; this.w.forEach((w, i) => { const v = V2[i]; rd.shadowMap.needsUpdate = i === 0; for (const q of this.w) q.g.visible = Math.abs(q.x0 - w.x0) < AFST * 1.6; motor.tekenVak(this.scene, w.cam, v.x * b, v.y * h, v.w * b, v.h * h); }); for (const q of this.w) q.g.visible = true; rd.shadowMap.autoUpdate = true; rd.setScissorTest(false); }
  uitslag() { return this.w.map((w) => ({ spelers: [w.s], score: w.n, tekst: `${w.n} ${w.n === 1 ? 'punt' : 'punten'}${w.beurten.length ? ` (${w.beurten.join(' ')})` : ''}`, niks: !w.n })); }
}
const _m = new THREE.Matrix4(), _p = V(0, 0, 0), _q = new THREE.Quaternion(), _a = V(0, 0, 0), _b = V(0, 0, 0), _c = V(0, 0, 0), EEN = V(1, 1, 1), NUL = V(0, 0, 0), NIKS = new THREE.Quaternion();
