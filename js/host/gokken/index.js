// De acht gokspellen van Douwe. speel() geeft 1 (gewonnen), 0 (gelijk) of -1 (verloren). Alles met nepmunten.
import { THREE, bouw, KLEUR, tint, doek, textuur, kies, schud, heel, tussen, klem, TAU, zacht } from '../../gedeeld/hulp.js';
import { Radwerk, HOOG, LANG } from './radwerk.js';
import { laadPlaatje, icoon } from '../../gedeeld/iconen.js';
import { ui, esc, el, $ } from '../ui.js';
import { EASE } from '../motor.js';
import { Zaal, V } from './zaal.js';
import * as D from '../decor.js';
import { Maquette, slotkast, blackjacktafel, BJ, dobbeltafel, dobbelsteen, Dobbelbak, boven, DT, rouletteTafel, hoogOp, RL } from './tafels.js';
import { paard, renbaan, BAAN } from './renbaan.js';
import { Borden, mat4 } from '../straat.js';

const P = Math.PI;

// ================================================================ blackjack
const SOORT = [['h', '♥', '#d2202f'], ['r', '♦', '#d2202f'], ['s', '♠', '#1c1b22'], ['k', '♣', '#1c1b22']], RANG = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'B', 'V', 'H'];
export function telKaarten(hand) { let n = 0, azen = 0; for (const [r] of hand) { if (r === 'A') { azen++; n += 11; } else n += 'BVH'.includes(r) ? 10 : Number(r); } while (n > 21 && azen) { n -= 10; azen--; } return n; }
let rug = null;
function kaart3D(k) {
  const g = new THREE.Group(), t = textuur(doek(180, 252, (x, w, h) => { const [, t2, kl] = SOORT.find((q) => q[0] === k[1]); x.fillStyle = '#fffaf0'; x.beginPath(); x.roundRect(0, 0, w, h, 18); x.fill(); x.fillStyle = kl; x.textAlign = 'center'; x.font = '64px Lilita, Impact'; x.fillText(k[0], k[0] === '10' ? 54 : 40, 66); x.font = '50px serif'; x.fillText(t2, 40, 116); x.font = '130px serif'; x.fillText(t2, w / 2 + 14, 212); }));
  rug ||= (() => { const q = textuur(doek(180, 252, (x, w, h) => { x.fillStyle = '#fffaf0'; x.beginPath(); x.roundRect(0, 0, w, h, 18); x.fill(); x.save(); x.beginPath(); x.roundRect(12, 12, w - 24, h - 24, 12); x.clip(); x.fillStyle = '#0b4ea2'; x.fillRect(0, 0, w, h); x.strokeStyle = '#fff'; x.lineWidth = 14; for (let i = -6; i < 14; i++) { x.beginPath(); x.moveTo(i * 40, 0); x.lineTo(i * 40 - 252, 252); x.stroke(); } x.restore(); })); q.userData.gedeeld = true; return q; })();
  for (const [m, r] of [[t, 0], [rug, P]]) { const q = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 1.29), new THREE.MeshStandardMaterial({ map: m, transparent: true, roughness: 0.5 })); q.rotation.y = r; q.position.z = r ? -0.006 : 0.006; q.castShadow = true; g.add(q); } return g;
}
class Blackjack extends Zaal {
  constructor(c) {
    super(c, { titel: 'Blackjack', douwe: V(0, 0, -3.6), douweRy: 0, speler: V(-4.9, 0, 1.6), spelerRy: 0.9, cam: [[0, 7.2, 10.8], [0, 1.7, -0.4]], ty: 9 }); blackjacktafel(this.scene); this.af(); this.kaarten3 = [];
  }
  async deel(hand, k, y, open = true) {   // uit de slee, met een draai door de lucht, tegen het schuine rekje
    const m = kaart3D(k), i = hand.length, x0 = y > 0 ? -1.3 : -1.9; hand.push(k); m.position.set(2.9, 1.52, 0.0); m.rotation.set(-P / 2, 0, 0); this.scene.add(m); hand.m = hand.m || []; hand.m.push(m); this.fx('kaart', { min: 0 }); const x = x0 + Math.min(i, 3) * 0.98 + Math.max(0, i - 3) * 0.55, a = m.position.clone(), b = V(x, BJ.y + 0.25 + i * 0.012, y), lig = -P / 2 + 0.28; await this.klok.beweeg(0.4, (f) => { m.position.lerpVectors(a, b, f); m.position.y += Math.sin(f * P) * 0.75; m.rotation.x = lig; m.rotation.y = open ? P * (1 - f) : P; m.rotation.z = (1 - f) * 2; }, EASE.uit);
  }
  async speel() {
    const st = schud(SOORT.flatMap((s) => RANG.map((r) => [r, s[0]]))), jij = [], hij = [], S = this.s, bord = () => ui.kaarten(null) || null, lab = ui.label('', S.kleur), lab2 = ui.label('', '#0b4ea2'); for (const l of [lab, lab2]) l.style.fontSize = '2.6rem'; let dicht = true; this.elk.push(() => { lab.textContent = `${S.naam}: ${telKaarten(jij)}`; lab2.textContent = `Douwe: ${dicht ? (hij.length ? telKaarten([hij[0]]) + ' + ?' : 0) : telKaarten(hij)}`; ui.volgLabel(lab, V(-4.9, 3.75, 1.6), this.camera); ui.volgLabel(lab2, V(-3.5, 1.7, -0.9), this.camera); }); bord(); await this.klok.wacht(0.4);
    await this.deel(jij, st.pop(), 1.2); await this.deel(hij, st.pop(), -0.95); await this.deel(jij, st.pop(), 1.2); await this.deel(hij, st.pop(), -0.95, false);
    while (telKaarten(jij) < 21) { const n = telKaarten(jij), a = await this.groep.vraag(S, { s: 'blackjack', titel: 'Kom zo dicht mogelijk bij 21', sub: 'Bij gelijke stand win jij.', hand: jij, punten: n, dealer: [hij[0], null], dpunten: '', kan: true }, { tijd: 25, toonTijd: false, bot: () => ({ i: n < 16 ? 0 : 1 }) }); if (a.i) break; await this.deel(jij, st.pop(), 1.2); await this.klok.wacht(0.3); }
    const n = telKaarten(jij); this.groep.scherm(S, { s: 'blackjack', titel: n > 21 ? 'Kapot!' : 'Douwe is aan zet', hand: jij, punten: n, dealer: [hij[0], null], kan: false }); await this.klok.wacht(0.5); if (n > 21) { lab.classList.add('praat'); return this.feest(-1); }
    this.fx('kaart'); const m = hij.m[1]; await this.klok.beweeg(0.4, (f) => { m.rotation.y = P * (1 - f); m.position.y = BJ.y + 0.262 + Math.sin(f * P) * 0.6; }); dicht = false; await this.klok.wacht(0.7); while (telKaarten(hij) < 16) { await this.deel(hij, st.pop(), -0.95); await this.klok.wacht(0.65); } const h = telKaarten(hij); this.groep.bij(S, { dealer: hij, dpunten: h }); await this.klok.wacht(0.7); return this.feest(h > 21 || n >= h ? 1 : -1);
  }
}

