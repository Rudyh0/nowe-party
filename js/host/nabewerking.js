// Afwerking van het hele beeld, na het tekenen van de 3D-wereld: schaduw in hoeken en kieren, zachte achtergrond, gloed rond licht, één kleurtoon en scherpte.
// De wereld wordt getekend op een doek met diepte erbij (`hoofd`). Daarna gaat dat door een paar kleine, goedkope stappen naar het scherm.
// Lichtgevende dingen schrijven een merkje in het doorzichtigheidskanaal (alfa 0), zodat alleen die echt gaan gloeien en sneeuw niet uitbijt.
import { THREE } from '../gedeeld/hulp.js';

const HOEK = 'varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
// Stap 1: wat gloeit er? Lichtgevende delen vol, heel lichte delen een beetje, en overal een vleugje voor zachte overgangen.
const PAK = `varying vec2 vU; uniform sampler2D beeld; uniform vec2 px;
vec3 pak(vec2 u){ vec4 q = texture2D(beeld, u); vec3 k = q.rgb * q.rgb; float l = max(k.r, max(k.g, k.b)), v = l - min(k.r, min(k.g, k.b)); return k * (0.04 + (1.0 - q.a) * 0.8 + smoothstep(0.7, 1.0, l) * 0.45 * v); }
void main(){ vec3 k = pak(vU + px * vec2(-1.0, -1.0)) + pak(vU + px * vec2(1.0, -1.0)) + pak(vU + px * vec2(-1.0, 1.0)) + pak(vU + px * vec2(1.0, 1.0)); gl_FragColor = vec4(k * 0.25, 1.0); }`;
const NEER = `varying vec2 vU; uniform sampler2D beeld; uniform vec2 px;
void main(){ vec3 k = texture2D(beeld, vU).rgb * 4.0; k += texture2D(beeld, vU - px).rgb; k += texture2D(beeld, vU + px).rgb; k += texture2D(beeld, vU + vec2(px.x, -px.y)).rgb; k += texture2D(beeld, vU - vec2(px.x, -px.y)).rgb; gl_FragColor = vec4(k / 8.0, 1.0); }`;
const OP = `varying vec2 vU; uniform sampler2D beeld, vorig; uniform vec2 px; uniform float deel;
void main(){ vec3 k = texture2D(beeld, vU + vec2(-px.x * 2.0, 0.0)).rgb + texture2D(beeld, vU + vec2(px.x * 2.0, 0.0)).rgb + texture2D(beeld, vU + vec2(0.0, px.y * 2.0)).rgb + texture2D(beeld, vU + vec2(0.0, -px.y * 2.0)).rgb;
 k += 2.0 * (texture2D(beeld, vU + vec2(-px.x, px.y)).rgb + texture2D(beeld, vU + px).rgb + texture2D(beeld, vU + vec2(px.x, -px.y)).rgb + texture2D(beeld, vU - px).rgb); gl_FragColor = vec4(k / 12.0 * deel + texture2D(vorig, vU).rgb, 1.0); }`;
