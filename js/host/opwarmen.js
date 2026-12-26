// Shaders alvast laten vertalen terwijl iedereen in de lobby staat. De videokaart heeft voor elke soort oppervlak onder elke soort belichting een eigen
// programma nodig. Zonder deze lijst gebeurt dat pas bij de eerste keer dat een spel begint, en blijft het gordijn langer dicht.
// Klopt de lijst niet helemaal, dan is dat geen ramp: wat ontbreekt wordt gewoon achter het gordijn vertaald.
import { THREE, MAT } from '../gedeeld/hulp.js';
import { stofVoor } from './bundel.js';

// lampen: [aantal puntlampen, spot, zon met schaduw, mist], en welke oppervlakken daar voorkomen.
// s = gewone stof, k = met kleur per punt, m = met plaatje, l = lagen (het meeste decor); I = veel exemplaren, C = met eigen kleur, 2 = dubbelzijdig, T = doorschijnend, E = lichtgevend plaatje, B = reliëfplaatje, A = met gaten, G = in een bundel (bundel.js)
const SOORTEN = [
  [[0, 0, 1, 1], 'l lG lI lS k kT km2 kIC m m2 mT mB mE s sI s2 sT sT2'],
  [[0, 0, 1, 0], 'l lG lI lS k kT km2 m m2 mT mB s'],
  [[3, 0, 1, 1], 'l lG lI lS k kT km2 m m2 mT mE mEI'],
  [[1, 0, 1, 1], 'l lG lS kIC sIC m mT'],
  [[2, 0, 1, 1], 'l lG lS m mT mI mIC mEI'],
  [[1, 0, 1, 0], 'l lG lI lS kT m m2 mT mA mAI'],
  [[0, 1, 0, 1], 'l lG lS m mT mE'],
  [[6, 0, 1, 1], 'l lG lI lS km2 m m2 mT mE mB'],
];
const VLAK = 'g gG gI k2 k2n kI kIT kITn k kT kT2 m mn mT mTn mT2n m2 mI s sn sT sTn sIC sICn sICT sIT';   // zonder verlichting: g = gloeiend, n = met precies deze kleur

export function* opwarmen(r, env, doel) {
  const wit = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1), geo = new THREE.BufferGeometry(), kleur = new THREE.BufferGeometry(), cam = new THREE.PerspectiveCamera(); wit.needsUpdate = true;
  for (const g of [geo, kleur]) for (const [n, k] of [['position', 3], ['normal', 3], ['uv', 2]]) g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(9 / 3 * k), k)); kleur.setAttribute('color', new THREE.BufferAttribute(new Float32Array(9), 3));
  const stoffen = new Map(), soort = (k, plat) => {
    const s = plat + k; if (stoffen.has(s)) return stoffen.get(s); const o = {}; if (k[0] === 'k') o.vertexColors = true; if (k.includes('m')) o.map = wit; if (k.includes('2')) o.side = THREE.DoubleSide; if (k.includes('T')) { o.transparent = true; } if (k.includes('E')) { o.emissiveMap = wit; o.emissive = '#fff'; } if (k.includes('B')) o.bumpMap = wit; if (k.includes('A')) o.alphaTest = 0.5; if (k.includes('n')) o.toneMapped = false;
    const m = plat ? (k[0] === 'g' ? MAT.gloei : new THREE.MeshBasicMaterial(o)) : k[0] === 'l' ? (k.includes('S') ? MAT.lijf : MAT.mat) : new THREE.MeshStandardMaterial(o); stoffen.set(s, m); return m;
  };
  const maak = (k, plat) => { const m = soort(k, plat), g = 'klg'.includes(k[0]) ? kleur : geo; let o; if (k.includes('I')) { o = new THREE.InstancedMesh(g, m, 1); if (k.includes('C')) o.setColorAt(0, new THREE.Color()); } else if (k.includes('G')) { o = new THREE.BatchedMesh(1, 3, 1, stofVoor(m)); o.addInstance(o.addGeometry(g)); } else if (k.includes('S')) { o = new THREE.SkinnedMesh(g, m); o.bind(new THREE.Skeleton([new THREE.Object3D()])); } else o = new THREE.Mesh(g, m); o.receiveShadow = !plat; return o; };
  const doe = (o, s) => { const d = r.getRenderTarget(); r.setRenderTarget(doel()); try { r.compile(o, cam, s); } finally { r.setRenderTarget(d); } };
  const toneel = ([p, spot, zon, mist]) => { const s = new THREE.Scene(); s.environment = env; if (mist) s.fog = new THREE.Fog('#000', 1, 2); s.add(new THREE.HemisphereLight()); const d = new THREE.DirectionalLight(); d.castShadow = !!zon; s.add(d, d.target); for (let i = 0; i < p; i++) s.add(new THREE.PointLight()); if (spot) { const q = new THREE.SpotLight(); s.add(q, q.target); } return s; };
  for (const [l, lijst] of SOORTEN) { const s = toneel(l); for (const k of lijst.split(' ')) { doe(maak(k, ''), s); yield k; } }
  for (const l of [[0, 0, 1, 1], [0, 0, 1, 0]]) { const s = toneel(l); for (const k of VLAK.split(' ')) { doe(maak(k, 'v'), s); yield k; } }
}
