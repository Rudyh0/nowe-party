// De motor van het grote scherm: speltijd, tekenen, camera, deeltjes en overgangen.
import { THREE, eigenExemplaren, lampUniform, klem, meng, zacht, tussen, kies, kleur, textuur, doek, ruimOp, KLEUR, TAU, gloedPlaatje, sfeer } from '../gedeeld/hulp.js';
import { maakTekenaar, omgeving } from '../gedeeld/licht.js';
import { Nabewerking } from './nabewerking.js';
import { contactSchaduw } from './contact.js';
import { eigenOmgeving } from './omgeving.js';
import { opwarmen } from './opwarmen.js';
import { Bundel } from './bundel.js';
import { Beeldkeuze } from './beeldkeuze.js';
import { isLos, kaartNaam, leesVierK, bewaarVierK, dichtheid } from './videokaart.js';

const GEEN_BUNDEL = /[?&]los/.test(location.search);   // ?los: elk stuk decor weer apart tekenen, om te vergelijken

// ---------------------------------------------------------------- klok: alles in het spel loopt op speltijd (te pauzeren en te versnellen)

export class Afgebroken extends Error { constructor() { super('afgebroken'); this.afgebroken = true; } }

export class Klok {
  constructor() { this.t = 0; this.taken = []; this.pauze = false; this.rust = false; }   // rust: het spel staat stil, maar het beeld leeft door (plaspauze)
  tik(dt) {
    if (this.pauze || this.rust) return; this.t += dt;
    for (const x of this.taken.slice()) { if (x.weg) continue; x.t += dt; if (x.elk) { let r; try { r = x.elk(Math.min(1, x.t / x.duur), dt, x.t); } catch (e) { x.weg = true; x.af(e); continue; } if (r === true) { x.weg = true; x.ok(); continue; } } if (x.t >= x.duur) { x.weg = true; x.ok(); } }
    this.taken = this.taken.filter((x) => !x.weg);
  }
  _zet(duur, elk) { return new Promise((ok, af) => { this.taken.push({ t: 0, duur: Math.max(0.0001, duur), elk, ok, af, weg: false }); }); }
  wacht(s) { return this._zet(s); }
  beweeg(s, fn, ease = zacht) { return this._zet(s, (f) => { fn(ease ? ease(f) : f); }); }
  elk(fn) { return this._zet(Infinity, (_f, dt, t) => fn(dt, t)); }          // tot fn true geeft
  tot(fn, max = Infinity) { return this._zet(max, () => (fn() ? true : undefined)); }
}

export const EASE = {
  uit: (t) => 1 - (1 - t) ** 3, in: (t) => t ** 3, zacht, lijn: (t) => t,
  veer: (t) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2,
  stuiter: (t) => { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375; return n * (t -= 2.625 / d) * t + 0.984375; },
};

// ---------------------------------------------------------------- deeltjes: confetti, vonken, rook

