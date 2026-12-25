// Een filmpje waarin iedereen achter elkaar ergens naar binnen loopt, voordat het spel begint.
import { V, klem, TAU, Poppetje, geluid, Toneel } from './basis.js';

const P = Math.PI;
export class Binnenkomst extends Toneel {   // zelf in te vullen: pad(f) met f van 0 tot 1, deurplek, en eventueel kleuren
  constructor(c) { super({ fov: 40 }); Object.assign(this, c); this.omgevingSterk = 0.4; this.contactVloer = null; this.tijd = 0; this.kleuren = ['#ff4fd2', '#38e1ff', '#7dff5a']; }
  get tussentijd() { return Math.min(0.42, 3.6 / this.spelers.length); }
  get looptijd() { return 6.1 + this.tussentijd * this.spelers.length; }
  lopers() { this.w = this.spelers.map((sp, i) => { const p = new Poppetje({ ...sp.pop, obj: 'geen' }, { geenFiets: true }); p.obj.scale.setScalar(1.12); this.scene.add(p.obj); return { p, i, klaar: false, zij: (i % 2 ? 1 : -1) * (0.28 + (i % 3) * 0.08), op: 0.35 + i * this.tussentijd }; }); this.loopjes(0); }
  loopjes(dt) {
    for (const w of this.w) {
      const o = w.p.obj.position, f = klem((this.tijd - w.op) / 5.6, 0, 1), a = this.pad(f), b = this.pad(Math.min(1, f + 0.012)), h = Math.atan2(b.x - a.x, b.z - a.z), smal = f > 0.62 ? 0.4 : 1; o.set(a.x + Math.cos(h) * w.zij * smal, a.y + 0.02, a.z - Math.sin(h) * w.zij * smal);
      if (f > 0 && f < 1) { let q = (h - w.p.obj.rotation.y) % TAU; if (q > P) q -= TAU; if (q < -P) q += TAU; w.p.obj.rotation.y += q * Math.min(1, dt * 10); if (dt === 0) w.p.obj.rotation.y = h; } else if (f === 0) w.p.obj.rotation.y = P / 2;
      w.p.snelheid = f > 0 && f < 1 ? 1.15 : 0; w.p.obj.visible = f < 0.985; w.p.update(dt); if (!w.klaar && f > 0.9) { w.klaar = true; geluid.fx('bliep', { n: w.i % 12, min: 0.09, v: 0.5 }); this.deeltjes.spuit({ pos: V().copy(this.deurplek), soort: 'vonk', n: 10, kleur: this.kleuren, snel: 2.6 }); }
    }
  }
  weg() { for (const w of this.w) w.p.weg?.(); super.weg(); }
}
