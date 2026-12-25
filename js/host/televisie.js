// De oude kleuren-tv met dressoir uit de uitslag van de quiz: notenhouten kast, gegoten schermrand en draaiknoppen met een echte schaalverdeling.
import { THREE, KLEUR, tint, doek, textuur, TAU, kerstboom } from '../gedeeld/hulp.js';
import { schoen } from '../gedeeld/kleding.js';

const P = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), NOTEN = '#8a4d24', DONKER = '#5c3015', IVOOR = '#eadcb4';
const blok = (w, h, r, gat) => { const s = new (gat ? THREE.Path : THREE.Shape)(), a = w / 2, b = h / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); return s; };
const raam = (w, h, r, w2, h2, r2) => { const s = blok(w, h, r); s.holes.push(blok(w2, h2, r2, true)); return s; };

// Draaiknop: geribbelde rok, gedraaide metalen kap en een wijzerstreep. Staat naar voren (+z).
function knop(b, x, y, z, r, stand) {
  b.groep({ x, y, z, rx: P / 2 }, (g) => {
    g.draai([[0, 0], [r * 1.12, 0], [r * 1.14, 0.025], [r * 1.02, 0.05], [r * 0.98, 0.15], [r * 0.93, 0.185], [r * 0.84, 0.195]], '#2b1c14', { seg: 72, laag: 'glans' });
    for (let i = 0; i < 36; i++) { const a = i * TAU / 36; g.tap(r * 0.045, r * 0.05, 0.1, '#3a281d', { x: Math.cos(a) * r * 0.985, y: 0.1, z: Math.sin(a) * r * 0.985, laag: 'glans' }); }
    g.draai([[r * 0.86, 0.186], [r * 0.85, 0.205], [r * 0.78, 0.216], [r * 0.76, 0.21], [r * 0.3, 0.206], [r * 0.26, 0.214], [0, 0.216]], '#d9c594', { seg: 60, laag: 'metaal' }); for (const q of [0.68, 0.56, 0.44]) g.ring(r * q, 0.0035, '#b09a66', { y: 0.2115, rx: P / 2, laag: 'metaal' });
    g.groep({ ry: stand }, (q) => { q.doos(r * 0.075, 0.012, r * 0.62, '#b3122b', { y: 0.217, z: -r * 0.5, r: 0.004, laag: 'glans' }); });
  });
}
// Bedieningspaneel als plaatje: streepjes en cijfers rond de knoppen, net als vroeger gedrukt.
function paneel() {
  return textuur(doek(320, 1120, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#2c1d15'); g.addColorStop(0.5, '#3a271c'); g.addColorStop(1, '#2c1d15'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.globalAlpha = 0.06; x.fillStyle = '#fff'; for (let i = 0; i < 260; i++) x.fillRect(0, (i * 37.7) % h, w, 1); x.globalAlpha = 1; x.textAlign = 'center'; x.textBaseline = 'middle';
    const schaal = (cy, R, n, cijfers, naam) => { x.strokeStyle = x.fillStyle = '#eadcb4'; for (let i = 0; i <= n; i++) { const a = -P * 1.25 + i / n * P * 1.5, c = Math.cos(a), s = Math.sin(a), l = i % 2 ? 7 : 13; x.lineWidth = i % 2 ? 2 : 3; x.beginPath(); x.moveTo(w / 2 + c * R, cy + s * R); x.lineTo(w / 2 + c * (R + l), cy + s * (R + l)); x.stroke(); if (i % 2 === 0 && cijfers) { x.font = 'bold 19px Arial, sans-serif'; x.fillText(String(i / 2 + 1), w / 2 + c * (R + 28), cy + s * (R + 28)); } } x.font = 'bold 20px Arial, sans-serif'; x.fillText(naam, w / 2, cy + R + 30); };
    schaal(150, 104, 12, true, 'ZENDER'); schaal(420, 86, 10, false, 'VOLUME'); x.fillStyle = '#eadcb4'; x.font = 'bold 17px Arial, sans-serif'; x.fillText('AAN', w / 2, h - 36);
  }));
}
const merk = () => textuur(doek(512, 96, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = '#8a6a2a'; x.font = 'italic bold 62px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Zulthe Color', w / 2, h / 2 + 2); }));