const DV = `attribute vec4 dk; attribute vec2 dm; varying vec4 vK; varying float vS; uniform float schaal;
void main(){ vK = dk; vS = dm.y; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; gl_PointSize = min(300.0, dm.x * schaal / max(0.1,-mv.z)); }`;
const DF = `varying vec4 vK; varying float vS;
void main(){ vec2 p = gl_PointCoord - 0.5; float a;
 if (vS >= 0.0) { float c = cos(vS), s = sin(vS); vec2 q = vec2(c*p.x - s*p.y, (s*p.x + c*p.y) * (1.0 + 1.6*abs(sin(vS*1.7)))); if (abs(q.x) > 0.34 || abs(q.y) > 0.34) discard; a = 1.0; }
 else { a = pow(max(0.0, 1.0 - length(p)*2.0), vS < -1.5 ? 0.8 : 1.6); }
 gl_FragColor = vec4(vK.rgb, vK.a * a); if (gl_FragColor.a < 0.01) discard;
 #include <colorspace_fragment>
}`;
class DeeltjesLaag {
  constructor(scene, max, plus) {
    this.max = max; this.n = 0; this.d = []; const g = this.g = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 3); this.kl = new Float32Array(max * 4); this.mt = new Float32Array(max * 2);
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('dk', new THREE.BufferAttribute(this.kl, 4).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('dm', new THREE.BufferAttribute(this.mt, 2).setUsage(THREE.DynamicDrawUsage));
    this.m = new THREE.Points(g, new THREE.ShaderMaterial({ vertexShader: DV, fragmentShader: DF, uniforms: { schaal: lampUniform.schaal }, transparent: true, depthWrite: false, blending: plus ? THREE.AdditiveBlending : THREE.NormalBlending }));
    this.m.frustumCulled = false; this.m.renderOrder = 8; this.m.visible = false; g.setDrawRange(0, 0); scene.add(this.m);
  }
  update(dt) {
    if (!this.d.length) { if (this.n) { this.n = 0; this.g.setDrawRange(0, 0); this.m.visible = false; } return; }   // geen deeltjes: niets rekenen, sturen of tekenen
    let n = 0;
    for (let i = 0; i < this.d.length; i++) {
      const p = this.d[i]; p.t += dt; if (p.t >= p.leven) continue; this.d[n] = p; const w = Math.exp(-p.wrijf * dt);
      p.vx *= w; p.vy = p.vy * w - p.zw * dt; p.vz *= w; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.grond !== undefined && p.y < p.grond) { p.y = p.grond; p.vx = p.vz = 0; p.vy = 0; }
      const f = p.t / p.leven; this.pos[n * 3] = p.x; this.pos[n * 3 + 1] = p.y; this.pos[n * 3 + 2] = p.z; this.kl[n * 4] = p.r; this.kl[n * 4 + 1] = p.g; this.kl[n * 4 + 2] = p.b; this.kl[n * 4 + 3] = p.a * (f > 0.7 ? (1 - f) / 0.3 : 1);
      this.mt[n * 2] = p.maat * (p.groei ? 1 + p.groei * f : 1); this.mt[n * 2 + 1] = p.vorm < 0 ? p.vorm : 3 + p.t * p.draai + p.fase; n++;
    }
    this.d.length = this.n = n; this.m.visible = n > 0; this.g.setDrawRange(0, n); const A = this.g.attributes; for (const a of [A.position, A.dk, A.dm]) { a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true; }   // alleen wat er echt vliegt gaat naar de videokaart
  }
}
export class Deeltjes {
  constructor(scene) { this.vast = new DeeltjesLaag(scene, 1400, false); this.licht = new DeeltjesLaag(scene, 1400, true); }
  // soort: 'confetti' | 'vonk' | 'rook' | 'sneeuw'
  spuit(o) {
    const soort = o.soort || 'confetti', laag = soort === 'vonk' ? this.licht : this.vast, ks = [].concat(o.kleur || [KLEUR.rood, KLEUR.goud, '#2f9bff', '#23c268', '#ff7ac0', '#fff']), v = o.snel ?? 5, sp = o.spreid ?? 1, P = o.pos;
    for (let i = 0; i < (o.n || 20); i++) {
      if (laag.d.length >= laag.max) break; const a = Math.random() * TAU, z = Math.random() * 2 - 1, q = Math.sqrt(1 - z * z), s = v * tussen(0.35, 1), k = kleur(kies(ks)), R = o.straal || 0;
      laag.d.push({ x: P.x + tussen(-R, R), y: P.y + tussen(-R, R) * (o.plat ? 0 : 1), z: P.z + tussen(-R, R), vx: Math.cos(a) * q * s * sp + (o.vx || 0), vy: (o.plat ? 0 : z * s * sp) + (o.op ?? (soort === 'confetti' ? v * 0.9 : 0)) * tussen(0.6, 1.1), vz: Math.sin(a) * q * s * sp + (o.vz || 0),
        zw: o.zwaar ?? { confetti: 6, vonk: 3, rook: -0.6, sneeuw: 5 }[soort], wrijf: o.wrijf ?? { confetti: 1.6, vonk: 1.2, rook: 1.8, sneeuw: 0.6 }[soort], leven: (o.leven ?? { confetti: 2.6, vonk: 0.8, rook: 1.2, sneeuw: 0.8 }[soort]) * tussen(0.7, 1.15), t: 0, maat: (o.maat ?? { confetti: 0.2, vonk: 0.22, rook: 0.6, sneeuw: 0.16 }[soort]) * tussen(0.7, 1.3),
        r: k.r, g: k.g, b: k.b, a: o.alfa ?? (soort === 'rook' ? 0.5 : 1), vorm: soort === 'confetti' ? 0 : soort === 'rook' ? -2 : -1, draai: tussen(4, 12), fase: tussen(0, 6), groei: o.groei ?? (soort === 'rook' ? 1.8 : soort === 'vonk' ? -0.7 : 0), grond: o.grond });
    }
  }
  update(dt) { this.vast.update(dt); this.licht.update(dt); }
}

