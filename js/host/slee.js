// De slee van de kerstman: vier rendieren in een echt tuig, met boom, strengen en teugels die tot in zijn handen lopen.
import { THREE, DETAIL, bouw, KLEUR, tint, TAU } from '../gedeeld/hulp.js';
import { Poppetje } from '../gedeeld/poppetje.js';
import { cadeau } from './decor.js';

const P = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), LEER = '#6e3a1d', VACHT = '#a5713f', LICHT = '#e6cfa8', GEWEI = '#cdb089';

// Lijf, hals, kop en gewei uit één stuk; de poten komen er los onder (zie poten). Kijkt naar +z, rug op ongeveer 1.2.
export function rendier(b, tuig = true) {
  b.smelt({ zacht: 0.06, cel: 0.031, stof: 'bont' }, (s) => {
    s.tussen(V(0, 0.95, -0.36), V(0, 0.97, 0.3), 0.19, VACHT, { eind: 0.2 }); s.bol(0.165, LICHT, { y: 0.86, z: -0.05, sz: 1.9, sy: 0.75 });   // romp met lichte buik
    for (const q of [-1, 1]) { s.bol(0.125, VACHT, { x: q * 0.105, y: 0.87, z: -0.36, sy: 1.25 }); s.bol(0.115, VACHT, { x: q * 0.105, y: 0.88, z: 0.27, sy: 1.2 }); }
    s.tussen(V(0, 1.02, 0.32), V(0, 1.42, 0.56), 0.135, VACHT, { eind: 0.082 }); s.bol(0.12, LICHT, { y: 1.05, z: 0.42, sy: 1.35 }); s.bol(0.06, LICHT, { y: 1.05, z: -0.56, sz: 1.3, rx: 0.5 });   // hals met witte kraag, staartje
  });
  b.smelt({ zacht: 0.03, cel: 0.02, stof: 'bont' }, (s) => {
    s.bol(0.105, VACHT, { y: 1.5, z: 0.6, sz: 1.1 }); s.tussen(V(0, 1.49, 0.62), V(0, 1.41, 0.88), 0.088, VACHT, { eind: 0.058 }); s.bol(0.064, LICHT, { y: 1.4, z: 0.9, sz: 1.15 });   // kop en snuit
    for (const q of [-1, 1]) { s.tussen(V(q * 0.08, 1.55, 0.54), V(q * 0.23, 1.585, 0.46), 0.04, VACHT, { eind: 0.018 }); s.bol(0.03, VACHT, { x: q * 0.066, y: 1.545, z: 0.69 }); }
  });
  b.bol(0.03, '#2a1c18', { y: 1.43, z: 0.962, sx: 1.2, laag: 'glans' }); for (const q of [-1, 1]) { b.bol(0.024, '#1b1214', { x: q * 0.094, y: 1.515, z: 0.685, laag: 'glans' }); b.bol(0.007, '#fff', { x: q * 0.115, y: 1.526, z: 0.694 }); }
  // gewei: elke tak loopt naar een punt
  const tak = (p, r) => { for (let i = 1; i < p.length; i++) { const a = p[i - 1], c = p[i], d = c.clone().sub(a), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize())), m = a.clone().add(c).multiplyScalar(0.5); b.tap(r * (1 - i / p.length * 0.72), r * (1 - (i - 1) / p.length * 0.72), d.length(), GEWEI, { x: m.x, y: m.y, z: m.z, rx: e.x, ry: e.y, rz: e.z, stof: 'hout' }); } };
  for (const q of [-1, 1]) { tak([V(q * 0.05, 1.58, 0.54), V(q * 0.13, 1.7, 0.46), V(q * 0.235, 1.83, 0.42), V(q * 0.28, 1.98, 0.44), V(q * 0.23, 2.13, 0.53)], 0.03); tak([V(q * 0.13, 1.7, 0.46), V(q * 0.13, 1.79, 0.58), V(q * 0.1, 1.9, 0.64)], 0.02); tak([V(q * 0.235, 1.83, 0.42), V(q * 0.33, 1.92, 0.36), V(q * 0.38, 2.04, 0.36)], 0.02); tak([V(q * 0.275, 1.96, 0.44), V(q * 0.21, 2.03, 0.35), V(q * 0.2, 2.12, 0.31)], 0.018); }
  if (!tuig) return;
  // tuig: gareel om de hals, buikriem, borstriem, strengen langs de flanken en een hoofdstel
  b.ring(0.178, 0.036, KLEUR.rood, { y: 1.115, z: 0.395, rx: -0.92, sy: 1.1, stof: 'stof' }); b.ring(0.218, 0.02, LEER, { y: 0.93, z: -0.02, sy: 1.1 }); b.ring(0.205, 0.05, KLEUR.rood, { y: 0.965, z: -0.02, boog: P * 0.62, rz: P * 0.19, sz: 2.0, stof: 'stof' });
  for (let i = 0; i < 7; i++) { const a = P + 0.35 + i * (P - 0.7) / 6, x = Math.cos(a) * 0.186, h = Math.sin(a) * 0.206; b.bol(0.032, KLEUR.goud, { x, y: 1.09 + h * 0.606, z: 0.405 - h * 0.795, laag: 'metaal' }); }
  for (const q of [-1, 1]) { b.tussen(V(q * 0.185, 1.09, 0.42), V(q * 0.236, 1.0, 0.27), 0.016, LEER); b.tussen(V(q * 0.236, 1.0, 0.27), V(q * 0.232, 0.94, -0.02), 0.016, LEER); b.tussen(V(q * 0.232, 0.94, -0.02), V(q * 0.252, 0.9, -0.36), 0.016, LEER); b.tussen(V(q * 0.252, 0.9, -0.36), V(q * 0.235, 0.86, -0.62), 0.016, LEER); b.ring(0.028, 0.009, KLEUR.goud, { x: q * 0.246, y: 0.94, z: -0.02, ry: P / 2, laag: 'metaal' }); b.tussen(V(q * 0.071, 1.42, 0.82), V(q * 0.108, 1.55, 0.585), 0.01, LEER); b.ring(0.02, 0.007, KLEUR.goud, { x: q * 0.078, y: 1.41, z: 0.82, ry: P / 2, laag: 'metaal' }); }
  b.ring(0.068, 0.011, LEER, { y: 1.425, z: 0.82, rx: 0.3 }); b.ring(0.108, 0.011, LEER, { y: 1.5, z: 0.585, rx: 0.1 });
}
export function poten(b, sch) { for (const q of [-1, 1]) b.groep({ x: q * 0.115, rx: q * sch }, (g) => { g.van('bont', () => { g.tap(0.075, 0.042, 0.33, VACHT, { y: -0.14, z: 0.025, rx: -0.15 }); g.tap(0.042, 0.033, 0.29, VACHT, { y: -0.435, z: -0.01, rx: 0.42, onder: tint(VACHT, -0.35) }); }); g.cil(0.036, 0.05, 0.085, '#2b211f', { y: -0.62, z: -0.08, rx: 0.3 }); }); }

