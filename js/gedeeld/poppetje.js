// Het 3D-poppetje: bouwen uit de gekozen onderdelen, bewegen, gezichtsuitdrukkingen en dansjes.
import { THREE, bouw, KLEUR, MAT, DETAIL, tint, klem, meng, doek, textuur, vlekSchaduw, ruimOp, voegSamen, gewrichtMesh, TAU } from './hulp.js';
import { HUID, HAARKLEUR, STOFKLEUR, objectInfo } from './onderdelen.js';
import { HANDDING, VRIEND, fatbike, maakSchlagerVlag } from './spullen.js';
import { tekenGezicht } from './gezicht.js';
import { HR, HY, haar, hoed, ruimer, hoofd, baard, DEKT_HAAR } from './kapsel.js';
import { TOPS, BROEKEN, LAARS, css, maakRomp, boord, bovenarm, onderarm, hand, heupen, bovenbeen, onderbeen, schoen, zachteNaad } from './kleding.js';
import { Gewicht, Lappenpop } from './lappenpop.js';


let _gezichtGeo = null;
function gezichtGeo() {
  if (!_gezichtGeo) { const a = 1.0; _gezichtGeo = new THREE.SphereGeometry(HR * 1.012, 26, 22, Math.PI / 2 - a, a * 2, 0.72, 1.72); _gezichtGeo.userData.gedeeld = true; }
  return _gezichtGeo;
}

// ---------------------------------------------------------------- dansjes: p = pose (gewrichten), t = tijd, b = maat (2 tellen per seconde)

