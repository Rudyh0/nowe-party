// De gokzaal van Douwe: decor dat alle gokspellen delen.
import { THREE, bouw, KLEUR, Lampjes, doek, textuur, pompeblad, bord as neon, gloed, vlag } from '../../gedeeld/hulp.js';
import { basisLicht } from '../../gedeeld/licht.js';
import { Poppetje } from '../../gedeeld/poppetje.js';
import { Toneel } from '../motor.js';
import { Douwe } from '../figuren.js';
import { geluid } from '../geluid.js';

export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export class Zaal extends Toneel {
  constructor(ctx, o = {}) {
    super({ fov: 36 }); Object.assign(this, ctx); const s = this.scene, L = this.L = new Lampjes(); s.background = new THREE.Color('#061a38'); this.omgevingSterk = 0.4; basisLicht(s, { vanaf: [3, 14, 9], bereik: 11, zon: 1.9, hemel: 0.75, lucht: '#cfe0ff', grond: '#20305a' });
    const c = doek(512, 512, (x) => { x.fillStyle = '#0c3f86'; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#0b3672' : '#0e4a9c'; x.fillRect(i * 128, j * 128, 128, 128); pompeblad(x, i * 128 + 64, j * 128 + 64, 36, (i + j) % 2 ? '#c21d36' : '#e8eefb'); } }); const v = new THREE.Mesh(new THREE.PlaneGeometry(34, 22), new THREE.MeshStandardMaterial({ map: textuur(c, { herhaal: [4.2, 2.75] }), roughness: 0.9 })); v.rotation.x = -Math.PI / 2; v.receiveShadow = true; s.add(v);
    s.add(bouw((b) => { for (let i = 0; i < 26; i++) b.cil(0.72, 0.72, 11, i % 2 ? '#f0f4fc' : '#0b4ea2', { x: -16.2 + i * 1.3, y: 5.5, z: -7.4, seg: 14 }); b.doos(34, 0.7, 0.8, KLEUR.goud, { y: 0.35, z: -6.7, laag: 'glans' }); b.doos(34, 1.1, 1, '#c21d36', { y: 10.4, z: -6.7, r: 0.3 }); for (const x of [-9.6, 9.6]) { b.cil(0.45, 0.55, 9.6, KLEUR.goud, { x, y: 4.8, z: -6.2, laag: 'glans' }); b.bol(0.75, KLEUR.goud, { x, y: 9.8, z: -6.2, laag: 'metaal' }); } })); L.lijn([[-16, 9.6, -6.1], [16, 9.6, -6.1]], 0.6, [KLEUR.goud, '#fff'], { soort: 'loop', snel: 1.3, maat: 0.6 }); L.lijn([[-16, 0.8, -6.2], [16, 0.8, -6.2]], 0.6, [KLEUR.goud, '#ff5b6e'], { soort: 'knipper', snel: 4, maat: 0.45 });
    if (o.titel) { s.add(neon(o.titel, { w: 1100, h: 190, breed: 9.6, kleur: '#fff', achter: '#0b2c60', rand: '#ff3d55', y: o.ty ?? 8.1, z: -6.0 })); s.add(gloed('#ff3d55', 9, { y: o.ty ?? 8.1, z: -6.3, sterk: 0.25 })); }
    this.douwe = new Douwe(); this.douwe.obj.position.copy(o.douwe || V(5.6, 0, 0.2)); this.douwe.obj.rotation.y = o.douweRy ?? -0.45; s.add(this.douwe.obj); this.p = new Poppetje(this.s.pop, { geenFiets: true }); this.p.obj.position.copy(o.speler || V(-5, 0, 0.8)); this.p.obj.rotation.y = o.spelerRy ?? 0.5; this.p.obj.scale.setScalar(1.3); s.add(this.p.obj); this.vl = [-12, 12].map((x) => { const f = vlag('friesland', 2.4, 1.6, { stok: 5.6 }); f.position.set(x, 0, -4.8); s.add(f); return f; }); this.zetCamera(...(o.cam || [[0, 5.4, 13.5], [0, 2.6, 0]]));
  }
  af() { this.scene.add(this.L.maak()); }
  fx(n, o) { geluid.fx(n, o); }
  scherm(titel, tekst, ic) { this.groep.scherm(this.s, { s: 'wacht', titel, tekst, ic }); }
  zeg(t, g) { return this.dia.zeg(this.douwe, t, { gebaar: g, wacht: 0.8 }); }
  feest(win) { if (win > 0) { this.p.zet('juich'); this.douwe.doe('boos'); this.deeltjes.spuit({ pos: this.p.obj.position.clone().setY(3), n: 90, kleur: [KLEUR.goud, '#ffe08a', '#fff'], snel: 7 }); } else if (win < 0) { this.p.zet('balen'); this.douwe.doe('lach'); this.fx('lach'); } return win; }
  update(dt) { this.douwe.update(dt, this.deeltjes); this.p.update(dt); for (const f of this.vl) f.wapper(this.t); super.update(dt); }
}
