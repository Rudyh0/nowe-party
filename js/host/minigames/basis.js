// Gedeelde basis voor de minigames.
import { bordpalen, THREE, bouw, KLEUR, Lampjes, tint, klem, tussen, kies, TAU, hoekVerschil, zaadje, kerstboom, gloed, vlag, bord as neon, doek, textuur, meng, heel, schud, zacht } from '../../gedeeld/hulp.js';
import { basisLicht } from '../../gedeeld/licht.js';
import { Poppetje } from '../../gedeeld/poppetje.js';
import { Toneel, sneeuwval, EASE } from '../motor.js';
import { geluid } from '../geluid.js';
import { ui, esc, el } from '../ui.js';
import * as D from '../decor.js';
import { Sier } from '../sier.js';

export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export class MiniSpel extends Toneel {
  constructor(ctx, o) { super(o); Object.assign(this, ctx); this.loopt = false; this.klaar = false; this.tijd = 0; this.omgevingSterk = 0.4; this.L = new Lampjes(); }
  lampenAf() { this.scene.add(this.L.maak()); }
  fx(n, o) { geluid.fx(n, o); }
  get sterkte() { return this.groep.sterkte ?? 1; }   // hoe goed de computerspelers zijn: 0 makkelijk, 1 normaal, 2 pittig
  bij(s, d) { this.groep.bij(s, d); }
  update(dt) { this.sier?.beweeg(dt); super.update(dt); }
  scorebord(html, breed = false) { ui.midden(html ? `<div class="scorebord ${breed ? 'breed' : ''}">${html}</div>` : null); }
}
export { zacht, THREE, bouw, bordpalen, KLEUR, Lampjes, tint, klem, tussen, kies, TAU, hoekVerschil, zaadje, kerstboom, gloed, vlag, neon, doek, textuur, meng, heel, schud, basisLicht, Poppetje, Toneel, sneeuwval, EASE, geluid, ui, esc, el, D, Sier };
