// Na een spel: een korte huldiging op het podium (minigames) of de uitzending op een ouderwetse tv (de gameshow).
import { THREE, bouw, KLEUR, Lampjes, tussen, TAU, bord as neon, vlagTextuur, kerstboom, doek, textuur, lampUniform, rondRechthoek, dikkeLetters, gloed } from '../gedeeld/hulp.js';
import { basisLicht } from '../gedeeld/licht.js';
import { Poppetje } from '../gedeeld/poppetje.js';
import { Toneel, EASE } from './motor.js';
import { Sier } from './sier.js';
import { Publiek } from './straat.js';
import { Vuurwerk } from './vuurwerk.js';
import { WAND, UV } from './stralen.js';
import { geluid } from './geluid.js';
import { Reclame } from './reclame.js';
import { televisie } from './televisie.js';
import { ui, esc } from './ui.js';
import * as F from './feestspul.js';

const P = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z);
const namen = (l) => { const n = l.map((s) => s.naam); return n.length < 2 ? n[0] || '' : `${n.slice(0, -1).join(', ')} en ${n.at(-1)}`; };

// ---------------------------------------------------------------- podium na een minigame
const TREDE = [{ h: 2.5, k: KLEUR.goud, t: '1' }, { h: 1.65, k: '#cfd8e3', t: '2' }, { h: 1.0, k: '#c98a4a', t: '3' }];
export class MiniPodium extends Toneel {
  constructor(klok, rijen, titel) {
    super({ fov: 34 }); this.diepte = 1; this.contactVloer = [{ y: -0.45, vak: [-26, 26, -16, 16] }, { y: 0.05, vak: [-10, 10, -10, 10], vorm: new THREE.CircleGeometry(9.9, 48).rotateX(-Math.PI / 2).translate(0, 0.05, 0) }]; this.klok = klok; this.titel = titel; const s = this.scene, L = new Lampjes(); s.background = new THREE.Color('#14062c'); this.omgevingSterk = 0.42; basisLicht(s, { vanaf: [4, 15, 12], bereik: 13, zon: 2.0, hemel: 0.8, lucht: '#e6d9ff', grond: '#5a1a4a' });
    const K = (k) => ({ value: new THREE.Color(k) }); this.u = { t: { value: 0 }, stand: { value: 0 }, a: K('#5a0620'), b: K('#c2183c'), c: K('#ffc53d') }; const wand = new THREE.Mesh(new THREE.CylinderGeometry(17, 17, 15, 64, 1, true, P - 1.15, 2.3), new THREE.ShaderMaterial({ vertexShader: UV, fragmentShader: WAND, uniforms: this.u, side: THREE.BackSide, toneMapped: false })); wand.position.set(0, 6.6, 5); s.add(wand);
    // groepen op plek; gelijke stand staat samen op één trede
    this.groepen = [1, 2, 3].map((nr) => rijen.filter((r) => r.nr === nr).map((r) => r.s)); this.rest = rijen.filter((r) => r.nr > 3).map((r) => r.s); const br = this.groepen.map((g) => Math.max(2.5, Math.min(1.35, 9 / Math.max(1, g.length)) * g.length + 0.7)), x = [0, -(br[0] + br[1]) / 2 - 0.06, (br[0] + br[2]) / 2 + 0.06]; this.breed = Math.max(br[0] / 2, this.groepen[1].length ? br[0] / 2 + br[1] : 0, this.groepen[2].length ? br[0] / 2 + br[2] : 0);
    s.add(bouw((b) => { b.cil(40, 40, 0.1, '#1d0a34', { y: -0.5, seg: 40 }); b.cil(10.4, 11, 0.5, '#7d0b1d', { y: -0.25, seg: 56 }); b.cil(10.45, 10.45, 0.08, KLEUR.goud, { y: -0.02, seg: 56, laag: 'glans' }); b.cil(10.1, 10.1, 0.1, '#a3142b', { y: 0, seg: 56 }); b.doos(3, 0.05, 8, '#c21d36', { y: 0.065, z: 4.4, r: 0.01, stof: 'stof' }); for (const k of [-1, 1]) { b.doos(0.12, 0.06, 8, KLEUR.goud, { x: k * 1.5, y: 0.07, z: 4.4, r: 0.01, laag: 'glans' }); b.cil(0.3, 0.36, 7.4, KLEUR.goud, { x: k * 7.8, y: 3.7, z: -4.6, laag: 'glans' }); b.bol(0.5, '#fff2b8', { x: k * 7.8, y: 7.7, z: -4.6, laag: 'gloei' }); for (let i = 0; i < 5; i++) b.bol(0.95, i % 2 ? '#8a0d20' : '#b3122b', { x: k * (12.2 + i * 0.8), y: 4.4, z: -2.6 + i * 0.6, sy: 5.8, sx: 0.75, sz: 0.75 }); } }));
    s.add(neon(titel, { w: 1024, h: 190, breed: 9.4, kleur: KLEUR.goud, achter: '#4d0613', rand: '#ff5b6e', y: 7.5, z: -4.7 })); L.rand(9.7, 2.1, -4.6, 0.42, ['#fff2c0', KLEUR.goud], { y: 7.5, soort: 'loop', snel: 1.7, maat: 0.55 }); L.ring(0, 0.1, 0, 10.25, 74, [KLEUR.goud, '#ff7a86', '#fff'], { soort: 'loop', snel: 1.4, maat: 0.5 });
    this.sier = new Sier(s, L, 17).tribune({ x: -10.4, y: -0.4, z: -2.8, ry: 0.85, br: 8.6, rijen: 4, s: 1.1 }).tribune({ x: 10.4, y: -0.4, z: -2.8, ry: -0.85, br: 8.6, rijen: 4, s: 1.1, kleur: '#1d6fd1' }).klaar();
    this.tr = this.groepen.map((g, i) => { if (!g.length) return null; const T = TREDE[i], o = new THREE.Group(); o.position.set(x[i], -T.h - 3.4, -1); o.userData.levend = true; o.add(bouw((b) => F.trede(b, L, { br: br[i], h: T.h, k: T.k, lampen: 'vast' }))); const c = neon(T.t, { w: 200, h: 200, breed: 1.1, achter: null, kleur: '#7a1022', gloed: false, y: T.h / 2, z: 1.262 }); o.add(c); s.add(o); const st = Math.min(1.35, 9 / g.length), p = g.map((q, j) => { const w = new Poppetje(q.pop, { geenFiets: true, ruimte: st }); w.obj.position.set((j - (g.length - 1) / 2) * st, T.h + 0.07, 0); o.add(w.obj); return w; }); return { o, p, g, h: T.h }; });
    this.volk = this.rest.map((q, i) => { const n = this.rest.length, st = Math.min(1.5, 12 / n), w = new Poppetje(q.pop, { geenFiets: true, ruimte: st }); w.obj.position.set((i - (n - 1) / 2) * st + ((i - (n - 1) / 2) >= 0 ? 1 : -1) * 0.5, 0.06, 2.6); w.obj.rotation.y = P * 0.86 * (i - (n - 1) / 2 >= 0 ? -1 : 1); w.obj.scale.setScalar(0.92); s.add(w.obj); return w; });
    this.versier(s, L);
    s.add(L.maak()); this.vuur = new Vuurwerk(s, 2600); this.labels = []; this.zetCamera([5.5, 1.6, 9], [0.8, 1.9, -1]);
  }
  // Alles om het podium heen. X: hoe ver de ballonnenboog uit het midden staat; bij een gelijke stand zijn de treden breder en schuift alles op.
  versier(s, L) {
    const X = Math.min(8.6, Math.max(5.5, this.breed + 1.2)), ruim = X < 6.4, zij = Math.max(X + 1.35, 7.0), vloer = F.showvloer(9.95); s.add(vloer); this.spiegel = [{ y: 0.056, rond: [0, 0, 9.8], kracht: 0.26, ruw: 0.05 }]; const pl = [], lampen = [-7.2, -4.3, -1.45, 1.45, 4.3, 7.2].map((x) => [x, 9.0, -1.6]); this.mond = [];
    s.add(bouw((b) => {
      F.ballonboog(b, { z: -3.7, y: 0.05, X, H: 6.0, kl: ['#ff3d5a', '#ffc53d', '#fff4dc', '#ff7ac0'] }); F.ligger(b, -9.2, 9.2, 9.5, -1.6); for (const x of [-6, 0, 6]) b.cil(0.03, 0.03, 4, '#8f98a3', { x, y: 12, z: -1.6, seg: 6, laag: 'metaal' }); F.Bundels.lampen(b, lampen);
      for (const k of [-1, 1]) {
        this.mond.push(F.confettikanon(b, { x: k * zij, y: 0.05, z: 1.0, ry: -k * 0.9, s: 1.15 })); F.bloemen(b, { x: k * (this.breed + 0.62), y: 0.05, z: 0.35, s: 0.82, zaad: 5 + k }); F.zuil(b, { x: k * (X + 0.95), y: 0.05, z: -1.7, h: 1.05 }); F.beker(b, { x: k * (X + 0.95), y: 1.25, z: -1.7, s: 1.1, k: k < 0 ? KLEUR.goud : '#dfe6ee' });
        if (ruim) F.cadeauberg(b, { x: k * 7.0, y: 0.05, z: -3.2, ry: -k * 0.35, s: 0.8, zaad: 2 + k });
        F.koord(b, [0.52, 0.69, 0.86, 1.03].map((a) => [k * Math.sin(a) * 9.5, Math.cos(a) * 9.5]), 0.05);
      }
      F.tvcamera(b, { x: -6.1, y: 0.05, z: 5.7, ry: 2.35, s: 1.15 }); F.fotohoek(b, { x: 6.6, y: 0.05, z: 5.3, ry: -2.3, s: 1.1 }); F.ballontros(b, { x: -8.7, y: 0.05, z: 2.9, n: 8, s: 1.05, zaad: 3 }); F.ballontros(b, { x: 8.7, y: 0.05, z: 2.9, n: 8, s: 1.05, zaad: 8 });
    }));
    for (const k of [-1, 1]) { const m = F.banier(k < 0 ? 'NoWe' : 'PARTY', { k: k < 0 ? '#0b4ea2' : '#1f8a4c', b: 1.15, h: 3.9 }); m.position.set(k * 7.8, 4.6, -4.15); s.add(m); }
    pl.push([-6.1 - Math.sin(2.35) * 0.95, 5.7 - Math.cos(2.35) * 0.95, 2.35], [7.3, 5.6, -2.2], [5.6, 6.6, -2.5]); this.ploeg = new Publiek(pl.map(([x, z, ry], i) => ({ x, y: 0.05, z, ry, s: 1.3, soort: [1, 4, 7][i], doe: 'staan' }))); s.add(this.ploeg.obj); this.bundels = new F.Bundels(s, lampen, { sterk: 0.1 }); this.flits = 1;
  }
  async speel() {
    const K = this.klok, ver = 10.8 + this.breed * 1.25; geluid.fx('trommel', { d: 1.6 });
    for (const i of [2, 1, 0]) {
      const t = this.tr[i]; if (!t) continue; if (i) this.volg([t.o.position.x * 0.9, 2.6, 8.4 + t.g.length * 0.5], [t.o.position.x * 0.86, t.h * 0.8, -1], 3.4); else { this.volg([0, 2.6, 9.0 + t.g.length * 0.75], [0, 3.35, -1], 2.6); geluid.fx('trommel', { d: 1.4 }); await K.wacht(1.0); }
      const y0 = t.o.position.y; geluid.fx('whoosh'); await K.beweeg(i ? 0.5 : 0.75, (f) => { t.o.position.y = y0 * (1 - f); }, EASE.uit); geluid.fx('land'); this.schud = i ? 0.08 : 0.3; this.deeltjes.spuit({ pos: V(t.o.position.x, 0.3, 0.4), soort: 'rook', n: 16, snel: 3.4, plat: 1, kleur: '#ffdfe6' });
      t.p.forEach((p, j) => { p.zet(i === 0 ? 'juich' : 'staan'); if (i) p.emote(i === 1 ? 'juich' : 'zwaai', 6); const l = ui.label(`${i + 1}e  ${t.g[j].naam}`, t.g[j].kleur); l.style.fontSize = i ? '1.9rem' : '2.4rem'; this.labels.push([l, p, t.g.length > 2 ? (j % 2) * 0.42 : 0]); });
      if (i) { geluid.fx('goed'); this.deeltjes.spuit({ pos: V(t.o.position.x, t.h + 2, 0), n: 30, snel: 5 }); await K.wacht(0.75); }
      else {
        geluid.fx('fanfare'); geluid.fx('applaus', { n: 110 }); this.sier.juich(8); this.feest = true; ui.midden(`<div class="scorebord winnaar">${t.g.length > 3 ? `Gelijkspel tussen ${t.g.length} spelers!` : `${esc(namen(t.g))} ${t.g.length > 1 ? 'winnen' : 'wint'}!`}</div>`); for (const [i, k] of [-1, 1].entries()) this.deeltjes.spuit({ pos: this.mond[i], n: 130, snel: 9, op: 9, vx: -k * 4.5, spreid: 0.55, maat: 0.3, leven: 3.6 }); this.fontein = 2.6; this.bundels.feest = 1; this.vuur.salvo(5, { breed: 13, laag: 7, hoog: 9.5, tussen: 0.16, pijl: { z: -7, maat: 0.5, duur: 0.5, korrel: 0.45 } }); this.volk.forEach((p) => p.emote('juich', 5)); await K.wacht(1.2); this.volg([0, 4.4, ver], [0, 3.5, -1], 1.7); await K.wacht(2.5);
      }
    }
  }
  // De ranglijst komt eroverheen: namen weg en de camera laat het naambord boven uit beeld schuiven.
  achterLijst() { for (const [l] of this.labels) l.remove(); this.labels = []; this.volg([0, 3.4, 10.8 + this.breed * 1.25], [0, 1.0, -1], 2.4); }
  update(dt) {
    this.ploeg.beweeg(dt); this.bundels.beweeg(dt); if ((this.flits -= dt) < 0) { this.flits = this.feest ? tussen(0.25, 0.9) : tussen(0.8, 2.2); this.deeltjes.spuit({ pos: V(6.6 + tussen(-0.2, 0.2), 2.2, 5.0), soort: 'vonk', n: 1, snel: 0, zwaar: 0, op: 0, leven: 0.12, maat: 2.6, kleur: '#ffffff', groei: 0 }); }   // de fotograaf
    if (this.fontein > 0) { this.fontein -= dt; for (const k of [-1, 1]) this.deeltjes.spuit({ pos: V(k * (this.breed + 0.7), 0.3, 1.5), soort: 'vonk', n: 4, kleur: ['#fff6cf', KLEUR.goud], snel: 1.6, op: 8.5, zwaar: 9, leven: 1.0, maat: 0.3 }); }
    this.u.t.value += dt; this.sier.beweeg(dt); this.vuur.update(dt); for (const t of this.tr) if (t) for (const p of t.p) p.update(dt); for (const p of this.volk) p.update(dt); if (this.feest && Math.random() < dt * 5) this.deeltjes.spuit({ pos: V(tussen(-6, 6), 9, tussen(-2, 3)), n: 3, snel: 1.5, leven: 4, zwaar: 2.4 }); super.update(dt); for (const [l, p, op] of this.labels) { const v = p.obj.getWorldPosition(V(0, 0, 0)); v.y += 2.75 + op; ui.volgLabel(l, v, this.camera); } }
  weg() { for (const [l] of this.labels) l.remove(); super.weg(); }
}

