// Je eigen poppetje op je telefoon, om te laten dansen terwijl een ander aan de beurt is.
import { THREE, bouw, KLEUR, TAU } from '../gedeeld/hulp.js';
import { maakTekenaar, omgeving, basisLicht } from '../gedeeld/licht.js';
import { Poppetje, bewaarLijven } from '../gedeeld/poppetje.js';
import { schoonPop } from '../gedeeld/onderdelen.js';

bewaarLijven(2);
export function podiumpje(vak) {   // geeft { dans(id), weg() }
  let pop = null; try { pop = JSON.parse(localStorage.getItem('nowe-pop') || 'null'); } catch { /* geen opslag */ } if (!pop) return null;
  const canvas = document.createElement('canvas'); vak.append(canvas); let r; try { r = maakTekenaar(canvas, { alpha: true, schaduw: false }); } catch { canvas.remove(); return null; }   // te oude telefoon: dan alleen de knoppen
  const s = new THREE.Scene(); s.environment = omgeving(r); s.environmentIntensity = 0.55; basisLicht(s, { schaduw: false }); s.add(bouw((b) => { b.cil(1.0, 1.1, 0.14, KLEUR.goud, { y: -0.08, laag: 'glans' }); b.cil(0.93, 0.93, 0.02, KLEUR.fluweel, { y: 0 }); for (let i = 0; i < 16; i++) b.bol(0.04, i % 2 ? '#fff6cf' : '#ffdf80', { x: Math.cos(i * TAU / 16) * 1.05, z: Math.sin(i * TAU / 16) * 1.05, y: -0.05, laag: 'gloei' }); }));
  const p = new Poppetje(schoonPop(pop)); s.add(p.obj); const c = new THREE.PerspectiveCamera(29, 1, 0.1, 30); c.position.set(0, 1.6, 5.6); c.lookAt(0, 0.95, 0); let weg = false, vorig = 0, laatst = 0, tot = 0;
  const lus = (t) => { if (weg) return; requestAnimationFrame(lus); const actief = t < tot; if (t - laatst < (actief ? 24 : 70)) return; laatst = t; const dt = Math.min(0.1, (t - vorig) / 1000 || 0.03); vorig = t; const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; const pr = Math.min(1.6, devicePixelRatio || 1); if (canvas.width !== Math.round(w * pr) || canvas.height !== Math.round(h * pr)) { r.setPixelRatio(pr); r.setSize(w, h, false); c.aspect = w / h; c.updateProjectionMatrix(); } p.update(dt); r.render(s, c); }; requestAnimationFrame(lus);
  return { dans(id) { p.emote(id, 4); tot = performance.now() + 4600; }, weg() { weg = true; p.weg(); r.dispose(); r.forceContextLoss(); } };
}
