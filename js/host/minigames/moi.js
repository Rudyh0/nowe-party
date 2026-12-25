// MOI!: razendsnel kaarten in Eetcafé Moi. Leg een kaart met hetzelfde plaatje of hetzelfde aantal en roep MOI! bij je laatste kaart.
import { MiniSpel, V, THREE, bouw, KLEUR, klem, tussen, TAU, basisLicht, Poppetje, ui, esc, doek, textuur, gloed, zacht } from './basis.js';
import { Cafe, BLAD } from './cafe.js';
import { Potje } from './moiregels.js';
import { TEKENS, PEST, tekenKaart, tekenAchterkant, plaatje, joker } from '../../gedeeld/kaarten.js';

const P = Math.PI, KB = 0.86, KH = KB * 1.5, STOK = [-0.66, BLAD + 0.2, 0.02], TOP = [0.5, BLAD + 0.03, 0.02], ROEP = 3.4, SOORT = [1, 2, 3, 4, 5, 6, 'pauze', 'keer', 'pak'];
// Alle kaarten staan samen op één plaat, zodat er maar één textuur nodig is.
const vak = (k) => (!k ? 39 : k.n === 'cola' ? 36 : k.n === 'rondje' ? 37 : k.t * 9 + SOORT.indexOf(k.n));
let plaat = null;
function kaartplaat() {
  if (plaat) return plaat; const w = 204, h = 306, c = doek(w * 10, h * 4, (x) => { for (let i = 0; i < 40; i++) { x.save(); x.translate((i % 10) * w, Math.floor(i / 10) * h); if (i === 39) tekenAchterkant(x, w, h); else if (i === 38) { x.fillStyle = '#fff8e6'; x.beginPath(); x.roundRect(2, 2, w - 4, h - 4, 22); x.fill(); } else tekenKaart(x, w, h, i > 35 ? { t: -1, n: i === 36 ? 'cola' : 'rondje' } : { t: Math.floor(i / 9), n: SOORT[i % 9] }); x.restore(); } });
  const t = textuur(c); t.anisotropy = 8; t.userData.gedeeld = true; plaat = new THREE.MeshStandardMaterial({ map: t, color: '#cfcac4', roughness: 0.42, alphaTest: 0.5 }); plaat.userData.gedeeld = true; return plaat;
}
const vormen = new Map();
function kaartvorm(voor, achter) {   // plaat met een voorkant (+z) en een achterkant
  const s = `${voor}|${achter}`; if (vormen.has(s)) return vormen.get(s); const p = [], n = [], u = [], x = KB / 2, y = KH / 2;
  for (const [q, z] of [[voor, 1], [achter, -1]]) { const a = (q % 10) / 10, b = 1 - (Math.floor(q / 10) + 1) / 4; for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { p.push(i * x * z, j * y, z * 0.004); n.push(0, 0, z); u.push(a + (i + 1) / 20, b + (j + 1) / 8); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]); g.userData.gedeeld = true; vormen.set(s, g); return g;
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1);

