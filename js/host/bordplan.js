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
  cherso: { naam: 'Vakantie: Chersonissos', ic: 'cherso', kleur: '#10b3b8' }, villa: { naam: 'Vakantie: Orihuela', ic: 'villa', kleur: '#ff8a24' },
};
const LET = { n: 'neutraal', q: 'quiz', p: 'pompeblad', M: 'minigame', m: 'munt', '-': 'minmunt', u: 'powerup', c: 'cherso', v: 'villa' };
// Ruim een kwart van de tegels is een minigame.
const PATROON = { hoofd: 'mMnqMpuMmqnpvMmq-MpMmnMu-MmqMpuM-cqMmpMu-mpM', brug: 'pMum-pMqmvM-uM', ijs: 'McpMmuMm' };

// ---------------------------------------------------------------- vormen
export function omtrek(p, n = 72) {   // gladde omtrek van een plateau, tegen de klok in
  if (p._o?.length === n) return p._o; const c = new THREE.CatmullRomCurve3(p.v.map(([x, z]) => new THREE.Vector3(x, 0, z)), true, 'centripetal'); return (p._o = c.getSpacedPoints(n).slice(0, n).map((q) => [q.x, q.z]));
}
export function binnen(p, x, z) { const o = omtrek(p); let r = false; for (let i = 0, j = o.length - 1; i < o.length; j = i++) if ((o[i][1] > z) !== (o[j][1] > z) && x < (o[j][0] - o[i][0]) * (z - o[i][1]) / (o[j][1] - o[i][1]) + o[i][0]) r = !r; return r; }
export function randAfstand(p, x, z) { const o = omtrek(p); let m = 1e9; for (let i = 0; i < o.length; i++) { const [ax, az] = o[i], [bx, bz] = o[(i + 1) % o.length], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); const u = x - ax - dx * t, v = z - az - dz * t, d = u * u + v * v; if (d < m) m = d; } return Math.sqrt(m); }
export function grond(x, z) { let y = null; for (const p of PLATEAUS) if ((y === null || p.y > y) && binnen(p, x, z)) y = p.y; return y; }

