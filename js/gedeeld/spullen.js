// De extra objecten: dingen in je hand, vriendjes die meelopen en de fatbike.
import { THREE, bouw, KLEUR, tint, gloed, vlag, TAU, doek, textuur } from './hulp.js';

const HOUT = KLEUR.hout;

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
  bier: (b) => { b.cil(0.085, 0.08, 0.19, '#ffb52e', { y: 0.07, laag: 'glans' }); b.cil(0.092, 0.088, 0.03, '#ffe9b0', { y: -0.02, laag: 'glans' }); b.bol(0.09, '#fffdf4', { y: 0.17, sy: 0.45 }); b.bol(0.04, '#fffdf4', { y: 0.19, x: 0.05 }); b.bol(0.035, '#fffdf4', { y: 0.2, x: -0.03, z: 0.03 }); b.ring(0.055, 0.016, '#ffd98a', { x: 0.1, y: 0.07, laag: 'glans' }); for (let i = 0; i < 6; i++) b.cil(0.006, 0.006, 0.15, '#ffdc8f', { x: Math.cos(i) * 0.084, z: Math.sin(i) * 0.084, y: 0.07 }); },
  toverstaf: (b) => { b.cil(0.012, 0.018, 0.36, '#31243f', { y: 0.13, laag: 'glans' }); b.cil(0.014, 0.014, 0.05, '#fff', { y: 0.29 }); const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? 0.035 : 0.08; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } b.vorm(s, 0.02, '#ffe25a', { y: 0.38, laag: 'gloei' }); },
  kwast: (b) => { b.staaf(0.018, 0.16, HOUT, { y: 0.04 }); b.doos(0.12, 0.05, 0.035, '#c9ced6', { y: 0.16, laag: 'metaal' }); b.doos(0.11, 0.1, 0.03, '#e8d3a4', { y: 0.23, r: 0.01 }); b.doos(0.114, 0.06, 0.036, KLEUR.groen, { y: 0.27, r: 0.014, laag: 'glans' }); },
  boek: (b) => { b.doos(0.23, 0.3, 0.05, '#8d1f36', { y: 0.12, r: 0.01 }); b.doos(0.21, 0.275, 0.053, '#fff5dd', { y: 0.12, x: 0.013, r: 0 }); b.doos(0.02, 0.305, 0.056, KLEUR.goud, { y: 0.12, x: -0.09, r: 0.004 }); b.doos(0.1, 0.05, 0.004, KLEUR.goud, { y: 0.17, x: 0.01, z: 0.028, r: 0 }); },
  cobra: (b) => { b.cil(0.034, 0.034, 0.2, '#1a1a1f', { y: 0.06, laag: 'glans' }); b.cil(0.0345, 0.0345, 0.05, '#e0263c', { y: 0.08, open: true }); b.cil(0.0345, 0.0345, 0.014, '#ffc53d', { y: 0.12, open: true }); b.cil(0.0345, 0.0345, 0.014, '#ffc53d', { y: 0.04, open: true }); b.cil(0.005, 0.005, 0.08, '#5fbf6a', { y: 0.19, x: 0.01, rz: -0.35 }); },
  sneeuwbal: (b) => { b.bol(0.12, '#ffffff', { y: 0.08 }); },
  eierbal: (b) => { b.bol(0.1, '#a9682c', { y: 0.09 }); for (let i = 0; i < 26; i++) { const a = i * 2.4, h = 1 - 2 * (i + 0.5) / 26, r = Math.sqrt(1 - h * h); b.bol(0.016, i % 3 ? '#c98438' : '#8a4f1f', { x: Math.cos(a) * r * 0.096, y: 0.09 + h * 0.096, z: Math.sin(a) * r * 0.096, seg: 6 }); } b.doos(0.14, 0.02, 0.14, '#fff', { y: -0.01, r: 0.004 }); },
};

