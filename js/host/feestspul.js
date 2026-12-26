// Aankleding voor de huldiging en de finale: podiumtreden, bekers, ballonnen, champagne, een band, camera's, fluwelen koorden en lichtbundels.
import { DETAIL, THREE, KLEUR, TAU, tint, doek, textuur, ster, zaadje } from '../gedeeld/hulp.js';
import { fiets } from './wereld.js';

const P = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), GOUD = KLEUR.goud, M = { laag: 'metaal' }, G = { laag: 'glans' };
export const FEEST = ['#ff3d5a', '#ffc53d', '#2f9bff', '#fff4dc', '#23c268', '#ff7ac0'];
const sterVorm = (r, binnen = 0.45, n = 5) => { const s = new THREE.Shape(); for (let i = 0; i < n * 2; i++) { const a = P / 2 + i * P / n, q = i % 2 ? r * binnen : r; if (i) s.lineTo(Math.cos(a) * q, Math.sin(a) * q); else s.moveTo(Math.cos(a) * q, Math.sin(a) * q); } s.closePath(); return s; };

// Eén trede van het podium. De bovenkant ligt op h + 0,07. br: breedte, d: diepte, k: kleur van het metaal.
export function trede(b, L, { x = 0, y = 0, z = 0, br, h, d = 2.4, k, lampen = true }) {
  b.groep({ x, y, z }, (g) => {
    const donker = tint(k, -0.22), v = d / 2, W = br - 0.44, H = h - 0.56, my = 0.3 + H / 2;
    g.doos(br, h, d, k, { y: h / 2, r: 0.06, ...G }); g.doos(br + 0.18, 0.2, d + 0.18, '#6d0b1c', { y: 0.1, r: 0.04, ...G }); g.doos(br + 0.2, 0.05, d + 0.2, GOUD, { y: 0.225, r: 0.02, ...M });
    g.doos(br + 0.12, 0.14, d + 0.12, '#fff4dc', { y: h, r: 0.05 }); g.doos(br - 0.24, 0.02, d - 0.24, '#b3122b', { y: h + 0.067, r: 0.008, stof: 'stof' }); g.doos(br + 0.15, 0.045, d + 0.15, GOUD, { y: h - 0.085, r: 0.015, ...M });
    // verdiept paneel met een gouden lijst
    g.doos(W, H, 0.03, donker, { y: my, z: v + 0.006, r: 0.01, ...G }); for (const q of [-1, 1]) { g.doos(0.045, H + 0.045, 0.05, GOUD, { x: q * W / 2, y: my, z: v + 0.02, r: 0.012, ...M }); g.doos(W + 0.045, 0.045, 0.05, GOUD, { y: my + q * H / 2, z: v + 0.02, r: 0.012, ...M }); g.cil(0.075, 0.075, h - 0.34, GOUD, { x: q * (br / 2 - 0.05), y: h / 2 + 0.04, z: v - 0.05, ...M }); for (const yy of [0.29, h - 0.14]) g.cil(0.11, 0.11, 0.06, GOUD, { x: q * (br / 2 - 0.05), y: yy, z: v - 0.05, ...M }); }
    // lauwerkrans om het cijfer
    const R = Math.min(0.6, Math.max(0.36, H * 0.5 + 0.06)); for (const q of [-1, 1]) for (let i = 0; i < 9; i++) { const a = -P / 2 + q * (0.22 + i * 0.29), c = Math.cos(a), s = Math.sin(a), t = a + q * P / 2; for (const n of [-1, 1]) g.bol(0.085, GOUD, { x: c * (R + n * 0.045), y: h / 2 + s * (R + n * 0.045), z: v + 0.06, sx: 0.42, sz: 0.3, rz: t - P / 2 + n * q * 0.5, seg: 8, ...M }); } g.bol(0.06, '#e0263c', { y: h / 2 - R, z: v + 0.075, seg: 8, ...G });
    // geplooide franje onder de rand
    const n = Math.max(3, Math.round(br / 0.62)), w = (br - 0.1) / n; if (h > 1.3) for (let i = 0; i < n; i++) { const x0 = -br / 2 + 0.05 + i * w, zak = (f) => h - 0.13 - Math.sin(f * P) * 0.17; for (let q = 0; q < 6; q++) g.tussen(V(x0 + q / 6 * w, zak(q / 6), v + 0.07), V(x0 + (q + 1) / 6 * w, zak((q + 1) / 6), v + 0.07), 0.05, '#c21d36', { seg: 7, stof: 'stof' }); if (i) { g.bol(0.05, GOUD, { x: x0, y: h - 0.13, z: v + 0.09, seg: 8, ...M }); g.cil(0.018, 0.045, 0.14, GOUD, { x: x0, y: h - 0.24, z: v + 0.09, seg: 7, ...M }); } }
  });
  if (lampen === 'vast') { const n = Math.round(br / 0.26); b.groep({ x, y, z }, (g) => { for (let i = 0; i <= n; i++) g.bol(0.045, i % 2 ? '#fff2c0' : GOUD, { x: (i / n - 0.5) * br, y: h + 0.005, z: d / 2 + 0.075, seg: 8, laag: 'gloei' }); }); } else if (lampen) { const n = Math.round(br / 0.3); for (let i = 0; i <= n; i++) L.lamp(x - br / 2 + i / n * br, y + h + 0.01, z + d / 2 + 0.09, i % 2 ? GOUD : '#fff2c0', { soort: 'loop', snel: 1.5, fase: (i % 6) / 6, maat: 0.32, richt: [0, 0.3, 1] }); }
}

