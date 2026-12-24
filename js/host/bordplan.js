// De plattegrond van het bord: zwevende plateaus, de route eroverheen, de tegels en waar je heen kunt.
import { THREE } from '../gedeeld/hulp.js';

export const AFSTAND = 2.95;
// Plateaus. v: hoekpunten van de omtrek (wordt rond gemaakt), y: hoogte, diep: hoe ver de rots naar beneden loopt.
export const PLATEAUS = [
  { id: 'plein', y: 0, diep: 15, soort: 'stad', v: [[-13.2, 12.6], [-6, 11.4], [6, 11.4], [12.4, 12.2], [13.4, 17.5], [12, 24], [6.5, 26], [-6.5, 26], [-12.4, 24], [-14, 18]] },
  { id: 'kermis', y: 1.3, diep: 15, soort: 'planken', v: [[16.6, 12.2], [21, 10.4], [27.6, 12], [30, 17], [27.4, 22.4], [21, 24], [16.4, 21.4], [15.2, 16.6]] },
  { id: 'stadion', y: 3.9, diep: 18, soort: 'veld', v: [[17.4, -3.4], [24, -4.6], [31, -3], [32.4, 2], [30.6, 7.4], [24, 8.6], [18.2, 7.6], [16.6, 2.4]] },
  { id: 'straat', y: 7.2, diep: 22, soort: 'klinkers', v: [[9.2, -7.6], [15, -6.8], [22, -7], [25.6, -9.4], [26, -15], [22.6, -18.6], [14.5, -19], [9.6, -16.4], [8.2, -12]] },
  { id: 'top', y: 10.4, diep: 26, soort: 'sneeuw', v: [[-7.2, -12.4], [-3, -11.4], [2.6, -11.6], [6.4, -13.6], [7.4, -18.6], [5, -24], [-1, -25.8], [-6.4, -23.6], [-8.2, -18]] },
  { id: 'gokrots', y: 8.0, diep: 24, soort: 'fluweel', v: [[-23.4, -9.4], [-16, -8.6], [-10.8, -10.2], [-9.8, -15], [-11.6, -21], [-18, -24], [-24.6, -21.4], [-26.4, -15]] },
  { id: 'hei', y: 5.6, diep: 18, soort: 'hei', v: [[-31.6, -7.4], [-25, -8.2], [-18.6, -5.6], [-17.2, -1], [-19.4, 2.4], [-26, 3.4], [-32, 1.4], [-33.4, -3.4]] },
  { id: 'boerenland', y: 2.6, diep: 16, soort: 'gras', v: [[-32, 5.2], [-25.6, 4.6], [-19, 5.2], [-15.8, 8.4], [-17, 13.6], [-22.6, 15.6], [-29.4, 14.6], [-33, 10.4]] },
  { id: 'meer', y: 1.4, diep: 12, soort: 'ijs', v: [[-12.6, -0.6], [-7, -3.4], [2, -4.4], [10.4, -3], [13.4, 1.4], [12, 6.4], [4, 8.6], [-6, 8.4], [-12.4, 5.6]] },
  { id: 'terras', y: 6.4, diep: 18, soort: 'ijs2', v: [[-14.8, -6.2], [-9, -8.6], [-2.6, -9.6], [0.4, -7.4], [-1.4, -4.6], [-7, -3.4], [-12.4, -3.0], [-15.2, -4.2]] },
];
export const plateau = (id) => PLATEAUS.find((p) => p.id === id);
const HOOFD = [[0, 17.4], [6, 17.8], [11.4, 17], [17.4, 17.2], [21.6, 16.2], [23.4, 12.6], [23.4, 9.2], [21, 5.8], [20.6, 1.6], [22, -2.4], [21.4, -6.6], [20.8, -10.4], [16.6, -11.6], [11.6, -11.4], [7.4, -13.4], [3.6, -14.6], [-0.6, -14.2], [-4.6, -14.4], [-9, -13.6], [-13, -12.6], [-18, -12.2], [-22.4, -10.6], [-24.4, -6.6], [-23.4, -2.4], [-24.4, 1.6], [-26, 5.4], [-24.6, 9.6], [-20, 11.4], [-15.4, 13.4], [-10.8, 16.4], [-5.6, 17.6]];
const BRUG = [[20.6, 1.6], [15.8, 2.6], [9.6, 2.6], [2.4, 2.0], [-4.6, 2.6], [-11.4, 4.8], [-16.4, 8.4], [-20, 11.4]];       // hangbrug, dwars over het meer
const IJS = [[-0.6, -14.2], [-2.2, -10.6], [-3.6, -7], [-8, -5.8], [-12.6, -5.4], [-17.4, -4.2], [-23.4, -2.4]];              // over het ijsterras, onder Douwe langs

