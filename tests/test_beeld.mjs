// Rekent na of de automatische beeldkwaliteit het op verschillende computers goed doet: node tests/test_beeld.mjs
import assert from 'node:assert';
import { Beeldkeuze } from '../js/host/beeldkeuze.js';
const W = [1, 0.93, 0.8, 0.66, 0.58, 0.46, 0.32, 0.25, 0.19, 0.16], reeks = (s) => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// bord, zware minigame, bord, lichte minigame... kracht: ms voor het bord op de mooiste stand
function avond(kracht, o = {}) {
  const K = new Beeldkeuze(W), R = reeks(o.zaad || 7), H = 1000 / (o.hz || 60), uit = {}; let laatste = null, wissels = 0;
  for (let ronde = 0; ronde < (o.rondes || 12); ronde++) for (const [naam, maal] of [['bord', 1], ['race', o.zwaar || 1.7], ['bord', 1], ['moi', 0.6]]) {
    K.scene(naam); let t = 0, gm = 0, traag = 0, druk = 0;
    while (t < 60) { const golf = 0.85 + 0.3 * R(); for (let i = 0; i < 30; i++) { const g = kracht * maal * W[K.n] * golf, ms = Math.max(g + (o.tv || 0), o.cpu || 5) * (0.94 + R() * 0.14), dt = Math.max(1, Math.ceil(ms / H - 0.02)) * H; gm = gm ? gm * 0.8 + g * 0.2 : g; if (K.meet(dt / 1000, o.blind ? 0 : gm) !== null) { gm = 0; wissels++; } t += dt / 1000; if (dt > H * 1.5) traag += dt / 1000; druk += Math.min(dt, g + (o.tv || 0)) / 1000; } }
    uit[naam] = { traag: traag / t, druk: druk / t, n: K.n };
  }
  return { ...uit, K, wissels };
}
let n = 0; const goed = (wat, waar) => { assert(waar, wat); n++; };
for (const zaad of [1, 2, 3, 4, 5]) {
  let a = avond(8, { zaad }); goed('snelle computer: bord op zijn mooist', a.bord.n === 0 && a.bord.traag < 0.02);
  for (const k of [14, 18, 22, 26, 32]) { a = avond(k, { zaad }); goed(`kracht ${k}: na een zware minigame weer soepel en met lucht`, a.bord.traag < 0.03 && a.race.traag < 0.05 && a.bord.druk < 0.9 && a.race.druk < 0.9); goed(`kracht ${k}: het lichte spel is mooier dan het zware`, a.moi.n <= a.race.n); }
  for (const k of [12, 18, 24]) { a = avond(k, { zaad, tv: 4 }); goed(`grote tv, kracht ${k}: soepel`, a.bord.traag < 0.06 && a.race.traag < 0.08); a = avond(k, { zaad, blind: 1 }); goed(`zonder meting, kracht ${k}: blijft niet hangen`, a.bord.traag < 0.25 && a.race.traag < 0.3); }
  a = avond(12, { zaad, hz: 30 }); goed('scherm van 30 Hz: gewoon mooi', a.bord.n === 0 && a.K.traagScherm); a = avond(10, { zaad, cpu: 24 }); goed('trage processor: beeld blijft mooi', a.bord.n <= 1);
}
const K = new Beeldkeuze(W); K.scene('a'); K.n = 6; K.scene('b'); goed('onthoudt de stand per scène', K.scene('a') === 6); K.anders(); goed('ander scherm: opnieuw beginnen', K.scenes.size === 0 && !K.vlot);
console.log(`${n} controles goed`);
