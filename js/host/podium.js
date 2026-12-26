// De finale: podium, Gouden Eierballen en vuurwerk.
import { THREE, alsSneeuw, bouw, KLEUR, Lampjes, tussen, kies, vlag, bord as neon, gloed, TAU, kerstboom } from '../gedeeld/hulp.js';
import { basisLicht } from '../gedeeld/licht.js';
import { Poppetje } from '../gedeeld/poppetje.js';
import { HANDDING } from '../gedeeld/spullen.js';
import { Toneel, sneeuwval, EASE } from './motor.js';
import { Eppo, Douwe } from './figuren.js';
import { geluid } from './geluid.js';
import * as D from './decor.js';
import { Sier } from './sier.js';
import { Vuurwerk } from './vuurwerk.js';
import { Publiek } from './straat.js';
import * as F from './feestspul.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export class Podium extends Toneel {
  constructor(klok, spelers) {
    super({ fov: 36 }); this.diepte = 1; this.contactVloer = [{ y: -0.35, vak: [-26, 26, -20, 16] }, { y: 0.05, vak: [-11, 11, -11, 11], vorm: new THREE.CircleGeometry(10.9, 48).rotateX(-Math.PI / 2).translate(0, 0.05, 0) }]; this.klok = klok; const s = this.scene, L = new Lampjes(), n = spelers.length; this.omgevingSterk = 0.4; s.fog = new THREE.Fog('#223a5e', 45, 110); s.add(D.lucht('#071630', '#3a2347', '#ff8f4f', 120)); basisLicht(s, { vanaf: [5, 16, 14], bereik: 15, zon: 1.9, hemel: 0.8, lucht: '#ffe3c4', grond: '#6a1a2a' });
    const v = new THREE.Mesh(new THREE.CircleGeometry(70, 48), new THREE.MeshStandardMaterial({ color: '#6d88bd', roughness: 1 })); alsSneeuw(v); v.rotation.x = -Math.PI / 2; v.position.y = -0.35; s.add(v); const H = this.H = [2.6, 1.7, 1.0]; this.vak = [V(0, H[0], -1), V(-2.7, H[1], -1), V(2.7, H[2], -1)];
    s.add(bouw((b) => { b.cil(11.5, 12, 0.35, '#8a0d20', { y: -0.17, seg: 48 }); b.cil(11.55, 11.55, 0.08, KLEUR.goud, { y: -0.02, seg: 48, laag: 'glans' }); b.cil(11, 11, 0.1, '#a3142b', { y: 0, seg: 48 }); [[0, H[0], KLEUR.goud], [-2.7, H[1], '#cfd8e3'], [2.7, H[2], '#c98a4a']].forEach(([x, h, k]) => F.trede(b, L, { x, h, z: -1, br: 2.6, k })); for (const [x, z, h] of [[-9.9, -3.0, 4.6], [9.9, -3.0, 4.6], [-6.5, -8.5, 4.8], [6.5, -8.5, 4.8]]) kerstboom(b, h, { x, z }, L, Math.round(x + 30)); for (const x of [-5.6, 5.6]) { b.cil(0.3, 0.38, 10.4, KLEUR.goud, { x, y: 5.2, z: -5.0, laag: 'glans' }); b.bol(0.46, KLEUR.goud, { x, y: 10.6, z: -5.0, laag: 'metaal' }); b.cil(0.62, 0.72, 0.4, '#8a0d20', { x, y: 0.25, z: -5.0, laag: 'glans' }); for (const y of [7.7, 9.5]) { b.cil(0.4, 0.4, 0.3, '#8a0d20', { x, y, z: -5.0, laag: 'glans' }); } } for (const y of [7.7, 9.5]) b.cil(0.15, 0.15, 11.2, KLEUR.goud, { y, z: -5.0, rz: Math.PI / 2, laag: 'glans' }); for (const x of [-3.4, 0, 3.4]) b.doos(0.3, 2.2, 0.16, '#8a0d20', { x, y: 8.6, z: -4.92, r: 0.05 });   // twee liggers en drie steunen dragen het bord
    }));
    ['1', '2', '3'].forEach((t, i) => s.add(neon(t, { w: 200, h: 200, breed: 1.0, achter: null, kleur: '#7a1022', gloed: false, x: [0, -2.7, 2.7][i], y: H[i] / 2, z: 0.262 }))); s.add(neon('NoWe PARTY!', { w: 1024, h: 230, breed: 10, kleur: KLEUR.goud, achter: '#4d0613', rand: '#ff5b6e', y: 8.6, z: -4.7 })); L.rand(10.3, 2.5, -4.6, 0.42, ['#fff2c0', KLEUR.goud], { y: 8.6, snel: 1.6, maat: 0.5 }); L.ring(0, 0.1, 0, 11.3, 70, [KLEUR.goud, KLEUR.rood, '#3fd27f'], { soort: 'loop', snel: 1.2, maat: 0.5 }); this.sier = new Sier(s, L, 3).straat({ R: 23, van: -1.15, tot: -0.24, y: -0.35, cz: 3, s: 1.3, vanaf: 0 }).straat({ R: 23, van: 0.24, tot: 1.15, y: -0.35, cz: 3, s: 1.3, vanaf: 7 }).tribune({ x: -12.6, y: -0.35, z: -5.4, ry: 0.72, br: 9.5, rijen: 4, s: 1.15 }).tribune({ x: 12.6, y: -0.35, z: -5.4, ry: -0.72, br: 9.5, rijen: 4, s: 1.15, kleur: '#1d6fd1' }).rij({ van: [-16, 4], tot: [-13.6, -1.6], n: 9, y: -0.35, naar: [0, 0], s: 1.2 }).rij({ van: [16, 4], tot: [13.6, -1.6], n: 9, y: -0.35, naar: [0, 0], s: 1.2 }).slinger([-13.5, 7.4, -9], [-5.6, 7.6, -5.0]).slinger([5.6, 7.6, -5.0], [13.5, 7.4, -9]).lantaarns([[-11.8, -0.35, -1], [11.8, -0.35, -1]], 3).klaar(); this.toren = D.martinitoren(L, { x: 0, y: -0.4, z: -27 }); s.add(this.toren); this.vl = [['groningen', -8.2, -2], ['drenthe', 6.4, -2]].map(([q, x, z]) => { const f = vlag(q, 2.2, 1.5, { stok: 5 }); f.position.set(x, 0, z); s.add(f); return f; });
    this.versier(s, L);
    this.pop = new Map(spelers.map((q, i) => { const p = new Poppetje(q.pop, { ruimte: Math.min(1.7, 11 / n) }); p.obj.position.set((i - (n - 1) / 2) * Math.min(1.7, 11 / n), 0.06, 3); s.add(p.obj); return [q, p]; })); this.eppo = new Eppo(); this.eppo.obj.position.set(-7.2, 0.06, 2.3); this.eppo.obj.rotation.y = 0.4; this.eppo.obj.scale.setScalar(1.15); this.douwe = new Douwe(); this.douwe.obj.scale.setScalar(0.95);
    // voor de slotshow: Douwe met een touw om zijn buik aan een vuurpijl
    const touw = []; for (let i = 0; i <= 22; i++) { const a = Math.PI * 1.06 * i / 22 - Math.PI * 0.03; touw.push([Math.cos(a) * 1.13, Math.sin(a) * 1.05]); } for (let i = 0; i <= 8; i++) { const a = Math.PI + Math.PI * i / 8; touw.push([Math.cos(a) * 0.5, -1.45 + Math.sin(a) * 0.5]); } touw.push(touw[0]);
    this.raketman = new THREE.Group(); this.raketman.userData.levend = true; this.raketman.visible = false; this.raketman.add(this.douwe.obj, bouw((b) => { F.vuurpijl(b, { z: -1.45, h: 4.7, r: 0.46 }); for (const y of [1.16, 1.28, 1.4]) for (let i = 1; i < touw.length; i++) b.tussen(V(touw[i - 1][0], y, touw[i - 1][1]), V(touw[i][0], y, touw[i][1]), 0.055, '#d9b27a', { seg: 7, stof: 'stof' }); }));
    s.add(this.eppo.obj, this.raketman, L.maak(), sneeuwval(500, 40, 16, 30)); this.vuur = new Vuurwerk(s); this.zetCamera([0, 6.2, 20.5], [0, 1.0, 0]);
  }
  // Alles op en om het grote podium: een band achterin, de hoofdprijs, taart, champagne, Gouden Eierballen onder glas, pers en ballonnen
  versier(s, L) {
    s.add(F.showvloer(10.95)); const muziek = [], lampen = [-4.4, -2.2, 0, 2.2, 4.4].map((x) => [x, 9.95, -5.0]); this.mond = []; this.sterretjes = [];
    s.add(bouw((b) => {
      muziek.push(...F.band(b, L, { y: 0.05, z: -7.5, s: 0.95 })); F.Bundels.lampen(b, lampen);
      for (const k of [-1, 1]) {
        F.ballonzuil(b, { x: k * 4.75, y: 0.05, z: -2.3, h: 3.2 }); F.bloemen(b, { x: k * 4.45, y: 0.05, z: 0.4, s: 0.9, zaad: 9 + k }); F.eierbalStolp(b, L, { x: k * 5.75, y: 0.05, z: 0.1, h: 1.0, s: 1.05 }); F.cadeauberg(b, { x: k * 9.3, y: 0.05, z: 0.5, ry: -k * 0.8, s: 0.95, zaad: 3 + k }); F.luidspreker(b, { x: k * 7.6, y: 0.05, z: -5.6, ry: -k * 0.35 }); this.mond.push(F.confettikanon(b, { x: k * 7.3, y: 0.05, z: -2.7, ry: -k * 0.3, s: 1.15 }));
        F.koord(b, [7.2, 8.7, 10.2].map((z) => [k * 1.95, z]), 0.05); F.koord(b, [0.42, 0.56, 0.7].map((a) => [k * Math.sin(a) * 10.3, Math.cos(a) * 10.3]), 0.05); F.ballontros(b, { x: k * 8.25, y: 0.05, z: -0.75, n: 9, h: 2.1, zaad: 5 + k }); F.voetlichten(b, { y: 0.05, r: 10.72, van: k * 0.2, tot: k * 1.3, n: 9 }); b.doos(0.12, 0.05, 5.2, KLEUR.goud, { x: k * 1.5, y: 0.075, z: 8.3, r: 0.01, laag: 'glans' });
      }
      b.doos(3, 0.05, 5.2, '#c21d36', { y: 0.07, z: 8.3, r: 0.01, stof: 'stof' }); for (const [i, z] of [11.75, 12.35].entries()) { b.doos(3.4, 0.36 - i * 0.18, 0.62, '#8a0d20', { y: -0.17 - i * 0.09, z, r: 0.03, laag: 'glans' }); b.doos(3.0, 0.03, 0.6, '#c21d36', { y: 0.02 - i * 0.18, z, r: 0.01, stof: 'stof' }); }
      F.gouden_fiets(b, { x: -8.2, y: 0.05, z: 5.45, ry: 1.15, s: 1.0 }); this.sterretjes = F.taart(b, { x: 8.3, y: 0.05, z: 5.3, s: 1.2 }); F.champagnetoren(b, { x: 9.6, y: 0.05, z: 2.5, s: 1.05 }); F.tvcamera(b, { x: -9.6, y: 0.05, z: 3.1, ry: 1.96, s: 1.25 }); F.microfoon(b, { x: -5.55, y: 0.05, z: 3.1, h: 1.5 });
    }));
    this.band = new Publiek([...muziek.map(([x, y, z, ry], i) => ({ x, y, z, ry, s: 1.12, soort: [2, 5, 8, 11][i], doe: 'juich' })), { x: -9.6 - Math.sin(1.96) * 1.02, y: 0.05, z: 3.1 - Math.cos(1.96) * 1.02, ry: 1.96, s: 1.35, soort: 4, doe: 'staan' }]); s.add(this.band.obj); this.bundels = new F.Bundels(s, lampen, { sterk: 0.12, breed: 1.1 });
  }
  eierbal(s) { const p = this.pop.get(s), g = bouw(HANDDING.eierbal, {}); g.traverse((m) => { if (m.isMesh) m.material = new THREE.MeshStandardMaterial({ color: '#ffc53d', metalness: 0.9, roughness: 0.2 }); }); g.scale.setScalar(4.2); g.add(gloed('#ffd86a', 0.6, { y: 0.1, sterk: 0.7 })); this.scene.add(g); const x = p.obj.position; this.klok.beweeg(1.0, (f) => { g.position.set(x.x, 2.5 + 7 * (1 - f), x.z); g.rotation.y = f * 8; }, EASE.stuiter).then(async () => { this.deeltjes.spuit({ pos: g.position, soort: 'vonk', n: 50, kleur: [KLEUR.goud, '#fff'], snel: 6 }); await this.klok.wacht(1.6); this.scene.remove(g); }); p.zet('juich'); this.klok.wacht(2.6).then(() => p.zet('staan')); }
  // Van achter naar voren naar het podium. De belofte is klaar op het moment dat de winnaar landt: dan begint de slotshow.
  async onthul(eind) {
    const rest = eind.filter((_, i) => i > 2); rest.forEach((e, i) => { const p = this.pop.get(e.s), a = p.obj.position.clone(), b = V((i - (rest.length - 1) / 2) * Math.min(1.8, 13 / rest.length), 0.06, 4.6); this.klok.beweeg(0.6, (f) => p.obj.position.lerpVectors(a, b, f)); });
    for (const i of [2, 1, 0]) {
      const e = eind[i]; if (!e) continue; await this.klok.wacht(i ? 0.7 : 1.3); const p = this.pop.get(e.s), a = p.obj.position.clone(), b = this.vak[i].clone(); b.y += 0.07; geluid.fx('spring'); p.zet('spring'); await this.klok.beweeg(0.7, (f) => { p.obj.position.lerpVectors(a, b, f); p.obj.position.y += Math.sin(f * Math.PI) * 2; }); p.zet(i ? 'staan' : 'juich'); if (i) p.emote('zwaai', 9); geluid.fx('land'); this.deeltjes.spuit({ pos: b.clone().setY(b.y + 1), n: i ? 30 : 120, snel: i ? 5 : 9 }); this.schud = i ? 0.1 : 0.3;
    }
    this.winnaar = this.pop.get(eind[0].s); this.eppo.doe('juich'); if (eind[0].s) this.winnaar.emoteNu = null;
  }
  // Douwe vastgebonden aan een vuurpijl, midden op de loper
  douweVast(aan) { const r = this.raketman; r.visible = aan; r.position.set(0, 0.1, 7.4); r.rotation.set(0, 0, 0); this.douwe.doe('boos'); if (aan) { this.deeltjes.spuit({ pos: V(0, 1.4, 7.4), soort: 'rook', n: 14, snel: 4.2, maat: 0.9, kleur: '#fff' }); geluid.fx('plof', { v: 0.5 }); } }
  lont() { const r = this.raketman.position; this.deeltjes.spuit({ pos: V(r.x + 0.02, r.y + 0.42, r.z - 1.3), soort: 'vonk', n: 9, kleur: ['#fff6cf', KLEUR.goud], snel: 2.6, zwaar: 2, leven: 0.5, maat: 0.2 }); }
  // En daar gaat hij: eerst recht omhoog, dan over het bord heen de lucht in
  douweWeg(duur, tijd) {
    const r = this.raketman; this.douwe.doe('schrik'); this.deeltjes.spuit({ pos: V(0, 0.5, 6.4), soort: 'rook', n: 40, snel: 5, maat: 1.3, kleur: '#fff' }); let rook = 0; this.klok.elk((dt) => {
      const u = Math.min(1, Math.max(0, tijd() / duur)); r.position.set(Math.sin(u * 9) * 0.25 * u, 0.1 + 21 * u ** 1.7, 7.4 - 22 * u ** 3.2); r.rotation.set(-0.5 * u * u, u * u * 7, Math.sin(u * 22) * 0.07); if ((rook -= dt) < 0) { rook = 0.03; const p = r.position; this.vuur.fontein({ x: p.x, y: p.y + 0.4, z: p.z - 1.2, hoog: -7, n: 7 }); this.deeltjes.spuit({ pos: V(p.x, p.y + 0.2, p.z - 1.2), soort: 'rook', n: 2, snel: 1.2, maat: 0.8, kleur: ['#fff', '#ffe3b0'] }); } if (u >= 1) { r.visible = false; return true; } return false;
    });
  }
  update(dt) {
    this.band.beweeg(dt); this.bundels.beweeg(dt); if (Math.random() < dt * 14) this.deeltjes.spuit({ pos: kies(this.sterretjes), soort: 'vonk', n: 1, kleur: ['#fff6cf', KLEUR.goud], snel: 1.3, zwaar: 1.5, leven: 0.45, maat: 0.14 });   // sterretjes op de taart
    for (const p of this.pop.values()) p.update(dt); this.eppo.update(dt); if (this.raketman.visible) this.douwe.update(dt, this.deeltjes); for (const f of this.vl) f.wapper(this.t); this.sier.beweeg(dt); this.vuur.update(dt); super.update(dt);
  }
}
export { TAU };