export const SOORTEN = {
  start: { naam: 'Start', ic: 'start', kleur: '#e0263c' }, neutraal: { naam: 'Neutraal', ic: 'neutraal', kleur: '#7f8b99' }, quiz: { naam: 'Quiz', ic: 'quiz', kleur: '#2f8fe8' }, pompeblad: { naam: 'Evil pompeblêd', ic: 'pompeblad', kleur: '#0b3f86' },
  minigame: { naam: 'Minigame', ic: 'minigame', kleur: '#8a3ffc' }, munt: { naam: 'Munten', ic: 'munt', kleur: '#1fa35c' }, minmunt: { naam: 'Munten kwijt', ic: 'minmunt', kleur: '#d2202f' }, powerup: { naam: 'Powerup', ic: 'powerup', kleur: '#ff7ac0' },
};
const LET = { n: 'neutraal', q: 'quiz', p: 'pompeblad', M: 'minigame', m: 'munt', '-': 'minmunt', u: 'powerup' };
// Ruim een kwart van de tegels is een minigame.
const PATROON = { hoofd: 'mMnqMpmuM-MqMpnuMmq-MpMmnMu-pMmqMpMuM-pqMmpuMqm-Mpm', brug: 'pMum-pMqmpM-uM', ijs: 'uMqpMmu-M' };

// ---------------------------------------------------------------- vormen
export function omtrek(p, n = 72) {   // gladde omtrek van een plateau, tegen de klok in
  if (p._o?.length === n) return p._o; const c = new THREE.CatmullRomCurve3(p.v.map(([x, z]) => new THREE.Vector3(x, 0, z)), true, 'centripetal'); return (p._o = c.getSpacedPoints(n).slice(0, n).map((q) => [q.x, q.z]));
}
export function binnen(p, x, z) { const o = omtrek(p); let r = false; for (let i = 0, j = o.length - 1; i < o.length; j = i++) if ((o[i][1] > z) !== (o[j][1] > z) && x < (o[j][0] - o[i][0]) * (z - o[i][1]) / (o[j][1] - o[i][1]) + o[i][0]) r = !r; return r; }
export function randAfstand(p, x, z) { const o = omtrek(p); let m = 1e9; for (let i = 0; i < o.length; i++) { const [ax, az] = o[i], [bx, bz] = o[(i + 1) % o.length], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); m = Math.min(m, Math.hypot(x - ax - dx * t, z - az - dz * t)); } return m; }
export function grond(x, z) { let y = null; for (const p of PLATEAUS) if ((y === null || p.y > y) && binnen(p, x, z)) y = p.y; return y; }