function vierpoter(o) {   // hond, kat en tijger
  const g = new THREE.Group(), k = o.kleur, k2 = o.kleur2 || tint(k, 0.55), S = {};
  const lijf = bouw((b) => {
    b.staaf(0.14, 0.24, k, { y: 0.32, rx: Math.PI / 2, onder: k2 }); b.bol(0.12, k2, { y: 0.27, z: 0.1, sz: 1.3 });
    if (o.strepen) for (let i = 0; i < 4; i++) b.ring(0.137, 0.014, '#2b1a12', { y: 0.33, z: -0.15 + i * 0.1, boog: Math.PI, sy: 1.03 });
    if (o.halsband) { b.ring(0.115, 0.02, o.halsband, { y: 0.4, z: 0.2, rx: 0.5 }); b.bol(0.03, KLEUR.goud, { y: 0.3, z: 0.27, laag: 'metaal' }); }
  });
  S.hoofd = new THREE.Group(); S.hoofd.position.set(0, 0.5, 0.24);
  S.hoofd.add(bouw((b) => {
    b.bol(0.17, k, { sx: 1.08, sy: 0.95 });
    b.bol(0.08, k2, { y: -0.05, z: 0.13, sx: o.snuit || 1.1, sz: o.lang || 0.9 }); b.bol(0.027, '#2a1a1c', { y: -0.01, z: 0.14 + 0.07 * (o.lang || 0.9), laag: 'glans' });
    for (const s of [-1, 1]) {
      b.bol(0.032, '#211618', { x: s * 0.075, y: 0.045, z: 0.142, laag: 'glans', sy: 1.25 }); b.bol(0.011, '#fff', { x: s * 0.075 + 0.01, y: 0.062, z: 0.17, laag: 'gloei' });
      if (o.oor === 'flap') b.bol(0.07, tint(k, -0.3), { x: s * 0.165, y: 0.02, z: 0, sx: 0.4, sy: 1.5, rz: s * 0.25 });
      else if (o.oor === 'punt') { b.kegel(0.062, 0.13, k, { x: s * 0.1, y: 0.17, rz: -s * 0.25, seg: 10 }); b.kegel(0.035, 0.08, '#ffb3b8', { x: s * 0.1, y: 0.165, z: 0.026, rz: -s * 0.25, seg: 8 }); }
      else b.bol(0.06, k, { x: s * 0.13, y: 0.14, sz: 0.5 });
      if (o.snorharen) for (const h of [-0.12, 0.12]) b.cil(0.003, 0.003, 0.14, '#fff', { x: s * 0.13, y: -0.045 + h * 0.15, z: 0.17, rz: Math.PI / 2 + s * h, seg: 4 });
    }
    if (o.strepen) for (const x of [-0.05, 0, 0.05]) b.doos(0.018, 0.07, 0.02, '#2b1a12', { x, y: 0.13, z: 0.115, rx: -0.75, r: 0.006 });
    if (o.kerst) { b.kegel(0.1, 0.18, KLEUR.rood, { y: 0.21, x: -0.02, rz: 0.2 }); b.ring(0.1, 0.028, '#fff', { y: 0.13, rx: Math.PI / 2 }); b.bol(0.035, '#fff', { y: 0.3, x: -0.04 }); }
  }));
  S.staart = new THREE.Group(); S.staart.position.set(0, 0.38, -0.25); S.staart.add(bouw((b) => { b.staaf(0.028, o.staart || 0.2, k, { y: 0.1, z: -0.05, rx: -0.5 }); b.bol(0.034, o.strepen ? '#2b1a12' : k2, { y: 0.1 + (o.staart || 0.2) * 0.48, z: -0.05 - (o.staart || 0.2) * 0.26 }); }));
  S.poten = [[-0.08, 0.16], [0.08, 0.16], [-0.08, -0.16], [0.08, -0.16]].map(([x, z]) => { const p = new THREE.Group(); p.position.set(x, 0.24, z); p.add(bouw((b) => { b.staaf(0.045, 0.12, k, { y: -0.1 }); b.bol(0.052, k2, { y: -0.2, z: 0.015, sy: 0.7 }); })); g.add(p); return p; });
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
  const lijf = bouw((b) => { b.bol(0.2, k, { y: 0.4, sy: 1.15, sz: 1.1, onder: tint(k, -0.2) }); b.bol(0.15, k2, { y: 0.37, z: 0.09, sy: 1.15 }); for (let i = 0; i < 4; i++) b.bol(0.115 - i * 0.024, k, { y: 0.27 - i * 0.02, z: -0.2 - i * 0.1 }); for (let i = 0; i < 4; i++) b.kegel(0.04, 0.09, '#ff8a24', { y: 0.6 - i * 0.11, z: -0.13 - i * 0.075, rx: -0.9, seg: 6 }); for (const s of [-1, 1]) b.staaf(0.028, 0.06, k, { x: s * 0.15, y: 0.45, z: 0.17, rx: 1.2 }); });
  const hoofd = new THREE.Group(); hoofd.position.set(0, 0.66, 0.08);
  const kaak = new THREE.Group(); kaak.position.set(0, -0.03, 0.02);
  hoofd.add(bouw((b) => { b.doos(0.25, 0.2, 0.34, k, { y: 0.06, z: 0.09, r: 0.09 }); for (const s of [-1, 1]) { b.bol(0.05, '#fff', { x: s * 0.085, y: 0.155, z: 0.08 }); b.bol(0.026, '#1a1416', { x: s * 0.09, y: 0.16, z: 0.12, laag: 'glans' }); b.bol(0.013, '#1d5b2d', { x: s * 0.04, y: 0.1, z: 0.258 }); for (let i = 0; i < 3; i++) b.kegel(0.013, 0.035, '#fff', { x: s * (0.1 - i * 0.03), y: -0.045, z: 0.16 + i * 0.045, rx: Math.PI, seg: 5 }); } }));
  kaak.add(bouw((b) => { b.doos(0.21, 0.06, 0.28, tint(k, -0.12), { y: -0.02, z: 0.1, r: 0.028 }); b.doos(0.12, 0.02, 0.2, '#ff7488', { y: 0.012, z: 0.1 }); })); hoofd.add(kaak);
  const benen = [-1, 1].map((s) => { const p = new THREE.Group(); p.position.set(s * 0.1, 0.28, 0); p.add(bouw((b) => { b.bol(0.09, k, { sy: 1.2 }); b.staaf(0.045, 0.1, k, { y: -0.14 }); b.doos(0.11, 0.06, 0.17, k, { y: -0.25, z: 0.04, r: 0.028 }); })); g.add(p); return p; });
  g.add(lijf, hoofd);
  g.update = (t, v, actie) => { const lp = Math.min(1, v); benen.forEach((p, i) => { p.rotation.x = Math.sin(t * 11 + i * Math.PI) * 0.7 * lp; }); g.position.y = Math.abs(Math.sin(t * 11)) * 0.05 * lp; hoofd.rotation.y = Math.sin(t * 0.9) * 0.25; kaak.rotation.x = actie > 0 ? 0.7 : 0.05 + Math.max(0, Math.sin(t * 2)) * 0.08; hoofd.rotation.x = actie > 0 ? -0.35 : 0; };
  return g;
}