// ================================================================ fruitautomaat: twee dezelfde is winst
class Slot extends Zaal {
  constructor(c) { super(c, { titel: 'Slotmachine', cam: [[0, 4.2, 11.5], [0, 2.7, 0]], ty: 8.6 }); this.kast = D.automaat('#0b4ea2'); this.kast.scale.setScalar(2.4); this.scene.add(this.kast); slotkast(this.scene); this.L.rand(2.72, 2.1, 0.42, 0.3, [KLEUR.goud, '#ff5b6e'], { y: 3.62, maat: 0.32 }); for (let i = 0; i <= 10; i++) { const a = Math.PI * i / 10; this.L.lamp(Math.cos(a) * 1.22, 4.94 + Math.sin(a) * 0.9, 0.36, i % 2 ? '#ff5b6e' : KLEUR.goud, { soort: 'loop', snel: 1.4, fase: i / 10, maat: 0.32, richt: [Math.cos(a), Math.sin(a), 0.4] }); } this.af(); }
  async speel() {
    ui.banner('2 gelijke = winst', '', 1.6); await this.groep.vraag(this.s, { s: 'slot', titel: 'Slotmachine', sub: 'Twee dezelfde en je wint.' }, { soort: 'druk', tijd: 20, toonTijd: false, bot: () => ({}) }); const uit = [0, 1, 2].map(() => heel(0, 4));   // vijf plaatjes: ongeveer 1 op 2 kans op twee dezelfde
    this.volg([0, 3.7, 7.2], [0, 3.4, 0], 2); this.p.emote('schouders', 3); this.muntplek = V(0, 0.95, 1.5); this.muntkant = V(0, 5, 1.7); const r = this.kast.draai(this.klok, uit, (n, o) => this.fx(n, o)); uit.forEach((u, i) => this.klok.wacht(1.12 + i * 0.55).then(() => this.groep.bij(this.s, { rol: [i, D.SYMBOLEN[u]] }))); await r; await this.klok.wacht(0.45); this.volg([0, 4.2, 11.2], [0, 2.3, 0], 0.9); await this.klok.wacht(0.35); return this.feest(new Set(uit).size < 3 ? 1 : -1);
  }
}