export class Moi extends MiniSpel {
  constructor(c) {
    super(c, { fov: 40 }); const s = this.scene, n = this.n = this.spelers.length, A = this.A = n <= 4 ? 4.1 : n <= 8 ? 4.9 : 5.6, B = this.B = A * 0.53; this.contactVloer = null; this.omgevingSterk = 0.28; basisLicht(s, { vanaf: [3.5, 14, 9], bereik: 11, zon: 1.35, hemel: 0.62, kleur: '#ffd9a4', lucht: '#ffd9a8', grond: '#5a2f1a', map: 2048 });
    this.cafe = new Cafe(s, this.L, A, B); this.P = new Potje(n, n <= 4 ? 6 : n <= 7 ? 5 : n <= 9 ? 4 : 3); this.P.beurt = Math.floor(Math.random() * n);
    // plekken aan de lange achterkant en de zijkanten; de voorkant blijft vrij voor het zicht
    const ax = A + 0.72, bz = B + 0.78, max = [0, 0, 34, 52, 68, 82, 94, 102, 109, 115, 120, 124, 127][n] * P / 180, pt = [], op = (q) => [Math.sin(q) * ax, -Math.cos(q) * bz]; let l = 0; for (let i = 0; i <= 240; i++) { const q = -max + 2 * max * i / 240, k = op(q); if (i) l += Math.hypot(k[0] - pt[i - 1].x, k[1] - pt[i - 1].z); pt.push({ q, x: k[0], z: k[1], l }); }
    const plek = this.spelers.map((_, i) => { const w = l * i / (n - 1), k = pt.find((o) => o.l >= w - 1e-6) || pt[240]; return { x: k.x, z: k.z, ry: Math.atan2(-k.x / ax ** 2, -k.z / bz ** 2) }; });
    s.add(bouw((b) => { for (const k of plek) this.cafe.stoel(b, k.x, k.z, k.ry); plek.forEach((k, i) => { const h = k.ry + 0.42, d = 1.12; Cafe.fles(b, k.x + Math.sin(h) * d, k.z + Math.cos(h) * d, 0.92, i % 3 === 1 ? '#2f5a2a' : '#5a2a10'); }); }));
    const waaier = kaartvorm(39, 38); this.w = this.spelers.map((sp, i) => {
      const p = new Poppetje({ ...sp.pop, obj: 'geen' }, { geenFiets: true, schaduw: false }), k = plek[i]; p.obj.position.set(k.x, 0.02, k.z); p.obj.rotation.y = k.ry; p.obj.scale.setScalar(1.25); p.zet('kaart'); p.update(0, true); s.add(p.obj);
      const f = new THREE.InstancedMesh(waaier, kaartplaat(), 16); f.count = 0; f.frustumCulled = false; f.castShadow = false; f.position.set(0, 0.24, 0.44); f.rotation.x = -0.16; p.g.romp.add(f); return { s: sp, i, p, f, k, zien: 0, zt: 0, lab: null, tel: null, moet: 0, vast: false, denk: 0, er: null, roept: 0, leg: 0 };
    });
    // stapel om van te pakken en een ronddraaiende pijlenring die de speelrichting laat zien
    this.stok = new THREE.Group(); this.stok.position.set(STOK[0], BLAD + 0.01, STOK[2]); this.stok.rotation.y = 0.05; const dek = new THREE.Mesh(kaartvorm(39, 39), kaartplaat()); dek.rotation.x = -P / 2; dek.position.y = 0.2; this.stok.add(bouw((b) => { for (let i = 0; i < 7; i++) b.doos(KB * 0.97, 0.022, KH * 0.97, i % 2 ? '#efe2c4' : '#fff8e6', { y: 0.015 + i * 0.027, x: Math.sin(i * 3) * 0.012, z: Math.cos(i * 5) * 0.012, r: 0 }); }), dek); s.add(this.stok);
    const pijl = doek(512, 512, (x) => { x.translate(256, 256); for (let i = 0; i < 4; i++) { x.rotate(P / 2); x.beginPath(); x.arc(0, 0, 214, 0.18, 1.02); x.lineWidth = 34; x.strokeStyle = '#2b140c'; x.stroke(); x.beginPath(); x.arc(0, 0, 214, 0.2, 1.0); x.lineWidth = 22; x.strokeStyle = '#ffd65e'; x.stroke(); x.save(); x.rotate(1.02); x.translate(214, 0); x.beginPath(); x.moveTo(-36, -8); x.lineTo(36, -8); x.lineTo(0, 62); x.closePath(); x.fillStyle = '#ffd65e'; x.fill(); x.lineWidth = 7; x.lineJoin = 'round'; x.strokeStyle = '#2b140c'; x.stroke(); x.restore(); } });
    this.ring = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: textuur(pijl), transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false, side: THREE.DoubleSide })); this.ring.rotation.x = -P / 2; const rh = new THREE.Group(); rh.scale.set(1.62, 1, 1.02); rh.position.set(-0.08, BLAD + 0.022, 0.02); rh.add(this.ring); s.add(rh); this.ring.renderOrder = 1;
    this.wijzer = new THREE.Group(); this.wijzer.add(bouw((b) => { b.kegel(0.2, 0.42, KLEUR.goud, { rx: P, laag: 'gloei' }); b.cil(0.09, 0.09, 0.22, KLEUR.goud, { y: 0.28, laag: 'gloei' }); }), gloed('#ffc53d', 1.5)); this.wijzer.visible = false; this.wijzer.userData.levend = true; s.add(this.wijzer);
    this.lampenAf(); this.vlucht = []; this.hoop = []; this.leg0(this.P.top); this.wacht = 0; this.bt = 0; this.zwenk = 0; this.feest = 0; this.drift = 0; this.zetCamera([5.2, 3.6, 9.4], [-1.6, 2.6, -3]);
  }
  leg0(k) { const m = this.kaart(k); m.position.set(...TOP); m.rotation.set(-P / 2, 0, 0.1); this.scene.add(m); this.hoop.push(m); }
  kaart(k) { const m = new THREE.Mesh(kaartvorm(vak(k), 39), kaartplaat()); m.castShadow = m.receiveShadow = true; m.userData.levend = true; m.rotation.order = 'YXZ'; return m; }

  // ------------------------------------------------------------ telefoon
  staat(w) {
    const G = this.P, i = w.i, h = G.hand[i], jij = G.beurt === i && G.winnaar === null, v = this.w[G.beurt], open = this.loopt && !this.klaar;
    return { hand: h.map((k) => [k.i, k.t, k.n]), top: [G.top.t, G.top.n], kl: G.kl, jij: jij && open, wie: v.s.naam, schuld: G.schuld, mag: jij && open ? G.kan(i).map((k) => k.i) : [], er: open ? h.filter((k) => G.tussen(i, k)).map((k) => k.i) : [], gepakt: jij && G.gepakt, moi: w.moet > 0 ? 'moet' : w.vast ? 'gezegd' : jij && open && h.length === 2 && G.kan(i).length ? 'mag' : 'nee', rest: jij && open ? Math.round(this.bt * 10) / 10 : 0 };
  }
  besturing(s) { return { s: 'kaarten', ...this.staat(this.w.find((x) => x.s === s)) }; }
  stuur() { for (const w of this.w) if (!w.s.auto) this.bij(w.s, this.staat(w)); this.toon(); }
  kaartje(s, d) {   // berichten van de telefoon
    const w = this.w.find((x) => x.s === s); if (!w || !this.loopt || this.klaar) return;
    if (d.o === 'moi') { this.roepMoi(w); return; } if (this.wacht > 0.32 && d.o === 'pak') return;
    if (d.o === 'leg') { if (w.moet > 0 && this.P.hand[w.i].length === 1) { this.groep.meld(s, 'Eerst MOI! roepen!'); return; } if (!this.leg(w, Number(d.i), Number.isInteger(d.t) ? d.t : null)) this.bij(s, this.staat(w)); }
    else if (d.o === 'pak') this.pak(w);
  }

  // ------------------------------------------------------------ zetten
  klaarzetten() {
    for (const w of this.w) { w.lab = ui.label(w.s.naam, w.s.kleur, 'moikaart'); w.lab.innerHTML = `${esc(w.s.naam)} <b>0</b>`; w.tel = w.lab.querySelector('b'); }
    this.scorebord('<div class="moibord"><canvas width="204" height="306"></canvas><div><small></small><b></b><p></p><div class="mb-tijd"><i></i></div></div></div>', true); const q = document.querySelector('.moibord'); this.mb = q ? { c: q.querySelector('canvas'), op: q.querySelector('small'), wie: q.querySelector('b'), wat: q.querySelector('p'), t: q.querySelector('i') } : null; this.toon(); this.deelt = true; this.fx('kaart', { min: 0.05 });
  }
  toon() {
    const m = this.mb, G = this.P; if (!m?.c.isConnected) return; const s = `${G.top.i}|${G.kl}`; if (m.s !== s) { m.s = s; const x = m.c.getContext('2d'); x.clearRect(0, 0, 204, 306); tekenKaart(x, 204, 306, G.top); if (joker(G.top)) { x.beginPath(); x.arc(154, 52, 44, 0, TAU); x.fillStyle = TEKENS[G.kl].k; x.fill(); x.lineWidth = 8; x.strokeStyle = '#fff8e6'; x.stroke(); plaatje(x, TEKENS[G.kl].id, 154, 52, 30); } }
    const v = this.w[G.beurt]; m.op.textContent = 'Aan de beurt'; m.wie.textContent = v.s.naam; m.wie.style.color = v.s.kleur; m.wat.textContent = G.schuld ? `Pak er ${G.schuld}, of leg er een +2 op!` : joker(G.top) ? `Nu: ${TEKENS[G.kl].naam.toLowerCase()}` : `${TEKENS[G.kl].naam}, of ${typeof G.top.n === 'number' ? (G.top.n === 1 ? '1 stuk' : `${G.top.n} stuks`) : PEST[G.top.n].toLowerCase()}`;
  }
  duurBeurt() { return this.n > 6 ? 7 : 9; }
  naZet(rust = 0.5) {
    this.wacht = rust; this.bt = this.duurBeurt() + rust; const v = this.w[this.P.beurt]; for (const w of this.w) if (w !== v) w.vast = false; v.denk = [1.5, 1.05, 0.7][this.sterkte] + tussen(0, 0.7); this.stuur(); if (!v.s.auto) this.groep.tril(v.s, 45);
    for (const w of this.w) { w.er = null; if (w.s.auto && this.P.winnaar === null && this.P.hand[w.i].some((k) => this.P.tussen(w.i, k)) && Math.random() < [0.2, 0.45, 0.75][this.sterkte]) w.er = tussen(0.5, 1.2) + rust * 0.5; }
  }
  leg(w, id, t) {
    const G = this.P, voor = G.hand[w.i].length, k0 = G.hand[w.i].find((k) => k.i === id); if (k0 && joker(k0) && !(t >= 0 && t <= 3)) return false; const r = G.leg(w.i, id, t); if (!r) return false; const { k } = r; w.leg = 0.5; w.zien = Math.min(w.zien, G.hand[w.i].length); this.fan(w); this.gooi(w, k); this.fx('kaart', { n: k.i % 6 }); let rust = 0.45;
    if (r.er) { this.roep(w, 'Ertussen!'); this.fx('zwiep', { min: 0.1 }); this.groep.tril(w.s, [30, 30, 60]); }
    if (k.n === 'cola') { this.roep(w, `${TEKENS[t].naam}!`); this.fx('slurp', { min: 0.2 }); } else if (k.n === 'keer') { this.fx('whoosh', { min: 0.1 }); this.roep(w, 'Andersom!'); } else if (k.n === 'pak') { this.fx('bliep', { n: Math.min(12, G.schuld) }); if (G.winnaar === null) this.roep(this.w[G.beurt], `Pak er ${G.schuld}!`); }
    if (r.sla !== null && k.n === 'pauze' && r.sla !== w.i) { this.roep(this.w[r.sla], 'Even plassen!'); this.fx('deur', { min: 0.2 }); }
    if (r.rondje) { this.roep(w, 'Rondje van de zaak!', 2.2); this.fx('ting', { min: 0.1 }); this.fx('klok', { min: 0.5, v: 0.7 }); r.rondje.forEach(([j, l], q) => this.deel(this.w[j], l.length, 0.25 + q * 0.07)); rust = 1.0; }
    if (G.winnaar !== null) { this.wint(w); return true; }
    if (G.hand[w.i].length === 1 && voor > 1) { if (w.vast) this.zegt(w); else { w.moet = ROEP; w.kans = Math.random() < [0.7, 0.86, 0.97][this.sterkte] ? tussen(0.35, 1.5) : 99; this.groep.tril(w.s, [60, 40, 60, 40, 60]); } } this.naZet(rust); return true;
  }
  pak(w) {
    const r = this.P.pak(w.i); if (!r) return false; if (r.l.length) { this.deel(w, r.l.length); this.fx('kaart', { n: 3 }); } if (r.straf) { this.roep(w, `+${r.straf}!`); this.fx('ooh', { min: 1, v: 0.6 }); w.boos = 1.4; w.p.stemming = 'sip'; } else if (r.pas) this.roep(w, 'Pas', 0.9);
    if (r.door) this.naZet(0.35 + r.l.length * 0.08); else { this.bt = Math.min(this.bt, 5) + 0.5; w.denk = 0.7 + Math.random() * 0.4; this.stuur(); } return true;
  }
  roepMoi(w) { if (w.moet > 0) { w.moet = 0; this.zegt(w); this.stuur(); } else if (!w.vast && this.P.beurt === w.i && this.P.hand[w.i].length === 2) { w.vast = true; this.groep.tril(w.s, 30); this.bij(w.s, this.staat(w)); } }
  zegt(w) { w.vast = false; this.roep(w, 'MOI!', 2, 'groot'); this.fx('klaar', { min: 0.1 }); this.fx('ting', { min: 0.1 }); w.leg = 0.9; const q = w.p.obj.position; this.deeltjes.spuit({ pos: V(q.x, 2.7, q.z), soort: 'vonk', n: 34, kleur: [KLEUR.goud, '#fff', w.s.kleur], snel: 5 }); }
  wint(w) { this.winnaar = w; this.klaar = true; this.klaarTekst = `${w.s.naam} is uit!`; this.fx('jackpot'); this.fx('applaus', { n: 60 }); this.feest = 9; w.p.obj.position.y = 0.67; w.p.zet('staan'); w.p.emote('juich', 9); const q = w.p.obj.position; this.deeltjes.spuit({ pos: V(q.x, 3.2, q.z), n: 120, snel: 8 }); this.groep.tril(w.s, [40, 40, 120]); this.stuur(); }

  // ------------------------------------------------------------ kaarten in beeld
  fan(w) {   // de waaier in de hand van een poppetje
    const m = Math.min(16, w.zien), st = Math.min(0.2, 1.25 / Math.max(1, m)); for (let i = 0; i < m; i++) { const h = -(i - (m - 1) / 2) * st; _e.set(0, 0, h); _q.setFromEuler(_e); _s.setScalar(0.36); _p.set(-Math.sin(h) * 0.34, Math.cos(h) * 0.34 - 0.2, 0.002 + i * 0.006); w.f.setMatrixAt(i, _m.compose(_p, _q, _s)); } w.f.count = m; w.f.instanceMatrix.needsUpdate = true; if (w.tel) { const t = String(w.zien); if (w.tel.textContent !== t) { w.tel.textContent = t; w.lab.classList.toggle('laatste', w.zien === 1 && !this.deelt); } }
  }
  hand(w) { const h = w.k.ry; return V(w.k.x + Math.sin(h) * 0.7, 1.55, w.k.z + Math.cos(h) * 0.7); }
  gooi(w, k) { const m = this.kaart(k), van = this.hand(w); this.scene.add(m); const j = this.hoop.length; this.vlucht.push({ m, van, naar: V(TOP[0] + tussen(-0.09, 0.09), TOP[1] + 0.02 + Math.min(j, 8) * 0.012, TOP[2] + tussen(-0.07, 0.07)), t: 0, d: 0.36, h: 0.9, ry: w.k.ry, r1: tussen(-0.28, 0.28), klap: true }); }
  deel(w, n, na = 0) { for (let i = 0; i < n; i++) { const m = this.kaart(null); m.visible = false; this.scene.add(m); this.vlucht.push({ m, van: V(...STOK), naar: this.hand(w), t: -na - i * 0.09, d: 0.34, h: 0.7, ry: w.k.ry, naarHand: w }); } }
  vlieg(dt) {
    for (const f of this.vlucht.slice()) {
      f.t += dt; if (f.t < 0) continue; const q = klem(f.t / f.d, 0, 1), e = zacht(q), m = f.m; m.visible = true; m.position.lerpVectors(f.van, f.naar, e); m.position.y += Math.sin(q * P) * f.h; if (f.klap) m.rotation.set(-P / 2 * e, f.ry * (1 - e) + (1 - e) * P * 1.5, f.r1 * e); else m.rotation.set(-P / 2 * (1 - e), f.ry * e, (1 - q) * 3);
      if (q < 1) continue; this.vlucht.splice(this.vlucht.indexOf(f), 1); if (f.klap) { m.rotation.set(-P / 2, 0, f.r1); this.hoop.push(m); this.fx('tik', { min: 0.05, v: 0.5 }); if (this.hoop.length > 9) { const o = this.hoop.shift(); this.scene.remove(o); this.hoop.forEach((h, i) => { h.position.y = TOP[1] + i * 0.012; }); } } else { this.scene.remove(m); }
    }
  }
  roep(w, tekst, duur = 1.5, klas = '') { w.roept?.d?.remove(); w.roept = { d: ui.label(tekst, w.s.kleur, `praat ${klas}`), t: duur }; }

  bot(s, dt) {
    const w = this.w.find((x) => x.s === s), G = this.P; if (!w || this.klaar) return; if (w.moet > 0 && w.kans < 90 && (w.kans -= dt) < 0) { this.roepMoi(w); return; } if (this.wacht > 0) return;
    if (w.er !== null && (w.er -= dt) < 0) { w.er = null; const k = G.hand[w.i].find((q) => G.tussen(w.i, q)); if (k && !(w.moet > 0 && G.hand[w.i].length === 1) && this.leg(w, k.i, null)) return; }
    if (G.beurt !== w.i || (w.denk -= dt) > 0) return; if (w.moet > 0 && G.hand[w.i].length === 1) { w.denk = 0.2; return; } const k = G.kies(w.i, this.sterkte); if (k) this.leg(w, k.i, joker(k) ? G.meest(w.i) : null); else this.pak(w);
  }
  update(dt) {
    const G = this.P; this.feest -= dt; this.cafe.beweeg(dt, this.feest > 0); this.zwenk += (G.kant - this.zwenk) * Math.min(1, dt * 5); this.ring.rotation.z -= dt * 0.7 * this.zwenk; this.ring.scale.x = this.zwenk < 0 ? -1 : 1; this.vlieg(dt);
    if (this.loopt && !this.klaar) {
      if (this.wacht > 0) this.wacht -= dt; this.bt -= dt; if (this.start0 === undefined) { this.start0 = 1; this.deelt = false; this.naZet(0.3); this.roep(this.w[G.beurt], 'Ik begin!'); }
      for (const w of this.w) if (w.moet > 0 && (w.moet -= dt) <= 0) { w.moet = 0; G.geef(w.i, 2); this.deel(w, 2); this.roep(w, 'Vergeten! +2', 2); this.fx('fout', { min: 0.2 }); w.boos = 1.8; w.p.stemming = 'sip'; this.stuur(); }
      if (this.bt <= 0) { const w = this.w[G.beurt]; if (!w.s.auto) this.groep.meld(w.s, 'Te laat!'); this.pak(w); if (G.beurt === w.i && G.gepakt && this.bt <= 0.6) this.bt = 3; }
    }
    if (this.mb?.t.isConnected) { const f = klem(this.bt / this.duurBeurt(), 0, 1); this.mb.t.style.transform = `scaleX(${(this.klaar || !this.loopt ? 1 : f).toFixed(3)})`; this.mb.t.classList.toggle('kort', f < 0.3); }
    for (const w of this.w) {
      const wil = this.deelt || this.loopt || this.klaar ? G.hand[w.i].length : 0; w.zt -= dt; if (w.zien < wil && w.zt < 0) { w.zt = this.deelt ? 0.2 : 0.1; w.zien++; if (this.deelt) this.fx('kaart', { n: (w.i + w.zien) % 6, min: 0.07, v: 0.7 }); this.fan(w); } else if (w.zien > wil) { w.zien = wil; this.fan(w); } else if (w.zien === 0 && w.f.count) this.fan(w);
      if (w.leg > 0) w.leg -= dt; if (w.boos > 0 && (w.boos -= dt) <= 0) w.p.stemming = null; w.p.legt = klem(w.leg * 2.4, 0, 1); w.p.aanzet = G.beurt === w.i && this.loopt && !this.klaar ? 1 : 0; w.p.update(dt); const o = w.p.obj.position; if (w.lab) { ui.volgLabel(w.lab, V(o.x, (this.winnaar === w ? 3.55 : 2.62), o.z), this.camera); w.lab.classList.toggle('beurt', G.beurt === w.i && this.loopt && !this.klaar); }
      if (w.roept?.d) { ui.volgLabel(w.roept.d, V(o.x, (this.winnaar === w ? 4.1 : 3.2), o.z), this.camera); if ((w.roept.t -= dt) < 0) { w.roept.d.remove(); w.roept = null; } }
    }
    const v = this.w[G.beurt], o = v.p.obj.position; this.wijzer.visible = this.loopt && !this.klaar; if (this.wijzer.visible) { const d = V(o.x, 3.3 + Math.sin(this.t * 6) * 0.09, o.z); if (this.wijzer.position.y < 1) this.wijzer.position.copy(d); else this.wijzer.position.lerp(d, Math.min(1, dt * 9)); this.wijzer.rotation.y += dt * 3; }
    this.camNaar(dt, o); super.update(dt);
  }
  camNaar(dt, o) {
    const A = this.A, ver = A * 0.55; if (this.winnaar) { const q = this.winnaar.p.obj.position; this.volg([q.x * 0.55, 3.9, q.z + 6.4 + Math.max(0, q.z) * 0.4], [q.x, 2.2, q.z], 2.4); return; }
    if (!this.loopt && !this.lopend) { this.drift += dt; const f = Math.min(1, this.drift / 14); this.volg([5.2 - f * 3.4, 3.6 + f * 0.9, 9.4 + f * 1.2], [-1.6 + f * 2.2, 2.6 - f * 0.5, -3 + f * 1.4], 1.6); return; } this.lopend = true; const x = this.klaar ? 0 : o.x * 0.07; this.volg([x * 1.6, 3.6 + ver * 0.5, 5.6 + ver * 1.62], [x, 1.72 + ver * 0.12, -0.6], 2.2);
  }
  einde() { for (const w of this.w) { w.moet = 0; if (w !== this.winnaar) { w.p.stemming = null; } } if (!this.winnaar) { const m = Math.min(...this.P.hand.map((h) => h.length)); for (const w of this.w) if (this.P.hand[w.i].length === m) { w.p.obj.position.y = 0.67; w.p.zet('staan'); w.p.emote('juich', 5); } this.feest = 5; } }
  get eindSub() { return this.winnaar ? 'Moi! Tot de volgende ronde.' : 'De minste kaarten wint'; }
  uitslag() { return this.w.map((w) => { const n = this.P.hand[w.i].length; return { spelers: [w.s], score: w === this.winnaar ? 100 : 50 - n, tekst: n ? `nog ${n} ${n === 1 ? 'kaart' : 'kaarten'}` : 'Uit!', niks: false }; }); }
}
