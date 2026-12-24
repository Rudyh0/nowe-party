// Echt vuurwerk: pijlen die met een staart omhoog gaan en in allerlei vormen openspatten.
// Alles beweegt op de videokaart: per pijl worden de vonken één keer klaargezet, daarna hoeft er niets meer verstuurd te worden.
import { THREE, lampUniform, kies, tussen, TAU } from '../gedeeld/hulp.js';
import { geluid } from './geluid.js';

const VS = `attribute vec3 v0; attribute vec4 k0; attribute vec4 info; uniform float nu, schaal; varying vec4 vK;
void main(){ float t = nu - info.x; float f = t / info.y; vK = vec4(0.0); gl_PointSize = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); if (t < 0.0 || f > 1.0) return;
 float w = info.w, r = (1.0 - exp(-w * t)) / w; vec3 p = position + v0 * r; p.y -= k0.a * (t - r) / w * 1.0;
 float flik = f > 0.55 ? 0.55 + 0.45 * sin(nu * 34.0 + position.x * 91.0 + v0.x * 57.0 + v0.y * 31.0) : 1.0; vec3 c = mix(vec3(1.0, 0.97, 0.86), k0.rgb, smoothstep(0.0, 0.16, f)); vK = vec4(c * flik, pow(1.0 - f, 0.8) * (0.3 + 0.7 * smoothstep(0.0, 0.14, f)));
 vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = min(90.0, info.z * (1.0 - 0.45 * f) * schaal / max(0.1, -mv.z)); }`;