const S = Math.sin, C = Math.cos, P = Math.PI;
const maat = (t) => t * 2;                      // 120 bpm
const tik = (b) => { const f = b % 1; return f < 0.35 ? f / 0.35 : 1; };   // snel naar een houding en even vasthouden
export const DANS = {
  zwaai(p, t) { p.aR = [0, 0, -2.6 + S(t * 9) * 0.35]; p.eR = [0, 0, -0.2 + S(t * 9) * 0.3]; p.hoofd = [0, 0, S(t * 4.5) * 0.12]; p.romp = [0, 0, S(t * 4.5) * 0.06]; p.y = Math.abs(S(t * 4.5)) * 0.03; },
  juich(p, t) { const j = Math.abs(S(t * 6.3)); p.y = j * 0.26; p.aL = [0, 0, 2.7 - j * 0.3]; p.aR = [0, 0, -2.7 + j * 0.3]; p.kL = [j * 0.9, 0, 0]; p.kR = [j * 0.9, 0, 0]; p.bL = [-j * 0.4, 0, 0]; p.bR = [-j * 0.4, 0, 0]; p.hoofd = [-0.25, 0, S(t * 6) * 0.1]; },
  stuiter(p, t) {   // benen om en om opzij, armen pompen
    const b = maat(t) * 1.15, k = S(b * P), s = Math.abs(S(b * P)); p.y = s * 0.12; p.bL = [0, 0, Math.max(0, k) * 0.75]; p.bR = [0, 0, -Math.max(0, -k) * 0.75]; p.kL = [0.15, 0, 0]; p.kR = [0.15, 0, 0];
    p.aL = [-1.1 - k * 0.7, 0, 0.35]; p.aR = [-1.1 + k * 0.7, 0, -0.35]; p.eL = [-1.5, 0, 0]; p.eR = [-1.5, 0, 0]; p.romp = [0.08, 0, -k * 0.16]; p.hoofd = [S(b * P * 2) * 0.12, 0, k * 0.12];
  },
  heupen(p, t) { const b = maat(t), h = S(b * P); p.lijf = [0, h * 0.25, h * 0.2]; p.x = -h * 0.09; p.romp = [0, -h * 0.3, -h * 0.34]; p.hoofd = [0, h * 0.12, h * 0.18]; p.aL = [0.1, 0, 0.75 + h * 0.18]; p.eL = [0, 0, -1.7]; p.aR = [-0.3, 0, -2.5 - h * 0.3]; p.eR = [0, 0, 0.5 + S(b * P * 2) * 0.35]; p.bL = [0, 0, 0.12 - h * 0.18]; p.bR = [0, 0, -0.12 - h * 0.18]; p.kL = [Math.max(0, h) * 0.4, 0, 0]; p.kR = [Math.max(0, -h) * 0.4, 0, 0]; },
  robot(p, t) { const n = Math.floor(maat(t)) % 8, H = [[0, 1.5, -1.5, -0.4], [0.5, 1.5, 0, -0.4], [0.5, 0, -1.5, 0.4], [-0.5, 0.4, -1.5, 0.4], [-0.5, 1.5, -1.5, 0], [0, 2.4, -0.3, 0.35], [0, 0.3, -2.4, -0.35], [0.4, 1.5, -1.5, 0]][n], g = S(t * 60) * 0.012; p.romp = [0, H[0], g]; p.hoofd = [g, -H[0] + H[3], 0]; p.aL = [0, 0, H[1]]; p.aR = [0, 0, H[2]]; p.eL = [n % 2 ? -1.55 : 0, 0, n % 2 ? 0 : 1.5]; p.eR = [n % 2 ? 0 : -1.55, 0, n % 2 ? -1.5 : 0]; p.y = n % 2 ? -0.05 : 0; p.kL = [n % 2 ? 0.4 : 0, 0, 0]; p.bL = [n % 2 ? -0.35 : 0, 0, 0]; p.kR = p.kL; p.bR = p.bL; p.hard = 1; },
  lasso(p, t) { const b = maat(t); p.aR = [S(b * TAU) * 0.35, 0, -2.75 + C(b * TAU) * 0.35]; p.eR = [S(b * TAU) * 0.4, 0, C(b * TAU) * 0.4]; p.aL = [0.1, 0, 0.8]; p.eL = [0, 0, -1.75]; const g = b * P; p.y = Math.abs(S(g)) * 0.13; p.bL = [-Math.max(0, S(g)) * 0.9, 0, 0.12]; p.kL = [Math.max(0, S(g)) * 1.1, 0, 0]; p.bR = [-Math.max(0, -S(g)) * 0.9, 0, -0.12]; p.kR = [Math.max(0, -S(g)) * 1.1, 0, 0]; p.ry = t * 1.2; p.hoofd = [-0.1, 0, S(g) * 0.12]; },
  trekker(p, t) {   // stuur vasthouden, hobbelen, af en toe de claxon
    const b = maat(t), st = S(b * P * 0.5); p.y = -0.13 + Math.abs(S(t * 15)) * 0.03; p.bL = [-0.75, 0, 0.3]; p.bR = [-0.75, 0, -0.3]; p.kL = [1.0, 0, 0]; p.kR = [1.0, 0, 0]; p.aL = [-1.2 - st * 0.3, 0, 0.12]; p.aR = [-1.2 + st * 0.3, 0, -0.12]; p.eL = [-0.5, 0, 0]; p.eR = [-0.5, 0, 0]; if (Math.floor(b) % 8 >= 6) { p.aR = [0, 0, -2.7]; p.eR = [0, 0, S(b * P) * 0.5]; } p.romp = [0.12, 0, st * 0.14]; p.hoofd = [S(t * 15) * 0.04, st * 0.3, 0];
  },
  molen(p, t) { const b = maat(t) * P * 0.9; p.aL = [-b, 0, 0.25]; p.aR = [-b + P, 0, -0.25]; p.y = Math.abs(S(b)) * 0.06; p.romp = [0.05, S(b) * 0.35, 0]; p.hoofd = [0, -S(b) * 0.25, 0]; p.bL = [S(b) * 0.3, 0, 0.08]; p.bR = [-S(b) * 0.3, 0, -0.08]; p.kL = [0.2, 0, 0]; p.kR = [0.2, 0, 0]; p.hard = 1; },
  schaats(p, t) { const b = maat(t) * P * 0.6, s = S(b); p.x = s * 0.2; p.y = -0.12; p.romp = [0.75, s * 0.2, 0]; p.hoofd = [-0.55, 0, 0]; p.bL = [Math.max(0, -s) * 0.5 - 0.5, 0, Math.max(0, -s) * 0.75]; p.bR = [Math.max(0, s) * 0.5 - 0.5, 0, -Math.max(0, s) * 0.75]; p.kL = [0.7 - Math.max(0, -s) * 0.5, 0, 0]; p.kR = [0.7 - Math.max(0, s) * 0.5, 0, 0]; p.aL = [-s * 1.2 + 0.4, 0, 0.2]; p.aR = [s * 1.2 + 0.4, 0, -0.2]; },
  telefoondans(p, t) {   // kort loopje in acht tellen, zoals op je telefoonfilmpjes
    const b = maat(t) * 1.1, n = Math.floor(b) % 8, f = tik(b), h = S(b * P); p.y = -0.03 + Math.abs(h) * 0.04; p.lijf = [0, 0, h * 0.12]; p.kL = [0.25, 0, 0]; p.kR = [0.25, 0, 0]; p.bL = [-0.12, 0, 0.12]; p.bR = [-0.12, 0, -0.12];
    if (n < 2) { const s = n ? 1 : -1; p.aL = [-1.45, 0, 0.2 + s * 0.55 * f]; p.aR = [-1.45, 0, -0.2 + s * 0.55 * f]; p.eL = [-0.4, 0, 0]; p.eR = [-0.4, 0, 0]; p.romp = [0, s * 0.25, 0]; }
    else if (n < 4) { p.aL = [-0.9, 0, 0.6]; p.aR = [-0.9, 0, -0.6]; p.eL = [-1.9, 0, -0.5]; p.eR = [-1.9, 0, 0.5]; p.romp = [n === 3 ? 0.18 : -0.06, 0, 0]; }
    else if (n < 6) { const l = n === 4; p.aL = l ? [0, 0, 2.6] : [0, 0, 0.6]; p.aR = l ? [0, 0, -0.6] : [0, 0, -2.6]; p.eL = l ? [0, 0, 0] : [0, 0, -1.7]; p.eR = l ? [0, 0, 1.7] : [0, 0, 0]; p.romp = [0, 0, l ? -0.18 : 0.18]; }
    else { const w = S(b * TAU) * 0.35; p.aL = [-0.5, 0, 0.9]; p.aR = [-0.5, 0, -0.9]; p.eL = [-1.3 + w, 0, 0]; p.eR = [-1.3 - w, 0, 0]; if (n === 7) p.ry = f * TAU; }
    p.hoofd = [S(b * TAU) * 0.08, 0, -h * 0.15];
  },
  schouders(p, t) { const b = maat(t), s = S(b * P); p.romp = [0, 0, s * 0.13]; p.aL = [0.15, 0, 0.35 + Math.max(0, s) * 0.45]; p.aR = [0.15, 0, -0.35 - Math.max(0, -s) * 0.45]; p.eL = [-0.7, 0, -0.5]; p.eR = [-0.7, 0, 0.5]; p.x = s * 0.05; p.y = -0.02 - Math.abs(C(b * P)) * 0.03; p.kL = [0.18 + Math.max(0, s) * 0.2, 0, 0]; p.kR = [0.18 + Math.max(0, -s) * 0.2, 0, 0]; p.bL = [-0.1, 0, 0.1]; p.bR = [-0.1, 0, -0.1]; p.hoofd = [0.05, s * 0.25, -s * 0.1]; },
  schlager(p, t) {  // met twee handen de vlag boven het hoofd heen en weer zwaaien
    const b = maat(t) * 0.75, s = S(b * P); p.aL = [-2.55, 0, -0.28 + s * 0.42]; p.aR = [-2.55, 0, 0.28 + s * 0.42]; p.eL = [-0.25, 0, 0]; p.eR = [-0.25, 0, 0]; p.romp = [0, 0, s * 0.2]; p.lijf = [0, 0, -s * 0.06]; p.x = -s * 0.12; p.hoofd = [-0.12, 0, s * 0.15]; p.y = Math.abs(C(b * P)) * 0.05; p.bL = [0, 0, 0.12]; p.bR = [0, 0, -0.12]; },
};

