// De hoofdpersonen: Eppo Eierbal (spelleider) en Douwe Rijtsma (de schurk).
import { THREE, bouw, KLEUR, tint, doek, textuur, pompeblad, vlagTextuur, gloed, klem, TAU, zaadje, vlekSchaduw } from '../gedeeld/hulp.js';

// Zweefplatforms: Douwe vliegt op een reusachtig pompeblêd, Eppo op een bakje van de snackbar.
function zweefding(soort) {
  const g = new THREE.Group(); if (soort === 'blad') { const s = new THREE.Shape(); s.moveTo(0, -1.5); s.bezierCurveTo(-0.9, -1.0, -1.55, -0.2, -1.42, 0.6); s.bezierCurveTo(-1.28, 1.5, -0.3, 1.56, 0, 0.72); s.bezierCurveTo(0.3, 1.56, 1.28, 1.5, 1.42, 0.6); s.bezierCurveTo(1.55, -0.2, 0.9, -1.0, 0, -1.5); g.add(bouw((b) => { b.vorm(s, 0.17, '#c01c2a', { rx: Math.PI / 2, y: -0.1, r: 0.07 }); b.vorm(s, 0.05, '#e0303d', { rx: Math.PI / 2, y: 0.0, sx: 0.9, sy: 0.9, r: 0.02 }); })); }
  else g.add(bouw((b) => { b.doos(2.0, 0.1, 1.5, '#fffaf0', { y: -0.08, r: 0.03 }); for (const q of [-1, 1]) { b.doos(2.2, 0.36, 0.09, '#fffaf0', { y: 0.06, z: q * 0.8, rx: q * 0.35, r: 0.03 }); b.doos(0.09, 0.36, 1.6, '#fffaf0', { y: 0.06, x: q * 1.06, rz: -q * 0.35, r: 0.03 }); } for (let i = 0; i < 8; i++) b.doos(0.16, 0.12, 0.1, i % 2 ? KLEUR.rood : '#fff', { x: -0.9 + i * 0.257, y: 0.0, z: 0.85, rx: 0.35, r: 0 }); b.tussen(new THREE.Vector3(0.9, 0.1, 0.5), new THREE.Vector3(1.35, 0.55, 0.8), 0.03, '#e8c98a', { seg: 5 }); }));
  // de gloed ligt plat onder het vliegding: rechtop sneed hij er dwars doorheen en gaf dat een harde streep
  const q = gloed(soort === 'blad' ? '#ff4d66' : '#ffe08a', 1, {}), m = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6), new THREE.MeshBasicMaterial({ map: q.material.map, color: q.material.color, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = -0.3; g.add(m); g.visible = false; return g;
}
class Figuur {
  constructor() { this.obj = new THREE.Group(); this.obj.userData.levend = true; this.t = 0; this.praat = false; this.gebaar = null; this.gebaarT = 0; this.stem = {}; }
  doe(g) { this.gebaar = g; this.gebaarT = 0; }
  zweef(aan) { this.zweeft = !!aan; if (aan && !this.vliegding) { this.vliegding = zweefding(this.naam.startsWith('Douwe') ? 'blad' : 'bakje'); this.obj.add(this.vliegding); } if (this.vliegding) this.vliegding.visible = !!aan; }
  zweefUpdate(dt) { this.zt = (this.zt || 0) + dt; const y = this.zweeft ? 0.16 + Math.sin(this.zt * 1.9) * 0.09 : 0, k = this.zweeft ? Math.sin(this.zt * 1.3) * 0.03 : 0; this.wip.position.y += y; if (this.vliegding) { this.vliegding.position.y = y; this.vliegding.rotation.z = k; this.vliegding.rotation.x = k * 0.7; if (this.zweeft) for (const c of this.obj.children) if (c.renderOrder === 1 && c !== this.vliegding) c.visible = false; } }
}

// ---------------------------------------------------------------- Eppo: een gefrituurde eierbal met een hap eruit

export class Eppo extends Figuur {
  constructor() {
    super(); this.naam = 'Eppo Eierbal'; this.stem = { hoog: 215, vorm: 1.05 };
    const wip = this.wip = new THREE.Group(); this.obj.add(wip); const r = zaadje(5), R = 0.86, Y = 1.32;
    const lijf = this.lijf = new THREE.Group(); lijf.position.y = Y; wip.add(lijf);
    // de hap zit rechtsboven aan de zijkant (gezien door de kijker)
    const hap = new THREE.Vector3(0.62, 0.66, 0.42).normalize(), hapH = 0.79 * R;
    lijf.add(bouw((b) => {
      const bol = new THREE.SphereGeometry(R, 44, 32), P = bol.attributes.position, v = new THREE.Vector3();
      for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const n = Math.sin(v.x * 17 + v.y * 9) * Math.sin(v.y * 15 - v.z * 11) * 0.012; v.multiplyScalar(1 + n); const d = v.dot(hap); if (d > hapH) v.addScaledVector(hap, hapH - d); P.setXYZ(i, v.x, v.y, v.z); } bol.computeVertexNormals();
      b.voeg(bol, '#b87530', { onder: '#8b5120' });
      for (let i = 0; i < 330; i++) { const h = 1 - 2 * (i + 0.5) / 330, q = Math.sqrt(1 - h * h), a = i * 2.39996; v.set(Math.cos(a) * q, h, Math.sin(a) * q); if (v.dot(hap) * R > hapH - 0.02) continue; if (v.z > 0.74 && v.y > -0.42 && v.y < 0.42) continue; b.bol(0.03 + r() * 0.03, ['#cf8f45', '#a2632a', '#dda458', '#8b5120'][Math.floor(r() * 4)], { x: v.x * R, y: v.y * R, z: v.z * R, seg: 5 }); }
    }));
    // binnenkant: korst, ragout, eiwit, dooier
    const c = doek(256, 256, (x) => { const kr = (s, k) => { x.fillStyle = k; x.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, q = s * (1 + Math.sin(a * 5) * 0.02 + Math.sin(a * 9 + 1) * 0.014); x.lineTo(128 + Math.cos(a) * q, 128 + Math.sin(a) * q); } x.fill(); }; kr(127, '#8b5120'); kr(114, '#c8a25a'); const rr = zaadje(9); for (let i = 0; i < 120; i++) { const a = rr() * TAU, q = 70 + rr() * 42; x.fillStyle = ['#5f7d2e', '#e0c27c', '#a97f3c'][i % 3]; x.fillRect(128 + Math.cos(a) * q, 128 + Math.sin(a) * q, 5, 4); } kr(76, '#fffaf0'); kr(46, '#f5a623'); kr(38, '#ffc24a'); });
    const snede = new THREE.Mesh(new THREE.CircleGeometry(Math.sqrt(R * R - hapH * hapH) * 0.995, 36), new THREE.MeshStandardMaterial({ map: textuur(c), roughness: 0.6 })); snede.position.copy(hap).multiplyScalar(hapH + 0.006); snede.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), hap); lijf.add(snede);
    // gezicht
    this.ogen = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.25 - 0.06, 0.1, R * 0.93); g.add(bouw((b) => { b.bol(0.165, '#fff', { sy: 1.28, sz: 0.5 }); b.bol(0.082, '#2b1a10', { x: -s * 0.02 + 0.01, y: 0.0, z: 0.062, sy: 1.25, sz: 0.5, laag: 'glans' }); b.bol(0.028, '#fff', { x: -s * 0.02 + 0.04, y: 0.05, z: 0.108, laag: 'gloei' }); })); lijf.add(g); return g; });
    this.brauw = [-1, 1].map((s) => { const m = bouw((b) => b.staaf(0.034, 0.17, '#5d3416', { rz: Math.PI / 2 })); m.position.set(s * 0.26 - 0.06, 0.4, R * 0.9); m.rotation.z = s * -0.12; lijf.add(m); return m; });
    this.mond = new THREE.Group(); this.mond.position.set(-0.06, -0.24, R * 0.93); this.mond.add(bouw((b) => { b.bol(0.2, '#5a1018', { sy: 0.62, sz: 0.35 }); b.bol(0.13, '#ff7488', { y: -0.055, z: 0.03, sy: 0.4, sz: 0.35 }); b.doos(0.22, 0.045, 0.05, '#fff', { y: 0.082, z: 0.04, r: 0.015 }); })); lijf.add(this.mond);
    lijf.add(bouw((b) => { for (const s of [-1, 1]) b.bol(0.09, '#e0705a', { x: s * 0.47 - 0.06, y: -0.1, z: R * 0.77, sz: 0.3 }); }));
    // boerenpet met kerstrandje, sjaal in Groningse kleuren
    lijf.add(bouw((b) => { b.groep({ x: -0.2, y: 0.8, z: 0.05, rz: 0.24 }, (g) => { g.bol(0.52, '#4c5a68', { sy: 0.42 }); g.ring(0.47, 0.06, '#fff', { y: -0.06, rx: Math.PI / 2 }); g.doos(0.56, 0.05, 0.3, '#3c4854', { y: -0.05, z: 0.52, rx: 0.2, r: 0.024 }); g.bol(0.07, KLEUR.rood, { y: 0.22 }); }); }));
    lijf.add(bouw((b) => { const ks = ['#009a44', '#fff', '#009a44', '#d8232f', '#fff', '#1b4fa0']; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; b.bol(0.105, ks[i % 6], { x: Math.sin(a) * R * 0.86, y: -0.56, z: Math.cos(a) * R * 0.86, sx: 1.25, sz: 1.25, sy: 0.85 }); } for (let i = 0; i < 5; i++) b.doos(0.19, 0.09, 0.07, ks[i], { x: -0.42, y: -0.66 - i * 0.085, z: R * 0.86 + 0.02 - i * 0.012, r: 0.02 }); }));
    // armen en benen
    const lid = (x, y, z, k) => { const g = new THREE.Group(); g.position.set(x, y, z); g.add(bouw(k)); return g; };
    this.arm = [-1, 1].map((s) => { const g = lid(s * R * 0.94, -0.08, 0.1, (b) => { b.staaf(0.062, 0.3, '#8b5120', { y: -0.2 }); b.bol(0.13, '#fff', { y: -0.44 }); b.bol(0.055, '#fff', { x: -s * 0.09, y: -0.4, z: 0.07 }); b.ring(0.085, 0.03, '#fff', { y: -0.35, rx: Math.PI / 2 }); }); lijf.add(g); return g; });
    this.mic = bouw((b) => { b.cil(0.042, 0.03, 0.26, '#3d4454', { y: 0.05, laag: 'glans' }); b.cil(0.056, 0.044, 0.05, KLEUR.goud, { y: 0.185, laag: 'metaal' }); b.bol(0.088, '#c5cede', { y: 0.265, laag: 'metaal' }); b.ring(0.088, 0.011, '#eef2f8', { y: 0.265, rx: Math.PI / 2, laag: 'metaal' }); }); this.mic.position.set(0, -0.44, 0.03); this.arm[0].add(this.mic); this.micRicht = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0.42, 0.8, 0.42).normalize());
    this.been = [-1, 1].map((s) => { const g = lid(s * 0.3, 0.56, 0, (b) => { b.staaf(0.07, 0.24, '#2f4f86', { y: -0.16 }); b.bol(0.16, '#f2c14e', { y: -0.44, z: 0.08, sy: 0.68, sz: 1.5, laag: 'glans' }); b.kegel(0.07, 0.14, '#f2c14e', { y: -0.4, z: 0.31, rx: 1.0, laag: 'glans' }); }); wip.add(g); return g; });
    this.obj.add(vlekSchaduw(0.95));
  }
  update(dt) {
    this.t += dt; this.gebaarT += dt; const t = this.t, g = this.gebaarT < 2.6 ? this.gebaar : null, p = this.praat ? 0.5 + 0.5 * Math.sin(t * 19) * Math.sin(t * 6.7) : 0, b = Math.sin(t * 5);
    this.wip.position.y = Math.abs(Math.sin(t * (this.praat ? 5 : 2.4))) * (this.praat ? 0.07 : 0.025); this.lijf.rotation.z = Math.sin(t * 2.3) * 0.045; this.lijf.rotation.y = Math.sin(t * 0.9) * 0.1; this.lijf.scale.set(1 + b * 0.008, 1 - b * 0.012, 1 + b * 0.008);
    this.mond.scale.set(1 - p * 0.18, 0.28 + (this.praat ? p * 1.1 : 0.5), 1); const kn = t % 3.7 < 0.13 ? 0.08 : 1; this.ogen.forEach((o) => { o.scale.y = kn; }); this.brauw.forEach((w, i) => { w.position.y = 0.4 + (this.praat ? Math.sin(t * 7 + i) * 0.03 : 0); });
    let L = [-1.15, 0, -0.12], R = [0, 0, 0.35 + Math.sin(t * 4) * 0.1];
    if (g === 'wijs') R = [-0.5, 0, 1.85 + Math.sin(t * 9) * 0.06]; else if (g === 'juich') { R = [0, 0, 2.7 + Math.sin(t * 14) * 0.2]; this.wip.position.y += Math.abs(Math.sin(t * 9)) * 0.22; } else if (g === 'schrik') { R = [-0.3, 0, 2.5]; L = [-0.3, 0, -2.5]; this.lijf.position.x = Math.sin(t * 60) * 0.02; this.ogen.forEach((o) => o.scale.set(1.2, 1.25, 1)); } else if (g === 'schud') this.lijf.rotation.y = Math.sin(t * 8) * 0.35; else if (this.praat) R = [-0.6 + Math.sin(t * 4.3) * 0.35, 0, 0.75 + Math.sin(t * 5.1) * 0.35];
    if (g !== 'schrik') { this.lijf.position.x = 0; this.ogen.forEach((o) => { o.scale.x = 1; }); }
    const f = 1 - Math.exp(-dt * 12), z = (a, d) => { a.rotation.x += (d[0] - a.rotation.x) * f; a.rotation.y += (d[1] - a.rotation.y) * f; a.rotation.z += (d[2] - a.rotation.z) * f; }; z(this.arm[0], L); z(this.arm[1], R); this.mic.quaternion.copy(this.arm[0].quaternion).invert().multiply(this.micRicht); this.zweefUpdate(dt);   // de microfoon wijst altijd naar zijn mond, hoe de arm ook staat
  }
}