// Schaduw op plekken waar weinig licht komt: onder dingen, in hoeken, tussen poppetjes. Uit de diepte van het beeld, op halve grootte.
// Per punt kijken we rondom hoeveel er in de weg zit. r = licht (1 is vrij), g = afstand tot de camera.
const LIN = 'uniform vec2 nf; float lin(float d){ return nf.x * nf.y / (nf.y - (nf.y - nf.x) * d); }';
const HOL = `varying vec2 vU; uniform sampler2D diepte; uniform vec4 vak; uniform vec2 tn, px; uniform float straal, ver; ${LIN}
vec3 P(vec2 u){ u = clamp(u, vec2(0.001), vec2(0.999)); float z = lin(texture2D(diepte, vak.xy + u * vak.zw).r); return vec3((u * 2.0 - 1.0) * tn * z, z); }
void main(){ vec3 p = P(vU); if (p.z > ver) { gl_FragColor = vec4(1.0, p.z, 0.0, 1.0); return; }
 vec3 l = p - P(vU - vec2(px.x, 0.0)), r = P(vU + vec2(px.x, 0.0)) - p, o = p - P(vU - vec2(0.0, px.y)), b = P(vU + vec2(0.0, px.y)) - p; vec2 e = step(vU, px * 1.5) + step(1.0 - px * 1.5, vU); if (e.x > 0.5) l = r = vU.x < 0.5 ? r : l; if (e.y > 0.5) o = b = vU.y < 0.5 ? b : o; vec3 n = normalize(cross(abs(l.z) < abs(r.z) ? l : r, abs(o.z) < abs(b.z) ? o : b)); if (n.z > 0.0) n = -n;
 float S = straal + 0.014 * p.z; vec2 R = S * 0.5 / (tn * p.z); float m = min(1.0, 0.16 / R.y); R *= m; S *= m; float a = 0.0, h = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2832;
 for (int i = 0; i < 10; i++) { float f = pow((float(i) + 0.6) / 10.0, 1.35), w = h + float(i) * 2.39996; vec3 v = P(vU + vec2(cos(w), sin(w)) * R * f) - p; float d = dot(v, v), k = max(0.0, 1.0 - d / (S * S)); a += k * k * max(0.0, dot(v, n) - 0.004 * p.z) / (sqrt(d) + 0.02); }
 a = 1.0 - a * 0.52; a = clamp(a * (0.45 + 0.55 * a), 0.0, 1.0); gl_FragColor = vec4(mix(a, 1.0, smoothstep(ver * 0.55, ver, p.z)), p.z, 0.0, 1.0); }`;
// Korrel eruit halen zonder over de randen van voorwerpen heen te vegen.
const GLAD = `varying vec2 vU; uniform sampler2D beeld; uniform vec2 px;
void main(){ vec2 c = texture2D(beeld, vU).rg; float s = c.r * 0.26, w = 0.26; for (int i = 1; i <= 3; i++) { float g = exp(-0.16 * float(i * i)) * 0.26; for (int k = -1; k <= 1; k += 2) { vec2 q = texture2D(beeld, vU + px * float(i * k)).rg; float x = g * exp(-abs(q.g - c.g) / (0.012 * c.g + 0.01)); s += q.r * x; w += x; } } gl_FragColor = vec4(s / w, c.g, 0.0, 1.0); }`;
// Glimmende vloeren: voor elk punt op zo'n vloer volgen we de weerkaatste kijklijn door het beeld tot hij iets raakt.
// vlak = [hoogte, kracht, ruwheid, vlekken], maat = [x0, x1, z0, z1]; een ronde vloer heeft x1 < x0: dan is het [x + straal, x - straal, ...].
const GLIM = `varying vec2 vU; uniform sampler2D beeld, diepte; uniform vec4 vak, vlak[4], maat[4]; uniform vec2 tn, px; uniform vec3 plek, bx, by, bz; uniform float lengte; uniform int aantal; ${LIN}
vec3 P(vec2 u){ float z = lin(texture2D(diepte, vak.xy + u * vak.zw).r); return vec3((u * 2.0 - 1.0) * tn * z, z); }
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float n1(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + 1.0), f.x), f.y); }
void main(){ gl_FragColor = vec4(0.0); vec3 p = P(vU); vec3 w = plek + vec3(dot(bx, p), dot(by, p), dot(bz, p)); float kr = 0.0, ru = 0.0;
 for (int i = 0; i < 4; i++) { if (i >= aantal) break; vec4 v = vlak[i], m = maat[i]; if (abs(w.y - v.x) > 0.012 + 0.0016 * p.z) continue; bool in_ = m.y > m.x ? (w.x > m.x && w.x < m.y && w.z > m.z && w.z < m.w) : length((w.xz - vec2(m.x + m.y, m.z + m.w) * 0.5) / ((m.xz - m.yw) * 0.5)) < 1.0; if (!in_) continue; kr = v.y; ru = v.z; if (v.w > 0.0) kr *= mix(1.0, smoothstep(0.42, 0.66, n1(w.xz * 0.45) * 0.65 + n1(w.xz * 1.3) * 0.35), v.w); break; }
 if (kr <= 0.004) return; vec3 d = normalize(p); float cs = clamp(-dot(d, by), 0.0, 1.0), F = kr * (0.30 + 0.70 * pow(1.0 - cs, 3.0)); float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))), j2 = fract(j * 7.31 + 0.37); vec3 r = normalize(d - 2.0 * dot(d, by) * by + (vec3(j, j2, fract(j * 3.7)) - 0.5) * ru); if (dot(r, by) < 0.02) r = normalize(r + by * 0.05);
 float a = 0.02 + 0.002 * p.z, b = a; vec2 u; bool raak = false; for (int i = 1; i <= 22; i++) { float f = (float(i) + j * 0.9) / 23.0; b = 0.03 + lengte * f * f; vec3 q = p + r * b; if (q.z < nf.x) break; u = q.xy / (tn * q.z) * 0.5 + 0.5; if (u.x < 0.0 || u.x > 1.0 || u.y < 0.0 || u.y > 1.0) break; float dz = q.z - lin(texture2D(diepte, vak.xy + u * vak.zw).r); if (dz > 0.0) { if (dz < (b - a) * 1.6 + 0.35) { raak = true; break; } } a = b; }
 if (!raak) return; for (int i = 0; i < 5; i++) { float m = (a + b) * 0.5; vec3 q = p + r * m; vec2 k = q.xy / (tn * q.z) * 0.5 + 0.5; if (q.z > lin(texture2D(diepte, vak.xy + k * vak.zw).r)) { b = m; u = k; } else a = m; }
 vec2 e = smoothstep(vec2(0.0), vec2(0.08), u) * smoothstep(vec2(0.0), vec2(0.08), 1.0 - u); F *= e.x * e.y * (1.0 - smoothstep(0.55, 1.0, b / lengte)); gl_FragColor = vec4(texture2D(beeld, vak.xy + u * vak.zw).rgb * F, F); }`;