// ================================================================ kraslot: drie dezelfde is winst
export function maakLot(win) { const S = ['boom', 'ster', 'bal', 'klok', 'kroon', 'munt'], v = []; if (win) { const s = kies(S), rest = schud(S.filter((q) => q !== s).flatMap((q) => [q, q])).slice(0, 6); v.push(s, s, s, ...rest); } else v.push(...schud(S.flatMap((q) => [q, q])).slice(0, 9)); return schud(v); }
class Kras extends Zaal {
  constructor(c) { super(c, { titel: 'Kraslot', cam: [[0, 4.7, 12.2], [0, 3.5, 0]], ty: 9.6 }); this.L.rand(5.7, 6.82, 0.1, 0.42, [KLEUR.goud, '#ff5b6e'], { y: 3.62, maat: 0.42 }); this.scene.add(bouw((b) => { for (const k of [-1, 1]) { b.tussen(V(k * 2.1, 6.8, -0.12), V(k * 2.1, 11, -0.12), 0.035, KLEUR.goud, { laag: 'metaal' }); b.doos(0.5, 0.34, 0.3, KLEUR.goud, { x: k * 2.1, y: 6.86, z: 0, r: 0.05, laag: 'metaal' }); } b.doos(6.0, 0.16, 0.16, KLEUR.houtDonker, { y: 0.24, z: -0.05, r: 0.04 }); for (const k of [-1, 1]) { b.doos(0.18, 7.0, 0.16, KLEUR.hout, { x: k * 2.98, y: 3.6, z: -0.06, r: 0.04, laag: 'glans', stof: 'hout' }); b.bol(0.17, KLEUR.goud, { x: k * 2.98, y: 7.2, z: -0.06, laag: 'metaal' }); } b.doos(6.1, 0.18, 0.16, KLEUR.hout, { y: 7.05, z: -0.06, r: 0.04, laag: 'glans', stof: 'hout' }); })); this.af(); }
  async speel() {
    const win = Math.random() < 0.48, vak = maakLot(win), open = new Map(), im = Object.fromEntries(await Promise.all([...new Set(vak)].map(async (n) => [n, await laadPlaatje(n, 160)]))), X0 = 31, Y0 = 150, C = doek(830, 1000), t = textuur(C), x = C.getContext('2d'), Z = doek(768, 768), z = Z.getContext('2d'), nr = String(heel(1000, 999999)).padStart(6, '0'), plek = (i) => [26 + (i % 3) * 242, 26 + Math.floor(i / 3) * 242];
    // de zilveren laag die je wegkrast
    vak.forEach((_, i) => { const [a, b] = plek(i), g = z.createLinearGradient(a, b, a + 230, b + 230); for (const [q, k] of [[0, '#c3ccd6'], [0.35, '#9aa5b2'], [0.55, '#d6dde5'], [1, '#8f9aa8']]) g.addColorStop(q, k); z.fillStyle = g; z.beginPath(); z.roundRect(a, b, 230, 230, 26); z.fill(); z.save(); z.clip(); z.fillStyle = 'rgba(255,255,255,.2)'; z.font = '400 30px Lilita, Impact, sans-serif'; for (let q = 0; q < 6; q++) z.fillText('DOUWE  DOUWE', a - 40 + (q % 2) * 34, b + 30 + q * 42); z.restore(); z.fillStyle = '#6d7885'; z.font = '400 110px Lilita, Impact, sans-serif'; z.textAlign = 'center'; z.fillText('?', a + 115, b + 156); z.textAlign = 'left'; });
    const teken = () => {
      const g = x.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#ffd15c'); g.addColorStop(1, '#ff9f2e'); x.fillStyle = g; x.fillRect(0, 0, 830, 1000); x.fillStyle = 'rgba(255,255,255,.2)'; for (let i = 0; i < 14; i++) { x.beginPath(); x.moveTo(415, 480); x.arc(415, 480, 900, i * TAU / 14, (i + 0.5) * TAU / 14); x.fill(); } x.fillStyle = '#a3142b'; x.fillRect(0, 0, 830, 132); x.fillStyle = '#ffe08a'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '400 66px Lilita, Impact, sans-serif'; x.fillText('DOUWES KRASLOT', 415, 60); x.fillStyle = '#fff4dc'; x.font = '400 28px Lilita, Impact, sans-serif'; x.fillText('DRIE DEZELFDE IS WINST', 415, 112); x.fillStyle = '#7a3a08'; x.font = '400 26px Lilita, Impact, sans-serif'; x.textAlign = 'left'; x.fillText(`Nr. ${nr}`, 40, 958); x.textAlign = 'right'; x.fillText('Alleen geldig bij Douwe zelf', 790, 958); x.textBaseline = 'alphabetic';
      vak.forEach((v, i) => { const [a, b] = plek(i); x.fillStyle = this.raak?.includes(i) ? '#fff3a8' : '#fff4dc'; x.beginPath(); x.roundRect(X0 + a, Y0 + b, 230, 230, 26); x.fill(); if (open.has(i) && im[v]) x.drawImage(im[v], X0 + a + 30, Y0 + b + 30, 170, 170); x.lineWidth = this.raak?.includes(i) ? 12 : 4; x.strokeStyle = this.raak?.includes(i) ? '#e0263c' : 'rgba(122,58,8,.45)'; x.stroke(); }); x.drawImage(Z, X0, Y0); t.needsUpdate = true;
    }; teken();
    const rand = new THREE.MeshStandardMaterial({ color: '#c98a12' }), lot = new THREE.Mesh(new THREE.BoxGeometry(5.4, 6.51, 0.1), [0, 1, 2, 3, 4, 5].map((i) => (i === 4 ? new THREE.MeshStandardMaterial({ map: t, roughness: 0.42 }) : rand))); lot.position.set(0, 3.62, 0); lot.castShadow = true; this.scene.add(lot); const munt = bouw((b) => { b.cil(0.34, 0.34, 0.09, KLEUR.goud, { rx: P / 2, laag: 'metaal' }); b.ring(0.29, 0.025, '#fff0b0', { z: 0.05, laag: 'metaal' }); b.ring(0.29, 0.025, '#fff0b0', { z: -0.05, laag: 'metaal' }); }); munt.userData.levend = true; munt.visible = false; this.scene.add(munt); const drie = () => { const c = {}; vak.forEach((v, i) => { if (open.has(i)) (c[v] ||= []).push(i); }); return Object.values(c).find((l) => l.length >= 3); };
    // krassen: de munt gaat in een zigzag over het vakje en neemt de laag mee
    const zig = (i, f) => { const [a, b] = plek(i), q = f * 6, n = Math.min(5, Math.floor(q)), u = q - n; return [a + 12 + (n % 2 ? 1 - u : u) * 206, b + 24 + (n + u) * 31]; }, bezig = []; this.elk.push((dt) => {
      if (!bezig.length) { munt.visible = false; return; } for (const q of bezig.slice()) { const oud = q.f; q.f = Math.min(1, q.f + dt / 0.42); z.globalCompositeOperation = 'destination-out'; z.lineWidth = 46; z.lineCap = z.lineJoin = 'round'; z.beginPath(); z.moveTo(...zig(q.i, oud)); for (let k = 1; k <= 5; k++) z.lineTo(...zig(q.i, oud + (q.f - oud) * k / 5)); z.stroke(); z.globalCompositeOperation = 'source-over'; const [a, b] = zig(q.i, q.f), wx = (X0 + a - 415) / 153.7, wy = 3.62 + (500 - Y0 - b) / 153.7; if (q === bezig.at(-1)) { munt.visible = true; munt.position.set(wx, wy, 0.32); munt.rotation.set(0.5, -0.5, Math.sin(q.f * 40) * 0.2); } if (Math.random() < 0.7) this.deeltjes.spuit({ pos: V(wx, wy, 0.2), n: 2, kleur: ['#aab4c0', '#dfe5ec'], snel: 1.6, maat: 0.1 }); if (q.f >= 1) { const [c, d] = plek(q.i); z.clearRect(c - 4, d - 4, 238, 238); bezig.splice(bezig.indexOf(q), 1); } } teken();
    });
    const doe = (i) => { if (open.has(i) || !(i >= 0 && i < 9)) return; open.set(i, 1); bezig.push({ i, f: 0 }); this.fx('kras', { min: 0 }); this.fx('bliep', { n: open.size }); }; const st = this.groep.stroom(this.s, 'kras', (d) => doe(d.i)); this.groep.scherm(this.s, { s: 'kras', titel: 'Krassen maar!', sub: 'Drie dezelfde en je wint.', vakken: vak, v: st.v });
    const t0 = this.klok.t; let vol = 0; await this.klok.tot(() => { if ((this.s.auto || this.klok.t - t0 > 28) && this.klok.t > vol) { vol = this.klok.t + 0.5; const o = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((i) => !open.has(i)); if (o.length) doe(kies(o)); } return !bezig.length && (open.size === 9 || drie()); }); st.stop(); this.raak = drie(); teken(); if (this.raak) this.groep.bij(this.s, { win: this.raak }); await this.klok.wacht(1.1); return this.feest(this.raak ? 1 : -1);
  }
}

