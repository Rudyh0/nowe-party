// Tekenaar en basisverlichting, gedeeld door het grote scherm en de poppetjesmaker op de telefoon.
import { THREE } from './hulp.js';
import { RoomEnvironment } from '../../lib/three.js';

export function maakTekenaar(canvas, o = {}) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: o.antialias !== false, alpha: !!o.alpha, powerPreference: 'high-performance', stencil: false });
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.0;
  r.shadowMap.enabled = o.schaduw !== false; r.shadowMap.type = THREE.PCFShadowMap;
  return r;
}
const omg = new WeakMap();
export function omgeving(r) {
  if (!omg.has(r)) { const p = new THREE.PMREMGenerator(r); omg.set(r, p.fromScene(new RoomEnvironment(), 0.04).texture); p.dispose(); }
  return omg.get(r);
}
// Zon met schaduw plus hemellicht. Geeft { zon, hemel } terug.
export function basisLicht(scene, o = {}) {
  const hemel = new THREE.HemisphereLight(o.lucht || '#cfe4ff', o.grond || '#6b4a3a', (o.hemel ?? 1.0) * 0.82); scene.add(hemel);
  const zon = new THREE.DirectionalLight(o.kleur || '#ffe8c2', (o.zon ?? 2.2) * 1.06); const p = o.vanaf || [8, 16, 10]; zon.position.set(...p);
  if (o.schaduw !== false) {
    zon.castShadow = true; const m = o.bereik || 14, c = zon.shadow.camera; c.left = -m; c.right = m; c.top = m; c.bottom = -m; c.near = 1; c.far = o.ver || 60;
    zon.shadow.mapSize.setScalar(o.map || 2048); zon.shadow.bias = -0.0006; zon.shadow.normalBias = 0.03; zon.shadow.radius = 3;
  }
  scene.add(zon, zon.target);
  return { zon, hemel };
}
