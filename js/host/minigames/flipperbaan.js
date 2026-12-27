// De natuurkunde en de spelregels van één flipperkast, zonder beeld. x: -0,5 tot 0,5, y: 0 (bij de speler) tot 2 (achterin). De bal rolt door de helling naar y = 0.
export const RB = 0.032, G = 2.5, CX = -0.0375, BATS = [{ x: CX - 0.166, y: 0.27, k: 1 }, { x: CX + 0.166, y: 0.27, k: -1 }], LB = 0.122, RUST = -0.5, OP = 0.52, SLAG = 0.075;   // LB: lengte van een flipper, RUST en OP: zijn hoek, SLAG: zo lang blijft hij minstens omhoog. Tussen de punten past de bal er net door
export const BOL = [[-0.19, 1.55], [0.06, 1.57], [-0.065, 1.765]], RBOL = 0.058, KOP = [-0.09, 1.3, 0.115], VAL = Array.from({ length: 5 }, (_, i) => -0.226 + i * 0.058), VY = 1.06, STAR = [0.78, 0.86, 0.94], STAL = [0.74, 0.83], SPIN = [-0.4275, 1.14];   // kerstballen, Douwe, valdoelen, staande doelen rechts en links, het molentje
export const NOWE = [[-0.429, 0.5], [-0.335, 0.5], [0.26, 0.5], [0.354, 0.5]], PAD = [[-0.19, 0.6], [-0.1, 0.55], [-0.0, 0.57], [0.09, 0.62], [0.12, 0.72], [0.05, 0.79], [-0.05, 0.8], [-0.15, 0.82], [-0.17, 0.92], [-0.09, 0.95]];   // lampjes in de banen en het pad naar Douwe
const RAIL = [[0.21, 0.97, 0], [0.222, 1.12, 0.03], [0.25, 1.32, 0.08], [0.29, 1.56, 0.115], [0.22, 1.79, 0.12], [0.01, 1.89, 0.12], [-0.22, 1.82, 0.118], [-0.36, 1.6, 0.11], [-0.425, 1.32, 0.095], [-0.432, 1.02, 0.075], [-0.4, 0.8, 0.05], [-0.345, 0.66, 0.018], [-0.335, 0.6, 0]];
// een vloeiende lijn door de punten, met de afstand erbij
export const BAAN = (() => { const l = [], N = RAIL.length; for (let i = 0; i < N - 1; i++) { const p = [RAIL[Math.max(0, i - 1)], RAIL[i], RAIL[i + 1], RAIL[Math.min(N - 1, i + 2)]]; for (let j = 0; j < 12; j++) { const t = j / 12, q = [0, 1, 2].map((a) => 0.5 * (2 * p[1][a] + (p[2][a] - p[0][a]) * t + (2 * p[0][a] - 5 * p[1][a] + 4 * p[2][a] - p[3][a]) * t * t + (3 * p[1][a] - p[0][a] - 3 * p[2][a] + p[3][a]) * t ** 3)); l.push(q); } } l.push(RAIL[N - 1].slice()); let s = 0; l[0].push(0); for (let i = 1; i < l.length; i++) { s += Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]); l[i].push(s); } return { l, lang: s }; })();
export function opBaan(s, uit = {}) { const { l, lang } = BAAN; let i = 1; s = Math.max(0, Math.min(lang, s)); while (i < l.length - 1 && l[i][3] < s) i++; const a = l[i - 1], b = l[i], f = (s - a[3]) / (b[3] - a[3] || 1), d = b[3] - a[3] || 1; uit.x = a[0] + (b[0] - a[0]) * f; uit.y = a[1] + (b[1] - a[1]) * f; uit.h = a[2] + (b[2] - a[2]) * f; uit.dx = (b[0] - a[0]) / d; uit.dy = (b[1] - a[1]) / d; uit.dh = (b[2] - a[2]) / d; return uit; }
const boog = (cx, cy, r, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const h = a + (b - a) * i / n; return [cx + Math.cos(h) * r, cy + Math.sin(h) * r]; });
// Alle vaste randen: elke lijn is een reeks punten met een dikte. Het beeld gebruikt dezelfde lijst, dus wat je ziet is wat de bal voelt.
export const LIJNEN = [
  { p: [[-0.478, -0.1], [-0.478, 1.5], ...boog(0, 1.5, 0.478, Math.PI, 0, 28).slice(1), [0.478, -0.1]], r: 0.008, e: 0.35, soort: 'rand' },
  { p: [[0.395, -0.1], [0.395, 1.36]], r: 0.007, e: 0.35, soort: 'tussen' },
  { p: [[-0.385, 0.99], [-0.385, 1.2], [-0.372, 1.33]], r: 0.009, e: 0.4, soort: 'gids' },
  { p: [[0.155, 0.975], [0.163, 1.1], [0.182, 1.26]], r: 0.009, e: 0.4, soort: 'gids' }, { p: [[0.265, 0.975], [0.277, 1.1], [0.302, 1.26]], r: 0.009, e: 0.4, soort: 'gids' },
  ...[1, -1].map((k) => ({ p: [[-0.382, 0.6], [-0.382, 0.4], [-0.21, 0.29]].map(([x, y]) => [k > 0 ? x : 2 * CX - x, y]), r: 0.007, e: 0.3, soort: 'gids' })),
  ...[1, -1].map((k) => ({ p: [[-0.478, 0.7], [-0.45, 0.655], [-0.478, 0.59]].map(([x, y]) => [k > 0 ? x : x + 0.873 + (-0.478 - x) * 2, y]), r: 0.006, e: 0.35, soort: 'wig' })),   // stuurt ballen langs de wand naar binnen, weg van de buitenbaan
  ...[1, -1].map((k) => ({ p: [[-0.288, 0.63], [-0.288, 0.468], [-0.192, 0.405], [-0.288, 0.63]].map(([x, y]) => [k > 0 ? x : 2 * CX - x, y]), r: 0.011, e: 0.45, soort: 'sling', k })),
];
const SEG = []; for (const L of LIJNEN) for (let i = 1; i < L.p.length; i++) SEG.push({ ax: L.p[i - 1][0], ay: L.p[i - 1][1], bx: L.p[i][0], by: L.p[i][1], r: L.r, e: L.e, soort: L.soort === 'sling' && i === 3 ? 'schop' : L.soort, k: L.k });
const H = 1 / 600, SNEL = 27, TERUG = 0.18, POORT = { ax: 0.395, ay: 1.375, bx: 0.478, by: 1.43, r: 0.005, e: 0.2 }, KLEP = { ax: -0.292, ay: 1.88, bx: -0.24, by: 1.8, r: 0.006, e: 0.3 };

