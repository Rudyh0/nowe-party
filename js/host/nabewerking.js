// Afwerking van het hele beeld, na het tekenen van de 3D-wereld: zachte gloed rond licht, één kleurtoon en een rustig randje.
// De wereld wordt gewoon op het scherm getekend. Daarna gaat er één kopie door een paar kleine, goedkope stappen.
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
// Laatste stap: gloed erbij, warme lichten en koelere schaduwen, iets meer diepte, donkerder hoeken en ruis tegen kleurbanden.
const EIND = `varying vec2 vU; uniform sampler2D beeld, gloed; uniform float sterk, rand, tijd, verh; uniform vec3 warm, koel;
float r(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + tijd) * 43758.5453); }
void main(){ vec3 k = texture2D(beeld, vU).rgb; vec3 g = max(texture2D(gloed, vU).rgb, 0.0) * sterk; float l = dot(k, vec3(0.3, 0.55, 0.15)); g *= 1.0 - 0.55 * l; k = 1.0 - (1.0 - k) * (1.0 - min(g, 0.9));
 l = dot(k, vec3(0.3, 0.55, 0.15)); k = mix(k, k * k * (3.0 - 2.0 * k), 0.36 * (1.0 - smoothstep(0.62, 0.95, l))); l = dot(k, vec3(0.3, 0.55, 0.15)); k = mix(vec3(l), k, 1.06);
 k += koel * (1.0 - l) * (1.0 - l); k *= mix(vec3(1.0), warm, smoothstep(0.25, 0.7, l) * (1.0 - 0.6 * smoothstep(0.8, 1.0, l)));
 vec2 p = (vU - 0.5) * vec2(mix(1.0, verh, 0.5), 1.0); float d = smoothstep(0.42, 1.12, length(p)); k = mix(k, k * vec3(0.50, 0.42, 0.60), d * rand);
 k += (r(gl_FragCoord.xy) - 0.5) / 255.0; gl_FragColor = vec4(k, 1.0); }`;

export class Nabewerking {
  constructor(r) {
    this.r = r; this.scene = new THREE.Scene(); this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2)); this.vlak = new THREE.Mesh(g); this.vlak.frustumCulled = false; this.scene.add(this.vlak);
    const m = (f, u) => new THREE.ShaderMaterial({ vertexShader: HOEK, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.NoBlending }), v = (x = null) => ({ value: x });
    this.pak = m(PAK, { beeld: v(), px: v(new THREE.Vector2()) }); this.neer = m(NEER, { beeld: v(), px: v(new THREE.Vector2()) }); this.op = m(OP, { beeld: v(), vorig: v(), px: v(new THREE.Vector2()), deel: v(1) }); this.eind = m(EIND, { beeld: v(), gloed: v(), sterk: v(1), rand: v(0.5), tijd: v(0), verh: v(1.78), warm: v(new THREE.Vector3(1.03, 1.0, 0.95)), koel: v(new THREE.Vector3(0.012, 0.0, 0.03)) });
    this.d = []; this.kopie = null; this.B = this.H = 0;
  }
  maat(B, H) {
    if (B === this.B && H === this.H) return; this.B = B; this.H = H; this.kopie?.dispose(); for (const t of this.d) t.dispose(); this.kopie = new THREE.FramebufferTexture(B, H); this.kopie.minFilter = this.kopie.magFilter = THREE.LinearFilter; this.kopie.generateMipmaps = false;
    this.d = []; let b = Math.ceil(B / 4), h = Math.ceil(H / 4); const n = 5, maak = () => { const t = new THREE.WebGLRenderTarget(b, h, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); this.d.push(t); return t; }; this.trap = []; this.terug = []; for (let i = 0; i < n; i++) { this.trap.push(maak()); if (i < n - 1) this.terug.push(maak()); b = Math.max(4, b >> 1); h = Math.max(4, h >> 1); }
  }
  stap(m, uit) { this.vlak.material = m; this.r.setRenderTarget(uit); this.r.render(this.scene, this.cam); }
  // o: { rand, sterk, warm, koel }
  doe(o = {}) {
    const r = this.r, M = r.getDrawingBufferSize(this._m ??= new THREE.Vector2()); this.maat(M.x, M.y); const auto = r.autoClear, sch = r.shadowMap.autoUpdate; r.autoClear = false; r.shadowMap.autoUpdate = false; r.setScissorTest(false); r.setViewport(0, 0, M.x / r.getPixelRatio(), M.y / r.getPixelRatio()); r.copyFramebufferToTexture(this.kopie);
    const T = this.trap, u = this.eind.uniforms; let bron = T[0]; if (!o.zuinig) { this.pak.uniforms.beeld.value = this.kopie; this.pak.uniforms.px.value.set(1 / M.x, 1 / M.y); this.stap(this.pak, T[0]);
    for (let i = 1; i < T.length; i++) { this.neer.uniforms.beeld.value = T[i - 1].texture; this.neer.uniforms.px.value.set(0.5 / T[i].width, 0.5 / T[i].height); this.stap(this.neer, T[i]); }
    bron = T.at(-1); for (let i = T.length - 2; i >= 0; i--) { const u = this.op.uniforms; u.beeld.value = bron.texture; u.vorig.value = T[i].texture; u.px.value.set(0.5 / bron.width, 0.5 / bron.height); u.deel.value = 0.9; this.stap(this.op, this.terug[i]); bron = this.terug[i]; } }
    u.beeld.value = this.kopie; u.gloed.value = bron.texture; u.sterk.value = o.zuinig ? 0 : o.sterk ?? 0.5; u.rand.value = o.rand ?? 0.55; u.verh.value = M.x / M.y; u.tijd.value = (u.tijd.value + 0.37) % 10; if (o.warm) u.warm.value.set(...o.warm); else u.warm.value.set(1.03, 1.0, 0.95); if (o.koel) u.koel.value.set(...o.koel); else u.koel.value.set(0.012, 0.0, 0.03);
    this.stap(this.eind, null); r.autoClear = auto; r.shadowMap.autoUpdate = sch;
  }
  weg() { this.kopie?.dispose(); for (const t of this.d) t.dispose(); this.d = []; this.B = 0; }
}
