// Het spelbord als 3D-wereld: Las Vegas met kerst, maar dan tussen Roden en Zuidhorn.
import { THREE, bouw, KLEUR, Lampjes, tint, kleur, klem, meng, tussen, kies, TAU, zaadje, kerstboom, vlag, bord as neon, gloed, doek, textuur, pompeblad } from '../gedeeld/hulp.js';
import { basisLicht } from '../gedeeld/licht.js';
import { laadPlaatje } from '../gedeeld/iconen.js';
import { Poppetje } from '../gedeeld/poppetje.js';
import { Toneel, sneeuwval, EASE } from './motor.js';
import { maakPlan, SOORTEN } from './bordplan.js';
import { Eppo, Douwe } from './figuren.js';
import * as D from './decor.js';
import { geluid } from './geluid.js';
import { ui } from './ui.js';

const P = Math.PI, NAMEN = Object.keys(SOORTEN);
let _atlas = null;
function atlas() {   // alle tegeliconen in één plaatje
  if (_atlas) return _atlas; const c = doek(1024, 512, (x) => x.clearRect(0, 0, 1024, 512)); _atlas = textuur(c); _atlas.userData.gedeeld = true;
  Promise.all(NAMEN.map((n) => laadPlaatje(SOORTEN[n].ic, 256))).then((l) => { const x = c.getContext('2d'); l.forEach((im, i) => { const a = (i % 4) * 256, b = Math.floor(i / 4) * 256; if (im) x.drawImage(im, a + 34, b + 34, 188, 188); }); _atlas.needsUpdate = true; }); return _atlas;
}
const dobbelTex = {};
function dobbelTextuur(n) { return dobbelTex[n] ||= (() => { const t = textuur(doek(256, 256, (x) => { x.fillStyle = '#fff8e8'; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#ffc53d'; x.lineWidth = 22; x.strokeRect(11, 11, 234, 234); x.fillStyle = ['#e0263c', '#1d6fd1', '#1fa35c', '#e0263c', '#8a3ffc'][n % 5]; x.font = `${n > 9 ? 138 : 176}px Bungee, Impact`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(n), 128, 138); })); t.userData.gedeeld = true; return t; })(); }

export class Dobbelsteen {
  constructor(max) { this.max = max; this.obj = new THREE.Group(); this.mat = new THREE.MeshStandardMaterial({ map: dobbelTextuur(1), roughness: 0.3 }); this.mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), this.mat); this.mesh.castShadow = true; this.obj.add(this.mesh, gloed('#ffd86a', 3, { sterk: 0.35 })); this.n = 1; this.t = 0; this.w = 0; this.draait = true; }
  update(dt, deeltjes) { this.t += dt; if (!this.draait) return; this.mesh.rotation.x += dt * 5.2; this.mesh.rotation.y += dt * 6.7; this.obj.children[1].material.opacity = 0.3 + Math.sin(this.t * 9) * 0.12; this.w -= dt; if (this.w < 0) { this.w = 0.075; let n; do n = 1 + Math.floor(Math.random() * this.max); while (n === this.n && this.max > 1); this.n = n; this.mat.map = dobbelTextuur(n); geluid.fx('dobbeltik', { min: 0.05 }); deeltjes?.spuit({ pos: this.obj.getWorldPosition(new THREE.Vector3()), soort: 'vonk', n: 2, kleur: [KLEUR.goud, '#fff', KLEUR.rood], snel: 2.4, leven: 0.5, maat: 0.2 }); } }
  zet(n) { this.draait = false; this.n = n; this.mat.map = dobbelTextuur(n); this.mesh.rotation.set(0, 0, 0); }
  weg() { this.obj.parent?.remove(this.obj); this.mat.dispose(); }
}

export class Bord extends Toneel {
  constructor(klok) {
    super({ fov: 38 }); this.klok = klok; this.plan = maakPlan(); this.tegels = this.plan.tegels; this.beweeg = []; this.poppen = new Map(); this.stormF = 0; this.bliksem = 0; this.bouw(); this.zetCamera([0, 36, 40], [0, 0, -1]);
  }
  bouw() {
    const s = this.scene, L = new Lampjes(), T = this.tegels; this.omgevingSterk = 0.3; s.fog = new THREE.Fog('#223a5e', 58, 140); this.fogKleur = s.fog.color.clone(); this.hemel = D.lucht('#071630', '#1d3b66', '#f0864e', 170); s.add(this.hemel); this.licht = basisLicht(s, { vanaf: [14, 34, 22], bereik: 34, ver: 95, zon: 1.75, hemel: 0.72, lucht: '#a9c4ff', grond: '#4a4266', map: 2048 }); this.lichtBasis = [this.licht.zon.intensity, this.licht.hemel.intensity];

    // --- grond
    const g = new THREE.CircleGeometry(90, 64, 0, TAU); g.rotateX(-P / 2); const vl = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#6d88bd', roughness: 1 })); vl.position.y = -0.06; vl.receiveShadow = true; s.add(vl);
    // --- pad
    for (const c of this.plan.curves) s.add(this.loper(c));
    const r = zaadje(11);
    s.add(bouw((b) => {
      for (const t of T) if (t.pos.y > 0.35 && t.pad === 'hoofd') { b.cil(1.5, 2.9, t.pos.y - 0.42, '#c3d2ee', { x: t.pos.x, y: (t.pos.y - 0.42) / 2, z: t.pos.z, seg: 14, onder: '#7f97c6' }); }
      // brug: pijlers en leuningen
      const brug = T.filter((t) => t.pad === 'brug'); for (const t of brug) if (t.pos.y > 0.9) { for (const q of [-0.9, 0.9]) b.cil(0.13, 0.17, t.pos.y, KLEUR.fluweel, { x: t.pos.x, y: t.pos.y / 2 - 0.1, z: t.pos.z + q }); b.doos(0.3, 0.2, 2.2, KLEUR.goud, { x: t.pos.x, y: t.pos.y - 0.22, z: t.pos.z, laag: 'glans' }); }
      // heide, struikjes en kerstbomen (niet te dicht op het pad)
      const vrij = (x, z, m) => T.every((t) => Math.hypot(t.pos.x - x, t.pos.z - z) > m); let n = 0; for (let i = 0; i < 900 && n < 60; i++) { const a = r() * TAU, q = 5 + r() * 32, x = Math.cos(a) * q, z = Math.sin(a) * q * 0.92; if (!vrij(x, z, 3) || Math.hypot(x - 3, z - 8.5) < 6 || Math.hypot(x + 7, z + 11.3) < 4 || (z > 19 && Math.abs(x) < 8)) continue; const inBinnen = Math.hypot(x / 22, z / 18) < 1; const h = inBinnen || z > 10 ? 1.3 + r() * 1.1 : 2.6 + r() * 3; if (n % 4 === 3 && inBinnen) { for (let j = 0; j < 4; j++) b.bol(0.22 + r() * 0.2, kies(['#9a5fb0', '#7d4a94', '#b577c9']), { x: x + r() - 0.5, y: 0.1, z: z + r() - 0.5, sy: 0.7 }); } else kerstboom(b, h, { x, z }, L, n + 20); n++; }
      D.hunebed(b, 12.2, -8.4, 0.35); D.sneeuwpop(b, -4, 6.8, 1.1, { ry: 0.4 }); D.sneeuwpop(b, 13, 8.6, 1.2, { ry: -0.5 }); D.sneeuwpop(b, -25.5, -4, 1.3, { ry: 1 });
      for (const [x, z, q, k, l] of [[-3.4, 9.6, 1, KLEUR.rood], [-2.2, 10.4, 0.7, KLEUR.groen], [24.5, 13, 1.4, '#1d6fd1', '#fff'], [22.6, 14.6, 1, KLEUR.rood], [-16.6, 16.8, 1.2, KLEUR.groen], [5.2, -9, 0.9, KLEUR.roze, '#fff']]) D.cadeau(b, x, 0, z, q, k, l, x);
      // ijsbaan bij Douwe
      b.cil(2.2, 2.2, 0.08, '#bfe6ff', { x: -7.4, y: 0.0, z: -10.75, sx: 1.75, sz: 0.62, laag: 'glans', seg: 36 }); b.ring(2.2, 0.13, KLEUR.sneeuw, { x: -7.4, y: 0.05, z: -10.75, rx: P / 2, sx: 1.75, sy: 0.62 });
      // sloot met bruggetje in het Westerkwartier
      b.doos(1.7, 0.08, 13, '#79c3e8', { x: -26, y: -0.02, z: 8, r: 0, laag: 'glans' }); b.doos(1.7, 0.08, 9, '#79c3e8', { x: -13.2, y: -0.02, z: 3.6, r: 0, laag: 'glans', ry: 0.5 });
      // hekjes en hooibalen
      for (let i = 0; i < 5; i++) b.cil(0.6, 0.6, 0.95, '#e2b85a', { x: -24.2 - (i % 2) * 1.1, y: 0.6 + (i > 3 ? 1.1 : 0), z: 14.5 + (i % 3) * 1.25, rz: P / 2 });
      // rails
      for (let i = 0; i < 130; i++) { const p = this.spoor(i / 130), q = this.spoor((i + 0.5) / 130), h = Math.atan2(q.x - p.x, q.z - p.z); b.doos(1.5, 0.1, 0.24, KLEUR.houtDonker, { x: p.x, y: 0.02, z: p.z, ry: h, r: 0 }); for (const z of [-0.45, 0.45]) b.doos(0.09, 0.12, 1.55, '#aab4c0', { x: p.x + Math.cos(h) * z, y: 0.11, z: p.z - Math.sin(h) * z, ry: h, r: 0, laag: 'metaal' }); }
    }));
    this.iconen = null; this.bouwTegels();
    for (const c of this.plan.curves) { const n = Math.round(c.curve.getLength() / 0.62), k = c.naam === 'hoofd' ? [KLEUR.goud, '#fff3c9'] : [KLEUR.rood, KLEUR.goud]; for (let i = 0; i < n; i++) { const p = c.curve.getPointAt(i / n), t = c.curve.getTangentAt(i / n), x = -t.z, z = t.x, q = Math.hypot(x, z) || 1; for (const kant of [-1, 1]) L.lamp(p.x + x / q * kant * 1.26, p.y + 0.12, p.z + z / q * kant * 1.26, k[i % 2], { soort: 'loop', snel: 1.1, fase: (i % 10) / 10, maat: 0.5 }); } }

    // --- gebouwen en bezienswaardigheden, hoog spul achteraan zodat je altijd alles ziet
    for (const o of [
      { x: 13, z: -25, b: 6, h: 11, kleur: '#5b2340', tekst: 'HOTEL\nRODEN', zaad: 3, th: 330 }, { x: 21, z: -23, b: 6, h: 8, kleur: '#23405f', tekst: 'BINGO', zaad: 4, tk: '#7fe0ff', tr: '#2f9bff' }, { x: 28.5, z: -17.5, b: 6, h: 10, ry: -0.7, kleur: '#6d3a1f', tekst: 'LEEK\nLAS VEGAS', zaad: 5, th: 330, dak: 'koepel' },
      { x: -25, z: -21, b: 6, h: 9, ry: 0.6, kleur: '#1f4d3d', tekst: 'NORG\nPALACE', zaad: 7, th: 330, tk: '#9dffb0', tr: '#1fa35c' }, { x: -31, z: -13, b: 6, h: 7, ry: 1.0, kleur: '#5a2230', tekst: 'ZUIDHORN\nGRAND', zaad: 8, th: 330 }, { x: 33, z: -8, b: 5.5, h: 7, ry: -1.2, kleur: '#3f2a5e', tekst: 'PEIZE\nSLOTS', zaad: 6, th: 330, tk: '#ff8fd0' }]) s.add(D.gebouw(o, L));
    const toren = this.toren = D.martinitoren(L, { x: 3.6, z: -23.5 }); s.add(toren); const wiel = D.reuzenrad(null, 4.4, 12); wiel.position.set(31, 0, 3.5); wiel.rotation.y = -0.85; s.add(wiel); const molen = D.molen(null, { x: -29.5, z: 4, ry: 0.75 }); s.add(molen); this.beweeg.push(toren, wiel, molen);
    // Douwes gokpaleis
    const pal = new THREE.Group(); pal.position.set(-11.5, 0, -24.5); pal.add(bouw((b) => { const baan = (i) => (i % 2 ? '#fff' : '#0b4ea2'); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; b.doos(1.86, 4.4, 0.3, baan(i), { x: Math.sin(a) * 4.6, y: 2.2, z: Math.cos(a) * 4.6, ry: a, r: 0.04 }); b.voeg(new THREE.CylinderGeometry(0.25, 5.3, 3.8, 2, 1, true, a - TAU / 32, TAU / 16), baan(i), { y: 6.3 }); b.bol(0.42, baan(i + 1), { x: Math.sin(a) * 4.95, y: 4.35, z: Math.cos(a) * 4.95, sz: 0.7 }); }  b.doos(2.4, 2.8, 0.5, '#d8232f', { y: 1.4, z: 4.65, r: 0.1 }); b.doos(1.9, 2.4, 0.56, '#170b12', { y: 1.2, z: 4.68, r: 0.08 }); b.doos(2.2, 0.1, 5, '#d8232f', { y: 0.05, z: 6.6, r: 0 }); })); const blad = new THREE.Shape(); blad.moveTo(0, -1.5); blad.bezierCurveTo(-0.85, -0.95, -1.42, -0.2, -1.32, 0.57); blad.bezierCurveTo(-1.2, 1.42, -0.27, 1.47, 0, 0.63); blad.bezierCurveTo(0.27, 1.47, 1.2, 1.42, 1.32, 0.57); blad.bezierCurveTo(1.42, -0.2, 0.85, -0.95, 0, -1.5); const bm = bouw((b) => b.vorm(blad, 0.4, '#ff2f45', { r: 0.12, laag: 'gloei' })); bm.position.y = 9.6; pal.add(bm, gloed('#ff3350', 7, { y: 9.6, sterk: 0.45 })); pal.add(neon('DOUWES GOKPALEIS', { w: 900, h: 170, breed: 7, kleur: '#fff', achter: '#0b3c80', rand: '#ff3d55', y: 3.75, z: 5.75 })); s.add(pal); L.ring(-11.5, 4.5, -24.5, 5.05, 36, ['#fff', '#7fc4ff'], { soort: 'loop', snel: 1.3, per: 6, maat: 0.5 }); this.beweeg.push({ beweeg: (dt) => { bm.rotation.y += dt * 1.2; } });
    // reusachtig roulettewiel plat op de grond
    const rw = new THREE.Group(); rw.position.set(3, 0.05, 8.6); const draai = new THREE.Group(); rw.add(bouw((b) => { b.cil(4.7, 4.95, 0.4, KLEUR.hout, { y: 0.2, seg: 40 }); b.ring(4.65, 0.18, KLEUR.goud, { y: 0.42, rx: P / 2, laag: 'metaal' }); })); draai.add(bouw((b) => { for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; b.voeg(new THREE.CylinderGeometry(4.35, 4.35, 0.14, 4, 1, false, a, TAU / 24), i === 0 ? '#1fa35c' : i % 2 ? '#d2202f' : '#1c1b22', { y: 0.4 }); } b.cil(2.5, 2.8, 0.22, KLEUR.hout, { y: 0.46, seg: 32, laag: 'glans' }); b.kegel(1.2, 1.1, KLEUR.goud, { y: 1.05, laag: 'metaal', seg: 20 }); b.bol(0.3, KLEUR.goud, { y: 1.65, laag: 'metaal' }); })); const bal = bouw((b) => b.bol(0.24, '#fff', { laag: 'glans' })); rw.add(draai, bal); s.add(rw); L.ring(3, 0.55, 8.6, 4.8, 30, [KLEUR.goud, KLEUR.rood], { soort: 'loop', snel: 1.1, per: 6, maat: 0.42 }); this.beweeg.push({ beweeg: (dt, t) => { draai.rotation.y += dt * 0.5; const a = -t * 1.5; bal.position.set(Math.cos(a) * 3.6, 0.7, Math.sin(a) * 3.6); } });
    // reuzenfruitautomaat, snackkar, jukebox, neon
    const fa = this.reus = D.automaat(KLEUR.rood, L, { x: 24.5, z: -4.5, ry: -0.5 }); fa.scale.setScalar(2.6); fa.position.set(26.5, 0, -8.5); fa.rotation.y = -0.6; s.add(fa); const muur = D.snackmuur(); muur.position.set(7.4, 0, -17.4); s.add(muur); const sg = D.neonShowgirl(6.4); sg.position.set(-19, 6.2, -24); s.add(sg); this.beweeg.push(sg); this.fruitT = 4;
    // dieren, trekker, trein, schaatsers
    for (const [x, z] of [[15.6, -10.5], [9.4, -5.2], [14.6, -5.6], [25.5, 0.5]]) { const q = D.schaap(); q.position.set(x, 0, z); q.rotation.y = r() * 6; q.scale.setScalar(1.25); s.add(q); this.beweeg.push(q); } for (const [x, z] of [[-25, 10.4], [-24.6, 1.2], [-8.8, 8.8], [-5.6, 11.6]]) { const q = D.koe(); q.position.set(x, 0, z); q.rotation.y = r() * 6; s.add(q); this.beweeg.push(q); }
    const tr = D.trekker(); tr.scale.setScalar(1.05); s.add(tr); this.beweeg.push({ beweeg: (dt, t) => { const a = t * 0.3, rx = 5.3, rz = 2.3, x = -10.2 + Math.cos(a) * rx * 0.62, z = 9.6 - 3.2 + Math.sin(a) * rz * 0.9; tr.rotation.y = Math.atan2(x - tr.position.x, z - tr.position.z); tr.position.set(x, 0, z); tr.rij(dt * 1.5); } });
    const trein = D.trein((f) => this.spoor(f), 6); s.add(trein); this.beweeg.push(trein); let rook = 0; this.beweeg.push({ beweeg: (dt) => { rook -= dt; if (rook < 0) { rook = 0.28; const v = new THREE.Vector3(0, 2, 0.75); trein.loc.localToWorld(v); this.deeltjes.spuit({ pos: v, soort: 'rook', n: 1, snel: 0.3, op: 1.4, maat: 0.8, kleur: '#dfe6ef', leven: 2.2, alfa: 0.4 }); } } });
    const sch = [0, 1].map((i) => { const p = new Poppetje({ g: i ? 'v' : 'm', huid: i * 4, haar: i ? 'staart' : 'kort', haarkleur: 2 + i, hoed: i ? 'oorwarmers' : 'kerstmuts', gezicht: 'blij', baard: 'geen', makeup: 'geen', top: i ? 'santa' : 'kersttrui', topkleur: 5, broek: 'joggingbroek', broekkleur: 3, schoen: 'schaatsen', obj: 'geen' }); s.add(p.obj); p.emote('schaats', 1e9); return p; }); this.beweeg.push({ beweeg: (dt, t) => sch.forEach((p, i) => { const a = t * 0.55 + i * P; p.obj.position.set(-7.4 + Math.cos(a) * 3.0, 0.05, -10.75 + Math.sin(a) * 0.85); p.obj.rotation.y = Math.atan2(-Math.sin(a) * 3, Math.cos(a) * 0.85); p.update(dt); }) });
    this.vlaggen = [['groningen', 8.2, -20.5], ['groningen', -1.2, -20.5], ['drenthe', 9.6, 13.6], ['groningen', -6.4, 14.2], ['drenthe', 25, 7], ['drenthe', 17.6, -18.6], ['friesland', -17.6, -20.4], ['friesland', -5.4, -20.4], ['groningen', -27, 17]].map(([n, x, z]) => { const v = vlag(n, 2.3, 1.54, { stok: n === 'friesland' ? 5.6 : 5 }); v.position.set(x, 0, z); s.add(v); return v; });
    // zoeklichten
    this.zoek = [[-20, -30, '#8fd0ff'], [24, -30, '#ffd98a'], [0, -34, '#ff9ab4']].map(([x, z, k], i) => { const c = new THREE.Mesh(new THREE.ConeGeometry(5, 46, 20, 1, true).translate(0, -23, 0).rotateX(P), new THREE.MeshBasicMaterial({ color: k, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false, fog: false })); c.position.set(x, 0, z); s.add(c); return { c, i }; });
    // startboog
    const st = T[0].pos; s.add(bouw((b) => { for (const x of [-1.9, 1.9]) { b.cil(0.2, 0.26, 4.4, '#fff', { x: st.x + x, y: 2.2, z: st.z - 2.1 }); for (let i = 0; i < 6; i++) b.ring(0.24, 0.06, KLEUR.rood, { x: st.x + x, y: 0.4 + i * 0.7, z: st.z - 2.1, rx: P / 2 + 0.35 }); } })); this.startbord = neon('START', { w: 512, h: 170, breed: 4.4, kleur: KLEUR.goud, achter: '#8a0d20', rand: '#fff', dubbel: true, x: st.x, y: 4.3, z: st.z - 2.0 }); s.add(this.startbord);
    // praatpodium: daar staan Eppo en Douwe tijdens de intro, zodat het tekstvak ze niet bedekt
    const PL = new Lampjes(); PL.lijn([[-5, 1.95, 23.75], [5, 1.95, 23.75]], 0.4, [KLEUR.goud, KLEUR.rood], { soort: 'loop', snel: 1.5, maat: 0.4 }); this.podium = new THREE.Group(); this.podium.add(bouw((b) => { b.doos(10.2, 1.9, 2.4, '#7d0b1d', { y: 0.95, z: 22.5, r: 0.1 }); b.doos(10.5, 0.16, 2.6, KLEUR.goud, { y: 1.87, z: 22.5, r: 0.06, laag: 'glans' }); b.doos(10.1, 0.04, 2.2, '#c21d36', { y: 1.96, z: 22.5, r: 0.01 }); }), PL.maak()); this.podium.visible = false; s.add(this.podium);
    s.add(L.maak(), sneeuwval(1100, 90, 26, 74)); this.eppo = new Eppo(); this.douwe = new Douwe(); this.eppo.obj.visible = this.douwe.obj.visible = false; s.add(this.eppo.obj, this.douwe.obj); this.vuurT = 3;
    // regen voor het onweer
    const rg = new THREE.BufferGeometry(), rn = 900, rp = new Float32Array(rn * 6); for (let i = 0; i < rn; i++) { const x = tussen(-30, 30), y = Math.random() * 24, z = tussen(-26, 30); rp.set([x, y, z, x - 0.25, y + 1.1, z], i * 6); } rg.setAttribute('position', new THREE.BufferAttribute(rp, 3)); this.regen = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: '#a9c8ee', transparent: true, opacity: 0 })); this.regen.visible = false; this.regen.frustumCulled = false; s.add(this.regen);
  }
  spoor(f) { const a = f * TAU, k = 1 + 0.05 * Math.cos(3 * a); return new THREE.Vector3(Math.cos(a) * 29.5 * k * 0.985, 0, Math.sin(a) * 24.6 * (Math.sin(a) < 0 ? 0.8 : 1) * k - 0.4 + (Math.sin(a) > 0 ? 0.2 : 0)); }
  loper({ curve, naam }) {   // rode loper met gouden rand
    const n = Math.round(curve.getLength() * 2.2), pos = [], kl = [], idx = [], nor = [], R = naam === 'ijs' ? kleur('#4a86c8') : kleur('#a3142b'), R2 = naam === 'ijs' ? kleur('#5b98d8') : kleur('#b91c35'), G = kleur('#e2a52c'), vorm = [[-1.42, -0.35, G], [-1.38, 0.05, G], [-1.12, 0.07, G], [-1.11, 0.06, R], [1.11, 0.06, R], [1.12, 0.07, G], [1.38, 0.05, G], [1.42, -0.35, G]];
    for (let i = 0; i <= n; i++) { const p = curve.getPointAt(Math.min(1, i / n)), t = curve.getTangentAt(Math.min(1, i / n)), x = -t.z, z = t.x, q = Math.hypot(x, z) || 1; for (const [a, h, k] of vorm) { pos.push(p.x + x / q * a, p.y + h, p.z + z / q * a); nor.push(0, 1, 0); const c = k === R && Math.floor(i / 3) % 2 ? R2 : k; kl.push(c.r, c.g, c.b); } if (i < n) for (let j = 0; j < vorm.length - 1; j++) { const a = i * vorm.length + j, b = a + vorm.length; idx.push(a, a + 1, b, b, a + 1, b + 1); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(kl, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, side: THREE.DoubleSide })); m.receiveShadow = true; if (naam !== 'hoofd') m.position.y = -0.012; return m;
  }
  bouwTegels() {
    if (this.tegelGroep) { this.scene.remove(this.tegelGroep); this.tegelGroep.traverse((n) => n.geometry?.dispose()); } const T = this.tegels;
    const g = this.tegelGroep = bouw((b) => { for (const t of T) { const k = SOORTEN[t.soort].kleur, m = t.soort === 'start' ? 1.45 : 1.08; b.cil(m, m + 0.07, 0.2, k, { x: t.pos.x, y: t.pos.y + 0.14, z: t.pos.z, seg: 30, laag: 'glans', onder: tint(k, -0.4) }); b.ring(m, 0.065, '#fff3d6', { x: t.pos.x, y: t.pos.y + 0.235, z: t.pos.z, rx: P / 2, laag: 'glans' }); } });
    const pos = [], uv = [], idx = []; T.forEach((t, i) => { const m = t.soort === 'start' ? 1.25 : 0.96, s = NAMEN.indexOf(t.soort), u = (s % 4) / 4, v = 1 - Math.floor(s / 4) / 2; pos.push(t.pos.x - m, t.pos.y + 0.262, t.pos.z + m, t.pos.x + m, t.pos.y + 0.262, t.pos.z + m, t.pos.x + m, t.pos.y + 0.262, t.pos.z - m, t.pos.x - m, t.pos.y + 0.262, t.pos.z - m); uv.push(u, v - 0.5, u + 0.25, v - 0.5, u + 0.25, v, u, v); idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); });
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); q.setIndex(idx); q.computeVertexNormals(); if (!this.icMat) this.icMat = new THREE.MeshStandardMaterial({ map: atlas(), transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 }); const m = new THREE.Mesh(q, this.icMat); m.receiveShadow = true; m.renderOrder = 1; g.add(m); this.scene.add(g);
  }

  // ---------------------------------------------------------------- spelers op het bord
  zetSpelers(lijst) { for (const s of lijst) { const p = new Poppetje(s.pop); p.obj.scale.setScalar(lijst.length > 8 ? 1.0 : 1.12); if (lijst.length > 8) p.obj.traverse((m) => { m.castShadow = false; }); this.scene.add(p.obj); this.poppen.set(s, p); s.tegel = 0; } this.schik(); }
  plek(s, id = s.tegel) {   // staan er meer op dezelfde tegel, dan netjes om elkaar heen
    const t = this.tegels[id].pos, l = [...this.poppen.keys()].filter((x) => x.tegel === id), n = l.length, i = l.indexOf(s), v = new THREE.Vector3(t.x, t.y + 0.25, t.z); if (n > 1 && i >= 0) { const veel = n > 7, k = veel ? (i % 3 ? 1 : 0) : 1, a = i / n * TAU + 0.6, r = veel ? (k ? 1.5 : 0.62) : n > 4 ? 1.05 : 0.72; v.x += Math.cos(a) * r; v.z += Math.sin(a) * r; } return v;
  }
  schik(behalve = null, duur = 0.3) { for (const [s, p] of this.poppen) if (s !== behalve) { const a = p.obj.position.clone(), b = this.plek(s), r = this.plan.richting(s.tegel); if (duur && a.distanceTo(b) > 0.02 && a.lengthSq() > 0) this.klok.beweeg(duur, (f) => p.obj.position.lerpVectors(a, b, f)); else p.obj.position.copy(b); p.rust = r * 0.5; } }
  async stap(s, naar, i, snel = 1) {
    const p = this.poppen.get(s), a = p.obj.position.clone(), b = this.tegels[naar].pos.clone(); b.y += 0.25; const h = Math.atan2(b.x - a.x, b.z - a.z); s.tegel = naar; geluid.fx('whoosh', { min: 9 }); p.zet('spring'); if (p.fiets) p.zet('staan'); p.snelheid = p.fiets ? 1.6 : 0;
    const r0 = p.obj.rotation.y; let dr = (h - r0) % TAU; if (dr > P) dr -= TAU; if (dr < -P) dr += TAU;
    await this.klok.beweeg(0.33 / snel, (f) => { p.obj.position.lerpVectors(a, b, f); p.obj.position.y += Math.sin(f * P) * (p.fiets ? 0.35 : 0.75); p.obj.rotation.y = r0 + dr * Math.min(1, f * 2.2); }, null); geluid.fx('tegel', { n: i, min: 0 }); this.deeltjes.spuit({ pos: b, soort: 'vonk', n: 7, kleur: [SOORTEN[this.tegels[naar].soort].kleur, '#fff'], snel: 2.2, op: 1.2, leven: 0.45 }); p.zet('staan');
  }
  kijkNaar(s, o = {}) { const p = s.isVector3 ? s : this.poppen.get(s).obj.position, a = o.af ?? 9.2, h = o.hoog ?? 6.4; this.volg([p.x * 0.985 + (o.x || 0), p.y + h, p.z + a], [p.x + (o.x || 0) * 0.6, p.y + (o.kijk ?? 1.35), p.z - 0.4], o.soepel ?? 3.2); }
  overzicht(soepel = 1.6) { this.volg([0, 37, 41], [0, 0, -1.5], soepel); }

  // ---------------------------------------------------------------- figuren
  toonFiguur(f, pos, schaal = 1, draai = 0) { f.obj.position.copy(pos); f.obj.scale.setScalar(schaal); f.obj.rotation.y = draai; if (!f.obj.visible) { f.obj.visible = true; this.deeltjes.spuit({ pos: pos.clone().setY(pos.y + 1), soort: 'rook', n: 26, snel: 3.4, maat: 1, kleur: f === this.eppo ? '#ffe9c0' : '#a9c8ee' }); geluid.fx('plof'); this.klok.beweeg(0.45, (q) => f.obj.scale.setScalar(schaal * Math.max(0.01, EASE.veer(q))), null); } }
  verbergFiguur(f) { if (!f.obj.visible) return; this.deeltjes.spuit({ pos: f.obj.position.clone().setY(f.obj.position.y + 1), soort: 'rook', n: 26, snel: 3.4, maat: 1, kleur: '#fff' }); geluid.fx('plof'); f.obj.visible = false; f.praat = false; }
  async storm(aan) { const a = this.stormF, b = aan ? 1 : 0; if (aan) { this.regen.visible = true; geluid.sfeer('storm'); } else geluid.sfeer('casino'); await this.klok.beweeg(aan ? 1.3 : 1.6, (f) => { this.stormF = meng(a, b, f); }); if (!aan) this.regen.visible = false; }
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
    this.bliksem *= Math.exp(-dt * 6); const F = this.stormF, u = this.hemel.u; u.donker.value = F; u.flits.value = this.bliksem * F; this.hemel.sterren.material.opacity = 0.85 * (1 - F); this.licht.zon.intensity = this.lichtBasis[0] * (1 - F * 0.68) + this.bliksem * 3; this.licht.hemel.intensity = this.lichtBasis[1] * (1 - F * 0.5) + this.bliksem; this.licht.zon.color.set('#fff1d6').lerp(kleur('#8fb4ff'), F); this.scene.fog.color.copy(this.fogKleur).lerp(kleur('#0c1420'), F * 0.8);
    if (F > 0) { this.regen.material.opacity = 0.42 * F; const a = this.regen.geometry.attributes.position; for (let i = 0; i < a.count; i += 2) { let y = a.getY(i) - dt * 26; if (y < 0) y += 24; a.setY(i, y); a.setY(i + 1, y + 1.1); } a.needsUpdate = true; if (F > 0.6 && Math.random() < dt * 0.16) this.flits(); }
    super.update(dt);
  }
}
export { klem, pompeblad };
