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
attribute float stof_; varying vec3 vOP_, vON_; varying float vWY_; varying float vSt_; varying vec4 vStf_; varying vec2 vLaag_;
vec4 soort_(float s) { return s < 0.5 ? vec4(0.42, 0.62, 1.0, 0.0) : s < 1.5 ? vec4(0.1, 0.12, 1.3, 0.5) : s < 2.5 ? vec4(1.0, 0.95, 1.0, 0.5) : s < 3.5 ? vec4(0.6, 0.16, 2.6, 0.9) : s < 4.5 ? vec4(1.9, 0.9, 2.2, 1.0) : s < 5.5 ? vec4(0.3, 1.5, 1.0, 0.0) : s < 6.5 ? vec4(0.0, 0.0, 1.0, 0.0) : s < 7.5 ? vec4(1.5, 0.12, 1.15, 0.86) : s < 8.5 ? vec4(2.4, 1.0, 2.2, 0.95) : s < 9.5 ? vec4(1.2, 0.8, 1.9, 0.95) : s < 10.5 ? vec4(1.3, 1.1, 3.4, 0.88) : vec4(3.0, 1.2, 2.3, 0.80); }`).replace('#include <project_vertex>', `#include <project_vertex>
{ vec4 o_ = vec4(transformed, 1.0); vec3 n_ = objectNormal;
#ifdef USE_INSTANCING
 o_ = instanceMatrix * o_; n_ = mat3(instanceMatrix) * n_;
#endif
#ifdef USE_BATCHING
 mat4 mm_ = batchingMatrix;
#else
 mat4 mm_ = modelMatrix;
#endif
 vWY_ = (mm_ * o_).y;
#ifdef USE_SKINNING
 o_ = vec4(position, 1.0); n_ = normal;
#endif
 vOP_ = o_.xyz * length(mm_[0].xyz); vON_ = n_; float c_ = floor(stof_ / 16.0 + 0.01); vSt_ = floor(stof_ - c_ * 16.0 + 0.5); vStf_ = soort_(vSt_); vLaag_ = c_ < 0.5 ? vec2(-1.0) : c_ < 1.5 ? vec2(0.24, 0.02) : vec2(0.26, 0.85); }`);
  // Per stofsoort: x = sterkte van het reliëf, y = kleurvlekjes, z = maat van de korrel, w = ruwheid (0 = die van het materiaal)
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vOP_, vON_; varying float vWY_; varying float vSt_; varying vec4 vStf_; varying vec2 vLaag_; uniform sampler2D ruis_; uniform float reli_; uniform vec3 rand_K, nevelK_, nevel_; float korrel_ = 0.0, bult_ = 0.0, sneeuw_ = 0.0;`)
    .replace('#include <color_fragment>', `#include <color_fragment>
vec4 stf_ = vStf_; sneeuw_ = step(6.5, vSt_) * step(vSt_, 7.5); float haar_ = step(1.5, vSt_) * step(vSt_, 2.5), hout_ = step(4.5, vSt_) * step(vSt_, 5.5);
if (reli_ > 0.01) { vec3 b_ = abs(vON_); b_ *= b_; b_ *= b_; b_ /= max(b_.x + b_.y + b_.z, 1e-4); vec3 p_ = vOP_ * 0.62 * stf_.z; vec2 lok_ = haar_ > 0.5 ? vec2(atan(abs(vOP_.x), vOP_.z) * 0.95, vOP_.y * 0.7) : vec2(p_.y * 1.6 + p_.z * 1.6, p_.x * 0.12); b_ = mix(b_, vec3(1.0, 0.0, 0.0), max(haar_, hout_)); vec3 r_ = texture2D(ruis_, mix(p_.zy, lok_, max(haar_, hout_))).rgb * b_.x + texture2D(ruis_, p_.xz).rgb * b_.y + texture2D(ruis_, p_.xy).rgb * b_.z; r_ = mix(r_, r_.bbb, max(haar_, hout_)); float g_ = texture2D(ruis_, (p_.xz + p_.y * 0.37) * 0.17).g;
 korrel_ = r_.r - 0.5; bult_ = ((g_ - 0.5) * 1.4 + (r_.g - 0.5) * 0.5) * sneeuw_;
 if (vSt_ > 7.5) { vec2 q_ = abs(vON_.y) > 0.5 ? vOP_.xz : vOP_.xy; float ver_ = clamp(1.0 - length(vViewPosition) / 60.0, 0.0, 1.0);
  if (vSt_ < 8.5) { vec2 s_ = vec2(texture2D(ruis_, vec2(q_.x * 1.9 + q_.y * 0.5, q_.y * 0.22 - q_.x * 0.06)).r, texture2D(ruis_, vec2(q_.x * 1.6 - q_.y * 0.7, q_.y * 0.25 + q_.x * 0.09) + 0.37).r); float spriet_ = max(s_.x, s_.y) - 0.52; korrel_ = spriet_ * 1.7 * (0.35 + 0.65 * ver_); diffuseColor.rgb *= 1.0 + spriet_ * 1.5 * (0.4 + 0.6 * ver_); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.35, 1.18, 0.6), smoothstep(0.5, 0.85, g_) * 0.35); }
  else if (vSt_ < 9.5) { float k_ = texture2D(ruis_, q_ * 0.045).g, rib_ = sin((q_.y + q_.x * 0.25) * 3.4 + k_ * 16.0); bult_ = (rib_ * 0.5 + 0.5) * smoothstep(0.35, 0.62, texture2D(ruis_, q_ * 0.021 + 0.3).g) * 0.35; diffuseColor.rgb *= 0.95 + bult_ * 0.35 + korrel_ * 0.16; }
  else if (vSt_ > 10.5) { korrel_ *= 1.5; diffuseColor.rgb *= 1.0 + korrel_ * (1.1 + 0.4 * ver_); }
  else { float v_ = texture2D(ruis_, q_ * 0.05).g, z_ = texture2D(ruis_, q_ * 1.7).r; diffuseColor.rgb *= 0.90 + 0.34 * smoothstep(0.56, 0.72, z_) - 0.10 * smoothstep(0.5, 0.36, z_) + (v_ - 0.5) * 0.55 - 0.22 * smoothstep(0.60, 0.66, texture2D(ruis_, q_ * 0.031 + 0.7).g); } }
 diffuseColor.rgb *= 1.0 + reli_ * stf_.y * (korrel_ * 0.07 * (1.0 + 3.0 * max(haar_, hout_)) + (r_.g - 0.5) * 0.13 + (g_ - 0.5) * 0.24); }`)
    .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
#ifdef LAGEN_
 if (vLaag_.x >= 0.0) roughnessFactor = vLaag_.x;
