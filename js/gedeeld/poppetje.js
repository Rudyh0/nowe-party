// Het 3D-poppetje: bouwen uit de gekozen onderdelen, bewegen, gezichtsuitdrukkingen en dansjes.
import { THREE, Bouwer, bouw, KLEUR, tint, kleur, klem, meng, doek, textuur, vlekSchaduw, ster, MAT, ruimOp, TAU } from './hulp.js';
import { HUID, HAARKLEUR, STOFKLEUR, objectInfo } from './onderdelen.js';
import { HANDDING, VRIEND, fatbike, maakSchlagerVlag } from './spullen.js';
import { tekenGezicht } from './gezicht.js';
import { Gewicht, Lappenpop } from './lappenpop.js';

const HR = 0.37;            // straal van het hoofd
const HY = 0.36;            // midden van het hoofd boven de nek

// ---------------------------------------------------------------- kleding (canvas voor de romp)

const wis = (x, w, h, k) => { x.fillStyle = k; x.fillRect(0, 0, w, h); };
const css = (k) => '#' + kleur(k).getHexString();
const TOPS = {
  tshirt: { mouw: 'kort', teken(x, w, h, k) { wis(x, w, h, k); ster(x, w / 2, h * 0.42, 34, css(tint(k, 0.65))); x.fillStyle = css(tint(k, -0.2)); x.fillRect(0, h - 12, w, 12); } },
  kersttrui: {
    mouw: 'lang', boord: 1, teken(x, w, h, k) {
      wis(x, w, h, k); const wit = '#fff8ea', gr = '#1c7a45';
      x.strokeStyle = wit; x.lineWidth = 9; for (const y of [h * 0.13, h * 0.9]) { x.beginPath(); for (let i = 0; i <= 32; i++) x[i ? 'lineTo' : 'moveTo'](i * w / 32, y + (i % 2 ? 9 : -9)); x.stroke(); }
      x.fillStyle = wit; for (let i = 0; i < 24; i++) { x.fillRect(i * w / 24 + 6, h * 0.24, 9, 9); x.fillRect(i * w / 24 + 6, h * 0.77, 9, 9); }
      x.fillStyle = gr; for (const [y, b] of [[0.33, 26], [0.43, 38], [0.54, 50]]) { x.beginPath(); x.moveTo(w / 2, h * y - 20); x.lineTo(w / 2 + b, h * y + 26); x.lineTo(w / 2 - b, h * y + 26); x.fill(); }
      x.fillStyle = '#7a4a2c'; x.fillRect(w / 2 - 8, h * 0.64, 16, 18); ster(x, w / 2, h * 0.27, 14, '#ffd23f');
      ['#ffd23f', '#ff5fa2', '#4fc3ff', '#ffd23f', '#fff'].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(w / 2 + [-14, 12, -24, 24, 2][i], h * [0.42, 0.44, 0.6, 0.6, 0.55][i], 6, 0, TAU); x.fill(); });
      for (const s of [-1, 1]) { x.fillStyle = wit; x.font = '44px sans-serif'; x.textAlign = 'center'; for (const q of [86, 160]) { x.save(); x.translate(w / 2 + s * q, h * 0.5); x.strokeStyle = wit; x.lineWidth = 5; for (let i = 0; i < 3; i++) { x.rotate(Math.PI / 3); x.beginPath(); x.moveTo(-17, 0); x.lineTo(17, 0); x.stroke(); } x.restore(); } }
    },
  },
  hoodie: { mouw: 'lang', boord: 1, extra(b, k) { b.ring(0.125, 0.055, k, { y: 0.455, rx: Math.PI / 2 - 0.25, z: -0.02 }); b.bol(0.13, tint(k, -0.12), { y: 0.42, z: -0.14, sy: 1.1, sz: 0.6 }); }, teken(x, w, h, k) { wis(x, w, h, k); x.fillStyle = css(tint(k, -0.16)); x.beginPath(); x.moveTo(w / 2 - 62, h * 0.94); x.lineTo(w / 2 - 42, h * 0.62); x.lineTo(w / 2 + 42, h * 0.62); x.lineTo(w / 2 + 62, h * 0.94); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 6; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(w / 2 + s * 18, 10); x.lineTo(w / 2 + s * 21, h * 0.36); x.stroke(); } x.fillStyle = '#fff'; x.font = '34px Lilita, Impact'; x.textAlign = 'center'; x.fillText('MOI', w / 2, h * 0.56); } },
  smoking: { mouw: 'lang', mouwKleur: () => '#20202a', manchet: '#fff', extra(b, k) { for (const s of [-1, 1]) b.kegel(0.036, 0.07, k, { x: s * 0.032, y: 0.425, z: 0.125, rz: s * Math.PI / 2, laag: 'glans' }); b.bol(0.017, k, { y: 0.425, z: 0.13, laag: 'glans' }); }, teken(x, w, h, k) { wis(x, w, h, '#20202a'); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(w / 2 - 44, 0); x.lineTo(w / 2 + 44, 0); x.lineTo(w / 2, h * 0.72); x.fill(); x.fillStyle = '#3a3a48'; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(w / 2 + s * 46, 0); x.lineTo(w / 2 + s * 74, h * 0.2); x.lineTo(w / 2 + s * 3, h * 0.76); x.lineTo(w / 2, h * 0.7); x.fill(); } x.fillStyle = '#15151c'; for (const y of [0.3, 0.42, 0.54]) { x.beginPath(); x.arc(w / 2, h * y, 5, 0, TAU); x.fill(); } x.fillStyle = css(k); x.beginPath(); x.moveTo(w / 2 + 64, h * 0.38); x.lineTo(w / 2 + 92, h * 0.38); x.lineTo(w / 2 + 84, h * 0.28); x.lineTo(w / 2 + 76, h * 0.34); x.lineTo(w / 2 + 68, h * 0.27); x.fill(); } },
  glitter: { mouw: 'geen', teken(x, w, h, k) { wis(x, w, h, css(tint(k, -0.12))); for (let i = 0; i < 1500; i++) { const a = (i * 73.13) % w, b = (i * 41.77 + (i * i) % 17) % h; x.fillStyle = ['#fff', css(tint(k, 0.5)), css(k), css(tint(k, -0.35))][i % 4]; x.globalAlpha = 0.85; x.beginPath(); x.arc(a, b, 3 + i % 3, 0, TAU); x.fill(); } x.globalAlpha = 1; } },
  leer: { mouw: 'lang', laag: 'glans', mouwKleur: () => '#2a2226', extra(b) { for (const s of [-1, 1]) b.doos(0.09, 0.11, 0.03, '#352b30', { x: s * 0.075, y: 0.425, z: 0.1, rz: s * 0.5, rx: -0.35, laag: 'glans' }); }, teken(x, w, h, k) { wis(x, w, h, '#2a2226'); x.fillStyle = css(k); x.beginPath(); x.moveTo(w / 2 - 36, 0); x.lineTo(w / 2 + 36, 0); x.lineTo(w / 2 + 14, h); x.lineTo(w / 2 - 22, h); x.fill(); x.strokeStyle = '#c9ced6'; x.lineWidth = 6; x.setLineDash([5, 4]); x.beginPath(); x.moveTo(w / 2 + 37, 0); x.lineTo(w / 2 + 15, h); x.moveTo(w / 2 - 37, 0); x.lineTo(w / 2 - 23, h); x.moveTo(w / 2 + 62, h * 0.6); x.lineTo(w / 2 + 104, h * 0.54); x.moveTo(w / 2 - 62, h * 0.6); x.lineTo(w / 2 - 104, h * 0.54); x.stroke(); x.setLineDash([]); } },
  hawai: { mouw: 'kort', extra(b, k) { for (const s of [-1, 1]) b.doos(0.08, 0.08, 0.02, k, { x: s * 0.06, y: 0.445, z: 0.095, rz: s * 0.6, rx: -0.5 }); }, teken(x, w, h, k) { wis(x, w, h, k); for (let i = 0; i < 26; i++) { const a = (i * 97) % w, b = (i * 61 + 20) % h; x.save(); x.translate(a, b); x.rotate(i); if (i % 2) { x.fillStyle = ['#fff', '#ffe066', '#ff9ecb'][i % 3]; for (let j = 0; j < 5; j++) { x.rotate(TAU / 5); x.beginPath(); x.ellipse(0, 13, 8, 13, 0, 0, TAU); x.fill(); } x.fillStyle = '#ffb400'; x.beginPath(); x.arc(0, 0, 6, 0, TAU); x.fill(); } else { x.strokeStyle = '#137a4b'; x.lineWidth = 6; for (let j = -2; j <= 2; j++) { x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(j * 10, -16, j * 17, -23 + Math.abs(j) * 6); x.stroke(); } } x.restore(); } x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(w / 2 - 2, 0, 4, h); x.fillStyle = '#fff'; for (const y of [0.2, 0.42, 0.64, 0.86]) { x.beginPath(); x.arc(w / 2, h * y, 6, 0, TAU); x.fill(); } } },
  boerenkiel: { mouw: 'lang', mouwKleur: () => '#2b4f8f', extra(b) { b.ring(0.115, 0.036, KLEUR.rood, { y: 0.45, rx: Math.PI / 2 - 0.1 }); b.kegel(0.065, 0.13, KLEUR.rood, { y: 0.38, z: 0.145, rx: Math.PI - 0.25, sz: 0.4 }); }, teken(x, w, h) { wis(x, w, h, '#2b4f8f'); x.strokeStyle = 'rgba(255,255,255,.22)'; x.lineWidth = 2; for (let i = 0; i < w; i += 12) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } x.fillStyle = '#dfe6f2'; for (const y of [0.35, 0.55, 0.75]) { x.beginPath(); x.arc(w / 2, h * y, 7, 0, TAU); x.fill(); } } },
  groningen: { mouw: 'kort', mouwKleur: () => '#ffffff', teken(x, w, h) { wis(x, w, h, '#fff'); x.fillStyle = '#009a44'; x.fillRect(0, h * 0.34, w, h * 0.34); x.fillStyle = '#fff'; x.font = '50px Lilita, Impact'; x.textAlign = 'center'; x.fillText('STAD', w / 2, h * 0.585); x.fillStyle = '#009a44'; x.fillRect(0, h - 14, w, 14); } },
  drenthe: { mouw: 'kort', mouwKleur: () => '#d8232f', teken(x, w, h) { wis(x, w, h, '#fff'); x.fillStyle = '#d8232f'; x.fillRect(0, h * 0.1, w, h * 0.11); x.fillRect(0, h * 0.8, w, h * 0.11); x.fillStyle = '#17161b'; x.fillRect(w / 2 - 24, h * 0.36, 48, h * 0.38); for (const i of [-1, 0, 1]) x.fillRect(w / 2 + i * 19 - 7, h * 0.29, 14, 24); x.fillStyle = '#fff'; x.fillRect(w / 2 - 7, h * 0.58, 14, h * 0.16); for (const s of [-1, 1]) for (const [a, b] of [[48, 0.35], [68, 0.5], [48, 0.65]]) ster(x, w / 2 + s * a, h * b, 12, '#d8232f'); } },
  trainingsjas: { mouw: 'lang', boord: 1, streep: '#fff', extra(b, k) { b.ring(0.1, 0.034, k, { y: 0.47, rx: Math.PI / 2 }); }, teken(x, w, h, k) { wis(x, w, h, k); x.fillStyle = '#fff'; x.fillRect(0, h * 0.26, w, 12); x.fillRect(0, h * 0.35, w, 12); x.fillStyle = css(k); x.fillRect(w / 2 - 6, 0, 12, h); x.strokeStyle = '#e8e8e8'; x.lineWidth = 5; x.setLineDash([5, 4]); x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.stroke(); x.setLineDash([]); x.fillStyle = css(tint(k, -0.25)); x.fillRect(0, h - 16, w, 16); } },
  santa: { mouw: 'lang', manchet: '#fff', dikManchet: 1, mouwKleur: () => KLEUR.rood, extra(b) { b.ring(0.12, 0.045, '#fff', { y: 0.45, rx: Math.PI / 2 }); }, teken(x, w, h) { wis(x, w, h, KLEUR.rood); x.fillStyle = '#fff'; x.fillRect(w / 2 - 17, 0, 34, h); x.fillRect(0, h - 30, w, 30); x.fillStyle = '#1c1b22'; x.fillRect(0, h * 0.62, w, 36); x.fillStyle = '#ffc53d'; x.fillRect(w / 2 - 28, h * 0.6, 56, 48); x.fillStyle = '#1c1b22'; x.fillRect(w / 2 - 15, h * 0.6 + 12, 30, 24); } },
  badjas: { mouw: 'lang', manchet: 1, rok: 1, extra(b, k) { b.ring(0.115, 0.044, tint(k, 0.25), { y: 0.45, rx: Math.PI / 2 - 0.15 }); }, teken(x, w, h, k, huid) { wis(x, w, h, k); x.fillStyle = huid; x.beginPath(); x.moveTo(w / 2 - 34, 0); x.lineTo(w / 2 + 34, 0); x.lineTo(w / 2, h * 0.42); x.fill(); x.strokeStyle = css(tint(k, 0.25)); x.lineWidth = 24; x.beginPath(); x.moveTo(w / 2 + 44, 0); x.lineTo(w / 2 - 14, h * 0.62); x.lineTo(w / 2 - 14, h); x.moveTo(w / 2 - 44, 0); x.lineTo(w / 2, h * 0.42); x.stroke(); x.fillStyle = css(tint(k, -0.2)); x.fillRect(0, h * 0.62, w, 26); x.fillRect(w / 2 - 34, h * 0.62, 14, 84); } },
};
// Alleen voor figuranten op de vakantie-eilanden (niet te kiezen op je telefoon)
TOPS.bloot = { mouw: 'geen', teken(x, w, h, k, huid) { wis(x, w, h, huid); x.fillStyle = css(tint(huid, -0.28)); for (const s of [-1, 1]) { x.beginPath(); x.arc(w / 2 + s * 50, h * 0.36, 8, 0, TAU); x.fill(); } x.beginPath(); x.ellipse(w / 2, h * 0.74, 4, 7, 0, 0, TAU); x.fill(); } };
TOPS.bikini = { mouw: 'geen', teken(x, w, h, k, huid) { wis(x, w, h, huid); x.fillStyle = css(k); x.fillRect(0, h * 0.34, w, h * 0.13); x.fillStyle = css(tint(k, 0.5)); for (let i = 0; i < 22; i++) { x.beginPath(); x.arc((i + 0.5) * w / 22, h * 0.405, 5, 0, TAU); x.fill(); } } };
const BROEKEN = {
  jeans: (k) => ({ boven: '#3b62a8', onder: '#3b62a8', omslag: '#7f9fd4' }), kort: (k) => ({ boven: k, onder: null, half: k }), rok: (k) => ({ boven: k, onder: null, rok: k }),
  joggingbroek: (k) => ({ boven: k, onder: k, streep: '#fff', omslag: tint(k, -0.2) }), net: () => ({ boven: '#2c2c38', onder: '#2c2c38' }), glitter: (k) => ({ boven: k, onder: k, laag: 'glans', glitter: 1 }),
  pyjama: () => ({ boven: '#c81f38', onder: '#c81f38', stippen: '#fff' }), tutu: (k) => ({ boven: k, onder: '#ffd9ea', rok: k, tutu: 1 }), leer: () => ({ boven: '#231d22', onder: '#231d22', laag: 'glans' }),
  boxer: () => ({ boven: '#fff', onder: null, half: '#fff', stippen: '#ff3d6a' }),
};

