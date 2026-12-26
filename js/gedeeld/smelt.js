// Vormen die in elkaar overvloeien. Losse bollen, staven en blokken worden hier één gladde huid, met zachte overgangen waar ze elkaar raken.
// Elke vorm geeft zijn afstand tot het oppervlak. Die afstanden worden vloeiend samengevoegd, en daar leggen we een net van vierkantjes overheen.
import * as THREE from '../../lib/three.js';

const L2 = (a, b) => Math.sqrt(a * a + b * b), L3 = (a, b, c) => Math.sqrt(a * a + b * b + c * c);   // Math.hypot is een stuk trager, en dit gebeurt miljoenen keren
const _v = new THREE.Vector3(); let gx = 0, gy = 0, gz = 0;   // richting waarin de afstand het snelst toeneemt, van de laatst gevraagde vorm
const _prof = new WeakMap();
function profielNormaal(P) {   // naar buiten wijzende richting in elk punt van een draaiprofiel
  let N = _prof.get(P); if (N) return N; let opp = 0; const n = P.length; for (let i = 0; i < n; i++) { const [a, b] = P[i], [c, d] = P[(i + 1) % n]; opp += a * d - c * b; } const s = opp > 0 ? 1 : -1, S = []; for (let i = 0; i < n - 1; i++) { const x = P[i + 1][0] - P[i][0], y = P[i + 1][1] - P[i][1], l = L2(x, y) || 1; S.push([y / l * s, -x / l * s]); }
  N = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const a = S[Math.max(0, i - 1)], b = S[Math.min(n - 2, i)], x = a[0] + b[0], y = a[1] + b[1], l = L2(x, y) || 1; N[i * 2] = x / l; N[i * 2 + 1] = y / l; } _prof.set(P, N); return N;
}
// ------------------------------------------------------------ afstand per vorm, in zijn eigen maat
const VORM = {
  bol: { doos: () => [1, 1, 1], f(_p, x, y, z) { const l = L3(x, y, z) || 1e-6; gx = x / l; gy = y / l; gz = z / l; return l - 1; } },
  kap: { doos: () => [1, 1, 1], f(p, x, y, z) { const l = L3(x, y, z) || 1e-6, a = l - 1, b = p.c - y; if (a > b) { gx = x / l; gy = y / l; gz = z / l; return a; } gx = 0; gy = -1; gz = 0; return b; } },
  tap: { doos: (p) => { const r = Math.max(p.a, p.b); return [r, p.l / 2 + r, r]; }, f(p, x, y, z) {   // ronde kegel: boven straal a, onder straal b
    const h = p.l, r1 = p.b, r2 = p.a, Y = y + h / 2, q = L2(x, z) || 1e-6, b = (r1 - r2) / h, a = Math.sqrt(Math.max(0, 1 - b * b)), k = -b * q + a * Y; let nx, ny, d;
    if (k < 0) { d = L2(q, Y) || 1e-6; nx = q / d; ny = Y / d; d -= r1; } else if (k > a * h) { d = L2(q, Y - h) || 1e-6; nx = q / d; ny = (Y - h) / d; d -= r2; } else { d = q * a + Y * b - r1; nx = a; ny = b; } gx = x / q * nx; gy = ny; gz = z / q * nx; return d; } },
  doos: { doos: (p) => [p.w / 2, p.h / 2, p.d / 2], f(p, x, y, z) {
    const r = p.r, a = Math.abs(x) - p.w / 2 + r, b = Math.abs(y) - p.h / 2 + r, c = Math.abs(z) - p.d / 2 + r, A = Math.max(a, 0), B = Math.max(b, 0), C = Math.max(c, 0), l = L3(A, B, C); if (l > 1e-6) { gx = Math.sign(x) * A / l; gy = Math.sign(y) * B / l; gz = Math.sign(z) * C / l; return l - r; }
    const m = Math.max(a, b, c); gx = m === a ? Math.sign(x) || 1 : 0; gy = m === b && m !== a ? Math.sign(y) || 1 : 0; gz = m === c && m !== a && m !== b ? Math.sign(z) || 1 : 0; return m - r; } },
  cil: { doos: (p) => { const r = Math.max(p.a, p.b); return [r, p.h / 2, r]; }, f(p, x, y, z) {   // afgeknotte kegel met ronde randen
    const r = p.r, h = p.h / 2 - r, r2 = Math.max(0, p.a - r), r1 = Math.max(0, p.b - r), q = L2(x, z) || 1e-6, ax = q - Math.min(q, y < 0 ? r1 : r2), ay = Math.abs(y) - h, kx = r2 - r1, ky = 2 * h, t = Math.max(0, Math.min(1, ((r2 - q) * kx + (h - y) * ky) / (kx * kx + ky * ky || 1))), bx = q - r2 + kx * t, by = y - h + ky * t, s = bx < 0 && ay < 0 ? -1 : 1, A = ax * ax + ay * ay, B = bx * bx + by * by; let nx, ny, d;
    if (A < B) { d = Math.sqrt(A) || 1e-6; nx = ax / d; ny = ay / d * (y < 0 ? -1 : 1); } else { d = Math.sqrt(B) || 1e-6; nx = bx / d; ny = by / d; } gx = x / q * nx * s; gy = ny * s; gz = z / q * nx * s; return s * d - r; } },
  ring: { doos: (p) => [p.R + p.r, p.R + p.r, p.r], f(p, x, y, z) {
    let a = Math.atan2(y, x); if (a < 0) a += Math.PI * 2; if (a > p.b) a = a - p.b < Math.PI * 2 - a ? p.b : 0; const X = x - Math.cos(a) * p.R, Y = y - Math.sin(a) * p.R, l = L3(X, Y, z) || 1e-6; gx = X / l; gy = Y / l; gz = z / l; return l - p.r; } },
  draai: { doos: (p) => { let r = 0, h = 0; for (const [a, b] of p.p) { r = Math.max(r, a); h = Math.max(h, Math.abs(b)); } return [r, h, r]; }, f(p, x, y, z) {   // omwentelingsvorm; het profiel begint en eindigt op de as
    const q = L2(x, z) || 1e-6, P = p.p; let m = 1e9, nx = 1, ny = 0, inn = false, bi = 0, bt = 0; for (let i = 0; i < P.length - 1; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1], ex = bx - ax, ey = by - ay, wx = q - ax, wy = y - ay, t = Math.max(0, Math.min(1, (wx * ex + wy * ey) / (ex * ex + ey * ey || 1))), dx = wx - ex * t, dy = wy - ey * t, d = dx * dx + dy * dy; if (!(ax === 0 && bx === 0) && d < m) { m = d; nx = dx; ny = dy; bi = i; bt = t; } if ((ay > y) !== (by > y) && q < (bx - ax) * (y - ay) / (by - ay) + ax) inn = !inn; }
    const l = Math.sqrt(m) || 1e-6, s = inn ? -1 : 1; nx *= s / l; ny *= s / l;
    // vlak bij het oppervlak zegt het kleine beetje afstand niets meer over de richting: dan telt de richting van het profiel zelf
    const w = Math.min(1, l / 0.012); if (w < 1) { const N = profielNormaal(P), k = bi * 2, X = N[k] + (N[k + 2] - N[k]) * bt, Y = N[k + 1] + (N[k + 3] - N[k + 1]) * bt; nx = nx * w + X * (1 - w); ny = ny * w + Y * (1 - w); const r = L2(nx, ny) || 1; nx /= r; ny /= r; }
    gx = x / q * nx; gy = ny; gz = z / q * nx; return l * s; } },
};
// Een vorm klaarmaken: M brengt hem van zijn eigen maat naar de goede plek.
export function deel(soort, p, M) {
  const i = M.clone().invert(), e = i.elements, [a, b, c] = VORM[soort].doos(p), mn = new THREE.Vector3(1e9, 1e9, 1e9), mx = new THREE.Vector3(-1e9, -1e9, -1e9); for (let k = 0; k < 8; k++) { _v.set(k & 1 ? a : -a, k & 2 ? b : -b, k & 4 ? c : -c).applyMatrix4(M); mn.min(_v); mx.max(_v); }
  return { soort, p, e, f: VORM[soort].f, mn, mx };
}
function afstand(d, x, y, z) {   // afstand in de wereld; de richting staat daarna in gx, gy, gz
  const e = d.e, a = d.f(d.p, e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]), X = e[0] * gx + e[1] * gy + e[2] * gz, Y = e[4] * gx + e[5] * gy + e[6] * gz, Z = e[8] * gx + e[9] * gy + e[10] * gz, l = L3(X, Y, Z) || 1e-6; gx = X / l; gy = Y / l; gz = Z / l; return a / l;
}