// Bij de slotshow dansen alle poppetjes op de tel van de muziek (opMaat, in tellen): hoeveel seconden dans is één tel?
const OP_MAAT = { stuiter: 0.5 / 1.15, telefoondans: 0.5 / 1.1, molen: 0.5 / 0.9 };
const HOUDING = {
  staan(p, t) { const a = S(t * 2.2); p.adem = a; p.aL = [0.04, 0, 0.17 + a * 0.02]; p.aR = [0.04, 0, -0.17 - a * 0.02]; p.eL = [-0.18, 0, 0]; p.eR = [-0.18, 0, 0]; p.hoofd = [0, S(t * 0.7) * 0.16, S(t * 0.9) * 0.03]; },
  lopen(p, t, z) { const v = klem(z.snelheid, 0.3, 2.2), f = z.stap, s = S(f), q = klem(v, 0.4, 1.3); p.y = Math.abs(C(f)) * 0.055 * q - 0.02; p.bL = [-s * 0.85 * q, 0, 0]; p.bR = [s * 0.85 * q, 0, 0]; p.kL = [Math.max(0, C(f)) * 1.0 * q + 0.1, 0, 0]; p.kR = [Math.max(0, -C(f)) * 1.0 * q + 0.1, 0, 0]; p.aL = [s * 0.85 * q, 0, 0.16]; p.aR = [-s * 0.85 * q, 0, -0.16]; p.eL = [-0.55 * q, 0, 0]; p.eR = [-0.55 * q, 0, 0]; p.romp = [0.09 * q, s * 0.1, 0]; p.hoofd = [-0.05, -s * 0.08, 0]; },
  spring(p) { p.aL = [-0.3, 0, 2.5]; p.aR = [-0.3, 0, -2.5]; p.bL = [-0.75, 0, 0]; p.kL = [1.2, 0, 0]; p.bR = [0.15, 0, 0]; p.kR = [0.55, 0, 0]; p.hoofd = [-0.3, 0, 0]; },
  hurk(p) { p.bL = [-0.95, 0, 0.1]; p.bR = [-0.95, 0, -0.1]; p.kL = [1.5, 0, 0]; p.kR = [1.5, 0, 0]; p.romp = [0.3, 0, 0]; p.aL = [0.7, 0, 0.2]; p.aR = [0.7, 0, -0.2]; p.hoofd = [-0.3, 0, 0]; },
  juich: DANS.juich,
  hang(p, t, z) { const k = z.zwaai || 0; p.aL = [-1.75, 0, -0.12]; p.aR = [-1.95, 0, 0.12]; p.eL = [-0.45, 0, -0.25]; p.eR = [-0.35, 0, 0.25]; p.bL = [k * 0.95 - 0.55, 0, 0.04]; p.bR = [k * 0.75 - 0.7, 0, -0.04]; p.kL = [0.3 + Math.max(0, k) * 0.7, 0, 0]; p.kR = [0.5 + Math.max(0, k) * 0.7, 0, 0]; p.romp = [k * 0.22, 0, 0]; p.hoofd = [-0.15 - k * 0.2, 0, 0]; },
  fladder(p, t, z) { const q = z.wapper ?? 0.3, s = S(t * (q > 0.5 ? 34 : 13)); p.aL = [-0.25, 0, 1.55 + s * (0.35 + q * 0.6)]; p.aR = [-0.25, 0, -1.55 - s * (0.35 + q * 0.6)]; p.bL = [0.35 + S(t * 9) * 0.25, 0, 0.14]; p.bR = [0.35 - S(t * 9) * 0.25, 0, -0.14]; p.kL = [0.35, 0, 0]; p.kR = [0.35, 0, 0]; p.hoofd = [-0.55, 0, 0]; p.hard = q > 0.5 ? 1 : 0; },
  zweefski(p, t) { p.romp = [0.28, 0, 0]; p.hoofd = [-0.5, 0, 0]; p.aL = [0.55, 0, 0.32 + S(t * 11) * 0.05]; p.aR = [0.55, 0, -0.32 - S(t * 11 + 1) * 0.05]; p.bL = [0.12, 0, 0.12]; p.bR = [0.12, 0, -0.12]; },
  balen(p, t) { p.romp = [0.35, 0, 0]; p.hoofd = [0.4, S(t * 3) * 0.22, 0]; p.aL = [-0.1, 0, 0.06]; p.aR = [-0.1, 0, -0.06]; p.y = -0.03; },
  lig(p, t) { const a = S(t * 1.6); p.aL = [-2.7, 0, 0.55]; p.eL = [0, 0, -1.9]; p.aR = [0.1, 0, -0.3]; p.bL = [0, 0, 0.12]; p.bR = [0, 0, -0.12]; p.romp = [a * 0.02, 0, 0]; p.hoofd = [0.12, S(t * 0.5) * 0.2, 0]; },
  duim(p, t) { p.aL = [-1.25, 0, 0.35]; p.eL = [-0.5, 0, 0]; p.aR = [-1.25, 0, -0.35 + S(t * 2) * 0.06]; p.eR = [-0.5, 0, 0]; p.bL = [-0.1 + S(t * 2) * 0.15, 0, 0.14]; p.bR = [-0.1 - S(t * 2) * 0.15, 0, -0.14]; p.hoofd = [0.35, S(t * 0.6) * 0.2, 0]; },
  zit(p) { p.bL = [-1.5, 0, 0.12]; p.bR = [-1.5, 0, -0.12]; p.kL = [1.45, 0, 0]; p.kR = [1.45, 0, 0]; p.aL = [-0.6, 0, 0.1]; p.aR = [-0.6, 0, -0.1]; p.eL = [-0.6, 0, 0]; p.eR = [-0.6, 0, 0]; },
  kaart(p, t, z) { HOUDING.zit(p); const l = z.legt || 0, a = z.aanzet || 0; p.aL = [-0.62, 0, -0.34]; p.eL = [-1.1, 0, 0.1]; p.aR = [-0.62 - l * 0.85, 0, 0.34 - l * 0.4]; p.eR = [-1.1 + l * 0.9, 0, -0.1]; p.romp = [0.03 + a * 0.07 + l * 0.12, 0, S(t * 1.1) * 0.02]; p.hoofd = [0.2 - l * 0.12 - a * 0.06, S(t * 0.6) * 0.2 * (1 - a), S(t * 0.8) * 0.04]; p.y = a * Math.abs(S(t * 3)) * 0.018; },   // aan tafel met kaarten in de hand
  stuur(p, t, z) { HOUDING.zit(p); const s = z.stuur || 0; p.aL = [-1.15 - s * 0.35, 0, 0.05]; p.aR = [-1.15 + s * 0.35, 0, -0.05]; p.eL = [-0.45, 0, 0]; p.eR = [-0.45, 0, 0]; const h = z.hel || [0, 0]; p.hoofd = [h[0] * 1.5, s * 0.3, s * 0.12 + h[1] * 1.3]; p.romp = [0.08 + h[0] * 1.8, 0, s * 0.12 + h[1] * 1.8]; },
  fiets(p, t, z) { const f = z.stap * 0.6; p.y = 0.33; p.romp = [0.3, 0, 0]; p.aL = [-1.25, 0, 0.12]; p.aR = [-1.25, 0, -0.12]; p.eL = [-0.1, 0, 0]; p.eR = [-0.1, 0, 0]; p.bL = [-0.95 + S(f) * 0.3, 0, 0.1]; p.bR = [-0.95 - S(f) * 0.3, 0, -0.1]; p.kL = [1.05 + C(f) * 0.25, 0, 0]; p.kR = [1.05 - C(f) * 0.25, 0, 0]; p.hoofd = [-0.22, 0, 0]; p.z = -0.22; },
  duw(p, t) { p.romp = [0.35, 0, 0]; p.aL = [-1.5, 0, 0.1]; p.aR = [-1.5, 0, -0.1]; p.eL = [-0.05, 0, 0]; p.eR = [-0.05, 0, 0]; p.bL = [-0.5, 0, 0]; p.kL = [0.5, 0, 0]; p.bR = [0.5, 0, 0]; p.kR = [0.1, 0, 0]; },
  gooi(p, t, z) { const f = klem(z.poseTijd / 0.35, 0, 1); p.aR = [meng(1.2, -2.0, f), 0, -0.1]; p.eR = [-0.2, 0, 0]; p.romp = [meng(-0.1, 0.45, f), meng(-0.3, 0.2, f), 0]; p.bL = [-0.5, 0, 0]; p.bR = [0.4, 0, 0]; p.kL = [0.3, 0, 0]; p.aL = [0.3, 0, 0.4]; },
  bal(p, t) { const a = S(t * 1.8); p.adem = a; p.aL = [-0.62, 0, -0.1]; p.aR = [-0.62, 0, 0.1]; p.eL = [-0.72, 0, 0]; p.eR = [-0.72, 0, 0]; p.bL = [0, 0, 0.06]; p.bR = [0, 0, -0.06]; p.romp = [-0.05, 0, 0]; p.hoofd = [0.1, S(t * 0.8) * 0.1, 0]; },   // een zware bal voor de buik
  // Bowlen: een paar passen, de arm naar achteren en onderhands loslaten (na 0,5 s), met een diepe uitval
  bowl(p, t, z) { const q = z.poseTijd, f = klem(q / 0.3, 0, 1), g = klem((q - 0.3) / 0.2, 0, 1), h = klem((q - 0.5) / 0.22, 0, 1), s = S(q * 15) * (1 - g); p.hard = 1; p.aR = [meng(meng(-0.6, 1.25, f), meng(-0.28, -2.0, h), g), 0, -0.05]; p.eR = [meng(-0.4, 0, f) - h * 0.35, 0, 0]; p.romp = [meng(0.12, 0.62, g) - h * 0.1, meng(-0.12, 0.1, g), 0]; p.hoofd = [meng(-0.1, -0.5, g), 0, 0]; p.aL = [meng(-0.4, 0.35, g), 0, meng(0.3, 1.05, g)]; p.eL = [-0.2, 0, 0]; p.bL = [meng(s * 0.6, -1.0, g), 0, 0.03]; p.kL = [meng(Math.max(0, -s) * 0.8 + 0.15, 1.0, g), 0, 0]; p.bR = [meng(-s * 0.6, 0.5, g), 0, -0.05]; p.kR = [meng(Math.max(0, s) * 0.8 + 0.15, 0.75, g), 0, 0]; },
  // Op een zwevende duwer, met beide handen aan het stuur (reik zet de handen erop)
  knopdruk(p, t, z) { const d = z.druk || 0, a = S(t * 1.9); p.adem = a; p.hard = 1; p.romp = [0.16 + d * 0.09, 0, a * 0.02]; p.hoofd = [0.02 - d * 0.05, S(t * 0.9) * 0.14, 0]; p.aL = [-0.8, 0, 0.1]; p.aR = [-0.8, 0, -0.1]; p.eL = [-0.6, 0, 0]; p.eR = [-0.6, 0, 0]; p.bL = [-0.05, 0, 0.06]; p.bR = [0.05, 0, -0.06]; },   // staat te spelen aan een kast
  mepper(p, t, z) { const l = z.leun || 0, a = S(t * 2.6); p.hard = 1; p.romp = [l, z.draai || 0, a * 0.015]; p.hoofd = [0.16 - l * 0.45, -(z.draai || 0) * 0.5, a * 0.03]; p.aL = [-0.5, 0, 0.5]; p.eL = [-0.7, 0, 0]; p.aR = [-1.6, 0, -0.2]; p.eR = [-0.8, 0, 0]; p.bL = [-0.1 - l * 0.2, 0, 0.12]; p.bR = [0.12, 0, -0.12]; p.kL = [0.14 + l * 0.3, 0, 0]; p.kR = [0.08, 0, 0]; p.y = Math.abs(a) * 0.008; },   // met de hamer aan de mepkast
  skee(p, t, z) { const h = z.hoog || 0, a = S(t * 1.9) * (1 - Math.abs(h)); p.adem = a; p.hard = 1; p.y = -Math.max(0, h) * 0.04; p.romp = [0.1 + h * 0.24, h * 0.16, 0]; p.hoofd = [-0.12 - h * 0.18, 0, a * 0.02]; p.bL = [-0.34, 0, 0.08]; p.bR = [0.2 + h * 0.12, 0, -0.08]; p.kL = [0.34, 0, 0]; p.kR = [0.26, 0, 0]; p.aL = [-0.25 + h * 0.75, 0, 0.42]; p.eL = [-0.5, 0, 0]; p.aR = [-0.5, 0, 0.1]; p.eR = [-0.5, 0, 0]; },   // klaar om een bal te rollen; hoog loopt van -1 (naar achteren) tot 1 (doorgezwaaid)
  basket(p, t, z) { const h = z.hoog || 0, a = S(t * 2.1) * (1 - h); p.adem = a; p.hard = 1; p.y = h * 0.05 - (1 - h) * 0.012 * (1 + a); p.romp = [0.08 - h * 0.1, 0, 0]; p.hoofd = [-0.12 - h * 0.14, 0, a * 0.02]; p.bL = [-0.12 + h * 0.1, 0, 0.1]; p.bR = [0.08, 0, -0.1]; p.kL = [0.26 - h * 0.22, 0, 0]; p.kR = [0.2 - h * 0.16, 0, 0]; p.aL = [-0.9 - h * 1.5, 0, 0.1]; p.aR = [-0.9 - h * 1.5, 0, -0.1]; p.eL = [-0.7 + h * 0.6, 0, 0]; p.eR = [-0.7 + h * 0.6, 0, 0]; },
  // Achter een flipperkast, handen aan de knoppen (reik zet ze precies goed); druk: welke flippers hij indrukt
  flipper(p, t, z) { const d = z.druk || [0, 0], k = (d[1] - d[0]); p.hard = 1; p.romp = [0.2 + (d[0] + d[1]) * 0.05, 0, k * -0.05]; p.hoofd = [0.24, 0, k * 0.07 + S(t * 1.3) * 0.03]; p.bL = [-0.12, 0, 0.1]; p.bR = [0.14, 0, -0.1]; p.kL = [0.2, 0, 0]; p.kR = [0.1, 0, 0]; p.aL = [-0.8, 0, 0.4]; p.aR = [-0.8, 0, -0.4]; p.eL = [-0.4, 0, 0]; p.eR = [-0.4, 0, 0]; },
  step(p, t) { const a = S(t * 2.4); p.hard = 1; p.y = -0.02; p.romp = [0.16, 0, 0]; p.hoofd = [-0.12, 0, a * 0.03]; p.bL = [-0.34, 0, 0.05]; p.kL = [0.5, 0, 0]; p.bR = [0.02, 0, -0.05]; p.kR = [0.3, 0, 0]; p.aL = [-0.9, 0, 0.1]; p.aR = [-0.9, 0, -0.1]; p.eL = [-0.5, 0, 0]; p.eR = [-0.5, 0, 0]; },
  richt(p) { p.aR = [-1.5, 0, 0.05]; p.eR = [-0.05, 0, 0]; p.aL = [0.1, 0, 0.5]; p.eL = [0, 0, -1.4]; p.bL = [0, 0, 0.18]; p.bR = [0, 0, -0.18]; p.romp = [0, 0.15, 0]; },
  keu(p, t, z) { const h = z.haal || 0; p.romp = [0.72, 0.1, 0]; p.hoofd = [-0.6, -0.08, 0]; p.aL = [-1.75, 0, -0.18]; p.eL = [-0.05, 0, 0]; p.aR = [0.35 + h * 0.75, 0, -0.22]; p.eR = [-1.5 + h * 0.35, 0, 0]; p.bL = [-0.42, 0, 0.08]; p.bR = [0.36, 0, -0.1]; p.kL = [0.3, 0, 0]; p.z = -0.12; },   // voorover aan de pooltafel
  schutter(p, t, z) { if (z.snelheid > 0.1) HOUDING.lopen(p, t, z); else HOUDING.staan(p, t, z); p.aR = [-1.5, 0, 0.1]; p.eR = [-0.05, 0, 0]; p.aL = [-1.3, 0, -0.55]; p.eL = [-0.25, 0, 0]; p.hoofd = [0, 0, 0]; },
  hengel(p, t) { p.aL = [-1.0, 0, -0.18]; p.aR = [-1.05, 0, 0.18]; p.eL = [-0.75, 0, 0]; p.eR = [-0.7, 0, 0]; p.romp = [0.06, 0, 0]; p.hoofd = [0.18, 0, 0]; },
  roei(p, t, z) { HOUDING.zit(p); const s = S(z.stap * 0.7); p.romp = [0.15 + s * 0.3, 0, 0]; p.aL = [-1.1 - s * 0.4, 0, 0.2]; p.aR = [-1.1 - s * 0.4, 0, -0.2]; p.eL = [-0.6 + s * 0.4, 0, 0]; p.eR = [-0.6 + s * 0.4, 0, 0]; },
  schop(p, t, z) { const f = klem(z.poseTijd / 0.25, 0, 1); p.bR = [meng(0.8, -1.5, f), 0, 0]; p.kR = [meng(1.2, 0.05, f), 0, 0]; p.romp = [-0.18, 0, 0]; p.aL = [-0.7, 0, 0.6]; p.aR = [0.7, 0, -0.6]; },
  tol(p, t) { p.ry = t * 13; p.aL = [0, 0, 1.5]; p.aR = [0, 0, -1.5]; p.bL = [-0.3, 0, 0.2]; p.bR = [0.3, 0, -0.2]; p.hard = 1; },
  denk(p, t) { p.aR = [-0.95, 0, 0.35]; p.eR = [-1.95, 0, 0]; p.aL = [-0.55, 0, -0.25]; p.eL = [-1.35, 0, -0.5]; p.hoofd = [0.02, S(t * 0.8) * 0.12, 0.14]; },
};

