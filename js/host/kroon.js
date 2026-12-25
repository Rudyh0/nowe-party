// Het kroontje boven wie bovenaan staat. Neemt iemand anders de leiding, dan vliegt het in een kort filmpje van het ene naar het andere hoofd.
import { THREE, bouw, KLEUR, TAU, gloed, meng, klem, zacht } from '../gedeeld/hulp.js';
import { geluid } from './geluid.js';
import { ui } from './ui.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), JUWEEL = ['#e0263c', '#2f9bff', '#28c743', '#ff7ac0', '#ffffff'];
export class Kroon {
  constructor(bord) {
    this.bord = bord; this.van = null; this.vrij = false; this.t = 0; this.klop = 0; const g = this.obj = new THREE.Group(); this.kr = bouw((b) => {
      b.cil(0.3, 0.27, 0.15, KLEUR.goud, { y: 0.075, open: false, seg: 28, laag: 'metaal' }); b.ring(0.29, 0.032, '#ffe08a', { y: 0.02, rx: Math.PI / 2, laag: 'metaal' }); b.ring(0.305, 0.026, '#ffe08a', { y: 0.15, rx: Math.PI / 2, laag: 'metaal' });
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; b.groep({ x: Math.sin(a) * 0.3, y: 0.14, z: Math.cos(a) * 0.3, ry: a, rx: 0 }, (q) => { q.kegel(0.105, 0.27, KLEUR.goud, { y: 0.125, sz: 0.42, rx: 0.14, seg: 10, laag: 'metaal' }); q.bol(0.046, i % 2 ? '#fff6d8' : '#ffd65e', { y: 0.27, z: 0.036, laag: 'glans' }); }); b.bol(0.04, JUWEEL[i % 5], { x: Math.sin(a + 0.39) * 0.293, y: 0.085, z: Math.cos(a + 0.39) * 0.293, laag: 'glans', sx: 0.9 }); }
      b.bol(0.25, '#b3122b', { y: 0.13, sy: 0.72 }); b.bol(0.05, KLEUR.goud, { y: 0.33, laag: 'metaal' });
    }); g.add(this.kr); this.gl = gloed('#ffd65e', 1.7); this.gl.position.y = 0.16; g.add(this.gl); g.visible = false; g.userData.levend = true; g.userData.vrij = true; bord.scene.add(g);
    this.straal = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 1.15, 14, 28, 1, true), new THREE.MeshBasicMaterial({ color: '#ffdf8a', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); this.straal.visible = false; this.straal.userData.vrij = true; bord.scene.add(this.straal);
  }
  // Plek boven het hoofd. Hangt er een dobbelsteen of een getal boven iemand, dan zweeft het kroontje daar weer boven.
  plek(s, uit = V(0, 0, 0)) { const B = this.bord, p = B.poppen.get(s), o = p.obj.position, m = p.obj.scale.x, bezet = p.lopend || (B.stenen || []).some((d) => d.obj.parent && Math.hypot(d.obj.position.x - o.x, d.obj.position.z - o.z) < 1.2); this.hoog = meng(this.hoog ?? 0, bezet ? 1 : 0, 0.12); return uit.set(o.x, o.y + 2.42 * m + this.hoog * 1.75, o.z); }
  weg() { this.van = null; this.obj.visible = false; }
  beweeg(dt) {
    this.t += dt; this.klop *= Math.exp(-dt * 5); if (this.van && !this.bord.poppen.has(this.van)) this.weg(); if (!this.van && !this.vrij) return; this.obj.visible = true; this.kr.rotation.y += dt * (1.1 + this.klop * 9);
    if (!this.vrij) { const d = this.plek(this.van, this._d ??= V(0, 0, 0)), p = this.obj.position, f = p.distanceTo(d) > 6 ? 1 : 1 - Math.exp(-dt * 11); p.lerp(d, f); this.kr.position.y = Math.sin(this.t * 2.4) * 0.07; } this.groot = meng(this.groot ?? 1, this.vrij ? 1.45 : 1, 1 - Math.exp(-dt * 6)); const s = this.groot + this.klop * 0.5; this.kr.scale.setScalar(s * 1.08); this.gl.material.opacity = 0.5 + 0.12 * Math.sin(this.t * 3) + this.klop * 0.4;
    if (Math.random() < dt * (this.vrij ? 46 : 2.4)) this.bord.deeltjes.spuit({ pos: this.obj.position.clone().add(V((Math.random() - 0.5) * 0.6, 0.2 + this.kr.position.y, (Math.random() - 0.5) * 0.6)), soort: 'vonk', n: 1, kleur: [KLEUR.goud, '#fff'], snel: this.vrij ? 1.2 : 0.5, op: 0.4, leven: 0.7, maat: 0.3 });
  }
  // Het filmpje. oud mag null zijn: dan komt de kroon uit de hemel vallen.
  async wissel(spel, oud, nieuw) {
    const B = this.bord, K = spel.klok, pn = B.poppen.get(nieuw), po = oud && B.poppen.get(oud), o = this.obj; document.body.classList.add('film'); ui.stripWeg(true); geluid.fx('trommel', { d: 0.9 });
    if (po) {
      B.kijkNaar(oud, { af: 7.4, hoog: 3.6, kijk: 1.5, soepel: 5.5 }); await K.wacht(0.95); this.vrij = true; const a = o.position.clone(); po.stemming = 'verbaasd'; po.stoot(0.5, 0.4, 3); geluid.fx('spring'); await K.beweeg(0.55, (f) => { o.position.set(a.x + Math.sin(f * 40) * 0.06 * (1 - f), a.y + Math.sin(f * Math.PI * 0.5) * 0.75, a.z); this.klop = f * 0.6; }); po.stemming = 'sip'; po.zet('balen'); geluid.fx('ooh', { v: 0.7 });
      const s = o.position.clone(), e = this.plek(nieuw).clone(), ver = s.distanceTo(e), duur = klem(0.85 + ver * 0.028, 0.95, 2.0), top = 1.6 + ver * 0.14, k = V(0, 0, 0); geluid.fx('whoosh');
      await K.beweeg(duur, (f) => { const q = zacht(f); this.plek(nieuw, e); o.position.lerpVectors(s, e, q); o.position.y += Math.sin(q * Math.PI) * top; this.klop = 0.5; k.copy(o.position); B.volg([k.x, k.y + 2.2 + ver * 0.04, k.z + 6.6], [k.x, k.y - 0.6, k.z], 7 + 13 * Math.min(1, f * 4)); });
    } else {
      this.vrij = true; const e = this.plek(nieuw).clone(); o.position.copy(e).setY(e.y + 8); B.kijkNaar(nieuw, { af: 7.2, hoog: 3.3, kijk: 1.75, soepel: 5 }); geluid.fx('toverij'); await K.wacht(0.35); await K.beweeg(1.25, (f) => { this.plek(nieuw, e); o.position.set(e.x + Math.sin(f * 9) * 0.3 * (1 - f), e.y + 7 * (1 - zacht(f)), e.z); this.klop = 0.4; });
    }
    this.van = nieuw; this.vrij = false; this.klop = 1; B.kijkNaar(nieuw, { af: 6.6, hoog: 3.0, kijk: 1.6, soepel: 7 }); const q = pn.obj.position; this.straal.visible = true; this.straal.position.set(q.x, q.y + 6.9, q.z); K.beweeg(2.3, (f) => { this.straal.material.opacity = 0.075 * Math.sin(Math.min(1, f * 6) * Math.PI / 2) * (1 - f); this.straal.rotation.y = f * 2; }).then(() => { this.straal.visible = false; });
    geluid.fx('jackpot'); geluid.fx('applaus', { n: 40 }); B.deeltjes.spuit({ pos: V(q.x, q.y + 3, q.z), n: 90, snel: 7 }); B.deeltjes.spuit({ pos: V(q.x, q.y + 2.8, q.z), soort: 'vonk', n: 50, snel: 6, kleur: [KLEUR.goud, '#fff', nieuw.kleur] }); B.schud = Math.max(B.schud || 0, 0.1); if (pn.fiets) pn.zet('juich'); else pn.emote('juich', 2.4); spel.strip();
    await ui.banner(nieuw.naam, oud ? `pakt de kroon af van ${oud.naam}!` : 'staat bovenaan en krijgt de kroon!', 1.9, { klas: 'onderin' }); if (pn.pose === 'juich') pn.zet('staan'); if (po) { po.stemming = null; if (po.pose === 'balen') po.zet('staan'); } document.body.classList.remove('film'); ui.stripWeg(false); await K.wacht(0.25);
  }
}
