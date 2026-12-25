// Bouwstenen voor alle 3D-dingen: materialen, een samenvoegende "Bouwer", vlaggen, neonborden en lampjes.
import * as THREE from '../../lib/three.js';

export { THREE };

// ---------------------------------------------------------------- rekenen

export const klem = (v, a, b) => Math.max(a, Math.min(b, v));
export const meng = (a, b, t) => a + (b - a) * t;
export const zacht = (t) => t * t * (3 - 2 * t);
export const TAU = Math.PI * 2;
export const kies = (lijst) => lijst[Math.floor(Math.random() * lijst.length)];
export const tussen = (a, b) => a + Math.random() * (b - a);
export const heel = (a, b) => Math.floor(tussen(a, b + 1));
export function schud(lijst) {
  const l = lijst.slice();
  for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; }
  return l;
}
export function hoekVerschil(a, b) { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; }
// Vaste willekeur, zodat decor er elke keer hetzelfde uitziet.
export function zaadje(n) {
  let s = n >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// ---------------------------------------------------------------- huisstijl

export const KLEUR = {
  nacht: '#0a1f2b', nacht2: '#12384a', fluweel: '#b3122b', rood: '#e0263c', goud: '#ffc53d', goudDonker: '#c98a12',
  room: '#fff4dc', sneeuw: '#f2f8ff', den: '#14693f', groen: '#1fa35c', blauw: '#1d6fd1', fries: '#0b4ea2',
  hout: '#8a5530', houtDonker: '#5d3620', steen: '#8f98a3', steenDonker: '#59626e', zwart: '#1c1b22', wit: '#ffffff', roze: '#ff5fa2',
};
// Herkenningskleur per speler
export const MAX_SPELERS = 12;
export const SPELERKLEUR = ['#ff3d4f', '#2f9bff', '#ffc21f', '#23c268', '#ff7ac0', '#ff8a24', '#9a6bff', '#18d3d0', '#a7dd2f', '#a8623a', '#8fa3b8', '#2a3f9e'];

// ---------------------------------------------------------------- oppervlak: één afwerking voor alles in de wereld
// Alle materialen krijgen hetzelfde fijne reliëf en dezelfde lichte kleurvlekjes, zodat plastic, steen en hout bij elkaar horen.
// Een zachte lichtrand in de kleur van de lucht laat ronde vormen in hun omgeving overlopen.
export const sfeer = {
  ruis_: { value: null }, reli_: { value: 1 }, merk_: { value: 0 },                                   // reli_: hoe sterk het reliëf is, merk_: 1 zolang het grote scherm getekend wordt
  rand_K: { value: new THREE.Color(0.30, 0.25, 0.42) }, nevelK_: { value: new THREE.Color(0.7, 0.6, 0.9) }, nevel_: { value: new THREE.Vector3(-100, -101, 0) },   // nevel_: vanaf hoogte, tot hoogte, sterkte
};
// Naadloze ruis: rood is fijne korrel, groen zijn grote vlekken, blauw zijn lange strepen.
export function ruisveld(r, nx, ny) { const g = Array.from({ length: nx * ny }, () => r()); return (x, y) => { const a = (x - Math.floor(x)) * nx, b = (y - Math.floor(y)) * ny, i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j, U = u * u * (3 - 2 * u), W = v * v * (3 - 2 * v), q = (m, n) => g[(n % ny) * nx + (m % nx)]; return (q(i, j) * (1 - U) + q(i + 1, j) * U) * (1 - W) + (q(i, j + 1) * (1 - U) + q(i + 1, j + 1) * U) * W; }; }
export const ruisPlaat = () => (sfeer.ruis_.value ??= ruisTextuur());
function ruisTextuur() {
  const N = 256, d = new Uint8Array(N * N * 4), r = zaadje(4711), veld = (nx, ny) => ruisveld(r, nx, ny);
  const f1 = veld(32, 32), f2 = veld(64, 64), f3 = veld(128, 128), g1 = veld(4, 4), g2 = veld(8, 8), g3 = veld(16, 16), s1 = veld(64, 3), s2 = veld(128, 5);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = i / N, y = j / N, k = (j * N + i) * 4; d[k] = 255 * (f1(x, y) * 0.4 + f2(x, y) * 0.35 + f3(x, y) * 0.25); d[k + 1] = 255 * (g1(x, y) * 0.5 + g2(x, y) * 0.3 + g3(x, y) * 0.2); d[k + 2] = 255 * (s1(x, y) * 0.6 + s2(x, y) * 0.4); d[k + 3] = 255; }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true; t.userData.gedeeld = true; return t;
}
THREE.MeshStandardMaterial.prototype.onBeforeCompile = function (s) {
  ruisPlaat(); for (const k of ['ruis_', 'reli_', 'rand_K', 'nevelK_', 'nevel_']) s.uniforms[k] = sfeer[k];
  s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
varying vec3 vOP_, vON_; varying float vWY_;`).replace('#include <project_vertex>', `#include <project_vertex>
{ vec4 o_ = vec4(transformed, 1.0); vec3 n_ = objectNormal;
#ifdef USE_INSTANCING
 o_ = instanceMatrix * o_; n_ = mat3(instanceMatrix) * n_;
#endif
 vOP_ = o_.xyz * length(modelMatrix[0].xyz); vON_ = n_; vWY_ = (modelMatrix * o_).y; }`);
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vOP_, vON_; varying float vWY_; uniform sampler2D ruis_; uniform float reli_; uniform vec3 rand_K, nevelK_, nevel_; float korrel_ = 0.0;`)
    .replace('#include <color_fragment>', `#include <color_fragment>
if (reli_ > 0.01) { vec3 b_ = abs(vON_); b_ *= b_; b_ *= b_; b_ /= max(b_.x + b_.y + b_.z, 1e-4); vec3 p_ = vOP_ * 0.62; vec3 r_ = texture2D(ruis_, p_.zy).rgb * b_.x + texture2D(ruis_, p_.xz).rgb * b_.y + texture2D(ruis_, p_.xy).rgb * b_.z; float g_ = texture2D(ruis_, (p_.xz + p_.y * 0.37) * 0.17).g;
 korrel_ = r_.r - 0.5; diffuseColor.rgb *= 1.0 + reli_ * (korrel_ * 0.07 + (r_.g - 0.5) * 0.13 + (g_ - 0.5) * 0.24); }`)
    .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor * (1.0 + korrel_ * 0.5 * reli_), 0.03, 1.0);`)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
if (reli_ > 0.01) { float h_ = korrel_ * 0.006 * reli_ * min(1.0, roughnessFactor * 1.4); vec3 x_ = dFdx(-vViewPosition), y_ = dFdy(-vViewPosition), a_ = cross(y_, normal), c_ = cross(normal, x_); float d_ = dot(x_, a_) * faceDirection; vec3 q_ = sign(d_) * (dFdx(h_) * a_ + dFdy(h_) * c_); normal = normalize(abs(d_) * normal - q_); }`)
    .replace('#include <opaque_fragment>', `{ vec3 op_ = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); float rand_ = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.6) * (1.0 - smoothstep(0.7, 0.98, dot(normal, op_))); outgoingLight += (diffuseColor.rgb * 0.7 + rand_K * 0.35) * rand_ * 0.42; }
#include <opaque_fragment>`)
    .replace('#include <fog_fragment>', `#include <fog_fragment>
gl_FragColor.rgb = mix(gl_FragColor.rgb, nevelK_, nevel_.z * smoothstep(nevel_.x, nevel_.y, vWY_));`);
};

