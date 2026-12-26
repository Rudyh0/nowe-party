// Echt vuurwerk: pijlen die met een staart omhoog gaan en in allerlei vormen openspatten.
// Alles beweegt op de videokaart: per pijl worden de vonken één keer klaargezet, daarna hoeft er niets meer verstuurd te worden.
import { THREE, lampUniform, kies, tussen, TAU, doek } from '../gedeeld/hulp.js';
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
  constructor(scene, max = 11000) {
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
  // Alleen de staart omhoog, van de grond naar (x, y, z) in o.duur seconden
  stijg({ x, y, z, duur, dx = 0, y0 = 0, kleur = '#ffd98a' }) { const l = [], w = new THREE.Color(kleur); for (let i = 0; i < 46; i++) { const f = i / 46, e = 1 - (1 - f) ** 1.7; l.push([x - dx * (1 - e) + tussen(-0.05, 0.05), y0 + (y - y0) * e, z, tussen(-0.5, 0.5), tussen(-1.6, -0.2), tussen(-0.5, 0.5), w, 3, f * duur, tussen(0.35, 0.75), tussen(0.18, 0.34), 2]); } this.zet(l); }
  // Fontein van vonken vanaf de vloer, recht omhoog
  fontein({ x, y = 0.2, z, hoog = 13, n = 34, kleur = ['#ffd86a', '#fff6d0'], schuin = 0 }) { const k = kleur.map((q) => new THREE.Color(q)), l = []; for (let i = 0; i < n; i++) { const v = hoog * tussen(0.55, 1); l.push([x, y, z, tussen(-0.8, 0.8) + schuin * v, v, tussen(-0.8, 0.8), k[i % k.length], 9, tussen(0, 0.09), tussen(0.55, 1.05), tussen(0.16, 0.34), 1.5]); } this.zet(l); }
  pijl(o = {}) {
    const x = o.x ?? tussen(-15, 15), z = o.z ?? tussen(-24, -12), y0 = o.grond ?? 0, y = o.y ?? tussen(11, 19), t = o.duur ?? tussen(0.75, 1.1), dx = tussen(-1.4, 1.4); this.stijg({ x: x + dx, dx, y, z, y0, duur: t }); if (!o.stil) geluid.fx('zwiep', { min: 0.12, v: 0.5 }); this.wacht.push([this.t + t, () => this.knal({ ...o, x: x + dx, y, z })]);
  }
  knal(o = {}) {
    const { x = 0, y = 14, z = -16 } = o, k = o.kleur || kies(KLEUREN), A = new THREE.Color(k[0]), B = new THREE.Color(k[1]), soort = o.soort || kies(['bol', 'bol', 'ring', 'wilg', 'palm', 'dubbel', 'hart', 'ster', 'knetter']), l = [], g = o.maat ?? tussen(1.0, 1.45), bol = (n, v, kl, d = {}) => { for (let i = 0; i < n; i++) { const h = 1 - 2 * (i + 0.5) / n, q = Math.sqrt(1 - h * h), a = i * 2.39996, r = v * g * tussen(0.9, 1.06); l.push([x, y, z, Math.cos(a) * q * r, h * r, Math.sin(a) * q * r, kl, d.zw ?? 7, d.wacht ?? 0, (d.leven ?? 1.9) * tussen(0.8, 1.1), (d.maat ?? 0.6) * tussen(0.8, 1.2), d.wrijf ?? 1.5]); } };
    if (soort === 'bol') { bol(190, 13, A); bol(70, 7, B, { maat: 0.34 }); }
    else if (soort === 'dubbel') { bol(150, 14, A); bol(110, 7.5, new THREE.Color(kies(KLEUREN)[0]), { leven: 2.2 }); }
    else if (soort === 'ring') { const q1 = tussen(0, TAU), q2 = tussen(-0.8, 0.8); for (let i = 0; i < 110; i++) { const a = i / 110 * TAU, r = 13 * g, u = Math.cos(a) * r, v = Math.sin(a) * r; l.push([x, y, z, u * Math.cos(q1), v * Math.cos(q2) + u * 0.2, v * Math.sin(q2) + u * Math.sin(q1) * 0.4, A, 6, 0, tussen(1.6, 2), 0.44, 1.5]); } bol(60, 5, B, { maat: 0.34 }); }
    else if (soort === 'wilg') bol(230, 11, new THREE.Color('#ffd27a'), { zw: 11, leven: 3.4, maat: 0.5, wrijf: 1.9 });
    else if (soort === 'palm') { for (let t = 0; t < 13; t++) { const a = t / 13 * TAU, op = tussen(0.25, 0.95), r = 13 * g; for (let i = 0; i < 16; i++) { const f = 0.45 + i / 16 * 0.55; l.push([x, y, z, Math.cos(a) * r * f * Math.sqrt(1 - op * op * 0.6), op * r * f, Math.sin(a) * r * f * Math.sqrt(1 - op * op * 0.6), i > 11 ? B : A, 10, 0, 1.5 + f * 0.9, 0.3 + f * 0.24, 1.6]); } } }
    else if (soort === 'hart') { for (let i = 0; i < 120; i++) { const a = i / 120 * TAU, hx = 16 * Math.sin(a) ** 3, hy = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a), r = 0.86 * g; l.push([x, y, z, hx * r, hy * r, tussen(-0.4, 0.4), new THREE.Color('#ff4d6a'), 4, 0, tussen(1.8, 2.2), 0.46, 1.5]); } }
    else if (soort === 'vorm') { const w = 2.8, C2 = o.kleuren?.map((q) => new THREE.Color(q)); for (const [i, [px, py]] of o.punten.entries()) l.push([x, y, z, px * w + tussen(-0.25, 0.25), py * w + tussen(-0.25, 0.25), tussen(-0.5, 0.5), C2 ? C2[i % C2.length] : A, 0.9, 0, tussen(3.0, 3.6), o.korrels ?? 0.6, w]); }   // letters en figuren die even in de lucht blijven staan
    else if (soort === 'ster') { for (let p = 0; p < 10; p++) { const a = Math.PI / 2 + p * Math.PI / 5, b = a + Math.PI / 5, ra = p % 2 ? 6 : 14, rb = p % 2 ? 14 : 6; for (let i = 0; i < 13; i++) { const f = i / 13; l.push([x, y, z, (Math.cos(a) * ra * (1 - f) + Math.cos(b) * rb * f) * g, (Math.sin(a) * ra * (1 - f) + Math.sin(b) * rb * f) * g, tussen(-0.4, 0.4), new THREE.Color('#ffd23f'), 4, 0, tussen(1.8, 2.2), 0.46, 1.5]); } } }
    else { bol(120, 12, A, { leven: 1.3 }); for (let i = 0; i < 150; i++) { const a = tussen(0, TAU), h = tussen(-1, 1), q = Math.sqrt(1 - h * h), r = tussen(3, 8) * g; l.push([x + Math.cos(a) * q * r, y + h * r - 1, z + Math.sin(a) * q * r, tussen(-3, 3), tussen(-3, 3), tussen(-3, 3), new THREE.Color('#fff6d0'), 5, tussen(0.7, 1.7), tussen(0.12, 0.3), 0.5, 3]); } }
    bol(1, 0, new THREE.Color('#ffffff'), { leven: 0.25, maat: 4 }); if (o.korrel) for (const q of l) q[10] *= o.korrel; this.zet(l); this.licht.color.copy(A); this.licht.position.set(x, y, z + 6); this.flits = 1; if (!o.stil) geluid.fx('vuurwerk', { min: 0.1, v: o.v ?? 0.9 });
  }
  salvo(n, o = {}) { for (let i = 0; i < n; i++) this.wacht.push([this.t + i * (o.tussen ?? 0.14), () => this.pijl({ x: (i - (n - 1) / 2) * (o.breed ?? 26) / Math.max(1, n - 1), y: tussen(o.laag ?? 12, o.hoog ?? 17), ...o.pijl, stil: i % 2 === 1 })]); }
  update(dt) { this.t += dt; this.u.nu.value = this.t; this.flits = (this.flits || 0) * Math.exp(-dt * 5); this.licht.intensity = this.flits * 260; if (this.wacht.length) { const nu = this.wacht.filter((q) => q[0] <= this.t); if (nu.length) { this.wacht = this.wacht.filter((q) => q[0] > this.t); for (const q of nu) q[1](); } } }
}