function schoen(b, soort, k, huid, s) {
  const y = -0.265;
  switch (soort) {
    case 'klompen': b.bol(0.09, '#f2c14e', { y: y + 0.045, z: 0.045, sx: 0.85, sy: 0.72, sz: 1.5, laag: 'glans' }); b.kegel(0.045, 0.09, '#f2c14e', { y: y + 0.075, z: 0.18, rx: 1.0, laag: 'glans' }); b.bol(0.026, KLEUR.rood, { y: y + 0.1, z: 0.11, laag: 'glans' }); break;
    case 'cowboy': b.cil(0.082, 0.07, 0.17, '#8a4b22', { y: y + 0.15 }); b.doos(0.11, 0.08, 0.24, '#8a4b22', { y: y + 0.055, z: 0.05, r: 0.035 }); b.doos(0.07, 0.05, 0.07, '#4d2712', { y: y + 0.02, z: -0.045 }); b.kegel(0.05, 0.08, '#8a4b22', { y: y + 0.045, z: 0.19, rx: Math.PI / 2, sz: 0.7 }); b.ring(0.078, 0.01, KLEUR.goud, { y: y + 0.22, rx: Math.PI / 2, laag: 'metaal' }); break;
    case 'laarzen': b.cil(0.085, 0.078, 0.2, '#1f7a48', { y: y + 0.15, laag: 'glans' }); b.doos(0.13, 0.09, 0.24, '#1f7a48', { y: y + 0.05, z: 0.045, r: 0.04, laag: 'glans' }); b.doos(0.135, 0.03, 0.245, '#f2e3b0', { y: y + 0.015, z: 0.045, r: 0.012 }); break;
    case 'hakken': b.doos(0.085, 0.05, 0.17, KLEUR.rood, { y: y + 0.055, z: 0.055, rx: 0.3, r: 0.022, laag: 'glans' }); b.cil(0.017, 0.01, 0.095, KLEUR.rood, { y: y + 0.04, z: -0.045, laag: 'glans' }); b.bol(0.05, huid, { y: y + 0.085, z: 0.0 }); break;
    case 'net': b.doos(0.115, 0.08, 0.24, '#1c1b22', { y: y + 0.05, z: 0.045, r: 0.036, laag: 'glans' }); b.doos(0.12, 0.02, 0.245, '#3a2a22', { y: y + 0.012, z: 0.045, r: 0.008 }); break;
    case 'sloffen': b.bol(0.1, '#fdf3f7', { y: y + 0.055, z: 0.045, sx: 0.85, sy: 0.72, sz: 1.35 }); for (const e of [-1, 1]) b.bol(0.03, '#fdf3f7', { x: e * 0.035, y: y + 0.15, z: 0.02, sy: 2.1, rz: -e * 0.2 }); for (const e of [-1, 1]) b.bol(0.012, '#222', { x: e * 0.03, y: y + 0.08, z: 0.155 }); b.bol(0.014, '#ff7aa8', { y: y + 0.06, z: 0.175 }); break;
    case 'schaatsen': b.cil(0.075, 0.07, 0.13, '#f4f6fa', { y: y + 0.16 }); b.doos(0.105, 0.09, 0.2, '#f4f6fa', { y: y + 0.075, z: 0.035, r: 0.036 }); b.doos(0.014, 0.05, 0.3, '#c5cede', { y: y + 0.012, z: 0.045, r: 0.004, laag: 'metaal' }); b.ring(0.075, 0.018, KLEUR.rood, { y: y + 0.225, rx: Math.PI / 2 }); break;
    case 'bloot': b.bol(0.075, huid, { y: y + 0.045, z: 0.045, sx: 0.85, sy: 0.6, sz: 1.5 }); for (let i = 0; i < 4; i++) b.bol(0.018, huid, { x: s * (-0.035 + i * 0.024), y: y + 0.032, z: 0.145 - i * 0.008 }); break;
    default: b.doos(0.125, 0.085, 0.25, k, { y: y + 0.06, z: 0.045, r: 0.042 }); b.doos(0.13, 0.034, 0.26, '#fff', { y: y + 0.017, z: 0.045, r: 0.014 }); b.bol(0.035, '#fff', { y: y + 0.055, z: 0.155, sx: 1.4, sy: 0.7 }); for (let i = 0; i < 3; i++) b.doos(0.06, 0.012, 0.012, '#fff', { y: y + 0.1 - i * 0.004, z: 0.06 + i * 0.03, r: 0.004 });
  }
}

// ---------------------------------------------------------------- haar en hoofddeksels