// Houdingen waarin de voeten niet op de grond horen te staan, en hoe dik de zolen zijn vergeleken met een gymschoen.
const LUCHT = new Set(['spring', 'hang', 'fladder', 'zweefski', 'lig', 'zit', 'kaart', 'stuur', 'fiets', 'roei']), ZOOL = { klompen: -0.0095, hakken: -0.0105, sloffen: -0.0125, cowboy: -0.0015, schaatsen: -0.0015, bloot: -0.0015 }, LIJF_Y = 0.52;
const [_rv, _rp, _re, _rh, _ry, _ro, _rz, _rx] = Array.from({ length: 8 }, () => new THREE.Vector3()), _rm = new THREE.Matrix4();
const GEWRICHTEN = ['lijf', 'romp', 'hoofd', 'aL', 'aR', 'eL', 'eR', 'bL', 'bR', 'kL', 'kR'];

// ---------------------------------------------------------------- het lijf
// Dezelfde speler staat in elke scène weer op. Daarom wordt zijn lijf maar één keer gemaakt en daarna gedeeld: één mesh met gewrichten, plus de paar
// onderdelen met een eigen materiaal (opdruk van de trui, brillenglas, lampjes). Wat lang niet gebruikt is gaat weg.
const BOTTEN = [...GEWRICHTEN, 'hL', 'hR'], LIJVEN = new Map(); let maxLijven = 40;
export const bewaarLijven = (n) => { maxLijven = n; };
function lijfVan(d) {
  const sleutel = JSON.stringify([DETAIL.grof, { ...d, obj: 0 }]); let L = LIJVEN.get(sleutel); if (L) LIJVEN.delete(sleutel); else L = maakLijf(d); LIJVEN.set(sleutel, L); L.nu++;
  if (LIJVEN.size > maxLijven) for (const [k, q] of LIJVEN) { if (LIJVEN.size <= maxLijven) break; if (q.nu) continue; LIJVEN.delete(k); q.huid.dispose(); for (const { m } of q.los) { m.geometry.dispose(); if (m.material.userData.eigen) { m.material.map?.dispose(); m.material.dispose(); } } }
  return L;
}
function maakLijf(d) {
  const vrouw = d.g === 'v', dik = d.dik || 0, huid = d.huidKleur || HUID[d.huid], hk = HAARKLEUR[d.haarkleur], tk = STOFKLEUR[d.topkleur], bk = STOFKLEUR[d.broekkleur], top = TOPS[d.top], br = BROEKEN[d.broek](bk), topKleur = top.mouwKleur ? top.mouwKleur() : tk, laars = LAARS.has(d.schoen), vast = [], los = [];
  const bij = (naam, o) => { for (const m of o.isMesh ? [o] : o.children) { if (m.material === MAT.mat) vast.push({ bot: BOTTEN.indexOf(naam), g: m.geometry }); else { m.geometry.userData.gedeeld = true; if (!m.material.userData.gedeeld) { m.material.userData.gedeeld = m.material.userData.eigen = true; if (m.material.map) m.material.map.userData.gedeeld = true; } los.push({ naam, m }); } } };
  bij('lijf', bouw((b) => heupen(b, br, d, top, tk)));
  bij('romp', maakRomp(d, top, tk, huid)); if (d.piercing) bij('romp', bouw((b) => { for (const s of [-1, 1]) { b.ring(0.024, 0.008, KLEUR.goud, { x: s * 0.075, y: 0.285, z: 0.168, laag: 'metaal' }); b.bol(0.012, KLEUR.goud, { x: s * 0.075, y: 0.262, z: 0.172, laag: 'metaal' }); } }));
  bij('romp', bouw((b) => { b.tap(0.07, 0.082, 0.1, huid, { y: 0.48, stof: 'huid' }); if (top.extra) top.extra(b, tk); if (top.boord) boord(b, tint(topKleur, -0.12), dik); if (top.mouw === 'geen' && vrouw && d.top !== 'bikini') b.ring(0.088, 0.012, tk, { y: 0.462, rx: P / 2 }); }));
  // armen en benen: de gewrichten zijn bollen met dezelfde dikte als de ledematen, zodat een knie of elleboog altijd rond blijft
  for (const [n, k] of [['L', 1], ['R', -1]]) {
    bij('a' + n, zachteNaad(bouw((b) => bovenarm(b, top, topKleur, huid, k)), -0.19, -0.06, -0.09)); bij('e' + n, zachteNaad(bouw((b) => onderarm(b, top, topKleur, huid, tk, k)), 0, -0.13, 0.09)); bij('h' + n, bouw((b) => hand(b, huid, k)));
    bij('b' + n, bouw((b) => bovenbeen(b, br, huid, k)));
    bij('k' + n, bouw((b) => { onderbeen(b, br, huid, k, laars); if (!br.onder && ['sneakers', 'net'].includes(d.schoen)) b.draai([[0.045, -0.185], [0.053, -0.183], [0.0555, -0.14], [0.052, -0.128], [0.044, -0.128]], '#fff', { seg: 18, stof: 'stof' }); schoen(b, d.schoen, d.schoen === 'sneakers' ? STOFKLEUR[(d.topkleur + 3) % STOFKLEUR.length] : bk, huid, k); }));
  }
  bij('hoofd', bouw((b) => { hoofd(b, d, huid); haar(b, d.haar, hk, DEKT_HAAR.has(d.hoed)); hoed(ruimer(b, d.haar, d.hoed), d.hoed, d.helmkleur || tk); baard(b, d, hk, huid); }));
  const g = voegSamen(vast); g.userData.gedeeld = true; return { huid: g, los, nu: 0 };
}

