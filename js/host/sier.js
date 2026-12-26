// Aankleding voor arena's en zalen: winkelstraten, tribunes vol publiek, kraampjes en vlaggetjes rondom het speelveld.
import { THREE, DETAIL, bouw, KLEUR, tint, zaadje, kerstboom } from '../gedeeld/hulp.js';
import { Borden, Publiek, pand, kraam, lantaarn, struik, rondeBoom, bank } from './straat.js';

const P = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ZAKEN = [
  { naam: "CAFÉ HET FEEST", kleur: '#8a2f4a', k: ['#2a0a24', '#ff9ad0', '#ff4fa0'], gevel: 'trap' }, { naam: 'HET WAPEN\nVAN DRENTHE', kleur: '#e9dcc0', k: ['#0f3a2a', '#ffe08a', '#7dffa0'], gevel: 'klok' }, { naam: 'KOKOMO', kleur: '#2f8f8a', k: ['#06302e', '#7dffe6', '#ffc53d'], gevel: 'lijst' },
  { naam: 'BAKKERIJ\nVAN ESCH', kleur: '#d98a4a', k: ['#4a1f0a', '#fff4dc', '#ffc53d'], gevel: 'punt' }, { naam: 'DE POMPSTEE', kleur: '#3b6fa8', k: ['#0c2450', '#8fd6ff', '#fff'], gevel: 'lijst' }, { naam: "BOER'N TREK", kleur: '#6b8f3f', k: ['#20350c', '#fff4dc', '#b8ff7a'], gevel: 'punt' },
  { naam: 'SHOOTERS', kleur: '#a8452f', k: ['#1c0a0a', '#ff6b4a', '#ffc53d'], gevel: 'trap' }, { naam: 'IJSSALON\nVILLABATE', kleur: '#f2b8c6', k: ['#8a1f4a', '#fff', '#ffd6e4'], gevel: 'klok' }, { naam: 'HET PAKHUIS', kleur: '#7a4a34', k: ['#24120a', '#ffd98a', '#ff8a24'], gevel: 'trap' },
  { naam: 'VAN SLOOTEN\nTWEEWIELERS', kleur: '#b5452f', k: ['#0f3d7a', '#fff', '#ffc53d'], gevel: 'lijst' }, { naam: 'DE BROUWERIJ', kleur: '#9a6a3a', k: ['#2a1608', '#ffc53d', '#fff4dc'], gevel: 'klok' }, { naam: 'ONDER DE\nLINDEN', kleur: '#c9c2b0', k: ['#23402a', '#fff4dc', '#7dffa0'], gevel: 'punt' },
  { naam: 'SNACKBAR HOEK', kleur: '#d9a441', k: ['#8a0d20', '#fff4dc', '#ffc53d'], gevel: 'lijst' }, { naam: 'CAFÉ DE\nBUURVROUW', kleur: '#6a4a8f', k: ['#22103a', '#e6c8ff', '#ff7ac0'], gevel: 'trap' }];

export class Sier {
  constructor(scene, L, zaad = 1) { this.scene = scene; this.L = L; this.B = new Borden(); this.pl = []; this.r = zaadje(zaad); this.juichT = 0; }
  maak(f, o) { const g = DETAIL.grof; DETAIL.grof = true; const m = bouw((b) => f(b, this.L, this.B), o); DETAIL.grof = g; this.scene.add(m); return this; }