// Punten die samen een woord vormen, passend binnen breed x hoog. Voor vuurwerk dat een naam schrijft.
export function letterPunten(tekst, breed = 24, hoog = 8, max = 620) {
  const c = doek(1024, 256, (x, w, h) => { let m = 200; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; do x.font = `${m}px Lilita, Impact, sans-serif`; while (x.measureText(tekst).width > w - 40 && (m -= 6) > 40); x.strokeStyle = '#fff'; x.lineWidth = Math.max(5, m * 0.05); x.strokeText(tekst, w / 2, h / 2); }), d = c.getContext('2d').getImageData(0, 0, 1024, 256).data, vol = [];
  let x0 = 1024, x1 = 0, y0 = 256, y1 = 0; for (let y = 0; y < 256; y += 2) for (let x = 0; x < 1024; x += 2) if (d[(y * 1024 + x) * 4 + 3] > 140) { vol.push([x, y]); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } if (!vol.length) return [];
  const s = Math.min(breed / (x1 - x0), hoog / (y1 - y0)), uit = []; let af = Math.sqrt(vol.length * 4 / max) * 1.1; for (let poging = 0; poging < 6; poging++, af *= 1.18) { uit.length = 0; const vak = new Map(), k = (a, b) => a * 4096 + b; for (const [x, y] of vol) { const a = Math.floor(x / af), b = Math.floor(y / af); let vrij = true; for (let i = -1; i < 2 && vrij; i++) for (let j = -1; j < 2; j++) { const q = vak.get(k(a + i, b + j)); if (q && Math.hypot(q[0] - x, q[1] - y) < af) { vrij = false; break; } } if (vrij) { vak.set(k(a, b), [x, y]); uit.push([(x - (x0 + x1) / 2) * s, ((y0 + y1) / 2 - y) * s]); } } if (uit.length <= max) break; } return uit;
}
// Een kroon, voor boven de winnaar
export function kroonPunten(m = 1) { const h = [[-5, -3], [5, -3], [6.4, 3.4], [3.1, 0.4], [0, 5], [-3.1, 0.4], [-6.4, 3.4], [-5, -3]], uit = []; for (let i = 1; i < h.length; i++) { const [a, b] = h[i - 1], [c, d] = h[i], n = Math.round(Math.hypot(c - a, d - b) * 3); for (let j = 0; j < n; j++) uit.push([(a + (c - a) * j / n) * m, (b + (d - b) * j / n) * m]); } for (let i = 0; i < 26; i++) uit.push([(-4.8 + 9.6 * i / 25) * m, -1.9 * m]); for (const [x, y] of [[6.4, 4.4], [0, 6], [-6.4, 4.4]]) for (let i = 0; i < 9; i++) uit.push([(x + Math.cos(i * 0.7) * 0.5) * m, (y + Math.sin(i * 0.7) * 0.5) * m]); return uit; }