// ---------------------------------------------------------------- het poppetje zelf

const NUL = [0, 0, 0];
export class Poppetje {
  constructor(data, o = {}) {
    this.o = o; this.obj = new THREE.Group(); this.obj.userData.levend = true; this.data = null;
    this.t = Math.random() * 10; this.snelheid = 0; this.stap = 0; this.stuur = 0;
    this.pose = 'staan'; this.poseTijd = 0; this.emoteNu = null; this.emoteTot = 0; this.emoteTijd = 0;
    this.stemming = null; this.praatNiveau = 0; this.praat = false; this.knipper = 1 + Math.random() * 3; this.actie = 0;
    this.gezichtStaat = ''; this.gewicht = new Gewicht(); this.lap = null;
    this.stel(data);
  }

  stel(data) {
    const oud = this.binnen;
    this.data = data;
    this.obj.children.slice().forEach((c) => ruimOp(c));
    if (oud) this.gezichtTex?.dispose();
    const g = {}, d = data, vrouw = d.g === 'v';
    const dik = d.dik || 0, huid = d.huidKleur || HUID[d.huid], hk = HAARKLEUR[d.haarkleur], vorig = this.lichaam, vorm = this.lichaam = lijfVan(d); if (vorig) vorig.nu--;
    const G = (naam, ouder, x = 0, y = 0, z = 0) => { const n = new THREE.Group(); n.position.set(x, y, z); g[naam] = n; if (ouder) ouder.add(n); return n; };

    this.binnen = G('wortel', this.obj);
    const lijf = G('lijf', g.wortel, 0, LIJF_Y, 0), romp = G('romp', lijf, 0, 0, 0), sx = (vrouw ? 0.195 : 0.232) * (1 + dik * 0.2), sy = vrouw ? 0.375 : 0.395; this.schoen = d.schoen;
    for (const [n, k] of [['L', 1], ['R', -1]]) { const a = G('a' + n, romp, k * sx, sy, 0), e = G('e' + n, a, 0, -0.19, 0); G('h' + n, e, 0, -0.2, 0); G('k' + n, G('b' + n, lijf, k * 0.098, -0.03, 0), 0, -0.215, 0); }
    const hf = G('hoofd', romp, 0, 0.485, 0);
    for (const { naam, m } of vorm.los) { const q = new THREE.Mesh(m.geometry, m.material); q.castShadow = m.castShadow; q.receiveShadow = m.receiveShadow; q.renderOrder = m.renderOrder; g[naam].add(q); }
    this.huid = gewrichtMesh(vorm.huid, BOTTEN.map((n) => g[n])); this.obj.add(this.huid);
    this.gezichtDoek = doek(256, 256); this.gezichtTex = textuur(this.gezichtDoek); this.gezichtTex.generateMipmaps = true;
    const gm = new THREE.Mesh(gezichtGeo(), new THREE.MeshStandardMaterial({ map: this.gezichtTex, transparent: true, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -1 })); gm.position.y = HY; gm.renderOrder = 1; hf.add(gm);
    this.gezichtInfo = { henna: d.henna, gezicht: d.gezicht, baard: d.baard, makeup: d.makeup, g: d.g, huid: css(huid), huidDonker: css(tint(huid, -0.5)), haarTint: css(tint(hk, d.haarkleur > 5 ? -0.15 : -0.05)) };
    this.gezichtStaat = '';

    // extra object
    const oi = objectInfo(d.obj); this.object = oi; this.vriend = null; this.fiets = null; this.handding = null; this.schlager = null; this.leen = null; this.eigenDing = null; this.handId = oi.id;
    if (oi.soort === 'hand' && HANDDING[oi.id]) { const hd = bouw(HANDDING[oi.id]); hd.position.set(0, -0.01, 0.03); this.handding = hd; g.hR.add(hd); }
    if (oi.soort === 'vriend') { const v = VRIEND[oi.id](); v.userData.basis = v.scale.x; const houder = new THREE.Group(), R = Math.min(1, (this.o.ruimte ?? 2) / 1.7); houder.position.set(-0.68 * (0.35 + 0.65 * R), 0, R < 0.95 ? -0.42 : -0.05); houder.scale.setScalar(0.72 + 0.28 * R); houder.add(v); this.vriend = v; this.vriendHouder = houder; this.obj.add(houder); const s = vlekSchaduw(0.3); houder.add(s); }
    if (oi.soort === 'rijd') { this.fiets = fatbike(); this.obj.add(this.fiets); }
    if (this.o.schaduw !== false) this.obj.add(this.vlek = vlekSchaduw(0.42));

    this.g = g; this.nu = {}; for (const n of GEWRICHTEN) this.nu[n] = [0, 0, 0]; this.nu.x = this.nu.y = this.nu.z = this.nu.ry = 0;
    this.hasUpdate = true; this.update(0, true);
  }