// De samengevoegde afstand als functie, om er zelf iets precies op te passen (bijvoorbeeld een zoom).
export function veld(delen, z = 0.02) { return (x, y, w) => { let s = 0; for (const d of delen) s += Math.exp(Math.min(60, -afstand(d, x, y, w) / z)); return -z * Math.log(s || 1e-30); }; }

// ------------------------------------------------------------ het net
// delen: lijst van deel(). z: hoe zacht de overgangen zijn. cel: maat van de vierkantjes. Een deel met hol snijdt weg, een deel met stil telt mee voor de overgang maar wordt zelf niet getekend. Wat binnen een deel met weg valt, zie je toch nooit en laten we weg.
export function maakSmelt(delen, { zacht: z = 0.02, cel = 0.03, rand = 0.35 } = {}) {
  const weg = delen.filter((d) => d.weg); delen = delen.filter((d) => !d.weg); const vol = delen.filter((d) => !d.hol), hol = delen.filter((d) => d.hol), A = new THREE.Vector3(1e9, 1e9, 1e9), B = new THREE.Vector3(-1e9, -1e9, -1e9); for (const d of vol.some((q) => q.stil) ? vol.filter((q) => !q.stil) : vol) { A.min(d.mn); B.max(d.mx); } const stil = vol.some((d) => d.stil), pad = cel * 1.6 + z * (stil ? 5 : 1.5); A.addScalar(-pad); B.addScalar(pad);
  let n; for (;;) { n = [0, 1, 2].map((k) => Math.ceil((B.getComponent(k) - A.getComponent(k)) / cel) + 1); if (n[0] * n[1] * n[2] < 420000) break; cel *= 1.15; } const [nx, ny, nz] = n, sy = nx, sz = nx * ny, F = new Float32Array(nx * ny * nz), m = z * 4.5 + cel * 1.8;
  for (const d of vol) { const i0 = [d.mn.x, d.mn.y, d.mn.z].map((v, k) => Math.max(0, Math.floor((v - m - A.getComponent(k)) / cel))), i1 = [d.mx.x, d.mx.y, d.mx.z].map((v, k) => Math.min(n[k] - 1, Math.ceil((v + m - A.getComponent(k)) / cel))); for (let k = i0[2]; k <= i1[2]; k++) for (let j = i0[1]; j <= i1[1]; j++) for (let i = i0[0], o = j * sy + k * sz; i <= i1[0]; i++) {
    const f = afstand(d, A.x + i * cel, A.y + j * cel, A.z + k * cel), ver = Math.abs(f) - m; F[o + i] += Math.exp(Math.min(60, -f / z)); if (ver <= cel * 2) continue;
    // ver van het oppervlak: daar hoeft het niet precies, dus sla een stuk over (buiten telt niet mee, binnen is gewoon vol)
    let s = Math.min(i1[0] - i, Math.floor(ver / cel * 0.6)); if (f < 0) for (const v = Math.exp(Math.min(60, m / z)); s > 0; s--) F[o + ++i] += v; else i += s; } }
  for (let i = 0; i < F.length; i++) { const f = F[i]; F[i] = f === 0 ? 9 : f > 1e-30 ? -z * Math.log(f) : 9; } for (const d of hol) for (let k = 0, o = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++, o++) if (F[o] < 1) { const h = -afstand(d, A.x + i * cel, A.y + j * cel, A.z + k * cel); F[o] = Math.max(F[o], h) + z * 0.5 * Math.log(1 + Math.exp(-Math.abs(F[o] - h) / (z * 0.5))); }
  // één punt per vakje waar het oppervlak doorheen loopt
  const P = [], idx = [], nr = new Int32Array(nx * ny * nz).fill(-1), H = [0, 1, sy, sy + 1, sz, sz + 1, sz + sy, sz + sy + 1], dichtbij = cel * 3, KANT = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const o = i + j * sy + k * sz, v = F[o]; if (v > dichtbij || v < -dichtbij) continue;   // hier komt het oppervlak niet in de buurt
    let q = 0; for (let c = 0; c < 8; c++) if (F[o + H[c]] < 0) q |= 1 << c; if (q === 0 || q === 255) continue; let x = 0, y = 0, w = 0, a = 0;
    for (const [c, d] of KANT) { if (!((q >> c ^ q >> d) & 1)) continue; const f = F[o + H[c]], g = F[o + H[d]], t = f / (f - g); x += (c & 1) + ((d & 1) - (c & 1)) * t; y += (c >> 1 & 1) + ((d >> 1 & 1) - (c >> 1 & 1)) * t; w += (c >> 2) + ((d >> 2) - (c >> 2)) * t; a++; } nr[o] = P.length / 3; P.push(A.x + (i + x / a) * cel, A.y + (j + y / a) * cel, A.z + (k + w / a) * cel);
  }
  const vier = (a, b, c, d, om) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (om) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const o = i + j * sy + k * sz, v = F[o]; if (v > dichtbij || v < -dichtbij) continue; const f = v < 0; if (f !== F[o + 1] < 0) vier(nr[o - sy - sz], nr[o - sz], nr[o - sy], nr[o], !f); if (f !== F[o + sy] < 0) vier(nr[o - 1 - sz], nr[o - 1], nr[o - sz], nr[o], !f); if (f !== F[o + sz] < 0) vier(nr[o - 1 - sy], nr[o - sy], nr[o - 1], nr[o], !f); }
  // elk punt precies op het oppervlak leggen, met de richting van het licht en welke vormen er de baas zijn
  const V = P.length / 3, N = new Float32Array(V * 3), GI = new Uint8Array(V * 3), GW = new Float32Array(V * 3), zk = Math.max(cel * rand, 1e-4), stl = new Uint8Array(V), D = new Float32Array(vol.length);
  for (let i = 0; i < V; i++) {
    let x = P[i * 3], y = P[i * 3 + 1], w = P[i * 3 + 2], a = 0, b = 1, c = 0;
    for (let r = 0; r < 3; r++) {
      let s = 0, sx = 0, sY = 0, sZ = 0, m0 = 1e9; D.fill(9); for (let q = 0; q < vol.length; q++) { const d = vol[q]; if (x < d.mn.x - m || x > d.mx.x + m || y < d.mn.y - m || y > d.mx.y + m || w < d.mn.z - m || w > d.mx.z + m) continue; const f = afstand(d, x, y, w), e = Math.exp(Math.min(60, -f / z)); D[q] = f; m0 = Math.min(m0, f); s += e; sx += gx * e; sY += gy * e; sZ += gz * e; } if (!s) break; let f = -z * Math.log(s); a = sx / s; b = sY / s; c = sZ / s;
      for (const d of hol) { const h = -afstand(d, x, y, w), t = 1 / (1 + Math.exp((f - h) / (z * 0.5))); f = Math.max(f, h) + z * 0.5 * Math.log(1 + Math.exp(-Math.abs(f - h) / (z * 0.5))); a += (-gx - a) * t; b += (-gy - b) * t; c += (-gz - c) * t; }
      const l = a * a + b * b + c * c || 1; if (r < 2) { const g = Math.max(-cel, Math.min(cel, f)) / l; x -= a * g; y -= b * g; w -= c * g; } else { let t1 = -1, t2 = -1, t3 = -1; for (let q = 0; q < vol.length; q++) { if (t1 < 0 || D[q] < D[t1]) { t3 = t2; t2 = t1; t1 = q; } else if (t2 < 0 || D[q] < D[t2]) { t3 = t2; t2 = q; } else if (t3 < 0 || D[q] < D[t3]) t3 = q; } const T = [t1, t2, t3], W = T.map((q) => (q < 0 ? 0 : Math.exp(-(D[q] - m0) / zk))), S = W[0] + W[1] + W[2] || 1; T.forEach((q, k) => { GI[i * 3 + k] = Math.max(0, q); GW[i * 3 + k] = W[k] / S; }); if (stil) { let st = 0; for (let q = 0; q < vol.length; q++) if (vol[q].stil) st += Math.exp(Math.min(60, -D[q] / z)); stl[i] = st / s > 0.992 ? 1 : 0; } }
    }
    const l = L3(a, b, c) || 1; P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = w; N[i * 3] = a / l; N[i * 3 + 1] = b / l; N[i * 3 + 2] = c / l;
  }
  let I = idx; if (stil) { I = []; for (let i = 0; i < idx.length; i += 3) if (!(stl[idx[i]] && stl[idx[i + 1]] && stl[idx[i + 2]])) I.push(idx[i], idx[i + 1], idx[i + 2]); }
  if (weg.length) { const bin = new Uint8Array(V); for (let i = 0; i < V; i++) for (const d of weg) if (afstand(d, P[i * 3], P[i * 3 + 1], P[i * 3 + 2]) < -0.004) bin[i] = 1; I = I.filter((_q, i) => { const o = i - i % 3; return !(bin[I[o]] && bin[I[o + 1]] && bin[I[o + 2]]); }); }
  // punten die nergens bij horen weglaten
  const oud = new Int32Array(V).fill(-1); let t = 0; for (const q of I) if (oud[q] < 0) oud[q] = t++; const pos = new Float32Array(t * 3), nor = new Float32Array(t * 3), wie = new Uint8Array(t * 3), hoe = new Float32Array(t * 3); for (let i = 0; i < V; i++) { const q = oud[i]; if (q < 0) continue; for (let k = 0; k < 3; k++) { pos[q * 3 + k] = P[i * 3 + k]; nor[q * 3 + k] = N[i * 3 + k]; wie[q * 3 + k] = GI[i * 3 + k]; hoe[q * 3 + k] = GW[i * 3 + k]; } }
  return { pos, nor, wie, hoe, idx: I.map((q) => oud[q]), n: t };
}
const bewaard = new Map();
// Twee onafhankelijke controlegetallen over alle maten: zelfde vorm, zelfde sleutel. Dat is veel sneller dan alles uitschrijven als tekst.
let h1 = 0, h2 = 0; const tel = (v) => { const n = Math.round(v * 1e4) | 0; h1 = Math.imul(h1 ^ n, 16777619) + 0x9e37 | 0; h2 = Math.imul(h2 ^ (h2 >>> 15) ^ n, 0x5bd1e995) + 7 | 0; };
const telAlles = (p) => { if (typeof p === 'number') tel(p); else if (Array.isArray(p)) { tel(p.length + 0.5); for (const q of p) telAlles(q); } else if (p && typeof p === 'object') for (const n in p) { tel(n.charCodeAt(0) + n.length * 300); telAlles(p[n]); } else tel(p ? 77 : 33); };
const SOORTNR = Object.fromEntries(Object.keys(VORM).map((n, i) => [n, i]));
export function smelt(delen, o = {}) { h1 = 0x811c9dc5 | 0; h2 = 0x1b873593; tel(o.zacht ?? -1); tel(o.cel ?? -1); tel(o.rand ?? -1); for (const d of delen) { tel(SOORTNR[d.soort] * 8 + (d.hol ? 1 : d.weg ? 2 : 0) + (d.stil ? 4 : 0)); telAlles(d.p); for (let i = 0; i < 16; i++) tel(d.e[i]); } const k = `${delen.length}:${h1}:${h2}`; let g = bewaard.get(k); if (!g) { g = maakSmelt(delen, o); bewaard.set(k, g); } return g; }
