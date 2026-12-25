// Rekwisieten voor de vakantie-eilanden: auto's, scooters, palmen, parasols, ligbedden en opblaasbeesten. Alles eigen ontwerp.
import { THREE, bouw, tint, KLEUR } from '../../gedeeld/hulp.js';

const P = Math.PI, TAU = P * 2;
const lijn = (punten) => { const s = new THREE.Shape(); punten.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };

function wiel(b, x, z, r = 0.36, velg = '#8d95a1') {
  b.cil(r, r, 0.26, '#17171b', { x, y: r, z, rz: P / 2, seg: 22 }); const kant = Math.sign(x), u = x + kant * 0.125; b.cil(r * 0.7, r * 0.7, 0.03, '#2a2b31', { x: u, y: r, z, rz: P / 2, seg: 18 });
  for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + 0.3; b.doos(0.04, r * 0.62, 0.1, velg, { x: u + kant * 0.01, y: r + Math.cos(a) * r * 0.32, z: z + Math.sin(a) * r * 0.32, rx: a, r: 0.015, laag: 'metaal' }); } b.cil(0.06, 0.06, 0.05, '#17171b', { x: u + kant * 0.012, y: r, z, rz: P / 2, seg: 10 });
}
// soort: 'cross' (stoere gezinsauto op hoge poten), 'hatch', 'bus' of 'cabrio'. De neus wijst naar +z.
export function auto(b, o) {
  const { x, y = 0, z, ry = 0, s = 1, kleur = '#1f4fd0', dak = '#101217', soort = 'cross' } = o, glas = '#141c2b';
  b.groep({ x, y, z, ry, s }, (g) => {
    const zij = (punten, breed, k, laag = 'glans', r = 0.07) => g.vorm(lijn(punten.map(([q, h]) => [-q, h])), breed, k, { ry: P / 2, r, laag });   // zijaanzicht (z, y), uitgetrokken over de breedte
    if (soort === 'bus') {
      zij([[-1.9, 0.4], [-1.92, 1.75], [-1.7, 1.95], [0.9, 1.95], [1.45, 1.25], [1.95, 1.0], [2.0, 0.42]], 1.5, kleur); g.doos(1.42, 0.52, 0.06, glas, { y: 1.5, z: 1.27, rx: -0.68, laag: 'glans' }); for (const k of [-1, 1]) g.doos(0.03, 0.5, 0.75, glas, { x: k * 0.82, y: 1.5, z: 0.55, r: 0.06, laag: 'glans' }); g.doos(1.62, 0.2, 3.9, '#2a2c33', { y: 0.4, r: 0.05 }); for (const k of [-0.6, 0.6]) g.doos(0.26, 0.2, 0.08, '#fff8dc', { x: k, y: 0.86, z: 2.0, laag: 'gloei' }); for (const k of [-0.72, 0.72]) g.doos(0.12, 0.4, 0.06, '#c21d2c', { x: k, y: 1.0, z: -1.97, laag: 'gloei' });
      for (const k of [-0.74, 0.74]) for (const q of [-1.2, 1.25]) wiel(g, k, q, 0.35); return;
    }
    if (soort === 'cabrio') {
      zij([[-1.7, 0.3], [-1.72, 0.7], [-1.5, 0.82], [-0.95, 0.84], [-0.8, 0.6], [0.35, 0.6], [0.55, 0.84], [1.4, 0.72], [1.72, 0.55], [1.72, 0.3]], 1.36, kleur); g.doos(1.3, 0.42, 0.04, '#9fd0e8', { y: 1.0, z: 0.52, rx: -0.55, laag: 'glans' }); for (const k of [-0.34, 0.34]) { g.doos(0.46, 0.5, 0.14, '#7a4a2c', { x: k, y: 0.88, z: -0.62, rx: -0.15, r: 0.06 }); g.doos(0.46, 0.12, 0.5, '#7a4a2c', { x: k, y: 0.66, z: -0.35, r: 0.05 }); } for (const k of [-0.5, 0.5]) { g.bol(0.12, '#fff8dc', { x: k, y: 0.6, z: 1.72, laag: 'gloei', sz: 0.5 }); g.bol(0.09, '#c21d2c', { x: k, y: 0.62, z: -1.74, laag: 'gloei', sz: 0.5 }); }
      for (const k of [-0.68, 0.68]) for (const q of [-1.05, 1.1]) wiel(g, k, q, 0.32, '#e8e4da'); return;
    }
    const hoog = soort === 'cross', h = hoog ? 0.1 : 0, w = hoog ? 1.5 : 1.4, L = hoog ? 1 : 0.9;
    // onderstel, flanken en motorkap
    zij([[-1.86, 0.34], [-1.9, 0.72], [-1.8, 0.96], [-1.2, 1.02], [0.62, 0.98], [1.42, 0.88], [1.8, 0.7], [1.86, 0.34]].map(([q, v]) => [q * L, v + h]), w, kleur);
    // glas met daarboven het dak in een andere kleur
    zij([[-1.66, 0.98], [-1.4, 1.32], [-1.06, 1.46], [0.1, 1.46], [0.42, 1.36], [1.02, 0.96]].map(([q, v]) => [q * L, v + h]), w - 0.3, hoog ? glas : kleur, 'glans', 0.05);
    zij([[-1.44, 1.36], [-1.08, 1.49], [0.08, 1.49], [0.36, 1.42], [0.06, 1.44], [-1.06, 1.44]].map(([q, v]) => [q * L, v + h + 0.02]), w - 0.32, hoog ? dak : kleur, 'glans', 0.045);
    if (hoog) { for (const k of [-1, 1]) { g.tussen(new THREE.Vector3(k * 0.62, 1.67, -1.1), new THREE.Vector3(k * 0.62, 1.67, 0.05), 0.025, '#b9c0cc', { laag: 'metaal' }); for (const [q, r1] of [[0.36, -0.86], [-0.42, 0], [-1.12, 0.5]]) g.doos(0.05, 0.5, 0.075, q === -0.42 ? glas : dak, { x: k * (w / 2 - 0.115), y: 1.32, z: q, rx: r1, r: 0.02, laag: 'glans' }); } }
    else { g.doos(w - 0.36, 0.4, 0.04, glas, { y: 1.24, z: 0.66, rx: -0.92, laag: 'glans' }); g.doos(w - 0.36, 0.36, 0.04, glas, { y: 1.24, z: -1.36, rx: 0.72, laag: 'glans' }); for (const k of [-1, 1]) for (const [q, l] of [[-0.86, 0.6], [-0.12, 0.7]]) g.doos(0.04, 0.32, l, glas, { x: k * (w / 2 - 0.125), y: 1.24, z: q, r: 0.05, laag: 'glans' }); }
    // zwarte sierranden, wielkasten, grille en bumpers
    const rand = hoog ? '#22242b' : tint(kleur, -0.45); g.doos(w + 0.12, 0.17, 3.3 * L, rand, { y: 0.4 + h * 0.6, r: 0.05 }); for (const q of [-1.15 * L, 1.17 * L]) for (const k of [-1, 1]) g.cil(hoog ? 0.47 : 0.42, hoog ? 0.47 : 0.42, 0.06, rand, { x: k * (w / 2 + 0.055), y: 0.42 + h * 0.4, z: q, rz: P / 2, seg: 22 });
    g.doos(w - 0.12, 0.2, 0.08, rand, { y: 0.48 + h, z: 1.9 * L, r: 0.04 }); g.doos(w - 0.5, 0.13, 0.06, '#0f1116', { y: 0.74 + h, z: 1.88 * L, rx: -0.2, r: 0.04, laag: 'glans' }); g.doos(0.44, 0.11, 0.03, '#f4f4ee', { y: 0.5 + h, z: 1.96 * L, r: 0.01 }); g.doos(0.05, 0.11, 0.032, '#1d4fb0', { x: -0.2, y: 0.5 + h, z: 1.962 * L, r: 0 });
    for (const k of [-1, 1]) { g.doos(0.4, 0.09, 0.1, '#f4fbff', { x: k * (w / 2 - 0.2), y: 0.82 + h, z: 1.8 * L, ry: k * 0.32, r: 0.03, laag: 'gloei' }); if (hoog) { g.doos(0.07, 0.3, 0.05, '#dfe8f2', { x: k * (w / 2 - 0.1), y: 0.58 + h, z: 1.9 * L, rz: -k * 0.35, r: 0.02, laag: 'metaal' }); } g.doos(0.42, 0.08, 0.06, '#e0202f', { x: k * (w / 2 - 0.22), y: 0.88 + h, z: -1.95 * L, r: 0.02, laag: 'gloei' }); g.doos(0.2, 0.15, 0.1, kleur, { x: k * (w / 2 + 0.05), y: 1.06 + h, z: 0.58, r: 0.045, laag: 'glans' }); }
    for (const k of [-1, 1]) for (const q of [-1.15 * L, 1.17 * L]) wiel(g, k * (w / 2 - 0.03), q, hoog ? 0.4 : 0.34);
  });
}
export function scooter(b, o) {
  b.groep(o, (g) => { const k = o.kleur || '#e0263c'; g.doos(0.3, 0.12, 0.62, k, { y: 0.32, z: 0.02, r: 0.05, laag: 'glans' }); g.doos(0.34, 0.3, 0.56, k, { y: 0.52, z: -0.4, r: 0.12, laag: 'glans' }); g.doos(0.3, 0.1, 0.6, '#2a2226', { y: 0.72, z: -0.36, r: 0.045 }); g.doos(0.38, 0.62, 0.1, k, { y: 0.62, z: 0.44, rx: -0.22, r: 0.05, laag: 'glans' }); g.cil(0.03, 0.03, 0.46, '#c5cede', { y: 0.98, z: 0.42, rx: -0.22, laag: 'metaal' }); g.cil(0.025, 0.025, 0.62, '#2a2226', { y: 1.18, z: 0.36, rz: P / 2 }); g.bol(0.1, '#fff6cf', { y: 1.02, z: 0.52, laag: 'gloei' }); for (const z of [-0.5, 0.58]) { g.cil(0.2, 0.2, 0.12, '#17171b', { y: 0.2, z, rz: P / 2 }); g.cil(0.1, 0.1, 0.13, '#b9c0cc', { y: 0.2, z, rz: P / 2, laag: 'metaal' }); } });
}
export function palmboom(b, x, z, h = 4, y = 0, zaad = 0) {
  const n = 10, bocht = (f) => Math.sin(f * 1.3) * 0.5; for (let i = 0; i < n; i++) { const f = i / n; b.cil(0.12 - f * 0.04, 0.17 - f * 0.05, h / n + 0.03, i % 2 ? '#8a6242' : '#a27a52', { x: x + bocht(f), y: y + h * (f + 0.5 / n), z, rz: -0.13, seg: 8 }); }
  const V = (x_, y_) => new THREE.Vector3(x_, y_, 0), boog = [V(0, 0), V(0.5, 0.3), V(1.05, 0.3), V(1.55, 0.02), V(1.9, -0.45)], dik = [0.09, 0.15, 0.13, 0.08];
  for (let i = 0; i < 11; i++) { const a = i / 11 * TAU + zaad, k = ['#2f9a4a', '#1f7f3e', '#3aa856'][i % 3], m = 0.9 + (i % 3) * 0.12; b.groep({ x: x + bocht(1), y: y + h + 0.02, z, ry: a, s: m }, (g) => { for (let q = 0; q < 4; q++) { g.tussen(boog[q], boog[q + 1], dik[q], tint(k, -q * 0.05), { sz: 0.3, seg: 6 }); g.bol(dik[q], tint(k, -q * 0.05), { x: boog[q + 1].x, y: boog[q + 1].y, sz: 0.3, seg: 6 }); } }); } for (let i = 0; i < 3; i++) b.bol(0.11, '#7a4a24', { x: x + bocht(1) + Math.cos(i * 2.1) * 0.15, y: y + h - 0.1, z: z + Math.sin(i * 2.1) * 0.15 });
}
export function parasol(b, x, z, k = '#fff4dc', o = {}) { const y = o.y || 0, h = o.h || 2.1, r = o.r || 1.15; b.cil(0.035, 0.035, h, '#e8e2d0', { x, y: y + h / 2, z, seg: 8 }); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; b.voeg(new THREE.CylinderGeometry(0.02, r, 0.42, 3, 1, false, a, TAU / 8), i % 2 ? k : o.k2 || '#fff', { x, y: y + h + 0.02, z }); } b.bol(0.06, KLEUR.goud, { x, y: y + h + 0.26, z }); }
export function ligbed(b, x, z, ry = 0, k = '#fff', o = {}) { b.groep({ x, y: o.y || 0, z, ry }, (g) => { const f = o.frame || '#2a2c33'; g.doos(0.72, 0.1, 1.35, k, { y: 0.38, z: 0.28, r: 0.045 }); g.doos(0.72, 0.1, 0.85, k, { y: 0.55, z: -0.72, rx: -0.5, r: 0.045 }); for (const q of [-1, 1]) { g.doos(0.06, 0.07, 2.0, f, { x: q * 0.36, y: 0.31, z: 0, r: 0.02 }); for (const w of [-0.7, 0.75]) g.doos(0.06, 0.32, 0.06, f, { x: q * 0.34, y: 0.16, z: w, r: 0.01 }); } }); }
export function stoel(b, x, z, ry = 0, k = '#e9e6df', y = 0) { b.groep({ x, y, z, ry }, (g) => { g.doos(0.52, 0.07, 0.5, k, { y: 0.46, r: 0.03 }); g.doos(0.52, 0.56, 0.06, k, { y: 0.76, z: -0.25, rx: 0.12, r: 0.03 }); for (const q of [-1, 1]) for (const w of [-0.2, 0.2]) g.cil(0.022, 0.022, 0.46, '#c9ccd2', { x: q * 0.22, y: 0.23, z: w, seg: 6, laag: 'metaal' }); }); }
export function flamingo(b, o) { b.groep(o, (g) => { const k = '#ff7ab4'; g.ring(0.78, 0.27, k, { y: 0.2, rx: P / 2, laag: 'glans' }); for (let i = 0; i < 7; i++) { const f = i / 6; g.bol(0.17 - f * 0.03, k, { y: 0.4 + f * 0.92, z: 0.9 + Math.sin(f * P) * 0.26 - f * 0.08, laag: 'glans' }); } g.bol(0.21, k, { y: 1.42, z: 0.94, sz: 1.2, laag: 'glans' }); g.kegel(0.1, 0.26, '#fff4dc', { y: 1.38, z: 1.24, rx: P / 2 + 0.35 }); g.bol(0.07, '#1c1b22', { y: 1.33, z: 1.36 }); for (const s of [-1, 1]) { g.bol(0.035, '#1c1b22', { x: s * 0.15, y: 1.47, z: 1.06 }); g.bol(0.26, '#ff9ac6', { x: s * 0.86, y: 0.36, z: -0.12, sx: 0.5, sy: 0.8, sz: 1.5, rz: s * 0.3, laag: 'glans' }); } g.bol(0.2, '#ff9ac6', { y: 0.5, z: -0.92, sy: 1.1, laag: 'glans' }); }); }

