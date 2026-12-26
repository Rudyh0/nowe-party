// De slotshow: zodra de winnaar bekend is loopt er één nummer van 31 seconden, en alles gaat op de maat daarvan.
// 0 s opbouw met de winnaar en de eindstand, 9,7 s de eerste klap, 18,7 s adempauze (Douwe zit aan een vuurpijl vast), 20,4 s de tweede klap, en dan naar zwart.
// De klok is het geluid zelf, dus een haperend beeld loopt nooit uit de pas. Het eigen nummer (gereedschap/geluid/slotnummer.py) heeft precies dezelfde indeling.
import { THREE, kies, tussen, klem, lampUniform } from '../gedeeld/hulp.js';
import { geluid } from './geluid.js';
import { ui } from './ui.js';
import { letterPunten, kroonPunten } from './vuurwerk.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), VAN = 0.389, TEL = 2 / 3, op = (q) => VAN + q * TEL;   // 90 tellen per minuut
const KLAP = op(14), DONKER = op(13.5), RUST = 18.73, KLAP2 = op(30), KNAL = op(32), GORDIJN = 29.05, SLAG = op(45), EIND = 31.05;
const GOUD = ['#ffc53d', '#fff2b8'], ROOD = ['#ff3d4f', '#ffd0d6'], BLAUW = ['#4f9bff', '#d5efff'], GROEN = ['#4dff8a', '#e6ffd0'], ROZE = ['#ff7ac0', '#ffd6ec'], PAARS = ['#b48aff', '#f0e2ff'], WIT = ['#ffffff', '#cfe8ff'], ORANJE = ['#ff8a24', '#ffe08a'], REGENBOOG = [ROOD, ORANJE, GOUD, GROEN, BLAUW, PAARS, ROZE, WIT];
const zacht = (f) => f * f * (3 - 2 * f);

export class Slotshow {
  // P: het podium, rij: [{ s, nr, punten, bonus }] van hoog naar laag, lied: uit geluid.slotnummer(), echt: false als het beeld met de hand vooruit gezet wordt
  constructor({ P, klok, rij, lied, echt = true, tril = null }) {
    this.P = P; this.klok = klok; this.rij = rij; this.lied = lied; this.echt = echt; this.tril = tril; this.t = 0; this.stil = 0; this.hoor = null; this.plan = []; this.shots = []; this.dans = 'juich'; this.kracht = 0.25;
    this.winnaars = rij.filter((e) => e.nr === 1); this.dicht = new Promise((ok) => { this._dicht = ok; }); this.klaar = new Promise((ok) => { this._klaar = ok; }); this.draaiboek(); this.camera(); this.plan.sort((a, b) => a.t - b.t);
  }
  bij(t, f, vluchtig = false) { this.plan.push({ t, f, vluchtig }); }   // vluchtig: overslaan als het moment al voorbij is
  // Een vuurpijl die precies op t openspat
  raket(t, o) { const d = o.d ?? tussen(0.75, 0.95), dx = tussen(-1.2, 1.2), vuur = this.P.vuur; this.bij(t - d, (nu) => vuur.stijg({ ...o, z: o.z ?? -18, dx, duur: Math.max(0.2, t - nu) }), true); this.bij(t, () => { vuur.knal({ z: -18, maat: 1.15, stil: !o.v, ...o }); }, true); }
  paar(t, x, y, soort, kleur, o = {}) { for (const k of [-1, 1]) this.raket(t, { x: k * x, y, soort, kleur, ...o, v: k > 0 ? o.v : 0 }); }
  fonteinen(t, hoog = 13, o = {}) { this.bij(t, () => { for (let i = -2; i <= 2; i++) this.P.vuur.fontein({ x: i * 2.2, y: 0.1, z: -4.1, hoog: hoog * (1 - Math.abs(i) * 0.09), schuin: i * 0.05, ...o }); }, true); }

  // Achtergrond op iedere halve tel, wat verder weg en overal verspreid. vrij: zo ver blijft het midden leeg (voor een naam of de kroon)
  muur(van, tot, vrij = 0, dicht = 2) { let k = 1; for (let q = van + 0.5; q < tot; q += 0.5) for (let i = 0; i < dicht; i++) { k = -k; this.raket(op(q), { x: k * tussen(Math.max(vrij, 2), vrij ? 25 : 23), y: tussen(16, 27), z: tussen(-31, -25), soort: kies(['bol', 'bol', 'palm', 'dubbel', 'knetter', 'wilg']), kleur: kies(REGENBOOG), maat: tussen(1.0, 1.35), d: 0.65 }); } }