// ---------------------------------------------------------------- materialen (gedeeld)

export const MAT = {
  mat: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, metalness: 0 }),
  glans: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.24, metalness: 0.02 }),
  metaal: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.26, metalness: 0.85 }),
  gloei: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
  glas: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.08, metalness: 0, transparent: true, opacity: 0.42, depthWrite: false }),
};
for (const m of Object.values(MAT)) m.userData.gedeeld = true;
// Lichtgevend: zet een merkje in het alfakanaal, zodat de nabewerking weet wat er mag gloeien.
export const merkLicht = (m) => { m.onBeforeCompile = (s) => { s.uniforms.merk_ = sfeer.merk_; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float merk_;').replace('#include <fog_fragment>', '#include <fog_fragment>\ngl_FragColor.a *= 1.0 - merk_;'); }; m.customProgramCacheKey = () => 'licht'; return m; };
merkLicht(MAT.gloei);

const kleurCache = new Map();
export function kleur(k) {
  if (k && k.isColor) return k;
  let c = kleurCache.get(k);
  if (!c) { c = new THREE.Color(k); kleurCache.set(k, c); }
  return c;
}
export function tint(k, f) {   // f > 0 lichter, f < 0 donkerder
  const c = kleur(k).clone();
  return f >= 0 ? c.lerp(kleur('#ffffff'), f) : c.lerp(kleur('#000000'), -f);
}

const geoCache = new Map();
function geo(sleutel, maak) {
  let g = geoCache.get(sleutel);
  if (!g) { g = maak(); geoCache.set(sleutel, g); }
  return g;
}

// ---------------------------------------------------------------- Bouwer
// Verzamelt eenvoudige vormen en voegt ze samen tot een paar meshes (één per materiaal). Zo blijft het tekenen snel.

const _m = new THREE.Matrix4(), _m2 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _v = new THREE.Vector3(), _n3 = new THREE.Matrix3();

export const DETAIL = { grof: false };   // grof: minder vlakjes, voor decor dat je nooit van heel dichtbij ziet
export class Bouwer {
  constructor() { this.lagen = {}; this.stapel = [new THREE.Matrix4()]; this.detail = 1; }

  matrix(o) {
    _e.set(o.rx || 0, o.ry || 0, o.rz || 0, o.orde || 'XYZ');
    const s = o.s ?? 1;
    return _m.compose(_p.set(o.x || 0, o.y || 0, o.z || 0), _q.setFromEuler(_e), _s.set((o.sx ?? 1) * s, (o.sy ?? 1) * s, (o.sz ?? 1) * s));
  }

  groep(o, fn) {
    const m = new THREE.Matrix4().multiplyMatrices(this.stapel[this.stapel.length - 1], this.matrix(o));
    this.stapel.push(m); fn(this); this.stapel.pop();
    return this;
  }

  voeg(g, k, o = {}) {
    const laagNaam = o.laag || 'mat';
    const l = this.lagen[laagNaam] || (this.lagen[laagNaam] = { pos: [], nor: [], kle: [], idx: [], n: 0 });
    const m = _m2.multiplyMatrices(this.stapel[this.stapel.length - 1], this.matrix(o));
    _n3.getNormalMatrix(m);
    const om = m.determinant() < 0;
    const P = g.attributes.position, N = g.attributes.normal, n = P.count;
    const c1 = kleur(k), c2 = o.onder ? kleur(o.onder) : null;
    let yMin = 0, yMax = 1;
    if (c2) { if (!g.boundingBox) g.computeBoundingBox(); yMin = g.boundingBox.min.y; yMax = g.boundingBox.max.y; }
    for (let i = 0; i < n; i++) {
      _v.fromBufferAttribute(P, i);
      let r = c1.r, gr = c1.g, bl = c1.b;
      if (c2) { const t = (_v.y - yMin) / (yMax - yMin || 1); r = meng(c2.r, r, t); gr = meng(c2.g, gr, t); bl = meng(c2.b, bl, t); }
      _v.applyMatrix4(m);
      if (o.vervorm) o.vervorm(_v);
      l.pos.push(_v.x, _v.y, _v.z);
      _v.fromBufferAttribute(N, i).applyMatrix3(_n3).normalize();
      l.nor.push(_v.x, _v.y, _v.z);
      l.kle.push(r, gr, bl);
    }
    const I = g.index;
    const nIdx = I ? I.count : n;
    for (let i = 0; i < nIdx; i += 3) {
      const a = l.n + (I ? I.getX(i) : i), b = l.n + (I ? I.getX(i + 1) : i + 1), c = l.n + (I ? I.getX(i + 2) : i + 2);
      if (om) l.idx.push(a, c, b); else l.idx.push(a, b, c);
    }
    l.n += n;
    return this;
  }

  doos(w, h, d, k, o = {}) {
    const r = o.r ?? Math.min(w, h, d) * 0.14;
    const g = r > 0
      ? geo(`rd${DETAIL.grof ? 1 : 2},${w.toFixed(3)},${h.toFixed(3)},${d.toFixed(3)},${r.toFixed(3)}`, () => new THREE.RoundedBoxGeometry(w, h, d, DETAIL.grof ? 1 : 2, r))
      : geo(`d${w.toFixed(3)},${h.toFixed(3)},${d.toFixed(3)}`, () => new THREE.BoxGeometry(w, h, d));
    return this.voeg(g, k, o);
  }
  bol(r, k, o = {}) {
    const seg = o.seg ? (DETAIL.grof ? Math.min(o.seg, r > 0.6 ? 12 : r > 0.2 ? 10 : r > 0.09 ? 8 : 6) : o.seg) : DETAIL.grof ? (r > 0.9 ? 20 : r > 0.35 ? 13 : r > 0.12 ? 9 : 6) : r > 0.5 ? 28 : r > 0.12 ? 18 : 10;
    const g = geo(`b${seg}`, () => new THREE.SphereGeometry(1, seg, Math.max(6, Math.round(seg * 0.7))));
    return this.voeg(g, k, { ...o, sx: (o.sx ?? 1) * r, sy: (o.sy ?? 1) * r, sz: (o.sz ?? 1) * r });
  }
  kap(r, theta, k, o = {}) {   // bolkapje, van boven tot hoek theta
    const g = geo(`k${theta.toFixed(2)}`, () => new THREE.SphereGeometry(1, 26, 14, 0, TAU, 0, theta));
    return this.voeg(g, k, { ...o, sx: (o.sx ?? 1) * r, sy: (o.sy ?? 1) * r, sz: (o.sz ?? 1) * r });
  }
  cil(rb, ro, h, k, o = {}) {
    const seg = o.seg || (Math.max(rb, ro) > 0.4 ? (DETAIL.grof ? 18 : 28) : DETAIL.grof ? 8 : 14);
    const g = geo(`c${rb.toFixed(3)},${ro.toFixed(3)},${h.toFixed(3)},${seg},${o.open ? 1 : 0}`, () => new THREE.CylinderGeometry(rb, ro, h, seg, 1, !!o.open));
    return this.voeg(g, k, o);
  }
  kegel(r, h, k, o = {}) { return this.cil(0, r, h, k, o); }
  staaf(r, l, k, o = {}) {     // capsule, l = lengte zonder de bolle uiteinden
    const g = geo(`s${DETAIL.grof ? 1 : 0},${r.toFixed(3)},${l.toFixed(3)}`, () => new THREE.CapsuleGeometry(r, l, DETAIL.grof ? 3 : 5, DETAIL.grof ? 7 : 12));
    return this.voeg(g, k, o);
  }
  ring(r, dik, k, o = {}) {
    const g = geo(`r${DETAIL.grof ? 1 : 0},${r.toFixed(3)},${dik.toFixed(3)},${(o.boog || TAU).toFixed(2)}`, () => new THREE.TorusGeometry(r, dik, DETAIL.grof ? 6 : 10, r > 1 ? (DETAIL.grof ? 32 : 48) : DETAIL.grof ? 12 : 24, o.boog || TAU));
    return this.voeg(g, k, o);
  }
  draai(punten, k, o = {}) {   // omwentelingsvorm uit [r, y]-punten
    return this.voeg(new THREE.LatheGeometry(punten.map(([x, y]) => new THREE.Vector2(x, y)), o.seg || 24), k, o);
  }
  vorm(shape, diepte, k, o = {}) {
    const afr = o.r ?? 0;
    const g = new THREE.ExtrudeGeometry(shape, { depth: diepte, bevelEnabled: afr > 0, bevelSize: afr, bevelThickness: afr, bevelSegments: 2, curveSegments: 14 });
    g.translate(0, 0, -diepte / 2);
    return this.voeg(g, k, o);
  }
  tussen(a, b, r, k, o = {}) { // staaf van punt a naar punt b
    const d = new THREE.Vector3().subVectors(b, a), L = d.length();
    if (L < 1e-5) return this;
    const g = geo(`t${r.toFixed(3)},${o.seg || 8}`, () => new THREE.CylinderGeometry(r, r, 1, o.seg || 8));
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
    const e = new THREE.Euler().setFromQuaternion(q);
    return this.voeg(g, k, { ...o, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, z: (a.z + b.z) / 2, rx: e.x, ry: e.y, rz: e.z, sy: L });
  }

  maak(o = {}) {
    const groep = new THREE.Group();
    for (const [naam, l] of Object.entries(this.lagen)) {
      if (!l.n) continue;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(l.pos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(l.nor, 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute(l.kle, 3));
      g.setIndex(l.n > 65535 ? new THREE.Uint32BufferAttribute(l.idx, 1) : new THREE.Uint16BufferAttribute(l.idx, 1));
      const m = new THREE.Mesh(g, (o.mat && o.mat[naam]) || MAT[naam]);
      m.castShadow = naam !== 'gloei' && naam !== 'glas' && o.schaduw !== false;
      m.receiveShadow = naam !== 'gloei' && o.ontvang !== false;
      if (naam === 'glas') m.renderOrder = 2;
      groep.add(m);
    }
    this.lagen = {};
    if (o.x || o.y || o.z) groep.position.set(o.x || 0, o.y || 0, o.z || 0);
    return groep;
  }
}

export function bouw(fn, o) { const b = new Bouwer(); fn(b); return b.maak(o); }

// Alles van een groep opruimen (behalve gedeelde materialen).
export function ruimOp(obj) {
  if (!obj) return;
  obj.traverse((n) => {
    if (n.geometry && !n.geometry.userData.gedeeld) n.geometry.dispose();
    if (n.isLight) n.dispose?.();   // de schaduwkaart van de zon is groot en bleef anders in het geheugen staan
    const ms = Array.isArray(n.material) ? n.material : n.material ? [n.material] : [];
    for (const m of ms) if (!m.userData.gedeeld) { if (m.map && !m.map.userData.gedeeld) m.map.dispose(); m.dispose(); }
  });
  if (obj.parent) obj.parent.remove(obj);
}

// ---------------------------------------------------------------- tekeningen (canvas)

export function doek(w, h, teken) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'); if (teken) teken(x, w, h);
  return c;
}
export function textuur(canvas, o = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (o.herhaal) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(o.herhaal[0], o.herhaal[1]); }
  return t;
}

export function rondRechthoek(x, a, b, w, h, r) { x.beginPath(); x.roundRect(a, b, w, h, r); }

export function pompeblad(x, cx, cy, s, k) {   // het Friese pompeblêd: hartvormig waterlelieblad
  x.save(); x.translate(cx, cy); x.scale(s, s); x.fillStyle = k; x.beginPath();
  x.moveTo(0, 1); x.bezierCurveTo(-0.55, 0.62, -0.95, 0.15, -0.88, -0.38);
  x.bezierCurveTo(-0.8, -0.95, -0.18, -0.98, 0, -0.42);
  x.bezierCurveTo(0.18, -0.98, 0.8, -0.95, 0.88, -0.38);
  x.bezierCurveTo(0.95, 0.15, 0.55, 0.62, 0, 1); x.fill(); x.restore();
}
export function ster(x, cx, cy, r, k, punten = 5, binnen = 0.42) {
  x.fillStyle = k; x.beginPath();
  for (let i = 0; i < punten * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / punten, q = i % 2 ? r * binnen : r; x.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); }
  x.closePath(); x.fill();
}