function haar(b, id, k, onderHoed) {
  const d = tint(k, -0.18), l = tint(k, 0.14), R = HR;
  // onder een hoed: boven de rand plat tegen het hoofd, daaronder loopt het haar geleidelijk weer uit
  const pl = onderHoed ? (v) => { const y = v.y - HY; if (y > -0.3) { const r = Math.hypot(v.x, y, v.z), m = R * (1.03 + klem((0.06 - y) / 0.3, 0, 1) * 0.5); if (r > m) { const f = (m + (r - m) * 0.08) / r; v.x *= f; v.z *= f; v.y = HY + y * f; } } } : null;
  const o = (e) => ({ ...e, y: (e.y || 0) + HY, vervorm: pl });
  const kap = (t = 1.45, rx = -0.42, m = 1.055) => b.kap(R * m, t, k, o({ rx, onder: d }));
  const nek = () => b.bol(R * 0.98, d, o({ y: -0.03, z: -0.075, sx: 1.02, sy: 0.92, sz: 0.88 }));
  switch (id) {
    case 'kaal': break;
    case 'kaalmetrand': b.ring(R * 0.93, 0.05, k, o({ y: -0.01, z: -0.05, rx: Math.PI / 2 - 0.28, boog: Math.PI, ry: 0 })); b.bol(R * 0.9, k, o({ y: -0.09, z: -0.075, sy: 0.62, sx: 1.08, sz: 0.94 })); break;
    case 'kort': kap(1.35, -0.5); nek(); for (let i = -2; i <= 2; i++) b.bol(0.085, i % 2 ? l : k, o({ x: i * 0.1, y: 0.285 - Math.abs(i) * 0.022, z: 0.21 - Math.abs(i) * 0.02, sy: 0.72, rz: -0.3 })); break;
    case 'kuif': kap(1.35, -0.5); nek(); b.bol(0.17, k, o({ y: 0.37, z: 0.17, sx: 1.5, sy: 0.85, rx: -0.35, onder: d })); b.bol(0.12, l, o({ x: 0.08, y: 0.45, z: 0.2, sx: 1.4, sy: 0.7, rz: 0.2 })); break;
    case 'stekels': kap(1.3, -0.45); nek(); for (let i = 0; i < 18; i++) { const a = i * 2.4, q = Math.sqrt(i / 18) * 1.05; b.kegel(0.065, 0.19, i % 3 ? k : l, o({ x: Math.sin(a) * Math.sin(q) * R, y: Math.cos(q) * R + 0.03, z: Math.cos(a) * Math.sin(q) * R - 0.05, rz: -Math.sin(a) * q, rx: Math.cos(a) * q - 0.1, seg: 7 })); } break;
    case 'matje': kap(1.3, -0.5); nek(); for (let i = -2; i <= 2; i++) b.bol(0.09, i % 2 ? l : k, o({ x: i * 0.095, y: 0.3, z: 0.19, sy: 0.7 })); for (let i = -2; i <= 2; i++) b.staaf(0.062, 0.24, i % 2 ? k : d, o({ x: i * 0.098, y: -0.34, z: -0.25 + Math.abs(i) * 0.025, rx: 0.16, rz: i * 0.07 })); break;
    case 'lang': kap(1.5, -0.4, 1.07); nek(); for (const s of [-1, 1]) { b.staaf(0.095, 0.4, k, o({ x: s * 0.31, y: -0.18, z: -0.06, rz: s * 0.05, onder: d })); b.bol(0.15, k, o({ x: s * 0.17, y: 0.27, z: 0.19, sx: 1.25, sy: 0.6, rz: -s * 0.6 })); } b.bol(0.3, d, o({ y: -0.28, z: -0.17, sx: 1.02, sy: 1.05, sz: 0.55 })); break;
    case 'bob': kap(1.5, -0.4, 1.08); nek(); for (const s of [-1, 1]) b.bol(0.17, k, o({ x: s * 0.29, y: -0.1, z: -0.02, sx: 0.62, sy: 1.35, onder: d })); b.doos(0.5, 0.12, 0.09, k, o({ y: 0.225, z: 0.29, r: 0.044, rx: -0.35 })); break;
    case 'staart': kap(1.4, -0.48); nek(); b.bol(0.13, k, o({ x: 0.1, y: 0.27, z: 0.22, sx: 1.6, sy: 0.6, rz: -0.35 })); { const l_ = (e) => (onderHoed ? { ...e, y: e.y + HY - 0.26, z: e.z + 0.02 } : o(e)); b.bol(0.08, KLEUR.rood, l_({ y: 0.23, z: -0.36 })); b.bol(0.125, k, l_({ y: 0.17, z: -0.47, sy: 1.25 })); b.bol(0.1, d, l_({ y: -0.02, z: -0.52, sy: 1.7 })); b.kegel(0.075, 0.2, d, l_({ y: -0.22, z: -0.5, rx: Math.PI })); } break;
    case 'knotje': kap(1.4, -0.48); nek(); b.bol(0.145, k, o({ y: 0.44, z: -0.09, onder: d })); b.ring(0.09, 0.025, l, o({ y: 0.36, z: -0.08, rx: Math.PI / 2 })); b.bol(0.13, k, o({ x: -0.1, y: 0.27, z: 0.22, sx: 1.6, sy: 0.55, rz: 0.35 })); break;
    case 'krullen': nek(); for (let i = 0; i < 42; i++) { const a = i * 2.4, q = Math.sqrt(i / 42) * 1.95, z = Math.cos(a) * Math.sin(q); if (z > 0.45 && Math.cos(q) < 0.6) continue; b.bol(0.098, i % 3 ? k : i % 2 ? l : d, o({ x: Math.sin(a) * Math.sin(q) * R * 1.02, y: Math.cos(q) * R * 1.04 + 0.03, z: z * R - 0.04 })); } break;
    case 'afro': b.bol(R * 1.4, k, o({ y: 0.17, z: -0.13, sy: 0.95, sz: 0.92, onder: d })); for (let i = 0; i < 46; i++) { const a = i * 2.4, q = Math.acos(1 - 1.5 * (i + 0.5) / 46), z = Math.cos(a) * Math.sin(q); if (z > 0.62 && Math.cos(q) < 0.45) continue; b.bol(0.1, i % 2 ? k : l, o({ x: Math.sin(a) * Math.sin(q) * R * 1.33, y: 0.17 + Math.cos(q) * R * 1.27, z: -0.13 + z * R * 1.24 })); } break;
    case 'vlechten': kap(1.45, -0.45); nek(); b.doos(0.02, 0.02, 0.3, l, o({ y: 0.39, z: 0.02, r: 0.005 })); for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) b.bol(0.078 - i * 0.005, i % 2 ? d : k, o({ x: s * (0.35 + i * 0.012), y: -0.08 - i * 0.094, z: 0.02 + i * 0.01, sy: 0.85 })); b.bol(0.05, KLEUR.rood, o({ x: s * 0.4, y: -0.53, z: 0.06 })); b.bol(0.13, k, o({ x: s * 0.12, y: 0.29, z: 0.2, sx: 1.25, sy: 0.55, rz: -s * 0.45 })); } break;
    case 'hanenkam': b.kap(R * 1.015, 1.35, d, o({ rx: -0.5 })); for (let i = 0; i < 8; i++) { const q = -0.75 + i * 0.32; b.kegel(0.085, 0.3, i % 2 ? k : l, o({ y: Math.cos(q) * (R + 0.1), z: -Math.sin(q) * (R + 0.1), rx: -q, sx: 0.55, seg: 8 })); } break;
  }
}