// Vallende sneeuw die vanzelf blijft lopen (volledig op de videokaart)
export function sneeuwval(n, b, h, d, o = {}) {
  const p = new Float32Array(n * 3), f = new Float32Array(n); for (let i = 0; i < n; i++) { p[i * 3] = tussen(-b / 2, b / 2); p[i * 3 + 1] = Math.random() * h; p[i * 3 + 2] = tussen(-d / 2, d / 2); f[i] = Math.random(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('fase', new THREE.BufferAttribute(f, 1));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { tijd: lampUniform.tijd, schaal: lampUniform.schaal, h: { value: h }, kl: { value: new THREE.Color(o.kleur || '#ffffff') } },
    vertexShader: `attribute float fase; uniform float tijd, schaal, h; varying float a; void main(){ vec3 p = position; p.y = mod(p.y - tijd * (0.7 + fase * 0.9), h); p.x += sin(tijd * 0.7 + fase * 40.0) * 0.6; p.z += cos(tijd * 0.5 + fase * 23.0) * 0.4; a = smoothstep(0.0, 0.6, p.y) * smoothstep(h, h * 0.8, p.y); vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp((0.05 + fase * 0.07) * schaal / -mv.z, 1.0, 30.0); }`,
    fragmentShader: `uniform vec3 kl; varying float a; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(kl, a * 0.85 * smoothstep(1.0, 0.3, d)); }` });
  const s = new THREE.Points(g, m); s.frustumCulled = false; s.renderOrder = 6; return s;
}

// ---------------------------------------------------------------- toneel: een scène met camera

export class Toneel {
  constructor(o = {}) {
    this.scene = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(o.fov || 42, 16 / 9, 0.1, o.ver || 400);
    this.deeltjes = new Deeltjes(this.scene); this.kijk = new THREE.Vector3(); this.camPlek = new THREE.Vector3(0, 5, 10); this.schud = 0; this.elk = []; this.t = 0;
    this.camSoepel = 0;   // > 0: camera volgt camDoel/kijkDoel soepel
    this.camDoel = this.camPlek.clone(); this.kijkDoel = this.kijk.clone(); this._r = 0;
  }
  zetCamera(p, k) { this.camSoepel = 0; this.camPlek.copy(p.isVector3 ? p : new THREE.Vector3(...p)); this.kijk.copy(k.isVector3 ? k : new THREE.Vector3(...k)); this.camDoel.copy(this.camPlek); this.kijkDoel.copy(this.kijk); return this; }
  volg(p, k, soepel = 4) { this.camDoel.copy(p.isVector3 ? p : new THREE.Vector3(...p)); this.kijkDoel.copy(k.isVector3 ? k : new THREE.Vector3(...k)); this.camSoepel = soepel; }
  async vlieg(klok, p, k, duur, ease = zacht) { this.camSoepel = 0; const a = this.camPlek.clone(), b = this.kijk.clone(), c = p.isVector3 ? p.clone() : new THREE.Vector3(...p), d = k.isVector3 ? k.clone() : new THREE.Vector3(...k); await klok.beweeg(duur, (f) => { this.camPlek.lerpVectors(a, c, f); this.kijk.lerpVectors(b, d, f); }, ease); this.camDoel.copy(c); this.kijkDoel.copy(d); }
  update(dt) {
    this.t += dt; for (const f of this.elk) f(dt, this.t);
    this.deeltjes.update(dt);
    if (this.camSoepel) { const f = 1 - Math.exp(-dt * this.camSoepel); this.camPlek.lerp(this.camDoel, f); this.kijk.lerp(this.kijkDoel, f); }
    this.camera.position.copy(this.camPlek); if (this.schud > 0.001) { this._r += dt * 40; this.camera.position.x += Math.sin(this._r * 1.3) * this.schud; this.camera.position.y += Math.sin(this._r * 1.7 + 1) * this.schud * 0.7; this.schud *= Math.exp(-dt * 3.2); }
    this.camera.lookAt(this.kijk);
  }
  weg() { this.scene.traverse((n) => { if (n.userData.doelen) for (const t of n.userData.doelen) t.dispose(); }); ruimOp(this.scene); }
}

