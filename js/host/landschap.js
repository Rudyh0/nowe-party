// Ondergrond en horizon voor de toneelstukken buiten: glooiende sneeuw, opgeschoven sneeuwranden en heuvels in de verte.
import { THREE, alsGrond, ruisveld, zaadje, klem, meng } from '../gedeeld/hulp.js';

const zachtjes = (a, b, x) => { const t = klem((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const ruis = (zaad) => { const v = ruisveld(zaadje(zaad), 64, 64); return (x, z) => v(x / 64 + 0.5, z / 64 + 0.5); };

// Een golvend veld. vlak(x, z): afstand tot het deel dat plat moet blijven. Geeft { mesh, h(x, z) } terug, zodat bomen en huizen op de grond staan.
export function veld(o) {
  const n = ruis(o.zaad ?? 7), hoog = o.hoog ?? 1.2, [mx, mz] = o.mid || [0, 0], y0 = o.y ?? 0, vlak = o.vlak || (() => 99), van = o.van ?? 1.5, tot = o.tot ?? 9;
  const h = (x, z) => { const f = zachtjes(van, tot, vlak(x, z)); return y0 + f * hoog * (n(x * 0.9, z * 0.9) * 0.75 + n(x * 2.7 + 11, z * 2.7) * 0.25) + (0.25 + f) * 0.10 * (n(x * 7, z * 7 + 5) - 0.5) * (o.hobbel ?? 1); };
  const g = new THREE.PlaneGeometry(o.b, o.d, o.nx ?? Math.round(o.b * 1.4), o.nz ?? Math.round(o.d * 1.4)).rotateX(-Math.PI / 2).translate(mx, 0, mz), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, h(p.getX(i), p.getZ(i))); g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: o.kleur || '#b4c4e4', roughness: 0.95 })); alsGrond(mesh, o.soort || 'sneeuw'); mesh.receiveShadow = true; mesh.userData.vloer = mesh.userData.geenContact = true; return { mesh, h, contact: { y: y0, vorm: g } };
}

// Opgeschoven sneeuw langs een lijn. punten: [x, z, richting x, richting z, mag er sneeuw liggen?], c = afstand tot de lijn
export function wal(punten, o = {}) {
  const n = ruis(o.zaad ?? 3), br = o.br ?? 0.9, H = o.h ?? 0.5, pos = [], idx = [], K = 6, L = punten.length; let len = 0;
  punten.forEach(([x, z, nx, nz, mag = 1], i) => { if (i) len += Math.hypot(x - punten[i - 1][0], z - punten[i - 1][1]); const bol = 0.55 + 0.9 * n(len * 3.1, 3) , w = br * (0.75 + 0.5 * n(len * 2.3, 40)); for (let k = 0; k <= K; k++) { const t = k / K * 2 - 1, q = (o.c ?? 0) + t * w; pos.push(x + nx * q, (o.y ?? 0) - 0.05 + (mag ? H * bol * Math.sqrt(Math.max(0, 1 - t * t)) * (0.85 + 0.3 * n(len * 9, k * 7)) : -0.1), z + nz * q); } });
  for (let i = 0; i < L - (o.open ? 1 : 0); i++) for (let k = 0; k < K; k++) { const a = i * (K + 1) + k, b = ((i + 1) % L) * (K + 1) + k; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const N = g.attributes.normal; let som = 0; for (let i = 0; i < N.count; i++) som += N.getY(i); if (som < 0) { for (let i = 0; i < idx.length; i += 3) [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]]; g.setIndex(idx); g.computeVertexNormals(); }
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: o.kleur || '#eef4ff', roughness: 0.95 })); alsGrond(m, 'sneeuw'); m.castShadow = m.receiveShadow = true; return m;
}

// Heuvels met bossen aan de horizon, in lagen die steeds meer in de nevel verdwijnen. lagen: [[afstand, hoogte, kleur, bomen?]], van dichtbij naar ver weg.
export function horizon(o) {
  const pos = [], kl = [], idx = [], [mx, mz] = o.mid || [0, 0], van = o.van ?? -Math.PI * 0.62, tot = o.tot ?? Math.PI * 0.62, y0 = o.y ?? 0, rond = tot - van > 6.28; let nr = o.zaad ?? 1;
  for (const [R, H, k, bomen] of o.lagen) {
    const n = ruis(nr++ * 13), N = Math.round((tot - van) * 60), A = new THREE.Color(k), B = A.clone().lerp(new THREE.Color(o.voet || '#ffffff'), 0.35), n0 = pos.length / 3, r = zaadje(nr * 7), h1 = (f) => H * (0.35 + 0.65 * n(f * 9, 5) ** 1.2 + 0.12 * n(f * 34, 9)), hg = (f) => { if (!rond || f < 0.9) return h1(f); const u = (f - 0.9) * 10; return meng(h1(f), h1(f - 1), u * u * (3 - 2 * u)); };   // helemaal rond: het einde loopt over in het begin
    for (let i = 0; i <= N; i++) { const f = i / N, a = meng(van, tot, f), x = mx + Math.sin(a) * R, z = mz - Math.cos(a) * R; pos.push(x, y0 - 2, z, x, y0 + hg(f), z); kl.push(B.r, B.g, B.b, A.r, A.g, A.b); if (i < N) { const p = n0 + i * 2; idx.push(p, p + 2, p + 1, p + 1, p + 2, p + 3); } }
    if (bomen) { const C = new THREE.Color(bomen); for (let i = 0; i < N * 2.2; i++) { const f = r(), a = meng(van, tot, f); if (n(f * 21, 50) < 0.46) continue; const x = mx + Math.sin(a) * (R - 0.4), z = mz - Math.cos(a) * (R - 0.4), h = R * 0.018 * (0.7 + r() * 0.8), w = h * 0.24, y = y0 + hg(f) * (0.72 + 0.3 * r()) - 0.1, q = pos.length / 3, tx = Math.cos(a), tz = Math.sin(a); for (let j = 0; j < 3; j++) { const W = w * (1 - j * 0.26), b = y + h * j * 0.27; pos.push(x - tx * W, b, z - tz * W, x + tx * W, b, z + tz * W, x, b + h * 0.46, z); idx.push(q + j * 3, q + j * 3 + 1, q + j * 3 + 2); const l = 0.9 + r() * 0.25; for (let e = 0; e < 3; e++) kl.push(C.r * l, C.g * l, C.b * l); } } }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(kl, 3)); g.setIndex(idx); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })); m.renderOrder = -4; m.userData.geenContact = m.userData.vrij = true; return m;
}

// De verte bij een avondlucht: drie rijen besneeuwde heuvels met dennen, van donker dichtbij naar de kleur van de lucht ver weg.
export function verte(onder, gloed, o = {}) {
  const O = new THREE.Color(onder), G = new THREE.Color(gloed), k = (l, g, w = 0) => '#' + O.clone().multiplyScalar(l).lerp(G, g).lerp(new THREE.Color('#ffffff'), w).getHexString(), s = o.s ?? 1, w = o.wit ?? 0;
  return horizon({ zaad: o.zaad ?? 1, y: o.y ?? 0, mid: o.mid, van: o.van, tot: o.tot, voet: k(1, 0.25, w), lagen: [[60 * s, 6.5 * s, k(0.62, 0.02, w), k(0.30, 0.0, w * 0.4)], [74 * s, 11 * s, k(0.85, 0.12, w), k(0.55, 0.04, w * 0.6)], [92 * s, 17 * s, k(1.0, 0.30, w), null]] });
}