  draaiboek() {
    const P = this.P, W = this.winnaars, namen = W.map((e) => e.s.naam), b = (t, f) => this.bij(t, f);
    // de winnaar in beeld, dan de eindstand
    b(0.05, () => ui.slotTitel(W)); b(op(3.4), () => ui.slotTitel(null)); b(op(3.8), () => ui.slotStand(this.rij)); b(op(12), () => ui.slotStand(null));
    b(0, () => this.groep('juich')); b(op(6), () => { this.groep('schouders'); this.kracht = 0.45; }); b(op(10), () => this.groep('stuiter'));
    for (let q = 6.5; q < 12; q++) this.fonteinen(op(q), 7 + (q - 6) * 0.7, { n: 14 });
    for (let i = 0; i < 6; i++) this.bij(op(12 + i * 0.25), () => P.vuur.fontein({ x: (i % 2 ? 1 : -1) * (5.2 - i * 0.8), y: 0.1, z: -4.1, hoog: 9 + i, n: 16 }), true);
    b(DONKER, () => { ui.donker(0.94); this.groep(null); });
    // eerste klap
    b(KLAP, () => { ui.donker(0); ui.flits(0.4); this.kracht = 1; this.groep('juich'); P.schud = 0.22; this.confetti(); this.tril?.([70, 60, 160]); });
    for (let i = -3; i <= 3; i++) this.raket(KLAP, { x: i * 6.2, y: 20.5 - Math.abs(i) * 1.5, soort: ['bol', 'palm', 'dubbel', 'bol'][Math.abs(i)], kleur: [GOUD, ROOD, WIT, BLAUW][Math.abs(i)], maat: 1.4, v: i ? 0 : 0.8 }); this.muur(14, 18); this.muur(18, 22); this.muur(22, 26, 13); this.muur(26, 27);
    this.paar(op(15), 12, 17, 'ring', ROZE); this.paar(op(16), 16.5, 15, 'palm', GOUD, { v: 0.35 }); this.paar(op(17), 9.5, 19, 'bol', GROEN); this.raket(op(17), { x: 0, y: 21, soort: 'dubbel', kleur: BLAUW });
    for (let i = 0; i < 8; i++) this.raket(op(18 + i * 0.5), { x: -17.5 + i * 5, y: 16 + Math.sin(i * 0.9) * 2.4, soort: 'bol', kleur: REGENBOOG[i], maat: 0.95, v: i ? 0 : 0.4, d: 0.7 });
    b(op(18), () => this.groep('stuiter')); b(op(22), () => this.groep('heupen')); b(op(26), () => this.groep('juich'));
    // de naam van de winnaar in de lucht
    const punten = namen.length > 3 ? [['NoWe', 21, 7.5]] : namen.map((n, i) => [n, 21.5 + (namen.length - 1) * 2.6 - i * 4.6, namen.length > 1 ? 3.9 : 7.5]); this.letters = punten.map(([n, y, h]) => ({ y, p: letterPunten(n, 28, h, Math.round(820 / punten.length)) }));
    for (const [i, l] of this.letters.entries()) this.raket(op(22), { x: 0, y: l.y, z: -18, soort: 'vorm', punten: l.p, kleuren: ['#ffd23f', '#ffd23f', '#fff0a8'], kleur: GOUD, korrels: 0.74, v: i ? 0 : 0.6 });
    this.paar(op(23), 18.5, 15, 'ring', BLAUW); this.paar(op(24), 17, 13.5, 'ster', GOUD, { v: 0.3 }); this.paar(op(25), 18.5, 15, 'hart', ROOD, { maat: 0.9 });
    this.paar(op(26), 11, 17, 'knetter', WIT, { v: 0.35 }); for (const x of [-13, 0, 13]) this.raket(op(27), { x, y: 21 - Math.abs(x) * 0.12, soort: 'wilg', kleur: GOUD, maat: 1.3, v: x ? 0 : 0.4 });
    for (let q = 14; q < 27; q += 1) this.fonteinen(op(q + 0.5), q % 4 === 1 ? 15 : 12, { n: 18, kleur: kies([['#ffd86a', '#fff6d0'], ['#ff9ad0', '#fff'], ['#8fd6ff', '#fff']]) });
    // adempauze: Douwe zit vast aan een vuurpijl
    b(RUST, () => { this.kracht = 0.15; ui.donker(0.16); P.douweVast(true); this.groep('zwaai'); }); for (let i = 0; i < 9; i++) this.bij(RUST + 0.15 + i * 0.16, () => P.lont());
    // tweede klap: daar gaat hij
    b(KLAP2, () => { ui.donker(0); this.kracht = 1; this.groep('juich'); P.schud = 0.3; P.douweWeg(KNAL - KLAP2, () => this.t - KLAP2); this.confetti(); geluid.fx('zwiep', { v: 0.8 }); this.tril?.([60, 40, 60, 40, 200]); });
    this.fonteinen(KLAP2, 14, { n: 26 }); this.fonteinen(op(30.5), 16, { n: 26 }); this.fonteinen(op(31.5), 14, { n: 20 });
    this.bij(KNAL, () => { const u = P.vuur; u.knal({ x: 0, y: 22, z: -16, soort: 'bol', kleur: ['#2f6bff', '#8fb8ff'], maat: 2.1, v: 0.9 }); u.knal({ x: 0, y: 22, z: -16, soort: 'bol', kleur: WIT, maat: 1.1, stil: true }); for (const [x, y] of [[-9, 25], [9, 25], [-9, 18], [9, 18]]) u.knal({ x, y, z: -16, soort: 'hart', maat: 0.55, kleur: ROOD, stil: true }); P.schud = 0.25; });
    this.muur(32.5, 34, 12); this.muur(34, 38); this.muur(38, 42, 10); this.muur(42, 45, 0, 3); this.paar(op(33), 14, 17, 'palm', GOUD, { v: 0.3 }); b(op(34), () => this.groep('stuiter')); b(op(38), () => this.groep('juich'));
    for (let i = 0; i < 8; i++) this.paar(op(34 + i * 0.5), i < 4 ? 19 - i * 4.4 : 5.8 + (i - 4) * 4.4, 16 + (i % 2) * 2.5, i % 2 ? 'bol' : 'ring', REGENBOOG[(i * 3) % 8], { maat: 0.9, v: i % 4 ? 0 : 0.35, d: 0.7 });
    this.raket(op(38), { x: 0, y: 21.5, soort: 'vorm', punten: kroonPunten(1.05), kleuren: ['#ffd23f', '#fff2b8'], kleur: GOUD, korrels: 0.8, v: 0.6 }); this.paar(op(39), 16, 16, 'ring', PAARS); this.paar(op(40), 13, 18, 'bol', ROOD, { v: 0.3 }); this.paar(op(41), 17.5, 15.5, 'palm', GROEN);
    for (let i = -3; i <= 3; i++) this.raket(op(42), { x: i * 6.4, y: 21 - Math.abs(i) * 1.2, soort: i % 2 ? 'dubbel' : 'wilg', kleur: i % 2 ? WIT : GOUD, maat: 1.35, v: i ? 0 : 0.8 });
    this.paar(op(43), 10, 19, 'bol', GOUD); this.paar(op(44), 15, 17, 'wilg', GOUD);
    for (let q = 32; q < 42; q += 1) this.fonteinen(op(q + 0.5), q % 4 === 1 ? 15 : 12, { n: 18, kleur: kies([['#ffd86a', '#fff6d0'], ['#ff9ad0', '#fff'], ['#8fd6ff', '#fff']]) });
    // gordijnen dicht, beeld naar zwart en op het laatst het geluid
    b(GORDIJN, () => this._dicht()); b(29.7, () => this.bron?.uit(EIND - 29.75)); b(EIND, () => { ui.donker(1); this._klaar(); });
  }
  confetti() { const P = this.P; for (const [i, k] of [-1, 1].entries()) P.deeltjes.spuit({ pos: P.mond[i], n: 130, snel: 10, op: 10, vx: -k * 5, spreid: 0.55, maat: 0.32, leven: 4 }); }
  // Iedereen dezelfde dans, tot iemand op zijn telefoon zelf iets kiest: dan doet die zijn eigen ding, ook op de maat.
  groep(id) { this.dans = id; for (const p of this.P.pop.values()) if (p.samen) { p.emoteNu = null; p.samen = false; } }