// ---------------------------------------------------------------- motor

// resolutie, scherptediepte, spiegelingen, gladde randen (aantal metingen per punt), zuinig (zonder gloed, reliëf en omgevingsschaduw), zonder schaduwen, en hoeveel werk dat ongeveer is
const TREDEN = [[1, 1, 1, 4, 0, 0, 1], [1, 0, 1, 4, 0, 0, 0.93], [1, 0, 1, 2, 0, 0, 0.8], [0.88, 0, 1, 2, 0, 0, 0.66], [0.88, 0, 0, 2, 0, 0, 0.58], [0.76, 0, 0, 2, 0, 0, 0.46], [0.76, 0, 0, 2, 1, 0, 0.32], [0.64, 0, 0, 2, 1, 0, 0.25], [0.52, 0, 0, 2, 1, 0, 0.19], [0.52, 0, 0, 2, 1, 1, 0.16]];
// Hoe lang is de videokaart echt bezig met een beeld? Niet elke browser vertelt dat; dan blijft ms 0.
class Stopwatch {
  constructor(gl) { this.gl = gl; this.x = gl.getExtension('EXT_disjoint_timer_query_webgl2'); this.ms = 0; this.l = []; this.n = 0; }
  begin() { if (!this.x || this.q || ++this.n % 12) return; this.q = this.gl.createQuery(); this.gl.beginQuery(this.x.TIME_ELAPSED_EXT, this.q); this.loopt = true; }
  eind() {
    const { gl, x } = this; if (this.loopt) { gl.endQuery(x.TIME_ELAPSED_EXT); this.loopt = false; return; } if (!this.q || !gl.getQueryParameter(this.q, gl.QUERY_RESULT_AVAILABLE)) return;
    if (!gl.getParameter(x.GPU_DISJOINT_EXT)) { this.l.push(gl.getQueryParameter(this.q, gl.QUERY_RESULT) / 1e6); if (this.l.length > 5) this.l.shift(); this.ms = this.l.length < 3 ? 0 : this.l.slice().sort((a, b) => a - b)[this.l.length >> 1]; } gl.deleteQuery(this.q); this.q = null;
  }
  opnieuw() { this.l.length = 0; this.ms = 0; }
}