// Gouden beker met twee oren
export function beker(b, { x = 0, y = 0, z = 0, s = 1, ry = 0, k = GOUD, lint = '#e0263c' }) {
  b.groep({ x, y, z, ry, s }, (g) => {
    g.doos(0.62, 0.2, 0.62, '#1c1b22', { y: 0.1, r: 0.03, ...G }); g.doos(0.36, 0.1, 0.02, GOUD, { y: 0.1, z: 0.315, r: 0.005, ...M }); g.cil(0.2, 0.25, 0.06, k, { y: 0.23, ...M });
    g.draai([[0, 0.24], [0.17, 0.25], [0.13, 0.29], [0.055, 0.36], [0.05, 0.48], [0.1, 0.51], [0.1, 0.54], [0.06, 0.57], [0.16, 0.64], [0.28, 0.78], [0.34, 0.98], [0.355, 1.16], [0.375, 1.17], [0.375, 1.2], [0.34, 1.2], [0.31, 1.0], [0.24, 0.82], [0, 0.72]], k, { seg: 30, ...M });
    for (const q of [-1, 1]) { g.ring(0.17, 0.03, k, { x: q * 0.36, y: 0.96, boog: P * 1.15, rz: q > 0 ? -P * 0.6 : P * 0.45, ...M }); g.bol(0.045, k, { x: q * 0.3, y: 0.79, seg: 10, ...M }); }
    g.vorm(sterVorm(0.13), 0.03, '#fff0b8', { y: 0.98, z: 0.335, rx: -0.12, ...M }); if (lint) for (const q of [-1, 1]) g.doos(0.05, 0.34, 0.015, lint, { x: q * 0.07, y: 0.38, z: 0.12, rz: q * 0.24, rx: -0.2, r: 0.005, stof: 'stof' });
  });
}
// Marmeren zuil met een fluwelen kussen; bovenkant van het kussen op h + 0,16
export function zuil(b, { x = 0, y = 0, z = 0, h = 1, s = 1 }) {
  b.groep({ x, y, z, s }, (g) => { g.doos(0.86, 0.12, 0.86, '#d9d3cb', { y: 0.06, r: 0.03, ...G }); g.cil(0.36, 0.4, 0.08, '#efeae2', { y: 0.16, ...G }); g.cil(0.27, 0.3, h - 0.34, '#f4f0ea', { y: h / 2 + 0.03, seg: 24, ...G }); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; g.cil(0.024, 0.026, h - 0.4, '#dcd5cb', { x: Math.cos(a) * 0.283, y: h / 2 + 0.03, z: Math.sin(a) * 0.283, seg: 6 }); } g.cil(0.38, 0.3, 0.08, '#efeae2', { y: h - 0.12, ...G }); g.doos(0.8, 0.1, 0.8, '#d9d3cb', { y: h - 0.04, r: 0.03, ...G }); g.doos(0.62, 0.17, 0.62, '#b3122b', { y: h + 0.085, r: 0.08, stof: 'stof' }); for (const a of [-1, 1]) for (const c of [-1, 1]) { g.bol(0.045, GOUD, { x: a * 0.31, y: h + 0.08, z: c * 0.31, seg: 8, ...M }); g.cil(0.015, 0.035, 0.12, GOUD, { x: a * 0.33, y: h - 0.0, z: c * 0.33, seg: 7, ...M }); } });
}
// Een Gouden Eierbal onder een glazen stolp
export function eierbalStolp(b, L, { x, y = 0, z, h = 1, s = 1 }) {
  zuil(b, { x, y, z, h, s }); b.groep({ x, y: y + (h + 0.16) * s, z, s }, (g) => {
    const r = zaadje(5); g.cil(0.2, 0.24, 0.07, '#1c1b22', { y: 0.03, ...G }); g.bol(0.27, GOUD, { y: 0.32, seg: 24, ...M }); for (let i = 0; i < 46; i++) { const u = 1 - 2 * (i + 0.5) / 46, c = Math.sqrt(1 - u * u), a = i * 2.4; g.bol(0.035 + r() * 0.02, i % 3 ? '#ffd45e' : '#e8a92a', { x: Math.cos(a) * c * 0.262, y: 0.32 + u * 0.262, z: Math.sin(a) * c * 0.262, seg: 6, ...M }); }
    g.cil(0.44, 0.44, 0.04, GOUD, { y: 0.02, seg: 30, ...M }); g.cil(0.4, 0.4, 0.42, '#dff2ff', { y: 0.25, seg: 28, open: 1, laag: 'glas' }); g.kap(0.4, P / 2, '#dff2ff', { y: 0.46, laag: 'glas' }); g.bol(0.05, GOUD, { y: 0.89, seg: 10, ...M });
  });
  for (let i = 0; i < 8; i++) { const a = i * TAU / 8; L.lamp(x + Math.cos(a) * 0.47 * s, y + (h + 0.2) * s, z + Math.sin(a) * 0.47 * s, '#fff2c0', { soort: 'twinkel', maat: 0.2, richt: [Math.cos(a), 0.2, Math.sin(a)] }); }
}

// Kleine spullen die nooit dichtbij komen: minder fijne rondingen, dat scheelt meer dan de helft van de driehoeken
const licht = (fn) => (...a) => { const oud = DETAIL.grof; DETAIL.grof = true; try { return fn(...a); } finally { DETAIL.grof = oud; } };

// ------------------------------------------------------------ ballonnen
const ballon = (g, r, k, o = {}) => { g.bol(r, k, { sy: 1.14, seg: 14, onder: tint(k, -0.16), ...G, ...o }); };
// Zuil van ballonnen met een ster erop
export function ballonzuil(b, { x, y = 0, z, h = 3.4, kl = FEEST, s = 1, top = true }) {
  b.groep({ x, y, z, s }, (g) => { g.cil(0.42, 0.5, 0.12, '#1c1b22', { y: 0.06, ...G }); g.cil(0.03, 0.03, h, '#d9dde6', { y: h / 2, seg: 6 }); const n = Math.round(h / 0.36); for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { const a = j * P / 2 + i * P / 4; ballon(g, 0.225, kl[(i + (j % 2)) % kl.length], { seg: 12, x: Math.cos(a) * 0.235, y: 0.32 + i * 0.36, z: Math.sin(a) * 0.235 }); } if (top) g.vorm(sterVorm(0.62, 0.52), 0.12, GOUD, { y: h + 0.62, r: 0.09, ...M }); });
}
// Boog van ballonnen: X = halve breedte, H = hoogte
export function ballonboog(b, { x = 0, y = 0, z, X, H, kl = FEEST, dik = 0.25 }) {
  const Q = (a) => V(x - Math.cos(a) * X, y + Math.sin(a) * H, z); let a = 0, i = 0; const r = zaadje(9); while (a <= P) { const p = Q(a), q = Q(a + 0.01), t = q.clone().sub(p).normalize(), n = V(-t.y, t.x, 0); for (let j = 0; j < 4; j++) { const w = j * P / 2 + i * P / 4, c = Math.cos(w) * dik * 1.04, s = Math.sin(w) * dik * 1.04; ballon(b, dik * (0.93 + r() * 0.14), kl[(i + (j % 2) * 2) % kl.length], { x: p.x + n.x * c, y: p.y + n.y * c, z: p.z + s }); } a += dik * 1.62 / q.distanceTo(p) * 0.01; i++; }
  for (const k of [-1, 1]) { b.cil(0.55, 0.62, 0.16, '#1c1b22', { x: x + k * X, y: y + 0.08, z, ...G }); b.cil(0.57, 0.57, 0.04, GOUD, { x: x + k * X, y: y + 0.17, z, ...M }); }
}
// Tros ballonnen aan touwtjes, vast aan een cadeautje
export function ballontros(b, { x, y = 0, z, n = 7, h = 2.6, kl = FEEST, s = 1, zaad = 1 }) {
  const r = zaadje(zaad); b.groep({ x, y, z, s }, (g) => { g.doos(0.4, 0.34, 0.4, kl[1], { y: 0.17, r: 0.04, ...G }); g.doos(0.42, 0.35, 0.08, '#fff4dc', { y: 0.17, r: 0.01 }); g.doos(0.08, 0.35, 0.42, '#fff4dc', { y: 0.17, r: 0.01 }); for (let i = 0; i < n; i++) { const a = i * 2.4, q = 0.24 + 0.36 * Math.sqrt(i / n), px = Math.cos(a) * q, pz = Math.sin(a) * q, py = h + (i % 3) * 0.32 - q * 0.4 + r() * 0.1, k = kl[i % kl.length]; g.tussen(V(0, 0.36, 0), V(px, py - 0.36, pz), 0.009, '#f4f0ea', { seg: 4 }); ballon(g, 0.3, k, { x: px, y: py, z: pz }); g.kegel(0.05, 0.08, tint(k, -0.1), { x: px, y: py - 0.36, z: pz, seg: 7, ...G }); } });
}