  emote(id, duur = 4) { if (!Object.hasOwn(DANS, id)) return; this.emoteNu = id; this.emoteTijd = 0; this.emoteTot = duur; }
  stopEmote() { this.emoteNu = null; }
  zet(pose) { if (this.pose !== pose) { this.pose = pose; this.poseTijd = 0; } }
  // Natuurkunde (zie lappenpop.js). stoot: even uit balans. klap: valt om als een lappenpop en krabbelt zelf weer op. sta: meteen weer gewoon.
  stoot(dx, dz, kracht) { this.gewicht.stoot(dx, dz, kracht); return this; }
  klap(o) { if (!this.obj.parent) return this; this.stopEmote(); this.lap = new Lappenpop(this, o); return this; }
  tuimel(o = {}) { if (this.ligt) { this.lap.o.val = true; this.lap.grond = -1e6; } else this.klap({ vy: 1.5, draai: 5, ...o, val: true }); return this; }   // van de rand af: blijft tuimelen tot sta()
  opnieuw(x, y, z) { this.sta(); this.stemming = null; this.pose = 'staan'; this.obj.position.set(x, y, z); this.update(1e-4, true); return this; }   // meteen op een nieuwe plek, zonder dat je nog één beeld de oude houding ziet
  sta() { this.lap = null; this.gewicht.leeg(); return this; }
  get ligt() { return this.lap?.fase === 'los'; }
  doeActie(duur = 1) { this.actie = duur; }