// ---------------------------------------------------------------- RTV Zulthe: de winnaar van de quiz op een ouderwetse beeldbuis
const BUIS = `uniform sampler2D beeld, grafiek; uniform float t, ruis, aan, titel, over; varying vec2 vU;
float r(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){ vec2 p = vU * 2.0 - 1.0; p *= 1.0 + 0.045 * dot(p.yx, p.yx); vec2 u = p * 0.5 + 0.5; float binnen = smoothstep(0.0, 0.012, u.x) * smoothstep(0.0, 0.012, u.y) * smoothstep(1.0, 0.988, u.x) * smoothstep(1.0, 0.988, u.y);
 u.x += (r(vec2(floor(u.y * 240.0), floor(t * 24.0))) - 0.5) * (0.0016 + ruis * 0.09); u.y = fract(u.y + ruis * 0.35 * sin(t * 9.0)); float d = 0.0016; vec3 k = vec3(texture2D(beeld, u + vec2(d, 0.0)).r, texture2D(beeld, u).g, texture2D(beeld, u - vec2(d, 0.0)).b);
 vec4 g = texture2D(grafiek, u); g.a *= over * (u.y < 0.34 ? smoothstep(0.0, 1.0, titel) : 1.0); k = mix(k, g.rgb, g.a); float grijs = dot(k, vec3(0.3, 0.59, 0.11)); k = mix(vec3(grijs), k, 0.88) * vec3(1.05, 1.0, 0.93);
 float n = r(floor(u * vec2(320.0, 240.0)) + floor(t * 30.0) * 7.1); k = mix(k, vec3(n), clamp(ruis, 0.0, 1.0)); k += (n - 0.5) * 0.045; k *= 0.93 + 0.07 * sin(u.y * 960.0 * 0.75); k *= 0.985 + 0.015 * sin(t * 50.0); k += 0.05 * smoothstep(0.08, 0.0, abs(fract(u.y + t * 0.13) - 0.5)); k *= 1.0 - 0.42 * pow(length(p) * 0.72, 3.0); k = mix(vec3(0.02, 0.025, 0.03), k, binnen * aan);
 float glans = smoothstep(0.32, 0.0, abs(vU.x * 0.7 + vU.y - 1.32)) * 0.05; gl_FragColor = vec4(k + glans, 1.0);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
function uitzendbeeld(winnaars, sub) {   // alles wat de zender over het beeld heen zet
  return doek(1280, 960, (x, w, h) => {
    const T = (t, px, py, m, k, al = 'left') => { x.font = `${m}px Lilita, Impact, sans-serif`; x.textAlign = al; x.textBaseline = 'middle'; dikkeLetters(x, t, px, py, m, k); }, past = (t, m, max) => { x.font = `${m}px Lilita, Impact, sans-serif`; while (x.measureText(t).width > max && m > 20) { m *= 0.95; x.font = `${m}px Lilita, Impact, sans-serif`; } return m; };
    // zenderlogo
    x.fillStyle = '#0b4ea2'; rondRechthoek(x, 74, 66, 330, 104, 22); x.fill(); x.fillStyle = '#e0263c'; rondRechthoek(x, 74, 66, 128, 104, 22); x.fill(); x.fillRect(170, 66, 32, 104); T('RTV', 138, 121, 58, '#fff', 'center'); T('ZULTHE', 302, 121, 54, '#fff', 'center'); x.fillStyle = '#e0263c'; x.beginPath(); x.arc(1036, 118, 15, 0, TAU); x.fill(); T('LIVE', 1066, 121, 46, '#fff');
    // onderbalk met de winnaar
    x.fillStyle = 'rgba(8,20,46,.92)'; x.fillRect(74, 640, 1132, 128); x.fillStyle = '#ffc53d'; x.fillRect(74, 640, 16, 128); const m = past(winnaars, 68, 760); T(winnaars, 118, 688, m, '#fff'); T(sub, 118, 741, 34, '#ffd98a'); x.fillStyle = '#e0263c'; x.fillRect(934, 640, 272, 128); T(winnaars === 'Geen winnaar' ? 'HELAAS' : 'WINNAAR', 1070, 706, 50, '#fff', 'center');
    // sponsorbanner
    x.fillStyle = '#ffc53d'; x.fillRect(74, 768, 1132, 104); x.fillStyle = '#fff4dc'; x.fillRect(74, 768, 1132, 9); x.fillStyle = '#17060a'; const b = 'De Quiz - Powered by Van Slooten Tweewielers', q = past(b, 52, 990); x.font = `${q}px Lilita, Impact, sans-serif`; x.textAlign = 'center'; x.fillText(b, 690, 826); const fx = 134, fy = 826; x.strokeStyle = '#17060a'; x.lineWidth = 6; x.lineCap = x.lineJoin = 'round'; for (const k of [-27, 27]) { x.beginPath(); x.arc(fx + k, fy + 9, 19, 0, TAU); x.stroke(); } x.beginPath(); x.moveTo(fx - 27, fy + 9); x.lineTo(fx - 11, fy - 18); x.lineTo(fx + 17, fy - 18); x.lineTo(fx + 1, fy + 9); x.lineTo(fx - 27, fy + 9); x.moveTo(fx - 11, fy - 18); x.lineTo(fx + 1, fy + 9); x.moveTo(fx + 27, fy + 9); x.lineTo(fx + 13, fy - 28); x.lineTo(fx + 24, fy - 30); x.moveTo(fx - 18, fy - 24); x.lineTo(fx - 5, fy - 24); x.stroke();
  });
}
export class TvShow extends Toneel {
  constructor(klok, studio, winnaars, sub) {
    super({ fov: 32 }); this.contactVloer = null; this.klok = klok; this.St = studio; const s = this.scene, L = new Lampjes(); s.background = new THREE.Color('#3a2418'); this.omgevingSterk = 0.35; basisLicht(s, { vanaf: [-5, 9, 9], bereik: 9, zon: 1.15, hemel: 0.55, lucht: '#ffdcb0', grond: '#6a3a22', kleur: '#ffd9a0' });
    const papier = textuur(doek(256, 256, (x) => { x.fillStyle = '#8a4a2a'; x.fillRect(0, 0, 256, 256); for (const [a, b] of [[64, 64], [192, 192], [192, 64], [64, 192]]) { const o = a === b; x.fillStyle = o ? '#d98a3a' : '#a85a2e'; x.beginPath(); x.arc(a, b, 56, 0, TAU); x.fill(); x.fillStyle = o ? '#f0b55a' : '#c9743a'; x.beginPath(); x.arc(a, b, 38, 0, TAU); x.fill(); x.fillStyle = '#6a3018'; x.beginPath(); x.arc(a, b, 18, 0, TAU); x.fill(); } }), { herhaal: [9, 4.5] }); const muur = new THREE.Mesh(new THREE.PlaneGeometry(26, 13), new THREE.MeshStandardMaterial({ map: papier, roughness: 0.95 })); muur.position.set(0, 4.5, -2.4); muur.receiveShadow = true; s.add(muur);
    this.rt = new THREE.WebGLRenderTarget(960, 720, { type: THREE.HalfFloatType, samples: 2 }); this.cam = new THREE.PerspectiveCamera(30, 4 / 3, 0.1, 200); this.gr = textuur(uitzendbeeld(winnaars.length ? namen(winnaars) : 'Geen winnaar', sub)); this.u = { beeld: { value: this.rt.texture }, grafiek: { value: this.gr }, t: { value: 0 }, ruis: { value: 1 }, aan: { value: 1 }, titel: { value: 0 }, over: { value: 1 } }; this.aap = new Reclame();
    const buis = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.3), new THREE.ShaderMaterial({ vertexShader: UV, fragmentShader: BUIS, uniforms: this.u })); buis.position.set(-0.55, 3.0, 0.86); s.add(buis); this.buis = buis;
    s.add(bouw((b) => {
      b.doos(26, 0.3, 14, '#6a3a22', { y: -0.95, z: 3, stof: 'hout' }); b.van('stof', () => { b.cil(4.6, 4.6, 0.05, '#a3142b', { y: -0.76, z: 3.4, seg: 60 }); b.cil(3.9, 3.9, 0.06, '#e8c98a', { y: -0.755, z: 3.4, seg: 60 }); b.cil(3.5, 3.5, 0.07, '#a3142b', { y: -0.75, z: 3.4, seg: 60 }); });
      televisie(b, s, L);
    }));
    // ingelijste vlaggen: plat achter glas, met een rand wit karton eromheen
    const plaat = (naam, x, y, w) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 1.5), new THREE.MeshStandardMaterial({ map: vlagTextuur(naam), roughness: 0.28 })); f.position.set(x, y, -2.295); f.receiveShadow = true; s.add(f); }; plaat('drenthe', 4.7, 5.6, 1.6); plaat('groningen', -3.5, 6.6, 1.24); s.add(gloed('#ffcf7a', 7, { x: -5.6, y: 5.0, z: -1.6, sterk: 0.4 })); const lp = new THREE.PointLight('#ffb866', 30, 12, 1.8); lp.position.set(-4.9, 5, 1); s.add(lp); this.schijn = new THREE.PointLight('#9fc8ff', 14, 10, 1.6); this.schijn.position.set(-0.5, 3, 3); s.add(this.schijn);
    L.lijn([[-8, 7.6, -2.1], [0, 8.0, -2.1]], 0.5, [KLEUR.rood, KLEUR.goud, '#3fd27f', '#4fb4ff'], { soort: 'twinkel', snel: 1.6, maat: 0.5, zak: 0.9 }); L.lijn([[0, 8.0, -2.1], [8, 7.6, -2.1]], 0.5, [KLEUR.rood, KLEUR.goud, '#3fd27f', '#4fb4ff'], { soort: 'twinkel', snel: 1.6, maat: 0.5, zak: 0.9 }); L.lijn([[-3.2, 5.12, 0.62], [3.2, 5.12, 0.62]], 0.36, [KLEUR.rood, KLEUR.goud, '#3fd27f'], { soort: 'knipper', snel: 2, maat: 0.4 }); s.add(L.maak());
    // het beeld in de studio: dicht op de winnaar
    const d = studio.desks.filter((q) => winnaars.includes(q.s)), x0 = d.length ? Math.min(...d.map((q) => q.x)) : studio.eppo.obj.position.x, x1 = d.length ? Math.max(...d.map((q) => q.x)) : x0; this.mid = (x0 + x1) / 2; this.ruimte = Math.max(4.6, (x1 - x0) * 1.35 + 3.8); this.d = d; this.dichtbij();
  }
  dichtbij() { const af = 1.65 / Math.tan(16 * P / 180); this.zetCamera([-0.55, 3.0, 0.86 + af * 0.93], [-0.55, 3.0, 0]); }   // het tv-beeld vult eerst het hele scherm
  async speel() {
    const K = this.klok; geluid.fx('klik'); geluid.tvRuis(0.7); if (this.d.length) { this.St.sier.juich(12); for (const q of this.d) { q.p.zet('juich'); q.lamp.material.color.set('#3fe07a'); } } K.beweeg(0.75, (f) => { this.u.ruis.value = 1 - f; }); await K.wacht(0.5); geluid.fx('fanfare'); geluid.fx('applaus', { n: 100 }); this.St.vonkT = 3; if (this.d.length) for (const q of this.d) this.St.deeltjes.spuit({ pos: V(q.x, 3.4, 2.4), n: 60, snel: 5 }); K.beweeg(0.6, (f) => { this.u.titel.value = f; }); await K.wacht(1.5);
    await this.vlieg(K, V(-0.1, 3.45, 10.4), V(0, 3.15, 0), 1.9); this.volg([0.2, 3.5, 9.8], [0, 3.15, 0], 0.35); await K.wacht(2.8);
  }
  // Overschakelen naar de reclame, het aapje laten trommelen en daarna de tv uit.
  async reclame() {
    const K = this.klok, u = this.u; geluid.fx('klik'); geluid.tvRuis(0.6); geluid.muziek(null, { fade: 0.4 }); await K.beweeg(0.22, (f) => { u.ruis.value = f; }); const klaar = geluid.reclame(); this.aap.scene.environment ||= this.scene.environment; this.aap.scene.environmentIntensity = 0.6; this.opAap = true; u.over.value = 0; this.volg([-0.45, 3.02, 8.1], [-0.42, 3.0, 0], 1.5);
    await K.wacht(0.3); let geladen = false; klaar.finally(() => { geladen = true; }); await K.tot(() => geladen, 4); this.aap.begin(); K.beweeg(0.3, (f) => { u.ruis.value = 1 - f; }); await K.tot(() => this.aap.klaar, 10); geluid.fx('klik'); geluid.tvRuis(0.35); await K.beweeg(0.22, (f) => { u.ruis.value = f; }); await K.beweeg(0.2, (f) => { u.aan.value = 1 - f; });
  }
  update(dt) {
    if (this.opAap) this.aap.update(dt); else this.St.update(dt); const t = (this.u.t.value += dt), r = this.ruimte; this.cam.position.set(this.mid + Math.sin(t * 0.5) * 0.5, 2.5 + r * 0.05, 3.2 + r * 1.36); this.cam.lookAt(this.mid, 1.32 + r * 0.02, 2); this.schijn.intensity = 12 + Math.sin(t * 17) * 1.5 + Math.sin(t * 7.3) * 2; if (!this.opAap && this.d.length && Math.random() < dt * 6) this.St.deeltjes.spuit({ pos: V(this.mid + tussen(-3, 3), 5.4, 2.4), n: 4, snel: 1.4, leven: 3, zwaar: 2.4 }); super.update(dt);
  }
  teken(r, b, h, motor) {
    const oud = lampUniform.schaal.value, sch = r.shadowMap.autoUpdate; if (!this.St.scene.environment) this.St.scene.environment = this.scene.environment; r.setRenderTarget(this.rt); r.setViewport(0, 0, 960, 720); if (this.opAap || !this.warm) { const c = this.aap.camera; if (c.aspect !== 4 / 3) { c.aspect = 4 / 3; c.updateProjectionMatrix(); } this.warm = true; lampUniform.schaal.value = 720 / (2 * Math.tan(c.fov * P / 360)); r.render(this.aap.scene, c); } if (!this.opAap) { lampUniform.schaal.value = 720 / (2 * Math.tan(this.cam.fov * P / 360)); r.render(this.St.scene, this.cam); } motor.naarDoel(); motor.vakken.push({ cam: this.camera, x: 0, y: 0, w: 1, h: 1 }); r.shadowMap.autoUpdate = sch; lampUniform.schaal.value = oud; const a = b / h; if (this.camera.aspect !== a) { this.camera.aspect = a; this.camera.updateProjectionMatrix(); } r.render(this.scene, this.camera);
  }
  weg() { this.rt.dispose(); this.gr.dispose(); this.aap.weg(); super.weg(); }
}
