// Het spelbord als 3D-wereld: Las Vegas met kerst, maar dan tussen Roden en Zuidhorn.
import { Kroon } from './kroon.js';
import { THREE, DETAIL, bouw, KLEUR, Lampjes, tint, kleur, klem, meng, tussen, kies, TAU, zaadje, kerstboom, vlag, bord as neon, gloed, doek, textuur, pompeblad } from '../gedeeld/hulp.js';
import { basisLicht } from '../gedeeld/licht.js';
import { laadPlaatje } from '../gedeeld/iconen.js';
import { Poppetje } from '../gedeeld/poppetje.js';
import { Toneel, sneeuwval, EASE } from './motor.js';
import { maakPlan, SOORTEN, PLATEAUS, grond, omtrek } from './bordplan.js';
import { bouwWereld } from './wereld.js';
import { Ruimte } from './ruimte.js';
import { zetPlaatsnamen } from './plaatsnamen.js';
import { Eppo, Douwe } from './figuren.js';
import * as D from './decor.js';
import { geluid } from './geluid.js';
import { ui } from './ui.js';

const plateauHoogtes = () => PLATEAUS.map((p) => p.y);
const P = Math.PI, NAMEN = Object.keys(SOORTEN);
// De starttegel: een geblokte finishstreep dwars over een rode tegel
function finishprint(x, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.clip(); x.fillStyle = '#d8232f'; x.fillRect(cx - r, cy - r, r * 2, r * 2); const v = r * 2 / 10, h = v * 4;
  x.fillStyle = '#ffc53d'; x.fillRect(cx - r, cy - h / 2 - 9, r * 2, h + 18); for (let i = 0; i < 10; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#fff' : '#17161b'; x.fillRect(cx - r + i * v, cy - h / 2 + j * v, v + 0.5, v + 0.5); } x.restore();
}
let _atlas = null;
function atlas() {   // alle tegeliconen in één plaatje
  if (_atlas) return _atlas; const c = doek(1024, 768, (x) => x.clearRect(0, 0, 1024, 768)); _atlas = textuur(c); _atlas.userData.gedeeld = true;
  Promise.all(NAMEN.map((n) => laadPlaatje(SOORTEN[n].ic, 256))).then((l) => { const x = c.getContext('2d'); l.forEach((im, i) => { const a = (i % 4) * 256, b = Math.floor(i / 4) * 256; if (NAMEN[i] === 'start') finishprint(x, a + 128, b + 128, 122); else if (im) x.drawImage(im, a + 34, b + 34, 188, 188); }); _atlas.needsUpdate = true; }); return _atlas;
}
const dobbelTex = {};
function dobbelTextuur(n) { return dobbelTex[n] ||= (() => { const t = textuur(doek(256, 256, (x) => { x.fillStyle = '#fff8e8'; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#ffc53d'; x.lineWidth = 22; x.strokeRect(11, 11, 234, 234); x.fillStyle = ['#e0263c', '#1d6fd1', '#1fa35c', '#e0263c', '#8a3ffc'][n % 5]; x.font = `${n > 9 ? 138 : 176}px Lilita, Impact`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(n), 128, 138); })); t.userData.gedeeld = true; return t; })(); }

export class Dobbelsteen {
  constructor(max) { this.max = max; this.obj = new THREE.Group(); this.mat = new THREE.MeshStandardMaterial({ map: dobbelTextuur(1), roughness: 0.3 }); this.mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), this.mat); this.mesh.castShadow = true; this.obj.add(this.mesh, gloed('#ffd86a', 3, { sterk: 0.35 })); this.n = 1; this.t = 0; this.w = 0; this.draait = true; }
  update(dt, deeltjes) { this.t += dt; if (!this.draait) return; this.mesh.rotation.x += dt * 5.2; this.mesh.rotation.y += dt * 6.7; this.obj.children[1].material.opacity = 0.3 + Math.sin(this.t * 9) * 0.12; this.w -= dt; if (this.w < 0) { this.w = 0.075; let n; do n = 1 + Math.floor(Math.random() * this.max); while (n === this.n && this.max > 1); this.n = n; this.mat.map = dobbelTextuur(n); geluid.fx('dobbeltik', { min: 0.05 }); deeltjes?.spuit({ pos: this.obj.getWorldPosition(new THREE.Vector3()), soort: 'vonk', n: 2, kleur: [KLEUR.goud, '#fff', KLEUR.rood], snel: 2.4, leven: 0.5, maat: 0.2 }); } }
  zet(n) { this.draait = false; this.n = n; this.mat.map = dobbelTextuur(n); this.mesh.rotation.set(0, 0, 0); }
  weg() { this.obj.parent?.remove(this.obj); this.mat.dispose(); }
}

export class Bord extends Toneel {
  constructor(klok) {
    super({ fov: 38 }); this.diepte = 1; this.spiegel = [{ y: 1.4, vak: [-13, 13.6, -4.6, 8.8], kracht: 0.5, ruw: 0.03 }, { y: 6.4, vak: [-15.4, 0.6, -9.8, -2.8], kracht: 0.4, ruw: 0.04 }]; this.klok = klok; DETAIL.grof = true; this.plan = maakPlan(); this.tegels = this.plan.tegels; this.contactVloer = PLATEAUS.map((p) => { const o = omtrek(p), g = new THREE.ShapeGeometry(new THREE.Shape(o.map(([x, z]) => new THREE.Vector2(x, -z)))).rotateX(-P / 2).translate(0, p.y, 0), X = o.map((q) => q[0]), Z = o.map((q) => q[1]); return { y: p.y, op: 0.085, vorm: g, vak: [Math.min(...X) - 0.6, Math.max(...X) + 0.6, Math.min(...Z) - 0.6, Math.max(...Z) + 0.6] }; }); this.beweeg = []; this.poppen = new Map(); this.stormF = 0; this.bliksem = 0; try { this.bouw(); } finally { DETAIL.grof = false; } this.zetCamera([0, 31, 53], [0, 1.2, -2]);
  }
  bouw() {
    const s = this.scene, L = new Lampjes(), T = this.tegels; this.omgevingSterk = 0.34; s.fog = new THREE.Fog('#b09ae2', 48, 190); this.sfeer = { rand: '#a894d6', nevel: 'mist', nevelY: [0.5, -11], nevelSterk: 0.8 }; this.fogKleur = s.fog.color.clone(); this.hemel = D.lucht('#1d2c78', '#6d5abf', '#ffb283', 185); s.add(this.hemel); this.licht = basisLicht(s, { vanaf: [16, 40, 26], bereik: 38, ver: 120, zon: 2.0, hemel: 0.95, lucht: '#c9d0ff', grond: '#8a5f9a', map: 2048 }); this.lichtBasis = [this.licht.zon.intensity, this.licht.hemel.intensity];
    this.wereld = bouwWereld(this, this.plan); s.add(this.wereld.L.maak());
    // --- pad: rode loper op de eilanden, sokkels onder de tegels op de hangbrug
    const opStuk = (c, f) => c.stukken.some((q) => f >= q.a - 0.0005 && f <= q.b + 0.0005); for (const c of this.plan.curves) for (const m of this.loper(c)) s.add(m);
    s.add(bouw((b) => { const Y = plateauHoogtes(); for (const t of T) { if (Y.some((y) => Math.abs(y - t.pos.y) < 0.04)) continue; const h = 0.24; b.cil(1.16, 1.24, h, '#fff1dc', { x: t.pos.x, y: t.pos.y + 0.04 - h / 2, z: t.pos.z, seg: 26, onder: '#a48fc0' }); } }));
    this.bouwTegels();
    for (const c of this.plan.curves) { const n = Math.round(c.curve.getLength() / 0.62), k = c.naam === 'hoofd' ? [KLEUR.goud, '#fff3c9'] : [KLEUR.rood, KLEUR.goud]; for (let i = 0; i < n; i++) { if (opStuk(c, i / n)) continue; const p = c.curve.getPointAt(i / n), t = c.curve.getTangentAt(i / n), x = -t.z, z = t.x, q = Math.hypot(x, z) || 1; for (const kant of [-1, 1]) L.lamp(p.x + x / q * kant * 1.26, p.y + 0.12, p.z + z / q * kant * 1.26, k[i % 2], { soort: 'loop', snel: 1.1, fase: (i % 10) / 10, maat: 0.42 }); } }
    this.fruitT = 4;
    // zoeklichten
    this.zoek = [[-20, -30, '#8fd0ff'], [24, -30, '#ffd98a'], [0, -34, '#ff9ab4']].map(([x, z, k], i) => { const c = new THREE.Mesh(new THREE.ConeGeometry(5, 46, 20, 1, true).translate(0, -23, 0).rotateX(P), new THREE.MeshBasicMaterial({ color: k, transparent: true, opacity: 0.09, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false, fog: false })); c.position.set(x, 6, z); c.userData.vrij = true; s.add(c); return { c, i }; });
    // startboog
    const st = T[0].pos; s.add(bouw((b) => { for (const x of [-1.9, 1.9]) { b.cil(0.2, 0.26, 4.4, '#fff', { x: st.x + x, y: 2.2, z: st.z - 2.1 }); for (let i = 0; i < 6; i++) b.ring(0.24, 0.06, KLEUR.rood, { x: st.x + x, y: 0.4 + i * 0.7, z: st.z - 2.1, rx: P / 2 + 0.35 }); b.bol(0.34, KLEUR.sneeuw, { x: st.x + x, y: 4.5, z: st.z - 2.1, sy: 0.7 }); } })); this.startbord = neon('START', { w: 512, h: 170, breed: 4.4, kleur: KLEUR.goud, achter: '#8a0d20', rand: '#fff', dubbel: true, x: st.x, y: 4.3, z: st.z - 2.0 }); s.add(this.startbord);
    // de ruimtekaart: wat staat waar? Zo krijgen Eppo en Douwe een vrije plek en de camera vrij zicht
    this.ruimte = new Ruimte().leg(s); for (const g of this.publiek.groepen) for (const q of g.l) if (typeof q.doe !== 'function') this.ruimte.zuil(q.x, q.z, 0.3, q.y, q.y + 1.3); for (let i = 0; i < 220; i++) { const q = this.spoorCurve.getPointAt(i / 220); this.ruimte.zuil(q.x, q.z, 0.7, q.y, q.y + 2.2); }
    for (const [x, z, r, y] of this.wereld.vrijhouden) this.ruimte.zuil(x, z, r, y, y + 2.4); this.plaatsen = zetPlaatsnamen(this);
    // praatpodium: daar staan Eppo en Douwe tijdens de intro, zodat het tekstvak ze niet bedekt
    const PL = new Lampjes(); PL.lijn([[-5, 1.95, 23.75], [5, 1.95, 23.75]], 0.4, [KLEUR.goud, KLEUR.rood], { soort: 'loop', snel: 1.5, maat: 0.4 }); this.podium = new THREE.Group(); this.podium.add(bouw((b) => { b.doos(10.2, 1.9, 2.4, '#7d0b1d', { y: 0.95, z: 22.5, r: 0.1 }); for (let i = 0; i < 29; i++) { const x = -4.9 + i * 0.35; b.cil(0.17, 0.21, 1.72, i % 2 ? '#a3142b' : '#8a0f22', { x, y: 0.9, z: 23.66, seg: 10, onder: '#5a0716' }); b.bol(0.075, KLEUR.goud, { x, y: 0.06, z: 23.8, laag: 'glans', seg: 7 }); } b.doos(10.5, 0.16, 2.6, KLEUR.goud, { y: 1.87, z: 22.5, r: 0.06, laag: 'glans' }); b.doos(10.1, 0.04, 2.2, '#c21d36', { y: 1.96, z: 22.5, r: 0.01 }); }), PL.maak()); this.podium.visible = false; s.add(this.podium);
    s.add(L.maak(), sneeuwval(1300, 96, 34, 80)); DETAIL.grof = false; this.eppo = new Eppo(); this.douwe = new Douwe(); this.eppo.obj.visible = this.douwe.obj.visible = false; s.add(this.eppo.obj, this.douwe.obj); this.vuurT = 3;
    // regen voor het onweer
    const rg = new THREE.BufferGeometry(), rn = 1100, rp = new Float32Array(rn * 6); for (let i = 0; i < rn; i++) { const x = tussen(-34, 34), y = Math.random() * 30, z = tussen(-28, 32); rp.set([x, y, z, x - 0.25, y + 1.1, z], i * 6); } rg.setAttribute('position', new THREE.BufferAttribute(rp, 3)); this.regen = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: '#c9dcff', transparent: true, opacity: 0 })); this.regen.visible = false; this.regen.frustumCulled = false; s.add(this.regen);
  }
  // Beste camerastand voor een punt: recht van voren, tenzij daar iets voor staat.
  camera_(p, doelen, af, hoog) { let best = null; for (const h of [hoog, hoog * 1.3, hoog * 0.8, hoog * 1.6]) for (const g of [0, 0.22, -0.22, 0.45, -0.45, 0.7, -0.7]) { const c = new THREE.Vector3(p.x + Math.sin(g) * af, p.y + h, p.z + Math.cos(g) * af); let n = 0; for (const d of doelen) n += Math.min(8, this.ruimte.tussen(c, d)); const w = n * 3 + Math.abs(g) * 5 + Math.abs(h - hoog) * 0.7 + (this.ruimte.vol(c.x, c.y, c.z) ? 20 : 0); if (!best || w < best.w - 0.01) best = { w, c, g, h }; } return best; }
  // Vrije plek naast een speler voor een figuur (Eppo of Douwe), met de camera die er het best bij past.
  plaatsBij(q, f) { const V3 = (a, b, c) => new THREE.Vector3(a, b, c);
    const groot = f === this.douwe, r = groot ? 1.3 : 1.05, hoogte = groot ? 3.7 : 2.7, af = groot ? 10.6 : 8.2, hc = groot ? 5.0 : 4.2, anderen = [...this.poppen.values()].map((p) => p.obj.position).filter((p) => p.distanceTo(q) > 0.05); let best = null;
    for (const kant of [1, -1]) for (const h of [0.05, 0.4, -0.35, 0.75, -0.7]) for (const d of [2.5, 2.8, 3.2, 3.6]) for (const op of [0.25, 0.7, 1.3, 2.0]) { const x = q.x + Math.cos(h) * d * kant, z = q.z - Math.sin(h) * d, y = q.y + op; const n = this.ruimte.bezet(x, z, r, y, y + hoogte); let w = n * 5 + Math.abs(h) * 3 + (d - 2.5) * 1.2 + op * 1.6 + (kant < 0 ? 0.8 : 0); if (n < 6) { const k = V3((q.x + x) / 2, q.y + hc, (q.z + z) / 2 + af); for (const [zx, zy] of [[0, 0.5], [0, 0.85], [-0.8, 0.45], [0.8, 0.45]]) w += Math.min(4, this.ruimte.tussen(k, V3(x + zx * r, y + hoogte * zy, z), 1.6)) * 0.9; } for (const a of anderen) if (Math.hypot(a.x - x, a.z - z) < r + 0.5 && Math.abs(a.y - y) < 3) w += 9; if (!best || w < best.w) best = { w, n, x, y, z, kant }; }
    const til = Math.max(0, best.y - q.y - 0.25), pos = new THREE.Vector3(best.x, best.y, best.z), mid = new THREE.Vector3((q.x + best.x) / 2, q.y, (q.z + best.z) / 2), cam = this.camera_(mid, [q.clone().setY(q.y + 1), pos.clone().setY(pos.y + hoogte * 0.45), pos.clone().setY(pos.y + hoogte * 0.85)], af + til * 0.9, hc + til * 0.4), naarCam = Math.atan2(cam.c.x - pos.x, cam.c.z - pos.z);
    return { pos, ry: naarCam * 0.8 - best.kant * 0.22, bezet: best.n, zicht: cam.w, volg: [cam.c, new THREE.Vector3(mid.x, q.y + (groot ? 1.45 : 0.35) + til * 0.6, mid.z)] };
  }
  loper({ curve, naam, stukken }) {   // rode loper met gouden rand, behalve waar een trap of brug ligt
    const uit = (f) => stukken.some((q) => f > q.a && f < q.b);
    const n = Math.round(curve.getLength() * 2.2), pos = [], kl = [], idx = [], nor = [], R = naam === 'ijs' ? kleur('#4a86c8') : kleur('#a3142b'), R2 = naam === 'ijs' ? kleur('#5b98d8') : kleur('#b91c35'), G = kleur('#e2a52c'), vorm = [[-1.42, -0.05, G], [-1.38, 0.05, G], [-1.12, 0.07, G], [-1.11, 0.06, R], [1.11, 0.06, R], [1.12, 0.07, G], [1.38, 0.05, G], [1.42, -0.05, G]];
    for (let i = 0; i <= n; i++) { const p = curve.getPointAt(Math.min(1, i / n)), t = curve.getTangentAt(Math.min(1, i / n)), x = -t.z, z = t.x, q = Math.hypot(x, z) || 1; for (const [a, h, k] of vorm) { pos.push(p.x + x / q * a, p.y + h, p.z + z / q * a); nor.push(0, 1, 0); const c = k === R && Math.floor(i / 3) % 2 ? R2 : k; kl.push(c.r, c.g, c.b); } if (i < n && !uit((i + 0.5) / n)) for (let j = 0; j < vorm.length - 1; j++) { const a = i * vorm.length + j, b = a + vorm.length; idx.push(a, a + 1, b, b, a + 1, b + 1); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(kl, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, side: THREE.DoubleSide })); m.receiveShadow = true; m.userData.vrij = true; if (naam !== 'hoofd') m.position.y = -0.012; return [m];
  }
  bouwTegels() {
    if (this.tegelGroep) { this.scene.remove(this.tegelGroep); this.tegelGroep.traverse((n) => n.geometry?.dispose()); } const T = this.tegels;
    const g = this.tegelGroep = bouw((b) => { for (const t of T) { const k = t.op ? '#5b5470' : t.soort === 'start' ? '#c21d36' : SOORTEN[t.soort].kleur, m = t.soort === 'start' ? 1.45 : 1.08; b.cil(m, m + 0.07, t.op ? 0.12 : 0.2, k, { x: t.pos.x, y: t.pos.y + (t.op ? 0.1 : 0.14), z: t.pos.z, seg: 30, laag: t.op ? 'mat' : 'glans', onder: tint(k, -0.4) }); b.ring(m, t.op ? 0.045 : 0.065, t.op ? '#8d86a3' : '#fff3d6', { x: t.pos.x, y: t.pos.y + (t.op ? 0.16 : 0.235), z: t.pos.z, rx: P / 2, laag: 'glans' }); } });
    const pos = [], uv = [], idx = []; T.filter((t) => !t.op).forEach((t, i) => { const m = t.soort === 'start' ? 1.42 : 0.96, s = NAMEN.indexOf(t.soort), u = (s % 4) / 4, v = 1 - Math.floor(s / 4) / 3; const h = t.soort === 'start' ? this.plan.richting(t.id) : 0, c = Math.cos(h), z = Math.sin(h); for (const [a, b] of [[-m, m], [m, m], [m, -m], [-m, -m]]) pos.push(t.pos.x + a * c + b * z, t.pos.y + 0.2465, t.pos.z - a * z + b * c);   // de finishstreep ligt dwars op de looprichting
      uv.push(u, v - 1 / 3, u + 0.25, v - 1 / 3, u + 0.25, v, u, v); idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); });
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); q.setIndex(idx); q.computeVertexNormals(); if (!this.icMat) this.icMat = new THREE.MeshStandardMaterial({ map: atlas(), transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 }); const m = new THREE.Mesh(q, this.icMat); m.receiveShadow = true; m.renderOrder = 1; g.add(m); this.scene.add(g);
  }

  // ---------------------------------------------------------------- spelers op het bord
  zetSpelers(lijst) { this.kroon ??= new Kroon(this); for (const s of lijst) { const p = new Poppetje(s.pop); p.maat = lijst.length > 8 ? 1.0 : 1.12; p.obj.scale.setScalar(p.maat); if (lijst.length > 8) p.obj.traverse((m) => { m.castShadow = false; }); this.scene.add(p.obj); this.poppen.set(s, p); s.tegel = 0; } this.schik(); }
  plek(s, id = s.tegel) {   // staan er meer op dezelfde tegel, dan netjes om elkaar heen
    const t = this.tegels[id].pos, l = [...this.poppen.keys()].filter((x) => x.tegel === id), n = l.length, i = l.indexOf(s); if (n < 2 || i < 0) return new THREE.Vector3(t.x, t.y + 0.25, t.z); return this.plekken(id, n)[i].clone();
  }
  // Vrije plekken rond een tegel: niet in een kraam, paal of trapleuning, en altijd met vaste grond onder je voeten.
  plekken(id, n) {
    const k = `${id}:${n}`; this._plek ??= new Map(); if (this._plek.has(k)) return this._plek.get(k); const t = this.tegels[id].pos, R0 = id ? 0.92 : 1.3, Rs = id ? 0.88 : 1.2, Rb = id ? 1.34 : 1.7; let streng = true;   // streng: helemaal op de tegel of er helemaal naast, dus niet met je schoenen in de rand
    const maak = (x, z) => { const r = Math.hypot(x, z), a = t.x + x, c = t.z + z; let y = null; if (streng && r > Rs && r < Rb) return null; if (r <= R0) y = t.y + 0.25; else { const g = grond(a, c); if (g !== null && Math.abs(g - t.y) < 0.3 && [[0.35, 0], [-0.35, 0], [0, 0.35], [0, -0.35]].every(([u, w]) => grond(a + u, c + w) === g)) y = g + 0.07; } return y === null || this.ruimte.bezet(a, c, 0.3, y + 0.45, y + 2.1) > 0 ? null : new THREE.Vector3(a, y, c); };
    const zoekPlek = () => { let uit = null; if (n < 7) zoek: for (const r of [n > 4 ? 1.08 : n > 2 ? 0.86 : 0.7, 0.9, 1.1, 1.3]) for (let d = 0; d < 12; d++) { const l = Array.from({ length: n }, (_, i) => { const a = i / n * TAU + 0.6 + d * TAU / n / 12; return maak(Math.cos(a) * r, Math.sin(a) * r); }); if (l.every(Boolean)) { uit = l; break zoek; } }
    if (!uit) { const kan = [maak(0, 0) || new THREE.Vector3(t.x, t.y + 0.25, t.z)]; for (let r = 0.7; r < 2.7; r += 0.14) for (let q = 0; q < 26; q++) { const a = q / 26 * TAU + r * 2, p = maak(Math.cos(a) * r, Math.sin(a) * r); if (p) kan.push(p); } for (const af of [1.0, 0.92, 0.84, 0.76, 0.68, 0.58, 0.48, 0.36, 0.2, 0]) { const l = []; for (const p of kan) if (l.length < n && l.every((q) => Math.hypot(q.x - p.x, q.z - p.z) >= af)) l.push(p); if (l.length >= n) { uit = l; uit.af = af; break; } } uit ??= Array.from({ length: n }, () => kan[0]); } return uit; };
    let uit = zoekPlek(); if ((uit.af ?? 1) < 0.84) { streng = false; const ruim = zoekPlek(); if ((ruim.af ?? 1) > (uit.af ?? 1)) uit = ruim; }   // op een smalle trap mag het wel, anders sta je in elkaar
    this._plek.set(k, uit); return uit;
  }
  // Iedereen die te dicht bij punt o staat krijgt een plek ernaast, zodat daar iets groots neergezet kan worden.
  uitwijk(o, p0) {
    const weg = [...this.poppen.values()].filter((p) => p !== p0 && Math.hypot(p.obj.position.x - o.x, p.obj.position.z - o.z) < 2.3), kan = [], vast = [...this.poppen.values()].filter((p) => p !== p0 && !weg.includes(p)).map((p) => p.obj.position);
    for (let x = -4.6; x <= 4.6; x += 0.46) for (let z = -3; z <= 3; z += 0.46) { if (Math.abs(x) < 1.75 && z > -2) continue; const a = o.x + x, c = o.z + z, t = this.tegels.find((q) => Math.hypot(q.pos.x - a, q.pos.z - c) < 0.95 && Math.abs(q.pos.y - o.y) < 1.4), g = t ? t.pos.y + 0.25 : grond(a, c); if (g === null || Math.abs(g - o.y) > 1.5) continue; if (!t && this.tegels.some((q) => Math.hypot(q.pos.x - a, q.pos.z - c) < 1.4 && Math.abs(q.pos.y - o.y) < 1.4)) continue; if (this.ruimte.bezet(a, c, 0.32, g + 0.45, g + 2.1) > 0) continue; kan.push(new THREE.Vector3(a, t ? g : g + 0.07, c)); }
    return weg.map((p) => { const v = p.obj.position; let b = null, w = 1e9; for (const k of kan) { if (vast.some((q) => Math.hypot(q.x - k.x, q.z - k.z) < 0.85)) continue; const d = Math.hypot(k.x - v.x, k.z - v.z) + (k.z > o.z + 0.9 ? 1.5 : 0); if (d < w) { w = d; b = k; } } if (!b) return null; vast.push(b); return [p, v.clone(), b]; }).filter(Boolean);
  }
  schik(behalve = null, duur = 0.3) { for (const [s, p] of this.poppen) p.krap = [...this.poppen.keys()].filter((x) => x.tegel === s.tegel).length > 3; for (const [s, p] of this.poppen) if (s !== behalve) { const a = p.obj.position.clone(), b = this.plek(s), r = this.plan.richting(s.tegel), n = [...this.poppen.keys()].filter((x) => x.tegel === s.tegel).length, af = n > 1 ? this.plekken(s.tegel, n).af ?? 1 : 1, m0 = p.obj.scale.x, m1 = p.maat * klem(af / 0.68, 0.6, 1); if (Math.abs(m1 - m0) > 0.005) { if (duur) this.klok.beweeg(duur, (f) => p.obj.scale.setScalar(m0 + (m1 - m0) * f)); else p.obj.scale.setScalar(m1); } if (duur && a.distanceTo(b) > 0.02 && a.lengthSq() > 0) this.klok.beweeg(duur, (f) => p.obj.position.lerpVectors(a, b, f)); else p.obj.position.copy(b); p.rust = r * 0.5; } }
  // Een poppetje loopt gewoon over de grond naar punt b, en kiest de route waar de minste spullen in de weg staan.
  async loopNaar(s, b, snel = 4.4) {
    const p = this.poppen.get(s); if (!p) return; const a = p.obj.position.clone(), T0 = this.tegels[0].pos, hoog = (x, z) => (Math.hypot(x - T0.x, z - T0.z) < 1.2 ? T0.y + 0.25 : (grond(x, z) ?? Math.min(a.y, b.y)));
    const wegen = [[(a.x + b.x) / 2, (a.z + b.z) / 2], [b.x, a.z], [b.x * 0.5 + a.x * 0.5, a.z], [a.x, b.z]].map(([x, z]) => new THREE.QuadraticBezierCurve3(new THREE.Vector3(a.x, 0, a.z), new THREE.Vector3(x, 0, z), new THREE.Vector3(b.x, 0, b.z))); let c = wegen[0], beste = Infinity;
    for (const w of wegen) { let n = w.getLength() * 0.4; for (let i = 2; i < 24; i++) { const q = w.getPointAt(i / 24), y = hoog(q.x, q.z); n += this.ruimte.bezet(q.x, q.z, 0.25, y + 0.45, y + 1.8); } if (n < beste - 0.01) { beste = n; c = w; } }
    const L = c.getLength(); if (L < 0.05) { p.obj.position.copy(b); return; } const q = new THREE.Vector3(), d = new THREE.Vector3(); let y = a.y; p.rust = undefined; p.lopend = true; p.zet('staan');
    await this.klok.elk((dt, t) => { const f = Math.min(1, t * snel / L); c.getPointAt(f, q); c.getTangentAt(f, d); y += (hoog(q.x, q.z) - y) * (1 - Math.exp(-dt * 16)); p.obj.position.set(q.x, y, q.z); p.snelheid = snel / 3.4; let h = (Math.atan2(d.x, d.z) - p.obj.rotation.y) % TAU; if (h > P) h -= TAU; if (h < -P) h += TAU; p.obj.rotation.y += h * (1 - Math.exp(-dt * 13)); return f >= 1; });
    p.obj.position.copy(b); p.snelheid = 0; p.lopend = false;
  }
  // Na het bepalen van de volgorde loopt iedereen op zijn beurt naar de starttegel.
  async naarStart(volg) { for (const s of volg) s.tegel = 0; const plek = new Map(volg.map((s) => [s, this.plek(s)])), rust = this.plan.richting(0) * 0.5, stap = Math.min(0.3, 2.6 / volg.length); await Promise.all(volg.map(async (s, i) => { await this.klok.wacht(i * stap); await this.loopNaar(s, plek.get(s)); const p = this.poppen.get(s); if (p) p.rust = rust; })); this.schik(null, 0.25); }
  async stap(s, naar, i, snel = 1) {
    const p = this.poppen.get(s), a = p.obj.position.clone(), b = this.tegels[naar].pos.clone(); b.y += 0.25; const h = Math.atan2(b.x - a.x, b.z - a.z), van = s.tegel; s.tegel = naar; p.krap = false; if (p.obj.scale.x < p.maat - 0.01) { const m0 = p.obj.scale.x; this.klok.beweeg(0.25, (f) => p.obj.scale.setScalar(m0 + (p.maat - m0) * f)); } geluid.fx('whoosh', { min: 9 }); p.zet('spring'); if (p.fiets) p.zet('staan'); p.snelheid = p.fiets ? 1.6 : 0;
    const r0 = p.obj.rotation.y; let dr = (h - r0) % TAU; if (dr > P) dr -= TAU; if (dr < -P) dr += TAU;
    const w = this.plan.weg(van, naar), hop = Math.max(1, Math.round(w.lengte / 2.1));   // een trap neem je met een paar sprongetjes over de treden
    if (w.lengte < 4.1) await this.klok.beweeg(0.33 / snel, (f) => { p.obj.position.lerpVectors(a, b, f); p.obj.position.y += Math.sin(f * P) * (p.fiets ? 0.35 : 0.75); p.obj.rotation.y = r0 + dr * Math.min(1, f * 2.2); }, null);
    else { const m0 = w.punt(0), q = new THREE.Vector3(); let vx = a.x, vz = a.z, ry = r0; await this.klok.beweeg(0.24 * hop / snel, (f) => { const u = w.punt(f), g = (f * hop) % 1; q.set(u.x + (a.x - m0.x) * (1 - f), u.y + 0.25 + (a.y - m0.y - 0.25) * Math.max(0, 1 - f * 3) + Math.sin(g * P) * (p.fiets ? 0.16 : 0.5), u.z + (a.z - m0.z) * (1 - f)); if (Math.hypot(q.x - vx, q.z - vz) > 0.02) { let d = (Math.atan2(q.x - vx, q.z - vz) - ry) % TAU; if (d > P) d -= TAU; if (d < -P) d += TAU; ry += d * 0.35; p.obj.rotation.y = ry; vx = q.x; vz = q.z; } p.obj.position.copy(f >= 1 ? b : q); }, null); } geluid.fx('tegel', { n: i, min: 0 }); this.deeltjes.spuit({ pos: b, soort: 'vonk', n: 7, kleur: [SOORTEN[this.tegels[naar].soort].kleur, '#fff'], snel: 2.2, op: 1.2, leven: 0.45 }); p.zet('staan');
  }
  kijkNaar(s, o = {}) { const p = s.isVector3 ? s : this.poppen.get(s).obj.position, a = o.af ?? 9.2, h = o.hoog ?? 6.4, c = this.camera_(p, [new THREE.Vector3(p.x, p.y + 1.1, p.z)], a, h).c; this.volg([c.x + (o.x || 0), c.y, c.z], [p.x + (o.x || 0) * 0.6, p.y + (o.kijk ?? 1.35), p.z - 0.4], o.soepel ?? 3.2); }
  overzicht(soepel = 1.6) { this.volg([0, 31, 53], [0, 1.2, -2], soepel); }

  // ---------------------------------------------------------------- figuren
  toonFiguur(f, pos, schaal = 1, draai = 0, zweef = false) { f.zweef(zweef); f.obj.position.copy(pos); f.obj.scale.setScalar(schaal); f.obj.rotation.y = draai; if (!f.obj.visible) { f.obj.visible = true; this.deeltjes.spuit({ pos: pos.clone().setY(pos.y + 1), soort: 'rook', n: 26, snel: 3.4, maat: 1, kleur: f === this.eppo ? '#ffe9c0' : '#a9c8ee' }); geluid.fx('plof'); this.klok.beweeg(0.45, (q) => f.obj.scale.setScalar(schaal * Math.max(0.01, EASE.veer(q))), null); } }
  // Figuur naast een speler zetten: vrije plek zoeken, camera erbij, en daar op een zweefplatform.
  figuurBij(f, q, o = {}) { const w = this.plaatsBij(q, f); this.volg(...w.volg, o.soepel ?? 3.2); if (o.toon !== false) this.toonFiguur(f, w.pos, f === this.douwe ? 0.98 : 0.92, w.ry, true); return w; }
  verbergFiguur(f) { if (!f.obj.visible) return; this.deeltjes.spuit({ pos: f.obj.position.clone().setY(f.obj.position.y + 1), soort: 'rook', n: 14, snel: 3.6, maat: 0.75, kleur: '#c4b8a6', alfa: 0.26 }); geluid.fx('plof'); f.obj.visible = false; f.praat = false; }
  async storm(aan) { const a = this.stormF, b = aan ? 1 : 0; if (aan) { this.regen.visible = true; geluid.sfeer('storm'); } else geluid.sfeer('dorp'); await this.klok.beweeg(aan ? 1.3 : 1.6, (f) => { this.stormF = meng(a, b, f); }); if (!aan) this.regen.visible = false; }
  flits() { this.bliksem = 1; ui.flits(0.75); geluid.fx('donder', { min: 0.2 }); this.schud = Math.max(this.schud, 0.35);
    // bliksemschicht
    const x = tussen(-16, 16), pts = []; let px = x, y = 34; while (y > 2) { pts.push(new THREE.Vector3(px, y, -26)); px += tussen(-2.4, 2.4); y -= tussen(2, 4.4); } const m = bouw((b) => { for (let i = 1; i < pts.length; i++) b.tussen(pts[i - 1], pts[i], 0.16, '#eaf4ff', { laag: 'gloei', seg: 4 }); }); this.scene.add(m); this.klok.wacht(0.22).then(() => { this.scene.remove(m); m.traverse((n) => n.geometry?.dispose()); }); }
  munten(pos, n, weg = false) { this.deeltjes.spuit({ pos: pos.clone().setY(pos.y + (weg ? 1.6 : 2.4)), n: Math.min(60, 6 + Math.abs(n) * 2), kleur: [KLEUR.goud, '#ffe08a', '#c98a12'], snel: weg ? 5 : 3, maat: 0.24, op: weg ? 4 : 2.5, leven: 1.5 }); }
  vuurwerk(pos) { const p = pos || new THREE.Vector3(tussen(-20, 20), tussen(17, 24), tussen(-30, -20)), k = kies([[KLEUR.goud, '#fff'], [KLEUR.rood, '#ff9ab4'], ['#4fc3ff', '#fff'], ['#7dffa0', '#fff']]); this.deeltjes.spuit({ pos: p, soort: 'vonk', n: 70, kleur: k, snel: 9, maat: 0.7, leven: 1.5, zwaar: 3 }); }

  update(dt) {
    for (const q of this.beweeg) q.beweeg(dt, this.t); for (const v of this.vlaggen) v.wapper(this.t * (1 + this.stormF * 0.8)); for (const z of this.zoek) { z.c.rotation.x = Math.sin(this.t * 0.35 + z.i * 2) * 0.35 + 0.2; z.c.rotation.z = Math.cos(this.t * 0.27 + z.i) * 0.5; }
    this.fruitT -= dt; if (this.fruitT < 0) { this.fruitT = tussen(5, 9); const q = Math.floor(Math.random() * 6); this.reus.draai(this.klok, Math.random() < 0.3 ? [q, q, q] : [q, (q + 2) % 6, (q + 3) % 6]); }
    this.vuurT -= dt; if (this.vuurT < 0 && this.stormF < 0.1) { this.vuurT = tussen(3, 7); this.vuurwerk(); }
    for (const [s, p] of this.poppen) { if (p.rust !== undefined && p.pose === 'staan' && !p.lopend) { let d = (p.rust - p.obj.rotation.y) % TAU; if (d > P) d -= TAU; if (d < -P) d += TAU; p.obj.rotation.y += d * (1 - Math.exp(-dt * 4)); } p.update(dt); }
    if (this.eppo.obj.visible) this.eppo.update(dt); if (this.douwe.obj.visible) this.douwe.update(dt, this.deeltjes); for (const d of this.stenen || []) d.update(dt, this.deeltjes);
    // onweer
    this.bliksem *= Math.exp(-dt * 6); const F = this.stormF, u = this.hemel.u; u.donker.value = F; u.flits.value = this.bliksem * F; this.hemel.sterren.material.opacity = 0.85 * (1 - F); this.licht.zon.intensity = this.lichtBasis[0] * (1 - F * 0.68) + this.bliksem * 3; this.licht.hemel.intensity = this.lichtBasis[1] * (1 - F * 0.5) + this.bliksem; this.licht.zon.color.set('#ffe8c2').lerp(kleur('#8fb4ff'), F); this.scene.fog.color.copy(this.fogKleur).lerp(kleur('#0c1420'), F * 0.8);
    if (F > 0) { this.regen.material.opacity = 0.42 * F; const a = this.regen.geometry.attributes.position; for (let i = 0; i < a.count; i += 2) { let y = a.getY(i) - dt * 26; if (y < 0) y += 24; a.setY(i, y); a.setY(i + 1, y + 1.1); } a.needsUpdate = true; if (F > 0.6 && Math.random() < dt * 0.16) this.flits(); }
    this.kroon?.beweeg(dt); super.update(dt);
  }
}
export { klem, pompeblad };