function alien() {
  const g = new THREE.Group(), k = '#7ddc4a';
  const zweef = new THREE.Group(); g.add(zweef);
  zweef.add(bouw((b) => { b.draai([[0, 0], [0.09, 0], [0.12, 0.1], [0.09, 0.24], [0.05, 0.28], [0, 0.28]], '#5c6b8f', { y: 0.26, laag: 'glans' }); b.bol(0.2, k, { y: 0.68, sy: 1.12, sx: 1.12, onder: tint(k, -0.15) }); for (const s of [-1, 1]) { b.bol(0.07, '#0d0b16', { x: s * 0.095, y: 0.67, z: 0.145, sy: 1.45, rz: s * 0.45, laag: 'glans' }); b.bol(0.016, '#fff', { x: s * 0.085, y: 0.72, z: 0.205, laag: 'gloei' }); b.cil(0.01, 0.012, 0.17, k, { x: s * 0.09, y: 0.94, rz: -s * 0.35 }); b.bol(0.035, '#ff5fa2', { x: s * 0.12, y: 1.03, laag: 'gloei' }); b.staaf(0.022, 0.13, k, { x: s * 0.13, y: 0.4, rz: s * 0.6 }); b.bol(0.034, k, { x: s * 0.185, y: 0.31 }); } b.ring(0.035, 0.008, '#2f6b17', { y: 0.55, z: 0.2, boog: Math.PI, rz: Math.PI }); }));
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
  const bal = bouw((b) => { b.bol(0.09, '#26262e', { y: 0.09, laag: 'glans' }); for (let i = 0; i < 4; i++) b.ring(0.02, 0.007, '#8d95a1', { x: 0.1 + i * 0.045, y: 0.05, rx: i % 2 ? Math.PI / 2 : 0, laag: 'metaal' }); }); bal.position.set(-0.32, 0, -0.1); g.add(bal);
  g.update = (t, v, actie) => { const lp = actie > 0 ? 1 : Math.min(1, v); benen.forEach((p, i) => { p.rotation.x = Math.sin(t * 15 + i * Math.PI) * 0.8 * lp; }); lijf.position.y = Math.abs(Math.sin(t * 15)) * 0.05 * lp; lijf.rotation.z = Math.sin(t * (lp > 0.2 ? 15 : 2)) * 0.06; bal.rotation.x = t * 5 * lp; };
  return g;
}