// ================================================================ dobbelen: jij tegen Douwe
class Dobbelen extends Zaal {
  constructor(c) { super(c, { titel: 'Dobbelen', douwe: V(5.9, 0, -2.1), speler: V(-5.3, 0, -0.6), cam: [[0, 7.6, 9.6], [0, 1.4, 0]], ty: 9 }); dobbeltafel(this.scene); this.af(); }
  // Echt gooien: de stenen stuiteren door de bak tot ze plat liggen. Wat dan boven ligt, telt.
  async werp(st, kant) {
    const B = this.bak; this.fx('zwiep'); st.forEach((s, i) => { s.l.maak('vast'); this.klok.wacht(i * 0.09).then(() => B.gooi(s, [kant * (3.1 - i * 0.2), 3.1 + i * 0.25, tussen(-0.5, 0.5) + (i ? 0.5 : -0.5)], [-kant * tussen(5.5, 7.5), tussen(-1, 0.5), tussen(-2.2, 2.2)])); }); await this.klok.wacht(0.35);
    let stil = 0; await this.klok.elk((dt, t) => { stil = B.klaar(st) ? stil + dt : 0; return stil > 0.22 || t > 7; }); return st.map((s) => boven(s.mesh.quaternion)[0]);
  }
  async speel() {
    await Dobbelbak.nodig(); this.bak = new Dobbelbak((v) => { this.fx('dobbeltik', { min: 0.03, v: klem(v / 9, 0.15, 0.9) }); }); const maak = (k, o) => [0, 1].map(() => { const m = dobbelsteen(k, o, DT.m); this.scene.add(m); return this.bak.steen(m); }), jij = maak('#fff8e8', '#c21d36'), hij = maak('#0b4ea2', '#ffffff'); this.elk.push((dt) => this.bak.loop(dt));
    const la = ui.label('', this.s.kleur), lb = ui.label('', '#0b4ea2'); la.style.fontSize = lb.style.fontSize = '3rem'; this.elk.push(() => { ui.volgLabel(la, V(-2, 3.3, 0), this.camera); ui.volgLabel(lb, V(2, 3.3, 0), this.camera); la.style.visibility = la.textContent ? '' : 'hidden'; lb.style.visibility = lb.textContent ? '' : 'hidden'; }); ui.banner('Hoogste worp wint', '', 1.5);
    for (let poging = 0; poging < 3; poging++) {
      la.textContent = lb.textContent = ''; for (const s of hij) this.bak.weg(s); await this.groep.vraag(this.s, { s: 'veeg', eens: 1, ding: 'dobbelen', titel: 'Gooi hoger dan Douwe', sub: 'Veeg omhoog om te gooien.' }, { soort: 'gooi', tijd: 20, toonTijd: false, bot: () => ({}) }); this.p.zet('gooi'); this.klok.wacht(0.5).then(() => this.p.zet('staan'));
      const a = await this.werp(jij, -1), sa = a[0] + a[1]; la.textContent = sa; this.fx('rolstop'); this.scherm(`Je gooide ${sa}`, 'Nu Douwe.', 'dobbelen'); await this.klok.wacht(0.7); this.douwe.doe('wijs'); const b = await this.werp(hij, 1), a2 = jij.map((s) => boven(s.mesh.quaternion)[0]), sb = b[0] + b[1], sn = a2[0] + a2[1]; lb.textContent = sb; this.fx('rolstop'); if (sn !== sa) { la.textContent = sn; ui.banner(`Douwe stoot je steen om: ${sn}!`, '', 1.3); } await this.klok.wacht(0.9);
      if (sn !== sb) return this.feest(sn > sb ? 1 : -1); if (poging < 2) await ui.banner('Gelijk!', 'Nog een keer', 1.2);
    } return 0;
  }
}