  camera() {
    const s = (t, p0, k0, p1 = p0, k1 = k0, f = null) => this.shots.push({ t, lucht: k1[1] > 7, p0: V(...p0), k0: V(...k0), p1: V(...p1), k1: V(...k1), f }), w = this.winnaars.length > 1 ? 1.5 : 0;
    s(0, [2.6, 3.4, 8.2 + w], [0.2, 2.95, -1], [1.0, 3.6, 6.8 + w], [0, 3.1, -1]);                       // de winnaar
    s(op(3.6), [-1.6, 4.4, 20.5], [-4.9, 4.5, -3], [-1.2, 5.4, 18.6], [-4.6, 4.8, -3]);                 // breed, met ruimte voor de eindstand
    s(op(12), [0, 4.6, 12.5], [0, 4.2, -1], [0, 4.1, 5.2 + w], [0, 4.1, -1]);                            // snel naar voren tijdens de roffel
    s(KLAP, [0, 3.3, 23.4], [0, 9.6, -4], [0, 3.9, 25.4], [0, 9.9, -4]);                                // de lucht barst open
    s(op(18), [-10.6, 1.5, 16.4], [1.2, 8.7, -8], [-6.4, 1.8, 17.6], [0.6, 8.9, -8]);                    // laag langs de dansers
    s(op(22), [0, 3.4, 25], [0, 11.4, -5], [0, 3.6, 25.2], [0, 11.4, -5]);                              // de naam
    s(op(26), [-2.2, 3.1, 5.2 + w], [0, 4.3, -1], [-0.9, 3.3, 4.8 + w], [0, 4.3, -1]);                  // de winnaar danst
    s(RUST, [3.0, 1.7, 14.4], [0.2, 2.1, 7.4], [2.1, 1.5, 13.2], [0, 2.1, 7.4]);                        // Douwe
    s(KLAP2, [2.1, 1.3, 14.4], [0, 2.1, 7.4], [1.2, 1.2, 15.4], [0, 14.5, -14], (S, u, k) => { const r = S.P.raketman, d = S.t < KNAL ? V(r.position.x, r.position.y + 2.1, r.position.z) : null; k.copy(d || V(0, 23, -16)); const g = klem((S.t - KNAL) / 0.9, 0, 1); if (!d) k.lerp(V(0, 19.5, -16), zacht(g)); });
    s(op(34), [12.5, 5.6, 19.5], [-0.8, 9.0, -6], [7.6, 5.0, 21.4], [-0.4, 9.4, -6]);                     // van opzij over het plein
    s(op(38), [0, 3.6, 23.4], [0, 10.6, -4], [0, 4.6, 26], [0, 10.0, -4]);                              // de kroon, en langzaam weg
    this.shots.forEach((x, i) => { x.tot = this.shots[i + 1]?.t ?? EIND; });
  }