const VLAGGEN = {
  groningen(x, w, h) {   // kwartieren rood/blauw, wit kruis met daarin een groen kruis
    x.fillStyle = '#d8232f'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#1b4fa0'; x.fillRect(w / 2, 0, w / 2, h / 2); x.fillRect(0, h / 2, w / 2, h / 2);
    const a = h * 0.34, b = h * 0.17;
    x.fillStyle = '#fff'; x.fillRect(0, h / 2 - a / 2, w, a); x.fillRect(w / 2 - a / 2, 0, a, h);
    x.fillStyle = '#009a44'; x.fillRect(0, h / 2 - b / 2, w, b); x.fillRect(w / 2 - b / 2, 0, b, h);
  },
  drenthe(x, w, h) {     // wit, twee rode banen, zwarte toren en zes rode sterren
    x.fillStyle = '#fff'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#d8232f'; x.fillRect(0, h * 0.11, w, h * 0.1); x.fillRect(0, h * 0.79, w, h * 0.1);
    const cx = w / 2, s = h * 0.5, y0 = h * 0.75;
    x.fillStyle = '#17161b';
    x.fillRect(cx - s * 0.22, y0 - s * 0.72, s * 0.44, s * 0.72); x.fillRect(cx - s * 0.3, y0 - s * 0.1, s * 0.6, s * 0.1);
    for (let i = -1; i <= 1; i++) x.fillRect(cx + i * s * 0.19 - s * 0.065, y0 - s * 0.9, s * 0.13, s * 0.2);
    x.fillStyle = '#fff'; x.beginPath(); x.arc(cx, y0 - s * 0.2, s * 0.085, Math.PI, 0); x.lineTo(cx + s * 0.085, y0 - s * 0.02); x.lineTo(cx - s * 0.085, y0 - s * 0.02); x.fill();
    x.fillRect(cx - s * 0.12, y0 - s * 0.55, s * 0.07, s * 0.13); x.fillRect(cx + s * 0.05, y0 - s * 0.55, s * 0.07, s * 0.13);
    for (const kant of [-1, 1]) for (let i = 0; i < 3; i++) ster(x, cx + kant * w * (0.2 + (i === 1 ? 0.1 : 0)), h * (0.33 + i * 0.17), h * 0.07, '#d8232f');
  },
  friesland(x, w, h) {   // schuine blauwe en witte banen met zeven rode pompeblêden
    x.fillStyle = '#fff'; x.fillRect(0, 0, w, h);
    x.save(); x.translate(w / 2, h / 2); x.rotate(-Math.PI / 4);
    const D = Math.hypot(w, h), b = D / 8.4;
    x.fillStyle = '#0b4ea2'; for (let i = -3; i <= 3; i += 2) x.fillRect(-D, i * b - b / 2, D * 2, b);
    const s = b * 0.4;
    for (const [i, n] of [[-2, 2], [0, 3], [2, 2]]) for (let j = 0; j < n; j++) pompeblad(x, (j - (n - 1) / 2) * b * 1.9, i * b, s, '#d8232f');
    x.restore();
  },
  duitsland(x, w, h) { ['#17161b', '#d8232f', '#ffce00'].forEach((k, i) => { x.fillStyle = k; x.fillRect(0, h * i / 3, w, h / 3 + 1); }); },
};
const vlagCache = {};
export function vlagTextuur(naam) {
  if (!vlagCache[naam]) { vlagCache[naam] = textuur(doek(384, 256, VLAGGEN[naam])); vlagCache[naam].userData.gedeeld = true; }
  return vlagCache[naam];
}