// ================================================================ paardenrace: jouw paard moet bij de eerste twee zitten
const PAARDEN = [['Bliksem van Bakkeveen', '#7a4a2c', '#ff3d4f'], ['Luie Lolke', '#c9b08a', '#2f9bff'], ['Snelle Sietske', '#3a2c28', '#ffc21f'], ['Boerenkool', '#a86b3c', '#23c268'], ['Hinkepink', '#e8e2d6', '#ff7ac0']];
class Paardenrace extends Zaal {
  constructor(c) { super(c, { titel: 'Paardenrace', douwe: V(5.6, 0, -3.75), douweRy: -0.35, speler: V(-8.0, 0, -3.35), cam: [[0, 10.4, 17.2], [0, 1, 0]], ty: 9.4 }); const U = new Borden(); renbaan(this.scene, U, null, mat4); this.scene.add(U.maak()); this.af(); this.pd = PAARDEN.map(([, k, kl], i) => { const q = paard(k, kl, i); q.position.set(BAAN.x0, 0.13, BAAN.z0 + i * BAAN.stap); q.rotation.y = P / 2; q.scale.setScalar(0.8); this.scene.add(q); return { q, x: -8.6, v: 0, nr: i }; }); }
  async speel() {
    const kan = PAARDEN.map(([n, , kl]) => ({ naam: n, kleur: kl })); const a = await this.groep.vraag(this.s, { s: 'keuze', titel: 'Kies je paard', sub: 'Eerste of tweede is winst.', opties: kan }, { tijd: 25, keur: (d) => kan[d.i], bot: () => ({ i: heel(0, 4) }) }), mijn = this.pd[a.i]; const lab = ui.label(PAARDEN[a.i][0], this.s.kleur); this.elk.push(() => ui.volgLabel(lab, mijn.q.position.clone().setY(2.35), this.camera)); await this.klok.wacht(0.5);
    let tik = 0; const st = this.groep.stroom(this.s, 'druk', () => { tik = Math.min(8, tik + 1); }); this.groep.scherm(this.s, { s: 'knop', titel: PAARDEN[a.i][0], sub: 'Moedig je paard aan!', tekst: 'Hup!', ic: 'paarden', vaak: true, v: st.v }); await ui.aftellen('Hup!'); this.fx('hinnik'); const klaar = [];
    const vorm = this.pd.map(() => tussen(1.5, 1.78)); await this.klok.elk((dt, t) => { tik = Math.max(0, tik - dt * 4.2); this.fx('galop', { min: 0.19 }); for (const p of this.pd) { const f = klaar.includes(p); const ex = p === mijn ? (this.s.auto ? 0.02 : Math.min(0.075, tik * 0.013)) : 0; const doel = f ? 0 : vorm[p.nr] + ex + Math.sin(t * (0.7 + p.nr * 0.17) + p.nr * 2.1) * 0.34 + (t < 0.6 ? -1 : 0); p.v += (doel - p.v) * Math.min(1, dt * 3); p.x = Math.min(9.6, p.x + p.v * dt); p.q.position.x = p.x; p.q.galop(this.t + p.nr, klem(p.v / 1.5, 0, 1)); if (!f && p.x > 8.3) { klaar.push(p); this.fx('rolstop', { n: Math.max(0, 3 - klaar.length) }); } if (Math.random() < dt * 5 && !f) this.deeltjes.spuit({ pos: V(p.x - 0.7, 0.2, p.q.position.z), soort: 'rook', n: 1, kleur: '#c9a77a', maat: 0.45, snel: 0.5 }); } return klaar.length >= 3 || t > 25; }); st.stop();
    for (const p of this.pd) this.klok.beweeg(0.6, () => p.q.galop(this.t, 0.1)); const pl = klaar.indexOf(mijn); await this.klok.wacht(0.7); ui.banner(pl === 0 ? 'Eerste!' : pl === 1 ? 'Tweede!' : 'Net niet', PAARDEN[a.i][0], 1.4); await this.klok.wacht(1.4); return this.feest(pl === 0 || pl === 1 ? 1 : -1);
  }
}