// ---------------------------------------------------------------- Douwe: gokbaas in een Fries maatpak

// Een krul die naar de punt toe dunner wordt; punten: [x, y, z, dikte]
function krul(P, n = 18, m = 10) {
  const c = new THREE.CatmullRomCurve3(P.map(([x, y, z]) => new THREE.Vector3(x, y, z))), g = new THREE.TubeGeometry(c, n, 1, m), p = g.attributes.position, v = new THREE.Vector3(), o = new THREE.Vector3();
  for (let i = 0; i <= n; i++) { const f = i / n; c.getPointAt(f, o); const t = c.getUtoTmapping(f) * (P.length - 1), k = Math.min(P.length - 2, Math.floor(t)), r = P[k][3] + (P[k + 1][3] - P[k][3]) * (t - k); for (let j = 0; j <= m; j++) { const q = i * (m + 1) + j; v.fromBufferAttribute(p, q).sub(o).multiplyScalar(r).add(o); p.setXYZ(q, v.x, v.y, v.z); } }
  g.computeVertexNormals(); return g;
}
export class Douwe extends Figuur {
  constructor() {
    super(); this.naam = 'Douwe Rijtsma'; this.stem = { hoog: 92, vorm: 0.78, v: 0.32 };
    const wip = this.wip = new THREE.Group(); this.obj.add(wip); const huid = '#f0b896';
    const stof = (hx, hy) => { const c = doek(512, 512, (x, w, h) => { x.fillStyle = '#0b4ea2'; x.fillRect(0, 0, w, h); x.save(); x.translate(w / 2, h / 2); x.rotate(-Math.PI / 4); x.fillStyle = '#fff'; for (let i = -6; i <= 6; i++) x.fillRect(-w, i * 90.5 - 21, w * 2, 42); for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) pompeblad(x, j * 90.5 + (i % 2 ? 45 : 0), i * 90.5, 17, '#d8232f'); x.restore(); }); return new THREE.MeshStandardMaterial({ map: textuur(c, { herhaal: [hx, hy] }), roughness: 0.55 }); };
    const lijf = this.lijf = new THREE.Group(); lijf.position.y = 1.0; wip.add(lijf);
    const prof = [[0, -0.42], [0.62, -0.4], [0.96, -0.16], [1.1, 0.2], [1.08, 0.55], [0.9, 0.95], [0.64, 1.22], [0.36, 1.36], [0, 1.38]].map(([a, b]) => new THREE.Vector2(a, b));
    const romp = new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(30), 44), stof(4, 1.6)); romp.geometry.rotateY(Math.PI); romp.scale.z = 0.92; romp.castShadow = true; lijf.add(romp);
    lijf.add(bouw((b) => {
      // vest, overhemd, strik, ketting
      b.bol(0.98, '#fff', { y: 0.5, z: 0.1, sx: 0.58, sy: 0.88, sz: 0.955 }); b.bol(1.0, '#b3122b', { y: 0.22, z: 0.12, sx: 0.66, sy: 0.72, sz: 0.955 }); for (let i = 0; i < 4; i++) b.bol(0.052, KLEUR.goud, { y: 0.66 - i * 0.26, z: 1.035 + (i === 1 || i === 2 ? 0.025 : -0.03), laag: 'metaal' });
      for (const s of [-1, 1]) b.kegel(0.15, 0.28, '#17161c', { x: s * 0.14, y: 1.15, z: 0.66, rz: s * Math.PI / 2, laag: 'glans' }); b.bol(0.07, '#17161c', { y: 1.15, z: 0.68, laag: 'glans' });
      for (let i = 0; i < 9; i++) { const f = i / 8; b.ring(0.045, 0.014, KLEUR.goud, { x: 0.06 + f * 0.55, y: 0.14 - Math.sin(f * Math.PI) * 0.17, z: 1.05 - f * f * 0.27, ry: i % 2 ? 1.2 : 0, laag: 'metaal' }); }
      b.bol(0.6, '#17161c', { y: -0.34, sy: 0.42, sx: 1.3 });
    }));
    // hoofd
    const hoofd = this.hoofd = new THREE.Group(); hoofd.position.set(0, 1.42, 0.1); lijf.add(hoofd);
    hoofd.add(bouw((b) => {
      b.bol(0.5, huid, { y: 0.32, sx: 1.05, sy: 0.96 }); b.bol(0.44, huid, { y: 0.04, z: 0.06, sx: 1.2, sy: 0.6 }); b.bol(0.36, tint(huid, -0.05), { y: -0.12, z: 0.06, sx: 1.3, sy: 0.48 });
      b.bol(0.12, '#e58f77', { y: 0.27, z: 0.52 }); for (const s of [-1, 1]) { b.bol(0.12, '#ea9a82', { x: s * 0.29, y: 0.16, z: 0.39 }); b.bol(0.1, huid, { x: s * 0.52, y: 0.3, sx: 0.5 }); b.bol(0.13, '#c9a25c', { x: s * 0.46, y: 0.24, z: 0.1, sx: 0.5, sy: 1.5 }); }
      for (const s of [-1, 1]) { b.bol(0.13, '#c98f3f', { x: s * 0.13, y: 0.15, z: 0.5, sx: 1.35, sy: 0.6, rz: -s * 0.25 }); b.voeg(krul([[0.2, 0.142, 0.5, 0.07], [0.285, 0.128, 0.515, 0.056], [0.36, 0.146, 0.503, 0.041], [0.41, 0.19, 0.484, 0.028], [0.426, 0.245, 0.468, 0.016], [0.418, 0.275, 0.462, 0.004]].map(([x, ...q]) => [s * x, ...q])), '#c98f3f'); }
      // hoge hoed met pompeblêd
      b.cil(0.4, 0.36, 0.62, '#17161c', { y: 0.98, laag: 'glans' }); b.cil(0.66, 0.66, 0.05, '#17161c', { y: 0.67, laag: 'glans' }); b.cil(0.375, 0.37, 0.13, '#fff', { y: 0.76, open: true }); const s = new THREE.Shape(); s.moveTo(0, -0.14); s.bezierCurveTo(-0.08, -0.09, -0.13, -0.02, -0.123, 0.053); s.bezierCurveTo(-0.112, 0.133, -0.025, 0.137, 0, 0.06); s.bezierCurveTo(0.025, 0.137, 0.112, 0.133, 0.123, 0.053); s.bezierCurveTo(0.13, -0.02, 0.08, -0.09, 0, -0.14); b.vorm(s, 0.04, '#d8232f', { y: 0.93, z: 0.4, r: 0.012, laag: 'glans' });
      // monocle
      b.ring(0.125, 0.018, KLEUR.goud, { x: 0.19, y: 0.4, z: 0.475, laag: 'metaal' }); { const K = [[0.312, 0.385, 0.482], [0.352, 0.318, 0.43], [0.4, 0.288, 0.372], [0.452, 0.286, 0.29], [0.5, 0.31, 0.19]].map((v) => new THREE.Vector3(...v)); for (let i = 1; i < K.length; i++) b.tussen(K[i - 1], K[i], 0.009, KLEUR.goud, { laag: 'metaal', seg: 6 }); }
    }));
    this.ogen = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.185, 0.4, 0.44); g.add(bouw((b) => { b.bol(0.088, '#fff', { sy: 1.1, sz: 0.6 }); b.bol(0.046, '#123a63', { x: -s * 0.015, z: 0.036, sz: 0.6, laag: 'glans' }); })); hoofd.add(g); return g; });
    this.brauw = [-1, 1].map((s) => { const m = bouw((b) => b.staaf(0.036, 0.16, '#a87431', { rz: Math.PI / 2 })); m.position.set(s * 0.19, 0.545, 0.46); m.rotation.z = s * 0.36; hoofd.add(m); return m; });
    this.mond = new THREE.Group(); this.mond.position.set(0, 0.015, 0.505); this.mond.add(bouw((b) => { b.bol(0.155, '#3d0a10', { sy: 0.6, sz: 0.4 }); })); hoofd.add(this.mond);
    // een dikke sigaar die uit zijn mondhoek steekt, met bandje en askegel
    const sg = this.sigaar = new THREE.Group(); sg.position.set(-0.085, 0.004, 0.52); sg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-0.66, 0.08, 0.75).normalize()); sg.add(bouw((b) => { b.cil(0.046, 0.034, 0.34, '#7b4a25', { y: 0.17 }); b.cil(0.048, 0.046, 0.05, KLEUR.rood, { y: 0.12, laag: 'glans' }); b.cil(0.049, 0.049, 0.012, KLEUR.goud, { y: 0.15, laag: 'metaal' }); b.cil(0.045, 0.046, 0.018, '#ff5a1f', { y: 0.348, laag: 'gloei' }); b.bol(0.043, '#b9b4ad', { y: 0.362, sy: 0.7 }); })); this.vuur = gloed('#ff7a2f', 0.3, { y: 0.36, sterk: 0.8 }); sg.add(this.vuur); hoofd.add(sg);
    // armen met witte handschoenen; links een wandelstok
    const am = stof(0.8, 0.8); this.arm = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.93, 0.93, 0.08); const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.52, 6, 16), am); m.position.y = -0.36; m.castShadow = true; g.add(m); g.add(bouw((b) => { b.cil(0.17, 0.17, 0.1, '#fff', { y: -0.74 }); b.bol(0.16, '#fdfdfd', { y: -0.88 }); b.bol(0.06, '#fdfdfd', { x: -s * 0.12, y: -0.82, z: 0.08 }); b.bol(0.05, ['#ffc53d', '#ff3d6a'][s > 0 ? 1 : 0], { x: s * 0.03, y: -0.92, z: 0.14, laag: 'glans' }); })); lijf.add(g); return g; });
    this.stok = bouw((b) => { b.cil(0.032, 0.024, 1.0, '#2a1a14', { y: -0.46, laag: 'glans' }); b.cil(0.03, 0.026, 0.09, KLEUR.goud, { y: -0.94, laag: 'metaal' }); b.cil(0.042, 0.036, 0.07, KLEUR.goud, { y: 0.07, laag: 'metaal' }); b.bol(0.085, KLEUR.goud, { y: 0.17, laag: 'metaal' }); }); this.stok.position.set(0, -0.86, 0.1); this.arm[0].add(this.stok); this.stokRicht = new THREE.Quaternion();
    this.been = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.36, 0.6, 0); g.add(bouw((b) => { b.staaf(0.2, 0.2, '#17161c', { y: -0.2 }); b.doos(0.34, 0.2, 0.52, '#17161c', { y: -0.49, z: 0.08, r: 0.09, laag: 'glans' }); b.doos(0.3, 0.09, 0.2, '#fff', { y: -0.44, z: 0.02, r: 0.03 }); })); wip.add(g); return g; });
    this.obj.add(vlekSchaduw(1.35)); this.rook = 0;
  }
  update(dt, deeltjes) {
    this.t += dt; this.gebaarT += dt; const t = this.t, g = this.gebaarT < 3 ? this.gebaar : null, lach = g === 'lach', p = this.praat ? 0.5 + 0.5 * Math.sin(t * 15) * Math.sin(t * 5.3) : lach ? 0.5 + 0.5 * Math.sin(t * 34) : 0;
    this.lijf.scale.set(1 + Math.sin(t * 2.2) * 0.014, 1 - Math.sin(t * 2.2) * 0.01, 1 + Math.sin(t * 2.2) * 0.014); this.wip.position.y = lach ? Math.abs(Math.sin(t * 17)) * 0.06 : 0; this.lijf.rotation.z = Math.sin(t * 1.4) * 0.03; this.hoofd.rotation.set(lach ? -0.28 : 0.04 + p * 0.05, Math.sin(t * 0.8) * 0.16, Math.sin(t * 1.1) * 0.05); const open = this.mond.scale.y = 0.3 + (this.praat || lach ? p * 1.15 : 0.12); this.sigaar.position.y = 0.004 - (open - 0.4) * 0.03; const kn = t % 4.3 < 0.12 ? 0.1 : 1; this.ogen.forEach((o) => { o.scale.y = lach ? 0.35 : kn; });
    let L = [-0.6, 0, -0.52], R = [0, 0, 0.62 + Math.sin(t * 2) * 0.05]; if (g === 'wijs') R = [-1.5, 0, 0.15 + Math.sin(t * 8) * 0.04]; else if (g === 'boos') { R = [-2.4 + Math.sin(t * 22) * 0.2, 0, 0.3]; this.lijf.position.x = Math.sin(t * 50) * 0.02; } else if (g === 'spreid') { R = [-0.4, 0, 1.5]; L = [-0.4, 0, -1.5]; } else if (this.praat) R = [-0.8 + Math.sin(t * 3.3) * 0.4, 0, 0.55 + Math.sin(t * 2.7) * 0.25]; if (g !== 'boos') this.lijf.position.x = 0;
    const f = 1 - Math.exp(-dt * 10), z = (a, d) => { a.rotation.x += (d[0] - a.rotation.x) * f; a.rotation.z += (d[2] - a.rotation.z) * f; }; z(this.arm[0], L); z(this.arm[1], R); this.stokRicht.setFromEuler((this.stokHoek ??= new THREE.Euler()).set(-0.1, 0, this.arm[0].rotation.z * 0.16)); this.stok.quaternion.copy(this.arm[0].quaternion).invert().multiply(this.stokRicht); this.brauw.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * (g === 'boos' ? 0.6 : lach ? 0.1 : 0.36); });
    this.vuur.material.opacity = 0.55 + Math.sin(t * 9) * 0.25; this.rook -= dt; if (deeltjes && this.rook < 0 && this.obj.visible) { this.rook = 0.22; const v = new THREE.Vector3(); this.vuur.getWorldPosition(v); deeltjes.spuit({ pos: v, soort: 'rook', n: 1, snel: 0.1, maat: 0.13 * this.obj.scale.x, kleur: '#c9d2dd', leven: 1.7, op: 0.75, alfa: 0.16 }); } this.zweefUpdate(dt);
  }
}
export { vlagTextuur, klem };