// Wapperende vlag aan een stok. Geeft een groep met .wapper(t).
export function vlag(naam, b = 1.5, h = 1, o = {}) {
  const g = new THREE.Group();
  if (o.stok !== false) g.add(bouw((x) => { x.cil(0.035, 0.045, o.stok || 3.2, '#e8e2d0', { y: (o.stok || 3.2) / 2 }); x.bol(0.09, KLEUR.goud, { y: (o.stok || 3.2) + 0.05, laag: 'metaal' }); }));
  const pg = new THREE.PlaneGeometry(b, h, 14, 4); pg.translate(b / 2, 0, 0);
  const doekMesh = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ map: vlagTextuur(naam), side: THREE.DoubleSide, roughness: 0.85 }));
  doekMesh.position.y = (o.stok === false ? 0 : (o.stok || 3.2) - h / 2 - 0.08); doekMesh.castShadow = true;
  g.add(doekMesh);
  const basis = pg.attributes.position.array.slice(), fase = o.fase ?? Math.random() * 6;
  g.wapper = (t) => {
    const p = pg.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = basis[i * 3], y = basis[i * 3 + 1], f = x / b;
      p.setXYZ(i, x * (1 - f * 0.05), y - f * f * 0.12 + Math.sin(t * 3 + x * 2.5 + fase) * 0.03 * f, Math.sin(t * 5 - x * 4 + fase + y) * 0.13 * f);
    }
    p.needsUpdate = true; pg.computeVertexNormals();
  };
  g.wapper(0);
  return g;
}