function minister(kant) {     // verzonnen ministertjes die het nergens over eens zijn
  const g = new THREE.Group(), links = kant < 0, pak = links ? '#7b3f98' : '#2c5d8f', das = links ? '#ffc53d' : '#ff8a24', huid = links ? '#eab185' : '#f9c9a3', haar = links ? '#3a2418' : '#b9bcc4';
  const lijf = new THREE.Group(); g.add(lijf);
  lijf.add(bouw((b) => {
    b.draai([[0, 0], [0.1, 0], [0.125, 0.08], [0.13, 0.17], [0.09, 0.25], [0, 0.26]], pak, { y: 0.2 }); const s = new THREE.Shape(); s.moveTo(-0.045, 0.09); s.lineTo(0.045, 0.09); s.lineTo(0, -0.06); b.vorm(s, 0.02, '#fff', { y: 0.34, z: 0.112, rx: -0.12 }); b.doos(0.026, 0.12, 0.014, das, { y: 0.36, z: 0.127, rx: -0.12, r: 0.004 });
    b.bol(0.155, huid, { y: 0.58 }); b.bol(0.03, tint(huid, -0.1), { y: 0.565, z: 0.155 });
    if (links) { b.kap(0.166, 1.35, haar, { y: 0.585, rx: -0.45 }); b.bol(0.07, haar, { y: 0.72, z: 0.07, sx: 1.5, sy: 0.7 }); b.ring(0.045, 0.008, '#222', { x: 0.058, y: 0.6, z: 0.15 }); b.ring(0.045, 0.008, '#222', { x: -0.058, y: 0.6, z: 0.15 }); }
    else { b.kap(0.164, 1.75, haar, { y: 0.575, rx: -0.95 }); b.bol(0.05, haar, { x: 0.05, y: 0.525, z: 0.145, sx: 1, sy: 0.4, sz: 0.5 }); b.bol(0.05, haar, { x: -0.05, y: 0.525, z: 0.145, sx: 1, sy: 0.4, sz: 0.5 }); }
    for (const s2 of [-1, 1]) b.bol(0.02, '#1c1418', { x: s2 * 0.056, y: 0.6, z: 0.143, sy: 1.4, laag: 'glans' });
    b.doos(0.07, 0.014, 0.012, '#7a2a2a', { y: 0.5, z: 0.146, r: 0.005 });
    b.doos(0.17, 0.12, 0.05, '#7a4a2c', { x: -kant * 0.2, y: 0.17, r: 0.015 }); b.ring(0.03, 0.008, '#4d2d19', { x: -kant * 0.2, y: 0.24, boog: Math.PI });
    b.staaf(0.03, 0.13, pak, { x: -kant * 0.15, y: 0.33, rz: -kant * 0.35 });
  }));
  const arm = new THREE.Group(); arm.position.set(kant * 0.11, 0.41, 0.02);
  // kant < 0: wijst naar links (gezien door de kijker), kant > 0 naar rechts
  arm.add(bouw((b) => { b.staaf(0.03, 0.13, pak, { x: kant * 0.1, rz: Math.PI / 2 }); b.bol(0.035, huid, { x: kant * 0.2 }); b.staaf(0.011, 0.05, huid, { x: kant * 0.245, rz: Math.PI / 2 }); })); lijf.add(arm);
  const benen = [-1, 1].map((s) => { const p = new THREE.Group(); p.position.set(s * 0.055, 0.22, 0); p.add(bouw((b) => { b.staaf(0.04, 0.09, tint(pak, -0.2), { y: -0.09 }); b.doos(0.08, 0.05, 0.13, '#1c1b22', { y: -0.19, z: 0.02, r: 0.02, laag: 'glans' }); })); g.add(p); return p; });
  g.update = (t, v, actie) => { const lp = Math.min(1, v); benen.forEach((p, i) => { p.rotation.x = Math.sin(t * 14 + i * Math.PI) * 0.7 * lp; }); lijf.position.y = Math.abs(Math.sin(t * 14)) * 0.03 * lp; arm.rotation.z = Math.sin(t * (actie > 0 ? 16 : 2.2)) * (actie > 0 ? 0.55 : 0.15); lijf.rotation.y = Math.sin(t * 0.8) * 0.2; };
  return g;
}