// Route met hoogtes: vlak op een plateau, en daartussen een trap of brug.
function route(punten, dicht, extra) {
  const c = new THREE.CatmullRomCurve3(punten.map(([x, z]) => new THREE.Vector3(x, 0, z)), dicht, 'centripetal'); c.arcLengthDivisions = 1500; const N = dicht ? 700 : 260, P = [], H = [];
  for (let i = 0; i <= N; i++) { const q = c.getPointAt(i / N); P.push(q); let h = null; for (const p of PLATEAUS) if (!extra?.over?.includes(p.id) && binnen(p, q.x, q.z) && randAfstand(p, q.x, q.z) > 0.9 && (h === null || p.y > h.y)) h = p; H.push(h ? h.y : null); }
  if (extra) { H[0] = extra.van; H[N] = extra.naar; } const stukken = []; let i = 0;
  while (i <= N) { if (H[i] !== null) { i++; continue; } let a = i - 1, b = i; while (b <= N && H[b] === null) b++; const y0 = H[a], y1 = H[b > N ? 0 : b];
    // De trap begint pas bij de rand van het hoogste eiland. Eerder ging hij al binnen de rand omlaag en zakten tegels door de vloer.
    const hoog = PLATEAUS.filter((p) => p.y === Math.max(y0, y1) && !extra?.over?.includes(p.id)), binn = (k) => hoog.some((p) => binnen(p, P[k].x, P[k].z)), op = (k) => binn(k) || (y0 > y1 ? binn(Math.max(0, k - 2)) : binn(Math.min(N, k + 2)));   // de loper loopt net over de rand door
     if (y0 > y1) while (i < b - 6 && i <= N && op(i)) { H[i] = y0; a = i; i++; } else if (y1 > y0) while (b - 1 > i + 6 && b - 1 <= N && op(b - 1)) { b--; H[b] = y1; }
    for (let k = i; k < b && k <= N; k++) { const t = (k - a) / (b - a); H[k] = y0 + (y1 - y0) * t + (extra?.boog && b - a > 40 ? Math.sin(t * Math.PI) * extra.boog : 0); } stukken.push({ a: a / N, b: Math.min(N, b) / N, y0, y1 }); i = b; }
  P.forEach((q, k) => { q.y = H[k]; }); if (dicht) P.pop();
  const R = new THREE.CatmullRomCurve3(P, dicht, 'centripetal'); R.arcLengthDivisions = 2400;
  // Een trap is langer dan zijn plattegrond, dus begin en eind rekenen we om naar de afstand langs de route zelf.
  const len = R.getLengths(2400), uit = (t) => { const k = Math.min(1, t) * 2400, j = Math.min(2399, Math.floor(k)); return (len[j] + (len[j + 1] - len[j]) * (k - j)) / len[2400]; }; for (const q of stukken) { q.a = uit(q.a); q.b = uit(q.b); }
  return { curve: R, stukken };
}
// Op een trap ligt nooit een tegel. Elk vlak stuk tussen twee trappen wordt van trap tot trap netjes gelijk gevuld, ongeveer één per 2,95 meter.
const VRIJ = 1.3;   // zoveel ruimte houdt het midden van een tegel tot de eerste tree
function verdeel(L, trappen, dicht) {   // geeft de plekken in meters langs de route
  const uit = [], vul = (a, b, na = 0) => { const n = Math.max(0, Math.round((b - a) / AFSTAND + 0.22)); if (!n && b >= a) uit.push((a + b) / 2); for (let i = na; n && i <= n; i++) uit.push(a + (b - a) * i / n); }, t = trappen;
  if (dicht) { uit.push(0); vul(0, t[0][0] - VRIJ, 1); for (let i = 1; i < t.length; i++) vul(t[i - 1][1] + VRIJ, t[i][0] - VRIJ); const a = t.at(-1)[1] + VRIJ, n = Math.round((L - a) / AFSTAND + 0.22); for (let i = 0; i < n; i++) uit.push(a + (L - a) * i / n); return uit; }
  const EIND = 2.7; let van = EIND; for (const [a, b] of [...t, [L - EIND + VRIJ, L]]) { if (a - VRIJ >= van) vul(van, a - VRIJ); van = Math.max(van, b + VRIJ); } return uit;
}
// Ligt er een tegel half onder de rand van een hoger eiland, dan schuift hij een stukje op. trappen: [van, tot] in meters.
function zetTegels(curve, f, dicht, trappen = []) {
  const L = curve.getLength(), op = (q) => curve.getPointAt(dicht ? (q + 1) % 1 : Math.max(0, Math.min(1, q))); const onder = (p) => { let n = 0; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, x = p.x + Math.cos(a) * 1.12, z = p.z + Math.sin(a) * 1.12; if (PLATEAUS.some((e) => e.y > p.y + 0.12 && e.y < p.y + 3.4 && binnen(e, x, z))) n++; } return n; };
  const diep = (m) => Math.max(0, ...trappen.map(([a, b]) => Math.min(m - (a - VRIJ), b + VRIJ - m)));   // hoe ver ligt dit punt op een trap?
  // Alle tegels tegelijk op hun plek leggen: zo dicht mogelijk bij de gelijke verdeling, nooit onder een rand, nooit op een trap en nooit tegen elkaar aan.
  const M = 17, stap = 0.1, dic = 2.45, K = 2 * M + 1, P = f.map((q) => Array.from({ length: K }, (_, k) => { const s = (k - M) * stap, p = op(q + s / L); return { q: q + s / L, p, w: onder(p) * 4 + s * s * 1.4 + diep(q * L + s) * 90 }; })), kost = [], van = []; const D = (a, b) => Math.hypot(a.p.x - b.p.x, a.p.z - b.p.z);
  for (let i = 0; i < f.length; i++) { kost.push([]); van.push([]); for (let k = 0; k < K; k++) { const c = P[i][k]; let m = 0, v = -1; if (i) { m = 1e9; for (let h = 0; h < K; h++) { const w = kost[i - 1][h] + Math.max(0, dic - D(P[i - 1][h], c)) * 60; if (w < m) { m = w; v = h; } } } const vast = dicht && !i && k !== M ? 1e6 : 0, sluit = dicht && i === f.length - 1 ? Math.max(0, dic - D(c, P[0][M])) * 60 : 0; kost[i][k] = m + c.w + vast + sluit; van[i][k] = v; } }
  const uit = []; let k = kost.at(-1).indexOf(Math.min(...kost.at(-1))); for (let i = f.length - 1; i >= 0; i--) { uit[i] = P[i][k].q; k = van[i][k]; }
  return uit.map((q) => Object.assign(op(q).clone(), { f: q }));
}