export function televisie(b, s, L) {
  // --- kast: notenhout, met een iets uitstekende voorrand en ventilatiesleuven opzij
  b.van('hout', () => { b.doos(6.4, 4.05, 1.7, NOTEN, { y: 3.0, z: -0.3, r: 0.2, laag: 'glans', onder: DONKER }); b.vorm(raam(6.56, 4.2, 0.26, 6.2, 3.84, 0.16), 0.3, tint(NOTEN, -0.08), { y: 3.0, z: 0.55, r: 0.05, laag: 'glans' }); }); for (const k of [-1, 1]) for (let i = 0; i < 9; i++) b.doos(0.03, 0.05, 0.9, '#24130a', { x: k * 3.2, y: 2.2 + i * 0.2, z: -0.4, r: 0.012 });
  b.doos(6.2, 3.86, 0.1, '#2a1810', { y: 3.0, z: 0.56, r: 0.05 });
  // --- schermrand uit één stuk, met een rubberen binnenrand en een smalle sierlijst
  b.vorm(raam(5.0, 3.86, 0.42, 4.42, 3.3, 0.34), 0.2, IVOOR, { x: -0.55, y: 3.0, z: 0.8, r: 0.07, laag: 'glans' }); b.vorm(raam(4.5, 3.38, 0.36, 4.2, 3.1, 0.42), 0.14, '#17120f', { x: -0.55, y: 3.0, z: 0.83, r: 0.03, laag: 'glans' }); b.vorm(raam(5.06, 3.92, 0.45, 4.98, 3.84, 0.41), 0.05, KLEUR.goud, { x: -0.55, y: 3.0, z: 0.74, r: 0.012, laag: 'metaal' });
  // --- bedieningspaneel met chromen rand, knoppen, schuifje, luidspreker en lampje
  const pn = new THREE.Mesh(new THREE.ShapeGeometry(blok(1.0, 3.5, 0.12)), new THREE.MeshStandardMaterial({ map: paneel(), roughness: 0.42 })); { const g = pn.geometry, p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) + 0.5, p.getY(i) / 3.5 + 0.5); } pn.position.set(2.56, 3.0, 0.735); pn.receiveShadow = true; s.add(pn);
  b.vorm(raam(1.1, 3.6, 0.17, 1.0, 3.5, 0.12), 0.09, '#cfd4da', { x: 2.56, y: 3.0, z: 0.72, r: 0.018, laag: 'metaal' }); knop(b, 2.56, 4.281, 0.735, 0.27, 0.62); knop(b, 2.56, 3.437, 0.735, 0.215, -0.75);
  b.doos(0.76, 0.05, 0.02, '#0f0906', { x: 2.56, y: 2.93, z: 0.738, r: 0.01 }); b.doos(0.1, 0.13, 0.07, IVOOR, { x: 2.42, y: 2.93, z: 0.765, r: 0.02, laag: 'glans' });
  // luidspreker: geweven doek achter smalle, afgeronde spijlen in een gegoten rand
  b.doos(0.78, 1.12, 0.02, '#6d5232', { x: 2.56, y: 2.16, z: 0.742, r: 0.01, stof: 'stof' }); b.vorm(raam(0.88, 1.22, 0.1, 0.74, 1.08, 0.06), 0.05, '#c9b68a', { x: 2.56, y: 2.16, z: 0.76, r: 0.014, laag: 'metaal' }); for (let i = 0; i < 13; i++) b.tap(0.018, 0.018, 0.74, '#c9b68a', { x: 2.56, y: 1.68 + i * 0.08, z: 0.775, rz: P / 2, laag: 'metaal' });
  b.ring(0.05, 0.013, '#c9b68a', { x: 2.56, y: 1.47, z: 0.745, laag: 'metaal' }); b.bol(0.042, '#ff4030', { x: 2.56, y: 1.47, z: 0.75, sz: 0.6, laag: 'gloei' });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.146), new THREE.MeshStandardMaterial({ map: merk(), transparent: true, roughness: 0.4 })); m.position.set(-0.55, 1.205, 0.975); s.add(m);
  // --- sprietantenne: voet, scharnieren en uitgeschoven telescoopstaven
  b.draai([[0, 5.02], [0.42, 5.02], [0.44, 5.06], [0.36, 5.13], [0.2, 5.22], [0.12, 5.3], [0, 5.31]], '#2a1a12', { z: -0.3, seg: 32, laag: 'glans' }); for (const k of [-1, 1]) { const a = V(k * 0.07, 5.26, -0.3), e = V(k * 1.5, 7.0, -0.5), q = (f) => a.clone().lerp(e, f); b.bol(0.06, '#aeb6c2', { x: a.x, y: a.y, z: a.z, laag: 'metaal' }); [[0, 0.34, 0.036], [0.3, 0.6, 0.027], [0.58, 0.82, 0.02], [0.8, 1, 0.013]].forEach(([f0, f1, r]) => { b.tussen(q(f0), q(f1), r, '#d8dde6', { laag: 'metaal', seg: 12 }); const c = q(f1); b.bol(r * 1.25, '#aeb6c2', { x: c.x, y: c.y, z: c.z, laag: 'metaal' }); }); b.bol(0.045, '#d8dde6', { x: e.x, y: e.y, z: e.z, laag: 'metaal' }); }
  // --- dressoir op schuine poten met koperen dopjes
  b.van('hout', () => { b.doos(8.6, 0.16, 2.3, NOTEN, { y: 0.86, z: -0.3, r: 0.06, laag: 'glans' }); b.doos(8.3, 0.74, 2.05, DONKER, { y: 0.42, z: -0.34, r: 0.05, laag: 'glans' }); for (let i = 0; i < 4; i++) b.doos(2.0, 0.6, 0.06, tint(NOTEN, i % 2 ? 0.03 : -0.04), { x: -3.06 + i * 2.04, y: 0.42, z: 0.7, r: 0.025, laag: 'glans' }); }); for (let i = 0; i < 4; i++) { b.draai([[0, 0], [0.05, 0.005], [0.04, 0.03], [0.06, 0.06], [0.05, 0.09], [0, 0.1]], KLEUR.goud, { x: -3.06 + i * 2.04 + (i % 2 ? -0.78 : 0.78), y: 0.42, z: 0.73, rx: P / 2, seg: 20, laag: 'metaal' }); }
  for (const x of [-3.6, 3.6]) for (const z of [-1.0, 0.45]) { const t = V(x, 0.08, z), v = V(x * 1.05, -0.78, z + (z > 0 ? 0.12 : -0.12)); b.tussen(t, v, 0.075, DONKER, { laag: 'glans', stof: 'hout' }); b.bol(0.09, KLEUR.goud, { x: v.x, y: v.y + 0.03, z: v.z, sy: 0.8, laag: 'metaal' }); }
  // --- op de kast: kerstboom ernaast, een schaal oliebollen en een paar klompen
  kerstboom(b, 2.0, { x: 5.7, z: -0.9, y: -0.8, s: 1.9 }, L, 5); b.draai([[0, 0.94], [0.26, 0.94], [0.28, 0.97], [0.2, 1.0], [0.42, 1.1], [0.54, 1.2], [0.56, 1.21], [0.53, 1.17], [0.4, 1.07], [0, 1.03]], '#e8f0ff', { x: -3.75, z: 0.2, seg: 36, laag: 'glans' }); b.ring(0.55, 0.012, '#2f5fc4', { x: -3.75, y: 1.206, z: 0.2, rx: P / 2, laag: 'glans' });
  b.smelt({ zacht: 0.025, cel: 0.05 }, (q) => { const pl = [...Array.from({ length: 6 }, (_, i) => [Math.cos(i * 1.05) * 0.27, 1.19 + (i % 2) * 0.03, Math.sin(i * 1.05) * 0.27]), [0.02, 1.4, 0.02], [-0.16, 1.36, 0.1]]; pl.forEach(([x, y, z], i) => { q.bol(0.17, ['#b0702f', '#a4652a', '#bd7c38'][i % 3], { x: -3.75 + x, y, z: 0.2 + z, sy: 0.9 }); q.bol(0.07, '#8f5522', { x: -3.75 + x + Math.sin(i * 2) * 0.12, y: y + 0.07, z: 0.2 + z + Math.cos(i * 2) * 0.11 }); q.bol(0.115, '#fffaf0', { x: -3.75 + x, y: y + 0.085, z: 0.2 + z, sy: 0.62 }); }); });
  for (const k of [0, 1]) b.groep({ x: 3.5 + k * 0.52, y: 0.94 + 0.265 * 3.1, z: 0.2, ry: -0.25 + k * 0.2, s: 3.1 }, (g) => schoen(g, 'klompen', KLEUR.rood, '#e9e4da', k ? 1 : -1, true));
  // --- schemerlamp en twee gegoten lijsten aan de muur
  b.draai([[0, -0.8], [0.78, -0.8], [0.8, -0.74], [0.5, -0.66], [0.14, -0.6], [0.06, -0.5], [0.05, 0.6], [0.085, 0.68], [0.05, 0.76], [0.05, 4.9], [0.1, 4.96], [0, 5.0]], '#c9b48a', { x: -5.6, z: -0.9, seg: 28, laag: 'metaal' }); b.cil(0.55, 1.05, 1.2, '#ffcf7a', { x: -5.6, y: 5.2, z: -0.9, laag: 'gloei', open: true }); for (const [r, y] of [[0.553, 5.8], [1.053, 4.6]]) b.ring(r, 0.022, '#e0a24a', { x: -5.6, y, z: -0.9, rx: P / 2 }); for (let i = 0; i < 40; i++) { const a = i * TAU / 40; b.tap(0.012, 0.012, 0.14, '#e0a24a', { x: -5.6 + Math.cos(a) * 1.05, y: 4.5, z: -0.9 + Math.sin(a) * 1.05 }); }
  for (const [x, y, w, h] of [[4.7, 5.6, 1.9, 1.4], [-3.5, 6.6, 1.5, 1.15]]) { b.vorm(raam(w + 0.3, h + 0.3, 0.05, w - 0.02, h - 0.02, 0.02), 0.08, KLEUR.goud, { x, y, z: -2.28, r: 0.035, laag: 'metaal' }); b.vorm(raam(w + 0.12, h + 0.12, 0.04, w - 0.02, h - 0.02, 0.02), 0.06, tint(KLEUR.goud, -0.2), { x, y, z: -2.22, r: 0.02, laag: 'metaal' }); b.doos(w + 0.1, h + 0.1, 0.04, '#f3ead6', { x, y, z: -2.33, r: 0 }); }
}