// Stripletters: gekleurde vulling, zwarte rand en een schaduwrandje eronder. Donkere tekst blijft zonder rand.
const licht = (k) => { const c = new THREE.Color(k); return c.r * 0.3 + c.g * 0.6 + c.b * 0.1; };
export function dikkeLetters(x, tekst, px, py, maat, k = '#fff', achter = null) {
  if (licht(k) > 0.16 && !(achter && licht(achter) > 0.5)) { x.lineJoin = 'round'; x.strokeStyle = '#17060a'; x.lineWidth = maat * 0.2; x.strokeText(tekst, px, py + maat * 0.06); x.strokeText(tekst, px, py); }
  x.fillStyle = k; x.fillText(tekst, px, py);
}

// Bord: tekst op een donkere plaat met een lichtrand. Geeft een mesh (MeshBasicMaterial).
export function bord(tekst, o = {}) {
  const w = o.w || 512, h = o.h || 160;
  const c = doek(w, h, (x) => {
    if (o.achter !== null) { x.fillStyle = o.achter || '#2a0a14'; rondRechthoek(x, 4, 4, w - 8, h - 8, o.rond ?? 26); x.fill(); }
    if (o.rand) { x.lineWidth = o.randDik || 9; x.strokeStyle = o.rand; x.shadowColor = o.rand; x.shadowBlur = 16; rondRechthoek(x, 14, 14, w - 28, h - 28, (o.rond ?? 26) - 8); x.stroke(); x.shadowBlur = 0; }
    const regels = String(tekst).split('\n');
    let maat = o.maat || h * 0.62 / regels.length;
    x.textAlign = 'center'; x.textBaseline = 'middle';
    const zet = () => { x.font = `${o.dik || ''} ${maat}px ${o.lettertype || 'Lilita, Impact, sans-serif'}`; };
    zet(); while (maat > 12 && regels.some((r) => x.measureText(r).width > w - 64)) { maat *= 0.94; zet(); }
    regels.forEach((r, i) => {
      const y = h / 2 + (i - (regels.length - 1) / 2) * maat * 1.12 + maat * 0.05;
      const k = Array.isArray(o.kleur) ? o.kleur[i % o.kleur.length] : (o.kleur || KLEUR.goud);
      dikkeLetters(x, r, w / 2, y, maat, k, o.achter);
    });
    if (o.extra) o.extra(x, w, h);
  });
  const t = textuur(c);
  const breed = o.breed || 2;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(breed, breed * h / w), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, side: o.dubbel ? THREE.DoubleSide : THREE.FrontSide }));
  m.position.set(o.x || 0, o.y || 0, o.z || 0); m.rotation.y = o.ry || 0;
  return m;
}

