// Bouwstenen voor alle 3D-dingen: materialen, een samenvoegende "Bouwer", vlaggen, neonborden en lampjes.
import * as THREE from '../../lib/three.js';
import { deel, smelt } from './smelt.js';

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
attribute float stof_; varying vec3 vOP_, vON_; varying float vWY_, vSt_;`).replace('#include <project_vertex>', `#include <project_vertex>
{ vec4 o_ = vec4(transformed, 1.0); vec3 n_ = objectNormal;
#ifdef USE_INSTANCING
 o_ = instanceMatrix * o_; n_ = mat3(instanceMatrix) * n_;
#endif
 vOP_ = o_.xyz * length(modelMatrix[0].xyz); vON_ = n_; vWY_ = (modelMatrix * o_).y; vSt_ = stof_; }`);
  // Per stofsoort: x = sterkte van het reliëf, y = kleurvlekjes, z = maat van de korrel, w = ruwheid (0 = die van het materiaal)
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vOP_, vON_; varying float vWY_, vSt_; uniform sampler2D ruis_; uniform float reli_; uniform vec3 rand_K, nevelK_, nevel_; float korrel_ = 0.0;
vec4 soort_(float s) { return s < 0.5 ? vec4(0.42, 0.62, 1.0, 0.0) : s < 1.5 ? vec4(0.1, 0.12, 1.3, 0.5) : s < 2.5 ? vec4(1.0, 0.95, 1.0, 0.5) : s < 3.5 ? vec4(0.6, 0.16, 2.6, 0.9) : s < 4.5 ? vec4(1.9, 0.9, 2.2, 1.0) : s < 5.5 ? vec4(0.3, 1.5, 1.0, 0.0) : vec4(0.0, 0.0, 1.0, 0.0); }`)
    .replace('#include <color_fragment>', `#include <color_fragment>
vec4 stf_ = soort_(vSt_); float haar_ = step(1.5, vSt_) * step(vSt_, 2.5), hout_ = step(4.5, vSt_) * step(vSt_, 5.5);
if (reli_ > 0.01) { vec3 b_ = abs(vON_); b_ *= b_; b_ *= b_; b_ /= max(b_.x + b_.y + b_.z, 1e-4); vec3 p_ = vOP_ * 0.62 * stf_.z; vec2 lok_ = haar_ > 0.5 ? vec2(atan(abs(vOP_.x), vOP_.z) * 0.95, vOP_.y * 0.7) : vec2(p_.y * 1.6 + p_.z * 1.6, p_.x * 0.12); b_ = mix(b_, vec3(1.0, 0.0, 0.0), max(haar_, hout_)); vec3 r_ = texture2D(ruis_, mix(p_.zy, lok_, max(haar_, hout_))).rgb * b_.x + texture2D(ruis_, p_.xz).rgb * b_.y + texture2D(ruis_, p_.xy).rgb * b_.z; r_ = mix(r_, r_.bbb, max(haar_, hout_)); float g_ = texture2D(ruis_, (p_.xz + p_.y * 0.37) * 0.17).g;
 korrel_ = r_.r - 0.5; diffuseColor.rgb *= 1.0 + reli_ * stf_.y * (korrel_ * 0.07 * (1.0 + 3.0 * max(haar_, hout_)) + (r_.g - 0.5) * 0.13 + (g_ - 0.5) * 0.24); }`)
    .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
if (stf_.w > 0.0) roughnessFactor = max(stf_.w, 0.0); roughnessFactor = clamp(roughnessFactor * (1.0 + korrel_ * 0.5 * reli_ * min(1.0, stf_.y)), 0.03, 1.0);`)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
if (reli_ > 0.01) { float h_ = korrel_ * 0.006 * reli_ * stf_.x * min(1.0, roughnessFactor * 1.4) * (1.0 - 0.88 * metalness) / stf_.z; vec3 x_ = dFdx(-vViewPosition), y_ = dFdy(-vViewPosition), a_ = cross(y_, normal), c_ = cross(normal, x_); float d_ = dot(x_, a_) * faceDirection; vec3 q_ = sign(d_) * (dFdx(h_) * a_ + dFdy(h_) * c_); normal = normalize(abs(d_) * normal - q_); }`)
    .replace('#include <opaque_fragment>', `{ vec3 op_ = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); float nv_ = saturate(dot(normal, normalize(vViewPosition))), rand_ = pow(1.0 - nv_, 2.6) * (1.0 - smoothstep(0.7, 0.98, dot(normal, op_))), huid_ = step(0.5, vSt_) * step(vSt_, 1.5), pluis_ = step(2.5, vSt_) * step(vSt_, 4.5);
 outgoingLight += (diffuseColor.rgb * 0.7 + rand_K * 0.35) * rand_ * 0.42 * (1.0 - huid_ * 0.45); outgoingLight += diffuseColor.rgb * vec3(0.30, 0.06, 0.02) * huid_ * pow(1.0 - nv_, 1.6) * 0.8; outgoingLight += diffuseColor.rgb * pluis_ * pow(1.0 - nv_, 3.0) * 0.16; }
#include <opaque_fragment>`)
    .replace('#include <fog_fragment>', `#include <fog_fragment>
gl_FragColor.rgb = mix(gl_FragColor.rgb, nevelK_, nevel_.z * smoothstep(nevel_.x, nevel_.y, vWY_));`);
};