// Route met hoogtes: vlak op een plateau, en daartussen een trap of brug.
function route(punten, dicht, extra) {
  const c = new THREE.CatmullRomCurve3(punten.map(([x, z]) => new THREE.Vector3(x, 0, z)), dicht, 'centripetal'); c.arcLengthDivisions = 1500; const N = dicht ? 700 : 260, P = [], H = [];
  for (let i = 0; i <= N; i++) { const q = c.getPointAt(i / N); P.push(q); let h = null; for (const p of PLATEAUS) if (!extra?.over?.includes(p.id) && binnen(p, q.x, q.z) && randAfstand(p, q.x, q.z) > 0.9 && (h === null || p.y > h.y)) h = p; H.push(h ? h.y : null); }
  if (extra) { H[0] = extra.van; H[N] = extra.naar; } const stukken = []; let i = 0;
  while (i <= N) { if (H[i] !== null) { i++; continue; } let a = i - 1, b = i; while (b <= N && H[b] === null) b++; const y0 = H[a], y1 = H[b > N ? 0 : b]; for (let k = i; k < b && k <= N; k++) { const t = (k - a) / (b - a); H[k] = y0 + (y1 - y0) * t + (extra?.boog && b - a > 40 ? Math.sin(t * Math.PI) * extra.boog : 0); } stukken.push({ a: a / N, b: Math.min(N, b) / N, y0, y1 }); i = b; }
  P.forEach((q, k) => { q.y = H[k]; }); if (dicht) P.pop();
  const R = new THREE.CatmullRomCurve3(P, dicht, 'centripetal'); R.arcLengthDivisions = 2400; return { curve: R, stukken };
}
function verdeel(curve, n) { const uit = []; for (let i = 0; i < n; i++) uit.push(curve.getPointAt(i / n)); return uit; }

let plan = null;
export function maakPlan() {   // geeft elke keer verse tegels (rampen husselen ze), maar rekent de route maar één keer uit
  plan ??= reken(); return { ...plan, tegels: plan.tegels.map((t) => ({ ...t, pos: t.pos.clone(), volg: t.volg.slice() })) };
}
function reken() {
  const tegels = [], h = route(HOOFD, true), curve = h.curve, n = Math.round(curve.getLength() / AFSTAND);
  verdeel(curve, n).forEach((pos, i) => tegels.push({ id: i, pos, soort: i ? LET[PATROON.hoofd[(i - 1) % PATROON.hoofd.length]] : 'start', volg: [(i + 1) % n], pad: 'hoofd' }));
  const bij = (x, z) => tegels.slice(0, n).reduce((b, t) => (Math.hypot(t.pos.x - x, t.pos.z - z) < Math.hypot(b.pos.x - x, b.pos.z - z) ? t : b)).id;
  const curves = [{ naam: 'hoofd', curve, stukken: h.stukken }];
  for (const [naam, pt, extra] of [['brug', BRUG, { over: ['meer'], boog: 1.1 }], ['ijs', IJS, {}]]) {
    const a = bij(...pt[0]), b = bij(...pt[pt.length - 1]), A = tegels[a].pos, B = tegels[b].pos; const r = route([[A.x, A.z], ...pt.slice(1, -1), [B.x, B.z]], false, { ...extra, van: A.y, naar: B.y }), c = r.curve, L = c.getLength(), rand = 3.35, k = Math.round((L - 2 * rand) / AFSTAND) + 1; let vorig = a;
    for (let i = 1; i <= k; i++) { const id = tegels.length; tegels.push({ id, pos: c.getPointAt((rand + (L - 2 * rand) * (i - 1) / (k - 1)) / L), soort: LET[PATROON[naam][(i - 1) % PATROON[naam].length]], volg: [], pad: naam }); if (i === 1) { tegels[a].volg.push(id); tegels[a].splitsing = naam; } else tegels[vorig].volg = [id]; vorig = id; } tegels[vorig].volg = [b]; curves.push({ naam, curve: c, stukken: r.stukken, van: a, naar: b });
  }
  // een splitsing mag geen lastige tegel zijn, want daar loop je vaak langs
  for (const t of tegels) if (t.splitsing) t.soort = 'neutraal';
  const richting = (id) => { const t = tegels[id], q = tegels[t.volg[0]]; return Math.atan2(q.pos.x - t.pos.x, q.pos.z - t.pos.z); };
  return { tegels, curves, n, richting };
}
export const SPLITS = {
  brug: [{ naam: 'Door de Stad', sub: 'Lang, langs de Poelestraat en Douwe', ic: 'rechts' }, { naam: 'Over de hangbrug', sub: 'Kort, maar vol pompeblêden', ic: 'links' }],
  ijs: [{ naam: 'Langs Douwe', sub: 'Voor het casino langs', ic: 'rechts' }, { naam: 'Over het ijsterras', sub: 'Snel onder het casino door', ic: 'links' }],
};