  // ---------------------------------------------------------------- lopen
  begin() {
    const P = this.P; P.camSoepel = 0; P.show = this; if (this.echt && this.lied) this.bron = geluid.speelLied(this.lied); for (const p of P.pop.values()) p.opMaat = 0;
    this.klok.elk((dt) => { this.tik(dt); return this.t >= EIND; }).catch((e) => { console.error(e); }).finally(() => { this._dicht(); this._klaar(); });
  }
  tik(dt) {
    const a = this.bron?.tijd() ?? null; if (a === null) this.t += dt; else if (a !== this.hoor) { this.hoor = a; this.stil = 0; this.t = Math.max(this.t, a); } else if ((this.stil += dt) > 0.4) this.t += dt;   // valt het geluid weg, dan loopt het beeld gewoon door
    const t = this.t, P = this.P; while (this.plan.length && this.plan[0].t <= t) { const e = this.plan.shift(); if (!e.vluchtig || t - e.t < 0.2) e.f(t); }
    const tel = (t - VAN) / TEL, puls = tel > 0 ? Math.exp(-(tel % 1) * 3.6) * this.kracht : 0; P.bundels.puls = puls; P.bundels.feest = this.kracht > 0.5 ? 1 : 0; lampUniform.feest.value = this.kracht > 0.5 ? 1 : 0;
    for (const k of [P.sier.publiek, P.band]) if (k) k.tel = Math.max(0, tel); P.sier.juich(this.kracht > 0.2 ? 0.3 : 0);
    for (const p of P.pop.values()) { p.opMaat = Math.max(0, tel); if (!p.emoteNu && this.dans && p.pose !== 'spring') { p.emote(this.dans, Infinity); p.samen = true; } else if (p.samen && p.emoteTot !== Infinity) p.samen = false; }
    // camera: elke opname loopt langzaam door en geeft op de tel een klein duwtje naar voren
    const s = this.shots.findLast((x) => x.t <= t) || this.shots[0], u = klem((t - s.t) / (s.tot - s.t), 0, 1); P.camPlek.lerpVectors(s.p0, s.p1, u); P.kijk.lerpVectors(s.k0, s.k1, u); s.f?.(this, u, P.kijk); P.diepte = s.lucht ? 0 : 1;   // bij de lucht blijft alles scherp, anders vervaagt het vuurwerk
    if (this.kracht > 0.5) P.camPlek.lerp(P.kijk, puls * 0.012);
    if (t > op(40)) ui.donker(klem((t - op(40)) / (SLAG - op(40)), 0, 1) ** 1.35);
  }
  pauze(aan) { this.bron?.pauze(aan); }
  weg() { this.bron?.stop(); this.bron = null; lampUniform.feest.value = 0; ui.slotTitel(null); ui.slotStand(null); this.plan.length = 0; }
}
export { KLAP, KLAP2, GORDIJN, EIND };