// ---------------------------------------------------------------- materialen (gedeeld)

// Stofsoorten: hetzelfde materiaal, maar huid is glad en warm, haar heeft lokken, stof een fijn weefsel en bont is pluizig.
export const STOF = { gewoon: 0, huid: 1, haar: 2, stof: 3, bont: 4, hout: 5, glad: 6 };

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
// Cilinder of kegel met een afgeronde rand boven en onder, zodat het licht er mooi omheen loopt. Kost niet meer punten dan een gewone.
function rondeCil(rb, ro, h, seg) {
  const g = new THREE.BufferGeometry(), pos = [], nor = [], idx = [], a = Math.min(h * 0.24, (rb || 1e9) * 0.24, (ro || 1e9) * 0.24, 0.05), l = Math.hypot(h, ro - rb) || 1, sx = h / l, sy = (ro - rb) / l, H = h / 2, R = (y) => rb + (ro - rb) * (H - y) / h;
  const rij = (r, y, nx, ny) => { const o = pos.length / 3; for (let i = 0; i <= seg; i++) { const q = i / seg * TAU, s = Math.sin(q), c = Math.cos(q); pos.push(r * s, y, r * c); nor.push(nx * s, ny, nx * c); } return o; }, band = (o, u) => { for (let i = 0; i < seg; i++) idx.push(o + i, u + i, o + i + 1, u + i, u + i + 1, o + i + 1); };
  let vorig; if (rb > 0) { const m = pos.length / 3; pos.push(0, H, 0); nor.push(0, 1, 0); const o = rij(rb - a, H, 0, 1); for (let i = 0; i < seg; i++) idx.push(m, o + i, o + i + 1); vorig = o; const q = rij(R(H - a), H - a, sx, sy); band(vorig, q); vorig = q; } else { const o = rij(0, H, sx * 0.5, 0.87), q = rij(R(H - h * 0.1), H - h * 0.1, sx, sy); band(o, q); vorig = q; }
  if (ro > 0) { const q = rij(R(-H + a), -H + a, sx, sy); band(vorig, q); const u = rij(ro - a, -H, 0, -1); band(q, u); const m = pos.length / 3; pos.push(0, -H, 0); nor.push(0, -1, 0); for (let i = 0; i < seg; i++) idx.push(m, u + i + 1, u + i); } else { const q = rij(0, -H, sx * 0.5, -0.87); band(vorig, q); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx); return g;
}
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

  laag_(naam) { return this.lagen[naam] || (this.lagen[naam] = { pos: [], nor: [], kle: [], stof: [], idx: [], n: 0 }); }
  voeg(g, k, o = {}) {
    const laagNaam = o.laag || 'mat';
    const l = this.laag_(laagNaam), st = o.stof === undefined ? this.stof || 0 : STOF[o.stof] || 0;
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
      l.kle.push(r, gr, bl); l.stof.push(st);
    }
    if (st) l.heeftStof = true;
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
    const q = Math.max(rb, ro), seg = o.seg || (DETAIL.grof ? (q > 0.4 ? 18 : 8) : q > 0.4 ? 32 : q > 0.12 ? 22 : q > 0.04 ? 14 : 9);
    const g = geo(`c${rb.toFixed(3)},${ro.toFixed(3)},${h.toFixed(3)},${seg},${o.open ? 1 : 0}`, () => (o.open || seg < 7 ? new THREE.CylinderGeometry(rb, ro, h, seg, 1, !!o.open) : rondeCil(rb, ro, h, seg)));
    return this.voeg(g, k, o);
  }
  kegel(r, h, k, o = {}) { return this.cil(0, r, h, k, o); }
  staaf(r, l, k, o = {}) {     // capsule, l = lengte zonder de bolle uiteinden
    const g = geo(`s${DETAIL.grof ? 1 : 0},${r.toFixed(3)},${l.toFixed(3)}`, () => new THREE.CapsuleGeometry(r, l, DETAIL.grof ? 3 : 5, DETAIL.grof ? 7 : 12));
    return this.voeg(g, k, o);
  }
  tap(rb, ro, l, k, o = {}) {   // twee bollen (boven straal rb, onder ro) met een strakke huid eromheen; l = afstand tussen de middens
    const g = geo(`p${DETAIL.grof ? 1 : 0},${rb.toFixed(3)},${ro.toFixed(3)},${l.toFixed(3)}`, () => { const f = Math.asin(klem((ro - rb) / l, -1, 1)), m = Math.max(rb, ro), n = DETAIL.grof || m < 0.02 ? 3 : 5, p = []; for (let i = 0; i <= n; i++) { const a = Math.PI / 2 - (Math.PI / 2 - f) * i / n; p.push([Math.cos(a) * rb, l / 2 + Math.sin(a) * rb]); } for (let i = 0; i <= n; i++) { const a = f - (Math.PI / 2 + f) * i / n; p.push([Math.cos(a) * ro, -l / 2 + Math.sin(a) * ro]); } return new THREE.LatheGeometry(p.reverse().map(([x, y]) => new THREE.Vector2(Math.max(0, x), y)), DETAIL.grof || m < 0.02 ? 8 : 16); });
    return this.voeg(g, k, o);
  }
  // Vormen die in elkaar overlopen: s kent dezelfde vormen als deze Bouwer. zacht: hoe ruim de overgang is, cel: hoe fijn het net.
  // Zet bij een vorm hol: 1 om iets uit te snijden, of stil: 1 als hij er al staat en je alleen de overgang wilt.
  smelt(o, fn) {
    const S = new Smelter(); fn(S); if (!S.l.length) return this; const f = DETAIL.grof ? 1.7 : 1, g = smelt(S.l, { zacht: o.zacht, cel: (o.cel ?? 0.03) * f, rand: o.rand }), l = this.laag_(o.laag || 'mat'), m = _m2.multiplyMatrices(this.stapel[this.stapel.length - 1], this.matrix(o)), st = STOF[o.stof] || this.stof || 0, vol = S.l.filter((d) => !d.hol && !d.weg); _n3.getNormalMatrix(m); if (st) l.heeftStof = true; const om = m.determinant() < 0;
    for (let i = 0; i < g.n; i++) { _v.set(g.pos[i * 3], g.pos[i * 3 + 1], g.pos[i * 3 + 2]); let r = 0, gr = 0, bl = 0; for (let q = 0; q < 3; q++) { const w = g.hoe[i * 3 + q]; if (!w) continue; const d = vol[g.wie[i * 3 + q]], c = d.k; let R = c.r, G = c.g, B = c.b; if (d.onder) { const t = klem((_v.y - d.mn.y) / (d.mx.y - d.mn.y || 1), 0, 1); R = meng(d.onder.r, R, t); G = meng(d.onder.g, G, t); B = meng(d.onder.b, B, t); } r += R * w; gr += G * w; bl += B * w; } _v.applyMatrix4(m); const v = o.vervorm; if (v) v(_v); l.pos.push(_v.x, _v.y, _v.z); _v.set(g.nor[i * 3], g.nor[i * 3 + 1], g.nor[i * 3 + 2]).applyMatrix3(_n3).normalize(); l.nor.push(_v.x, _v.y, _v.z); l.kle.push(r, gr, bl); l.stof.push(st); }
    for (let i = 0; i < g.idx.length; i += 3) { const a = l.n + g.idx[i], b = l.n + g.idx[i + 1], c = l.n + g.idx[i + 2]; if (om) l.idx.push(a, c, b); else l.idx.push(a, b, c); } l.n += g.n; return this;
  }
  // alles binnen fn krijgt dezelfde stofsoort
  van(stof, fn) { const oud = this.stof; this.stof = STOF[stof] || 0; fn(this); this.stof = oud; return this; }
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
      if (l.heeftStof) g.setAttribute('stof_', new THREE.Float32BufferAttribute(l.stof, 1));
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