// ================================================================ toto: wedden op een verzonnen website
const CLUBS = ['VV Moi Eem', 'SC Kon Minder', 'FC Klei & Co', 'De Zaterdag 7', 'VV Turfstekers', 'SV De Laatste Man', 'Hunebed Boys', 'FC Derde Helft', 'VV Mist en Modder', 'SC Buitenspel'];
class Toto extends Zaal {
  constructor(c) { super(c, { titel: 'Douwes Toto', cam: [[0, 4.6, 12.5], [0, 3.4, 0]], ty: 9.2, douwe: V(6.4, 0, -0.6), speler: V(-6.2, 0, 0) }); this.veld = new Maquette(this.scene, this.L); this.elk.push((dt) => this.veld.beweeg(dt)); this.af(); }
  async speel() {
    const [A, B] = schud(CLUBS), sterk = Math.random() < 0.5 ? 1 : -1, vorm = (g) => Array.from({ length: 5 }, () => (Math.random() < (g > 0 ? 0.68 : 0.24) ? 'W' : Math.random() < 0.4 ? 'G' : 'V')).join(' '), opt = [{ naam: `${A} wint`, kans: sterk > 0 ? 'x 2' : 'x 2' }, { naam: 'Gelijkspel', kans: 'x 2' }, { naam: `${B} wint`, kans: 'x 2' }], tip = kies([`Douwe tipt: ${sterk > 0 ? B : A}. Honderd procent zeker, zegt hij.`, `Tip van de dag: ${sterk > 0 ? B : A}. Bron: Douwes neef.`, 'De keeper van de thuisclub is nuchter. Dat is nieuws.']);
    const kaart = (min, a, b, tekst) => { const k = $('kaarten').querySelector('.toto'); if (!k) ui.kaarten(el('<div class="toto"><div class="tmin"></div><div class="tstand"></div><div class="ttekst"></div></div>')); const q = $('kaarten').querySelector('.toto'); q.querySelector('.tmin').textContent = min; q.querySelector('.tstand').innerHTML = `<span>${esc(A)}</span><b>${a} – ${b}</b><span>${esc(B)}</span>`; if (tekst !== undefined) q.querySelector('.ttekst').textContent = tekst; }; kaart('Vanavond', 0, 0, `${this.s.naam} zoekt een zekere wedstrijd uit op www.douwes-toto.nep`);
    const a = await this.groep.vraag(this.s, { s: 'toto', thuis: A, uit: B, vormThuis: vorm(sterk), vormUit: vorm(-sterk), opties: opt, tip, inzet: this.inzet }, { tijd: 30, keur: (d) => opt[d.i], denk: 2.5, bot: () => ({ i: Math.random() < 0.65 ? (sterk > 0 ? 0 : 2) : 1 }) }); this.scherm(opt[a.i].naam, 'Kijk naar de wedstrijd.', 'toto');
    // De sterkste club wint in 52% van de gevallen, gelijk in 22%, de ander in 26%.
    const r = Math.random(), uit = r < 0.52 ? sterk : r < 0.74 ? 0 : -sterk, v = heel(0, 2), ga = v + (uit > 0 ? heel(1, 2) : 0), gb = v + (uit < 0 ? heel(1, 2) : 0), min = schud(Array.from({ length: 88 }, (_, i) => i + 2)).slice(0, ga + gb).sort((q, w) => q - w), wie = schud([...Array(ga).fill('a'), ...Array(gb).fill('b')]), praat = ['De bal is in de sloot. Even wachten.', 'Een koe op het veld.', 'De grensrechter is ook de barman.', 'Kopbal! Naast. Ver naast.', 'Wissel: iemands vader komt erin.', 'De scheids zoekt zijn fluitje.']; let sa = 0, sb = 0, i = 0, vorig = -1; kaart("0'", 0, 0, 'De wedstrijd is begonnen!'); this.veld.speelt = true; this.fx('fluitje');
    await this.klok.beweeg(11, (f) => { const m = Math.floor(f * 90); if (m === vorig) return; vorig = m; let t; while (i < min.length && min[i] <= m) { if (wie[i] === 'a') sa++; else sb++; t = `GOAL voor ${wie[i] === 'a' ? A : B}!`; this.fx('goal'); this.veld.goal(wie[i] === 'a' ? 1 : -1); this.deeltjes.spuit({ pos: V(wie[i] === 'a' ? 3.4 : -3.4, 1.6, 1.5), n: 50 }); i++; this._stil = m + 9; } if (!t && m % 13 === 6 && m > (this._stil || 0)) t = kies(praat); kaart(`${m}'`, sa, sb, t); }, null); kaart("90'", ga, gb, 'Afgelopen!'); this.veld.speelt = false; this.fx('fluitje'); await this.klok.wacht(1.7); ui.kaarten(null); return this.feest((uit > 0 ? 0 : uit < 0 ? 2 : 1) === a.i ? 1 : -1);
  }
}

