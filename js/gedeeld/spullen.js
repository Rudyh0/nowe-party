// De extra objecten: dingen in je hand, vriendjes die meelopen en de fatbike.
import { THREE, bouw, KLEUR, tint, gloed, vlag, TAU, doek, textuur } from './hulp.js';

const HOUT = KLEUR.hout, Vc = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI;

export const HANDDING = {
  telefoon: (b) => { b.doos(0.13, 0.25, 0.025, '#1b1b22', { y: 0.1, r: 0.012, laag: 'glans' }); b.doos(0.112, 0.21, 0.004, '#7fd4ff', { y: 0.1, z: -0.014, r: 0, laag: 'gloei' }); b.doos(0.045, 0.045, 0.008, '#40404c', { x: 0.03, y: 0.18, z: 0.014, r: 0.003 }); b.bol(0.012, '#9fb7ff', { x: 0.03, y: 0.18, z: 0.02, laag: 'glans' }); },
  sigaret: (b) => { b.cil(0.014, 0.014, 0.05, '#e59a3c', { y: 0.05, z: 0.03, rx: 0.9 }); b.cil(0.014, 0.014, 0.12, '#fafafa', { y: 0.103, z: 0.097, rx: 0.9 }); b.bol(0.017, '#ff5a1f', { y: 0.143, z: 0.147, laag: 'gloei' }); },
  wijn: (b) => { b.draai([[0, 0], [0.06, 0], [0.062, 0.02], [0.062, 0.2], [0.05, 0.25], [0.024, 0.29], [0.022, 0.38], [0.027, 0.385], [0.027, 0.4], [0, 0.4]], '#1f4a2c', { y: -0.09, laag: 'glans' }); b.cil(0.0635, 0.0635, 0.11, '#f3e7c8', { y: 0.03, open: true }); b.cil(0.0645, 0.0645, 0.025, KLEUR.fluweel, { y: 0.05, open: true }); b.cil(0.026, 0.026, 0.07, KLEUR.fluweel, { y: 0.285 }); },
  cola: (b) => {   // longdrinkglas: cola met ijs, een schijf limoen en een rietje
    b.cil(0.07, 0.058, 0.185, '#3a160b', { y: 0.075, laag: 'glans', seg: 18, onder: '#1c0805' }); b.cil(0.0705, 0.07, 0.02, '#8a4520', { y: 0.172, laag: 'glans', seg: 18 }); b.cil(0.066, 0.062, 0.022, '#e8f4ff', { y: -0.026, laag: 'glans', seg: 18 });
    for (const [x, z, h, y] of [[-0.028, 0.02, 0.4, 0.185], [0.03, 0.022, -0.5, 0.18], [0.0, -0.032, 0.9, 0.188]]) b.doos(0.042, 0.042, 0.042, '#e4f3ff', { x, y, z, ry: h, rx: h * 0.6, r: 0.008, laag: 'glans' }); b.cil(0.08, 0.066, 0.27, '#eaf6ff', { y: 0.1, open: true, seg: 20, laag: 'glas' }); b.ring(0.08, 0.005, '#ffffff', { y: 0.235, rx: Math.PI / 2, laag: 'glans' });
    b.groep({ x: 0.074, y: 0.235, z: 0.02, ry: 0.5 }, (g) => { g.cil(0.046, 0.046, 0.012, '#2f9a35', { rx: Math.PI / 2, seg: 20, laag: 'glans' }); g.cil(0.038, 0.038, 0.014, '#eaffb8', { rx: Math.PI / 2, seg: 20 }); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.bol(0.0115, '#8fd43c', { x: Math.cos(a) * 0.021, y: Math.sin(a) * 0.021, sz: 0.68, seg: 7 }); } });
    b.tussen(new THREE.Vector3(-0.01, 0.0, 0), new THREE.Vector3(-0.055, 0.33, -0.02), 0.0095, '#ff4d63', { seg: 9 }); b.tussen(new THREE.Vector3(-0.055, 0.33, -0.02), new THREE.Vector3(-0.115, 0.365, -0.02), 0.0095, '#ff4d63', { seg: 9 }); b.bol(0.0098, '#ff4d63', { x: -0.055, y: 0.33, z: -0.02, seg: 9 });
  },
  bier: (b) => {   // pul met dikke glazen bodem, ribbels, een echt oor en een schuimkraag die overloopt
    b.cil(0.078, 0.074, 0.2, '#ffab24', { y: 0.075, laag: 'glans', seg: 24, onder: '#e88a12' }); b.draai([[0, -0.045], [0.088, -0.045], [0.094, -0.035], [0.092, -0.012], [0.084, 0.0], [0.082, 0.02]], '#ffe6a8', { seg: 24, laag: 'glans' }); for (let i = 0; i < 10; i++) { const a = i * TAU / 10; b.tap(0.0085, 0.0085, 0.13, '#ffd27a', { x: Math.cos(a) * 0.079, z: Math.sin(a) * 0.079, y: 0.075, laag: 'glans' }); } b.ring(0.084, 0.0065, '#fff0c8', { y: 0.172, rx: PI / 2, laag: 'glans' });
    b.smelt({ zacht: 0.012, cel: 0.017 }, (s) => { s.bol(0.082, '#fffdf4', { y: 0.178, sy: 0.38 }); for (let i = 0; i < 9; i++) { const a = i * 2.4, q = 0.026 + (i % 3) * 0.02; s.bol(0.03 + (i % 2) * 0.008, '#fffdf4', { x: Math.cos(a) * q, y: 0.2 + (i % 3) * 0.006, z: Math.sin(a) * q }); } s.tussen(Vc(0.05, 0.185, 0.062), Vc(0.052, 0.125, 0.066), 0.016, '#fffdf4', { eind: 0.02 }); });
    b.smelt({ zacht: 0.008, cel: 0.014, laag: 'glans' }, (s) => { const p = [[0.075, 0.13], [0.128, 0.132], [0.15, 0.1], [0.148, 0.045], [0.12, 0.012], [0.078, 0.015]]; for (let i = 1; i < p.length; i++) s.tussen(Vc(p[i - 1][0], p[i - 1][1], 0), Vc(p[i][0], p[i][1], 0), 0.015, '#ffd98a'); });
  },
  toverstaf: (b) => { b.cil(0.012, 0.018, 0.36, '#31243f', { y: 0.13, laag: 'glans' }); b.cil(0.014, 0.014, 0.05, '#fff', { y: 0.29 }); const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? 0.035 : 0.08; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } b.vorm(s, 0.02, '#ffe25a', { y: 0.38, laag: 'gloei' }); },
  kwast: (b) => { b.staaf(0.018, 0.16, HOUT, { y: 0.04 }); b.doos(0.12, 0.05, 0.035, '#c9ced6', { y: 0.16, laag: 'metaal' }); b.doos(0.11, 0.1, 0.03, '#e8d3a4', { y: 0.23, r: 0.01 }); b.doos(0.114, 0.06, 0.036, KLEUR.groen, { y: 0.27, r: 0.014, laag: 'glans' }); },
  boek: (b) => { b.doos(0.23, 0.3, 0.05, '#8d1f36', { y: 0.12, r: 0.01 }); b.doos(0.21, 0.275, 0.053, '#fff5dd', { y: 0.12, x: 0.013, r: 0 }); b.doos(0.02, 0.305, 0.056, KLEUR.goud, { y: 0.12, x: -0.09, r: 0.004 }); b.doos(0.1, 0.05, 0.004, KLEUR.goud, { y: 0.17, x: 0.01, z: 0.028, r: 0 }); },
  cobra: (b) => { b.cil(0.034, 0.034, 0.2, '#1a1a1f', { y: 0.06, laag: 'glans' }); b.cil(0.0345, 0.0345, 0.05, '#e0263c', { y: 0.08, open: true }); b.cil(0.0345, 0.0345, 0.014, '#ffc53d', { y: 0.12, open: true }); b.cil(0.0345, 0.0345, 0.014, '#ffc53d', { y: 0.04, open: true }); b.cil(0.005, 0.005, 0.08, '#5fbf6a', { y: 0.19, x: 0.01, rz: -0.35 }); },
  sneeuwbal: (b) => { b.bol(0.12, '#ffffff', { y: 0.08 }); },
  eierbal: (b) => { b.smelt({ zacht: 0.006, cel: 0.0145, stof: 'bont', rand: 0.7 }, (s) => { s.bol(0.096, '#a9682c', { y: 0.09, onder: '#8a5020' }); for (let i = 0; i < 46; i++) { const a = i * 2.4, h = 1 - 2 * (i + 0.5) / 46, r = Math.sqrt(1 - h * h); s.bol(0.012 + (i * 7 % 3) * 0.002, ['#c98438', '#8a4f1f', '#b87430'][i % 3], { x: Math.cos(a) * r * 0.095, y: 0.09 + h * 0.095, z: Math.sin(a) * r * 0.095 }); } }); b.smelt({ zacht: 0.006, cel: 0.02 }, (s) => { s.doos(0.17, 0.045, 0.17, '#fff', { y: -0.006, r: 0.016 }); s.bol(0.099, '#fff', { y: 0.09, hol: 1 }); }); },
};