#endif
if (stf_.w > 0.0) roughnessFactor = max(stf_.w, 0.0); roughnessFactor = clamp(roughnessFactor * (1.0 + korrel_ * 0.5 * reli_ * min(1.0, stf_.y)), 0.03, 1.0);`)
    .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
#ifdef LAGEN_
 if (vLaag_.y >= 0.0) metalnessFactor = vLaag_.y;
#endif`)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
if (reli_ > 0.01) { float h_ = (korrel_ + bult_ * 14.0) * 0.006 * reli_ * stf_.x * min(1.0, roughnessFactor * 1.4) * (1.0 - 0.88 * metalness) / stf_.z; vec3 x_ = dFdx(-vViewPosition), y_ = dFdy(-vViewPosition), a_ = cross(y_, normal), c_ = cross(normal, x_); float d_ = dot(x_, a_) * faceDirection; vec3 q_ = sign(d_) * (dFdx(h_) * a_ + dFdy(h_) * c_); normal = normalize(abs(d_) * normal - q_); }`)
    .replace('#include <opaque_fragment>', `{ vec3 op_ = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); float nv_ = saturate(dot(normal, normalize(vViewPosition))), rand_ = pow(1.0 - nv_, 2.6) * (1.0 - smoothstep(0.7, 0.98, dot(normal, op_))), huid_ = step(0.5, vSt_) * step(vSt_, 1.5), pluis_ = step(2.5, vSt_) * step(vSt_, 4.5);

 // Sneeuw laat licht door: schaduwen worden helder blauw in plaats van grijs, en in de zon glinsteren losse korrels.
 if (sneeuw_ > 0.5) { float l_ = dot(outgoingLight, vec3(0.3, 0.55, 0.15)); outgoingLight += diffuseColor.rgb * vec3(0.13, 0.20, 0.34) * (1.0 - smoothstep(0.25, 0.95, l_)); vec3 w_ = fwidth(vOP_); float m_ = exp2(ceil(log2(max(w_.x, max(w_.y, w_.z)) * 0.8 + 1e-5))); vec3 g_ = floor(vOP_ / m_); float s_ = fract(sin(dot(g_, vec3(12.9898, 78.233, 37.719))) * 43758.5453), t_ = fract(s_ * 91.7 + dot(normalize(vViewPosition), vec3(4.1, 6.3, 3.7)) + dot(g_, vec3(0.13, 0.31, 0.27))); outgoingLight += vec3(0.95, 1.0, 1.1) * step(0.985, s_) * smoothstep(0.80, 1.0, t_) * smoothstep(0.35, 0.8, l_) * 0.9 * step(m_, 0.09); }
 outgoingLight += (diffuseColor.rgb * 0.7 + rand_K * 0.35) * rand_ * 0.42 * (1.0 - huid_ * 0.45) * (1.0 - sneeuw_ * 0.6); outgoingLight += diffuseColor.rgb * vec3(0.30, 0.06, 0.02) * huid_ * pow(1.0 - nv_, 1.6) * 0.8; outgoingLight += diffuseColor.rgb * pluis_ * pow(1.0 - nv_, 3.0) * 0.16; }
#include <opaque_fragment>`)
    .replace('#include <fog_fragment>', `#include <fog_fragment>
gl_FragColor.rgb = mix(gl_FragColor.rgb, nevelK_, nevel_.z * smoothstep(nevel_.x, nevel_.y, vWY_));`);
};

// ---------------------------------------------------------------- materialen (gedeeld)

// Stofsoorten: hetzelfde materiaal, maar huid is glad en warm, haar heeft lokken, stof een fijn weefsel en bont is pluizig.
export const STOF = { gewoon: 0, huid: 1, haar: 2, stof: 3, bont: 4, hout: 5, glad: 6, sneeuw: 7, gras: 8, zand: 9, asfalt: 10, blad: 11 };
// Een los vlak (grond, dak, piste) de structuur van een stofsoort geven.
export const alsGrond = (m, soort) => { const g = m.geometry; g.setAttribute('stof_', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(STOF[soort]), 1)); return m; };
export const alsSneeuw = (m) => alsGrond(m, 'sneeuw');

export const MAT = {
  mat: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, metalness: 0 }),
  glans: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.24, metalness: 0.02 }),
  metaal: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.26, metalness: 0.85 }),
  gloei: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
  glas: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.08, metalness: 0, transparent: true, opacity: 0.42, depthWrite: false }),
};
// Mat, glans en metaal gaan samen in één mesh: elk punt weet zelf bij welke laag het hoort (stof_ = stofsoort + 16 keer de laag). Dat scheelt tekenopdrachten.
MAT.mat.defines.LAGEN_ = ''; const LAAGKODE = { mat: 0, glans: 16, metaal: 32 };
// Een eigen exemplaar voor poppetjes en voor losse exemplaren die vaak herhaald worden. Zo hoeft de tekenaar binnen één materiaal nooit van programma te wisselen.
export const eigenMat = (m) => { const k = m.clone(); if (m.defines) k.defines = { ...m.defines }; k.userData.gedeeld = true; return k; };
MAT.lijf = eigenMat(MAT.mat);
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