// ================================================================ roulette
const WIEL = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26], ROOD = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
export const ROULETTE = [['Rood', '#d2202f', (n) => ROOD.has(n)], ['Zwart', '#1c1b22', (n) => n > 0 && !ROOD.has(n)], ['Even', '#0b4ea2', (n) => n > 0 && n % 2 === 0], ['Oneven', '#0b4ea2', (n) => n % 2 === 1], ['1 t/m 18', '#14693f', (n) => n >= 1 && n <= 18], ['19 t/m 36', '#14693f', (n) => n >= 19]];
class Roulette extends Zaal {
  constructor(c) {
    super(c, { titel: 'Roulette', douwe: V(5.6, 0, -2.2), speler: V(-5.6, 0, -1.4), cam: [[0, 9.6, 7.8], [0, 0.6, 0.3]], ty: 9 }); this.wiel = rouletteTafel(this.scene, WIEL, ROOD); this.bal = bouw((b) => b.bol(RL.bal, '#fffaf0', { laag: 'glans' })); this.bal.userData.levend = true; this.bal.position.set(RL.baan, hoogOp(RL.baan) + RL.bal, 0); this.scene.add(this.bal); this.L.ring(0, 1.3, 0, 4.12, 44, [KLEUR.goud, '#ff5b6e'], { soort: 'loop', snel: 1.4, maat: 0.4 }); this.af(); this.dr = 0.6; this.elk.push((dt) => { this.wiel.rotation.y += this.dr * dt; });
  }
  async speel() {
    const a = await this.groep.vraag(this.s, { s: 'keuze', titel: 'Waar zet je op in?', twee: true, opties: ROULETTE.map(([naam, kleur]) => ({ naam, kleur })) }, { tijd: 25, keur: (d) => ROULETTE[d.i], bot: () => ({ i: heel(0, 5) }) }), K = ROULETTE[a.i]; this.scherm(K[0], 'Rien ne va plus!', 'roulette'); ui.midden(`<div class="scorebord"><i style="background:${this.s.kleur}"></i>${esc(this.s.naam)}<span class="gok">zet in op ${esc(K[0])}</span></div>`); const n = heel(0, 36), i = WIEL.indexOf(n); await this.klok.beweeg(0.6, (f) => { this.dr = 0.6 + f * 1.6; }); let tik = 0;
    // De bal draait tegen het wiel in door de baan, zakt naar beneden, ketst op een ruitje, danst over de schotjes en blijft liggen in vak i.
    const D0 = 5.8, eind = () => this.wiel.rotation.y - i * TAU / 37 + P / 2, T1 = 0.6, T2 = 0.72; await this.klok.beweeg(D0, (f) => {
      this.dr = 2.2 * (1 - f) + 0.35; const over = (1 - f) ** 2 * 27, h = eind() - over; let r, y; if (f < T1) { r = RL.baan + Math.sin(f * 60) * 0.012; y = hoogOp(r) + RL.bal; } else if (f < T2) { const g = (f - T1) / (T2 - T1); r = RL.baan - g * g * (RL.baan - 2.62); y = hoogOp(r) + RL.bal + Math.abs(Math.sin(g * P * 2)) * 0.26 * (1 - g * 0.4); } else { const g = (f - T2) / (1 - T2), los = klem((over - 0.05) / 0.1, 0, 1); r = 2.62 - zacht(Math.min(1, g * 1.5)) * (2.62 - RL.vak); y = Math.max(hoogOp(r), los * 0.88) + RL.bal + Math.abs(Math.sin(g * P * 4.5)) * 0.36 * (1 - g) ** 1.4 * los; }
      this.bal.position.set(Math.cos(h) * r, y, -Math.sin(h) * r); const q = f < T2 ? Math.floor(over * 3) : 1000 + Math.floor((f - T2) / (1 - T2) * 4.5); if (q !== tik) { tik = q; this.fx(f < T2 ? 'bal' : 'tik', { min: 0.05, v: f < T2 ? 0.7 : 0.8 }); }
    }, null); const vast = () => { const h = eind(); this.bal.position.set(Math.cos(h) * RL.vak, hoogOp(RL.vak) + RL.bal, -Math.sin(h) * RL.vak); }; this.elk.push(vast); this.fx('rolstop'); await ui.banner(String(n), n === 0 ? 'Groen, nul' : `${ROOD.has(n) ? 'Rood' : 'Zwart'}, ${n % 2 ? 'oneven' : 'even'}`, 1.8, { klas: 'tel' }); return this.feest(K[2](n) ? 1 : -1);
  }
}