const VEEG = `varying vec2 vU; uniform sampler2D beeld; uniform vec2 px; void main(){ vec4 k = texture2D(beeld, vU) * 0.30; k += (texture2D(beeld, vU + px * 1.4) + texture2D(beeld, vU - px * 1.4)) * 0.22; k += (texture2D(beeld, vU + px * 3.2) + texture2D(beeld, vU - px * 3.2)) * 0.13; gl_FragColor = k; }`;
// Onscherpte ver achter het onderwerp, zoals bij een echte camera. a = hoe onscherp.
const VAAG = `varying vec2 vU; uniform sampler2D beeld, hol; uniform vec2 px, scherp; uniform float maat;
float o(vec2 u){ return smoothstep(scherp.x, scherp.y, texture2D(hol, u).g); }
void main(){ float c = o(vU); vec3 k = texture2D(beeld, vU).rgb; float w = 1.0; if (c > 0.01) { float h = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2832; for (int i = 0; i < 14; i++) { float f = sqrt((float(i) + 0.5) / 14.0), a = h + float(i) * 2.39996; vec2 u = vU + vec2(cos(a), sin(a)) * f * maat * c * px; float q = o(u); q = q > f * c * 0.6 ? 1.0 : 0.02; vec3 b = texture2D(beeld, u).rgb; q *= 1.0 + 2.0 * smoothstep(0.75, 1.0, max(b.r, max(b.g, b.b))); k += b * q; w += q; } } gl_FragColor = vec4(k / w, c); }`;
// Laatste stap: gloed erbij, warme lichten en koelere schaduwen, iets meer diepte, donkerder hoeken en ruis tegen kleurbanden.
// zw: de luchtzwaai (zie luchtzwaai.js): x overbelichting, y kleurranden, z wit, w lucht. zb: hoe lang het beeld verticaal uitveegt.
const EIND = `varying vec2 vU; uniform sampler2D beeld, gloed, hol, vaag, diepte, glim; uniform vec2 px, px2; uniform float sterk, rand, tijd, verh, zb, zt, holS, vaagS, fijn, glimS; uniform vec3 warm, koel, l1, l2, holK; uniform vec4 zw; ${LIN}
// De omgevingsschaduw is op halve grootte gemaakt: hier kiest elk punt de buren die op dezelfde diepte liggen.
float holte(){ float z = lin(texture2D(diepte, vU).r), s = 0.0, w = 0.0; for (int i = 0; i < 4; i++) { vec2 q = texture2D(hol, vU + px2 * (vec2(float(i % 2), float(i / 2)) - 0.5)).rg; float x = 1.0 / (0.002 + abs(q.g - z) / z); s += q.r * x; w += x; } return s / w; }
float r(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + tijd) * 43758.5453); }
float n1(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); vec4 h = fract(sin(vec4(dot(i, vec2(127.1, 311.7)), dot(i + vec2(1, 0), vec2(127.1, 311.7)), dot(i + vec2(0, 1), vec2(127.1, 311.7)), dot(i + 1.0, vec2(127.1, 311.7)))) * 43758.5453); return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y); }
vec3 zwaai(){ vec3 s = vec3(0.0); for (int i = 0; i < 9; i++) { float f = (float(i) / 8.0 - 0.5) * zb; s += vec3(texture2D(beeld, vU + vec2(0.0, f + zw.y)).r, texture2D(beeld, vU + vec2(0.0, f)).g, texture2D(beeld, vU + vec2(0.0, f - zw.y * 0.7)).b); } s /= 9.0;
 vec3 h = 1.0 - exp(-mix(s, vec3(dot(s, vec3(0.3, 0.55, 0.15))), 0.45) * (1.0 + 1.25 * zw.x)); h = vec3(smoothstep(0.08, 0.62, h.r), smoothstep(0.24, 0.9, h.g) * 0.97, smoothstep(0.42, 1.0, h.b) * 0.9); s = mix(s, h, smoothstep(0.0, 0.62, zw.x) * 0.92);
 vec2 p = vec2(vU.x * verh * 0.8 + zt * 0.35, vU.y * 2.6); float w = n1(p * 1.7) * 0.55 + n1(p * 3.9 + 7.0) * 0.28 + n1(p * 8.1 + 3.0) * 0.17; vec3 l = mix(l2, l1, smoothstep(-0.1, 1.05, vU.y + 0.18 * (vU.x - 0.5))); l = mix(l, l + vec3(0.30, 0.28, 0.26) * (1.0 - l), smoothstep(0.46, 0.82, w) * 0.75); s = mix(s, l, zw.w); return mix(s, vec3(0.985, 0.972, 0.945), zw.z); }
void main(){ vec4 b0 = texture2D(beeld, vU); vec3 k = b0.rgb;
 if (zw.x + zw.y + zw.z + zw.w > 0.001) k = zwaai(); else {
  if (fijn > 0.0) { vec3 n = texture2D(beeld, vU + vec2(px.x, 0.0)).rgb, z = texture2D(beeld, vU - vec2(px.x, 0.0)).rgb, o = texture2D(beeld, vU + vec2(0.0, px.y)).rgb, w = texture2D(beeld, vU - vec2(0.0, px.y)).rgb; k = clamp(k + (k * 4.0 - n - z - o - w) * 0.25 * fijn, min(k, min(min(n, z), min(o, w))), max(k, max(max(n, z), max(o, w)))); }
  if (holS > 0.0) { float a = holte(); vec3 m = min(k * k, 0.85), q = a / (1.0 - m * 0.8 * (1.0 - a)); k *= mix(vec3(1.0), holK + (1.0 - holK) * q, holS * b0.a); }   // lichte dingen kaatsen zelf ook licht: sneeuw wordt in een hoek dus minder donker dan een zwarte jas
  if (glimS > 0.0) { vec4 q = texture2D(glim, vU); k = k * (1.0 - q.a) + q.rgb; }
  if (vaagS > 0.0) { vec4 v = texture2D(vaag, vU); k = mix(k, v.rgb, smoothstep(0.02, 0.35, v.a)); } }
 vec3 g = max(texture2D(gloed, vU).rgb, 0.0) * sterk; float l = dot(k, vec3(0.3, 0.55, 0.15)); g *= 1.0 - 0.55 * l; k = 1.0 - (1.0 - k) * (1.0 - min(g, 0.9));
 l = dot(k, vec3(0.3, 0.55, 0.15)); k = mix(k, k * k * (3.0 - 2.0 * k), 0.36 * (1.0 - smoothstep(0.62, 0.95, l))); l = dot(k, vec3(0.3, 0.55, 0.15)); k = mix(vec3(l), k, 1.06);
 k += koel * (1.0 - l) * (1.0 - l); k *= mix(vec3(1.0), warm, smoothstep(0.25, 0.7, l) * (1.0 - 0.6 * smoothstep(0.8, 1.0, l)));
 vec2 p = (vU - 0.5) * vec2(mix(1.0, verh, 0.5), 1.0); float d = smoothstep(0.42, 1.12, length(p)); k = mix(k, k * vec3(0.50, 0.42, 0.60), d * rand);
 k += (r(gl_FragCoord.xy) - 0.5) / 255.0; gl_FragColor = vec4(k, 1.0); }`;