let plan = null;
export function maakPlan() {   // geeft elke keer verse tegels (rampen husselen ze), maar rekent de route maar één keer uit
  plan ??= reken(); return { ...plan, tegels: plan.tegels.map((t) => ({ ...t, pos: t.pos.clone(), volg: t.volg.slice() })) };
}
function reken() {
  const tegels = [], h = route(HOOFD, true), curve = h.curve, trap = (st, L) => st.map((q) => [q.a * L, q.b * L]), LH = curve.getLength(), th = trap(h.stukken, LH), rond = zetTegels(curve, verdeel(LH, th, true).map((m) => m / LH), true, th), n = rond.length;
  rond.forEach((pos, i) => tegels.push({ id: i, pos, f: pos.f, soort: i ? LET[PATROON.hoofd[(i - 1) % PATROON.hoofd.length]] : 'start', volg: [(i + 1) % n], pad: 'hoofd' }));
  const bij = (x, z) => tegels.slice(0, n).reduce((b, t) => (Math.hypot(t.pos.x - x, t.pos.z - z) < Math.hypot(b.pos.x - x, b.pos.z - z) ? t : b)).id;
  const curves = [{ naam: 'hoofd', curve, stukken: h.stukken }];
  for (const [naam, pt, extra] of [['brug', BRUG, { over: ['meer'], boog: 1.1 }], ['ijs', IJS, {}]]) {
    const a = bij(...pt[0]), b = bij(...pt[pt.length - 1]), A = tegels[a].pos, B = tegels[b].pos; const r = route([[A.x, A.z], ...pt.slice(1, -1), [B.x, B.z]], false, { ...extra, van: A.y, naar: B.y }), c = r.curve, L = c.getLength(), tr = trap(r.stukken, L), plek = naam === 'brug' ? zetTegels(c, Array.from({ length: 14 }, (_, i) => (3.35 + (L - 6.7) * i / 13) / L), false) : zetTegels(c, verdeel(L, tr, false).map((m) => m / L), false, tr).filter((p) => !tegels.slice(0, n).some((t) => Math.abs(t.pos.y - p.y) < 1 && Math.hypot(t.pos.x - p.x, t.pos.z - p.z) < 2.4)), k = plek.length; let vorig = a;
    for (let i = 1; i <= k; i++) { const id = tegels.length; tegels.push({ id, pos: plek[i - 1], f: plek[i - 1].f, soort: LET[PATROON[naam][(i - 1) % PATROON[naam].length]], volg: [], pad: naam }); if (i === 1) { tegels[a].volg.push(id); tegels[a].splitsing = naam; } else tegels[vorig].volg = [id]; vorig = id; } tegels[vorig].volg = [b]; curves.push({ naam, curve: c, stukken: r.stukken, van: a, naar: b });
  }
  // een splitsing mag geen lastige tegel zijn, want daar loop je vaak langs
  for (const t of tegels) if (t.splitsing) t.soort = 'neutraal';
  const richting = (id) => { const t = tegels[id], q = tegels[t.volg[0]]; return Math.atan2(q.pos.x - t.pos.x, q.pos.z - t.pos.z); };
  // De weg van tegel naar tegel over de route, zodat je op een trap de treden volgt. Geeft een punt bij u (0 tot 1) en de lengte.
  const weg = (van, naar) => { const a = tegels[van], b = tegels[naar], pad = b.pad !== 'hoofd' ? b.pad : a.pad, c = curves.find((q) => q.naam === pad).curve, fa = a.pad === pad ? a.f : 0; let fb = b.pad === pad ? b.f : 1; if (pad === 'hoofd' && fb < fa) fb += 1; return { lengte: (fb - fa) * c.getLength(), punt: (u) => { const f = fa + (fb - fa) * u; return c.getPointAt(pad === 'hoofd' ? f % 1 : Math.min(1, f)); } }; };
  return { tegels, curves, n, richting, weg };
}
// De hangbrug scheelt twaalf tegels en is daarmee veruit de kortste afsteek. Wie daarlangs gaat krijgt bij Start een straf in plaats van een rondje.
export const AFSTEEK = 'brug';
export const BOTKANS = { brug: 0.2, ijs: 0.5 };   // hoe vaak kiest een computer de korte route?
export const SPLITS = {
  brug: [{ naam: 'Door de Stad', sub: 'Lang, langs de Poelestraat en Douwe', ic: 'rechts' }, { naam: 'Over de hangbrug', sub: 'Veel korter, maar je rondje telt niet: 1 munt straf', ic: 'links' }],
  ijs: [{ naam: 'Langs Douwe', sub: 'Voor het casino langs', ic: 'rechts' }, { naam: 'Over het ijsterras', sub: 'Snel onder het casino door', ic: 'links' }],
};