  update(dt, meteen = false) {
    this.t += dt; this.poseTijd += dt; if (this.actie > 0) this.actie -= dt;
    const v = this.snelheid; this.stap += dt * (4 + klem(v, 0, 3) * 5.2);
    if (this.emoteNu) { this.emoteTijd += dt; if (this.emoteTijd > this.emoteTot || v > 0.2) this.emoteNu = null; }
    const p = { x: 0, y: 0, z: 0, ry: 0 };
    let opFiets = false;
    if (this.lap) { if (this.lap.fase === 'op' && this.lap.t < 0.34) HOUDING.hurk(p); else HOUDING.staan(p, this.t, this); }
    else if (this.emoteNu) { DANS[this.emoteNu](p, this.opMaat === undefined ? this.emoteTijd : this.opMaat * (OP_MAAT[this.emoteNu] || 0.5), this); }
    else if (this.pose !== 'staan') HOUDING[this.pose](p, this.t, this);
    else if (this.fiets && !this.o.geenFiets && !this.krap) { HOUDING.fiets(p, this.t, this); opFiets = true; if (v < 0.1) { p.bL = [-0.75, 0, 0.42]; p.kL = [0.35, 0, 0]; } }
    else if (v > 0.1) HOUDING.lopen(p, this.t, this); else HOUDING.staan(p, this.t, this);
    if (this.handding) {
      const toon = !this.emoteNu && ['staan', 'balen', 'juich'].includes(this.pose); this.handding.visible = toon;
      if (toon && this.pose === 'staan') { const drink = this.actie > 0; p.aR = drink ? [-1.0, 0, 0.3] : [-0.4, 0, -0.14]; p.eR = drink ? [-1.75, 0, 0] : [-1.15, 0, 0]; }
      this.g.hR.rotation.x = toon ? -((p.aR?.[0] || 0) + (p.eR?.[0] || 0)) + (this.actie > 0 && ['wijn', 'bier', 'cola', 'eierbal'].includes(this.handId) ? -0.95 : 0) : 0;
    }
    if (this.emoteNu === 'schlager') { if (!this.schlager) { this.schlager = maakSchlagerVlag(); this.g.hR.add(this.schlager); this.schlager.rotation.x = 2.75; this.schlager.position.y = 0.0; } this.schlager.visible = true; this.schlager.wapper(this.t * 1.6); } else if (this.schlager) this.schlager.visible = false;

    if (!this.lap) this.gewicht.update(this, dt, p);
    // soepel naar de nieuwe houding
    const f = meteen ? 1 : 1 - Math.exp(-dt * (p.hard ? 26 : 15)), nu = this.nu, g = this.g;
    for (const n of GEWRICHTEN) { const d = p[n] || NUL, h = nu[n]; h[0] += (d[0] - h[0]) * f; h[1] += (d[1] - h[1]) * f; h[2] += (d[2] - h[2]) * f; g[n].rotation.set(h[0], h[1], h[2]); }
    nu.x += (p.x - nu.x) * f; nu.y += (p.y - nu.y) * f; nu.z += (p.z - nu.z) * f;
    if (p.ry) nu.ry = p.ry; else { nu.ry %= TAU; if (nu.ry > P) nu.ry -= TAU; nu.ry += -nu.ry * f; }
    const W = this.gewicht; this.adem = (this.adem || 0) + ((p.adem || 0) - (this.adem || 0)) * f; g.romp.scale.y = 1 + this.adem * 0.009; g.wortel.position.set(nu.x, nu.y + this.zetNeer(f), nu.z); if (this.lap) g.wortel.rotation.set(0, nu.ry, 0); else g.wortel.rotation.set(W.pitch * C(nu.ry) - W.roll * S(nu.ry), nu.ry, W.roll * C(nu.ry) + W.pitch * S(nu.ry), 'YXZ'); if (this.lap && !this.lap.na(dt)) this.sta(); { const B = this.huid.boundingSphere; if (this.lap) { B.center.copy(g.wortel.position).y += 0.85; B.radius = 2.4; } else if (B.radius > 2) { B.center.set(0, 0.85, 0); B.radius = 1.5; } } if (this.vlek) { const l = this.lap?.fase === 'los'; this.vlek.position.x = l ? g.wortel.position.x + (this._vx || 0) : 0; this.vlek.position.z = l ? g.wortel.position.z + (this._vz || 0) : 0; }
    if (this.fiets) { this.fiets.visible = opFiets || !!this.emoteNu; this.fiets.position.x = opFiets ? 0 : -0.75; this.fiets.rotation.z = this.lap ? 1.35 : opFiets ? 0 : 0.18; this.fiets.update(dt, opFiets ? v : 0); if (this.o.geenFiets) this.fiets.visible = false; }
    // Staat hij in een drukke groep, dan gaat zijn huisdier of fiets even weg, zodat niets door elkaar steekt.
    this.krapF = (this.krapF || 0) + ((this.krap && !this.emoteNu ? 1 : 0) - (this.krapF || 0)) * (meteen ? 1 : 1 - Math.exp(-dt * 9)); const kr = this.krapF; if (kr > 0.01 || this._kr) { this._kr = kr > 0.01; if (this.vriendHouder) { this.vriendHouder.visible = kr < 0.95; this.vriendHouder.scale.setScalar((0.72 + 0.28 * Math.min(1, (this.o.ruimte ?? 2) / 1.7)) * Math.max(0.01, 1 - kr)); } if (this.fiets && !opFiets) this.fiets.visible = this.fiets.visible && kr < 0.6; }
    if (this.vriend) { this.vriend.position.y = 0; this.vriend.update(this.t, v, this.actie); if (this.emoteNu) { this.vriend.rotation.y = Math.sin(this.t * 3) * 0.6; this.vriend.position.y += Math.abs(S(this.t * 6.3)) * 0.12; } else this.vriend.rotation.y *= 0.9; }

    // gezicht
    this.knipper -= dt; let dicht = false; if (this.knipper < 0) { dicht = this.knipper > -0.12; if (!dicht) this.knipper = 1.5 + Math.random() * 4; }
    this.praatNiveau = this.praat ? Math.round((0.5 + 0.5 * S(this.t * 21) * S(this.t * 7.3)) * 4) / 4 : 0;
    const stemming = this.stemming || (this.lap ? 'verbaasd' : null) || (this.emoteNu === 'juich' || this.pose === 'juich' ? 'lachen' : this.pose === 'balen' ? 'sip' : null);
    const staat = `${dicht}|${this.praatNiveau}|${stemming}`;
    if (staat !== this.gezichtStaat) { this.gezichtStaat = staat; tekenGezicht(this.gezichtDoek.getContext('2d'), 256, this.gezichtInfo, { dicht, praat: this.praatNiveau, stemming }); this.gezichtTex.needsUpdate = true; }
  }