// ================================================================ rad van fortuin
class Rad extends Zaal {
  constructor(c) {
    super(c, { cam: [[0, 5.0, 14.6], [0, 4.5, 0]], douwe: V(6.6, 0, -0.4), speler: V(-6.2, 0, 0.4) }); this.vak = Array.from({ length: 12 }, (_, i) => i % 2 === 0); const st = TAU / 12, KW = ['#1fa35c', '#ffc53d', '#2f9bff', '#ff7ac0', '#1fa35c', '#ffc53d'], t = textuur(doek(1024, 1024, (x) => { x.translate(512, 512); this.vak.forEach((w, i) => { x.save(); x.rotate(i * st); x.fillStyle = w ? KW[i / 2] : i % 4 === 1 ? '#7a0d20' : '#26121a'; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 508, -P / 2 - st / 2, -P / 2 + st / 2); x.fill(); x.strokeStyle = '#fff4dc'; x.lineWidth = 6; x.stroke(); x.fillStyle = w ? '#2b1418' : '#fff'; x.rotate(-P / 2); x.font = `${w ? 62 : 56}px Lilita, Impact`; x.textAlign = 'right'; x.textBaseline = 'middle'; x.fillText(w ? 'WINST' : 'DOUWE', 474, 4); x.restore(); }); }));
    const r = this.rad = new THREE.Group(); r.position.set(0, 4.5, 0.2); const m = new THREE.Mesh(new THREE.CircleGeometry(3.3, 60), new THREE.MeshStandardMaterial({ map: t, roughness: 0.4 })); m.position.z = 0.16; r.add(m, bouw((b) => { b.cil(3.4, 3.4, 0.28, KLEUR.goud, { rx: P / 2, seg: 48, laag: 'glans' }); b.cil(0.5, 0.5, 0.5, KLEUR.rood, { rx: P / 2, z: 0.1, laag: 'glans' }); b.bol(0.3, KLEUR.goud, { z: 0.35, laag: 'metaal' }); for (let i = 0; i < 12; i++) { const a = (i + 0.5) * st; b.cil(0.07, 0.07, 0.36, '#fff', { x: Math.sin(a) * 3.2, y: Math.cos(a) * 3.2, z: 0.28, rx: P / 2 }); } })); this.scene.add(r); this.wijs = new THREE.Group(); this.wijs.position.set(0, 4.5 + HOOG, 0.44); const strip = new THREE.Shape(); strip.moveTo(-0.13, 0.06); strip.lineTo(0.13, 0.06); strip.lineTo(0.045, -LANG); strip.quadraticCurveTo(0, -LANG - 0.05, -0.045, -LANG); strip.closePath(); this.wijs.add(bouw((b) => { b.vorm(strip, 0.07, KLEUR.rood, { r: 0.015, laag: 'glans' }); b.cil(0.17, 0.17, 0.16, KLEUR.goud, { rx: P / 2, laag: 'metaal' }); b.cil(0.07, 0.07, 0.2, '#7d8896', { rx: P / 2, laag: 'metaal' }); }));
    this.scene.add(bouw((b) => { b.tussen(V(0, 4.5, -0.32), V(0, 4.9 + HOOG, -0.32), 0.16, KLEUR.hout); b.doos(0.42, 0.24, 1.0, KLEUR.goud, { y: 4.72 + HOOG, z: 0.05, r: 0.06, laag: 'metaal' }); b.doos(0.12, 0.34, 0.12, '#7d8896', { y: 4.56 + HOOG, z: 0.52, r: 0.03, laag: 'metaal' }); })); this.scene.add(this.wijs, bouw((b) => { for (const s of [-1, 1]) b.tussen(V(s * 2.4, 0, -0.5), V(0, 4.5, -0.3), 0.2, KLEUR.hout); b.doos(6, 0.4, 2.4, '#7a0d20', { y: 0.2, z: -0.3 }); })); this.L.ring(0, 4.5, 0.4, 3.55, 36, [KLEUR.goud, '#fff'], { vlak: 'xy', soort: 'loop', snel: 1.5, maat: 0.42 }); this.af();
  }
  async speel() {
    const g = await this.groep.vraag(this.s, { s: 'veeg', eens: 1, ding: 'rad', titel: 'Geef het rad een zwieper', sub: 'Veeg omhoog. Hoe harder, hoe langer.' }, { soort: 'gooi', tijd: 20, toonTijd: false, bot: () => ({ kracht: tussen(0.4, 1) }) }); this.scherm('Daar gaat ie!', 'Kijk naar het grote scherm.', 'rad'); this.p.zet('gooi'); this.fx('whoosh'); this.klok.wacht(0.5).then(() => this.p.zet('staan')); const W = this.werk = new Radwerk(this.rad.rotation.z); W.w = 6 + klem(g.kracht ?? 0.6, 0.2, 1) * 6 + Math.random() * 3; let tik = 0, stil = 0, dicht = false;
    await this.klok.elk((dt, t) => {
      const rust = W.beeld(dt); this.rad.rotation.z = W.a; this.wijs.rotation.z = W.phi; if (W.tikken !== tik) { tik = W.tikken; this.fx('tik', { min: 0.03, v: 0.6 + Math.min(0.6, 1.2 / (1 + Math.abs(W.w))) }); if (W.w < 2.5) this.groep.tril(this.s, 25); }
      if (!dicht && W.w < 1.9) { dicht = true; this.fx('trommel', { d: 2 }); this.volg([0, 6.9, 7.6], [0, 6.9, 0], 1.6); } stil = rust ? stil + dt : 0; return stil > 0.35 || t > 45;
    }); const i = W.vak; this.fx('klik'); await this.klok.wacht(0.7); this.volg([0, 5.0, 14.6], [0, 4.5, 0], 2.4); await this.klok.wacht(0.4); return this.feest(this.vak[i] ? 1 : -1);
  }
}

export const GOKSPELLEN = [
  { id: 'blackjack', naam: 'Blackjack', kort: 'Dicht bij de 21, en gelijk is winst', Spel: Blackjack }, { id: 'slot', naam: 'Slotmachine', kort: 'Twee dezelfde is winst', Spel: Slot },
  { id: 'kraslot', naam: 'Kraslot', kort: 'Kras drie dezelfde plaatjes', Spel: Kras }, { id: 'dobbelen', naam: 'Dobbelen', kort: 'Gooi hoger dan Douwe', Spel: Dobbelen },
  { id: 'paarden', naam: 'Paardenrace', kort: 'Jouw paard bij de eerste twee', Spel: Paardenrace }, { id: 'toto', naam: 'Toto', kort: 'Voorspel de uitslag op een louche site', Spel: Toto },
  { id: 'roulette', naam: 'Roulette', kort: 'Rood of zwart, even of oneven', Spel: Roulette }, { id: 'rad', naam: 'Rad van fortuin', kort: 'Geef het rad een zwieper', Spel: Rad },
];
export { icoon, EASE };