// ------------------------------------------------------------ podiumspullen
// Fluwelen koord langs een rij punten [x, z]
export const koord = licht((b, punten, y = 0) => {
  punten.forEach(([x, z], i) => { b.cil(0.2, 0.24, 0.07, GOUD, { x, y: y + 0.035, z, ...M }); b.cil(0.045, 0.05, 0.92, GOUD, { x, y: y + 0.5, z, ...M }); b.bol(0.09, GOUD, { x, y: y + 1.0, z, ...M }); b.cil(0.075, 0.075, 0.05, GOUD, { x, y: y + 0.86, z, ...M }); const e = punten[i + 1]; if (!e) return; const q = (f) => V(x + (e[0] - x) * f, y + 0.86 - Math.sin(f * P) * 0.3, z + (e[1] - z) * f); for (let j = 0; j < 9; j++) b.tussen(q(j / 9), q((j + 1) / 9), 0.045, '#c21d36', { seg: 8, stof: 'stof' }); });
});
// Confettikanon op een wieltjesstandaard; de loop wijst schuin omhoog. Geeft het punt waar de confetti eruit komt.
export const confettikanon = licht((b, { x, y = 0, z, ry = 0, s = 1 }) => {
  b.groep({ x, y, z, ry, s }, (g) => { for (const q of [-1, 1]) { g.cil(0.3, 0.3, 0.1, '#1c1b22', { x: q * 0.36, y: 0.3, rz: P / 2, ...G }); g.cil(0.2, 0.2, 0.12, GOUD, { x: q * 0.36, y: 0.3, rz: P / 2, ...M }); } g.cil(0.05, 0.05, 0.8, GOUD, { y: 0.3, rz: P / 2, ...M }); g.doos(0.4, 0.14, 0.7, '#8a0d20', { y: 0.36, z: -0.12, r: 0.04, ...G }); g.groep({ y: 0.5, rx: 0.72 }, (u) => { for (let i = 0; i < 6; i++) u.cil(0.225 + i * 0.012, 0.215 + i * 0.012, 0.2, i % 2 ? '#fff4dc' : '#e0263c', { y: i * 0.2, ...G }); u.kap(0.22, P / 2, GOUD, { y: -0.08, rx: P, ...M }); u.ring(0.29, 0.045, GOUD, { y: 1.1, rx: P / 2, ...M }); u.cil(0.24, 0.24, 0.03, '#17060a', { y: 1.09 }); }); });
  const r = 1.1 * s; return V(x + Math.sin(ry) * Math.sin(0.72) * r, y + 0.5 * s + Math.cos(0.72) * r, z + Math.cos(ry) * Math.sin(0.72) * r);
});
// Stapel luidsprekers
export const luidspreker = licht((b, { x, y = 0, z, ry = 0, s = 1, n = 2 }) => {
  b.groep({ x, y, z, ry, s }, (g) => { for (let i = 0; i < n; i++) { const w = 1.15 - i * 0.12, h = 1.1, y0 = i * 1.12; g.doos(w, h, 0.85, '#22202a', { y: y0 + h / 2, r: 0.05 }); g.doos(w - 0.1, h - 0.1, 0.04, '#121017', { y: y0 + h / 2, z: 0.42, r: 0.02 }); const R = i ? 0.24 : 0.4; for (const [cy, cr] of i ? [[0.34, R], [0.8, 0.17]] : [[0.55, R]]) { g.ring(cr, 0.035, '#8f98a3', { y: y0 + cy, z: 0.45, ...M }); g.voeg(new THREE.ConeGeometry(cr, 0.12, 22, 1, true), '#3a3742', { y: y0 + cy, z: 0.4, rx: -P / 2 }); g.bol(cr * 0.36, '#0c0b10', { y: y0 + cy, z: 0.42, sz: 0.5, ...G }); } for (const a of [-1, 1]) for (const c of [0.06, h - 0.06]) g.bol(0.03, '#c9ced6', { x: a * (w / 2 - 0.07), y: y0 + c, z: 0.44, seg: 6, ...M }); } });
});
// Televisiecamera op een statief. Er hoort iemand achter te staan (0,75 naar achteren).
export function tvcamera(b, { x, y = 0, z, ry = 0, s = 1 }) {
  b.groep({ x, y, z, ry, s }, (g) => { for (let i = 0; i < 3; i++) { const a = i * TAU / 3 + 0.5; g.tussen(V(0, 0.86, 0), V(Math.cos(a) * 0.46, 0.05, Math.sin(a) * 0.46), 0.035, '#3a3f4a', { seg: 7 }); g.bol(0.06, '#17161b', { x: Math.cos(a) * 0.46, y: 0.05, z: Math.sin(a) * 0.46, seg: 8 }); } g.cil(0.1, 0.12, 0.2, '#2a2d36', { y: 0.92, ...G }); g.doos(0.36, 0.4, 0.74, '#2b3350', { y: 1.22, r: 0.05, ...G }); g.doos(0.37, 0.12, 0.5, '#e0263c', { y: 1.2, z: -0.05, r: 0.02, ...G }); g.cil(0.14, 0.12, 0.34, '#17161b', { y: 1.22, z: 0.52, rx: P / 2, ...G }); g.cil(0.17, 0.17, 0.08, '#8f98a3', { y: 1.22, z: 0.68, rx: P / 2, ...M }); g.cil(0.135, 0.135, 0.02, '#6fb8ff', { y: 1.22, z: 0.725, rx: P / 2, ...G }); g.doos(0.3, 0.16, 0.2, '#17161b', { y: 1.5, z: -0.2, r: 0.03, ...G }); g.cil(0.05, 0.05, 0.26, '#6a6f7a', { x: 0.14, y: 1.52, z: 0.24, rx: P / 2 }); g.bol(0.05, '#ff3a3a', { x: 0, y: 1.47, z: 0.33, seg: 10, laag: 'gloei' }); g.tussen(V(0.12, 0.95, -0.2), V(0.32, 0.9, -0.7), 0.022, '#17161b', { seg: 6 }); });
}
// Fotolamp met witte paraplu en een toestel op statief
export function fotohoek(b, { x, y = 0, z, ry = 0, s = 1 }) {
  b.groep({ x, y, z, ry, s }, (g) => { for (let i = 0; i < 3; i++) { const a = i * TAU / 3; g.tussen(V(0, 0.4, 0), V(Math.cos(a) * 0.36, 0.03, Math.sin(a) * 0.36), 0.022, '#2a2d36', { seg: 6 }); } g.cil(0.025, 0.03, 1.7, '#3a3f4a', { y: 1.1, seg: 8 }); g.doos(0.16, 0.2, 0.26, '#17161b', { y: 1.95, r: 0.03, ...G }); g.groep({ y: 1.98, z: 0.3, rx: P / 2 - 0.25 }, (u) => { u.voeg(new THREE.SphereGeometry(0.62, 16, 6, 0, TAU, 0, 0.85), '#ffffff', { y: -0.42 }); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; u.tussen(V(0, 0.2, 0), V(Math.cos(a) * 0.46, -0.01, Math.sin(a) * 0.46), 0.01, '#2a2d36', { seg: 4 }); } }); });
}