// Verzamelt vormen voor smelt(): dezelfde namen en maten als de Bouwer zelf.
class Smelter {
  constructor() { this.l = []; this.B = new Bouwer(); }
  zet_(soort, p, k, o = {}) { const m = new THREE.Matrix4().multiplyMatrices(this.B.stapel[this.B.stapel.length - 1], this.B.matrix(o)), d = deel(soort, p, m); d.k = kleur(k); d.onder = o.onder ? kleur(o.onder) : null; d.hol = !!o.hol; d.stil = !!o.stil; d.weg = !!o.weg; this.l.push(d); return this; }
  groep(o, fn) { this.B.groep(o, () => fn(this)); return this; }
  bol(r, k, o = {}) { return this.zet_('bol', {}, k, { ...o, sx: (o.sx ?? 1) * r, sy: (o.sy ?? 1) * r, sz: (o.sz ?? 1) * r }); }
  kap(r, theta, k, o = {}) { return this.zet_('kap', { c: +Math.cos(theta).toFixed(4) }, k, { ...o, sx: (o.sx ?? 1) * r, sy: (o.sy ?? 1) * r, sz: (o.sz ?? 1) * r }); }
  staaf(r, l, k, o) { return this.zet_('tap', { a: r, b: r, l }, k, o); }
  tap(rb, ro, l, k, o) { return this.zet_('tap', { a: rb, b: ro, l }, k, o); }
  doos(w, h, d, k, o = {}) { return this.zet_('doos', { w, h, d, r: o.r ?? Math.min(w, h, d) * 0.14 }, k, o); }
  cil(rb, ro, h, k, o = {}) { return this.zet_('cil', { a: rb, b: ro, h, r: o.r ?? Math.min(h, Math.max(rb, ro)) * 0.14 }, k, o); }
  kegel(r, h, k, o) { return this.cil(0, r, h, k, o); }
  ring(R, r, k, o = {}) { return this.zet_('ring', { R, r, b: o.boog || TAU }, k, o); }
  draai(p, k, o) { return this.zet_('draai', { p }, k, o); }
  tussen(a, b, r, k, o = {}) { const d = new THREE.Vector3().subVectors(b, a), L = d.length(); if (L < 1e-5) return this; const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); return this.zet_('tap', { a: o.eind ?? r, b: r, l: L }, k, { ...o, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, z: (a.z + b.z) / 2, rx: e.x, ry: e.y, rz: e.z }); }   // eind: straal bij punt b
}
export function bouw(fn, o) { const b = new Bouwer(); fn(b); return b.maak(o); }
// twee palen met dwarsbalken achter een bord, zodat het ergens aan vastzit in plaats van zweeft. grond: waar de palen beginnen
export function bordpalen(b, { x = 0, y, z, breed, hoog, grond = 0, k = KLEUR.goud, dik = 0.13, hoekig = false, laag = 'glans' }) {
  const top = y + hoog / 2 + 0.28, h = top - grond, q = breed * 0.38, zp = z - dik * 1.9 - 0.05;
  for (const s of [-1, 1]) { if (hoekig) b.doos(dik * 2, h, dik * 2, k, { x: x + s * q, y: grond + h / 2, z: zp, r: 0.02 }); else { b.cil(dik, dik * 1.15, h, k, { x: x + s * q, y: grond + h / 2, z: zp, laag }); b.bol(dik * 1.7, k, { x: x + s * q, y: top + dik, z: zp, laag }); } }
  b.doos(breed * 0.975, hoog * 0.9, 0.04, tint(k, -0.45), { x, y, z: z - 0.03, r: 0.02 });
  for (const s of [-1, 1]) b.doos(breed * 0.92, dik * 1.1, dik * 0.9, tint(k, -0.18), { x, y: y + s * hoog * 0.3, z: z - dik * 0.45 - 0.05, r: 0.02 });
}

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
  griekenland(x, w, h) {   // negen banen en een wit kruis
    const b = h / 9; for (let i = 0; i < 9; i++) { x.fillStyle = i % 2 ? '#fff' : '#0d5eaf'; x.fillRect(0, i * b, w, b + 1); } x.fillStyle = '#0d5eaf'; x.fillRect(0, 0, b * 5, b * 5); x.fillStyle = '#fff'; x.fillRect(b * 2, 0, b, b * 5); x.fillRect(0, b * 2, b * 5, b);
  },
  spanje(x, w, h) {   // rood, geel, rood met een vereenvoudigd wapen
    x.fillStyle = '#c60b1e'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffc400'; x.fillRect(0, h / 4, w, h / 2); x.save(); x.translate(w * 0.32, h * 0.5); const s = h / 256; x.scale(s, s);
    for (const k of [-1, 1]) { x.fillStyle = '#d9d2c0'; x.fillRect(k * 40 - 5, -26, 10, 56); x.fillStyle = '#c60b1e'; x.fillRect(k * 40 - 8, -10, 16, 8); x.fillStyle = '#c98a12'; x.fillRect(k * 40 - 8, -32, 16, 7); }
    x.beginPath(); x.moveTo(-26, -24); x.lineTo(26, -24); x.lineTo(26, 12); x.quadraticCurveTo(26, 36, 0, 38); x.quadraticCurveTo(-26, 36, -26, 12); x.closePath(); x.save(); x.clip(); x.fillStyle = '#c60b1e'; x.fillRect(-26, -24, 26, 31); x.fillStyle = '#f4f0e6'; x.fillRect(0, -24, 26, 31); x.fillStyle = '#ffc400'; x.fillRect(-26, 7, 26, 34); x.fillStyle = '#c60b1e'; for (let i = 0; i < 3; i++) x.fillRect(-23 + i * 9, 7, 5, 34); x.fillRect(0, 7, 26, 34); x.restore(); x.lineWidth = 3; x.strokeStyle = '#8a5a08'; x.stroke();
    x.fillStyle = '#c98a12'; x.beginPath(); x.moveTo(-24, -28); x.lineTo(-28, -50); x.lineTo(-13, -38); x.lineTo(0, -54); x.lineTo(13, -38); x.lineTo(28, -50); x.lineTo(24, -28); x.fill(); x.restore();
  },
  nederland(x, w, h) { ['#ae1c28', '#ffffff', '#21468b'].forEach((k, i) => { x.fillStyle = k; x.fillRect(0, h * i / 3, w, h / 3 + 1); }); },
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