// De punten van één laag, in rijen die meegroeien. Na gebruik gaan ze terug in de voorraad, zodat het bouwen van een scène geen berg afval achterlaat.
const voorraad = [];
class Laag {
  constructor() { this.maat(4096, 12288); this.leeg(); }
  maat(n, m) { const g = (a, N, T) => { const b = new T(N); if (a) b.set(a.subarray(0, Math.min(a.length, N))); return b; }; if (n) { this.N = n; this.pos = g(this.pos, n * 3, Float32Array); this.nor = g(this.nor, n * 3, Float32Array); this.kle = g(this.kle, n * 3, Float32Array); this.stof = g(this.stof, n, Float32Array); } if (m) { this.M = m; this.idx = g(this.idx, m, Uint32Array); } }
  leeg() { this.n = this.m = 0; this.heeftStof = false; }
  ruim(n, m) { const a = this.n + n, b = this.m + m; if (a > this.N || b > this.M) this.maat(a > this.N ? Math.max(a, this.N * 2) : 0, b > this.M ? Math.max(b, this.M * 2) : 0); }
  vorm() {   // alles wat er nu in zit als BufferGeometry, met meteen de omhullende bol erbij
    const { n, m, pos } = this, g = new THREE.BufferGeometry(), zet = (naam, a, k) => g.setAttribute(naam, new THREE.BufferAttribute(a, k)); zet('position', pos.slice(0, n * 3), 3); zet('normal', this.nor.slice(0, n * 3), 3); zet('color', this.kle.slice(0, n * 3), 3); if (this.heeftStof) zet('stof_', this.stof.slice(0, n), 1); g.setIndex(new THREE.BufferAttribute(n > 65535 ? this.idx.slice(0, m) : new Uint16Array(this.idx.subarray(0, m)), 1)); omhul(g); this.leeg(); voorraad.push(this); return g;
  }
}
const pakLaag = () => voorraad.pop() || new Laag();
// Dezelfde omhullende bol als computeBoundingSphere, maar in één keer door de rij heen.
export function omhul(g) {
  const p = g.attributes.position.array, L = p.length; let a = Infinity, b = Infinity, c = Infinity, d = -Infinity, e = -Infinity, f = -Infinity; for (let i = 0; i < L; i += 3) { const x = p[i], y = p[i + 1], z = p[i + 2]; if (x < a) a = x; if (x > d) d = x; if (y < b) b = y; if (y > e) e = y; if (z < c) c = z; if (z > f) f = z; }
  const X = (a + d) / 2, Y = (b + e) / 2, Z = (c + f) / 2; let r = 0; for (let i = 0; i < L; i += 3) { const x = p[i] - X, y = p[i + 1] - Y, z = p[i + 2] - Z, q = x * x + y * y + z * z; if (q > r) r = q; } g.boundingSphere = new THREE.Sphere(new THREE.Vector3(X, Y, Z), Math.sqrt(r)); return g;
}
// ---------------------------------------------------------------- gewrichten in één mesh
// Een poppetje is één mesh met gewrichten in plaats van twintig losse stukken. Elk punt hoort bij precies één gewricht, dus één matrix per punt is genoeg.
Object.assign(THREE.ShaderChunk, {
  skinbase_vertex: `#ifdef USE_SKINNING
 mat4 botMat_ = bindMatrixInverse * getBoneMatrix(skinIndex.x);
#endif`, skinnormal_vertex: `#ifdef USE_SKINNING
 objectNormal = mat3(botMat_) * objectNormal;
#endif`, skinning_vertex: `#ifdef USE_SKINNING
 transformed = (botMat_ * vec4(transformed, 1.0)).xyz;
#endif` });
const EENHEID = new THREE.Matrix4(), schaduwLijf = new THREE.MeshDepthMaterial(); schaduwLijf.userData.gedeeld = true;
class Skelet extends THREE.Skeleton {   // weg: gewrichten die even niet getekend worden
  update() { const b = this.bones, m = this.boneMatrices; for (let i = 0; i < b.length; i++) { if (this.weg?.[i]) m.fill(0, i * 16, i * 16 + 16); else b[i].matrixWorld.toArray(m, i * 16); } if (this.boneTexture) this.boneTexture.needsUpdate = true; }
}
// stukken: [{ bot: nummer van het gewricht, g: geometrie }], allemaal gemaakt met bouw() in de maat van hun eigen gewricht.
export function voegSamen(stukken) {
  let n = 0, m = 0; for (const { g } of stukken) { n += g.attributes.position.count; m += g.index.count; } const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), kle = new Float32Array(n * 3), stof = new Float32Array(n), bot = new Uint8Array(n * 4), idx = n > 65535 ? new Uint32Array(m) : new Uint16Array(m); let o = 0, q = 0;
  for (const { g, bot: b } of stukken) { const a = g.attributes, k = a.position.count, I = g.index.array; pos.set(a.position.array, o * 3); nor.set(a.normal.array, o * 3); kle.set(a.color.array, o * 3); if (a.stof_) stof.set(a.stof_.array, o); for (let i = o; i < o + k; i++) bot[i * 4] = b; for (let i = 0; i < I.length; i++) idx[q++] = I[i] + o; o += k; }
  const g = new THREE.BufferGeometry(), zet = (naam, r, k) => g.setAttribute(naam, new THREE.BufferAttribute(r, k)); zet('position', pos, 3); zet('normal', nor, 3); zet('color', kle, 3); zet('stof_', stof, 1); zet('skinIndex', bot, 4); g.setIndex(new THREE.BufferAttribute(idx, 1)); return g;
}
export function gewrichtMesh(g, botten) { const m = new THREE.SkinnedMesh(g, MAT.lijf); m.bind(new Skelet(botten, botten.map(() => EENHEID)), EENHEID); m.customDepthMaterial = schaduwLijf; m.castShadow = m.receiveShadow = true; m.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.85, 0), 1.5); m.raycast = () => {}; return m; }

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

  laag_(naam) { const v = this.apart ? naam : LAAGKODE[naam] === undefined ? naam : 'mat'; return this.lagen[v] || (this.lagen[v] = pakLaag()); }
  voeg(g, k, o = {}) {
    const naam = o.laag || 'mat', l = this.laag_(naam), st = (o.stof === undefined ? this.stof || (k === KLEUR.sneeuw ? STOF.sneeuw : 0) : STOF[o.stof] || 0) + (this.apart ? 0 : LAAGKODE[naam] || 0);
    const e = _m2.multiplyMatrices(this.stapel[this.stapel.length - 1], this.matrix(o)).elements, om = _m2.determinant() < 0, c = _n3.getNormalMatrix(_m2).elements;
    const P = g.attributes.position, p = P.array, q = g.attributes.normal.array, n = P.count, I = g.index?.array, nI = I ? I.length : n, c1 = kleur(k), c2 = o.onder ? kleur(o.onder) : null, vv = o.vervorm; l.ruim(n, nI);
    let yMin = 0, yH = 1; if (c2) { if (!g.boundingBox) g.computeBoundingBox(); yMin = g.boundingBox.min.y; yH = g.boundingBox.max.y - yMin || 1; }
    const { pos, nor, kle, stof, idx } = l, e0 = e[0], e1 = e[1], e2 = e[2], e4 = e[4], e5 = e[5], e6 = e[6], e8 = e[8], e9 = e[9], e10 = e[10], e12 = e[12], e13 = e[13], e14 = e[14], n0 = c[0], n1 = c[1], n2 = c[2], n3 = c[3], n4 = c[4], n5 = c[5], n6 = c[6], n7 = c[7], n8 = c[8], R = c1.r, G = c1.g, B = c1.b;
    for (let i = 0, a = 0, w = l.n * 3; i < n; i++, a += 3, w += 3) {
      const x = p[a], y = p[a + 1], z = p[a + 2];
      if (c2) { const t = (y - yMin) / yH; kle[w] = c2.r + (R - c2.r) * t; kle[w + 1] = c2.g + (G - c2.g) * t; kle[w + 2] = c2.b + (B - c2.b) * t; } else { kle[w] = R; kle[w + 1] = G; kle[w + 2] = B; }
      pos[w] = e0 * x + e4 * y + e8 * z + e12; pos[w + 1] = e1 * x + e5 * y + e9 * z + e13; pos[w + 2] = e2 * x + e6 * y + e10 * z + e14; if (vv) { vv(_v.set(e0 * x + e4 * y + e8 * z + e12, e1 * x + e5 * y + e9 * z + e13, e2 * x + e6 * y + e10 * z + e14)); pos[w] = _v.x; pos[w + 1] = _v.y; pos[w + 2] = _v.z; }
      const a1 = q[a], b1 = q[a + 1], d1 = q[a + 2], X = n0 * a1 + n3 * b1 + n6 * d1, Y = n1 * a1 + n4 * b1 + n7 * d1, Z = n2 * a1 + n5 * b1 + n8 * d1, s = 1 / (Math.sqrt(X * X + Y * Y + Z * Z) || 1); nor[w] = X * s; nor[w + 1] = Y * s; nor[w + 2] = Z * s;
    }
    if (st) l.heeftStof = true; stof.fill(st, l.n, l.n + n);
    const o0 = l.n; let m = l.m; if (I) { if (om) for (let i = 0; i < nI; i += 3) { idx[m++] = o0 + I[i]; idx[m++] = o0 + I[i + 2]; idx[m++] = o0 + I[i + 1]; } else for (let i = 0; i < nI; i++) idx[m++] = o0 + I[i]; } else for (let i = 0; i < n; i += 3) { idx[m++] = o0 + i; idx[m++] = o0 + i + (om ? 2 : 1); idx[m++] = o0 + i + (om ? 1 : 2); } l.m = m; l.n += n; return this;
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
    const S = new Smelter(); fn(S); if (!S.l.length) return this; const f = DETAIL.grof ? 1.7 : 1, g = smelt(S.l, { zacht: o.zacht, cel: (o.cel ?? 0.03) * f, rand: o.rand }), naam = o.laag || 'mat', l = this.laag_(naam), m = _m2.multiplyMatrices(this.stapel[this.stapel.length - 1], this.matrix(o)), vol = S.l.filter((d) => !d.hol && !d.weg), st = (STOF[o.stof] || this.stof || (vol.length && vol.every((d) => d.k === kleur(KLEUR.sneeuw)) ? STOF.sneeuw : 0)) + (this.apart ? 0 : LAAGKODE[naam] || 0); _n3.getNormalMatrix(m); if (st) l.heeftStof = true; const om = m.determinant() < 0, vv = o.vervorm; l.ruim(g.n, g.idx.length); const { pos, nor, kle, stof, idx } = l;
    for (let i = 0, u = l.n * 3; i < g.n; i++, u += 3) { _v.set(g.pos[i * 3], g.pos[i * 3 + 1], g.pos[i * 3 + 2]); let r = 0, gr = 0, bl = 0; for (let q = 0; q < 3; q++) { const w = g.hoe[i * 3 + q]; if (!w) continue; const d = vol[g.wie[i * 3 + q]], c = d.k; let R = c.r, G = c.g, B = c.b; if (d.onder) { const t = klem((_v.y - d.mn.y) / (d.mx.y - d.mn.y || 1), 0, 1); R = meng(d.onder.r, R, t); G = meng(d.onder.g, G, t); B = meng(d.onder.b, B, t); } r += R * w; gr += G * w; bl += B * w; } _v.applyMatrix4(m); if (vv) vv(_v); pos[u] = _v.x; pos[u + 1] = _v.y; pos[u + 2] = _v.z; _v.set(g.nor[i * 3], g.nor[i * 3 + 1], g.nor[i * 3 + 2]).applyMatrix3(_n3).normalize(); nor[u] = _v.x; nor[u + 1] = _v.y; nor[u + 2] = _v.z; kle[u] = r; kle[u + 1] = gr; kle[u + 2] = bl; }
    stof.fill(st, l.n, l.n + g.n); const I = g.idx; let q = l.m; for (let i = 0; i < I.length; i += 3) { idx[q++] = l.n + I[i]; idx[q++] = l.n + I[i + (om ? 2 : 1)]; idx[q++] = l.n + I[i + (om ? 1 : 2)]; } l.m = q; l.n += g.n; return this;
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
      const g = l.vorm();
      const m = new THREE.Mesh(g, MAT[naam]);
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
// o.apart: elke laag een eigen mesh, voor wie er later eentje een andere kleur geeft.
export function bouw(fn, o) { const b = new Bouwer(); b.apart = !!o?.apart; fn(b); return b.maak(o); }
// twee palen met dwarsbalken achter een bord, zodat het ergens aan vastzit in plaats van zweeft. grond: waar de palen beginnen
export function bordpalen(b, { x = 0, y, z, breed, hoog, grond = 0, k = KLEUR.goud, dik = 0.13, hoekig = false, laag = 'glans' }) {
  const top = y + hoog / 2 + 0.28, h = top - grond, q = breed * 0.38, zp = z - dik * 1.9 - 0.05;
  for (const s of [-1, 1]) { if (hoekig) b.doos(dik * 2, h, dik * 2, k, { x: x + s * q, y: grond + h / 2, z: zp, r: 0.02 }); else { b.cil(dik, dik * 1.15, h, k, { x: x + s * q, y: grond + h / 2, z: zp, laag }); b.bol(dik * 1.7, k, { x: x + s * q, y: top + dik, z: zp, laag }); } }
  b.doos(breed * 0.975, hoog * 0.9, 0.04, tint(k, -0.45), { x, y, z: z - 0.03, r: 0.02 });
  for (const s of [-1, 1]) b.doos(breed * 0.92, dik * 1.1, dik * 0.9, tint(k, -0.18), { x, y: y + s * hoog * 0.3, z: z - dik * 0.45 - 0.05, r: 0.02 });
}

// Doorschijnende dingen met twee kanten tekent three.js in twee beurten, en dan stelt het elk beeld twee keer de shader opnieuw samen. Voor vlakke kleuren maakt dat niets uit.
// Herhaalde exemplaren (InstancedMesh) krijgen een eigen afdruk van een gedeeld materiaal. Anders wisselt de tekenaar elk beeld heen en weer tussen twee programma's.
const AFDRUK = new Map(), schaduwInst = [0, 1].map(() => { const m = new THREE.MeshDepthMaterial(); m.userData.gedeeld = true; return m; });
export function eigenExemplaren(scene) {
  scene.traverse((o) => { const v = o.material; if (v?.isMeshBasicMaterial && v.transparent && v.side === THREE.DoubleSide) v.forceSinglePass = true; if (!o.isInstancedMesh) return; const k = o.instanceColor ? 1 : 0, m = o.material; if (o.customDepthMaterial === undefined && !m.alphaTest) o.customDepthMaterial = schaduwInst[k]; if (Array.isArray(m) || !m.userData.gedeeld || m.userData.afdruk || m.isShaderMaterial) return; const s = m.uuid + k; let q = AFDRUK.get(s); if (!q) { q = eigenMat(m); q.onBeforeCompile = m.onBeforeCompile; q.customProgramCacheKey = m.customProgramCacheKey; q.userData.afdruk = true; AFDRUK.set(s, q); } o.material = q; });
}
// Alles van een groep opruimen (behalve gedeelde materialen).
export function ruimOp(obj) {
  if (!obj) return;
  obj.traverse((n) => {
    if (n.geometry && !n.geometry.userData.gedeeld) n.geometry.dispose();
    if (n.isSkinnedMesh) n.skeleton.dispose(); if (n.isBatchedMesh) n.dispose();
    if (n.isLight) n.dispose?.();   // de schaduwkaart van de zon is groot en bleef anders in het geheugen staan
    const ms = Array.isArray(n.material) ? n.material : n.material ? [n.material] : [];
    for (const m of ms) if (!m.userData.gedeeld) { for (const t of [m.map, m.emissiveMap, m.bumpMap, m.alphaMap, ...Object.values(m.uniforms || {}).map((u) => u?.value)]) if (t?.isTexture && !t.isRenderTargetTexture && !t.userData.gedeeld) t.dispose(); m.dispose(); }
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
// Het doek zelf: genaaide zomen, een witte broeking aan de kant van de stok en een fijn weefsel.
function naaiwerk(x, w, h) {
  x.fillStyle = 'rgba(20,16,30,0.055)'; for (let i = 0; i < w; i += 4) x.fillRect(i, 0, 1, h); for (let j = 0; j < h; j += 4) x.fillRect(0, j, w, 1);
  x.fillStyle = '#f4f1ea'; x.fillRect(0, 0, w * 0.026, h); x.strokeStyle = 'rgba(20,16,30,0.28)'; x.lineWidth = h * 0.004; x.setLineDash([h * 0.012, h * 0.009]);
  x.beginPath(); for (const a of [0.021, 0.968, 0.978]) { x.moveTo(w * a, 0); x.lineTo(w * a, h); } for (const a of [0.022, 0.978]) { x.moveTo(0, h * a); x.lineTo(w, h * a); } x.stroke(); x.setLineDash([]);
}
const vlagCache = {};
export function vlagTextuur(naam) {
  if (!vlagCache[naam]) { vlagCache[naam] = textuur(doek(768, 512, (x, w, h) => { VLAGGEN[naam](x, w, h); naaiwerk(x, w, h); })); vlagCache[naam].userData.gedeeld = true; vlagCache[naam].anisotropy = 8; }
  return vlagCache[naam];
}
const vlagStoffen = new Map(), vlagStof = (n) => { let m = vlagStoffen.get(n); if (!m) { m = new THREE.MeshStandardMaterial({ map: vlagTextuur(n), side: THREE.DoubleSide, roughness: 0.88, vertexColors: true }); m.userData.gedeeld = true; vlagStoffen.set(n, m); } return m; };

// Vlaggendoek in de wind. Echt doek rekt niet: daarom rekenen we per draad uit welke kant hij op wijst, en lopen we die lijn af vanaf de stok.
// Zo wordt een vlag vanzelf korter waar hij golft. De plooien ontstaan bij de stok, lopen naar het uiteinde en worden onderweg groter.
// De wind komt in vlagen: bij harde wind staat het doek strak met korte snelle golven, bij luwte zakt de punt en hangen de plooien schuin.
// Vlaggen met dezelfde vorm delen een paar doeken, dus tien vlaggen kosten niet meer dan vier.
const VX = 26, VY = 8, DOEKEN = new Map(); let vlagNr = 0;
class Vlaggendoek {
  constructor(v, nr) {
    this.v = v; this.q = nr * 2.17 + 0.6; this.t = -1; this.a = nr * 1.9; this.c = nr * 3.1; this.e = nr * 0.7; const g = this.g = new THREE.PlaneGeometry(v, 1, VX, VY); g.userData.gedeeld = true; g.setAttribute('stof_', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(STOF.glad), 1));
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3).fill(1), 3)); for (const n of ['position', 'normal', 'color']) g.attributes[n].setUsage(THREE.DynamicDrawUsage); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(v * 0.45, -0.12, 0), v * 0.5 + 0.7);
  }
  waai(t) {
    if (t === this.t) return; const dt = this.t < 0 || t < this.t ? 0 : Math.min(0.1, t - this.t), { sin, cos } = Math, q = this.q, W = VX + 1, P = this.g.attributes.position, L = this.g.attributes.normal, K = this.g.attributes.color, p = P.array, l = L.array, kl = K.array, ds = this.v / VX; this.t = t;
    const g = 0.76 + 0.24 * (sin(t * 0.43 + q) * 0.5 + sin(t * 1.03 + q * 2.3) * 0.32 + sin(t * 2.1 + q * 0.7) * 0.18), a = this.a += dt * (3.6 + 4.6 * g), c = this.c += dt * (6.4 + 7.4 * g), e = this.e += dt * (12 + 9 * g), slap = 1 - g;   // g: hoe hard het waait
    for (let j = 0, o = 0; j <= VY; j++) {
      const y = 0.5 - j / VY, scheef = y * (1.3 + 3.2 * slap) + 0.4 * sin(a * 0.31 + y * 1.4); let X = 0, Y = y, Z = 0;
      for (let i = 0; i <= VX; i++, o += 3) {
        p[o] = X; p[o + 1] = Y; p[o + 2] = Z; const m = (i + 0.5) / VX, vol = Math.min(1, m * 5.5) * (0.74 + 0.36 * m), punt = m > 0.6 ? (m - 0.6) * 2.5 : 0;
        const hoek = vol * ((1.18 - 0.30 * g) * sin(9.4 * m - a + scheef) + 0.42 * g * sin(16.4 * m - c + y * 2.6 + 1.3)) + 0.38 * g * punt * sin(23 * m - e + y * 5), zak = slap * (0.5 + 1.25 * m) + 0.05 + m * 0.11 * sin(a * 0.47 + m * 2.4) - punt * 0.10 * sin(c * 0.5 + y * 2), k = cos(zak) * ds;
        const sh = sin(hoek), ch = cos(hoek); kl[o] = kl[o + 1] = kl[o + 2] = 1.04 - 0.46 * sh * sh; X += ch * k; Z += sh * k; Y -= sin(zak) * ds;   // in de flank van een plooi komt minder licht
      }
    }
    // Lichtval: dwars op het doek
    for (let j = 0, o = 0; j <= VY; j++) for (let i = 0; i <= VX; i++, o += 3) {
      const r = i < VX ? o + 3 : o, s = i ? o - 3 : o, b = j ? o - W * 3 : o, d = j < VY ? o + W * 3 : o, ux = p[r] - p[s], uy = p[r + 1] - p[s + 1], uz = p[r + 2] - p[s + 2], wx = p[b] - p[d], wy = p[b + 1] - p[d + 1], wz = p[b + 2] - p[d + 2], x = uy * wz - uz * wy, y = uz * wx - ux * wz, z = ux * wy - uy * wx, n = 1 / (Math.sqrt(x * x + y * y + z * z) || 1); l[o] = x * n; l[o + 1] = y * n; l[o + 2] = z * n;
    }
    P.needsUpdate = L.needsUpdate = K.needsUpdate = true;
  }
}
// Wapperende vlag aan een stok. Geeft een groep met .wapper(t). o: { stok: lengte of false, eigen: een doek dat niemand anders gebruikt }
export function vlag(naam, b = 1.5, h = 1, o = {}) {
  const g = new THREE.Group(), S = o.stok || 3.2, v = Math.round(b / h * 50) / 50, nr = vlagNr++ % 4, sl = `${v}|${nr}`; let D = o.eigen ? null : DOEKEN.get(sl); if (!D) { D = new Vlaggendoek(v, nr); if (o.eigen) D.g.userData.gedeeld = false; else DOEKEN.set(sl, D); }
  const y = o.stok === false ? 0 : S - h / 2 - 0.08, d = Math.min(1, h);
  if (o.stok !== false) g.add(bouw((x) => { x.cil(0.035 * d, 0.045 * d, S, '#f1eee6', { y: S / 2, seg: 14, laag: 'glans' }); x.bol(0.09 * d, KLEUR.goud, { y: S + 0.05 * d, laag: 'metaal' }); x.cil(0.055 * d, 0.05 * d, 0.04 * d, KLEUR.goud, { y: S - 0.02 * d, laag: 'metaal', seg: 14 }); for (const k of [-0.46, 0.46]) x.cil(0.05 * d, 0.05 * d, 0.035 * d, '#c9ced6', { y: y + k * h, laag: 'metaal', seg: 14 }); }));
  const m = new THREE.Mesh(D.g, vlagStof(naam)); m.scale.setScalar(h); m.position.set(o.stok === false ? 0 : 0.04 * d, y, 0); m.castShadow = true; g.add(m); g.wapper = (t) => D.waai(t); g.wapper(0); return g;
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
    const G = new THREE.Group(), n = this.p.length / 3, alle = [], licht = []; G.userData.vrij = G.userData.geenContact = true;
    for (let i = 0; i < n; i++) { const m = this.i[i * 4 + 3]; if (m < 0.05) continue; if (m < 0.8) alle.push(i); licht.push(i); }   // de grote zijn lantaarns en schijnwerpers: alleen gloed
    const pak = (bron, l, k, f) => { const u = new Float32Array(l.length * k); l.forEach((q, j) => { for (let e = 0; e < k; e++) u[j * k + e] = bron[q * k + e]; if (f) f(u, j, q); }); return u; };
    const lang = (m) => Math.min(0.3, 0.05 + m * 0.42), hart = (u, j, q) => { const m = this.i[q * 4 + 3]; if (m >= 0.8) return; const d = this.d, L = Math.hypot(d[q * 3], d[q * 3 + 1], d[q * 3 + 2]) || 1; for (let e = 0; e < 3; e++) u[j * 3 + e] += d[q * 3 + e] / L * lang(m) * 0.58; };   // de gloed zit midden in het peertje
    if (licht.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pak(this.p, licht, 3, hart), 3)); g.setAttribute('lampKleur', new THREE.BufferAttribute(pak(this.k, licht, 3), 3)); g.setAttribute('lampInfo', new THREE.BufferAttribute(pak(this.i, licht, 4), 4)); const m = new THREE.Points(g, lampMat); m.renderOrder = 5; G.add(m); }
    // vak: voor een gedeeld scherm in blokken van zoveel meter, dan tekent elke camera alleen de blokken die hij ziet. sober: alleen de gloed, voor kleine vakjes.
    const blok = (l, plek) => { if (!this.vak) return [l]; const m = new Map(); for (const q of l) { const [x, z] = plek(q), k = `${Math.round(x / this.vak)},${Math.round(z / this.vak)}`; if (!m.has(k)) m.set(k, []); m.get(k).push(q); } return [...m.values()]; };
    if (!this.sober) for (const peer of blok(alle, (q) => [this.p[q * 3], this.p[q * 3 + 2]])) {
      if (!peer.length) continue; const v = peerVorm(), g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', v.pos); g.setAttribute('normal', v.nor); g.setAttribute('deel', v.deel); g.setIndex(v.idx); g.instanceCount = peer.length; const at = (naam, a, k) => g.setAttribute(naam, new THREE.InstancedBufferAttribute(a, k));
      at('lampPlek', pak(this.p, peer, 3), 3); at('lampRicht', pak(this.d, peer, 3), 3); at('lampKleur', pak(this.k, peer, 3), 3); at('lampInfo', pak(this.i, peer, 4, (u, j, q) => { u[j * 4 + 3] = lang(this.i[q * 4 + 3]); }), 4);
      const b = new THREE.Box3().setFromArray(this.vak ? g.attributes.lampPlek.array : this.p); g.boundingSphere = b.getBoundingSphere(new THREE.Sphere()); g.boundingSphere.radius += 0.5; const m = new THREE.Mesh(g, peerMat); m.raycast = () => {}; G.add(m);
    }
    if (!this.sober) for (const snoer of blok(this.s, ([a]) => [a.x, a.z])) {   // de snoertjes: drie kanten is dun genoeg
      if (!snoer.length) continue;
      const pos = [], nor = [], idx = [], D = new THREE.Vector3(), X = new THREE.Vector3(), Y = new THREE.Vector3(), q = new THREE.Vector3(), r = 0.013;
      for (const [a, b, zak] of snoer) { D.subVectors(b, a); if (D.lengthSq() < 1e-6) continue; D.normalize(); X.set(0, 1, 0); if (Math.abs(D.y) > 0.9) X.set(1, 0, 0); X.cross(D).normalize(); Y.crossVectors(D, X); const o = pos.length / 3; for (let i = 0; i < 3; i++) { q.lerpVectors(a, b, i / 2); if (i === 1) q.y -= zak; for (let j = 0; j < 3; j++) { const h = j / 3 * TAU, c = Math.cos(h), s = Math.sin(h), nx = X.x * c + Y.x * s, ny = X.y * c + Y.y * s, nz = X.z * c + Y.z * s; pos.push(q.x + nx * r, q.y + ny * r, q.z + nz * r); nor.push(nx, ny, nz); } } for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) { const e = o + i * 3 + j, f = o + i * 3 + (j + 1) % 3; idx.push(e, f, e + 3, f, f + 3, e + 3); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx); const m = new THREE.Mesh(g, snoerMat); m.raycast = () => {}; G.add(m);
    }
    return G;
  }
}