// ------------------------------------------------------------ tafel met lekkers
export const champagnetoren = licht((b, { x, y = 0, z, ry = 0, s = 1 }) => {
  b.groep({ x, y, z, ry, s }, (g) => {
    const T = 0.92; g.cil(0.82, 0.96, T - 0.04, '#fffaf0', { y: T / 2 - 0.02, seg: 30, stof: 'stof' }); for (let i = 0; i < 16; i++) { const a = i * TAU / 16; g.cil(0.055, 0.085, T - 0.1, '#f1e8da', { x: Math.cos(a) * 0.86, y: T / 2 - 0.05, z: Math.sin(a) * 0.86, seg: 7, stof: 'stof' }); } g.cil(0.9, 0.9, 0.05, '#fffdf8', { y: T, seg: 34, stof: 'stof' }); g.ring(0.9, 0.025, GOUD, { y: T - 0.02, rx: P / 2, ...M });
    // drie lagen glazen
    const glas = (gx, gy, gz) => { g.cil(0.055, 0.055, 0.012, '#eaf6ff', { x: gx, y: gy + 0.006, z: gz, seg: 10, laag: 'glas' }); g.cil(0.01, 0.01, 0.1, '#eaf6ff', { x: gx, y: gy + 0.06, z: gz, seg: 5, laag: 'glas' }); g.cil(0.07, 0.02, 0.07, '#fff0b4', { x: gx, y: gy + 0.14, z: gz, seg: 12, ...G }); g.cil(0.082, 0.05, 0.1, '#eaf6ff', { x: gx, y: gy + 0.16, z: gz, seg: 12, open: 1, laag: 'glas' }); }; let y0 = T + 0.025; for (const n of [4, 3, 2, 1]) { for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) glas((i - (n - 1) / 2) * 0.17, y0, -0.16 + (j - (n - 1) / 2) * 0.17); y0 += 0.212; }
    // koeler met fles
    g.groep({ x: 0.5, y: T + 0.025, z: 0.42 }, (u) => { u.draai([[0, 0], [0.13, 0], [0.18, 0.26], [0.2, 0.27], [0.2, 0.29], [0.165, 0.29], [0, 0.24]], '#dfe6ee', { seg: 22, ...M }); for (let i = 0; i < 9; i++) u.doos(0.07, 0.06, 0.07, '#e8f6ff', { x: Math.cos(i * 2.4) * 0.09, y: 0.26 + (i % 3) * 0.02, z: Math.sin(i * 2.4) * 0.09, rx: i, ry: i * 2, r: 0.012, ...G }); u.groep({ y: 0.12, rz: -0.32, rx: 0.12 }, (f) => { f.draai([[0, 0], [0.075, 0], [0.075, 0.26], [0.03, 0.38], [0.03, 0.5], [0, 0.5]], '#1c5a33', { seg: 16, ...G }); f.cil(0.034, 0.036, 0.15, GOUD, { y: 0.45, ...M }); f.cil(0.0765, 0.0765, 0.11, '#fff4dc', { y: 0.15 }); }); });
    g.groep({ x: -0.48, y: T + 0.025, z: 0.45 }, (u) => { u.cil(0.2, 0.16, 0.03, '#dfe6ee', { y: 0.02, ...M }); for (let i = 0; i < 9; i++) u.bol(0.065, i % 2 ? '#c98a4a' : '#b5702f', { x: Math.cos(i * 2.4) * 0.11 * (i ? 1 : 0), y: 0.08 + (i < 4 ? 0.07 : 0), z: Math.sin(i * 2.4) * 0.11 * (i ? 1 : 0), seg: 9 }); });
  });
});
// Feesttaart van drie lagen. Geeft de plekken van de sterretjes.
export const taart = licht((b, { x, y = 0, z, s = 1 }) => {
  const uit = []; b.groep({ x, y, z, s }, (g) => {
    g.cil(0.62, 0.7, 0.1, GOUD, { y: 0.78, seg: 34, ...M }); g.cil(0.1, 0.14, 0.7, GOUD, { y: 0.4, seg: 18, ...M }); g.cil(0.42, 0.5, 0.08, GOUD, { y: 0.04, seg: 30, ...M }); let y0 = 0.83; for (const [r, h, k, k2] of [[0.56, 0.36, '#fff4f0', '#ff7a9a'], [0.41, 0.32, '#ffd6e0', '#ffffff'], [0.27, 0.28, '#fff4f0', '#ffc53d']]) { g.cil(r, r, h, k, { y: y0 + h / 2, seg: 34, ...G }); const n = Math.round(r * 26); for (let i = 0; i < n; i++) { const a = i * TAU / n; g.bol(0.055, k2, { x: Math.cos(a) * r, y: y0 + h, z: Math.sin(a) * r, sy: 0.8, seg: 9, ...G }); g.staaf(0.026, 0.05 + (i % 3) * 0.045, k2, { x: Math.cos(a) * (r + 0.004), y: y0 + h - 0.06 - (i % 3) * 0.02, z: Math.sin(a) * (r + 0.004), ...G }); if (i % 2) g.bol(0.045, '#fff', { x: Math.cos(a) * r, y: y0 + 0.03, z: Math.sin(a) * r, seg: 8, ...G }); } for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + r; g.vorm(sterVorm(0.05), 0.015, GOUD, { x: Math.cos(a) * (r + 0.012), y: y0 + h * 0.42, z: Math.sin(a) * (r + 0.012), ry: P / 2 - a, ...M }); } y0 += h; }
    for (let i = 0; i < 5; i++) { const a = i * TAU / 5, c = i ? 0.16 : 0, px = Math.cos(a) * c, pz = Math.sin(a) * c; g.cil(0.018, 0.018, 0.2, i % 2 ? '#ff5b6e' : '#2f9bff', { x: px, y: y0 + 0.1, z: pz, seg: 8, ...G }); g.bol(0.03, '#fff3b0', { x: px, y: y0 + 0.24, z: pz, sy: 1.6, seg: 8, laag: 'gloei' }); uit.push(V(x + px * s, y + (y0 + 0.26) * s, z + pz * s)); }
  }); return uit;
});
// Berg cadeaus: grote onderop, kleine erbovenop
export const cadeauberg = licht((b, { x, y = 0, z, ry = 0, s = 1, zaad = 1 }) => {
  const K = [['#e0263c', '#fff4dc'], ['#1d6fd1', GOUD], ['#1fa35c', '#fff4dc'], ['#8a4fd0', GOUD], ['#ff7ac0', '#ffffff'], [GOUD, '#e0263c']], r = zaadje(zaad), pak = (g, px, py, pz, w, h, d, i, q) => { const [k, l] = K[i % K.length]; g.groep({ x: px, y: py, z: pz, ry: q }, (u) => { u.doos(w, h, d, k, { y: h / 2, r: 0.03, ...G }); u.doos(w + 0.02, h + 0.02, 0.1, l, { y: h / 2, r: 0.01, stof: 'stof' }); u.doos(0.1, h + 0.02, d + 0.02, l, { y: h / 2, r: 0.01, stof: 'stof' }); for (const e of [-1, 1]) u.ring(0.1, 0.03, l, { x: e * 0.09, y: h + 0.07, rz: e * 0.5, sy: 0.75, stof: 'stof' }); u.bol(0.045, l, { y: h + 0.04, seg: 8, stof: 'stof' }); }); };
  b.groep({ x, y, z, ry, s }, (g) => { pak(g, -0.52, 0, 0.1, 0.92, 0.7, 0.86, 0 + zaad, 0.12); pak(g, 0.5, 0, -0.05, 0.86, 0.86, 0.86, 1 + zaad, -0.15); pak(g, 0.02, 0, 0.78, 0.62, 0.42, 0.56, 2 + zaad, 0.35); pak(g, -0.48, 0.7, 0.08, 0.58, 0.46, 0.56, 3 + zaad, -0.3 + r() * 0.2); pak(g, 0.5, 0.86, -0.05, 0.5, 0.36, 0.5, 4 + zaad, 0.42); pak(g, 1.14, 0, 0.42, 0.46, 0.46, 0.46, 5 + zaad, 0.6); pak(g, -1.18, 0, 0.45, 0.4, 0.62, 0.4, 4 + zaad, -0.4); });
});
// Bloemstuk in een gouden vaas
export const bloemen = licht((b, { x, y = 0, z, s = 1, zaad = 1, k = ['#e0263c', '#ff7ac0', '#fff4dc', '#ffc53d'] }) => {
  const r = zaadje(zaad); b.groep({ x, y, z, s }, (g) => { g.draai([[0, 0], [0.24, 0], [0.26, 0.05], [0.15, 0.14], [0.2, 0.34], [0.32, 0.62], [0.35, 0.64], [0.33, 0.66], [0.24, 0.6], [0, 0.55]], GOUD, { seg: 24, ...M }); for (let i = 0; i < 26; i++) { const u = 1 - (i + 0.5) / 26 * 0.95, c = Math.sqrt(1 - u * u), a = i * 2.4, R = 0.46 + r() * 0.05, px = Math.cos(a) * c * R, py = 0.72 + u * R * 0.95, pz = Math.sin(a) * c * R; if (i % 3 === 2) { g.bol(0.13, i % 2 ? '#1f8a4c' : '#2f9a56', { x: px, y: py, z: pz, sx: 0.55, sz: 0.4, rz: a, ry: a * 2, seg: 8, stof: 'blad' }); continue; } const kl = k[i % k.length]; for (let q = 0; q < 5; q++) { const w = q * TAU / 5; g.bol(0.055, kl, { x: px + Math.cos(w) * 0.05, y: py + Math.sin(w) * 0.05, z: pz + 0.02, sz: 0.7, seg: 7 }); } g.bol(0.035, kl === GOUD ? '#8a4a12' : '#ffd23f', { x: px, y: py, z: pz + 0.05, seg: 7 }); } g.bol(0.36, '#1f7a42', { y: 0.78, seg: 14, stof: 'blad' }); });
});
// Hoofdprijs: een gouden fiets op een draaiplateau
export function gouden_fiets(b, { x, y = 0, z, ry = 0, s = 1 }) {
  b.groep({ x, y, z, s }, (g) => { g.cil(1.05, 1.15, 0.24, '#6d0b1c', { y: 0.12, seg: 36, ...G }); g.cil(1.07, 1.07, 0.05, GOUD, { y: 0.235, seg: 36, ...M }); g.cil(0.98, 0.98, 0.05, '#fff4dc', { y: 0.25, seg: 36, ...G }); g.groep({ y: 0.275, ry }, (u) => { u.groep({ s: 1.62 }, (w) => fiets(w, 0, 0, 0, 0, GOUD)); for (const e of [-1, 1]) { u.ring(0.15, 0.05, '#e0263c', { x: e * 0.14, y: 1.2, z: 0.36, rz: e * 0.5, sy: 0.7, stof: 'stof' }); u.doos(0.07, 0.4, 0.02, '#e0263c', { x: e * 0.08, y: 1.0, z: 0.38, rz: e * 0.25, r: 0.008, stof: 'stof' }); } u.bol(0.075, '#e0263c', { y: 1.18, z: 0.37, seg: 10, stof: 'stof' }); }); });
}