export function fatbike() {
  const g = new THREE.Group(), wielen = [];
  g.add(bouw((b) => {
    const z = '#23232b', k = '#3c4a3a', V = (x, y, zz) => new THREE.Vector3(x, y, zz);
    b.tussen(V(0, 0.3, -0.48), V(0, 0.33, -0.02), 0.04, k); b.tussen(V(0, 0.33, -0.02), V(0, 0.74, 0.36), 0.05, k); b.tussen(V(0, 0.33, -0.02), V(0, 0.72, -0.2), 0.04, k); b.tussen(V(0, 0.68, -0.18), V(0, 0.72, 0.34), 0.04, k);
    for (const s of [-1, 1]) { b.tussen(V(s * 0.1, 0.3, 0.52), V(s * 0.08, 0.76, 0.36), 0.028, z); b.tussen(V(s * 0.09, 0.3, -0.48), V(0, 0.68, -0.18), 0.02, k); b.tussen(V(0, 0.98, 0.29), V(s * 0.27, 1.0, 0.2), 0.02, z); b.staaf(0.03, 0.08, '#111', { x: s * 0.3, y: 1.0, z: 0.19, rz: Math.PI / 2, ry: s * 0.4 }); b.doos(0.06, 0.02, 0.09, z, { x: s * 0.11, y: 0.3 + s * 0.08, z: -0.02 }); }
    b.tussen(V(0, 0.74, 0.36), V(0, 0.99, 0.29), 0.03, z);
    b.doos(0.17, 0.09, 0.46, z, { y: 0.79, z: -0.26, r: 0.04 }); b.doos(0.12, 0.15, 0.25, '#17171c', { y: 0.53, z: 0.06, rx: -0.75, r: 0.03, laag: 'glans' });
    b.bol(0.07, '#fff6cf', { y: 0.84, z: 0.45, laag: 'gloei' }); b.doos(0.06, 0.04, 0.02, '#ff2d3f', { y: 0.74, z: -0.5, laag: 'gloei' });
  }));
  for (const z of [0.52, -0.48]) { const w = new THREE.Group(); w.position.set(0, 0.29, z); w.add(bouw((b) => { b.ring(0.2, 0.09, '#1b1b20', { ry: Math.PI / 2 }); b.cil(0.13, 0.13, 0.05, '#c4cad3', { rz: Math.PI / 2, laag: 'metaal' }); for (let i = 0; i < 5; i++) b.doos(0.055, 0.25, 0.024, '#4b4b57', { rx: i * Math.PI / 5 }); })); g.add(w); wielen.push(w); }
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
  const g = vlag('duitsland', 0.75, 0.5, { stok: 1.15 }); g.traverse((n) => { n.castShadow = false; });
  return g;
}