function hoed(b, id, k) {
  const Y = HY, R = HR, w = '#fff';
  switch (id) {
    case 'kerstmuts': b.ring(R * 0.94, 0.07, w, { y: Y + 0.17, rx: Math.PI / 2 - 0.1 }); b.draai([[R * 0.97, 0], [R * 0.9, 0.14], [R * 0.6, 0.3], [R * 0.3, 0.42], [0, 0.47]], KLEUR.rood, { y: Y + 0.17, rx: -0.1 }); b.staaf(0.06, 0.14, KLEUR.rood, { x: 0.12, y: Y + 0.6, rz: 1.1 }); b.bol(0.085, w, { x: 0.25, y: Y + 0.53 }); break;
    case 'cowboy': b.draai([[0.34, -0.02], [0.345, 0], [0.318, 0.1], [0.27, 0.235], [0.2, 0.285], [0.12, 0.25], [0, 0.27]], '#a8652f', { y: Y + 0.2, sx: 1.04 }); b.draai([[0.29, 0], [0.42, -0.02], [0.56, 0.02], [0.57, 0.035], [0.42, 0.0], [0.29, 0.03]], '#a8652f', { y: Y + 0.2, sz: 0.92 }); for (const s of [-1, 1]) b.staaf(0.035, 0.42, '#8f5427', { x: s * 0.52, y: Y + 0.27, rx: Math.PI / 2 }); b.cil(0.336, 0.352, 0.06, '#e0263c', { y: Y + 0.24, open: true, sx: 1.04 }); b.vorm(sterVorm(0.05), 0.02, KLEUR.goud, { y: Y + 0.245, z: 0.35, laag: 'metaal' }); break;
    case 'gewei': b.ring(R * 1.04, 0.024, KLEUR.rood, { y: Y + 0.02, boog: Math.PI }); for (const s of [-1, 1]) { b.staaf(0.034, 0.24, '#8a5a34', { x: s * 0.19, y: Y + 0.5, rz: -s * 0.4 }); b.staaf(0.028, 0.13, '#8a5a34', { x: s * 0.31, y: Y + 0.57, rz: -s * 1.2 }); b.staaf(0.028, 0.12, '#8a5a34', { x: s * 0.19, y: Y + 0.68, rz: s * 0.35 }); b.bol(0.05, KLEUR.goud, { x: s * 0.36, y: Y + 0.5, laag: 'metaal' }); b.bol(0.08, '#a97446', { x: s * 0.3, y: Y + 0.32, sx: 1.4, sz: 0.5, rz: s * 0.4 }); } b.bol(0.06, '#ff2233', { y: Y - 0.035, z: R + 0.02, laag: 'gloei' }); break;
    case 'veren': b.ring(R * 0.98, 0.045, KLEUR.goud, { y: Y + 0.14, rx: Math.PI / 2 - 0.35, laag: 'metaal' }); for (let i = -4; i <= 4; i++) { const a = i * 0.27; for (let j = 0; j < 4; j++) b.bol(0.1 - j * 0.014, [KLEUR.rood, '#ff5b6e', '#ff8f9b', w][j], { x: Math.sin(a) * (0.42 + j * 0.115), y: Y + 0.1 + Math.cos(a) * (0.42 + j * 0.115), z: -0.02 - j * 0.03, sz: 0.4, rz: -a, sy: 1.25 }); } b.bol(0.065, '#4fd6ff', { y: Y + 0.3, z: 0.31, laag: 'glans' }); break;
    case 'kroon': b.cil(0.31, 0.29, 0.11, KLEUR.goud, { y: Y + 0.34, open: true, laag: 'metaal' }); b.cil(0.29, 0.29, 0.08, KLEUR.fluweel, { y: Y + 0.34 }); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; b.kegel(0.075, 0.17, KLEUR.goud, { x: Math.sin(a) * 0.3, y: Y + 0.46, z: Math.cos(a) * 0.3, laag: 'metaal', seg: 8 }); b.bol(0.032, ['#ff3355', '#3fa7ff', '#3fe07a'][i % 3], { x: Math.sin(a) * 0.305, y: Y + 0.56, z: Math.cos(a) * 0.305, laag: 'glans' }); } break;
    case 'viking': b.kap(R * 1.1, 1.38, '#9aa3b0', { y: Y + 0.03, laag: 'metaal' }); b.ring(R * 1.08, 0.036, KLEUR.goud, { y: Y + 0.08, rx: Math.PI / 2, laag: 'metaal' }); b.doos(0.06, 0.32, 0.03, KLEUR.goud, { y: Y + 0.24, z: 0.355, rx: -0.55, laag: 'metaal' }); for (const s of [-1, 1]) { b.cil(0.045, 0.085, 0.17, '#f3e9d2', { x: s * 0.44, y: Y + 0.18, rz: -s * 1.1 }); b.kegel(0.048, 0.2, '#f3e9d2', { x: s * 0.55, y: Y + 0.32, rz: -s * 0.22 }); } break;
    case 'hoge': b.cil(0.29, 0.27, 0.44, '#1c1b22', { y: Y + 0.5, laag: 'glans' }); b.cil(0.45, 0.45, 0.035, '#1c1b22', { y: Y + 0.28, laag: 'glans' }); b.cil(0.276, 0.274, 0.08, KLEUR.rood, { y: Y + 0.335, open: true }); break;
    case 'pet': b.kap(R * 1.09, 1.42, k, { y: Y + 0.03, rx: -0.1 }); b.doos(0.44, 0.03, 0.3, tint(k, -0.2), { y: Y + 0.13, z: 0.44, r: 0.014, rx: 0.12 }); b.bol(0.03, w, { y: Y + 0.44 }); b.doos(0.22, 0.13, 0.02, w, { y: Y + 0.24, z: 0.34, rx: -0.6, r: 0.01 }); b.vorm(sterVorm(0.045), 0.015, KLEUR.rood, { y: Y + 0.245, z: 0.355, rx: -0.6 }); break;
    case 'boerenpet': b.bol(R * 1.13, '#5b6472', { y: Y + 0.215, sy: 0.48, rx: 0.1, z: 0.015 }); b.doos(0.4, 0.03, 0.2, '#4a525f', { y: Y + 0.15, z: 0.38, r: 0.014, rx: 0.3 }); b.bol(0.03, '#4a525f', { y: Y + 0.415 }); break;
    case 'oorwarmers': b.ring(R * 1.1, 0.028, '#e9e4da', { y: Y, boog: Math.PI }); for (const s of [-1, 1]) { b.bol(0.13, KLEUR.roze, { x: s * 0.4, y: Y, sx: 0.65 }); b.bol(0.09, '#ffd0e4', { x: s * 0.46, y: Y, sx: 0.5 }); } break;
    case 'koksmuts': b.cil(0.31, 0.3, 0.2, w, { y: Y + 0.36 }); for (let i = 0; i < 7; i++) b.bol(0.155, i % 2 ? '#f1f1f4' : w, { x: Math.sin(i * TAU / 7) * 0.2, y: Y + 0.54, z: Math.cos(i * TAU / 7) * 0.2 }); b.bol(0.22, w, { y: Y + 0.58 }); break;
    case 'eierbal': b.bol(0.3, '#a9682c', { y: Y + 0.46, onder: '#7d451a' }); for (let i = 0; i < 40; i++) { const a = i * 2.4, h = 1 - 2 * (i + 0.5) / 40, r = Math.sqrt(1 - h * h); b.bol(0.03, i % 3 ? '#c98438' : '#8a4f1f', { x: Math.cos(a) * r * 0.29, y: Y + 0.46 + h * 0.29, z: Math.sin(a) * r * 0.29, seg: 6 }); } b.bol(0.16, '#fff8e8', { y: Y + 0.56, z: 0.18, sz: 0.4, rx: -0.5 }); b.bol(0.09, '#ffb52e', { y: Y + 0.575, z: 0.235, sz: 0.3, rx: -0.5, laag: 'glans' }); break;
    case 'bucket': b.draai([[0.33, 0.1], [0.5, 0.015], [0.515, 0.03], [0.395, 0.135], [0.372, 0.27], [0.33, 0.335], [0, 0.35]], k, { y: Y + 0.07, rx: -0.08, seg: 26 }); for (const [q, y] of [[0.452, 0.077], [0.386, 0.19]]) b.ring(q, 0.006, tint(k, -0.22), { y: Y + 0.075 + y, rx: P / 2 - 0.08 }); break;   // vissershoedje
    case 'prikhelm': {   // alleen in Ballonnen prikken: komt over elk kapsel heen in plaats van je eigen hoed
      b.kap(R * 1.12, 1.42, k, { y: Y + 0.03, laag: 'glans' }); b.ring(R * 1.115, 0.034, KLEUR.goud, { y: Y + 0.085, rx: Math.PI / 2, laag: 'metaal' }); b.cil(0.085, 0.115, 0.05, KLEUR.goud, { y: Y + R * 1.12 + 0.035, laag: 'metaal' }); b.kegel(0.07, 0.54, '#dfe6ee', { y: Y + R * 1.12 + 0.32, laag: 'metaal' });
      for (let i = 0; i < 7; i++) { const a = i * TAU / 7 + Math.PI / 7, q = 0.86, r = R * 1.12 + 0.11, n = new THREE.Vector3(Math.sin(a) * Math.sin(q), Math.cos(q), Math.cos(a) * Math.sin(q)), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n)); b.kegel(0.052, 0.26, '#dfe6ee', { x: n.x * r, y: Y + 0.03 + n.y * r, z: n.z * r, rx: e.x, ry: e.y, rz: e.z, laag: 'metaal' }); } break;
    }
    case 'feest': b.kegel(0.21, 0.42, k, { y: Y + 0.53 }); for (let i = 0; i < 4; i++) b.ring(0.18 - i * 0.045, 0.018, [KLEUR.goud, '#fff', '#4fc3ff', KLEUR.roze][i], { y: Y + 0.38 + i * 0.09, rx: Math.PI / 2 }); b.bol(0.07, KLEUR.goud, { y: Y + 0.76, laag: 'metaal' }); break;
  }
}
// een gewei, verenkroon of oorwarmers zit om een grote bos haar heen in plaats van erin te verdwijnen
const BOS = { afro: [1.36, 0.05, -0.1], krullen: [1.14, 0.03, -0.03] };
function ruimer(b, haar_, id) {
  const m = BOS[haar_]; if (!m || !['gewei', 'veren', 'oorwarmers'].includes(id)) return b;
  const vervorm = (v) => { if (v.y - HY < 0.05 && Math.abs(v.x) < 0.13 && v.z > 0) return; v.x *= m[0]; v.y = HY + (v.y - HY) * m[0] + m[1]; v.z = v.z * m[0] + m[2]; };   // het rode neusje blijft op de neus
  return new Proxy(b, { get: (o, n) => typeof o[n] === 'function' ? (...a) => { const w = a.at(-1); return o[n](...(w && w.constructor === Object ? [...a.slice(0, -1), { ...w, vervorm }] : [...a, { vervorm }])); } : o[n] });
}
const DEKT_HAAR = new Set(['kerstmuts', 'cowboy', 'viking', 'hoge', 'pet', 'boerenpet', 'koksmuts', 'eierbal', 'feest', 'kroon', 'prikhelm', 'bucket']);
export function sterVorm(r) { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } return s; }

let _gezichtGeo = null;
function gezichtGeo() {
  if (!_gezichtGeo) { const a = 1.0; _gezichtGeo = new THREE.SphereGeometry(HR * 1.012, 26, 22, Math.PI / 2 - a, a * 2, 0.72, 1.72); _gezichtGeo.userData.gedeeld = true; }
  return _gezichtGeo;
}

// ---------------------------------------------------------------- dansjes: p = pose (gewrichten), t = tijd, b = maat (2 tellen per seconde)