// ---------------------------------------------------------------- losse decorstukken die op meer plekken terugkomen

// Eén krans takken (straal 1, hoogte 1): de punten steken uit en hangen een beetje door. Met een eigen net voor de hoopjes sneeuw die erop liggen.
const takken = () => (DETAIL.grof ? 9 : 11);
const net = (pos, idx) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; };
function takkrans(v, sneeuw) {
  return geo(`tak${DETAIL.grof ? 1 : 0},${v},${sneeuw ? 1 : 0}`, () => {
    const B = takken(), r = zaadje(v * 31 + 5), lang = Array.from({ length: B }, () => 0.94 + r() * 0.14), hang = Array.from({ length: B }, () => 0.07 + r() * 0.09), pos = [], idx = [];
    const punt = (a, q, op = 0) => { const k = a / TAU * B, i = ((Math.round(k) % B) + B) % B, u = Math.abs(k - Math.round(k)) * 2, top = 1 - u ** 1.6, R = q * meng(0.76, lang[i], top * q ** 0.7) * (1 + op * 0.5), y = (1 - q) * (1 - 0.16 * Math.sin(q * Math.PI)) - hang[i] * top * q * q * 1.6 + 0.07 * top * Math.sin(q * Math.PI) + op; return [Math.sin(a) * R, y, Math.cos(a) * R]; };
    if (sneeuw) {   // ronde plakken: dik in het midden, de rand verdwijnt net in de tak
      for (let i = 0; i < B; i++) { if (r() < 0.16) continue; const br = 0.30 + r() * 0.13, mid = 0.74 + r() * 0.08, l = 0.13 + r() * 0.09, scheef = (r() - 0.5) * 0.2, N = DETAIL.grof ? 8 : 13, n0 = pos.length / 3; pos.push(...punt((i + scheef) / B * TAU, mid, 0.075)); for (const [q, op] of [[0.62, 0.062], [1, -0.02]]) for (let e = 0; e < N; e++) { const w = e / N * TAU, z = q * (1 + (op < 0 ? 0.13 * Math.sin(w * 3 + i * 2) : 0)); pos.push(...punt((i + scheef + Math.sin(w) * br * z) / B * TAU, Math.min(1, mid + Math.cos(w) * l * z), op)); }
        for (let e = 0; e < N; e++) { const f = (e + 1) % N, a = n0 + 1; idx.push(n0, a + e, a + f, a + e, a + N + e, a + N + f, a + e, a + N + f, a + f); } } } else {
      const N = B * 4, rij = DETAIL.grof ? [0.02, 0.45, 0.8, 1] : [0.02, 0.3, 0.58, 0.82, 1]; for (const q of rij) for (let i = 0; i <= N; i++) pos.push(...punt(i / N * TAU, q)); for (let i = 0; i <= N; i++) { const p = punt(i / N * TAU, 0.42); pos.push(p[0], 0.13, p[2]); }
      for (let j = 0; j < rij.length; j++) for (let i = 0; i < N; i++) { const p = j * (N + 1) + i, q = p + N + 1; idx.push(p, q, p + 1, p + 1, q, q + 1); } }
    return net(pos, idx);
  });
}
// Een echte voetbal: twaalf zwarte vijfhoeken en twintig witte zeshoeken met naden ertussen, op één gladde bol.
let _voetbal = null;
export function voetbal(R, k = '#fbf7ee', k2 = '#1c1b22') {
  if (!_voetbal) {
    const G = (1 + Math.sqrt(5)) / 2, top = []; for (const a of [-1, 1]) for (const c of [-G, G]) top.push([0, a, c], [a, c, 0], [c, 0, a]); const n5 = top.map((p) => { const l = Math.hypot(...p); return p.map((q) => q / l); }), n6 = [];
    for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let e = j + 1; e < 12; e++) { const d = (a, c) => n5[a][0] * n5[c][0] + n5[a][1] * n5[c][1] + n5[a][2] * n5[c][2]; if (d(i, j) > 0.4 && d(j, e) > 0.4 && d(i, e) > 0.4) { const p = [0, 1, 2].map((q) => n5[i][q] + n5[j][q] + n5[e][q]), l = Math.hypot(...p); n6.push(p.map((q) => q / l)); } }
    const vl = [...n5.map((p) => p.map((q) => q / 2.327)), ...n6.map((p) => p.map((q) => q / 2.267))], B = 512, H = 256, A = new THREE.Color(k), Z = new THREE.Color(k2), hex = (c) => { const t = c.getHexString(); return [0, 2, 4].map((q) => parseInt(t.slice(q, q + 2), 16)); }, wit = hex(A), zw = hex(Z);
    const c1 = document.createElement('canvas'), c2 = document.createElement('canvas'); c1.width = c2.width = B; c1.height = c2.height = H; const x1 = c1.getContext('2d'), x2 = c2.getContext('2d'), d1 = x1.createImageData(B, H), d2 = x2.createImageData(B, H);
    for (let y = 0; y < H; y++) { const th = (y + 0.5) / H * Math.PI, s = Math.sin(th), cy = Math.cos(th); for (let x = 0; x < B; x++) { const ph = (x + 0.5) / B * TAU, dx = -Math.cos(ph) * s, dz = Math.sin(ph) * s; let b1 = -9, b2 = -9, w = 0; for (let i = 0; i < 32; i++) { const n = vl[i], q = dx * n[0] + cy * n[1] + dz * n[2]; if (q > b1) { b2 = b1; b1 = q; w = i; } else if (q > b2) b2 = q; } const naad = Math.max(0, 1 - (b1 - b2) / 0.011), bol = Math.min(1, (b1 - b2) / 0.05), kl = w < 12 ? zw : wit, o = (y * B + x) * 4, f = 1 - naad * (w < 12 ? 0.3 : 0.62); d1.data[o] = kl[0] * f; d1.data[o + 1] = kl[1] * f; d1.data[o + 2] = kl[2] * f; d2.data[o] = d2.data[o + 1] = d2.data[o + 2] = 90 + 165 * Math.sqrt(bol); d1.data[o + 3] = d2.data[o + 3] = 255; } }
    x1.putImageData(d1, 0, 0); x2.putImageData(d2, 0, 0); const t1 = new THREE.CanvasTexture(c1), t2 = new THREE.CanvasTexture(c2); t1.colorSpace = THREE.SRGBColorSpace; t1.anisotropy = 4; _voetbal = new THREE.MeshStandardMaterial({ map: t1, bumpMap: t2, bumpScale: 1.4, roughness: 0.38, metalness: 0 }); _voetbal.userData.gedeeld = t1.userData.gedeeld = t2.userData.gedeeld = true;
  }
  const m = new THREE.Mesh(new THREE.SphereGeometry(R, 40, 28), _voetbal); m.castShadow = m.receiveShadow = true; return m;
}
// Een palm uit één geheel: een licht gebogen stam met ringen en bladeren met losse vingers die doorhangen. top: hoe ver de stam opzij buigt.
// Het blad ligt langs +x en is 1 lang; met sneeuw is het alleen het randje wit op de nerf.
function palmblad(v, sneeuw) {
  return geo(`palm${DETAIL.grof ? 1 : 0},${v},${sneeuw ? 1 : 0}`, () => {
    const r = zaadje(v * 13 + 7), hang = 0.42 + r() * 0.26, pos = [], idx = [], rib = (t) => [t * (1 - 0.2 * t * t), 0.62 * t * (1 - t) - hang * t * t * t * 0.9 + 0.02, 0];
    if (sneeuw) { const N = 7; for (let i = 0; i <= N; i++) { const t = 0.1 + i / N * 0.6, p = rib(t), w = 0.075 * Math.sin((0.12 + i / N * 0.86) * Math.PI); pos.push(p[0], p[1] - 0.012, -w, p[0], p[1] + 0.034, 0, p[0], p[1] - 0.012, w); if (i < N) for (const e of [0, 1]) { const a = i * 3 + e; idx.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); } } return net(pos, idx); }
    const N = DETAIL.grof ? 9 : 14, vel = (p) => { const n0 = pos.length / 3; for (const q of p) pos.push(...q); return n0; };
    for (const k of [-1, 1]) for (let i = 0; i < N; i++) {   // vingers: smal bij de steel, breed in het midden, naar voren gericht en omlaag geknikt
      const t = 0.1 + i / N * 0.88, t2 = Math.min(1, t + 1.05 / N), a = rib(t), c = rib(t2), l = (0.34 * Math.sin(Math.min(1, t * 1.15 + 0.12) * Math.PI) + 0.07) * (0.9 + r() * 0.2), m = rib(Math.min(1, t + 0.55 / N)), val = 0.3 + r() * 0.2;
      const h = [m[0] + l * 0.32, m[1] - l * 0.14 + 0.012, k * l * 0.6], p = [m[0] + l * 0.62, m[1] - l * val - 0.02, k * l]; for (const om of [0, 1]) { const n = vel([a, c, h, p]); if ((k > 0) === !om) idx.push(n, n + 2, n + 1, n, n + 3, n + 2, n + 2, n + 3, n + 1); else idx.push(n, n + 1, n + 2, n, n + 2, n + 3, n + 2, n + 1, n + 3); } }
    const M = 8; for (let i = 0; i <= M; i++) { const t = i / M, p = rib(t), w = 0.026 * (1 - t * 0.8); pos.push(p[0], p[1] - w, -w, p[0], p[1] + w, 0, p[0], p[1] - w, w); if (i < M) { const n = pos.length / 3 - 3; for (const [e, f] of [[0, 1], [1, 2], [2, 0]]) idx.push(n + e, n + f, n + e + 3, n + f, n + f + 3, n + e + 3); } }
    return net(pos, idx);
  });
}
export function palmen(b, x, y, z, h, o = {}) {
  const { zaad = 0, sneeuw = false, k = '#2c8f45', bocht = 0.5, maat = 1 } = o, N = Math.max(7, Math.round(h * 2.6)), Z = 10, buig = (f) => Math.sin(f * 1.3) * bocht, pos = [], idx = [];
  for (let i = 0; i < N; i++) for (const [e, dik] of [[0, 0.9], [0.86, 1.13], [0.97, 0.98]]) { const f = (i + e) / N, R = (0.17 - f * 0.065 + (f < 0.12 ? (0.12 - f) * 0.7 : 0)) * dik * maat; for (let j = 0; j <= Z; j++) { const a = j / Z * TAU; pos.push(buig(f) + Math.cos(a) * R, f * h, Math.sin(a) * R); } }
  const rij = N * 3; for (let i = 0; i < rij - 1; i++) for (let j = 0; j < Z; j++) { const p = i * (Z + 1) + j, q = p + Z + 1; idx.push(p, q, p + 1, p + 1, q, q + 1); }
  b.groep({ x, y, z, ry: o.ry || 0 }, (g) => {
    g.voeg(net(pos, idx), '#a07a50', { onder: '#7c5a3a', stof: 'hout' }); const tx = buig(1);
    for (let i = 0; i < 13; i++) { const hoog = i < 5, a = i * 2.39996 + zaad, L = (hoog ? 1.5 : 1.85) * maat * (0.92 + (i * 7 % 5) * 0.04), w = { x: tx, y: h - 0.03, z: 0, ry: a, rz: hoog ? 0.55 : i < 9 ? 0.18 : -0.22, s: L }; g.groep(w, (q) => { q.voeg(palmblad(i % 4, false), tint(k, (i % 3 - 1) * 0.1), { stof: 'blad', onder: tint(k, -0.3) }); if (sneeuw && i < 9) q.voeg(palmblad(i % 4, true), KLEUR.sneeuw, { y: 0.02 }); }); }
    for (let i = 0; i < 4; i++) g.bol(0.1 * maat, i % 2 ? '#7a4a24' : '#8f6a2e', { x: tx + Math.cos(i * 1.7 + zaad) * 0.15 * maat, y: h - 0.13, z: Math.sin(i * 1.7 + zaad) * 0.15 * maat }); g.bol(0.13 * maat, '#6e7f3a', { x: tx, y: h, sy: 1.3 });
  });
}
// Een bladerkruin met bobbels (straal 1), en de laag sneeuw die er bovenop ligt.
export function kruin(b, k, o = {}, v = 0) {
  const vorm = (sneeuw) => geo(`kru${DETAIL.grof ? 1 : 0},${v % 4},${sneeuw ? 1 : 0}`, () => {
    const r = zaadje(v % 4 * 17 + 3), bult = Array.from({ length: 30 }, (_, i) => { const y = 1 - 2 * (i + 0.5) / 30, q = Math.sqrt(1 - y * y), a = i * 2.39996 + r() * 0.5; return [Math.cos(a) * q, y, Math.sin(a) * q, 0.8 + r() * 0.4]; }), N = DETAIL.grof ? 18 : 26, M = sneeuw ? (DETAIL.grof ? 5 : 7) : DETAIL.grof ? 12 : 17, pos = [], idx = [], golf = [r() * 6, r() * 6];
    for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const a = i / N * TAU, tot = sneeuw ? 1.0 + 0.16 * Math.sin(a * 3 + golf[0]) + 0.12 * Math.sin(a * 5 + golf[1]) : Math.PI, e = j / M * tot, d = [Math.sin(e) * Math.cos(a), Math.cos(e), Math.sin(e) * Math.sin(a)]; let h = 0; for (const c of bult) { const p = d[0] * c[0] + d[1] * c[1] + d[2] * c[2]; if (p > 0.88) h = Math.max(h, Math.sqrt((p - 0.88) / 0.12) * c[3]); } const R = 0.90 + 0.13 * h * (sneeuw ? 0.6 : 1) + (sneeuw ? (j === M ? -0.04 : 0.085 * Math.sin(Math.min(1, (M - j) / 2.2) * Math.PI / 2) + 0.02) : 0); pos.push(d[0] * R, d[1] * R, d[2] * R); }
    for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const p = j * (N + 1) + i, q = p + N + 1; idx.push(p, p + 1, q, p + 1, q + 1, q); } return net(pos, idx);
  });
  const s = o.r ?? 1, w = { ...o, sx: (o.sx ?? 1) * s, sy: (o.sy ?? 1) * s, sz: (o.sz ?? 1) * s, s: 1, ry: (o.ry ?? 0) + v * 1.3 }; delete w.r; b.voeg(vorm(false), k, { ...w, onder: tint(k, -0.35), stof: 'blad' }); if (o.sneeuw !== false) b.voeg(vorm(true), KLEUR.sneeuw, w);
}
export function kerstboom(b, h = 3, o = {}, lampen = null, zaad = 1) {
  const r = zaadje(zaad * 97 + 13), x = o.x || 0, y = o.y || 0, z = o.z || 0;
  const g1 = o.kleur || '#1b7a48', g2 = tint(g1, -0.35);
  b.cil(h * 0.045, h * 0.06, h * 0.2, KLEUR.houtDonker, { x, y: y + h * 0.1, z });
  const lagen = h > 2.2 ? 5 : 4;
  for (let i = 0; i < lagen; i++) {
    const f = i / lagen, br = h * 0.36 * (o.smal || 1) * (1 - f * 0.80), hh = h * (lagen > 4 ? 0.32 : 0.36);
    const B = takken(), v = (i + Math.abs(Math.round(zaad))) % 4, ry = i * 1.7 + (Math.abs(zaad) % 7) * 0.4, yv = y + h * (0.16 + f * 0.72), W = 1.1; b.voeg(takkrans(v), g2, { x, y: yv, z, ry, sx: br * W, sy: hh, sz: br * W, onder: g1, stof: 'blad' });
    if (o.sneeuw !== false) b.voeg(takkrans(v, true), KLEUR.sneeuw, { x, y: yv, z, ry, sx: br * W, sy: hh, sz: br * W });
    if (lampen) {
      const n = Math.min(B, Math.max(5, Math.round(12 * (1 - f * 0.7)))), k0 = Math.floor(r() * B);
      const rij = []; for (let j = 0; j < n; j++) { const a = Math.PI / 2 - ry - (k0 - Math.round(j * B / n)) * TAU / B, p = new THREE.Vector3(x + Math.cos(a) * br * 1.09, yv - 0.035 * h + r() * 0.012 * h, z + Math.sin(a) * br * 1.09); const c = j ? rij.at(-1) : null; if (c) { const e = Math.atan2(c.z - z, c.x - x); let d = a - e; if (d < 0) d += TAU; for (const q of [0.34, 0.67]) rij.push(new THREE.Vector3(x + Math.cos(e + d * q) * br * 0.99, c.y + (p.y - c.y) * q - 0.012 * h, z + Math.sin(e + d * q) * br * 0.99)); } rij.push(p); lampen.lamp(p.x, p.y, p.z, [KLEUR.goud, KLEUR.rood, '#4fc3ff', '#7dffa0', KLEUR.roze][j % 5], { soort: 'twinkel', snel: 1.5 + r() * 2, maat: 0.1 * h + 0.12, richt: [Math.cos(a) * 0.55, -1, Math.sin(a) * 0.55] }); } rij.push(rij[0]); lampen.snoer(rij, 0.004 * h);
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
