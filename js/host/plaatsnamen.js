// Wegwijzers langs de route, in de stijl van het land zelf. Elke paal hoort bij een deel van het bord en zoekt daar een vrij en goed zichtbaar plekje.
import { THREE, bouw, KLEUR, doek, textuur } from '../gedeeld/hulp.js';
import { plateau, grond, randAfstand } from './bordplan.js';

const L = -1, R_ = 1;   // wijst naar links of rechts
// [deel van het bord, plek (een 1 erachter betekent: precies hier), armen: [plaats, kilometers, kant, land]]
export const WEGWIJZERS = [
  ['plein', [4.75, 15.75, 1], [['Leek', 3, R_], ['Roden', 4, L]]], ['plein', [-4.5, 15.5], [['Groningen', 17, L], ['Nietap', 2, R_]]], ['plein', [-7.5, 21.6], [['Tolbert', 5, L], ['Peize', 10, R_]]], ['kermis', [24.7, 16.1, 1], [['Peize', 8, R_]]],
  ['stadion', null, [['Nieuw-Roden', 3, R_], ['Leek', 8, L]]], ['straat', [21.3, -12.9, 1], [['Groningen', 1, R_], ['Roden', 18, L]]], ['top', null, [['Vlaardingen', 250, L], ['heel ver weg', '', L, 'geel']]], ['gokrots', null, [['Chersonisos (GR)', 3300, R_, 'gr']]], ['gokrots', [-15.4, -9.6], [['Orihuela (ES)', 2100, R_, 'es']]],
  ['hei', null, [['Langelo', 4, L], ['Nieuw-Roden', 6, R_]]], ['boerenland', null, [['Tolbert', 2, L], ['Nietap', 4, R_]]],
];
const STIJL = { nl: ['#0b4a9e', '#ffffff', '#ffffff'], geel: ['#ffcf1a', '#141414', '#141414'], es: ['#ffffff', '#141414', '#141414'], gr: ['#0a58a8', '#ffffff', '#ffffff'] }, SCHREEF = '"Arial Narrow", "Helvetica Neue", Arial, "Liberation Sans", sans-serif';
// Eén arm: een bord met een pijlpunt. De punt zit rechts; voor links wordt alleen de vorm gespiegeld, niet de tekst.
function omtrek(x, w, h, m, punt, s) { const X = (v) => (s > 0 ? v : w - v); x.beginPath(); x.moveTo(X(m + 10), m); x.lineTo(X(w - punt), m); x.lineTo(X(w - m), h / 2); x.lineTo(X(w - punt), h - m); x.lineTo(X(m + 10), h - m); x.quadraticCurveTo(X(m), h - m, X(m), h - m - 10); x.lineTo(X(m), m + 10); x.quadraticCurveTo(X(m), m, X(m + 10), m); x.closePath(); }
function arm([naam, km, s, land = 'nl']) {
  const W = 1024, H = land === 'gr' ? 262 : land === 'geel' ? 150 : 196, [vlak, letter, rand] = STIJL[land], punt = land === 'geel' ? 14 : H * 0.52;
  return { W, H, t: textuur(doek(W, H, (x) => {
    x.lineJoin = 'round'; omtrek(x, W, H, 4, punt, s); x.fillStyle = land === 'es' || land === 'geel' ? '#141414' : '#f4f7fb'; x.fill(); omtrek(x, W, H, land === 'es' ? 9 : 5, punt + 2, s); x.fillStyle = vlak; x.fill(); omtrek(x, W, H, 17, punt + 10, s); x.strokeStyle = rand; x.lineWidth = land === 'nl' || land === 'gr' ? 7 : 8; x.stroke(); x.textBaseline = 'middle'; x.fillStyle = letter;
    const zet = (t, px, py, m, k, al, max) => { x.fillStyle = k; x.font = `bold ${m}px ${SCHREEF}`; x.textAlign = al; while (max && x.measureText(t).width > max) { m -= 2; x.font = `bold ${m}px ${SCHREEF}`; } x.fillText(t, px, py); }, a = s > 0 ? 52 : W - 52, b = s > 0 ? W - punt - 22 : punt + 22, al = s > 0 ? 'left' : 'right', be = s > 0 ? 'right' : 'left';
    if (land === 'geel') zet(naam, W / 2, H / 2 + 4, 92, letter, 'center', W - 90);
    else if (land === 'gr') { zet('Χερσόνησος', a, 84, 92, '#ffd51f', al, 560); zet(naam, a, 184, 84, '#ffffff', al, 560); zet(String(km), b, H / 2 + 4, 88, '#ffffff', be, 190); }
    else if (land === 'es') { x.fillStyle = '#c8102e'; const q = s > 0 ? 44 : W - 44 - 150; x.beginPath(); x.roundRect(q, 58, 150, 80, 10); x.fill(); zet('N-340', q + 75, 100, 52, '#ffffff', 'center', 136); zet(naam, s > 0 ? 218 : W - 218, H / 2 + 4, 98, letter, al, 480); zet(String(km), b, H / 2 + 4, 92, letter, be, 190); }
    else { zet(naam, a, H / 2 + 5, 118, letter, al, km > 99 ? 590 : 640); zet(String(km), b, H / 2 + 5, 118, letter, be, 210); }
  })) };
}
export function zetPlaatsnamen(B) {
  const R = B.ruimte, paden = B.plan.curves.flatMap((c) => c.curve.getSpacedPoints(Math.round(c.curve.getLength() / 0.5))), gezet = [], G = new THREE.Group();
  for (const [deel, bij, armen] of WEGWIJZERS) {
    const p = plateau(deel), naam = armen[0][0], land = armen[0][3] || 'nl', br = 2.4, xs = p.v.map((q) => q[0]), zs = p.v.map((q) => q[1]); let best = bij?.[2] ? { x: bij[0], z: bij[1], dicht: 0, d: 0 } : null;   // een 1 achter de plek betekent: precies hier
    const langs = best ? [] : paden.filter((q) => Math.abs(q.y - p.y) < 2.5); if (!best) for (let x = Math.min(...xs); x <= Math.max(...xs); x += 0.35) for (let z = Math.min(...zs); z <= Math.max(...zs); z += 0.35) {
      let d = 1e9; for (const q of langs) { const a = Math.max(0, Math.abs(q.x - x) - br / 2), c = q.z - z, e = a * a + c * c; if (e < d) { d = e; if (d < 1.75 * 1.75) break; } } d = Math.sqrt(d); if (d < 1.75 || d > 5) continue; if (gezet.some((q) => Math.hypot(q[0] - x, q[1] - z) < 5)) continue; if ([-0.5, 0, 0.5].some((k) => grond(x + k * br, z) !== p.y || randAfstand(p, x + k * br, z) < 0.55)) continue;   // eerst het snelle werk: hoe ver is de route?
      const vol = [-0.45, -0.15, 0.15, 0.45].reduce((n, k) => n + R.bezet(x + k * br, z, 0.3, p.y + 0.35, p.y + 2.0), 0); if (vol > 1) continue; let t = null, m = 1e9; for (const q of B.tegels) { const a = Math.hypot(q.pos.x - x, q.pos.z - z) + Math.abs(q.pos.y - p.y) * 2; if (a < m) { m = a; t = q.pos; } }
      const cam = new THREE.Vector3(t.x, t.y + 6.4, t.z + 9.2); let dicht = 0; for (const k of [-0.45, 0, 0.45]) dicht += R.tussen(cam, new THREE.Vector3(x + k * br, p.y + 1.35, z), 0.7); // geen bord voor een tegel langs, gezien vanaf de camera die bij die tegel hoort
      let ervoor = 0; for (const q of B.tegels) { const dz = z - q.pos.z; if (dz < 0.4 || dz > 8 || Math.abs(q.pos.x - x) > 4) continue; const f = dz / 9.2, hy = q.pos.y + 0.3 + (6.1) * f, over = Math.max(0, Math.abs(q.pos.x - x) - br / 2 - 0.9 * (1 - f)); if (over < 0.15 && p.y + 2.3 > hy - 0.5 && p.y + 1.0 < hy + 1.8) ervoor++; }
      const w = ervoor * 9 + dicht * 1.4 + d * 0.8 + (z > t.z ? (d < 3.2 ? 14 : 1.5) : 0) + (bij ? Math.hypot(x - bij[0], z - bij[1]) * 1.2 : 0) + vol; if (!best || w < best.w) best = { w, x, z, dicht, d };
    }
    if (!best) { console.warn('geen plek voor', naam); continue; } const { x, z } = best; gezet.push([x, z]); const g = new THREE.Group(), H = armen.length > 1 ? 2.2 : 1.85; g.position.set(x, p.y, z); g.rotation.y = (gezet.length % 3 - 1) * 0.06;
    // paal: in Nederland wit met blauwe banden, in Spanje en Griekenland kaal verzinkt staal
    g.add(bouw((b) => { b.cil(0.065, 0.075, H, land === 'nl' ? '#f4f7fb' : '#aeb7c2', { y: H / 2, z: -0.08, laag: land === 'nl' ? 'glans' : 'metaal', seg: 12 }); if (land === 'nl') for (let i = 0; i < 3; i++) b.cil(0.072, 0.074, 0.16, '#0b4a9e', { y: 0.32 + i * 0.36, z: -0.08, seg: 12 }); b.cil(0.08, 0.08, 0.05, '#7d8896', { y: H + 0.02, z: -0.08, seg: 12 }); b.bol(0.1, KLEUR.sneeuw, { y: H + 0.07, z: -0.08, sy: 0.6 }); b.bol(0.3, KLEUR.sneeuw, { y: 0.02, z: -0.08, sy: 0.35 }); }));
    let y = H - 0.08; for (const a of armen) {
      const { W, H: h0, t } = arm(a), s = a[2], w = a[3] === 'geel' ? 1.45 : 2.25, h = w * h0 / W, X = s * (a[3] === 'geel' ? 0.26 : 0.34); y -= h / 2; const V = new THREE.Shape(), q = h * 0.52 * s, r = s * w / 2; if (a[3] === 'geel') { V.moveTo(-w / 2, -h / 2); V.lineTo(w / 2, -h / 2); V.lineTo(w / 2, h / 2); V.lineTo(-w / 2, h / 2); } else { V.moveTo(-r, -h / 2); V.lineTo(r - q, -h / 2); V.lineTo(r, 0); V.lineTo(r - q, h / 2); V.lineTo(-r, h / 2); } V.closePath();
      g.add(bouw((b) => { b.vorm(V, 0.05, '#8d97a3', { x: X, y, z: 0.0 }); for (let i = 0; i < 5; i++) b.bol(0.13, KLEUR.sneeuw, { x: X - r + s * (0.16 + i * (w - q * s - 0.3) / 4), y: y + h / 2 + 0.01, sy: 0.35, sz: 0.4 }); })); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })); m.position.set(X, y, 0.032); g.add(m); y -= h / 2 + 0.09;
    }
    G.add(g); for (const k of [-0.4, 0, 0.4]) R.zuil(x + k * br, z, 0.25, p.y + (k ? 0.9 : 0), p.y + H); gezet.at(-1).push(naam, best.dicht, +best.d.toFixed(1), p.y);
  }
  B.scene.add(G); return gezet;
}