// Tijgerstreep: een maansikkel die om de rug ligt en naar de uiteinden toe spits wordt.
function streep(r, dik, half) { const c = new THREE.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => { const a = PI / 2 + (i / 12 - 0.5) * 2 * half; return Vc(Math.cos(a) * r, Math.sin(a) * r, Math.sin(i * 0.9) * 0.008); })), g = new THREE.TubeGeometry(c, 18, 1, 7), p = g.attributes.position, m = Vc(0, 0, 0), v = Vc(0, 0, 0); for (let i = 0; i <= 18; i++) { c.getPointAt(i / 18, m); const q = dik * Math.sqrt(Math.max(0.004, Math.sin(i / 18 * PI))); for (let j = 0; j <= 7; j++) { const n = i * 8 + j; v.fromBufferAttribute(p, n).sub(m); v.x *= q * 0.28; v.y *= q * 0.28; v.z *= q; v.add(m); p.setXYZ(n, v.x, v.y, v.z); } } g.computeVertexNormals(); return g; }
function vierpoter(o) {   // hond, kat en tijger: lijf, kop en poten zijn elk één stuk vacht
  const g = new THREE.Group(), k = o.kleur, k2 = o.kleur2 || tint(k, 0.55), S = {}, dk = '#2b1a12', sn = o.snuit || 1.1, ln = o.lang || 0.9, nz = 0.135 + 0.056 * sn * (1.05 * ln + 0.1);
  const lijf = bouw((b) => {
    b.smelt({ zacht: 0.028, cel: 0.026, stof: 'bont', rand: 0.45 }, (s) => { s.tussen(Vc(0, 0.32, -0.14), Vc(0, 0.335, 0.12), 0.128, k, { eind: 0.135 }); s.tussen(Vc(0, 0.36, 0.14), Vc(0, 0.45, 0.2), 0.105, k, { eind: 0.09 }); s.bol(0.1, k2, { y: 0.258, z: 0.02, sz: 1.6, sy: 0.8 }); s.bol(0.07, k2, { y: 0.31, z: 0.21, sy: 1.15 }); for (const x of [-1, 1]) { s.bol(0.07, k, { x: x * 0.08, y: 0.28, z: 0.15 }); s.bol(0.08, k, { x: x * 0.08, y: 0.29, z: -0.15 }); } });
    if (o.strepen) for (let i = 0; i < 4; i++) b.voeg(streep(0.139, 0.02 - (i % 2) * 0.004, 0.9 + (i % 2) * 0.3), dk, { y: 0.327 + i * 0.002, z: -0.17 + i * 0.085, stof: 'bont' });
    if (o.halsband) { b.ring(0.108, 0.017, o.halsband, { y: 0.4, z: 0.185, rx: 0.62, stof: 'stof' }); b.bol(0.026, KLEUR.goud, { y: 0.318, z: 0.275, laag: 'metaal' }); b.ring(0.012, 0.004, KLEUR.goud, { y: 0.342, z: 0.268, laag: 'metaal' }); }
  });
  S.hoofd = new THREE.Group(); S.hoofd.position.set(0, 0.5, 0.24);
  S.hoofd.add(bouw((b) => {
    b.smelt({ zacht: 0.02, cel: 0.021, stof: 'bont', rand: 0.4 }, (s) => {
      s.bol(0.165, k, { sx: 1.1, sy: 0.95 }); for (const q of [-1, 1]) { s.bol(0.056 * sn, k2, { x: q * 0.036, y: -0.055, z: 0.135, sz: 1.05 * ln + 0.1 }); s.bol(0.055, k, { x: q * 0.1, y: -0.05, z: 0.07 }); } s.bol(0.045, k2, { y: -0.1, z: 0.115, sz: ln + 0.1 }); s.tussen(Vc(0, 0.02, 0.13), Vc(0, -0.014, nz - 0.028), 0.045, o.strepen ? k : k2, { eind: 0.034 });
      for (const q of [-1, 1]) { if (o.oor === 'punt') { s.tussen(Vc(q * 0.095, 0.1, -0.01), Vc(q * 0.128, 0.215, -0.015), 0.055, k, { eind: 0.012 }); s.tussen(Vc(q * 0.1, 0.115, 0.032), Vc(q * 0.126, 0.195, 0.012), 0.024, '#ffb3b8', { eind: 0.008 }); } else if (o.oor !== 'flap') { s.bol(0.062, k, { x: q * 0.135, y: 0.13, sz: 0.55 }); s.bol(0.036, k2, { x: q * 0.137, y: 0.128, z: 0.024, sz: 0.5 }); } }
    });
    if (o.oor === 'flap') b.smelt({ zacht: 0.016, cel: 0.02, stof: 'bont' }, (s) => { for (const q of [-1, 1]) { s.tussen(Vc(q * 0.12, 0.1, -0.01), Vc(q * 0.185, 0.02, 0.01), 0.034, tint(k, -0.3), { eind: 0.044 }); s.tussen(Vc(q * 0.185, 0.02, 0.01), Vc(q * 0.19, -0.075, 0.03), 0.044, tint(k, -0.34), { eind: 0.034 }); } });
    b.smelt({ zacht: 0.006, cel: 0.011, laag: 'glans' }, (s) => { const z = nz - 0.001; s.bol(0.026, '#2a1a1c', { y: -0.012, z, sx: 1.15, sy: 0.8 }); s.bol(0.013, '#2a1a1c', { y: -0.03, z: z - 0.002 }); }); b.tussen(Vc(0, -0.04, nz), Vc(0, -0.068, nz - 0.004), 0.0035, '#2a1a1c'); for (const q of [-1, 1]) b.tussen(Vc(0, -0.068, nz - 0.004), Vc(q * 0.036, -0.082, nz - 0.012), 0.0035, '#2a1a1c');
    for (const s of [-1, 1]) {
      b.bol(0.033, '#211618', { x: s * 0.077, y: 0.045, z: 0.145, laag: 'glans', sy: 1.22 }); b.bol(0.011, '#fff', { x: s * 0.077 + 0.01, y: 0.062, z: 0.173, laag: 'gloei' }); b.bol(0.005, '#fff', { x: s * 0.077 - 0.01, y: 0.03, z: 0.174, laag: 'gloei' });
      if (o.snorharen) for (const h of [-0.12, 0.12]) b.cil(0.0016, 0.003, 0.14, '#fff', { x: s * 0.13, y: -0.045 + h * 0.15, z: 0.17, rz: s * (PI / 2 + h) * -1, seg: 5 });
    }
    if (o.strepen) for (const x of [-0.05, 0, 0.05]) b.tap(0.0075, 0.004, 0.06, dk, { x: x * 1.05, y: 0.127, z: 0.105 - Math.abs(x) * 0.25, rx: -0.78, rz: -x * 2, stof: 'bont' });
    if (o.kerst) { b.smelt({ zacht: 0.02, cel: 0.02, stof: 'stof' }, (s) => { s.cil(0.05, 0.096, 0.1, KLEUR.rood, { y: 0.175, x: -0.012, rz: 0.12 }); s.tussen(Vc(-0.022, 0.215, 0), Vc(-0.075, 0.265, 0), 0.045, KLEUR.rood, { eind: 0.018 }); }); b.ring(0.093, 0.026, '#fff', { y: 0.132, rx: PI / 2, stof: 'bont' }); b.bol(0.03, '#fff', { y: 0.27, x: -0.09, stof: 'bont' }); }
  }));
  const ls = o.staart || 0.2; S.staart = new THREE.Group(); S.staart.position.set(0, 0.38, -0.25); S.staart.add(bouw((b) => b.smelt({ zacht: 0.012, cel: 0.019, stof: 'bont', rand: 0.5 }, (s) => { const p = [Vc(0, -0.03, 0.04), Vc(0, ls * 0.3, -0.06), Vc(0, ls * 0.75, -0.09), Vc(0, ls * 1.15, -0.04)]; for (let i = 1; i < 4; i++) s.tussen(p[i - 1], p[i], 0.036 - i * 0.003, i === 3 ? (o.strepen ? dk : k2) : k, { eind: 0.034 - i * 0.003 }); })));
  S.poten = [[-0.08, 0.16], [0.08, 0.16], [-0.08, -0.16], [0.08, -0.16]].map(([x, z]) => { const p = new THREE.Group(); p.position.set(x, 0.24, z); p.add(bouw((b) => b.smelt({ zacht: 0.014, cel: 0.019, stof: 'bont', rand: 0.7 }, (s) => { s.tussen(Vc(0, 0.01, 0), Vc(0, -0.16, 0), 0.056, k, { eind: 0.041 }); s.bol(0.05, k2, { y: -0.198, z: 0.012, sy: 0.74, sz: 1.15 }); for (const q of [-1, 0, 1]) s.bol(0.019, k2, { x: q * 0.026, y: -0.21, z: 0.056 - Math.abs(q) * 0.008 }); }))); g.add(p); return p; });
  g.add(lijf, S.hoofd, S.staart);
  g.update = (t, v, actie) => {
    const lp = Math.min(1, v);
    S.poten.forEach((p, i) => { p.rotation.x = Math.sin(t * 13 + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.7 * lp; });
    g.position.y = Math.abs(Math.sin(t * 13)) * 0.05 * lp;
    S.staart.rotation.z = Math.sin(t * (o.kwispel || 9)) * 0.5; S.hoofd.rotation.z = Math.sin(t * 1.3) * 0.12; S.hoofd.rotation.x = actie > 0 ? -0.45 + Math.sin(t * 30) * 0.12 : 0;
  };
  return g;
}

function dino() {
  const g = new THREE.Group(), k = '#3fae5a', k2 = '#d9f09a';
  const lijf = bouw((b) => {
    b.smelt({ zacht: 0.03, cel: 0.028, stof: 'huid', rand: 1 }, (s) => { s.bol(0.185, k, { y: 0.4, sy: 1.18, sz: 1.08, onder: tint(k, -0.2) }); s.tussen(Vc(0, 0.52, 0.02), Vc(0, 0.64, 0.07), 0.13, k, { eind: 0.1 }); s.bol(0.145, k2, { y: 0.37, z: 0.082, sy: 1.18, sx: 0.95 }); const p = [Vc(0, 0.3, -0.1), Vc(0, 0.22, -0.28), Vc(0, 0.19, -0.44), Vc(0, 0.22, -0.58)]; for (let i = 1; i < 4; i++) s.tussen(p[i - 1], p[i], 0.13 - (i - 1) * 0.045, k, { eind: 0.13 - i * 0.045 + (i === 3 ? 0.02 : 0) }); for (const q of [-1, 1]) { s.tussen(Vc(q * 0.14, 0.48, 0.09), Vc(q * 0.185, 0.43, 0.17), 0.034, k, { eind: 0.028 }); s.tussen(Vc(q * 0.185, 0.43, 0.17), Vc(q * 0.155, 0.45, 0.235), 0.027, k, { eind: 0.024 }); for (const v of [-1, 1]) s.tussen(Vc(q * 0.155, 0.45, 0.235), Vc(q * 0.155 + v * 0.018, 0.443, 0.272), 0.013, k, { eind: 0.009 }); } });
    const rug = [[0.655, -0.03], [0.585, -0.125], [0.49, -0.185], [0.39, -0.215], [0.31, -0.29], [0.265, -0.4], [0.25, -0.5]]; rug.forEach(([y, z], i) => { const h = i < 2 ? 0.075 : 0.085 - i * 0.007; b.smelt({ zacht: 0.004, cel: 0.014, stof: 'huid' }, (s) => s.groep({ y, z, rx: -0.55 - i * 0.12 }, (q) => q.tussen(Vc(0, 0, 0), Vc(0, h, -0.012), 0.027 - i * 0.002, '#ff8a24', { eind: 0.006 }))); });
  });
  const hoofd = new THREE.Group(); hoofd.position.set(0, 0.66, 0.08);
  const kaak = new THREE.Group(); kaak.position.set(0, -0.03, 0.02);
  hoofd.add(bouw((b) => {
    b.smelt({ zacht: 0.022, cel: 0.022, stof: 'huid' }, (s) => { s.bol(0.13, k, { y: 0.06, z: 0.02, sx: 1.02 }); s.doos(0.21, 0.13, 0.24, k, { y: 0.045, z: 0.14, r: 0.06 }); for (const q of [-1, 1]) { s.bol(0.055, k, { x: q * 0.082, y: 0.15, z: 0.06 }); s.bol(0.028, k, { x: q * 0.045, y: 0.105, z: 0.235 }); s.bol(0.011, '#1d5b2d', { x: q * 0.045, y: 0.112, z: 0.262, hol: 1 }); } });
    for (const s of [-1, 1]) { b.bol(0.046, '#fff', { x: s * 0.085, y: 0.162, z: 0.088, laag: 'glans' }); b.bol(0.026, '#1a1416', { x: s * 0.09, y: 0.166, z: 0.12, laag: 'glans' }); b.bol(0.008, '#fff', { x: s * 0.09 + 0.008, y: 0.178, z: 0.142, laag: 'gloei' }); for (let i = 0; i < 4; i++) b.cil(0.0125, 0.002, 0.034, '#fffaf0', { x: s * (0.096 - (i > 2 ? 0.045 : i * 0.004)), y: -0.03, z: 0.125 + i * 0.042 - (i > 2 ? 0.012 : 0), seg: 8 }); }
  }));
  kaak.add(bouw((b) => { b.smelt({ zacht: 0.014, cel: 0.02, stof: 'huid' }, (s) => { s.doos(0.19, 0.055, 0.25, tint(k, -0.08), { y: -0.022, z: 0.125, r: 0.026 }); s.bol(0.09, tint(k, -0.08), { y: -0.005, z: 0.02, sy: 0.5 }); }); b.smelt({ zacht: 0.01, cel: 0.018, stof: 'huid' }, (s) => s.doos(0.11, 0.026, 0.19, '#ff7488', { y: 0.008, z: 0.115, r: 0.012 })); })); hoofd.add(kaak);
  const benen = [-1, 1].map((s) => { const p = new THREE.Group(); p.position.set(s * 0.1, 0.28, 0); p.add(bouw((b) => { b.smelt({ zacht: 0.02, cel: 0.022, stof: 'huid' }, (q) => { q.bol(0.085, k, { sy: 1.15 }); q.tussen(Vc(0, -0.04, 0), Vc(0, -0.2, -0.005), 0.062, k, { eind: 0.046 }); q.bol(0.056, k, { y: -0.245, z: 0.035, sy: 0.6, sz: 1.45 }); for (const e of [-1, 0, 1]) q.bol(0.026, k, { x: e * 0.034, y: -0.252, z: 0.105 - Math.abs(e) * 0.01, sy: 0.85 }); }); for (const e of [-1, 0, 1]) b.bol(0.0125, '#fff3d8', { x: e * 0.034, y: -0.256, z: 0.128 - Math.abs(e) * 0.01, laag: 'glans' }); })); g.add(p); return p; });
  g.add(lijf, hoofd);
  g.update = (t, v, actie) => { const lp = Math.min(1, v); benen.forEach((p, i) => { p.rotation.x = Math.sin(t * 11 + i * Math.PI) * 0.7 * lp; }); g.position.y = 0.017 + Math.abs(Math.sin(t * 11)) * 0.05 * lp; hoofd.rotation.y = Math.sin(t * 0.9) * 0.25; kaak.rotation.x = actie > 0 ? 0.7 : 0.05 + Math.max(0, Math.sin(t * 2)) * 0.08; hoofd.rotation.x = actie > 0 ? -0.35 : 0; };
  return g;
}

function alien() {
  const g = new THREE.Group(), k = '#7ddc4a';
  const zweef = new THREE.Group(); g.add(zweef);
  zweef.add(bouw((b) => { b.smelt({ zacht: 0.014, cel: 0.022, rand: 0.3 }, (s) => { s.draai([[0, 0.26], [0.09, 0.26], [0.118, 0.36], [0.09, 0.47], [0.05, 0.53], [0, 0.53]], '#5c6b8f', {}); for (const q of [-1, 1]) s.tussen(Vc(q * 0.075, 0.46, 0), Vc(q * 0.12, 0.42, 0), 0.034, '#5c6b8f', { eind: 0.03 }); }); b.ring(0.06, 0.016, '#c5cede', { y: 0.505, rx: PI / 2, laag: 'metaal' }); b.smelt({ zacht: 0.02, cel: 0.026, stof: 'huid' }, (s) => { s.bol(0.2, k, { y: 0.7, sy: 1.06, sx: 1.12, onder: tint(k, -0.15) }); s.bol(0.12, k, { y: 0.575, z: 0.03, sy: 0.75 }); s.tussen(Vc(0, 0.5, 0), Vc(0, 0.58, 0), 0.042, k); }); b.smelt({ zacht: 0.008, cel: 0.014, stof: 'huid' }, (s) => { for (const q of [-1, 1]) { s.tussen(Vc(q * 0.12, 0.42, 0), Vc(q * 0.178, 0.325, 0.02), 0.022, k, { eind: 0.019 }); s.bol(0.028, k, { x: q * 0.186, y: 0.305, z: 0.024 }); for (const e of [-1, 0, 1]) s.tussen(Vc(q * 0.186, 0.3, 0.024), Vc(q * 0.192 + e * 0.02, 0.262, 0.03), 0.011, k, { eind: 0.009 }); } }); for (const s of [-1, 1]) { b.bol(0.07, '#0d0b16', { x: s * 0.095, y: 0.67, z: 0.145, sy: 1.45, rz: s * 0.45, laag: 'glans' }); b.bol(0.016, '#fff', { x: s * 0.085, y: 0.72, z: 0.205, laag: 'gloei' }); b.cil(0.01, 0.012, 0.17, k, { x: s * 0.09, y: 0.94, rz: -s * 0.35 }); b.bol(0.035, '#ff5fa2', { x: s * 0.12, y: 1.03, laag: 'gloei' }); } b.ring(0.035, 0.008, '#2f6b17', { y: 0.55, z: 0.2, boog: Math.PI, rz: Math.PI }); }));
  const schotel = bouw((b) => { b.draai([[0, -0.03], [0.14, -0.05], [0.27, 0.02], [0.18, 0.07], [0, 0.08]], '#c5cede', { y: 0.18, laag: 'metaal' }); for (let i = 0; i < 8; i++) b.bol(0.022, ['#ffc53d', '#ff5fa2'][i % 2], { x: Math.cos(i * TAU / 8) * 0.245, z: Math.sin(i * TAU / 8) * 0.245, y: 0.19, laag: 'gloei' }); }); zweef.add(schotel);
  const licht = gloed('#8dff6a', 0.7, { y: 0.08, sterk: 0.35 }); g.add(licht);
  g.update = (t, v, actie) => { zweef.position.y = 0.08 + Math.sin(t * 2.4) * 0.05; zweef.rotation.x = Math.min(1, v) * 0.18; schotel.rotation.y = t * (actie > 0 ? 14 : 2); licht.material.opacity = actie > 0 ? 0.9 : 0.3 + Math.sin(t * 5) * 0.08; };
  return g;
}

function sapInBoevenpak() {   // een pak sinaasappelsap in een gestreept boevenpak, met bal aan de ketting
  const g = new THREE.Group(), lijf = new THREE.Group(); g.add(lijf);
  const c = doek(256, 320, (x, w, h) => {
    x.fillStyle = '#ff9a1f'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.fillRect(0, 0, w, 52); x.fillStyle = '#ff7a00'; x.font = '38px Lilita, Impact'; x.textAlign = 'center'; x.fillText('SAP', w / 2, 40);
    for (const s of [-1, 1]) { x.fillStyle = '#fff'; x.beginPath(); x.ellipse(w / 2 + s * 34, 96, 21, 25, 0, 0, TAU); x.fill(); x.fillStyle = '#1c1418'; x.beginPath(); x.arc(w / 2 + s * 34 + 6, 100, 11, 0, TAU); x.fill(); }
    x.strokeStyle = '#7a2a00'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(w / 2 - 22, 138); x.quadraticCurveTo(w / 2 + 6, 158, w / 2 + 28, 132); x.stroke();
    for (let y = 172; y < h; y += 37) { x.fillStyle = '#f6f2e6'; x.fillRect(0, y, w, 19); x.fillStyle = '#22222a'; x.fillRect(0, y + 19, w, 18); }
    x.fillStyle = '#fff'; x.fillRect(w / 2 - 44, 212, 88, 32); x.strokeStyle = '#22222a'; x.lineWidth = 4; x.strokeRect(w / 2 - 44, 212, 88, 32); x.fillStyle = '#22222a'; x.font = '24px Lilita, Impact'; x.fillText('0050', w / 2, 237);
  });
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.38, 0.22), new THREE.MeshStandardMaterial({ map: textuur(c), roughness: 0.5 })); m.position.y = 0.35; m.castShadow = true; lijf.add(m);
  lijf.add(bouw((b) => { const s = new THREE.Shape(); s.moveTo(-0.11, 0); s.lineTo(0.11, 0); s.lineTo(0.012, 0.1); s.lineTo(-0.012, 0.1); b.vorm(s, 0.3, '#fff', { y: 0.54, ry: Math.PI / 2 }); b.doos(0.3, 0.05, 0.02, '#ff7a00', { y: 0.65 }); b.cil(0.03, 0.03, 0.03, '#ff7a00', { y: 0.6, z: 0.075, rx: 0.85, x: 0.07 }); for (const k of [-1, 1]) { b.staaf(0.022, 0.12, '#ff9a1f', { x: k * 0.185, y: 0.33, rz: k * 0.45 }); b.bol(0.036, '#fff', { x: k * 0.22, y: 0.25 }); } }));
  const benen = [-1, 1].map((s) => { const p = new THREE.Group(); p.position.set(s * 0.075, 0.17, 0); p.add(bouw((b) => { b.staaf(0.024, 0.09, '#f6f2e6', { y: -0.05 }); b.ring(0.027, 0.012, '#22222a', { y: -0.05, rx: Math.PI / 2 }); b.doos(0.08, 0.045, 0.13, '#3a3a46', { y: -0.145, z: 0.025, r: 0.02 }); })); g.add(p); return p; });
  const bal = bouw((b) => { b.bol(0.09, '#26262e', { laag: 'glans' }); b.bol(0.02, '#8d95a1', { x: 0.085, laag: 'metaal' }); }); bal.position.set(-0.32, 0.092, -0.1); g.add(bal, bouw((b) => { for (let i = 0; i < 4; i++) b.ring(0.02, 0.007, '#8d95a1', { x: -0.22 + i * 0.045, y: 0.05, z: -0.1, rx: i % 2 ? Math.PI / 2 : 0, laag: 'metaal' }); }));
  g.update = (t, v, actie) => { const lp = actie > 0 ? 1 : Math.min(1, v); benen.forEach((p, i) => { p.rotation.x = Math.sin(t * 15 + i * Math.PI) * 0.8 * lp; }); lijf.position.y = Math.abs(Math.sin(t * 15)) * 0.05 * lp; lijf.rotation.z = Math.sin(t * (lp > 0.2 ? 15 : 2)) * 0.06; bal.rotation.x = t * 5 * lp; };
  return g;
}