const kettinglijn = (b, a, c, zak, r, k, n = 7) => { let v = a; for (let i = 1; i <= n; i++) { const f = i / n, w = a.clone().lerp(c, f); w.y -= Math.sin(f * P) * zak; b.tussen(v, w, r, k, { seg: 6 }); v = w; } };
function buis(b, punten, r, k, o = {}) { b.voeg(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(punten, false, 'centripetal'), punten.length * 5, r, o.seg || 8), k, o); for (const p of [punten[0], punten.at(-1)]) b.bol(r * 1.25, k, { x: p.x, y: p.y, z: p.z, laag: o.laag }); }

export function kerstslee() {
  const g0 = DETAIL.grof; DETAIL.grof = true; const g = new THREE.Group(), S = 0.8, RIJ = [2.5, 4.25], X = 0.47, wagen = new THREE.Group(); g.add(wagen);
  // zijkant van de bak: hoge rugleuning met krul, laag in het midden, voorkant krult omhoog
  const z = new THREE.Shape(); z.moveTo(-0.62, 0.3); z.bezierCurveTo(-0.95, 0.42, -0.88, 0.8, -1.0, 1.14); z.bezierCurveTo(-1.08, 1.34, -0.82, 1.42, -0.76, 1.22); z.bezierCurveTo(-0.7, 0.95, -0.5, 0.74, -0.1, 0.72); z.bezierCurveTo(0.3, 0.7, 0.5, 0.76, 0.66, 1.0); z.bezierCurveTo(0.76, 1.16, 0.98, 1.08, 0.92, 0.92); z.bezierCurveTo(0.84, 0.68, 0.82, 0.36, 0.5, 0.3); z.closePath();
  const rand = [V(0, 1.19, -0.87), V(0, 1.3, -0.95), V(0, 1.33, -0.84), V(0, 1.2, -0.755), V(0, 0.95, -0.63), V(0, 0.79, -0.4), V(0, 0.735, -0.1), V(0, 0.735, 0.2), V(0, 0.82, 0.5), V(0, 1.0, 0.68), V(0, 1.1, 0.83), V(0, 1.03, 0.94), V(0, 0.95, 0.88)];
  wagen.add(bouw((b) => {
    for (const q of [-1, 1]) b.vorm(z, 0.05, '#b8142c', { x: q * 0.44, ry: -P / 2, r: 0.03, laag: 'glans' });
    b.smelt({ zacht: 0.03, cel: 0.04 }, (s) => { s.doos(0.86, 0.1, 1.35, '#7d0c1c', { y: 0.36, z: -0.02 }); s.doos(0.86, 0.86, 0.09, '#8a0f20', { y: 0.8, z: -0.82, rx: -0.2 }); s.doos(0.86, 0.6, 0.08, '#8a0f20', { y: 0.68, z: 0.76, rx: 0.32 }); });
    b.doos(0.84, 0.24, 0.52, '#7a4a2a', { y: 0.5, z: -0.46, r: 0.04 }); b.doos(0.82, 0.13, 0.56, '#f3e3c4', { y: 0.65, z: -0.44, r: 0.06, stof: 'bont' }); b.doos(0.8, 0.52, 0.12, '#f3e3c4', { y: 0.98, z: -0.73, rx: -0.2, r: 0.055, stof: 'bont' });   // bankje met schapenvacht
    for (const q of [-1, 1]) {
      buis(b, rand.map((p) => V(q * 0.47, p.y, p.z)), 0.026, KLEUR.goud, { laag: 'metaal' }); b.ring(0.13, 0.016, KLEUR.goud, { x: q * 0.505, y: 0.52, z: -0.05, ry: P / 2, laag: 'metaal' }); for (let i = 0; i < 5; i++) b.bol(0.03, KLEUR.goud, { x: q * 0.505, y: 0.52 + Math.cos(i * TAU / 5) * 0.07, z: -0.05 + Math.sin(i * TAU / 5) * 0.07, sx: 0.5, laag: 'metaal' });
      // glij-ijzer met krul en drie stijlen tot aan de bak
      buis(b, [V(q * 0.4, 0.09, -1.15), V(q * 0.4, 0.03, -0.9), V(q * 0.4, 0.02, 0), V(q * 0.4, 0.04, 0.85), V(q * 0.4, 0.2, 1.2), V(q * 0.4, 0.46, 1.33), V(q * 0.4, 0.63, 1.2), V(q * 0.4, 0.56, 1.05), V(q * 0.4, 0.46, 1.1)], 0.03, KLEUR.goud, { laag: 'metaal' }); for (const [a, c] of [[-0.62, -0.5], [0, 0], [0.56, 0.44]]) b.tussen(V(q * 0.4, 0.03, a), V(q * 0.4, 0.33, c), 0.026, KLEUR.goud, { laag: 'metaal' });
    }
    for (const c of [-0.56, 0.5]) b.tussen(V(-0.4, 0.18, c), V(0.4, 0.18, c), 0.024, KLEUR.goud, { laag: 'metaal' });
    // zak met cadeaus achterop, op een rekje dat aan de rugleuning vastzit
    b.doos(0.8, 0.06, 0.62, '#7a4a2a', { y: 0.46, z: -1.18, r: 0.02 }); for (const q of [-0.3, 0.3]) { b.tussen(V(q, 0.44, -1.4), V(q, 0.36, -0.7), 0.025, KLEUR.goud, { laag: 'metaal' }); b.tussen(V(q, 0.46, -1.44), V(q, 0.05, -1.0), 0.022, KLEUR.goud, { laag: 'metaal' }); }
    b.van('stof', () => { b.draai([[0, 0.49], [0.26, 0.5], [0.35, 0.62], [0.36, 0.86], [0.29, 1.1], [0.17, 1.24], [0.15, 1.28], [0.24, 1.36], [0.26, 1.42], [0.2, 1.4], [0, 1.36]], '#8a5a34', { z: -1.2, seg: 20, onder: '#6c4425' }); }); b.ring(0.165, 0.022, KLEUR.goud, { y: 1.27, z: -1.2, rx: P / 2 }); cadeau(b, -0.06, 1.36, -1.24, 0.22, '#1fa35c', KLEUR.goud, 0.5); cadeau(b, 0.1, 1.34, -1.12, 0.18, '#2f9bff', '#fff', -0.4);
    b.smelt({ zacht: 0.05, cel: 0.024, stof: 'stof' }, (s) => { s.doos(0.74, 0.16, 0.44, '#1c6b43', { y: 0.86, z: -0.04, r: 0.07 }); s.doos(0.74, 0.36, 0.1, '#1c6b43', { y: 0.7, z: 0.2, rx: 0.12, r: 0.05 }); }); for (const x of [-0.2, 0.2]) b.doos(0.05, 0.012, 0.4, KLEUR.goud, { x, y: 0.946, z: -0.05, r: 0.004 });   // plaid over de knieën
    // boom tussen de rendieren, met een dwarshout achter elk paar
    b.tussen(V(0, 0.42, 0.7), V(0, 0.62, RIJ[1] + 0.32), 0.036, '#7a4a2a'); for (const h of RIJ) { const c = h - 0.62, y = 0.45 + (c - 0.7) * 0.052; b.tussen(V(-0.76, y, c), V(0.76, y, c), 0.03, '#7a4a2a'); for (const q of [-1, 1]) b.bol(0.04, KLEUR.goud, { x: q * 0.76, y, z: c, laag: 'metaal' }); for (const q of [-1, 1]) for (const k of [-1, 1]) b.tussen(V(q * X + k * 0.235 * S, 0.86 * S - 0.1, h - 0.62 * S), V(q * X + k * 0.25, y, c), 0.016, LEER); }
    for (const h of RIJ) for (const q of [-1, 1]) b.groep({ x: q * X, y: -0.1, z: h, s: S }, (d) => rendier(d));
    for (const h of RIJ) b.tussen(V(-X + 0.2, 0.96 * S - 0.1, h + 0.39 * S), V(X - 0.2, 0.96 * S - 0.1, h + 0.39 * S), 0.016, LEER);   // borstriem houdt het paar bij de boom
  }));
  DETAIL.grof = g0; const benen = []; for (const h of RIJ) for (const q of [-1, 1]) for (const k of [0.27, -0.36]) { DETAIL.grof = true; const n = bouw((b) => poten(b, 0.24)); DETAIL.grof = g0; n.position.set(q * X, 0.88 * S - 0.1, h + k * S); n.scale.setScalar(S); g.add(n); benen.push([n, h * 0.9 + q * 0.7 + (k < 0 ? 2.3 : 0)]); }
  // de kerstman zelf, met de teugels in zijn handen
  const pop = new Poppetje({ g: 'm', huid: 1, haar: 'kort', haarkleur: 7, hoed: 'kerstmuts', gezicht: 'blij', baard: 'kerstman', makeup: 'geen', top: 'santa', topkleur: 0, broek: 'joggingbroek', broekkleur: 0, schoen: 'laarzen', obj: 'geen', dik: 0.8 }, { schaduw: false }); pop.zet('stuur'); pop.obj.position.set(0, 0.32, -0.36); pop.obj.scale.setScalar(0.88); g.add(pop.obj); pop.update(0, true); g.updateMatrixWorld(true);
  const hL = V(0, 0, 0), hR = V(0, 0, 0); pop.g.hL.getWorldPosition(hL); pop.g.hR.getWorldPosition(hR);
  g.add(bouw((b) => { for (const [q, h] of [[1, hL], [-1, hR]]) { h.y -= 0.03; const kraag = (r) => V(q * (X + 0.02), 1.235 * S - 0.1, r + 0.29 * S), mond = (r) => V(q * X + q * 0.078 * S, 1.41 * S - 0.1, r + 0.82 * S); for (const r of RIJ) b.ring(0.028, 0.008, KLEUR.goud, { x: kraag(r).x, y: kraag(r).y, z: kraag(r).z, laag: 'metaal' }); b.bol(0.03, LEER, { x: h.x, y: h.y, z: h.z }); const oog = V(q * 0.27, 1.05, 0.86); b.ring(0.026, 0.008, KLEUR.goud, { x: oog.x, y: oog.y, z: oog.z, laag: 'metaal' }); b.tussen(V(oog.x, 0.9, 0.84), V(oog.x, 1.025, 0.86), 0.012, KLEUR.goud, { laag: 'metaal' }); kettinglijn(b, h, oog, 0.03, 0.012, LEER, 4); kettinglijn(b, oog, kraag(RIJ[0]), 0.09, 0.012, LEER); kettinglijn(b, kraag(RIJ[0]), mond(RIJ[0]), 0.02, 0.01, LEER, 3); kettinglijn(b, kraag(RIJ[0]), kraag(RIJ[1]), 0.1, 0.012, LEER); kettinglijn(b, kraag(RIJ[1]), mond(RIJ[1]), 0.02, 0.01, LEER, 3); for (const r of RIJ) { const m = mond(r); m.x = q * X - q * 0.078 * S; kettinglijn(b, kraag(r), m, 0.02, 0.01, LEER, 3); } } }));
  g.pop = pop; g.beweeg = (dt, t) => { for (const [n, f] of benen) n.rotation.x = Math.sin(t * 7.5 + f) * 0.62; pop.nu.y = 0; pop.update(dt); };
  return g;
}