// ---------------------------------------------------------------- lampjes: duizenden knipperende lampjes in één tekenopdracht

const LAMP_VS = `
attribute vec3 lampKleur; attribute vec4 lampInfo; uniform float tijd; uniform float schaal; uniform float feest;
varying vec3 vK; varying float vF;
void main(){
  float f; float p = lampInfo.x; float soort = lampInfo.y; float sn = lampInfo.z;
  if (soort < 0.5) f = 1.0;
  else if (soort < 1.5) f = 0.32 + 0.68 * smoothstep(-0.25, 0.25, sin(tijd * sn + p * 6.2831));
  else if (soort < 2.5) f = 0.22 + 0.78 * smoothstep(0.55, 0.95, fract(p - tijd * sn));
  else f = 0.35 + 0.65 * pow(abs(sin(tijd * sn + p * 37.0)), 6.0);
  vF = f * mix(1.0, 1.35, feest); vK = lampKleur;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(lampInfo.w * (0.75 + 0.35 * f) * schaal / max(0.1, -mv.z), 1.5, 220.0);
}`;
const LAMP_FS = `
varying vec3 vK; varying float vF;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard;
  float kern = smoothstep(0.34, 0.2, d); float halo = pow(1.0 - d, 2.4);
  vec3 k = vK * halo * 0.62 * vF + mix(vK, vec3(1.0), 0.72) * kern * vF;
  gl_FragColor = vec4(k, (halo * 0.62 + kern) * vF);
  #include <colorspace_fragment>
}`;
export const lampUniform = { tijd: { value: 0 }, schaal: { value: 800 }, feest: { value: 0 } };
// Optellend licht dat ook het merkje voor de nabewerking zet.
export const PLUS = { blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor };
const lampMat = new THREE.ShaderMaterial({ vertexShader: LAMP_VS, fragmentShader: LAMP_FS, uniforms: lampUniform, transparent: true, depthWrite: false, ...PLUS });
lampMat.userData.gedeeld = true;

