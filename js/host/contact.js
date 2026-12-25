// Zachte schaduw op de plek waar dingen de grond raken. Eén keer uitgerekend per vloer, daarna alleen nog een plaatje op de grond.
// Een camera kijkt vanaf de vloer recht omhoog: hoe lager iets boven de grond hangt, hoe donkerder. Dat beeld wordt vervaagd en op de vloer gelegd.
import { THREE } from '../gedeeld/hulp.js';

const VER = 1.7;   // hoger dan dit telt niet mee
const DIEPTE = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { y0: { value: 0 } }, vertexShader: `varying float vY; void main(){ vec4 w = vec4(position, 1.0);
#ifdef USE_INSTANCING
 w = instanceMatrix * w;
#endif
 w = modelMatrix * w; vY = w.y; gl_Position = projectionMatrix * viewMatrix * w; }`, fragmentShader: `uniform float y0; varying float vY; void main(){ float h = clamp((vY - y0) / ${VER.toFixed(2)}, 0.0, 1.0); gl_FragColor = vec4(vec3((1.0 - h) * (1.0 - h)), 1.0); }` });
const VAAG = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, blending: THREE.NoBlending, uniforms: { beeld: { value: null }, stap: { value: new THREE.Vector2() } }, vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: 'varying vec2 vU; uniform sampler2D beeld; uniform vec2 stap; void main(){ vec4 k = vec4(0.0); float s = 0.0; for (int i = -7; i <= 7; i++) { float f = float(i) / 3.2, w = exp(-0.5 * f * f); k += texture2D(beeld, vU + stap * float(i)) * w; s += w; } gl_FragColor = k / s; }' });
const LEG = `varying vec2 vU; uniform vec4 vak; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vU = (w.xz - vak.xy) / vak.zw; gl_Position = projectionMatrix * viewMatrix * w; }`;
const VLEK = `varying vec2 vU; uniform sampler2D smal, breed; uniform float sterk; uniform vec3 kl; void main(){ float a = texture2D(smal, vU).r * 0.62 + texture2D(breed, vU).r * 0.55; vec2 r = smoothstep(vec2(0.0), vec2(0.04), vU) * smoothstep(vec2(1.0), vec2(0.96), vU); gl_FragColor = vec4(kl, min(a, 0.95) * sterk * r.x * r.y); }`;
let scherm = null;

// vlakken: [{ y, vak: [x0, x1, z0, z1], vorm?: BufferGeometry }]
export function contactSchaduw(r, scene, vlakken, o = {}) {
  if (!scherm) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2)); const q = new THREE.Mesh(g, VAAG), s = new THREE.Scene(); q.frustumCulled = false; s.add(q); scherm = [s, new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)]; }
  scene.updateMatrixWorld(true); const weg = []; const loop = (n) => { const m = Array.isArray(n.material) ? n.material[0] : n.material; if (n.visible && (n.userData.beweegt || n.userData.levend || n.userData.geenContact || n.isPoints || n.isSprite || n.isLine || (m && (m.transparent || m.isShaderMaterial)))) { weg.push(n); n.visible = false; return; } for (const k of n.children) loop(k); }; loop(scene);
  const oud = { a: r.autoClear, s: r.shadowMap.autoUpdate, b: scene.background, f: scene.fog, m: scene.overrideMaterial, e: scene.environment, k: r.getClearColor(new THREE.Color()), d: r.getClearAlpha() }; r.autoClear = true; r.shadowMap.autoUpdate = false; r.setScissorTest(false); r.setClearColor(0, 1); scene.background = null; scene.fog = null; const uit = [];
  const vaag = (van, naar, x, z) => { VAAG.uniforms.beeld.value = van.texture; VAAG.uniforms.stap.value.set(x, z); r.setRenderTarget(naar); r.render(...scherm); };
  for (const v of vlakken) {
    const op = v.op ?? 0.045, [x0, x1, z0, z1] = v.vak, b = x1 - x0, d = z1 - z0, dicht = Math.min(o.dicht || 20, 1024 / Math.max(b, d)), W = Math.round(b * dicht), H = Math.round(d * dicht), T = (w, h, diep = false) => new THREE.WebGLRenderTarget(Math.max(8, w), Math.max(8, h), { depthBuffer: diep, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }), a = T(W, H, true), s1 = T(W, H), s2 = T(W, H), w1 = T(W >> 2, H >> 2), w2 = T(W >> 2, H >> 2);
    const c = new THREE.OrthographicCamera(-b / 2, b / 2, d / 2, -d / 2, 0, VER + 0.5); c.position.set((x0 + x1) / 2, v.y + op + 0.025, (z0 + z1) / 2); c.up.set(0, 0, 1); c.lookAt(c.position.x, v.y + 5, c.position.z); c.updateMatrixWorld(true);
    DIEPTE.uniforms.y0.value = v.y + op + 0.025; scene.overrideMaterial = DIEPTE; r.setRenderTarget(a); r.render(scene, c); scene.overrideMaterial = null;
    const sm = 0.085, br = 0.27; vaag(a, s1, sm / b, 0); vaag(s1, s2, 0, sm / d); vaag(s2, w1, br / b, 0); vaag(w1, w2, 0, br / d); a.dispose(); s1.dispose(); w1.dispose();
    const g = v.vorm || new THREE.PlaneGeometry(b, d).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, v.y, (z0 + z1) / 2), m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: LEG, fragmentShader: VLEK, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4, uniforms: { smal: { value: s2.texture }, breed: { value: w2.texture }, vak: { value: new THREE.Vector4(x0, z0, b, d) }, sterk: { value: o.sterk ?? 0.62 }, kl: { value: new THREE.Color(o.kleur || '#1c0d33').convertLinearToSRGB() } } }));
    m.position.y = op; m.renderOrder = -5; m.userData.vrij = m.userData.vloer = m.userData.contact = true; m.userData.doelen = [s2, w2]; uit.push(m);
  }
  r.setRenderTarget(null); r.autoClear = oud.a; r.shadowMap.autoUpdate = oud.s; scene.background = oud.b; scene.fog = oud.f; scene.overrideMaterial = oud.m; r.setClearColor(oud.k, oud.d); for (const n of weg) n.visible = true; for (const m of uit) scene.add(m); return uit;
}