// ------------------------------------------------------------ band
// Drumstel, toetsen, gitaar en microfoons. Geeft de plekken van de muzikanten: [x, y, z, ry].
const HB = 0.75;   // hoeveel hoger het podium van de band is
export function band(b, L, { x = 0, y = 0, z = 0, s = 1 }) {
  y += HB * s;
  b.groep({ x, y, z, s }, (g) => {
    g.doos(8.4, 0.5 + HB, 2.7, '#7d0b1d', { y: 0.25 - HB / 2, r: 0.05, ...G }); g.doos(8.5, 0.07, 2.8, GOUD, { y: 0.49, r: 0.02, ...M }); g.doos(8.2, 0.03, 2.5, '#2a1530', { y: 0.525, r: 0.01, stof: 'stof' }); for (let i = 0; i < 9; i++) g.vorm(sterVorm(0.24), 0.03, GOUD, { x: -3.6 + i * 0.9, y: 0.25 - HB / 2, z: 1.36, ...M });
    // drums
    g.groep({ x: 0, y: 0.54, z: -0.1 }, (u) => { u.cil(0.5, 0.5, 0.42, '#e0263c', { y: 0.5, z: 0.35, rx: P / 2, seg: 30, ...G }); for (const q of [0.13, 0.57]) u.ring(0.5, 0.035, '#dfe6ee', { y: 0.5, z: q, ...M }); u.cil(0.47, 0.47, 0.02, '#fffaf0', { y: 0.5, z: 0.575, rx: P / 2, seg: 30 }); u.vorm(sterVorm(0.27), 0.02, '#1d6fd1', { y: 0.5, z: 0.595, ...G }); for (const q of [-1, 1]) { u.cil(0.2, 0.2, 0.24, '#e0263c', { x: q * 0.26, y: 1.12, z: 0.22, rx: 0.35, ...G }); u.cil(0.19, 0.19, 0.02, '#fffaf0', { x: q * 0.26, y: 1.24, z: 0.18, rx: 0.35 }); u.cil(0.02, 0.02, 1.3, '#dfe6ee', { x: q * 0.86, y: 0.65, z: 0.2, seg: 7, ...M }); u.cil(0.34, 0.36, 0.02, GOUD, { x: q * 0.86, y: 1.32, z: 0.2, rx: 0.2, rz: q * 0.14, seg: 24, ...M }); u.bol(0.05, GOUD, { x: q * 0.86, y: 1.35, z: 0.2, seg: 8, ...M }); } for (const [px, r, h] of [[-0.66, 0.22, 0.2], [0.68, 0.28, 0.4]]) { u.cil(r, r, h, '#e0263c', { x: px, y: 0.62, z: -0.12, ...G }); u.cil(r - 0.01, r - 0.01, 0.02, '#fffaf0', { x: px, y: 0.62 + h / 2 + 0.008, z: -0.12 }); u.cil(0.02, 0.02, 0.5, '#dfe6ee', { x: px, y: 0.27, z: -0.12, seg: 6, ...M }); } });
    // toetsen
    g.groep({ x: -2.5, y: 0.54, z: 0.35, ry: 0.22 }, (u) => { for (const q of [-1, 1]) for (const w of [-1, 1]) u.tussen(V(q * 0.45, 0.02, w * 0.18), V(q * 0.45, 0.74, -w * 0.18), 0.025, '#17161b', { seg: 6 }); u.doos(1.35, 0.13, 0.42, '#17161b', { y: 0.8, r: 0.03, ...G }); u.doos(1.2, 0.03, 0.2, '#ffffff', { y: 0.87, z: -0.08, r: 0.005, ...G }); for (let i = 0; i < 14; i++) if (![2, 6, 9, 13].includes(i)) u.doos(0.035, 0.03, 0.11, '#17161b', { x: -0.55 + i * 0.084, y: 0.89, z: -0.03, r: 0.004 }); u.doos(1.36, 0.14, 0.03, '#e0263c', { y: 0.8, z: 0.215, r: 0.01, ...G }); });
    // gitaar op een standaard, versterkers en microfoons
    g.groep({ x: 2.05, y: 0.54, z: 0.62, ry: -0.2 }, (u) => { u.groep({ y: 0.42, rx: -0.22 }, (w) => { w.smelt({ zacht: 0.05, cel: 0.03, ...G }, (q) => { q.bol(0.2, '#1d6fd1', { y: -0.06, sz: 0.24, sx: 1.05 }); q.bol(0.15, '#1d6fd1', { y: 0.16, sz: 0.3 }); q.bol(0.08, '#1d6fd1', { x: -0.13, y: 0.26, sz: 0.4 }); q.bol(0.08, '#1d6fd1', { x: 0.13, y: 0.23, sz: 0.4 }); }); w.doos(0.055, 0.66, 0.04, '#8a5530', { y: 0.58, z: 0.03, r: 0.01 }); w.doos(0.09, 0.16, 0.035, '#17161b', { y: 0.97, z: 0.02, r: 0.01, ...G }); w.doos(0.14, 0.06, 0.03, '#fff4dc', { y: 0.02, z: 0.055, r: 0.01 }); }); for (const q of [-1, 1]) u.tussen(V(0, 0.36, -0.06), V(q * 0.2, 0.01, 0.1), 0.02, '#17161b', { seg: 6 }); u.tussen(V(0, 0.5, -0.12), V(0, 0.01, -0.35), 0.02, '#17161b', { seg: 6 }); });
    for (const q of [-1, 1]) g.groep({ x: q * 3.55, y: 0.54, z: -0.55, ry: -q * 0.25 }, (u) => { u.doos(0.95, 0.85, 0.5, '#22202a', { y: 0.43, r: 0.04 }); u.doos(0.82, 0.58, 0.03, '#4a3a2c', { y: 0.36, z: 0.25, r: 0.01, stof: 'stof' }); u.doos(0.84, 0.13, 0.03, GOUD, { y: 0.75, z: 0.25, r: 0.01, ...M }); for (let i = 0; i < 5; i++) u.cil(0.03, 0.03, 0.03, '#17161b', { x: -0.3 + i * 0.15, y: 0.75, z: 0.275, rx: P / 2, seg: 8 }); u.bol(0.022, '#ff3a3a', { x: 0.36, y: 0.75, z: 0.275, seg: 7, laag: 'gloei' }); });
    for (const px of [-1.45, 2.9]) microfoon(g, { x: px, y: 0.54, z: 0.95 });
  });
  L.lijn([[x - 4.2 * s, y + 0.5 * s, z + 1.44 * s], [x + 4.2 * s, y + 0.5 * s, z + 1.44 * s]], 0.36, [GOUD, '#fff2c0'], { soort: 'loop', snel: 1.4, maat: 0.32, richt: 'voor' });
  return [[0, 0.54, -0.78, 0], [-2.62, 0.54, -0.3, 0.22], [2.62, 0.54, 0.2, -0.2], [-1.45, 0.54, 0.42, 0.05]].map(([a, h, c, ry]) => [x + a * s, y + h * s, z + c * s, ry]);
}
export function microfoon(b, { x, y = 0, z, h = 1.25 }) { b.cil(0.2, 0.22, 0.05, '#17161b', { x, y: y + 0.025, z, ...G }); b.cil(0.018, 0.018, h, '#c9ced6', { x, y: y + h / 2, z, seg: 8, ...M }); b.cil(0.03, 0.025, 0.16, '#17161b', { x, y: y + h + 0.05, z: z - 0.03, rx: -0.5, ...G }); b.bol(0.06, '#8f98a3', { x, y: y + h + 0.13, z: z - 0.08, seg: 12, ...M }); }
// Voetlichten: schelpjes langs de rand van een rond podium
export const voetlichten = licht((b, { x = 0, y = 0, z = 0, r, van, tot, n }) => { for (let i = 0; i < n; i++) { const a = van + (tot - van) * i / (n - 1), px = x + Math.sin(a) * r, pz = z + Math.cos(a) * r; b.groep({ x: px, y, z: pz, ry: a }, (g) => { g.doos(0.34, 0.06, 0.24, '#8a0d20', { y: 0.03, r: 0.02, ...G }); g.voeg(new THREE.SphereGeometry(0.19, 14, 8, 0, P, 0, P / 2), GOUD, { y: 0.05, z: 0.02, sy: 1.1, ...M }); g.bol(0.07, '#fff2c0', { y: 0.12, z: -0.05, seg: 9, laag: 'gloei' }); }); } });