export class Nabewerking {
  constructor(r) {
    this.r = r; this.scene = new THREE.Scene(); this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2)); this.vlak = new THREE.Mesh(g); this.vlak.frustumCulled = false; this.scene.add(this.vlak);
    const m = (f, u) => new THREE.ShaderMaterial({ vertexShader: HOEK, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.NoBlending }), v = (x = null) => ({ value: x });
    this.pak = m(PAK, { beeld: v(), px: v(new THREE.Vector2()) }); this.neer = m(NEER, { beeld: v(), px: v(new THREE.Vector2()) }); this.op = m(OP, { beeld: v(), vorig: v(), px: v(new THREE.Vector2()), deel: v(1) }); this.hol = m(HOL, { diepte: v(), vak: v(new THREE.Vector4(0, 0, 1, 1)), tn: v(new THREE.Vector2()), px: v(new THREE.Vector2()), nf: v(new THREE.Vector2()), straal: v(0.6), ver: v(60) }); this.glad = m(GLAD, { beeld: v(), px: v(new THREE.Vector2()) }); const v4 = () => [0, 1, 2, 3].map(() => new THREE.Vector4()), v3 = () => v(new THREE.Vector3()); this.glim = m(GLIM, { beeld: v(), diepte: v(), vak: v(new THREE.Vector4(0, 0, 1, 1)), vlak: v(v4()), maat: v(v4()), tn: v(new THREE.Vector2()), px: v(new THREE.Vector2()), nf: v(new THREE.Vector2()), plek: v3(), bx: v3(), by: v3(), bz: v3(), lengte: v(9), aantal: v(0) }); this.veeg = m(VEEG, { beeld: v(), px: v(new THREE.Vector2()) }); this.vaag = m(VAAG, { beeld: v(), hol: v(), px: v(new THREE.Vector2()), scherp: v(new THREE.Vector2()), maat: v(7) });
    this.eind = m(EIND, { hol: v(), vaag: v(), diepte: v(), px: v(new THREE.Vector2()), px2: v(new THREE.Vector2()), nf: v(new THREE.Vector2()), holS: v(0), vaagS: v(0), fijn: v(0), glim: v(), glimS: v(0), holK: v(new THREE.Color(0.30, 0.22, 0.40)), beeld: v(), gloed: v(), sterk: v(1), rand: v(0.5), tijd: v(0), zw: v(new THREE.Vector4()), zb: v(0), zt: v(0), l1: v(new THREE.Color('#3f63a8')), l2: v(new THREE.Color('#a9bfe0')), verh: v(1.78), warm: v(new THREE.Vector3(1.03, 1.0, 0.95)), koel: v(new THREE.Vector3(0.012, 0.0, 0.03)) });
    this.d = []; this.hoofd = null; this.B = this.H = 0; this.perPunt = 4;
  }
  // Het doek waar de wereld op getekend wordt. Met deze twee instellingen krijgt het precies dezelfde kleuren als het scherm zelf.
  doel() { const M = this.r.getDrawingBufferSize(this._m ??= new THREE.Vector2()); this.maat(M.x, M.y); return this.hoofd; }
  canvas() { const M = this.r.getDrawingBufferSize(this._m ??= new THREE.Vector2()); return { width: M.x, height: M.y }; }
  maat(B, H) {
    if (B === this.B && H === this.H && this.perPunt === this._pp) return; this.weg(); this._pp = this.perPunt; this.B = B; this.H = H; const T = (b, h, o) => { const t = new THREE.WebGLRenderTarget(b, h, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...o }); this.d.push(t); return t; }, half = { type: THREE.HalfFloatType };
    const dt = new THREE.DepthTexture(B, H, THREE.UnsignedIntType); this.hoofd = T(B, H, { depthBuffer: true, depthTexture: dt, samples: Math.min(this.perPunt, this.r.capabilities.maxSamples), colorSpace: THREE.SRGBColorSpace, internalFormat: 'RGBA8' }); this.hoofd.isXRRenderTarget = true;
    const b2 = Math.ceil(B / 2), h2 = Math.ceil(H / 2), rg = { ...half, format: THREE.RGFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }; this.h1 = T(b2, h2, rg); this.h2 = T(b2, h2, rg); this.v1 = T(b2, h2); this.g1 = T(b2, h2); this.g2 = T(b2, h2);
    let b = Math.ceil(B / 4), h = Math.ceil(H / 4); const n = H > 1500 ? 6 : 5; this.trap = []; this.terug = []; for (let i = 0; i < n; i++) { this.trap.push(T(b, h, half)); if (i < n - 1) this.terug.push(T(b, h, half)); b = Math.max(4, b >> 1); h = Math.max(4, h >> 1); }
  }
  stap(m, uit) { this.vlak.material = m; this.r.setRenderTarget(uit); this.r.render(this.scene, this.cam); }
  // vakken: [{ cam, x, y, w, h }] in delen van het beeld, vanaf linksonder. Bij een gedeeld scherm krijgt elk vak zijn eigen camera.
  holtes(vakken, o) {
    const u = this.hol.uniforms, r = this.r, H1 = this.h1, H2 = this.h2; u.diepte.value = this.hoofd.depthTexture; u.straal.value = o.holStraal ?? 0.62; H1.scissorTest = vakken.length > 1;
    for (const v of vakken) { const c = v.cam, t = Math.tan(c.fov * Math.PI / 360) / c.zoom; u.nf.value.set(c.near, c.far); u.tn.value.set(t * c.aspect, t); u.vak.value.set(v.x, v.y, v.w, v.h); u.px.value.set(1.5 / (this.B * v.w), 1.5 / (this.H * v.h)); u.ver.value = o.holVer ?? Math.min(70, c.far); const q = [Math.round(v.x * H1.width), Math.round(v.y * H1.height), Math.round(v.w * H1.width), Math.round(v.h * H1.height)]; H1.viewport.set(...q); H1.scissor.set(...q); this.stap(this.hol, H1); }
    const g = this.glad.uniforms; g.beeld.value = H1.texture; g.px.value.set(1 / H1.width, 0); this.stap(this.glad, H2); H1.scissorTest = false; H1.viewport.set(0, 0, H1.width, H1.height); g.beeld.value = H2.texture; g.px.value.set(0, 1 / H1.height); this.stap(this.glad, H1); return r;
  }
  // vloeren: [{ y, vak: [x0, x1, z0, z1] of rond: [x, z, straal], kracht, ruw, vlek }]
  spiegels(vakken, vloeren, o) {
    const u = this.glim.uniforms, G = this.g1; u.beeld.value = this.kopie; u.diepte.value = this.hoofd.depthTexture; u.lengte.value = o.spiegelVer ?? 9; u.aantal.value = Math.min(4, vloeren.length); vloeren.slice(0, 4).forEach((f, i) => { u.vlak.value[i].set(f.y, f.kracht ?? 0.4, f.ruw ?? 0.03, f.vlek ?? 0); if (f.rond) { const [x, z, s] = f.rond; u.maat.value[i].set(x + s, x - s, z + s, z - s); } else u.maat.value[i].set(...f.vak); });
    G.scissorTest = vakken.length > 1; for (const v of vakken) { const c = v.cam, e = c.matrixWorld.elements, t = Math.tan(c.fov * Math.PI / 360) / c.zoom; u.nf.value.set(c.near, c.far); u.tn.value.set(t * c.aspect, t); u.vak.value.set(v.x, v.y, v.w, v.h); u.plek.value.set(e[12], e[13], e[14]); u.bx.value.set(e[0], e[4], -e[8]); u.by.value.set(e[1], e[5], -e[9]); u.bz.value.set(e[2], e[6], -e[10]); const q = [Math.round(v.x * G.width), Math.round(v.y * G.height), Math.round(v.w * G.width), Math.round(v.h * G.height)]; G.viewport.set(...q); G.scissor.set(...q); this.stap(this.glim, G); }
    G.scissorTest = false; G.viewport.set(0, 0, G.width, G.height); const w = this.veeg.uniforms; w.beeld.value = G.texture; w.px.value.set(1 / G.width, 0); this.stap(this.veeg, this.g2); w.beeld.value = this.g2.texture; w.px.value.set(0, 1 / G.height); this.stap(this.veeg, G);
  }
  // o: { rand, sterk, warm, koel, hol, holStraal, scherpte: [begin, vol] (afstanden waartussen de achtergrond onscherp wordt) }
  doe(o = {}) {
    const r = this.r, auto = r.autoClear, sch = r.shadowMap.autoUpdate, M = this._m; r.autoClear = false; r.shadowMap.autoUpdate = false; r.setScissorTest(false); r.setViewport(0, 0, M.x / r.getPixelRatio(), M.y / r.getPixelRatio()); this.kopie = this.hoofd.texture;
    { const u = this.eind.uniforms, c = o.vakken[0].cam, hol = !o.zuinig && (o.hol ?? 1) > 0, vg = hol && o.scherpte && !o.zwaai; u.holS.value = hol ? o.hol ?? 1 : 0; u.vaagS.value = vg ? 1 : 0; u.fijn.value = o.zuinig ? 0.35 : 0.45; u.px.value.set(1 / this.B, 1 / this.H); u.px2.value.set(1 / this.h1.width, 1 / this.h1.height); u.nf.value.set(c.near, c.far); u.diepte.value = this.hoofd.depthTexture; if (o.holKleur) u.holK.value.set(...o.holKleur); else u.holK.value.setRGB(0.30, 0.22, 0.40);
      const sp = !o.zuinig && !o.zwaai && o.spiegel?.length; u.glimS.value = sp ? 1 : 0; if (sp) { this.spiegels(o.vakken, o.spiegel, o); u.glim.value = this.g1.texture; }
      if (hol) { this.holtes(o.vakken, o); u.hol.value = this.h1.texture; } if (vg) { const w = this.vaag.uniforms; w.beeld.value = this.kopie; w.hol.value = this.h1.texture; w.px.value.set(1 / this.B, 1 / this.H); w.scherp.value.set(...o.scherpte); w.maat.value = this.H / 1080 * (o.vaagMaat ?? 9); this.stap(this.vaag, this.v1); u.vaag.value = this.v1.texture; } }
    const T = this.trap, u = this.eind.uniforms; let bron = T[0]; if (!o.zuinig) { this.pak.uniforms.beeld.value = this.kopie; this.pak.uniforms.px.value.set(1 / M.x, 1 / M.y); this.stap(this.pak, T[0]);
    for (let i = 1; i < T.length; i++) { this.neer.uniforms.beeld.value = T[i - 1].texture; this.neer.uniforms.px.value.set(0.5 / T[i].width, 0.5 / T[i].height); this.stap(this.neer, T[i]); }
    bron = T.at(-1); for (let i = T.length - 2; i >= 0; i--) { const u = this.op.uniforms; u.beeld.value = bron.texture; u.vorig.value = T[i].texture; u.px.value.set(0.5 / bron.width, 0.5 / bron.height); u.deel.value = 0.9; this.stap(this.op, this.terug[i]); bron = this.terug[i]; } }
    { const z = o.zwaai; if (z) { u.zw.value.set(z.belicht, z.rand, z.wit, z.lucht); u.zb.value = z.veeg; u.zt.value = z.t; u.l1.value.copy(z.boven); u.l2.value.copy(z.onder); } else u.zw.value.set(0, 0, 0, 0); } u.beeld.value = this.kopie; u.gloed.value = bron.texture; u.sterk.value = o.zuinig ? 0 : (o.sterk ?? 0.5) * (T.length > 5 ? 0.87 : 1);   // op 4K een trapje meer, dus even breed; even sterk door dit getal
     u.rand.value = o.rand ?? 0.55; u.verh.value = M.x / M.y; u.tijd.value = (u.tijd.value + 0.37) % 10; if (o.warm) u.warm.value.set(...o.warm); else u.warm.value.set(1.03, 1.0, 0.95); if (o.koel) u.koel.value.set(...o.koel); else u.koel.value.set(0.012, 0.0, 0.03);
    this.stap(this.eind, null); r.autoClear = auto; r.shadowMap.autoUpdate = sch;
  }
  // Eén proefbeeld bij het starten: een grijs vlak moet als grijs op het scherm komen. Weigert een videokaart een van de effecten, dan gaan die uit in plaats van dat het beeld zwart blijft.
  // Is het op deze computer al eens goed gegaan, dan hoeft het niet nog eens: de shaders worden dan op de achtergrond vertaald.
  keur(computer) {
    const wie = `${computer}|${navigator.userAgent}`; try { if (localStorage.getItem('nowe-keur') === wie) { this.vertaal(); return; } } catch { /* geen opslag */ }
    const r = this.r, gl = r.getContext(), s = new THREE.Scene(), c = new THREE.PerspectiveCamera(50, 1.78, 0.5, 100), v = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshBasicMaterial({ color: '#9a9a9a', toneMapped: false })); v.position.z = -8; s.add(v); c.updateMatrixWorld(); const px = new Uint8Array(4);
    const goed = (zuinig) => { const d = this.doel(); d.viewport.set(0, 0, d.width, d.height); d.scissorTest = false; r.setRenderTarget(d); r.render(s, c); this.doe({ zuinig, vakken: [{ cam: c, x: 0, y: 0, w: 1, h: 1 }], scherpte: zuinig ? null : [3, 6], spiegel: [{ y: -2, vak: [-9, 9, -9, 9] }] }); gl.readPixels(d.width >> 1, d.height >> 1, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return px[0] > 60 && px[1] > 60 && px[2] > 60 && px[0] < 240; };
    try { this.sober = !goed(false); this.direct = this.sober && !goed(true); } catch (e) { console.warn('Nabewerking uit:', e); this.direct = true; }
    if (this.sober || this.direct) console.warn(this.direct ? 'Deze videokaart kan de nabewerking niet aan: het beeld gaat rechtstreeks naar het scherm.' : 'Deze videokaart kan niet alle effecten aan: die staan uit.'); v.geometry.dispose(); v.material.dispose(); r.setRenderTarget(null); try { if (this.sober || this.direct) localStorage.removeItem('nowe-keur'); else localStorage.setItem('nowe-keur', wie); } catch { /* geen opslag */ }
  }
  vertaal() { const r = this.r, d = this.doel(); for (const m of [this.pak, this.neer, this.op, this.hol, this.glad, this.glim, this.veeg, this.vaag, this.eind]) { this.vlak.material = m; r.setRenderTarget(m === this.eind ? null : this.h1); r.compile(this.scene, this.cam); } r.setRenderTarget(null); return d; }
  weg() { this.hoofd?.depthTexture?.dispose(); for (const t of this.d) t.dispose(); this.d = []; this.hoofd = null; this.B = 0; }
}