export class Lampjes {
  constructor() { this.p = []; this.k = []; this.i = []; }
  // soort: 'aan' | 'knipper' | 'loop' | 'twinkel'
  lamp(x, y, z, k = KLEUR.goud, o = {}) {
    const c = kleur(k); this.p.push(x, y, z); this.k.push(c.r, c.g, c.b);
    this.i.push(o.fase ?? Math.random(), { aan: 0, knipper: 1, loop: 2, twinkel: 3 }[o.soort || 'aan'], o.snel ?? 3, o.maat ?? 0.42);
    return this;
  }
  lijn(punten, afstand, kleuren, o = {}) {   // lampjes langs een lijn (lijst Vector3 of [x,y,z])
    const P = punten.map((p) => (p.isVector3 ? p : new THREE.Vector3(...p)));
    const ks = Array.isArray(kleuren) ? kleuren : [kleuren];
    let n = 0, rest = 0; const v = new THREE.Vector3();
    const zak = o.zak || 0;
    for (let i = 1; i < P.length; i++) {
      const L = P[i].distanceTo(P[i - 1]);
      let d = rest;
      for (; d <= L; d += afstand) {
        const f = L ? d / L : 0; v.lerpVectors(P[i - 1], P[i], f);
        this.lamp(v.x, v.y - Math.sin(f * Math.PI) * zak, v.z, ks[n % ks.length], { ...o, fase: o.fase ?? (n % (o.per || 6)) / (o.per || 6) }); n++;
      }
      rest = d - L;
    }
    return this;
  }
  ring(cx, cy, cz, r, n, kleuren, o = {}) {
    const ks = Array.isArray(kleuren) ? kleuren : [kleuren];
    for (let i = 0; i < n; i++) {
      const a = i / n * TAU, c = Math.cos(a) * r, s = Math.sin(a) * r;
      const p = o.vlak === 'xy' ? [cx + c, cy + s, cz] : o.vlak === 'zy' ? [cx, cy + s, cz + c] : [cx + c, cy, cz + s];
      this.lamp(p[0], p[1], p[2], ks[i % ks.length], { ...o, fase: o.fase ?? (i % (o.per || 6)) / (o.per || 6) });
    }
    return this;
  }
  rand(w, h, z, afstand, kleuren, o = {}) {  // lijst van lampjes om een bord heen, midden op (x, y)
    const x = o.x || 0, y = o.y || 0, a = w / 2, b = h / 2;
    return this.lijn([[x - a, y - b, z], [x + a, y - b, z], [x + a, y + b, z], [x - a, y + b, z], [x - a, y - b, z]], afstand, kleuren, { soort: 'loop', snel: 1, ...o });
  }
  maak() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('lampKleur', new THREE.Float32BufferAttribute(this.k, 3));
    g.setAttribute('lampInfo', new THREE.Float32BufferAttribute(this.i, 4));
    const m = new THREE.Points(g, lampMat); m.renderOrder = 5;
    return m;
  }
}