const S = Math.sin, C = Math.cos, P = Math.PI;
const maat = (t) => t * 2;                      // 120 bpm
const tik = (b) => { const f = b % 1; return f < 0.35 ? f / 0.35 : 1; };   // snel naar een houding en even vasthouden
export const DANS = {
  zwaai(p, t) { p.aR = [0, 0, -2.6 + S(t * 9) * 0.35]; p.eR = [0, 0, -0.2 + S(t * 9) * 0.3]; p.hoofd = [0, 0, S(t * 4.5) * 0.12]; p.romp = [0, 0, S(t * 4.5) * 0.06]; p.y = Math.abs(S(t * 4.5)) * 0.03; },
  juich(p, t) { const j = Math.abs(S(t * 6.3)); p.y = j * 0.26; p.aL = [0, 0, 2.7 - j * 0.3]; p.aR = [0, 0, -2.7 + j * 0.3]; p.kL = [j * 0.9, 0, 0]; p.kR = [j * 0.9, 0, 0]; p.bL = [-j * 0.4, 0, 0]; p.bR = [-j * 0.4, 0, 0]; p.hoofd = [-0.25, 0, S(t * 6) * 0.1]; },
  stuiter(p, t) {   // benen om en om opzij, armen pompen
    const b = maat(t) * 1.15, k = S(b * P), s = Math.abs(S(b * P)); p.y = s * 0.12; p.bL = [0, 0, Math.max(0, k) * 0.75]; p.bR = [0, 0, -Math.max(0, -k) * 0.75]; p.kL = [0.15, 0, 0]; p.kR = [0.15, 0, 0];
    p.aL = [-1.1 - k * 0.7, 0, 0.35]; p.aR = [-1.1 + k * 0.7, 0, -0.35]; p.eL = [-1.5, 0, 0]; p.eR = [-1.5, 0, 0]; p.romp = [0.08, 0, -k * 0.16]; p.hoofd = [S(b * P * 2) * 0.12, 0, k * 0.12];
  },
  heupen(p, t) { const b = maat(t), h = S(b * P); p.lijf = [0, h * 0.25, h * 0.2]; p.x = -h * 0.09; p.romp = [0, -h * 0.3, -h * 0.34]; p.hoofd = [0, h * 0.12, h * 0.18]; p.aL = [0.1, 0, 0.75 + h * 0.18]; p.eL = [0, 0, -1.7]; p.aR = [-0.3, 0, -2.5 - h * 0.3]; p.eR = [0, 0, 0.5 + S(b * P * 2) * 0.35]; p.bL = [0, 0, 0.12 - h * 0.18]; p.bR = [0, 0, -0.12 - h * 0.18]; p.kL = [Math.max(0, h) * 0.4, 0, 0]; p.kR = [Math.max(0, -h) * 0.4, 0, 0]; },
  robot(p, t) { const n = Math.floor(maat(t)) % 8, H = [[0, 1.5, -1.5, -0.4], [0.5, 1.5, 0, -0.4], [0.5, 0, -1.5, 0.4], [-0.5, 0.4, -1.5, 0.4], [-0.5, 1.5, -1.5, 0], [0, 2.4, -0.3, 0.35], [0, 0.3, -2.4, -0.35], [0.4, 1.5, -1.5, 0]][n], g = S(t * 60) * 0.012; p.romp = [0, H[0], g]; p.hoofd = [g, -H[0] + H[3], 0]; p.aL = [0, 0, H[1]]; p.aR = [0, 0, H[2]]; p.eL = [n % 2 ? -1.55 : 0, 0, n % 2 ? 0 : 1.5]; p.eR = [n % 2 ? 0 : -1.55, 0, n % 2 ? -1.5 : 0]; p.y = n % 2 ? -0.05 : 0; p.kL = [n % 2 ? 0.4 : 0, 0, 0]; p.bL = [n % 2 ? -0.35 : 0, 0, 0]; p.kR = p.kL; p.bR = p.bL; p.hard = 1; },
  lasso(p, t) { const b = maat(t); p.aR = [S(b * TAU) * 0.35, 0, -2.75 + C(b * TAU) * 0.35]; p.eR = [S(b * TAU) * 0.4, 0, C(b * TAU) * 0.4]; p.aL = [0.1, 0, 0.8]; p.eL = [0, 0, -1.75]; const g = b * P; p.y = Math.abs(S(g)) * 0.13; p.bL = [-Math.max(0, S(g)) * 0.9, 0, 0.12]; p.kL = [Math.max(0, S(g)) * 1.1, 0, 0]; p.bR = [-Math.max(0, -S(g)) * 0.9, 0, -0.12]; p.kR = [Math.max(0, -S(g)) * 1.1, 0, 0]; p.ry = t * 1.2; p.hoofd = [-0.1, 0, S(g) * 0.12]; },
  trekker(p, t) {   // stuur vasthouden, hobbelen, af en toe de claxon
    const b = maat(t), st = S(b * P * 0.5); p.y = -0.13 + Math.abs(S(t * 15)) * 0.03; p.bL = [-0.75, 0, 0.3]; p.bR = [-0.75, 0, -0.3]; p.kL = [1.0, 0, 0]; p.kR = [1.0, 0, 0]; p.aL = [-1.2 - st * 0.3, 0, 0.12]; p.aR = [-1.2 + st * 0.3, 0, -0.12]; p.eL = [-0.5, 0, 0]; p.eR = [-0.5, 0, 0]; if (Math.floor(b) % 8 >= 6) { p.aR = [0, 0, -2.7]; p.eR = [0, 0, S(b * P) * 0.5]; } p.romp = [0.12, 0, st * 0.14]; p.hoofd = [S(t * 15) * 0.04, st * 0.3, 0];
  },
  molen(p, t) { const b = maat(t) * P * 0.9; p.aL = [-b, 0, 0.25]; p.aR = [-b + P, 0, -0.25]; p.y = Math.abs(S(b)) * 0.06; p.romp = [0.05, S(b) * 0.35, 0]; p.hoofd = [0, -S(b) * 0.25, 0]; p.bL = [S(b) * 0.3, 0, 0.08]; p.bR = [-S(b) * 0.3, 0, -0.08]; p.kL = [0.2, 0, 0]; p.kR = [0.2, 0, 0]; p.hard = 1; },
  schaats(p, t) { const b = maat(t) * P * 0.6, s = S(b); p.x = s * 0.2; p.y = -0.12; p.romp = [0.75, s * 0.2, 0]; p.hoofd = [-0.55, 0, 0]; p.bL = [Math.max(0, -s) * 0.5 - 0.5, 0, Math.max(0, -s) * 0.75]; p.bR = [Math.max(0, s) * 0.5 - 0.5, 0, -Math.max(0, s) * 0.75]; p.kL = [0.7 - Math.max(0, -s) * 0.5, 0, 0]; p.kR = [0.7 - Math.max(0, s) * 0.5, 0, 0]; p.aL = [-s * 1.2 + 0.4, 0, 0.2]; p.aR = [s * 1.2 + 0.4, 0, -0.2]; },
  telefoondans(p, t) {   // kort loopje in acht tellen, zoals op je telefoonfilmpjes
    const b = maat(t) * 1.1, n = Math.floor(b) % 8, f = tik(b), h = S(b * P); p.y = -0.03 + Math.abs(h) * 0.04; p.lijf = [0, 0, h * 0.12]; p.kL = [0.25, 0, 0]; p.kR = [0.25, 0, 0]; p.bL = [-0.12, 0, 0.12]; p.bR = [-0.12, 0, -0.12];
    if (n < 2) { const s = n ? 1 : -1; p.aL = [-1.45, 0, 0.2 + s * 0.55 * f]; p.aR = [-1.45, 0, -0.2 + s * 0.55 * f]; p.eL = [-0.4, 0, 0]; p.eR = [-0.4, 0, 0]; p.romp = [0, s * 0.25, 0]; }
    else if (n < 4) { p.aL = [-0.9, 0, 0.6]; p.aR = [-0.9, 0, -0.6]; p.eL = [-1.9, 0, -0.5]; p.eR = [-1.9, 0, 0.5]; p.romp = [n === 3 ? 0.18 : -0.06, 0, 0]; }
    else if (n < 6) { const l = n === 4; p.aL = l ? [0, 0, 2.6] : [0, 0, 0.6]; p.aR = l ? [0, 0, -0.6] : [0, 0, -2.6]; p.eL = l ? [0, 0, 0] : [0, 0, -1.7]; p.eR = l ? [0, 0, 1.7] : [0, 0, 0]; p.romp = [0, 0, l ? -0.18 : 0.18]; }
    else { const w = S(b * TAU) * 0.35; p.aL = [-0.5, 0, 0.9]; p.aR = [-0.5, 0, -0.9]; p.eL = [-1.3 + w, 0, 0]; p.eR = [-1.3 - w, 0, 0]; if (n === 7) p.ry = f * TAU; }
    p.hoofd = [S(b * TAU) * 0.08, 0, -h * 0.15];
  },
  schouders(p, t) { const b = maat(t), s = S(b * P); p.romp = [0, 0, s * 0.13]; p.aL = [0.15, 0, 0.35 + Math.max(0, s) * 0.45]; p.aR = [0.15, 0, -0.35 - Math.max(0, -s) * 0.45]; p.eL = [-0.7, 0, -0.5]; p.eR = [-0.7, 0, 0.5]; p.x = s * 0.05; p.y = -0.02 - Math.abs(C(b * P)) * 0.03; p.kL = [0.18 + Math.max(0, s) * 0.2, 0, 0]; p.kR = [0.18 + Math.max(0, -s) * 0.2, 0, 0]; p.bL = [-0.1, 0, 0.1]; p.bR = [-0.1, 0, -0.1]; p.hoofd = [0.05, s * 0.25, -s * 0.1]; },
  schlager(p, t) {  // met twee handen de vlag boven het hoofd heen en weer zwaaien
    const b = maat(t) * 0.75, s = S(b * P); p.aL = [-2.55, 0, -0.28 + s * 0.42]; p.aR = [-2.55, 0, 0.28 + s * 0.42]; p.eL = [-0.25, 0, 0]; p.eR = [-0.25, 0, 0]; p.romp = [0, 0, s * 0.2]; p.lijf = [0, 0, -s * 0.06]; p.x = -s * 0.12; p.hoofd = [-0.12, 0, s * 0.15]; p.y = Math.abs(C(b * P)) * 0.05; p.bL = [0, 0, 0.12]; p.bR = [0, 0, -0.12]; },
};