function minister(kant) {     // verzonnen ministertjes die het nergens over eens zijn
  const g = new THREE.Group(), links = kant < 0, pak = links ? '#7b3f98' : '#2c5d8f', das = links ? '#ffc53d' : '#ff8a24', huid = links ? '#eab185' : '#f9c9a3', haar = links ? '#3a2418' : '#b9bcc4';
  const lijf = new THREE.Group(); g.add(lijf);
  lijf.add(bouw((b) => {
    b.smelt({ zacht: 0.018, cel: 0.022, stof: 'stof' }, (q) => { q.draai([[0, 0.2], [0.11, 0.2], [0.128, 0.28], [0.13, 0.37], [0.09, 0.45], [0, 0.46]], pak, {}); q.tussen(Vc(-kant * 0.095, 0.41, 0), Vc(-kant * 0.19, 0.265, 0), 0.034, pak, { eind: 0.029 }); q.tussen(Vc(kant * 0.09, 0.41, 0.01), Vc(kant * 0.15, 0.41, 0.02), 0.034, pak); }); b.bol(0.031, huid, { x: -kant * 0.2, y: 0.24, z: 0.004, stof: 'huid' }); const s = new THREE.Shape(); s.moveTo(-0.045, 0.09); s.lineTo(0.045, 0.09); s.lineTo(0, -0.06); b.vorm(s, 0.02, '#fff', { y: 0.34, z: 0.112, rx: -0.12 }); b.doos(0.026, 0.12, 0.014, das, { y: 0.36, z: 0.127, rx: -0.12, r: 0.004 });
    b.smelt({ zacht: 0.012, cel: 0.02, stof: 'huid', rand: 1 }, (q) => { q.bol(0.152, huid, { y: 0.585 }); q.bol(0.028, tint(huid, -0.08), { y: 0.565, z: 0.155 }); q.tussen(Vc(0, 0.4, 0), Vc(0, 0.5, 0), 0.05, huid); for (const e of [-1, 1]) q.bol(0.032, huid, { x: e * 0.153, y: 0.575, sx: 0.5 }); });
    if (links) { b.kap(0.166, 1.35, haar, { y: 0.585, rx: -0.45 }); b.bol(0.07, haar, { y: 0.72, z: 0.07, sx: 1.5, sy: 0.7 }); b.ring(0.045, 0.008, '#222', { x: 0.058, y: 0.6, z: 0.15 }); b.ring(0.045, 0.008, '#222', { x: -0.058, y: 0.6, z: 0.15 }); }
    else { b.kap(0.164, 1.75, haar, { y: 0.575, rx: -0.95 }); b.bol(0.05, haar, { x: 0.05, y: 0.525, z: 0.145, sx: 1, sy: 0.4, sz: 0.5 }); b.bol(0.05, haar, { x: -0.05, y: 0.525, z: 0.145, sx: 1, sy: 0.4, sz: 0.5 }); }
    for (const s2 of [-1, 1]) b.bol(0.02, '#1c1418', { x: s2 * 0.056, y: 0.6, z: 0.143, sy: 1.4, laag: 'glans' });
    b.doos(0.07, 0.014, 0.012, '#7a2a2a', { y: 0.5, z: 0.146, r: 0.005 });
    b.doos(0.17, 0.12, 0.05, '#7a4a2c', { x: -kant * 0.2, y: 0.17, r: 0.015 }); b.ring(0.03, 0.008, '#4d2d19', { x: -kant * 0.2, y: 0.24, boog: Math.PI });
  }));
  const arm = new THREE.Group(); arm.position.set(kant * 0.11, 0.41, 0.02);
  // kant < 0: wijst naar links (gezien door de kijker), kant > 0 naar rechts
  arm.add(bouw((b) => { b.tussen(Vc(kant * 0.0, 0, 0), Vc(kant * 0.165, 0, 0), 0.03, pak, { stof: 'stof', seg: 12 }); b.cil(0.031, 0.031, 0.018, '#fff', { x: kant * 0.17, rz: PI / 2 }); b.smelt({ zacht: 0.006, cel: 0.011, stof: 'huid' }, (q) => { q.bol(0.032, huid, { x: kant * 0.2, sy: 1.05, sz: 0.8 }); q.tussen(Vc(kant * 0.215, 0.012, 0), Vc(kant * 0.275, 0.014, 0), 0.0125, huid, { eind: 0.0105 }); q.tussen(Vc(kant * 0.2, 0.018, 0.01), Vc(kant * 0.21, 0.045, 0.012), 0.0115, huid); }); })); lijf.add(arm);
  const benen = [-1, 1].map((s) => { const p = new THREE.Group(); p.position.set(s * 0.055, 0.22, 0); p.add(bouw((b) => { b.staaf(0.04, 0.09, tint(pak, -0.2), { y: -0.09 }); b.doos(0.08, 0.05, 0.13, '#1c1b22', { y: -0.19, z: 0.02, r: 0.02, laag: 'glans' }); })); g.add(p); return p; });
  g.update = (t, v, actie) => { const lp = Math.min(1, v); benen.forEach((p, i) => { p.rotation.x = Math.sin(t * 14 + i * Math.PI) * 0.7 * lp; }); lijf.position.y = Math.abs(Math.sin(t * 14)) * 0.03 * lp; arm.rotation.z = Math.sin(t * (actie > 0 ? 16 : 2.2)) * (actie > 0 ? 0.55 : 0.15); lijf.rotation.y = Math.sin(t * 0.8) * 0.2; };
  return g;
}