// ---------------------------------------------------------------- losse decorstukken die op meer plekken terugkomen

export function kerstboom(b, h = 3, o = {}, lampen = null, zaad = 1) {
  const r = zaadje(zaad * 97 + 13), x = o.x || 0, y = o.y || 0, z = o.z || 0;
  const g1 = o.kleur || '#1b7a48', g2 = tint(g1, -0.35);
  b.cil(h * 0.045, h * 0.06, h * 0.2, KLEUR.houtDonker, { x, y: y + h * 0.1, z });
  const lagen = 4;
  for (let i = 0; i < lagen; i++) {
    const f = i / lagen, br = h * 0.36 * (1 - f * 0.78), hh = h * 0.36;
    b.kegel(br, hh, g1, { x, y: y + h * (0.16 + f * 0.72) + hh / 2, z, onder: g2, seg: 12, ry: i });
    if (o.sneeuw !== false) b.kegel(br * 0.62, hh * 0.46, KLEUR.sneeuw, { x, y: y + h * (0.16 + f * 0.72) + hh * 0.78, z, seg: 10, ry: i + 0.4 });
    if (lampen) {
      const n = Math.max(5, Math.round(12 * (1 - f * 0.7)));
      for (let j = 0; j < n; j++) { const a = (j + r() * 0.5) / n * TAU; lampen.lamp(x + Math.cos(a) * br * 0.96, y + h * (0.17 + f * 0.72) + r() * 0.05 * h, z + Math.sin(a) * br * 0.96, [KLEUR.goud, KLEUR.rood, '#4fc3ff', '#7dffa0', KLEUR.roze][j % 5], { soort: 'twinkel', snel: 1.5 + r() * 2, maat: 0.1 * h + 0.12 }); }
    }
  }
  const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, q = (i % 2 ? 0.45 : 1) * h * 0.09; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); }
  b.vorm(s, h * 0.03, KLEUR.goud, { x, y: y + h * 1.07, z, laag: 'gloei' });
  if (lampen) lampen.lamp(x, y + h * 1.07, z, KLEUR.goud, { maat: h * 0.36 });
}

export function gloedPlaatje() {    // zachte ronde gloed, voor sprites en deeltjes
  return doek(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
}
let _gloedTex = null;
export function gloed(k, maat, o = {}) {
  if (!_gloedTex) { _gloedTex = textuur(gloedPlaatje()); _gloedTex.userData.gedeeld = true; }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: _gloedTex, color: k, transparent: true, opacity: o.sterk ?? 0.6, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.scale.setScalar(maat); s.position.set(o.x || 0, o.y || 0, o.z || 0);
  return s;
}
let _schaduwGeo = null, _schaduwMat = null;
export function vlekSchaduw(r) {    // goedkope ronde schaduw onder poppetjes
  if (!_schaduwGeo) {
    _schaduwGeo = new THREE.CircleGeometry(1, 24); _schaduwGeo.rotateX(-Math.PI / 2); _schaduwGeo.userData.gedeeld = true;
    const t = textuur(doek(64, 64, (x) => { const g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(0.6, 'rgba(0,0,0,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }));
    t.userData.gedeeld = true;
    _schaduwMat = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }); _schaduwMat.userData.gedeeld = true;
  }
  const m = new THREE.Mesh(_schaduwGeo, _schaduwMat); m.scale.set(r, 1, r); m.position.y = 0.02; m.renderOrder = 1;
  return m;
}