  // De voeten precies op de grond, in elke houding. We rekenen uit hoe laag de onderkant van de schoenen komt en schuiven het hele lijf daarnaar.
  zetNeer(f) {
    const nu = this.nu, W = this.gewicht, lap = this.lap && this.lap.fase !== 'op', dans = this.emoteNu || this.pose === 'juich', loopt = this.snelheid > 0.1, los = lap || LUCHT.has(this.pose) || (this.fiets?.visible && !this.o.geenFiets && !this.krap && !dans && this.pose === 'staan' && !this.lap);
    this.vast = (this.vast ?? 1) + ((los ? 0 : 1) - (this.vast ?? 1)) * f; if (this.vast < 0.01) return 0; let laag = 9; const sp = lap ? 0 : S(W.pitch), sr = lap ? 0 : S(W.roll);
    for (const k of [1, -1]) { const b = nu[k > 0 ? 'bL' : 'bR'], q = nu[k > 0 ? 'kL' : 'kR'], ck = C(q[0]), sk = S(q[0]), cx = C(b[0]), sx = S(b[0]), cz = C(b[2]); for (const z of [-0.075, 0.155]) { const y1 = (ck * -0.265 - sk * z - 0.215) * cz, z1 = sk * -0.265 + ck * z, y = cx * y1 - sx * z1, zz = sx * y1 + cx * z1; laag = Math.min(laag, y - zz * sp + k * 0.098 * sr); } }
    const raw = LIJF_Y - 0.03 + laag + nu.y + (ZOOL[this.schoen] || 0) - 0.003; return this.vast * (raw < 0 ? -raw : dans ? 0 : loopt ? -raw * 0.6 : -raw);
  }
  // Hoeveel plek is er naast dit poppetje? Bij weinig plek schuift een vriendje naar achteren en wordt hij iets kleiner.
  plekNaast(r) { this.o.ruimte = r; if (this.vriendHouder) { const R = Math.min(1, r / 1.7); this.vriendHouder.position.set(-0.68 * (0.35 + 0.65 * R), 0, R < 0.95 ? -0.42 : -0.05); this.vriendHouder.scale.setScalar(0.72 + 0.28 * R); } return this; }
  // Tijdelijk iets anders vasthouden (drankje, sneeuwbal). Zonder naam: het eigen object terug.
  pak(naam) {
    if (this.leen) { ruimOp(this.leen); this.leen = null; this.handding = this.eigenDing; }
    this.handId = this.object.id; if (!naam) { if (this.handding) this.handding.visible = true; return; }
    this.eigenDing = this.handding; if (this.handding) this.handding.visible = false; this.leen = bouw(HANDDING[naam]); this.leen.position.set(0, -0.01, 0.03); this.g.hR.add(this.leen); this.handding = this.leen; this.handId = naam;
  }

  // Een hand precies naar een punt in de wereld brengen (na update): schouder en elleboog worden uitgerekend. Geeft terug hoe ver de hand tekortkomt.
  // Een vrij hangende elleboog wijst naar beneden en iets naar buiten; met uit draai je hem verder.
  reik(kant, doel, uit = 0.35) {
    const g = this.g, a = g['a' + kant], e = g['e' + kant], k = kant === 'L' ? 1 : -1, A1 = 0.19, A2 = 0.235; this.obj.updateWorldMatrix(true, false); g.romp.updateWorldMatrix(true, false); const v = _rv.copy(doel); g.romp.worldToLocal(v).sub(a.position); const D = klem(v.length(), 0.09, A1 + A2 - 0.002), over = Math.max(0, v.length() - (A1 + A2)); v.normalize();
    // de elleboog ligt op een cirkel om de lijn schouder-hand: kies het punt dat het dichtst bij 'omlaag en naar buiten' ligt
    const c = klem((A1 * A1 + D * D - A2 * A2) / (2 * A1 * D), -1, 1), s = Math.sqrt(1 - c * c), pool = _rp.set(k * uit, -1, -0.25), q = pool.dot(v); pool.addScaledVector(v, -q); if (pool.lengthSq() < 1e-6) pool.set(k, 0, 0); pool.normalize();
    const el = _re.copy(v).multiplyScalar(A1 * c).addScaledVector(pool, A1 * s), hand = _rh.copy(v).multiplyScalar(D);
    // bovenarm: -y langs schouder-elleboog; de onderarm buigt om de x-as naar voren (+z)
    const y = _ry.copy(el).multiplyScalar(-1 / A1), onder = _ro.subVectors(hand, el).normalize(), z = _rz.copy(onder).addScaledVector(y, -onder.dot(y)); if (z.lengthSq() < 1e-6) z.set(0, 0, 1).addScaledVector(y, -y.z); z.normalize(); const x = _rx.crossVectors(y, z); a.quaternion.setFromRotationMatrix(_rm.makeBasis(x, y, z)); e.rotation.set(-Math.acos(klem(-onder.dot(y), -1, 1)), 0, 0); return over;
  }

  // Wereldpositie van een hand of het hoofd, voor effecten.
  plek(naam, v = new THREE.Vector3()) { (this.g[naam] || this.g.hR).getWorldPosition(v); if (naam === 'hoofd') v.y += HY; return v; }
  // Onderdelen van het lijf even niet tekenen (lijst met gewrichten, of niets om alles weer te laten zien).
  verberg(lijst) { this.huid.skeleton.weg = lijst ? BOTTEN.map((n) => lijst.includes(n)) : null; }
  weg() { ruimOp(this.obj); this.gezichtTex?.dispose(); if (this.lichaam) { this.lichaam.nu--; this.lichaam = null; } }
}