const HOUDING = {
  staan(p, t) { const a = S(t * 2.2); p.y = -0.008 + a * 0.008; p.aL = [0.04, 0, 0.17 + a * 0.02]; p.aR = [0.04, 0, -0.17 - a * 0.02]; p.eL = [-0.18, 0, 0]; p.eR = [-0.18, 0, 0]; p.hoofd = [0, S(t * 0.7) * 0.16, S(t * 0.9) * 0.03]; },
  lopen(p, t, z) { const v = klem(z.snelheid, 0.3, 2.2), f = z.stap, s = S(f), q = klem(v, 0.4, 1.3); p.y = Math.abs(C(f)) * 0.055 * q - 0.02; p.bL = [-s * 0.85 * q, 0, 0]; p.bR = [s * 0.85 * q, 0, 0]; p.kL = [Math.max(0, C(f)) * 1.0 * q + 0.1, 0, 0]; p.kR = [Math.max(0, -C(f)) * 1.0 * q + 0.1, 0, 0]; p.aL = [s * 0.85 * q, 0, 0.16]; p.aR = [-s * 0.85 * q, 0, -0.16]; p.eL = [-0.55 * q, 0, 0]; p.eR = [-0.55 * q, 0, 0]; p.romp = [0.09 * q, s * 0.1, 0]; p.hoofd = [-0.05, -s * 0.08, 0]; },
  spring(p) { p.aL = [-0.3, 0, 2.5]; p.aR = [-0.3, 0, -2.5]; p.bL = [-0.75, 0, 0]; p.kL = [1.2, 0, 0]; p.bR = [0.15, 0, 0]; p.kR = [0.55, 0, 0]; p.hoofd = [-0.3, 0, 0]; },
  hurk(p) { p.y = -0.16; p.bL = [-0.95, 0, 0.1]; p.bR = [-0.95, 0, -0.1]; p.kL = [1.5, 0, 0]; p.kR = [1.5, 0, 0]; p.romp = [0.3, 0, 0]; p.aL = [0.7, 0, 0.2]; p.aR = [0.7, 0, -0.2]; p.hoofd = [-0.3, 0, 0]; },
  juich: DANS.juich,
  hang(p, t, z) { const k = z.zwaai || 0; p.aL = [-1.75, 0, -0.12]; p.aR = [-1.95, 0, 0.12]; p.eL = [-0.45, 0, -0.25]; p.eR = [-0.35, 0, 0.25]; p.bL = [k * 0.95 - 0.55, 0, 0.04]; p.bR = [k * 0.75 - 0.7, 0, -0.04]; p.kL = [0.3 + Math.max(0, k) * 0.7, 0, 0]; p.kR = [0.5 + Math.max(0, k) * 0.7, 0, 0]; p.romp = [k * 0.22, 0, 0]; p.hoofd = [-0.15 - k * 0.2, 0, 0]; },
  fladder(p, t, z) { const q = z.wapper ?? 0.3, s = S(t * (q > 0.5 ? 34 : 13)); p.aL = [-0.25, 0, 1.55 + s * (0.35 + q * 0.6)]; p.aR = [-0.25, 0, -1.55 - s * (0.35 + q * 0.6)]; p.bL = [0.35 + S(t * 9) * 0.25, 0, 0.14]; p.bR = [0.35 - S(t * 9) * 0.25, 0, -0.14]; p.kL = [0.35, 0, 0]; p.kR = [0.35, 0, 0]; p.hoofd = [-0.55, 0, 0]; p.hard = q > 0.5 ? 1 : 0; },
  zweefski(p, t) { p.romp = [0.28, 0, 0]; p.hoofd = [-0.5, 0, 0]; p.aL = [0.55, 0, 0.32 + S(t * 11) * 0.05]; p.aR = [0.55, 0, -0.32 - S(t * 11 + 1) * 0.05]; p.bL = [0.12, 0, 0.12]; p.bR = [0.12, 0, -0.12]; },
  balen(p, t) { p.romp = [0.35, 0, 0]; p.hoofd = [0.4, S(t * 3) * 0.22, 0]; p.aL = [-0.1, 0, 0.06]; p.aR = [-0.1, 0, -0.06]; p.y = -0.03; },
  lig(p, t) { const a = S(t * 1.6); p.aL = [-2.7, 0, 0.55]; p.eL = [0, 0, -1.9]; p.aR = [0.1, 0, -0.3]; p.bL = [0, 0, 0.12]; p.bR = [0, 0, -0.12]; p.romp = [a * 0.02, 0, 0]; p.hoofd = [0.12, S(t * 0.5) * 0.2, 0]; },
  duim(p, t) { p.aL = [-1.25, 0, 0.35]; p.eL = [-0.5, 0, 0]; p.aR = [-1.25, 0, -0.35 + S(t * 2) * 0.06]; p.eR = [-0.5, 0, 0]; p.bL = [-0.1 + S(t * 2) * 0.15, 0, 0.14]; p.bR = [-0.1 - S(t * 2) * 0.15, 0, -0.14]; p.hoofd = [0.35, S(t * 0.6) * 0.2, 0]; },
  zit(p) { p.bL = [-1.5, 0, 0.12]; p.bR = [-1.5, 0, -0.12]; p.kL = [1.45, 0, 0]; p.kR = [1.45, 0, 0]; p.aL = [-0.6, 0, 0.1]; p.aR = [-0.6, 0, -0.1]; p.eL = [-0.6, 0, 0]; p.eR = [-0.6, 0, 0]; },
  kaart(p, t, z) { HOUDING.zit(p); const l = z.legt || 0, a = z.aanzet || 0; p.aL = [-0.62, 0, -0.34]; p.eL = [-1.1, 0, 0.1]; p.aR = [-0.62 - l * 0.85, 0, 0.34 - l * 0.4]; p.eR = [-1.1 + l * 0.9, 0, -0.1]; p.romp = [0.03 + a * 0.07 + l * 0.12, 0, S(t * 1.1) * 0.02]; p.hoofd = [0.2 - l * 0.12 - a * 0.06, S(t * 0.6) * 0.2 * (1 - a), S(t * 0.8) * 0.04]; p.y = a * Math.abs(S(t * 3)) * 0.018; },   // aan tafel met kaarten in de hand
  stuur(p, t, z) { HOUDING.zit(p); const s = z.stuur || 0; p.aL = [-1.15 - s * 0.35, 0, 0.05]; p.aR = [-1.15 + s * 0.35, 0, -0.05]; p.eL = [-0.45, 0, 0]; p.eR = [-0.45, 0, 0]; const h = z.hel || [0, 0]; p.hoofd = [h[0] * 1.5, s * 0.3, s * 0.12 + h[1] * 1.3]; p.romp = [0.08 + h[0] * 1.8, 0, s * 0.12 + h[1] * 1.8]; },
  fiets(p, t, z) { const f = z.stap * 0.6; p.y = 0.33; p.romp = [0.3, 0, 0]; p.aL = [-1.25, 0, 0.12]; p.aR = [-1.25, 0, -0.12]; p.eL = [-0.1, 0, 0]; p.eR = [-0.1, 0, 0]; p.bL = [-0.95 + S(f) * 0.3, 0, 0.1]; p.bR = [-0.95 - S(f) * 0.3, 0, -0.1]; p.kL = [1.05 + C(f) * 0.25, 0, 0]; p.kR = [1.05 - C(f) * 0.25, 0, 0]; p.hoofd = [-0.22, 0, 0]; p.z = -0.22; },
  duw(p, t) { p.romp = [0.35, 0, 0]; p.aL = [-1.5, 0, 0.1]; p.aR = [-1.5, 0, -0.1]; p.eL = [-0.05, 0, 0]; p.eR = [-0.05, 0, 0]; p.bL = [-0.5, 0, 0]; p.kL = [0.5, 0, 0]; p.bR = [0.5, 0, 0]; p.kR = [0.1, 0, 0]; },
  gooi(p, t, z) { const f = klem(z.poseTijd / 0.35, 0, 1); p.aR = [meng(1.2, -2.0, f), 0, -0.1]; p.eR = [-0.2, 0, 0]; p.romp = [meng(-0.1, 0.45, f), meng(-0.3, 0.2, f), 0]; p.bL = [-0.5, 0, 0]; p.bR = [0.4, 0, 0]; p.kL = [0.3, 0, 0]; p.aL = [0.3, 0, 0.4]; },
  richt(p) { p.aR = [-1.5, 0, 0.05]; p.eR = [-0.05, 0, 0]; p.aL = [0.1, 0, 0.5]; p.eL = [0, 0, -1.4]; p.bL = [0, 0, 0.18]; p.bR = [0, 0, -0.18]; p.romp = [0, 0.15, 0]; },
  keu(p, t, z) { const h = z.haal || 0; p.romp = [0.72, 0.1, 0]; p.hoofd = [-0.6, -0.08, 0]; p.aL = [-1.75, 0, -0.18]; p.eL = [-0.05, 0, 0]; p.aR = [0.35 + h * 0.75, 0, -0.22]; p.eR = [-1.5 + h * 0.35, 0, 0]; p.bL = [-0.42, 0, 0.08]; p.bR = [0.36, 0, -0.1]; p.kL = [0.3, 0, 0]; p.z = -0.12; },   // voorover aan de pooltafel
  schutter(p, t, z) { if (z.snelheid > 0.1) HOUDING.lopen(p, t, z); else HOUDING.staan(p, t, z); p.aR = [-1.5, 0, 0.1]; p.eR = [-0.05, 0, 0]; p.aL = [-1.3, 0, -0.55]; p.eL = [-0.25, 0, 0]; p.hoofd = [0, 0, 0]; },
  hengel(p, t) { p.aL = [-1.0, 0, -0.18]; p.aR = [-1.05, 0, 0.18]; p.eL = [-0.75, 0, 0]; p.eR = [-0.7, 0, 0]; p.romp = [0.06, 0, 0]; p.hoofd = [0.18, 0, 0]; },
  roei(p, t, z) { HOUDING.zit(p); const s = S(z.stap * 0.7); p.romp = [0.15 + s * 0.3, 0, 0]; p.aL = [-1.1 - s * 0.4, 0, 0.2]; p.aR = [-1.1 - s * 0.4, 0, -0.2]; p.eL = [-0.6 + s * 0.4, 0, 0]; p.eR = [-0.6 + s * 0.4, 0, 0]; },
  schop(p, t, z) { const f = klem(z.poseTijd / 0.25, 0, 1); p.bR = [meng(0.8, -1.5, f), 0, 0]; p.kR = [meng(1.2, 0.05, f), 0, 0]; p.romp = [-0.18, 0, 0]; p.aL = [-0.7, 0, 0.6]; p.aR = [0.7, 0, -0.6]; },
  tol(p, t) { p.ry = t * 13; p.aL = [0, 0, 1.5]; p.aR = [0, 0, -1.5]; p.bL = [-0.3, 0, 0.2]; p.bR = [0.3, 0, -0.2]; p.hard = 1; },
  denk(p, t) { p.aR = [-0.95, 0, 0.35]; p.eR = [-1.95, 0, 0]; p.aL = [-0.55, 0, -0.25]; p.eL = [-1.35, 0, -0.5]; p.hoofd = [0.02, S(t * 0.8) * 0.12, 0.14]; },
};

const GEWRICHTEN = ['lijf', 'romp', 'hoofd', 'aL', 'aR', 'eL', 'eR', 'bL', 'bR', 'kL', 'kR'];

// ---------------------------------------------------------------- het poppetje zelf

export class Poppetje {
  constructor(data, o = {}) {
    this.o = o; this.obj = new THREE.Group(); this.obj.userData.levend = true; this.data = null;
    this.t = Math.random() * 10; this.snelheid = 0; this.stap = 0; this.stuur = 0;
    this.pose = 'staan'; this.poseTijd = 0; this.emoteNu = null; this.emoteTot = 0; this.emoteTijd = 0;
    this.stemming = null; this.praatNiveau = 0; this.praat = false; this.knipper = 1 + Math.random() * 3; this.actie = 0;
    this.gezichtStaat = ''; this.gewicht = new Gewicht(); this.lap = null;
    this.stel(data);
  }