// Hoe fel een lampje op dit moment brandt (soort: 0 aan, 1 knipper, 2 loop, 3 twinkel). Peertje en gloed gebruiken dezelfde formule.
const LAMP_FEL = `
float fel_(vec4 i, float tijd){
  if (i.y < 0.5) return 1.0;
  if (i.y < 1.5) return 0.32 + 0.68 * smoothstep(-0.25, 0.25, sin(tijd * i.z + i.x * 6.2831));
  if (i.y < 2.5) return 0.22 + 0.78 * smoothstep(0.55, 0.95, fract(i.x - tijd * i.z));
  return 0.35 + 0.65 * pow(abs(sin(tijd * i.z + i.x * 37.0)), 6.0);
}`;
// De zachte gloed om een lamp heen.
const LAMP_VS = `
attribute vec3 lampKleur; attribute vec4 lampInfo; uniform float tijd; uniform float schaal; uniform float feest;
varying vec3 vK; varying float vF;
${LAMP_FEL}
void main(){
  float f = fel_(lampInfo, tijd); vF = f * mix(1.0, 1.35, feest); vK = lampKleur;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(lampInfo.w * (0.75 + 0.35 * f) * schaal / max(0.1, -mv.z), 1.5, 260.0);
}`;
const LAMP_FS = `
varying vec3 vK; varying float vF;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard;
  float halo = pow(1.0 - d, 2.6), hart = pow(1.0 - d, 7.0);
  gl_FragColor = vec4(mix(vK, vec3(1.0), hart * 0.45), (halo * 0.5 + hart * 0.35) * vF);
  #include <colorspace_fragment>
}`;
// Het peertje zelf: gekleurd glas met een gloeidraad erin, en een groene fitting. Ook als hij uit staat zie je hem hangen.
const PEER_VS = `
attribute vec3 lampKleur, lampPlek, lampRicht; attribute vec4 lampInfo; attribute float deel; uniform float tijd, feest;
varying vec3 vK, vN, vZ; varying float vF, vD, vH;
#include <fog_pars_vertex>
${LAMP_FEL}
void main(){
  vec3 y = normalize(lampRicht), x = normalize(cross(abs(y.y) > 0.9 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0), y)), z = cross(x, y); mat3 m = mat3(x, y, z);
  float f = fel_(lampInfo, tijd); vF = mix(lampInfo.y > 2.5 ? 0.62 : 0.22, 1.0, smoothstep(0.24, 0.95, f)) * mix(1.0, 1.15, feest); vK = lampKleur; vD = deel; vH = position.y;
  vec4 mvPosition = modelViewMatrix * vec4(lampPlek + m * position * lampInfo.w, 1.0); vN = normalize(normalMatrix * (m * normal)); vZ = -mvPosition.xyz;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;
const PEER_FS = `
varying vec3 vK, vN, vZ; varying float vF, vD, vH; uniform float merk_;
#include <common>
#include <fog_pars_fragment>
void main(){
  vec3 n = normalize(vN), v = normalize(vZ), l = normalize(vec3(0.35, 0.75, 0.55)); float nv = max(dot(n, v), 0.0), dif = 0.45 + 0.55 * max(dot(n, l), 0.0), gl = pow(max(dot(n, normalize(l + v)), 0.0), 46.0); vec3 k; float a = 1.0;
  if (vD > 0.5) { k = mix(vec3(0.012, 0.075, 0.032), vK * 0.35, 0.10 + 0.25 * vF * smoothstep(0.1, 0.3, vH)) * dif * 1.5 + gl * 0.16; }
  else {
    float grijs = dot(vK, vec3(0.3, 0.59, 0.11)); vec3 glas = mix(vK, vec3(grijs), -0.12) * (0.20 + 0.34 * dif) + pow(1.0 - nv, 3.0) * 0.16;   // uit: gekleurd glas in het licht
    float kern = pow(nv, 2.2) * smoothstep(1.02, 0.62, abs(vH - 0.58) + 0.42); vec3 aan = mix(vK * (0.72 + 0.3 * nv), vec3(1.0, 0.97, 0.90), kern * 0.72);
    k = mix(glas, aan * 1.08, clamp(vF, 0.0, 1.0)) + gl * (0.75 - 0.35 * vF); a = 1.0 - merk_ * clamp(vF, 0.0, 1.0) * 0.75;
  }
  gl_FragColor = vec4(k, a);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;
export const lampUniform = { tijd: { value: 0 }, schaal: { value: 800 }, feest: { value: 0 } };
// Optellend licht dat ook het merkje voor de nabewerking zet.
export const PLUS = { blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor };
const lampMat = new THREE.ShaderMaterial({ vertexShader: LAMP_VS, fragmentShader: LAMP_FS, uniforms: lampUniform, transparent: true, depthWrite: false, ...PLUS });
const peerMat = new THREE.ShaderMaterial({ vertexShader: PEER_VS, fragmentShader: PEER_FS, fog: true, uniforms: { ...lampUniform, merk_: sfeer.merk_, fogColor: { value: new THREE.Color() }, fogNear: { value: 1 }, fogFar: { value: 1000 } } });
const snoerMat = new THREE.MeshLambertMaterial({ color: '#12492b' });
for (const m of [lampMat, peerMat, snoerMat]) m.userData.gedeeld = true;
// Vorm van een klassiek kerstlampje, 1 hoog: fitting onderin, puntig peertje erbovenop.
let _peer = null;
function peerVorm() {
  if (_peer) return _peer; const N = 8, pos = [], nor = [], deel = [], idx = [];
  const draai = (pr, d) => { const o = pos.length / 3; pr.forEach(([r, y], i) => { const a = pr[Math.max(0, i - 1)], b = pr[Math.min(pr.length - 1, i + 1)], dy = b[1] - a[1], dr = b[0] - a[0], q = Math.hypot(dy, dr) || 1; for (let j = 0; j <= N; j++) { const h = j / N * TAU, c = Math.cos(h), s = Math.sin(h); pos.push(c * r, y, s * r); nor.push(c * dy / q, -dr / q, s * dy / q); deel.push(d); } }); for (let i = 0; i < pr.length - 1; i++) for (let j = 0; j < N; j++) { const a = o + i * (N + 1) + j, b = a + N + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); } };
  draai([[0.12, -0.02], [0.15, 0.02], [0.15, 0.28]], 1); draai([[0.13, 0.26], [0.235, 0.4], [0.25, 0.54], [0.19, 0.74], [0.09, 0.92], [0, 1.0]], 0);
  return (_peer = { pos: new THREE.Float32BufferAttribute(pos, 3), nor: new THREE.Float32BufferAttribute(nor, 3), deel: new THREE.Float32BufferAttribute(deel, 1), idx });
}
const RICHT = { op: [0, 1, 0], neer: [0, -1, 0], voor: [0, 0.35, 1] };