const FS = `varying vec4 vK; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.0, d); gl_FragColor = vec4(vK.rgb * (0.7 + a * a * 1.7), vK.a * a);
 #include <colorspace_fragment>
}`;
const KLEUREN = [['#ffc53d', '#fff2b8'], ['#ff3d4f', '#ffb3bd'], ['#4fb4ff', '#d5efff'], ['#4dff8a', '#e6ffd0'], ['#ff7ac0', '#ffd6ec'], ['#b48aff', '#f0e2ff'], ['#ff8a24', '#ffe08a'], ['#ffffff', '#cfe8ff']];
export class Vuurwerk {
  constructor(scene, max = 6500) {
    this.max = max; this.i = 0; this.t = 0; this.wacht = []; const g = this.g = new THREE.BufferGeometry(); this.a = {}; for (const [n, k] of [['position', 3], ['v0', 3], ['k0', 4], ['info', 4]]) { const q = new THREE.BufferAttribute(new Float32Array(max * k), k).setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, q); this.a[n] = q; } this.a.info.array.fill(-99);
    this.u = { nu: { value: 0 }, schaal: lampUniform.schaal }; this.m = new THREE.Points(g, new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: this.u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); this.m.frustumCulled = false; this.m.renderOrder = 7; scene.add(this.m);
    this.licht = new THREE.PointLight('#fff', 0, 60, 1.2); scene.add(this.licht);
  }
  // l: lijst van [x,y,z, vx,vy,vz, kleur, zwaarte, wachttijd, leven, maat, wrijving]
  zet(l) {
    const { position: P, v0: S, k0: K, info: N } = this.a; let van = this.i, n = 0; const klaar = () => { if (!n) return; for (const q of [P, S, K, N]) q.addUpdateRange(van * q.itemSize, n * q.itemSize), q.needsUpdate = true; };
    if (P.updateRanges.length > 60) for (const q of [P, S, K, N]) q.clearUpdateRanges(), q.addUpdateRange(0, this.max * q.itemSize);   // al lang niet getekend: straks alles in één keer
    for (const o of l) { const i = this.i; P.setXYZ(i, o[0], o[1], o[2]); S.setXYZ(i, o[3], o[4], o[5]); K.setXYZW(i, o[6].r, o[6].g, o[6].b, o[7]); N.setXYZW(i, this.t + o[8], o[9], o[10], o[11]); n++; if (++this.i >= this.max) { klaar(); this.i = 0; van = 0; n = 0; } } klaar();
  }
  pijl(o = {}) {
    const x = o.x ?? tussen(-15, 15), z = o.z ?? tussen(-24, -12), y0 = o.grond ?? 0, y = o.y ?? tussen(11, 19), t = o.duur ?? tussen(0.75, 1.1), l = [], w = new THREE.Color('#ffd98a'), dx = tussen(-1.4, 1.4);
    for (let i = 0; i < 46; i++) { const f = i / 46, e = 1 - (1 - f) ** 1.7; l.push([x + dx * e + tussen(-0.05, 0.05), y0 + (y - y0) * e, z, tussen(-0.5, 0.5), tussen(-1.6, -0.2), tussen(-0.5, 0.5), w, 3, f * t, tussen(0.35, 0.75), tussen(0.18, 0.34), 2]); } this.zet(l); if (!o.stil) geluid.fx('zwiep', { min: 0.12, v: 0.5 }); this.wacht.push([this.t + t, () => this.knal({ ...o, x: x + dx, y, z })]);
  }
  knal(o = {}) {
    const { x = 0, y = 14, z = -16 } = o, k = o.kleur || kies(KLEUREN), A = new THREE.Color(k[0]), B = new THREE.Color(k[1]), soort = o.soort || kies(['bol', 'bol', 'ring', 'wilg', 'palm', 'dubbel', 'hart', 'ster', 'knetter']), l = [], g = o.maat ?? tussen(1.0, 1.45), bol = (n, v, kl, d = {}) => { for (let i = 0; i < n; i++) { const h = 1 - 2 * (i + 0.5) / n, q = Math.sqrt(1 - h * h), a = i * 2.39996, r = v * g * tussen(0.9, 1.06); l.push([x, y, z, Math.cos(a) * q * r, h * r, Math.sin(a) * q * r, kl, d.zw ?? 7, d.wacht ?? 0, (d.leven ?? 1.9) * tussen(0.8, 1.1), (d.maat ?? 0.6) * tussen(0.8, 1.2), d.wrijf ?? 1.5]); } };
    if (soort === 'bol') { bol(190, 13, A); bol(70, 7, B, { maat: 0.34 }); }
    else if (soort === 'dubbel') { bol(150, 14, A); bol(110, 7.5, new THREE.Color(kies(KLEUREN)[0]), { leven: 2.2 }); }
    else if (soort === 'ring') { const q1 = tussen(0, TAU), q2 = tussen(-0.8, 0.8); for (let i = 0; i < 110; i++) { const a = i / 110 * TAU, r = 13 * g, u = Math.cos(a) * r, v = Math.sin(a) * r; l.push([x, y, z, u * Math.cos(q1), v * Math.cos(q2) + u * 0.2, v * Math.sin(q2) + u * Math.sin(q1) * 0.4, A, 6, 0, tussen(1.6, 2), 0.44, 1.5]); } bol(60, 5, B, { maat: 0.34 }); }
    else if (soort === 'wilg') bol(230, 11, new THREE.Color('#ffd27a'), { zw: 11, leven: 3.4, maat: 0.5, wrijf: 1.9 });
    else if (soort === 'palm') { for (let t = 0; t < 13; t++) { const a = t / 13 * TAU, op = tussen(0.25, 0.95), r = 13 * g; for (let i = 0; i < 16; i++) { const f = 0.45 + i / 16 * 0.55; l.push([x, y, z, Math.cos(a) * r * f * Math.sqrt(1 - op * op * 0.6), op * r * f, Math.sin(a) * r * f * Math.sqrt(1 - op * op * 0.6), i > 11 ? B : A, 10, 0, 1.5 + f * 0.9, 0.3 + f * 0.24, 1.6]); } } }
    else if (soort === 'hart') { for (let i = 0; i < 120; i++) { const a = i / 120 * TAU, hx = 16 * Math.sin(a) ** 3, hy = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a), r = 0.86 * g; l.push([x, y, z, hx * r, hy * r, tussen(-0.4, 0.4), new THREE.Color('#ff4d6a'), 4, 0, tussen(1.8, 2.2), 0.46, 1.5]); } }
    else if (soort === 'ster') { for (let p = 0; p < 10; p++) { const a = Math.PI / 2 + p * Math.PI / 5, b = a + Math.PI / 5, ra = p % 2 ? 6 : 14, rb = p % 2 ? 14 : 6; for (let i = 0; i < 13; i++) { const f = i / 13; l.push([x, y, z, (Math.cos(a) * ra * (1 - f) + Math.cos(b) * rb * f) * g, (Math.sin(a) * ra * (1 - f) + Math.sin(b) * rb * f) * g, tussen(-0.4, 0.4), new THREE.Color('#ffd23f'), 4, 0, tussen(1.8, 2.2), 0.46, 1.5]); } } }
    else { bol(120, 12, A, { leven: 1.3 }); for (let i = 0; i < 150; i++) { const a = tussen(0, TAU), h = tussen(-1, 1), q = Math.sqrt(1 - h * h), r = tussen(3, 8) * g; l.push([x + Math.cos(a) * q * r, y + h * r - 1, z + Math.sin(a) * q * r, tussen(-3, 3), tussen(-3, 3), tussen(-3, 3), new THREE.Color('#fff6d0'), 5, tussen(0.7, 1.7), tussen(0.12, 0.3), 0.5, 3]); } }
    bol(1, 0, new THREE.Color('#ffffff'), { leven: 0.25, maat: 4 }); if (o.korrel) for (const q of l) q[10] *= o.korrel; this.zet(l); this.licht.color.copy(A); this.licht.position.set(x, y, z + 6); this.flits = 1; if (!o.stil) geluid.fx('vuurwerk', { min: 0.1, v: o.v ?? 0.9 });
  }
  salvo(n, o = {}) { for (let i = 0; i < n; i++) this.wacht.push([this.t + i * (o.tussen ?? 0.14), () => this.pijl({ x: (i - (n - 1) / 2) * (o.breed ?? 26) / Math.max(1, n - 1), y: tussen(o.laag ?? 12, o.hoog ?? 17), ...o.pijl, stil: i % 2 === 1 })]); }
  update(dt) { this.t += dt; this.u.nu.value = this.t; this.flits = (this.flits || 0) * Math.exp(-dt * 5); this.licht.intensity = this.flits * 260; if (this.wacht.length) { const nu = this.wacht.filter((q) => q[0] <= this.t); if (nu.length) { this.wacht = this.wacht.filter((q) => q[0] > this.t); for (const q of nu) q[1](); } } }
}