  stel(data) {
    const oud = this.binnen;
    this.data = data;
    this.obj.children.slice().forEach((c) => ruimOp(c));
    if (oud) this.gezichtTex?.dispose();
    const g = {}, d = data, vrouw = d.g === 'v';
    const dik = d.dik || 0, huid = d.huidKleur || HUID[d.huid], hk = HAARKLEUR[d.haarkleur], tk = STOFKLEUR[d.topkleur], bk = STOFKLEUR[d.broekkleur];
    const top = TOPS[d.top], br = BROEKEN[d.broek](bk), topKleur = top.mouwKleur ? top.mouwKleur() : tk;
    const G = (naam, ouder, x = 0, y = 0, z = 0) => { const n = new THREE.Group(); n.position.set(x, y, z); g[naam] = n; if (ouder) ouder.add(n); return n; };

    this.binnen = G('wortel', this.obj);
    const lijf = G('lijf', g.wortel, 0, 0.52, 0);
    const romp = G('romp', lijf, 0, 0, 0);

    // heupen (met rok)
    lijf.add(bouw((b) => {
      b.bol((vrouw ? 0.195 : 0.185) * (1 + dik * 0.34), br.boven, { y: 0.0, sy: 0.72, sz: 0.82, laag: br.laag });
      if (br.rok && !br.tutu) b.draai([[0.29, -0.21], [0.3, -0.19], [0.2, 0.06], [0.17, 0.08]], br.rok, { sz: 0.92, onder: tint(br.rok, -0.12) });
      if (br.tutu) for (let i = 0; i < 3; i++) b.draai([[0.36 - i * 0.03, -0.07 + i * 0.03], [0.365 - i * 0.03, -0.055 + i * 0.03], [0.16, 0.05]], tint(br.rok, 0.15 * i), { ry: i * 0.3 });
      if (top.rok) b.draai([[0.25, -0.24], [0.262, -0.23], [0.215, 0.06], [0.18, 0.09]], tk, { sz: 0.92, onder: tint(tk, -0.1) });
      if (br.stippen && !br.rok) for (let i = 0; i < 8; i++) { const a = i * TAU / 8; b.bol(0.018, br.stippen, { x: S(a) * 0.182, y: -0.03 + (i % 2) * 0.06, z: C(a) * 0.15 }); }
    }));

    // romp
    const prof = vrouw ? [[0, 0], [0.18, 0], [0.19, 0.05], [0.172, 0.12], [0.16, 0.2], [0.188, 0.31], [0.182, 0.38], [0.13, 0.445], [0.08, 0.47], [0, 0.475]]
      : [[0, 0], [0.178, 0], [0.188, 0.05], [0.194, 0.14], [0.206, 0.24], [0.224, 0.34], [0.208, 0.405], [0.14, 0.455], [0.085, 0.48], [0, 0.485]];
    const rg = new THREE.LatheGeometry(prof.map(([a, b]) => new THREE.Vector2(a, b)), 28); rg.rotateY(P); rg.scale(1 + dik * 0.34, 1, 0.8 * (1 + dik * 0.5));
    const uv = rg.attributes.uv, pos = rg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setY(i, pos.getY(i) / 0.485);
    const rompDoek = doek(512, 256, (x, w, h) => top.teken(x, w, h, tk, huid)), rt = textuur(rompDoek);
    const rm = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ map: rt, roughness: top.laag ? 0.32 : d.top === 'glitter' ? 0.3 : 0.75, metalness: d.top === 'glitter' ? 0.25 : 0 }));
    rm.castShadow = true; rm.receiveShadow = true; romp.add(rm); if (dik) romp.add(bouw((b) => b.bol(0.2 * dik + 0.04, d.top === 'bloot' ? huid : topKleur, { y: 0.14, z: 0.075, sx: 1.2, sy: 0.92 }))); if (d.piercing) romp.add(bouw((b) => { for (const s of [-1, 1]) { b.ring(0.024, 0.008, KLEUR.goud, { x: s * 0.075, y: 0.285, z: 0.168, laag: 'metaal' }); b.bol(0.012, KLEUR.goud, { x: s * 0.075, y: 0.262, z: 0.172, laag: 'metaal' }); } }));
    romp.add(bouw((b) => { b.cil(0.075, 0.08, 0.12, huid, { y: 0.49 }); if (top.extra) top.extra(b, tk); if (top.boord) b.ring(0.18, 0.022, tint(topKleur, -0.15), { y: 0.02, rx: P / 2, sy: 0.82 }); if (top.mouw === 'geen' && vrouw) b.ring(0.07, 0.012, tk, { y: 0.47, rx: P / 2 }); }));

    // armen
    const sx = (vrouw ? 0.195 : 0.232) * (1 + dik * 0.2), sy = vrouw ? 0.375 : 0.395;
    for (const [n, k] of [['L', 1], ['R', -1]]) {
      const a = G('a' + n, romp, k * sx, sy, 0), e = G('e' + n, a, 0, -0.19, 0);
      const kaal = top.mouw === 'geen', kort = top.mouw === 'kort';
      a.add(bouw((b) => {
        b.bol(0.076, kaal ? huid : topKleur, {}); b.staaf(0.057, 0.11, kaal ? huid : kort ? huid : topKleur, { y: -0.095 });
        if (kort) b.cil(0.07, 0.085, 0.13, topKleur, { y: -0.06 });
        if (top.streep) b.staaf(0.02, 0.12, top.streep, { x: k * 0.047, y: -0.09 });
      }));
      e.add(bouw((b) => {
        const lang = top.mouw === 'lang'; b.staaf(0.052, 0.1, lang ? topKleur : huid, { y: -0.07 });
        if (lang) { const m = top.manchet ? (top.manchet === 1 ? tint(tk, 0.25) : top.manchet) : tint(topKleur, -0.16); b.ring(0.05, top.dikManchet ? 0.034 : 0.018, m, { y: -0.145, rx: P / 2 }); }
        if (top.streep) b.staaf(0.018, 0.09, top.streep, { x: k * 0.042, y: -0.07 });
      }));
      const h = G('h' + n, e, 0, -0.2, 0);
      h.add(bouw((b) => { b.bol(0.074, huid, { sy: 1.02 }); b.bol(0.03, huid, { x: -k * 0.02, y: 0.012, z: 0.062, sy: 1.3 }); }));
    }

    // benen
    for (const [n, k] of [['L', 1], ['R', -1]]) {
      const b0 = G('b' + n, lijf, k * 0.098, -0.03, 0), kn = G('k' + n, b0, 0, -0.215, 0);
      const boven = br.rok ? (br.tutu ? br.onder : huid) : br.boven;
      b0.add(bouw((b) => { b.staaf(0.08, 0.12, boven, { y: -0.1, laag: br.laag }); if (br.half && !br.rok) b.cil(0.088, 0.108, 0.17, br.half, { y: -0.115 }); if (br.streep) b.staaf(0.026, 0.14, br.streep, { x: k * 0.062, y: -0.1 }); if (br.stippen) for (let i = 0; i < 5; i++) b.bol(0.018, br.stippen, { x: S(i * 1.4) * 0.09, y: -0.05 - i * 0.028, z: C(i * 1.4) * 0.09 }); }));
      kn.add(bouw((b) => { b.staaf(0.067, 0.1, br.onder || huid, { y: -0.09, laag: br.onder ? br.laag : 'mat' }); if (br.omslag) b.ring(0.064, 0.02, br.omslag, { y: -0.165, rx: P / 2 }); if (br.streep) b.staaf(0.022, 0.1, br.streep, { x: k * 0.055, y: -0.09 }); if (br.stippen && br.onder) for (let i = 0; i < 4; i++) b.bol(0.016, br.stippen, { x: S(i * 1.7) * 0.066, y: -0.03 - i * 0.034, z: C(i * 1.7) * 0.066 }); if (!br.onder && ['sneakers', 'net'].includes(d.schoen)) b.cil(0.071, 0.071, 0.05, '#fff', { y: -0.165 }); schoen(b, d.schoen, d.schoen === 'sneakers' ? STOFKLEUR[(d.topkleur + 3) % STOFKLEUR.length] : bk, huid, k); }));
    }

    // hoofd
    const hf = G('hoofd', romp, 0, 0.485, 0);
    hf.add(bouw((b) => {
      b.bol(HR, huid, { y: HY, sy: 1.01, seg: 34 });
      b.bol(0.048, tint(huid, -0.06), { y: HY - 0.035, z: HR * 1.0, sx: 1.05, sy: 0.9 });
      if (d.haar === 'kaal' || !['lang', 'bob', 'afro'].includes(d.haar)) for (const s of [-1, 1]) { b.bol(0.075, huid, { x: s * HR * 0.99, y: HY - 0.03, sx: 0.55 }); if (vrouw) b.bol(0.024, KLEUR.goud, { x: s * HR * 1.05, y: HY - 0.11, laag: 'metaal' }); }
      haar(b, d.haar, hk, DEKT_HAAR.has(d.hoed)); hoed(ruimer(b, d.haar, d.hoed), d.hoed, d.helmkleur || tk);
      if (d.baard === 'vol' || d.baard === 'kerstman') { const bw = d.baard === 'kerstman' ? '#f7f7f5' : hk; b.bol(0.2, bw, { y: HY - 0.31, z: 0.16, sx: 1.15, sy: d.baard === 'kerstman' ? 1.05 : 0.6, sz: 0.62 }); }
    }));
    this.gezichtDoek = doek(256, 256); this.gezichtTex = textuur(this.gezichtDoek); this.gezichtTex.generateMipmaps = true;
    const gm = new THREE.Mesh(gezichtGeo(), new THREE.MeshStandardMaterial({ map: this.gezichtTex, transparent: true, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -1 })); gm.position.y = HY; gm.renderOrder = 1; hf.add(gm);
    this.gezichtInfo = { henna: d.henna, gezicht: d.gezicht, baard: d.baard, makeup: d.makeup, g: d.g, huid: css(huid), huidDonker: css(tint(huid, -0.5)), haarTint: css(tint(hk, d.haarkleur > 5 ? -0.15 : -0.05)) };
    this.gezichtStaat = '';

    // extra object
    const oi = objectInfo(d.obj); this.object = oi; this.vriend = null; this.fiets = null; this.handding = null; this.schlager = null; this.leen = null; this.eigenDing = null; this.handId = oi.id;
    if (oi.soort === 'hand' && HANDDING[oi.id]) { const hd = bouw(HANDDING[oi.id]); hd.position.set(0, -0.01, 0.03); this.handding = hd; g.hR.add(hd); }
    if (oi.soort === 'vriend') { const v = VRIEND[oi.id](); v.userData.basis = v.scale.x; const houder = new THREE.Group(), R = Math.min(1, (this.o.ruimte ?? 2) / 1.7); houder.position.set(-0.68 * (0.35 + 0.65 * R), 0, R < 0.95 ? -0.42 : -0.05); houder.scale.setScalar(0.72 + 0.28 * R); houder.add(v); this.vriend = v; this.vriendHouder = houder; this.obj.add(houder); const s = vlekSchaduw(0.3); houder.add(s); }
    if (oi.soort === 'rijd') { this.fiets = fatbike(); this.obj.add(this.fiets); }
    if (this.o.schaduw !== false) this.obj.add(this.vlek = vlekSchaduw(0.42));

    this.g = g; this.nu = {}; for (const n of GEWRICHTEN) this.nu[n] = [0, 0, 0]; this.nu.x = this.nu.y = this.nu.z = this.nu.ry = 0;
    this.hasUpdate = true; this.update(0, true);
  }

  emote(id, duur = 4) { if (!Object.hasOwn(DANS, id)) return; this.emoteNu = id; this.emoteTijd = 0; this.emoteTot = duur; }
  stopEmote() { this.emoteNu = null; }
  zet(pose) { if (this.pose !== pose) { this.pose = pose; this.poseTijd = 0; } }
  // Natuurkunde (zie lappenpop.js). stoot: even uit balans. klap: valt om als een lappenpop en krabbelt zelf weer op. sta: meteen weer gewoon.
  stoot(dx, dz, kracht) { this.gewicht.stoot(dx, dz, kracht); return this; }
  klap(o) { if (!this.obj.parent) return this; this.stopEmote(); this.lap = new Lappenpop(this, o); return this; }
  tuimel(o = {}) { if (this.ligt) { this.lap.o.val = true; this.lap.grond = -1e6; } else this.klap({ vy: 1.5, draai: 5, ...o, val: true }); return this; }   // van de rand af: blijft tuimelen tot sta()
  sta() { this.lap = null; this.gewicht.leeg(); return this; }
  get ligt() { return this.lap?.fase === 'los'; }
  doeActie(duur = 1) { this.actie = duur; }

  update(dt, meteen = false) {
    this.t += dt; this.poseTijd += dt; if (this.actie > 0) this.actie -= dt;
    const v = this.snelheid; this.stap += dt * (4 + klem(v, 0, 3) * 5.2);
    if (this.emoteNu) { this.emoteTijd += dt; if (this.emoteTijd > this.emoteTot || v > 0.2) this.emoteNu = null; }
    const p = { x: 0, y: 0, z: 0, ry: 0 };
    let opFiets = false;
    if (this.lap) { if (this.lap.fase === 'op' && this.lap.t < 0.34) HOUDING.hurk(p); else HOUDING.staan(p, this.t, this); }
    else if (this.emoteNu) { DANS[this.emoteNu](p, this.emoteTijd, this); }
    else if (this.pose !== 'staan') HOUDING[this.pose](p, this.t, this);
    else if (this.fiets && !this.o.geenFiets && !this.krap) { HOUDING.fiets(p, this.t, this); opFiets = true; if (v < 0.1) { p.bL = [-0.75, 0, 0.42]; p.kL = [0.35, 0, 0]; } }
    else if (v > 0.1) HOUDING.lopen(p, this.t, this); else HOUDING.staan(p, this.t, this);
    if (this.handding) {
      const toon = !this.emoteNu && ['staan', 'balen', 'juich'].includes(this.pose); this.handding.visible = toon;
      if (toon && this.pose === 'staan') { const drink = this.actie > 0; p.aR = drink ? [-1.0, 0, 0.3] : [-0.4, 0, -0.14]; p.eR = drink ? [-1.75, 0, 0] : [-1.15, 0, 0]; }
      this.g.hR.rotation.x = toon ? -((p.aR?.[0] || 0) + (p.eR?.[0] || 0)) + (this.actie > 0 && ['wijn', 'bier', 'cola', 'eierbal'].includes(this.handId) ? -0.95 : 0) : 0;
    }
    if (this.emoteNu === 'schlager') { if (!this.schlager) { this.schlager = maakSchlagerVlag(); this.g.hR.add(this.schlager); this.schlager.rotation.x = 2.75; this.schlager.position.y = 0.0; } this.schlager.visible = true; this.schlager.wapper(this.t * 1.6); } else if (this.schlager) this.schlager.visible = false;

    if (!this.lap) this.gewicht.update(this, dt, p);
    // soepel naar de nieuwe houding
    const f = meteen ? 1 : 1 - Math.exp(-dt * (p.hard ? 26 : 15)), nu = this.nu, g = this.g;
    for (const n of GEWRICHTEN) { const d = p[n] || [0, 0, 0], h = nu[n]; h[0] += (d[0] - h[0]) * f; h[1] += (d[1] - h[1]) * f; h[2] += (d[2] - h[2]) * f; g[n].rotation.set(h[0], h[1], h[2]); }
    for (const n of ['x', 'y', 'z']) nu[n] += (p[n] - nu[n]) * f;
    if (p.ry) nu.ry = p.ry; else { nu.ry %= TAU; if (nu.ry > P) nu.ry -= TAU; nu.ry += -nu.ry * f; }
    g.wortel.position.set(nu.x, nu.y, nu.z); const W = this.gewicht; if (this.lap) g.wortel.rotation.set(0, nu.ry, 0); else g.wortel.rotation.set(W.pitch * C(nu.ry) - W.roll * S(nu.ry), nu.ry, W.roll * C(nu.ry) + W.pitch * S(nu.ry), 'YXZ'); if (this.lap && !this.lap.na(dt)) this.sta(); if (this.vlek) { const l = this.lap?.fase === 'los'; this.vlek.position.x = l ? g.wortel.position.x + (this._vx || 0) : 0; this.vlek.position.z = l ? g.wortel.position.z + (this._vz || 0) : 0; }
    if (this.fiets) { this.fiets.visible = opFiets || !!this.emoteNu; this.fiets.position.x = opFiets ? 0 : -0.75; this.fiets.rotation.z = this.lap ? 1.35 : opFiets ? 0 : 0.18; this.fiets.update(dt, opFiets ? v : 0); if (this.o.geenFiets) this.fiets.visible = false; }
    // Staat hij in een drukke groep, dan gaat zijn huisdier of fiets even weg, zodat niets door elkaar steekt.
    this.krapF = (this.krapF || 0) + ((this.krap && !this.emoteNu ? 1 : 0) - (this.krapF || 0)) * (meteen ? 1 : 1 - Math.exp(-dt * 9)); const kr = this.krapF; if (kr > 0.01 || this._kr) { this._kr = kr > 0.01; if (this.vriendHouder) { this.vriendHouder.visible = kr < 0.95; this.vriendHouder.scale.setScalar((0.72 + 0.28 * Math.min(1, (this.o.ruimte ?? 2) / 1.7)) * Math.max(0.01, 1 - kr)); } if (this.fiets && !opFiets) this.fiets.visible = this.fiets.visible && kr < 0.6; }
    if (this.vriend) { this.vriend.position.y = 0; this.vriend.update(this.t, v, this.actie); if (this.emoteNu) { this.vriend.rotation.y = Math.sin(this.t * 3) * 0.6; this.vriend.position.y += Math.abs(S(this.t * 6.3)) * 0.12; } else this.vriend.rotation.y *= 0.9; }

    // gezicht
    this.knipper -= dt; let dicht = false; if (this.knipper < 0) { dicht = this.knipper > -0.12; if (!dicht) this.knipper = 1.5 + Math.random() * 4; }
    this.praatNiveau = this.praat ? Math.round((0.5 + 0.5 * S(this.t * 21) * S(this.t * 7.3)) * 4) / 4 : 0;
    const stemming = this.stemming || (this.lap ? 'verbaasd' : null) || (this.emoteNu === 'juich' || this.pose === 'juich' ? 'lachen' : this.pose === 'balen' ? 'sip' : null);
    const staat = `${dicht}|${this.praatNiveau}|${stemming}`;
    if (staat !== this.gezichtStaat) { this.gezichtStaat = staat; tekenGezicht(this.gezichtDoek.getContext('2d'), 256, this.gezichtInfo, { dicht, praat: this.praatNiveau, stemming }); this.gezichtTex.needsUpdate = true; }
  }

  // Hoeveel plek is er naast dit poppetje? Bij weinig plek schuift een vriendje naar achteren en wordt hij iets kleiner.
  plekNaast(r) { this.o.ruimte = r; if (this.vriendHouder) { const R = Math.min(1, r / 1.7); this.vriendHouder.position.set(-0.68 * (0.35 + 0.65 * R), 0, R < 0.95 ? -0.42 : -0.05); this.vriendHouder.scale.setScalar(0.72 + 0.28 * R); } return this; }
  // Tijdelijk iets anders vasthouden (drankje, sneeuwbal). Zonder naam: het eigen object terug.
  pak(naam) {
    if (this.leen) { ruimOp(this.leen); this.leen = null; this.handding = this.eigenDing; }
    this.handId = this.object.id; if (!naam) { if (this.handding) this.handding.visible = true; return; }
    this.eigenDing = this.handding; if (this.handding) this.handding.visible = false; this.leen = bouw(HANDDING[naam]); this.leen.position.set(0, -0.01, 0.03); this.g.hR.add(this.leen); this.handding = this.leen; this.handId = naam;
  }

  // Wereldpositie van een hand of het hoofd, voor effecten.
  plek(naam, v = new THREE.Vector3()) { (this.g[naam] || this.g.hR).getWorldPosition(v); if (naam === 'hoofd') v.y += HY; return v; }
  weg() { ruimOp(this.obj); this.gezichtTex?.dispose(); }
}