export class Lampjes {
  constructor() { this.p = []; this.k = []; this.i = []; this.d = []; this.s = []; }
  // soort: 'aan' | 'knipper' | 'loop' | 'twinkel'. richt: 'op' | 'neer' | 'voor' of een richting [x, y, z]
  lamp(x, y, z, k = KLEUR.goud, o = {}) {
    const c = kleur(k), d = typeof o.richt === 'string' ? RICHT[o.richt] : o.richt || RICHT.op, t = o.scheef ?? 0.22; this.p.push(x, y, z); this.k.push(c.r, c.g, c.b);
    this.i.push(o.fase ?? Math.random(), { aan: 0, knipper: 1, loop: 2, twinkel: 3 }[o.soort || 'aan'], o.snel ?? 3, o.maat ?? 0.42); this.d.push(d[0] + (Math.random() - 0.5) * t, d[1], d[2] + (Math.random() - 0.5) * t);
    return this;
  }
  snoer(punten, zak = 0.05) { for (let i = 1; i < punten.length; i++) this.s.push([punten[i - 1], punten[i], zak]); return this; }   // groen draadje van lampje naar lampje
  lijn(punten, afstand, kleuren, o = {}) {   // lampjes langs een lijn (lijst Vector3 of [x,y,z])
    const P = punten.map((p) => (p.isVector3 ? p : new THREE.Vector3(...p)));
    const ks = Array.isArray(kleuren) ? kleuren : [kleuren];
    let n = 0, rest = 0; const v = new THREE.Vector3(), zak = o.zak || 0, rij = [];
    // een gesloten lijst om een bord: lampjes wijzen naar buiten. Een slinger hangt naar beneden, de rest staat rechtop.
    const plat = P.length > 3 && P[0].distanceTo(P.at(-1)) < 0.01 && P.every((p) => Math.abs(p.z - P[0].z) < 0.01), mid = plat ? P.slice(1).reduce((a, p) => a.add(p), new THREE.Vector3()).divideScalar(P.length - 1) : null, std = o.richt || (zak || o.soort === 'twinkel' ? 'neer' : 'op');
    for (let i = 1; i < P.length; i++) {
      const L = P[i].distanceTo(P[i - 1]);
      let d = rest;
      for (; d <= L; d += afstand) {
        const f = L ? d / L : 0; v.lerpVectors(P[i - 1], P[i], f); v.y -= Math.sin(f * Math.PI) * zak; let ri = std;
        if (plat && !o.richt) { const dx = P[i].x - P[i - 1].x, dy = P[i].y - P[i - 1].y, q = Math.hypot(dx, dy) || 1, b = (v.x - mid.x) * dy - (v.y - mid.y) * dx >= 0 ? 1 : -1; ri = [dy / q * b, -dx / q * b, 0.45]; }
        this.lamp(v.x, v.y, v.z, ks[n % ks.length], { ...o, richt: ri, fase: o.fase ?? (n % (o.per || 6)) / (o.per || 6) }); rij.push(v.clone()); n++;
      }
      rest = d - L;
    }
    if (plat && rij.length) rij.push(rij[0]); if (o.draad !== false && (o.maat ?? 1) >= 0.05) this.snoer(rij, std === 'neer' ? afstand * 0.13 : afstand * 0.05);
    return this;
  }
  ring(cx, cy, cz, r, n, kleuren, o = {}) {
    const ks = Array.isArray(kleuren) ? kleuren : [kleuren], rij = [];
    for (let i = 0; i < n; i++) {
      const a = i / n * TAU, c = Math.cos(a), s = Math.sin(a), R = (b, d) => (o.vlak === 'xy' ? [c * b, s * b, d] : o.vlak === 'zy' ? [d, s * b, c * b] : [c * b * 0.45, 1, s * b * 0.45]);
      const p = o.vlak === 'xy' ? [cx + c * r, cy + s * r, cz] : o.vlak === 'zy' ? [cx, cy + s * r, cz + c * r] : [cx + c * r, cy, cz + s * r];
      this.lamp(p[0], p[1], p[2], ks[i % ks.length], { ...o, richt: o.richt || R(1, 0.3), fase: o.fase ?? (i % (o.per || 6)) / (o.per || 6) }); rij.push(new THREE.Vector3(...p));
    }
    rij.push(rij[0]); if (o.draad !== false) this.snoer(rij, 0.01);
    return this;
  }
  rand(w, h, z, afstand, kleuren, o = {}) {  // lijst van lampjes om een bord heen, midden op (x, y)
    const x = o.x || 0, y = o.y || 0, a = w / 2, b = h / 2;
    return this.lijn([[x - a, y - b, z], [x + a, y - b, z], [x + a, y + b, z], [x - a, y + b, z], [x - a, y - b, z]], afstand, kleuren, { soort: 'loop', snel: 1, ...o });
  }
  maak() {
    const G = new THREE.Group(), n = this.p.length / 3, peer = [], licht = []; G.userData.vrij = G.userData.geenContact = true;
    for (let i = 0; i < n; i++) { const m = this.i[i * 4 + 3]; if (m < 0.05) continue; if (m < 0.8) peer.push(i); licht.push(i); }   // de grote zijn lantaarns en schijnwerpers: alleen gloed
    const pak = (bron, l, k, f) => { const u = new Float32Array(l.length * k); l.forEach((q, j) => { for (let e = 0; e < k; e++) u[j * k + e] = bron[q * k + e]; if (f) f(u, j, q); }); return u; };
    const lang = (m) => Math.min(0.3, 0.05 + m * 0.42), hart = (u, j, q) => { const m = this.i[q * 4 + 3]; if (m >= 0.8) return; const d = this.d, L = Math.hypot(d[q * 3], d[q * 3 + 1], d[q * 3 + 2]) || 1; for (let e = 0; e < 3; e++) u[j * 3 + e] += d[q * 3 + e] / L * lang(m) * 0.58; };   // de gloed zit midden in het peertje
    if (licht.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pak(this.p, licht, 3, hart), 3)); g.setAttribute('lampKleur', new THREE.BufferAttribute(pak(this.k, licht, 3), 3)); g.setAttribute('lampInfo', new THREE.BufferAttribute(pak(this.i, licht, 4), 4)); const m = new THREE.Points(g, lampMat); m.renderOrder = 5; G.add(m); }
    if (peer.length) {
      const v = peerVorm(), g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', v.pos); g.setAttribute('normal', v.nor); g.setAttribute('deel', v.deel); g.setIndex(v.idx); g.instanceCount = peer.length; const at = (naam, a, k) => g.setAttribute(naam, new THREE.InstancedBufferAttribute(a, k));
      at('lampPlek', pak(this.p, peer, 3), 3); at('lampRicht', pak(this.d, peer, 3), 3); at('lampKleur', pak(this.k, peer, 3), 3); at('lampInfo', pak(this.i, peer, 4, (u, j, q) => { u[j * 4 + 3] = lang(this.i[q * 4 + 3]); }), 4);
      const b = new THREE.Box3().setFromArray(this.p); g.boundingSphere = b.getBoundingSphere(new THREE.Sphere()); g.boundingSphere.radius += 0.5; const m = new THREE.Mesh(g, peerMat); m.raycast = () => {}; G.add(m);
    }
    if (this.s.length) {   // de snoertjes: drie kanten is dun genoeg
      const pos = [], nor = [], idx = [], D = new THREE.Vector3(), X = new THREE.Vector3(), Y = new THREE.Vector3(), q = new THREE.Vector3(), r = 0.013;
      for (const [a, b, zak] of this.s) { D.subVectors(b, a); if (D.lengthSq() < 1e-6) continue; D.normalize(); X.set(0, 1, 0); if (Math.abs(D.y) > 0.9) X.set(1, 0, 0); X.cross(D).normalize(); Y.crossVectors(D, X); const o = pos.length / 3; for (let i = 0; i < 3; i++) { q.lerpVectors(a, b, i / 2); if (i === 1) q.y -= zak; for (let j = 0; j < 3; j++) { const h = j / 3 * TAU, c = Math.cos(h), s = Math.sin(h), nx = X.x * c + Y.x * s, ny = X.y * c + Y.y * s, nz = X.z * c + Y.z * s; pos.push(q.x + nx * r, q.y + ny * r, q.z + nz * r); nor.push(nx, ny, nz); } } for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) { const e = o + i * 3 + j, f = o + i * 3 + (j + 1) % 3; idx.push(e, f, e + 3, f, f + 3, e + 3); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx); const m = new THREE.Mesh(g, snoerMat); m.raycast = () => {}; G.add(m);
    }
    return G;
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
      const rij = []; for (let j = 0; j < n; j++) { const a = (j + r() * 0.5) / n * TAU, p = new THREE.Vector3(x + Math.cos(a) * br * 0.96, y + h * (0.17 + f * 0.72) + r() * 0.05 * h, z + Math.sin(a) * br * 0.96); const c = j ? rij.at(-1) : null; if (c) { const e = Math.atan2(c.z - z, c.x - x); let d = a - e; if (d < 0) d += TAU; for (const q of [0.34, 0.67]) rij.push(new THREE.Vector3(x + Math.cos(e + d * q) * br * 0.99, c.y + (p.y - c.y) * q - 0.012 * h, z + Math.sin(e + d * q) * br * 0.99)); } rij.push(p); lampen.lamp(p.x, p.y, p.z, [KLEUR.goud, KLEUR.rood, '#4fc3ff', '#7dffa0', KLEUR.roze][j % 5], { soort: 'twinkel', snel: 1.5 + r() * 2, maat: 0.1 * h + 0.12, richt: [Math.cos(a) * 0.55, -1, Math.sin(a) * 0.55] }); } rij.push(rij[0]); lampen.snoer(rij, 0.004 * h);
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