  // Rij panden op een boog om (0, 0); hoek 0 is recht achter het speelveld.
  straat({ R, van, tot, y = 0, cx = 0, cz = 0, s = 1, vanaf = 0, n = null, plat = 0 }) {
    const br = 3.0 * s, stap = (br + 0.12) / (R > 60 ? R : R - 1.05 * s), k = n ?? Math.max(1, Math.floor((tot - van) / stap)); return this.maak((b, L, B) => { for (let i = 0; i < k; i++) { const a = (van + tot) / 2 + (i - (k - 1) / 2) * stap, z = ZAKEN[(vanaf + i) % ZAKEN.length], h = 3.3 + this.r() * 1.7; pand(b, L, B, { x: cx + Math.sin(a) * R, y, z: cz - Math.cos(a) * R * (1 - plat), ry: -a * (1 - plat), s, br: 3.0, h, zaad: 11 + vanaf + i, luifel: [['#e0263c', '#1d6fd1', '#1f8a4c', '#ffb52e'][i % 4], '#fff4dc'], ...z }); } });
  }
  // Tribune met banken en juichende mensen, recht of gedraaid
  tribune({ x, y = 0, z, ry = 0, br = 10, rijen = 3, s = 1, dicht = 0.86, kleur = '#c21d36', vol = 0.92 }) {
    const c = Math.cos(ry), q = Math.sin(ry), w = (a, h, d) => [x + a * c + d * q, y + h, z - a * q + d * c];
    this.maak((b) => b.groep({ x, y, z, ry }, (g) => { for (let i = 0; i < rijen; i++) { const h = 0.55 + i * 0.62; g.doos(br, h, 1.15 * s, tint(kleur, -0.1 - i * 0.05), { y: h / 2, z: -i * 1.12 * s, r: 0.04 }); g.doos(br, 0.09, 1.18 * s, '#fff4dc', { y: h, z: -i * 1.12 * s, r: 0.03 }); } for (const k of [-1, 1]) g.doos(0.22, 0.9 + rijen * 0.62, rijen * 1.12 * s, tint(kleur, -0.35), { x: k * (br / 2 + 0.1), y: (0.9 + rijen * 0.62) / 2, z: -(rijen - 1) * 0.56 * s, r: 0.05 }); g.doos(br + 0.4, 0.5, 0.14, '#1d6fd1', { y: 0.32, z: 0.62 * s, r: 0.03 }); const lb = Math.max(1, Math.floor((br - 0.5) / 1.1) + 1); for (let i = 0; i < lb; i++) g.bol(0.13, i % 2 ? '#fff4dc' : KLEUR.goud, { x: (i - (lb - 1) / 2) * 1.1, y: 0.32, z: 0.7 * s, sz: 0.4, seg: 7 }); }));
    for (let i = 0; i < rijen; i++) { const n = Math.floor((br - 0.5) / (dicht * s)); for (let j = 0; j < n; j++) { if (this.r() > vol) continue; const [a, h, d] = w((j - (n - 1) / 2) * dicht * s + (i % 2 ? 0.2 : 0), 0.58 + i * 0.62, -i * 1.12 * s); this.pl.push({ x: a, y: h, z: d, ry, s: s * (1.0 + this.r() * 0.14), doe: this.r() < 0.55 ? 'juich' : 'staan' }); } }
    return this;
  }
  // Los publiek langs een lijn; kijkt naar het punt `naar`
  // weg: [[x, z, straal]] waar niemand mag staan, omdat er al iets anders staat
  rij({ van, tot, n, y = 0, naar = [0, 0], s = 1.1, diep = 0.7, weg = [] }) { for (let i = 0; i < n; i++) { const f = n > 1 ? i / (n - 1) : 0.5, u = (i % 2) * diep, dx = tot[0] - van[0], dz = tot[1] - van[1], x = van[0] + dx * f, z = van[1] + dz * f, a = Math.atan2(naar[0] - x, naar[1] - z), X = x - Math.sin(a) * u, Z = z - Math.cos(a) * u; if (weg.some(([p, q, w]) => Math.hypot(p - X, q - Z) < w + 0.36 * s)) continue; this.pl.push({ x: X, y, z: Z, ry: a, s: s * (0.95 + this.r() * 0.15), doe: i % 3 ? 'juich' : 'staan' }); } return this; }
  // Vlaggetjeslijn met lampjes
  slinger(a, e, zak = 0.8) {
    const A = V(...a), E = V(...e), n = Math.round(A.distanceTo(E) / 0.55), punt = (f) => { const v = A.clone().lerp(E, f); v.y -= Math.sin(f * P) * zak; return v; }, ry = -Math.atan2(E.z - A.z, E.x - A.x), t = new THREE.Shape(); t.moveTo(-0.2, 0); t.lineTo(0.2, 0); t.lineTo(0, -0.42);
    this.maak((b) => { for (let i = 0; i < n; i++) { const p = punt(i / n), q = punt((i + 1) / n), m = p.clone().lerp(q, 0.5); b.tussen(p, q, 0.018, '#fff4dc', { seg: 4 }); b.vorm(t, 0.02, ['#e0263c', '#ffc53d', '#1d6fd1', '#1f8a4c', '#fff4dc'][i % 5], { x: m.x, y: m.y, z: m.z, ry, r: 0 }); } }, { schaduw: false }); this.L.lijn([a, e], 0.9, [KLEUR.goud, '#fff2c0'], { soort: 'twinkel', maat: 0.26, zak: zak + 0.1 }); return this;
  }
  kraam(o) { return this.maak((b, L, B) => kraam(b, L, B, o)); }
  lantaarns(l, h) { return this.maak((b, L) => { for (const [x, y, z] of l) lantaarn(b, L, x, y, z, h); }); }
  groen(l) { return this.maak((b, L) => l.forEach(([x, y, z, h, s], i) => { if (s === 'rond') rondeBoom(b, L, x, y, z, h, ['#2f9a56', '#3aa86a', '#4a9a3f'][i % 3]); else if (s === 'struik') struik(b, x, y, z, ['#1f8a4c', '#2f9a56'][i % 2], h); else if (s === 'bank') bank(b, x, y, z, h); else kerstboom(b, h, { x, y, z }, L, i + 3); })); }
  klaar(o) { if (this.B.pos.length) this.scene.add(this.B.maak()); if (this.pl.length) { this.publiek = new Publiek(this.pl, o); this.scene.add(this.publiek.obj); } return this; }
  juich(sec = 2) { this.juichT = Math.max(this.juichT, sec); }
  beweeg(dt) { this.juichT -= dt; if (this.publiek) { this.publiek.feest = this.juichT > 0 ? 1 : 0; this.publiek.beweeg(dt); } }
}
