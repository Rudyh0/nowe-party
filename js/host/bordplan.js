// De plattegrond van het bord: welke tegels er zijn, waar ze liggen en waar je heen kunt.
import { THREE } from '../gedeeld/hulp.js';

const V = (l) => l.map((p) => new THREE.Vector3(...p));
export const AFSTAND = 2.95;
// Hoofdroute, rond met de klok mee. y is de hoogte: over het Drentse heuveltje loop je omhoog.
const HOOFD = V([[0, 0, 17], [8, 0, 18], [15.5, 0, 15.5], [20.5, 0.2, 10], [21.5, 1.3, 3.5], [17.5, 2.5, -2.5], [21, 2.7, -9], [15, 2.5, -14.5], [8, 1.2, -12], [1.5, 0.3, -15.5], [-6, 0, -13.5], [-13, 0, -16.5], [-20.5, 0, -12.5], [-17, 0, -5.5], [-21.5, 0, 0.5], [-20, 0, 8], [-14, 0, 11.5], [-9, 0, 17]]);
const BRUG = V([[21.5, 1.3, 3.5], [15.5, 2.6, 3.2], [9, 3.4, 0.6], [2, 3.6, -0.6], [-5, 3.0, 0.6], [-10.5, 1.5, 4], [-14, 0, 11.5]]);       // over de brug, dwars door de stad
const IJS = V([[1.5, 0.3, -15.5], [-0.5, 0, -10], [-6, 0, -7.6], [-11.5, 0, -8.2], [-17, 0, -5.5]]);                                          // over het ijs, achter Douwe langs

export const SOORTEN = {
  start: { naam: 'Start', ic: 'start', kleur: '#e0263c' }, neutraal: { naam: 'Neutraal', ic: 'neutraal', kleur: '#7f8b99' }, quiz: { naam: 'Quiz', ic: 'quiz', kleur: '#2f8fe8' }, pompeblad: { naam: 'Evil pompeblêd', ic: 'pompeblad', kleur: '#0b3f86' },
  minigame: { naam: 'Minigame', ic: 'minigame', kleur: '#8a3ffc' }, munt: { naam: 'Munten', ic: 'munt', kleur: '#1fa35c' }, minmunt: { naam: 'Munten kwijt', ic: 'minmunt', kleur: '#d2202f' }, powerup: { naam: 'Powerup', ic: 'powerup', kleur: '#ff7ac0' },
};
const LET = { n: 'neutraal', q: 'quiz', p: 'pompeblad', M: 'minigame', m: 'munt', '-': 'minmunt', u: 'powerup' };
const PATROON = { hoofd: 'mnqMpmun-MqmnpMmuq-nMpmqnMu-mpnqMmu-pnMqm', brug: 'pmu-pMpm-up', ijs: 'uqpmMu-p' };

function verdeel(curve, van, tot, n) { const uit = []; for (let i = 0; i < n; i++) uit.push(curve.getPointAt(van + (tot - van) * i / n)); return uit; }

export function maakPlan() {
  const tegels = [], curve = new THREE.CatmullRomCurve3(HOOFD, true, 'centripetal'); curve.arcLengthDivisions = 1200; const n = Math.round(curve.getLength() / AFSTAND);
  verdeel(curve, 0, 1, n).forEach((pos, i) => tegels.push({ id: i, pos, soort: i ? LET[PATROON.hoofd[(i - 1) % PATROON.hoofd.length]] : 'start', volg: [(i + 1) % n], pad: 'hoofd' }));
  const bij = (p) => tegels.slice(0, n).reduce((b, t) => (t.pos.distanceTo(p) < b.pos.distanceTo(p) ? t : b)).id;
  const curves = [{ naam: 'hoofd', curve }];
  for (const [naam, pt] of [['brug', BRUG], ['ijs', IJS]]) {
    const a = bij(pt[0]), b = bij(pt[pt.length - 1]), c = new THREE.CatmullRomCurve3([tegels[a].pos.clone(), ...pt.slice(1, -1), tegels[b].pos.clone()], false, 'centripetal'); c.arcLengthDivisions = 600; const L = c.getLength(), rand = 3.35, k = Math.round((L - 2 * rand) / AFSTAND) + 1; let vorig = a;
    for (let i = 1; i <= k; i++) { const id = tegels.length; tegels.push({ id, pos: c.getPointAt((rand + (L - 2 * rand) * (i - 1) / (k - 1)) / L), soort: LET[PATROON[naam][(i - 1) % PATROON[naam].length]], volg: [], pad: naam }); if (i === 1) { tegels[a].volg.push(id); tegels[a].splitsing = naam; } else tegels[vorig].volg = [id]; vorig = id; } tegels[vorig].volg = [b]; curves.push({ naam, curve: c, van: a, naar: b });
  }
  // een splitsing mag geen lastige tegel zijn, want daar loop je vaak langs
  for (const t of tegels) if (t.splitsing) t.soort = 'neutraal';
  const richting = (id) => { const t = tegels[id], q = tegels[t.volg[0]]; return Math.atan2(q.pos.x - t.pos.x, q.pos.z - t.pos.z); };
  return { tegels, curves, n, richting };
}
export const SPLITS = {
  brug: [{ naam: 'Om de heuvel', sub: 'Lang en veilig, langs het hunebed', ic: 'rechts' }, { naam: 'Over de brug', sub: 'Kort, maar vol pompeblêden', ic: 'links' }],
  ijs: [{ naam: 'Langs Douwe', sub: 'Voor het casino langs', ic: 'rechts' }, { naam: 'Over het ijs', sub: 'Snel achter het casino om', ic: 'links' }],
};