const LAAG = SEG.filter((s) => Math.min(s.ay, s.by) < 0.62);   // de randen onderin, rond de flippers

export class Flipperbaan {
  constructor(feit) { this.film = []; this.feit = feit || (() => {}); this.bats = BATS.map((b) => ({ ...b, a: RUST, w: 0, in: false, wil: false, tot: 0 })); this.ballen = []; this.score = 0; this.maal = 1; this.nowe = [0, 0, 0, 0]; this.val = [1, 1, 1, 1, 1]; this.star = [0, 0, 0]; this.stal = [0, 0]; this.pad = 0; this.mond = 0; this.hap = null; this.spin = 0; this.spinv = 0; this.tril = [0, 0, 0]; this.schop = [0, 0]; this.reeks = 0; this.rest = 0; this.wacht = 0; this.veilig = 0; this.kwijt = 0; this.duws = 0; this.tilt = 0; this.t = 0; this.keren = 0; }
  punten(n, x, y, soort) { const p = Math.round(n * this.maal); this.score += p; this.feit('punten', { n: p, x, y, soort }); }
  nieuw() { const b = { x: 0.4365, y: 0.1, vx: 0, vy: 0, baan: true, rail: -1, vast: 0, h: 0, traag: 0, r: [0, 0] }; this.ballen.push(b); return b; }
  schiet(b, v) { b.vy = v; this.veilig = 7; this.feit('schot', {}); }
  zet(i, aan) { const B = this.bats[i]; if (aan && this.tilt > 0) return; if (aan && !B.in) { this.feit('flip', { i }); if (i) this.nowe.unshift(this.nowe.pop()); else this.nowe.push(this.nowe.shift()); } if (aan && B.in && !B.wil && B.a > RUST + 0.5) B.a = RUST + 0.12; B.wil = aan; if (aan) { B.in = true; B.tot = this.t + SLAG; } else if (this.t >= B.tot) B.in = false; }   // een korte tik telt altijd als hele slag, ook als indrukken en loslaten tegelijk binnenkomen
  // Een druk op de knop die even geleden gebeurde (terug: zoveel seconden vóór het beeld van nu). Tussen je duim en het scherm zitten altijd wifi, beeld en tv.
  // Daarom onthoudt de kast de laatste tienden van een seconde. Was de bal toen te raken, dan rekenen we vanaf dat moment opnieuw uit wat er gebeurd zou zijn.
  // Lukt het net niet op het geschatte moment, dan zoeken we het dichtstbijzijnde moment waarop het wel raak was. Te vroeg of echt te laat blijft mis.
  druk(i, terug = 0) {
    const B = this.bats[i]; if (this.tilt > 0) return; const los = B.a < RUST + 0.02 && !B.in; this.zet(i, true); if (!los) return;
    const F = this.film; let vrij = 0; for (let k = F.length - 1; k >= 0 && F[k].a[i] < RUST + 0.02; k--) vrij = this.t - F[k].t; const max = Math.min(TERUG, vrij), wil = Math.max(0, Math.min(max, terug)), l = this.ballen.filter((b) => !b.baan && b.rail < 0 && !b.vast && b.y < 0.5 && b.y > -0.04);
    let kies = null; if (l.length) for (let d = 0; d <= TERUG && kies === null; d += 0.01) for (const r of d ? [wil - d, wil + d] : [wil]) { if (r < 0 || r > max) continue; const s = this.vanaf(l, r); if (s && this.speelNa(s, i, r, true)) { kies = r; break; } }
    if (kies === null) { B.a = Math.min(OP, RUST + SNEL * Math.min(wil, 0.03)); return; }   // geen bal in de buurt: de flipper zelf loopt wel vast vooruit
    const s = this.vanaf(l, kies); this.speelNa(s, i, kies, false);
  }
  // De ballen zoals ze r seconden geleden lagen, als ze sindsdien onderin bleven en niet door een flipper zijn weggeslagen.
  vanaf(l, r) {
    const F = this.film, T = this.t - r; let k = F.length - 1; while (k > 0 && F[k].t > T + 1e-6) k--; const f = F[k]; if (!f || f.t > T + 1e-6) return r < 0.004 ? { t: this.t, k: F.length - 1, l: l.map((b) => ({ b, x: b.x, y: b.y, vx: b.vx, vy: b.vy })) } : null;
    const uit = []; for (const b of l) { if ((b.slag || -9) > f.t) continue; const q = f.l.find((z) => z.b === b); if (!q) continue; let goed = true; for (let j = k; j < F.length && goed; j++) { const z = F[j].l.find((y) => y.b === b); goed = z && z.y < 0.5 && !z.weg; } if (goed) uit.push(q); } return uit.length ? { t: f.t, k, l: uit } : null;
  }
  // Speel het laatste stukje opnieuw, nu met flipper i omhoog vanaf r seconden geleden. droog: alleen kijken of het raak is.
  speelNa(s, i, r, droog) {
    const B = this.bats[i], J = this.bats[1 - i], was = [B.a, B.w, B.in, J.a, J.w, J.in], T = this.t - r, n = Math.max(1, Math.ceil((this.t - s.t) / H - 0.01)), h = (this.t - s.t) / n, l = s.l.map((q) => ({ b: q.b, oud: { x: q.b.x, y: q.b.y, vx: q.b.vx, vy: q.b.vy, slag: q.b.slag }, q })); let raak = false;
    for (const { b, q } of l) { b.x = q.x; b.y = q.y; b.vx = q.vx; b.vy = q.vy; } B.a = RUST; B.w = 0; let k = s.k;
    if (s.t < this.t) for (let j = 1; j <= n; j++) {
      const t = s.t + j * h; if (t > T) { const a = B.a + SNEL * h; if (a >= OP) { B.a = OP; B.w = 0; } else { B.a = a; B.w = SNEL; } } while (k < this.film.length - 1 && this.film[k + 1].t <= t) k++; J.a = this.film[k].a[1 - i]; J.w = 0;
      for (const { b } of l) { if (droog) this.kaal(b, h); else { const nr = this.ballen.indexOf(b); if (nr >= 0) this.bal(b, h, nr); } if (b.klap === B) raak = true; b.klap = null; }
    }
    // is het nog niet beslist, kijk dan een klein stukje vooruit
    if (droog && !raak) { const m = Math.ceil(0.045 / H); for (let j = 0; j < m && !raak; j++) { const a = B.a + SNEL * H; if (a >= OP) { B.a = OP; B.w = 0; } else { B.a = a; B.w = SNEL; } for (const { b } of l) { this.kaal(b, H); if (b.klap === B) raak = true; b.klap = null; } if (!B.w) break; } }
    const goed = raak && l.some(({ b }) => b.vy > 0.9);
    if (droog) { for (const { b, oud } of l) Object.assign(b, oud); [B.a, B.w, B.in] = was; } else for (const { b, oud } of l) { if (Math.hypot(oud.x - b.x, oud.y - b.y) > 0.004) { b.ox = (b.ox || 0) + oud.x - b.x; b.oy = (b.oy || 0) + oud.y - b.y; } }
    [, , , J.a, J.w, J.in] = was; return goed;
  }
  // Eén stapje van een bal onderin de kast, zonder punten of geluid.
  kaal(b, h) { b.vy -= G * h; const f = 1 - 0.1 * h; b.vx *= f; b.vy *= f; b.x += b.vx * h; b.y += b.vy * h; this.droog = true; for (const s of LAAG) this.lijn(b, s); this.droog = false; this.slaan(b); }
  onthoud() { const F = this.film; F.push({ t: this.t, a: [this.bats[0].a, this.bats[1].a], l: this.ballen.map((b) => ({ b, x: b.x, y: b.y, vx: b.vx, vy: b.vy, weg: b.baan || b.rail >= 0 || !!b.vast })) }); while (F.length > 2 && F[1].t < this.t - TERUG - 0.04) F.shift(); }
  duw(k) { this.duws += 1; if (this.duws > 3.2 && this.tilt <= 0) { this.tilt = 2.6; this.duws = 0; for (const B of this.bats) B.in = B.wil = false; this.feit('tilt', {}); return; } for (const b of this.ballen) if (!b.baan && b.rail < 0 && !b.vast) { b.vx += k * 0.38; b.vy += 0.42; } this.feit('duw', { k }); }
  stap(dt) { this.t += dt; for (const B of this.bats) if (B.in && !B.wil && this.t > B.tot) B.in = false; { const d = Math.min(dt, 0.08), n = Math.ceil(d / H - 0.01); for (let i = 0; i < n; i++) this.klein(d / n); } this.tilt -= dt; this.veilig -= dt; this.duws = Math.max(0, this.duws - dt * 0.7); for (let i = 0; i < 3; i++) this.tril[i] = Math.max(0, this.tril[i] - dt * 6); for (let i = 0; i < 2; i++) this.schop[i] = Math.max(0, this.schop[i] - dt * 7); this.spelen(dt); }
  spelen(dt) { this.onthoud(); const u = Math.exp(-dt * 26); for (const b of this.ballen) if (b.ox || b.oy) { b.ox *= u; b.oy *= u; if (Math.abs(b.ox) + Math.abs(b.oy) < 0.002) b.ox = b.oy = 0; }   // de regels die niet aan een botsing hangen
    if (this.mond > 0 && this.hap) { this.hap.t -= dt; if (this.hap.t <= 0) { const b = this.hap.b; b.vast = 0; b.x = KOP[0]; b.y = KOP[1] - KOP[2] - RB - 0.01; const h = -Math.PI / 2 + (Math.random() - 0.5) * 0.9; b.vx = Math.cos(h) * 1.5; b.vy = Math.sin(h) * 1.5; this.hap = null; this.mond = 0; this.val.fill(1); this.feit('spuug', {}); } }
    this.spin += this.spinv * dt; this.spinv *= Math.exp(-dt * 0.9); const n = Math.floor(Math.abs(this.spin) / Math.PI); if (n !== this.spinN) { if (this.spinN !== undefined && Math.abs(this.spinv) > 1.2) { this.punten(50, SPIN[0], SPIN[1], 'molen'); } this.spinN = n; }
  }
  verder(n) { const oud = this.pad; this.pad = Math.min(10, this.pad + n); this.feit('pad', { van: oud, naar: this.pad }); if (this.pad >= 10) { this.punten(15000, CX, 0.95, 'jackpot'); this.feit('jackpot', {}); this.pad = 0; } }
  raakVal(i) { this.val[i] = 0; this.punten(300, VAL[i], VY, 'val'); if (!this.val.some(Boolean)) { this.mond = 1; this.punten(1500, KOP[0], KOP[1], 'open'); this.feit('open', {}); this.verder(1); } }
  licht(i) { if (!this.nowe[i]) { this.nowe[i] = 1; this.punten(200, ...NOWE[i], 'letter'); if (this.nowe.every(Boolean)) { this.nowe.fill(0); this.maal = Math.min(5, this.maal + 1); this.punten(1000, CX, 0.5, 'nowe'); this.feit('maal', { n: this.maal }); this.verder(1); } } else this.punten(50, ...NOWE[i], 'baan'); }
  klein(h) {
    for (const B of this.bats) { const doel = B.in ? OP : RUST, w = B.in ? SNEL : -17, a = B.a + w * h; if (B.in ? a >= doel : a <= doel) { B.a = doel; B.w = 0; } else { B.a = a; B.w = w; } }
    for (let i = this.ballen.length - 1; i >= 0; i--) this.bal(this.ballen[i], h, i);
    for (let i = 0; i < this.ballen.length; i++) for (let j = i + 1; j < this.ballen.length; j++) { const a = this.ballen[i], b = this.ballen[j]; if (a.rail >= 0 || b.rail >= 0 || a.vast || b.vast) continue; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy); if (d < RB * 2 && d > 1e-6) { const nx = dx / d, ny = dy / d, o = (RB * 2 - d) / 2, v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o; if (v < 0) { const q = -v * 0.93; a.vx -= nx * q; a.vy -= ny * q; b.vx += nx * q; b.vy += ny * q; } } }
  }
  bal(b, h, nr) {
    if (b.vast) return;
    if (b.rail >= 0) {   // op de ramp van de VAM-berg: alleen vooruit of terug over de rails
      const q = opBaan(b.rail, _q); b.vr += (-G * q.dy - 13 * q.dh) * h; b.vr *= 1 - 0.05 * h; if (b.rail > BAAN.lang * 0.55 && b.vr > 1.9) b.vr = 1.9; b.rail += b.vr * h; if (b.rail < 0) { b.rail = -1; b.x = 0.21; b.y = 0.955; b.vx = 0; b.vy = Math.min(-0.3, b.vr); b.h = 0; this.reeks = 0; return; }
      if (!b.top && b.rail > BAAN.lang * 0.42) { b.top = true; this.reeks++; this.punten(2000 + Math.min(4, this.reeks - 1) * 1000, 0.21, 1.2, 'ramp'); this.feit('ramp', { n: this.reeks }); this.verder(2); } if (b.rail >= BAAN.lang) { b.rail = -1; b.top = false; b.x = -0.335; b.y = 0.595; b.vx = 0; b.vy = -0.55; b.h = 0; return; } opBaan(b.rail, _q); b.x = _q.x; b.y = _q.y; b.h = _q.h; b.vx = _q.dx * b.vr; b.vy = _q.dy * b.vr; return;
    }
    const oy = b.y, ox = b.x; b.vy -= G * h; const f = 1 - 0.1 * h; b.vx *= f; b.vy *= f; const v = Math.hypot(b.vx, b.vy); if (v > 6) { b.vx *= 6 / v; b.vy *= 6 / v; } b.x += b.vx * h; b.y += b.vy * h;
    if (b.baan) { if (b.y < 0.1) { b.y = 0.1; b.vy = Math.abs(b.vy) < 0.3 ? 0 : -b.vy * 0.25; } if (b.y > 1.5 || b.x < 0.37) { b.baan = false; } }
    for (const s of SEG) this.lijn(b, s); if (!b.baan) this.lijn(b, POORT); if (b.vx < 0 && b.y > 1.7) this.lijn(b, KLEP);
    this.slaan(b);
    for (let i = 0; i < 3; i++) { const dx = b.x - BOL[i][0], dy = b.y - BOL[i][1], d = Math.hypot(dx, dy) || 1e-5; if (d < RB + RBOL) { const nx = dx / d, ny = dy / d; b.x = BOL[i][0] + nx * (RB + RBOL); b.y = BOL[i][1] + ny * (RB + RBOL); const rv = b.vx * nx + b.vy * ny, k = 1.9 + Math.random() * 0.5; if (rv < k) { b.vx += (k - rv) * nx; b.vy += (k - rv) * ny; } if (this.tril[i] < 0.6) { this.tril[i] = 1; this.punten(100, ...BOL[i], 'bol'); this.feit('bol', { i }); } } }
    { const dx = b.x - KOP[0], dy = b.y - KOP[1], d = Math.hypot(dx, dy) || 1e-5; if (d < RB + KOP[2]) { const nx = dx / d, ny = dy / d; if (this.mond && !this.hap && ny < -0.82) { b.vast = 1; b.x = KOP[0]; b.y = KOP[1] - 0.05; b.vx = b.vy = 0; this.keren++; const w = Math.random(), prijs = this.keren % 3 === 0 && this.ballen.length < 3 ? 'ballen' : w < 0.45 ? 3000 : w < 0.8 ? 6000 : 12000; this.hap = { b, t: 1.5, prijs }; this.feit('hap', { prijs }); if (prijs === 'ballen') { this.punten(2500, KOP[0], KOP[1], 'hap'); this.extra = 2; } else this.punten(prijs, KOP[0], KOP[1], 'hap'); this.verder(2); return; } b.x = KOP[0] + nx * (RB + KOP[2]); b.y = KOP[1] + ny * (RB + KOP[2]); const rv = b.vx * nx + b.vy * ny; if (rv < 0) { b.vx -= 1.6 * rv * nx; b.vy -= 1.6 * rv * ny; if (rv < -0.5) { this.punten(100, b.x, b.y, 'kop'); this.feit('kop', {}); } } } }
    for (let i = 0; i < 5; i++) if (this.val[i]) { const x = Math.max(VAL[i] - 0.026, Math.min(VAL[i] + 0.026, b.x)), dx = b.x - x, dy = b.y - VY, d = Math.hypot(dx, dy) || 1e-5, r = RB + 0.008; if (d < r) { const nx = dx / d, ny = dy / d; b.x = x + nx * r; b.y = VY + ny * r; const rv = b.vx * nx + b.vy * ny; if (rv < 0) { b.vx -= 1.45 * rv * nx; b.vy -= 1.45 * rv * ny; if (ny < 0 && rv < -0.25) this.raakVal(i); } } }
    for (const [l, x, k, naam] of [[STAR, 0.386, -1, 'star'], [STAL, -0.468, 1, 'stal']]) for (let i = 0; i < l.length; i++) if (Math.abs(b.y - l[i]) < 0.036 + RB * 0.4 && (b.x - x) * k < RB + 0.006 && (b.x - x) * k > -0.02 && !b.baan) { b.x = x + k * (RB + 0.006); if (b.vx * k < -0.12) { const hard = b.vx * k < -0.3; b.vx = -b.vx * 0.55; if (hard) { const A = this[naam]; if (!A[i]) { A[i] = 1; this.punten(250, x, l[i], 'doel'); if (A.every(Boolean)) { A.fill(0); this.punten(naam === 'star' ? 2000 : 1500, x, l[1], 'rij'); this.feit('rij', { naam }); this.verder(1); } } else this.punten(50, x, l[i], 'doel'); this.feit('doel', {}); } } }
    // rollen over de letters, langs het molentje en de ramp op
    for (let i = 0; i < 4; i++) if (Math.abs(b.x - NOWE[i][0]) < 0.05 && (oy - NOWE[i][1]) * (b.y - NOWE[i][1]) < 0) this.licht(i);
    if (Math.abs(b.x - SPIN[0]) < 0.05 && (oy - SPIN[1]) * (b.y - SPIN[1]) < 0) { this.spinv = b.vy * 9; this.feit('molen', {}); if (b.vy > 0.9) this.punten(500, SPIN[0], SPIN[1] + 0.1, 'rondje'); }
    if (oy < 0.985 && b.y >= 0.985 && b.vy > 0.3 && b.x > 0.165 && b.x < 0.258) { b.rail = 0.02; b.vr = Math.hypot(b.vx, b.vy) * 0.97; b.top = false; this.feit('op', {}); return; }
    // blijft hij ergens hangen, dan geeft de kast een klein tikje
    b.traag = !b.baan && Math.hypot(b.vx, b.vy) < 0.04 ? b.traag + h : 0; if (b.traag > 1.6 && !(this.bats[0].in || this.bats[1].in)) { b.traag = 0; b.vx += (Math.random() - 0.5) * 0.8; b.vy += 0.5; } else if (b.traag > 6) { b.traag = 0; b.vy += 0.6; }
    if (b.y < -0.04) { this.ballen.splice(nr, 1); const gered = this.veilig > 0; if (!this.ballen.length) this.reeks = 0; this.feit('kwijt', { gered, over: this.ballen.length }); if (!gered && !this.ballen.length) this.kwijt++; } else if (!Number.isFinite(b.x) || Math.abs(b.x) > 0.6 || b.y > 2.1) { b.x = ox; b.y = oy; b.vx = b.vy = 0; if (Math.abs(b.x) > 0.55 || b.y > 2.05 || !Number.isFinite(b.x)) this.ballen.splice(nr, 1); }
  }
  // flippers: de rand beweegt, dus de bal krijgt de snelheid van het raakpunt mee
  slaan(b) {
for (let i = 0; i < 2; i++) { const B = this.bats[i], c = Math.cos(B.a) * B.k, s = Math.sin(B.a), t = Math.max(0, Math.min(LB, (b.x - B.x) * c + (b.y - B.y) * s)), px = B.x + c * t, py = B.y + s * t, dx = b.x - px, dy = b.y - py, d = Math.hypot(dx, dy) || 1e-5, r = RB + 0.02 - 0.006 * t / LB; if (d < r) { const nx = dx / d, ny = dy / d, w = B.w * B.k, ux = -s * t * B.w, uy = c * t * w * B.k * B.k, vx = B.w ? -(py - B.y) * w : 0, vy = B.w ? (px - B.x) * w : 0; void ux; void uy; b.x = px + nx * r; b.y = py + ny * r; const rv = (b.vx - vx) * nx + (b.vy - vy) * ny; if (rv < 0) { const e = B.w ? 0.35 : Math.abs(rv) < 0.35 ? 0 : 0.3; b.vx -= (1 + e) * rv * nx; b.vy -= (1 + e) * rv * ny; if (B.w > 0) { b.klap = B; b.slag = this.t; b.vx += (Math.random() - 0.5) * 0.03; } } } }
  }
  lijn(b, s) {
    const R = RB + s.r; if ((b.x < s.ax - R && b.x < s.bx - R) || (b.x > s.ax + R && b.x > s.bx + R) || (b.y < s.ay - R && b.y < s.by - R) || (b.y > s.ay + R && b.y > s.by + R)) return; const ex = s.bx - s.ax, ey = s.by - s.ay, t = Math.max(0, Math.min(1, ((b.x - s.ax) * ex + (b.y - s.ay) * ey) / (ex * ex + ey * ey))), dx = b.x - s.ax - ex * t, dy = b.y - s.ay - ey * t, d = Math.hypot(dx, dy); if (d >= R || d < 1e-6) return;
    const nx = dx / d, ny = dy / d; b.x += nx * (R - d); b.y += ny * (R - d); const rv = b.vx * nx + b.vy * ny; if (rv >= 0) return; const e = rv > -0.2 ? 0 : s.e; b.vx -= (1 + e) * rv * nx; b.vy -= (1 + e) * rv * ny;
    if (this.droog) return; if (s.soort === 'schop' && rv < -0.18 && t > 0.08 && t < 0.92) { b.vx += nx * 1.35; b.vy += ny * 1.35; const i = s.k > 0 ? 0 : 1; this.schop[i] = 1; this.punten(30, b.x, b.y, 'schop'); this.feit('schop', { i }); } else if (rv < -0.7) this.feit('wand', { v: -rv });
  }
}
const _q = {};
// Computerspeler: slaat als de bal goed op een flipper ligt. st: 0 makkelijk, 1 normaal, 2 pittig.
export class Flipperbot {
  constructor(F, st) { this.F = F; this.st = st; this.los = [0, 0]; this.dan = [0, 0]; }
  stap(dt) {
    const { F, st } = this, k = [0.62, 0.8, 0.95][st]; for (let i = 0; i < 2; i++) { const B = F.bats[i]; if (this.los[i] > 0) { this.los[i] -= dt; if (this.los[i] <= 0) F.zet(i, false); continue; } if (this.dan[i] > 0) { this.dan[i] -= dt; if (this.dan[i] <= 0) { F.zet(i, true); this.los[i] = 0.16 + Math.random() * 0.1; } continue; }
      for (const b of F.ballen) { if (b.baan || b.rail >= 0 || b.vast) continue; const t = (b.x - B.x) * B.k, hoog = b.y - (B.y + Math.sin(RUST) * Math.max(0, t)); if (t > 0.045 && t < LB + 0.03 && hoog < 0.075 && hoog > -0.03 && b.vy < 0.4) { const mis = Math.random() > k; this.dan[i] = mis ? 0.09 + Math.random() * 0.15 : 0.001 + Math.random() * [0.05, 0.03, 0.015][st]; break; } } }
  }
}