// ------------------------------------------------------------ vloer
// Rond showkleed: zonnestralen, gouden banden, sterren en een rand met tekst
export function showvloer(r, { k = ['#a3142b', '#8e1026'], glans = 0.55, y = 0.056 } = {}) {
  const N = 2048, c = N / 2, t = textuur(doek(N, N, (x) => {
    x.fillStyle = k[0]; x.fillRect(0, 0, N, N); x.save(); x.translate(c, c); for (let i = 0; i < 32; i++) { if (i % 2) continue; x.fillStyle = k[1]; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, c * 0.78, i * TAU / 32, (i + 1) * TAU / 32); x.fill(); }
    const band_ = (a, w, kl) => { x.strokeStyle = kl; x.lineWidth = w * c; x.beginPath(); x.arc(0, 0, a * c, 0, TAU); x.stroke(); }; band_(0.875, 0.13, '#6d0b1c'); band_(0.945, 0.014, '#ffc53d'); band_(0.965, 0.006, '#ffc53d'); band_(0.805, 0.014, '#ffc53d'); band_(0.785, 0.005, '#ffc53d'); band_(0.40, 0.010, '#ffc53d'); band_(0.385, 0.004, '#ffc53d');
    for (let i = 0; i < 24; i++) { const a = i * TAU / 24; ster(x, Math.cos(a) * c * 0.70, Math.sin(a) * c * 0.70, i % 2 ? 20 : 32, '#ffc53d'); }
    x.save(); x.fillStyle = '#ffc53d'; for (let i = 0; i < 16; i++) { x.rotate(TAU / 16); x.beginPath(); x.moveTo(0, -c * (i % 2 ? 0.27 : 0.36)); x.lineTo(c * 0.028, -c * 0.11); x.lineTo(-c * 0.028, -c * 0.11); x.fill(); } x.restore(); ster(x, 0, 0, c * 0.17, '#fff0b8'); ster(x, 0, 0, c * 0.125, '#ffc53d');
    // tekst op de rand, leesbaar vanaf de voorkant: [hoek in graden vanaf voor, woorden]. Recht vooraan ligt de loper.
    x.font = `${c * 0.074}px Lilita, Impact, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#ffd76a'; const R = c * 0.875;
    for (const [gr, w] of [[-34, 'NOORDENVELD'], [37, 'WESTERKWARTIER'], [-91, 'NoWe PARTY!'], [91, 'NoWe PARTY!'], [-139, 'WESTERKWARTIER'], [139, 'NOORDENVELD']]) { const br = w.split('').map((q) => x.measureText(q).width + c * 0.006), som = br.reduce((a, q) => a + q, 0); let s = -som / 2; w.split('').forEach((q, n) => { const a = gr * P / 180 + (s + br[n] / 2) / R; s += br[n]; x.save(); x.rotate(-a); x.fillText(q, 0, R); x.restore(); }); }
    for (const gr of [0, 66, -66, 115, -115, 164, -164]) { const a = gr * P / 180; ster(x, Math.sin(a) * R, Math.cos(a) * R, 40, '#ffc53d'); }
    x.restore();
  })); t.anisotropy = 8; const v = new THREE.Mesh(new THREE.CircleGeometry(r, 72), new THREE.MeshStandardMaterial({ map: t, roughness: glans })); v.rotation.x = -P / 2; v.position.y = y; v.receiveShadow = true; v.userData.vloer = true; return v;
}

// ------------------------------------------------------------ licht
// Bewegende schijnwerpers met zichtbare bundels
const KEGEL = 'varying float vY; void main(){ vY = -position.y / 12.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', STRAAL = 'uniform vec3 k; uniform float st; varying float vY; void main(){ gl_FragColor = vec4(k * st * pow(1.0 - vY, 1.7), 1.0); }';
export class Bundels {
  constructor(scene, plekken, { kl = ['#ffc53d', '#ff5fb0', '#5fc8ff', '#b48aff'], sterk = 0.24, breed = 1.3 } = {}) {
    const g = new THREE.ConeGeometry(breed, 12, 20, 1, true).translate(0, -6, 0); this.sterk = sterk; this.t = 0; this.feest = 0;
    this.l = plekken.map((p, i) => { const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true, blending: THREE.AdditiveBlending, toneMapped: false, uniforms: { k: { value: new THREE.Color(kl[i % kl.length]) }, st: { value: sterk } }, vertexShader: KEGEL, fragmentShader: STRAAL })); m.position.set(...p); m.renderOrder = 5; m.userData.geenSpiegel = true; scene.add(m); return m; });
  }
  static lampen(b, plekken) { for (const [x, y, z] of plekken) { b.doos(0.34, 0.12, 0.34, '#17161b', { x, y: y + 0.42, z, r: 0.03, ...G }); for (const q of [-1, 1]) b.doos(0.05, 0.36, 0.14, '#17161b', { x: x + q * 0.24, y: y + 0.24, z, r: 0.02, ...G }); b.cil(0.2, 0.25, 0.42, '#22202a', { x, y: y + 0.1, z, ...G }); b.bol(0.2, '#fff8d8', { x, y: y - 0.08, z, sy: 0.5, seg: 12, laag: 'gloei' }); } }
  beweeg(dt) { this.t += dt; const t = this.t, f = this.feest ? 1.9 : 1; this.l.forEach((m, i) => { m.rotation.z = Math.sin(t * 0.7 * f + i * 1.1) * 0.5; m.rotation.x = -0.28 + Math.cos(t * 0.55 * f + i * 1.7) * 0.26; m.material.uniforms.st.value = this.sterk * (1 + 0.35 * Math.sin(t * 4 * f + i)) * (1 + (this.puls || 0) * 1.6) * (this.dicht ?? 1); }); }
}
// Vakwerkligger van a naar b (zelfde hoogte), met staanders tot de grond als staan > 0
export function ligger(b, x0, x1, y, z, { h = 0.5, staan = 0, k = '#c3cbdb' } = {}) {
  const n = Math.round(Math.abs(x1 - x0) / 0.62), st = (x1 - x0) / n; for (const dy of [0, h]) for (const dz of [-0.2, 0.2]) b.cil(0.045, 0.045, Math.abs(x1 - x0), k, { x: (x0 + x1) / 2, y: y + dy, z: z + dz, rz: P / 2, seg: 8, ...M }); for (let i = 0; i < n; i++) for (const dz of [-0.2, 0.2]) b.tussen(V(x0 + i * st, y + (i % 2 ? h : 0), z + dz), V(x0 + (i + 1) * st, y + (i % 2 ? 0 : h), z + dz), 0.022, k, { seg: 5, ...M });
  if (staan) for (const x of [x0, x1]) { for (const dx of [-0.2, 0.2]) for (const dz of [-0.2, 0.2]) b.cil(0.045, 0.045, staan, k, { x: x + dx, y: y + h - staan / 2, z: z + dz, seg: 8, ...M }); const q = Math.round(staan / 0.6); for (let i = 0; i < q; i++) { const y0 = y + h - staan + i * staan / q; for (const dz of [-0.2, 0.2]) b.tussen(V(x + (i % 2 ? 0.2 : -0.2), y0, z + dz), V(x + (i % 2 ? -0.2 : 0.2), y0 + staan / q, z + dz), 0.022, k, { seg: 5, ...M }); } b.doos(0.8, 0.12, 0.8, '#2a2d36', { x, y: y + h - staan + 0.06, z, r: 0.03, ...G }); }
}
// Grote vuurpijl om iemand op vast te binden. De voet staat op y = 0; geeft de plek van de lont.
export function vuurpijl(b, { x = 0, y = 0, z = 0, h = 4.4, r = 0.42, k = '#e0263c', k2 = '#fff4dc' } = {}) {
  const n = 5, l = h * 0.62, y0 = y + h * 0.2; b.cil(0.07, 0.07, h * 0.5, '#8a5a30', { x: x + r + 0.05, y: y + h * 0.18, z }); for (let i = 0; i < n; i++) b.cil(r, r, l / n, i % 2 ? k2 : k, { x, y: y0 + (i + 0.5) * l / n, z, seg: 26, ...G }); b.cil(r * 1.08, r * 1.08, 0.1, GOUD, { x, y: y0 + l, z, seg: 26, ...M }); b.cil(r * 1.08, r * 1.08, 0.1, GOUD, { x, y: y0, z, seg: 26, ...M }); b.cil(0.02, r * 1.2, h * 0.24, k, { x, y: y0 + l + h * 0.12 + 0.04, z, seg: 26, ...G }); b.bol(0.09, GOUD, { x, y: y0 + l + h * 0.24 + 0.08, z, ...M });
  for (let i = 0; i < 3; i++) { const a = i * TAU / 3 + P / 6, f = new THREE.Shape(); f.moveTo(0, 0); f.lineTo(0.5, -0.32); f.lineTo(0.5, 0.1); f.lineTo(0, 0.86); f.closePath(); b.vorm(f, 0.05, GOUD, { x: x + Math.cos(a) * r * 0.96, y: y0 + 0.06, z: z - Math.sin(a) * r * 0.96, ry: a, r: 0.015, ...G }); } b.cil(r * 0.45, r * 0.7, 0.16, '#3a3f4a', { x, y: y0 - 0.1, z, ...M }); return V(x, y0 - 0.2, z);
}
// Smalle hangende banier
export function banier(tekst, { b = 1.1, h = 4.2, k = '#0b4ea2', k2 = GOUD } = {}) {
  const t = textuur(doek(256, 976, (x, w, H) => { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, tintCss(k, 0.12)); g.addColorStop(1, k); x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.lineTo(w, 0); x.lineTo(w, H - 110); x.lineTo(w / 2, H); x.lineTo(0, H - 110); x.fill(); x.strokeStyle = k2; x.lineWidth = 12; x.beginPath(); x.moveTo(14, 12); x.lineTo(w - 14, 12); x.lineTo(w - 14, H - 122); x.lineTo(w / 2, H - 22); x.lineTo(14, H - 122); x.closePath(); x.stroke(); ster(x, w / 2, 120, 70, k2); x.font = '150px Lilita, Impact, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff4dc'; tekst.split('').forEach((q, i, l) => x.fillText(q, w / 2, 275 + (i + 0.35) * 500 / l.length)); ster(x, w / 2, H - 170, 40, k2); }));
  const pg = new THREE.PlaneGeometry(b, h, 6, 14), p = pg.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 5.2) * 0.035 + Math.sin(p.getY(i) * 1.7) * 0.05); pg.computeVertexNormals(); const m = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.9, alphaTest: 0.5 })); m.castShadow = true; return m;
}
const tintCss = (k, f) => `#${new THREE.Color(tint(k, f)).getHexString()}`;