export class Motor {
  constructor(canvas) {
    this.canvas = canvas; this.r = maakTekenaar(canvas, { antialias: false }); this.na = new Nabewerking(this.r); this.klok = new Klok(); this.toneel = null; this.snelheid = 1; this.tekenen = true; this.elk = [];
    this.kwaliteit = 1; this.trede = 0; this.vaag = this.glim = true; this.zuinig = false; this.keuze = new Beeldkeuze(TREDEN.map((x) => x[6])); this.straks = null; this.laatst = 0; this.los = isLos(this.kaart); this.vierK = leesVierK(this.los); this.env = omgeving(this.r);
    this.horloge = new Stopwatch(this.r.getContext()); this.maat(); this.na.keur(this.kaart); this.haalTrede(); addEventListener('resize', () => { if (innerWidth !== this.b || innerHeight !== this.h) this.keuze.anders(); this.maat(); });
    const lus = (t) => { requestAnimationFrame(lus); this.beeld(t); }; requestAnimationFrame(lus);
    document.addEventListener('visibilitychange', () => { this.laatst = 0; this.keuze.leeg(); });
  }
  maat() {
    const w = Math.max(320, innerWidth), h = Math.max(180, innerHeight);
    this.b = w; this.h = h; this.pr = dichtheid(w, h, devicePixelRatio, this.vierK, this.kwaliteit); this.r.setPixelRatio(this.pr); this.r.setSize(w, h, false);
  }
  zet(toneel) {
    const oud = this.toneel; this.toneel = toneel; if (!toneel) return; if (toneel !== oud && !this.vastKwaliteit) { this.straks = this.keuze.scene(toneel.constructor); this.zuinig = !!TREDEN[this.straks][4]; this.horloge.opnieuw(); } const s = toneel.scene, sterk = toneel.omgevingSterk ?? 0.45; this.gezien?.add(toneel);
    if (toneel.contactVloer !== null && !toneel._contact) { toneel._contact = true; contactSchaduw(this.r, s, toneel.contactVloer || [{ y: 0, vak: [-17, 17, -13, 13] }], toneel.contact); }
    if (!toneel._eigen) { toneel._eigen = true; eigenExemplaren(s); if (!GEEN_BUNDEL) try { toneel._bundel = new Bundel(s); } catch (e) { console.warn(e); } }
    if (!s.environment) { s.environment = this.env; s.environmentIntensity = sterk; if (this.eigenLicht !== false && !this.zuinig) try { eigenOmgeving(this.r, toneel, sterk); } catch (e) { console.warn(e); } }
    this.klaarzetten(toneel);
  }
  // Nieuwe shaders worden op de achtergrond vertaald. Tot ze klaar zijn blijft het vorige beeld staan (meestal achter het gordijn), in plaats van dat alles stilvalt.
  klaarzetten(s) { const r = this.r, d = r.getRenderTarget(); this.getekend = 0; try { r.setRenderTarget(this.na.direct ? null : this.na.doel()); r.compile(s.scene, s.camera); this.wachtTot = performance.now() + 3000; } catch (e) { console.warn(e); } finally { r.setRenderTarget(d); } }
  gereed() { if (!this.wachtTot) return true; if (performance.now() < this.wachtTot && !this.vertaald()) return false; this.wachtTot = 0; return true; }
  vertaald() { return this.r.info.programs.every((p) => p.af || (p.af = p.isReady())); }
  // In de lobby: één shader voor straks, en pas de volgende als die klaar is.
  warmOp() { if (this.warm === null || this.handmatig || (this.beurtW = (this.beurtW || 0) + 1) % 6 || document.readyState !== 'complete' || this.beurtW < 240 || !this.gereed() || !this.vertaald()) return; this.warm ??= opwarmen(this.r, this.env, () => (this.na.direct ? null : this.na.doel())); try { if (this.warm.next().done) this.warm = null; } catch (e) { console.warn(e); this.warm = null; } }
  beeld(t) {
    if (this.handmatig) return;
    const echt = this.laatst ? Math.min(0.25, (t - this.laatst) / 1000) : 0.016; this.laatst = t; this.tempo = (this.tempo || echt) * 0.95 + echt * 0.05; this.meet(echt);
    // Gaat er in een scène iets mis, dan bevriest het beeld niet stil: na een seconde fouten achter elkaar krijgt het spel het te horen.
    try { this.stap(echt * this.snelheid); if (this.toneel && this.tekenen && this.gereed()) { if (this.straks !== null) { const n = this.straks; this.straks = null; if (n !== this.trede) this.naarTrede(n); } this.horloge.begin(); } this.teken(); this.horloge.eind(); this.fouten = 0; } catch (e) { if (!this.fouten) console.error(e); if (++this.fouten === 40) this.opFout?.(e); }
  }
  stap(dt) {   // grote sprongen in stukjes, zodat botsingen en bewegingen blijven kloppen
    let n = Math.max(1, Math.ceil(dt / 0.034)); if (n > 60) n = 60; const d = dt / n;
    for (let i = 0; i < n; i++) { this.klok.tik(d); if (this.klok.pauze) break; for (const f of this.elk) f(d); lampUniform.tijd.value += d; if (this.toneel) this.toneel.update(d); }
  }
  teken() { const s = this.toneel; if (!s || !this.tekenen || !this.gereed()) return; this.getekend++; this.bijgewerkt = null; const Z = this.zwaai; sfeer.merk_.value = 1; this.kleed(s); this.vakken = []; this.doel = this.na.direct ? { recht: true, ...this.na.canvas() } : this.na.doel(); this.naarDoel(); const kop = Z && s.camera.quaternion.clone(); if (kop) s.camera.rotateX(Z.kijk); this.wereld(); if (kop) s.camera.quaternion.copy(kop); sfeer.merk_.value = 0; this.doel = null; if (this.na.direct) { this.r.setScissorTest(false); this.r.setViewport(0, 0, this.b, this.h); return; } this.na.doe({ ...(s.teken ? { rand: 0 } : null), scherpte: this.vaag ? this.scherpte(s) : null, spiegel: this.glim ? s.spiegel : null, spiegelVer: s.spiegelVer, ...s.afwerking, zuinig: this.zuinig || this.na.sober, zwaai: Z, vakken: this.vakken }); }
  // Alles tekenen op het doek van de nabewerking, of in één vak daarvan (in beeldpunten, vanaf linksonder).
  naarDoel(x = 0, y = 0, w = this.doel.width, h = this.doel.height, knip = false) { const d = this.doel; if (d.recht) { const p = this.r.getPixelRatio(), q = [x, y, w, h].map((v) => v / p); this.r.setRenderTarget(null); this.r.setViewport(...q); this.r.setScissor(...q); this.r.setScissorTest(knip); return; } d.viewport.set(x, y, w, h); d.scissor.set(x, y, w, h); d.scissorTest = knip; this.r.setRenderTarget(d); }
  // Waar de achtergrond onscherp begint te worden: ruim achter het punt waar de camera naar kijkt. Alleen als het toneel dat wil (diepte: 1 = gewoon, lager = eerder).
  scherpte(s) { if (!s.diepte || this.vakken.length !== 1) return null; const f = s.camera.position.distanceTo(s.kijk) * s.diepte; return [f * 1.55 + 2, f * 3.4 + 9]; }
  // De sfeer van dit toneel doorgeven aan alle materialen.
  kleed(s) { const q = s.sfeer || {}, f = s.scene.fog; if (s._hemel === undefined) { s._hemel = s.scene.children.find((c) => c.u?.mist) || null; if (s._hemel && f && !s.fogKleur) { f.far = Math.min(f.far, 74); f.near = Math.min(f.near, 32); } } if (s._hemel && f) { s._hemel.u.mist.value.copy(f.color); s._hemel.u.mistS.value = 1; } sfeer.rand_K.value.set(q.rand || '#9287b5'); if (q.nevel === 'mist') sfeer.nevelK_.value.copy(s.scene.fog.color).convertLinearToSRGB(); else sfeer.nevelK_.value.setStyle(q.nevel || '#000000', THREE.LinearSRGBColorSpace); sfeer.nevel_.value.set(...(q.nevelY || [-100, -101]), q.nevelSterk || 0); }
  wereld() {
    const s = this.toneel, r = this.r;
    if (this.kwaliteit < 1) { r.shadowMap.autoUpdate = false; if ((this.beurt = !this.beurt)) r.shadowMap.needsUpdate = true; }   // langzame computer: schaduwen om en om verversen
    lampUniform.schaal.value = this.h * this.pr / (2 * Math.tan(s.camera.fov * Math.PI / 360));
    if (s.teken) { r.clear(); s.teken(r, this.b, this.h, this); return; }
    const a = this.b / this.h; this.voorvlak(s.camera, s.kijk); if (s.camera.aspect !== a) { s.camera.aspect = a; s.camera.updateProjectionMatrix(); } this.vakken.push({ cam: s.camera, x: 0, y: 0, w: 1, h: 1 }); r.render(s.scene, s.camera);
  }
  // Hoe dichter het voorvlak bij de camera staat, hoe grover de dieptemeting ver weg: ramen, traptreden en takken in de verte vechten dan om voorrang en flikkeren.
  // Daarom schuift het mee met de afstand tot het punt waar de camera naar kijkt.
  voorvlak(c, kijk) { const n = kijk ? klem(c.position.distanceTo(kijk) * 0.026, 0.12, 1.8) : Math.max(c.near, 0.3); if (Math.abs(c.near - n) > c.near * 0.12) { c.near = n; c.updateProjectionMatrix(); } }
  // Eén vak van een gedeeld scherm (x, y vanaf linksboven, in schermpixels).
  tekenVak(scene, camera, x, y, w, h) {
    const r = this.r, p = this.doel.width / this.b, q = [x, this.h - y - h, w, h].map((v) => Math.round(v * p)); this.naarDoel(...q, true); this.vakken.push({ cam: camera, x: q[0] / this.doel.width, y: q[1] / this.doel.height, w: q[2] / this.doel.width, h: q[3] / this.doel.height });
    lampUniform.schaal.value = h * this.pr / (2 * Math.tan(camera.fov * Math.PI / 360)); const a = w / h; this.voorvlak(camera); if (Math.abs(camera.aspect - a) > 0.001) { camera.aspect = a; camera.updateProjectionMatrix(); }
    const al = this.bijgewerkt === scene; if (al) scene.matrixWorldAutoUpdate = false; this.bijgewerkt = scene; r.render(scene, camera); if (al) scene.matrixWorldAutoUpdate = true;   // in één beeld verandert er tussen de vakken niets van plek
  }
  // Haalt deze computer het niet, dan gaat het beeld omlaag: eerst dingen die je nauwelijks mist. Gaat het daarna ruim goed, dan weer omhoog. Elke scène onthoudt zijn eigen stand (zie beeldkeuze.js).
  meet(dt) {
    if (document.hidden || this.vastKwaliteit || !this.getekend || !this.tekenen || this.straks !== null) return; const K = this.keuze, n = K.meet(dt, this.horloge.ms);
    if (n !== null) this.naarTrede(n); else if (K.goed === 6 && this.bewaard !== K.n) this.onthoudTrede();
  }
  // Wat deze computer aankan onthouden we, zodat het de volgende keer meteen goed staat.
  get kaart() { const gl = this.r.getContext(), x = gl.getExtension('WEBGL_debug_renderer_info'); return x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : ''; }
  get computer() { return `${this.kaart} ${this.b}x${this.h}@${devicePixelRatio}${this.vierK ? ' 4k' : ''}`; }
  get naam() { return kaartNaam(this.kaart); }
  // 4K-tv-modus: tekenen in de volle resolutie van het scherm in plaats van hooguit Full HD.
  zetVierK(aan) { bewaarVierK(aan); if (aan === this.vierK) return; this.vierK = aan; this.keuze.anders(); this.straks = null; this.maat(); if (!this.vastKwaliteit) this.naarTrede(0); }
  get cijfers() { const ms = this.horloge.ms; return `${Math.round(1 / (this.tempo || 1))} beelden per seconde\nvideokaart ${ms ? `${ms.toFixed(1).replace('.', ',')} ms per beeld` : 'onbekend'}\nbeeldkwaliteit ${TREDEN.length - this.trede} van ${TREDEN.length}\n${this.canvas.width}x${this.canvas.height}, 4K-tv-modus ${this.vierK ? 'aan' : 'uit'}\n${this.naam} (${this.los ? 'losse' : 'ingebouwde'} videokaart)`; }
  onthoudTrede() { this.bewaard = this.trede; try { localStorage.setItem('nowe-beeld', JSON.stringify({ c: this.computer, n: this.trede })); } catch { /* geen opslag */ } }
  haalTrede() { try { const o = JSON.parse(localStorage.getItem('nowe-beeld')); if (o && o.c === this.computer && o.n > 0 && o.n < TREDEN.length - 1) this.naarTrede(o.n); } catch { /* geen opslag */ } }
  naarTrede(n) {
    const [schaal, vaag, glim, glad, zuinig, plat] = TREDEN[n]; this.horloge.opnieuw(); this.na.perPunt = glad; this.trede = n; if (this.keuze.n !== n) { this.keuze.n = n; this.keuze.leeg(); } this.vaag = !!vaag; this.glim = !!glim; this.zuinig = !!zuinig; sfeer.reli_.value = zuinig ? 0 : 1;
    if (schaal !== this.kwaliteit) { this.kwaliteit = schaal; this.maat(); if (schaal === 1) this.r.shadowMap.autoUpdate = true; }
    if (this.r.shadowMap.enabled === !!plat) { this.r.shadowMap.enabled = !plat; this.toneel?.scene.traverse((q) => { if (q.material) [].concat(q.material).forEach((x) => { x.needsUpdate = true; }); }); }
  }
}

export { THREE, klem, meng, zacht, tussen, kies, kleur, textuur, doek, ruimOp, gloedPlaatje };