export function fatbike() {
  const g = new THREE.Group(), wielen = [];
  g.add(bouw((b) => {
    const z = '#23232b', k = '#3c4a3a', V = (x, y, zz) => new THREE.Vector3(x, y, zz);
    b.smelt({ zacht: 0.018, cel: 0.024, laag: 'glans', stof: 'glad' }, (s) => { s.tussen(V(0, 0.33, -0.02), V(0, 0.74, 0.355), 0.05, k); s.tussen(V(0, 0.33, -0.02), V(0, 0.74, -0.2), 0.038, k); s.tussen(V(0, 0.68, -0.18), V(0, 0.72, 0.345), 0.036, k); s.tussen(V(0, 0.68, 0.38), V(0, 0.8, 0.345), 0.044, k); s.bol(0.062, k, { y: 0.33, z: -0.02 }); for (const e of [-1, 1]) { s.tussen(V(0, 0.33, -0.06), V(e * 0.105, 0.3, -0.48), 0.026, k, { eind: 0.024 }); s.tussen(V(0, 0.68, -0.18), V(e * 0.105, 0.3, -0.48), 0.022, k, { eind: 0.022 }); } });
    b.cil(0.085, 0.085, 0.014, '#c4cad3', { x: 0.075, y: 0.33, z: -0.02, rz: PI / 2, laag: 'metaal' }); b.tussen(V(0.078, 0.415, -0.02), V(0.078, 0.36, -0.48), 0.007, '#8d95a1', { laag: 'metaal' }); b.tussen(V(0.078, 0.245, -0.02), V(0.078, 0.24, -0.48), 0.007, '#8d95a1', { laag: 'metaal' }); b.cil(0.06, 0.06, 0.012, '#c4cad3', { x: 0.078, y: 0.3, z: -0.48, rz: PI / 2, laag: 'metaal' });
    for (const s of [-1, 1]) { b.tussen(V(s * 0.1, 0.3, 0.52), V(s * 0.085, 0.78, 0.355), 0.027, z, { laag: 'glans', seg: 12 }); b.bol(0.034, '#c4cad3', { x: s * 0.1, y: 0.3, z: 0.52, sx: 0.6, laag: 'metaal' }); b.bol(0.034, '#c4cad3', { x: s * 0.105, y: 0.3, z: -0.48, sx: 0.6, laag: 'metaal' }); b.tussen(V(0, 0.98, 0.29), V(s * 0.14, 1.0, 0.27), 0.019, z); b.tussen(V(s * 0.14, 1.0, 0.27), V(s * 0.29, 1.0, 0.195), 0.019, z); b.bol(0.02, z, { x: s * 0.14, y: 1.0, z: 0.27 }); b.tap(0.029, 0.029, 0.1, '#111', { x: s * 0.31, y: 1.0, z: 0.186, rz: PI / 2, ry: s * 0.46 }); b.tussen(V(s * 0.22, 0.985, 0.25), V(s * 0.33, 0.965, 0.235), 0.007, '#c4cad3', { laag: 'metaal' }); b.tussen(V(s * 0.05, 0.33, -0.02), V(s * 0.085, 0.33 + s * 0.09, -0.02), 0.014, '#c4cad3', { laag: 'metaal' }); b.doos(0.085, 0.022, 0.09, z, { x: s * 0.13, y: 0.33 + s * 0.09, z: -0.02, r: 0.008 }); } b.doos(0.21, 0.05, 0.075, z, { y: 0.785, z: 0.35, rx: -0.33, r: 0.02, laag: 'glans' });
    b.tussen(V(0, 0.74, 0.36), V(0, 0.99, 0.29), 0.03, z);
    b.smelt({ zacht: 0.03, cel: 0.03, stof: 'glad' }, (s) => { s.doos(0.17, 0.075, 0.42, '#2b2a33', { y: 0.79, z: -0.26, r: 0.036 }); s.bol(0.08, '#2b2a33', { y: 0.81, z: -0.45, sy: 0.6 }); s.tussen(V(0, 0.78, -0.08), V(0, 0.79, -0.02), 0.045, '#2b2a33', { eind: 0.03 }); }); b.tussen(V(0, 0.72, -0.2), V(0, 0.78, -0.21), 0.026, '#c4cad3', { laag: 'metaal' }); b.doos(0.12, 0.15, 0.25, '#17171c', { y: 0.53, z: 0.06, rx: -0.75, r: 0.03, laag: 'glans' });
    b.cil(0.075, 0.05, 0.07, z, { y: 0.86, z: 0.425, rx: PI / 2, laag: 'glans' }); b.bol(0.066, '#fff6cf', { y: 0.86, z: 0.458, sz: 0.5, laag: 'gloei' }); b.doos(0.06, 0.04, 0.02, '#ff2d3f', { y: 0.74, z: -0.5, laag: 'gloei' });
  }));
  for (const z of [0.52, -0.48]) { const w = new THREE.Group(); w.position.set(0, 0.29, z); w.add(bouw((b) => { b.ring(0.2, 0.088, '#1b1b20', { ry: PI / 2 }); for (let i = 0; i < 22; i++) for (const q of [-1, 0, 1]) b.groep({ rx: (i + (q ? 0.5 : 0)) / 22 * TAU }, (h) => h.doos(q ? 0.03 : 0.045, 0.016, 0.034, '#26262d', { x: q * 0.048, y: q ? 0.27 : 0.287, rz: q * -0.6, r: 0.004 })); b.draai([[0.1, -0.05], [0.125, -0.055], [0.13, -0.03], [0.118, 0], [0.13, 0.03], [0.125, 0.055], [0.1, 0.05]], '#c4cad3', { rz: PI / 2, seg: 28, laag: 'metaal' }); b.cil(0.035, 0.035, 0.15, '#8d95a1', { rz: PI / 2, laag: 'metaal' }); for (let i = 0; i < 9; i++) { const a = i * TAU / 9; for (const q of [-1, 1]) b.tussen(new THREE.Vector3(q * 0.045, Math.cos(a) * 0.03, Math.sin(a) * 0.03), new THREE.Vector3(q * 0.012, Math.cos(a + q * 0.25) * 0.118, Math.sin(a + q * 0.25) * 0.118), 0.0035, '#dfe4ea', { laag: 'metaal', seg: 5 }); } })); g.add(w); wielen.push(w); }
  g.update = (dt, v) => { for (const w of wielen) w.rotation.x += v * dt * 4; };
  return g;
}

export const VRIEND = {
  hond: () => vierpoter({ kleur: '#c98b4a', oor: 'flap', halsband: KLEUR.rood, lang: 1.2 }),
  kat: () => vierpoter({ kleur: '#6b6f7d', oor: 'punt', snorharen: true, staart: 0.3, kwispel: 2.5, snuit: 0.9, lang: 0.6, kerst: true }),
  tijger: () => { const g = vierpoter({ kleur: '#ff9430', kleur2: '#fff3dd', strepen: true, staart: 0.32, kwispel: 3, snuit: 1.3, snorharen: true }); g.scale.setScalar(1.3); return g; },
  dino, alien, sap: sapInBoevenpak, links: () => minister(-1), rechts: () => minister(1),
};

export function maakSchlagerVlag() {   // Duitse vlag aan een stok, voor de schlager-emote
  const g = vlag('duitsland', 0.75, 0.5, { stok: 1.15, eigen: true }); g.traverse((n) => { n.castShadow = false; });
  return g;
}
