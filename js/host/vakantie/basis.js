// Basis van een vakantie-eiland: je loopt met de joystick een rondje, pakt munten, hoort praatjes en stapt aan het eind weer in de taxi.
import { MiniSpel, V, THREE, bouw, KLEUR, klem, tussen, hoekVerschil, Poppetje, ui, esc, TAU } from '../minigames/basis.js';
import { ruimOp } from '../../gedeeld/hulp.js';

const NUL = { x: 0, y: 0 }, muntG = () => bouw((b) => { b.cil(0.27, 0.27, 0.08, KLEUR.goud, { rx: Math.PI / 2, laag: 'metaal' }); b.ring(0.25, 0.035, '#fff0b8', { laag: 'metaal' }); b.doos(0.07, 0.24, 0.1, '#c98a12', { laag: 'metaal' }); });

// Iemand die kan praten in het tekstvak, net als Eppo en Douwe
export class Gast {
  constructor(naam, stem, pop, o = {}) { this.naam = naam; this.stem = stem; this.p = new Poppetje({ g: 'm', huid: 2, haar: 'kort', haarkleur: 1, hoed: 'geen', gezicht: 'blij', baard: 'geen', makeup: 'geen', top: 'tshirt', topkleur: 5, broek: 'kort', broekkleur: 10, schoen: 'bloot', obj: 'geen', ...pop }, { geenFiets: true, ...o }); this.obj = this.p.obj; this.obj.scale.setScalar(o.s || 1.2); }
  zet(x, z, ry = 0, y = 0) { this.obj.position.set(x, y, z); this.obj.rotation.y = ry; return this; }
  get praat() { return this.p.praat; } set praat(v) { this.p.praat = v; }
  doe(g) { const e = { juich: 'juich', lach: 'juich', wijs: 'zwaai', spreid: 'schouders' }[g]; if (e) this.p.emote(e, 1.6); }
}

export class Vakantie extends MiniSpel {
  // o: { route, taxi: [x, z], tijd, camera }
  constructor(ctx, o) {
    super(ctx, { fov: 36 }); this.o = o; this.blokken = []; this.gasten = []; this.praatjes = []; this.haltes = []; this.munten = []; this.dingen = []; this.n = 0; this.sul = 0; this.v = V(0, 0, 0); this.h = 0; this.vy = 0; this.halfweg = false; this.wp = 0; this.nat = 0; this.dronken = 0;
  }
  // Na het bouwen van de wereld: speler, munten en camera erin.
  start(speler) {
    const [x, z] = this.o.route[0]; this.p = new Poppetje({ ...speler.pop, obj: 'geen' }, { geenFiets: true }); this.p.obj.scale.setScalar(1.2); this.p.obj.position.set(x, 0, z); this.p.obj.rotation.y = this.o.kijk ?? Math.PI / 2; this.scene.add(this.p.obj); this.ring = bouw((b) => b.ring(0.62, 0.05, speler.kleur, { rx: Math.PI / 2, laag: 'gloei' })); this.scene.add(this.ring);
    for (const [mx, mz, n = 1, my = 0.75] of this.o.munten) { const m = muntG(); m.scale.setScalar(n > 1 ? 1.7 : 1); m.position.set(mx, my, mz); this.scene.add(m); this.munten.push({ m, n, y: my }); }
    // pijlen op de grond wijzen de weg
    const P = this.o.route, sh = new THREE.Shape(); sh.moveTo(-0.3, -0.25); sh.lineTo(0, 0.28); sh.lineTo(0.3, -0.25); sh.lineTo(0, -0.08); this.pijlen = bouw((b) => { for (let i = 1; i < P.length; i++) { const [ax, az] = P[i - 1], [bx, bz] = P[i], L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / 1.5)), h = Math.atan2(bx - ax, bz - az); for (let q = 0; q < n; q++) { const f = (q + 0.5) / n; b.vorm(sh, 0.012, KLEUR.goud, { x: ax + (bx - ax) * f, y: 0.035, z: az + (bz - az) * f, rx: Math.PI / 2, orde: 'YXZ', ry: h, laag: 'gloei' }); } } }, { schaduw: false }); this.scene.add(this.pijlen);
    this.camNaar(true); return this;
  }
  camNaar(direct = false) { const p = this.p.obj.position, q = this.o.camera || {}, x = klem(p.x * (q.mee ?? 0.92), -(q.maxX ?? 14), q.maxX ?? 14), c = [x + (q.dx || 0), (q.hoog ?? 6.2), p.z + (q.af ?? 9.0)], k = [x + (q.dx || 0) * 0.4, 1.35 + (q.kijkY || 0), p.z - 1.7]; if (direct) this.zetCamera(c, k); else this.volg(c, k, 4.5); }
  besturing() { return { s: 'pad', stick: 'vrij', titel: this.o.titel, sub: this.o.sub, stand: `${this.n} ${this.n === 1 ? 'munt' : 'munten'}`, knoppen: [{ k: 'A', letter: 'A', tekst: 'Springen', kleur: '#1fa35c', groot: 1 }] }; }
  knop(s, k) { if (s !== this.s || k !== 'A' || !this.loopt || this.sul > 0) return; if (this.h <= 0.01 && !this.zwemt) { this.vy = 7.2; this.fx('spring'); } }
  pak(n, tekst, p = this.p.obj.position) { this.n = Math.max(0, this.n + n); this.fx(n > 0 ? 'munt' : 'fout', { min: 0.03 }); if (n > 0) this.deeltjes.spuit({ pos: V(p.x, p.y + 1, p.z), soort: 'vonk', n: 8 + n * 4, kleur: [KLEUR.goud, '#fff'], snel: 3.4, leven: 0.5, maat: 0.35 }); this.roep(tekst || (n > 0 ? `+${n}` : `${n}`), p); this.bij(this.s, { stand: `${this.n} ${this.n === 1 ? 'munt' : 'munten'}` }); this.toon(); }
  toon() { this.scorebord(`<i style="background:${this.s.kleur}"></i>${esc(this.s.naam)} <b>${this.n}</b> ${this.n === 1 ? 'munt' : 'munten'}`); }
  roep(tekst, p) { const l = ui.label(tekst, this.s.kleur), q = V(p.x, p.y + 2.4, p.z); l.style.fontSize = '2.2rem'; let t = 0; const f = (dt) => { t += dt; q.y += dt * 1.3; ui.volgLabel(l, q, this.camera); if (t > 0.9) { l.remove(); this.elk.splice(this.elk.indexOf(f), 1); } }; this.elk.push(f); }
  ballon(waar, tekst, duur = 0) { if (this.kijkUit) return; const l = ui.label(tekst, '#fff', 'praat'), q = V(0, 0, 0); let t = 0; const T = duur || 1.7 + tekst.length * 0.045, f = (dt) => { t += dt; waar(q); ui.volgLabel(l, q, this.camera); if (t > T) { l.remove(); this.elk.splice(this.elk.indexOf(f), 1); } }; this.elk.push(f); }
  bijGids(dx = 0.7) { const o = this.gids.obj.position, p = this.p.obj.position, x = (o.x + p.x) / 2; this.volg([x + dx, 3.5, o.z + 8.0], [x, 0.45, o.z], 3.4); }
  // Een praatje dat afgaat als je langsloopt
  zegBij(gast, r, regels) { this.praatjes.push({ gast, r, regels, klaar: false }); return this; }
  klap(o) { this.sul = (o.duur ?? 0.8) + 0.45; this.v.multiplyScalar(0.3); this.p.klap({ grond: 0, plof: () => this.fx('plof', { min: 0.12, v: 0.6 }), ...o }); this.fx('au', { min: 0.2 }); this.groep.tril(this.s, [80, 40, 80]); }
  botsVrij(o) {
    for (const b of this.blokken) { if (b.uit?.()) continue; if (b.r) { const dx = o.x - b.x, dz = o.z - b.z, d = Math.hypot(dx, dz) || 0.01, R = b.r + 0.36; if (d < R) { o.x = b.x + dx / d * R; o.z = b.z + dz / d * R; } } else { const hx = b.b / 2 + 0.36, hz = b.d / 2 + 0.36, dx = o.x - b.x, dz = o.z - b.z; if (Math.abs(dx) < hx && Math.abs(dz) < hz) { if (hx - Math.abs(dx) < hz - Math.abs(dz)) o.x = b.x + Math.sign(dx || 1) * hx; else o.z = b.z + Math.sign(dz || 1) * hz; } } }
    const [x0, x1, z0, z1] = this.o.vak; o.x = klem(o.x, x0, x1); o.z = klem(o.z, z0, z1);
  }
  bot(dt) { const R = this.o.route, o = this.p.obj.position; let t = R[Math.min(this.wp + 1, R.length - 1)]; if (Math.hypot(t[0] - o.x, t[1] - o.z) < 0.9 && this.wp < R.length - 2) { this.wp++; t = R[this.wp + 1]; } const dx = t[0] - o.x, dz = t[1] - o.z, L = Math.hypot(dx, dz) || 1, j = this.s.joy, k = 0.82; j.x += (dx / L * k - j.x) * Math.min(1, dt * 8); j.y += (-dz / L * k - j.y) * Math.min(1, dt * 8); }
  stapSpeler(dt) {
    const p = this.p, o = p.obj.position; if (this.loopt && this.s.auto) this.bot(dt); this.sul -= dt; let j = this.loopt && this.sul <= 0 ? this.s.joy : NUL; if (this.dronken > 0) { this.dronken -= dt; const h = Math.sin(this.t * 2.3) * 0.75, c = Math.cos(h), q = Math.sin(h); j = { x: j.x * c - j.y * q, y: j.x * q + j.y * c }; if (Math.random() < dt * 2.2) p.stoot(Math.random() - 0.5, Math.random() - 0.5, 5); if (Math.random() < dt * 5) this.deeltjes.spuit({ pos: V(o.x, o.y + 2, o.z), soort: 'vonk', n: 1, kleur: ['#ffc53d', '#ff7ac0'], snel: 1, leven: 0.6, maat: 0.3 }); }
    const L = Math.hypot(j.x, j.y), snel = this.zwemt ? 2.7 : 5.5, f = 1 - Math.exp(-dt * (this.zwemt ? 3 : 10)); this.v.x += (j.x * snel - this.v.x) * f; this.v.z += (-j.y * snel - this.v.z) * f; o.x += this.v.x * dt; o.z += this.v.z * dt; this.botsVrij(o); if (L > 0.1 && !p.ligt) p.obj.rotation.y += hoekVerschil(p.obj.rotation.y, Math.atan2(j.x, -j.y)) * (1 - Math.exp(-dt * 13));
    const water = this.water && this.h < 0.2 && this.water(o.x, o.z); if (water && !this.zwemt) { this.zwemt = true; this.fx('plons'); this.deeltjes.spuit({ pos: V(o.x, 0, o.z), soort: 'sneeuw', n: 46, kleur: ['#bfe9ff', '#fff'], snel: 4.5, op: 6, maat: 0.28 }); this.inWater?.(); } else if (!water && this.zwemt) { this.zwemt = false; this.nat = 3; this.vy = 4.5; this.h = 0.05; }
    if (this.zwemt) { this.h += (-0.86 + Math.sin(this.t * 3) * 0.05 - this.h) * Math.min(1, dt * 9); this.vy = 0; if (L > 0.2 && Math.random() < dt * 14) this.deeltjes.spuit({ pos: V(o.x, 0, o.z), soort: 'sneeuw', n: 2, kleur: '#dff4ff', snel: 1.6, op: 2, maat: 0.18 }); } else { this.vy -= 20 * dt; this.h += this.vy * dt; if (this.h <= 0) { if (this.vy < -5) this.fx('land', { min: 0.1 }); this.h = 0; this.vy = 0; } }
    if (this.nat > 0) { this.nat -= dt; if (Math.random() < dt * 12) this.deeltjes.spuit({ pos: V(o.x + tussen(-0.3, 0.3), o.y + tussen(0.4, 1.6), o.z), soort: 'sneeuw', n: 1, kleur: '#cfefff', snel: 0.4, maat: 0.12, leven: 0.5 }); }
    o.y = this.h; p.snelheid = Math.hypot(this.v.x, this.v.z) / 3.6; if (this.sul <= 0) p.zet(this.h > 0.08 ? 'spring' : 'staan'); p.update(dt); this.ring.position.set(o.x, Math.max(0.05, this.zwemt ? 0.03 : 0.05), o.z); this.ring.visible = !p.ligt;
  }
  update(dt) {
    for (const g of this.gasten) { g.beweeg?.(dt, this.t); g.p.update(dt); } for (const d of this.dingen) d(dt, this.t); for (const q of this.munten) { q.m.rotation.y += dt * 2.6; q.m.position.y = q.y + Math.sin(this.t * 2.6 + q.m.position.x) * 0.09; }
    if (this.p) { this.stapSpeler(dt); const o = this.p.obj.position;
      if (this.loopt) {
        for (const q of this.munten.slice()) if (Math.hypot(q.m.position.x - o.x, q.m.position.z - o.z) < (q.n > 1 ? 1.1 : 0.95) && Math.abs(q.y - o.y - 0.7) < 1.5) { this.munten.splice(this.munten.indexOf(q), 1); const plek = q.m.position.clone(); ruimOp(q.m); this.pak(q.n, null, plek); }
        for (const q of this.praatjes) { const g = q.gast.obj ? q.gast.obj.position : q.gast; if (!q.klaar && Math.hypot(g.x - o.x, g.z - o.z) < q.r) { q.klaar = true; const t = q.regels[Math.floor(Math.random() * q.regels.length)]; if (q.gast.p) { q.gast.p.praat = true; this.klok.wacht(1.2).then(() => { q.gast.p.praat = false; }); } this.ballon((v) => v.set(g.x, (g.y || 0) + (q.gast.hoogte ?? 2.1), g.z), t); q.doe?.(); } }
        for (const h of this.haltes) if (!h.klaar && !this.pauze && (!h.als || h.als()) && Math.hypot(h.x - o.x, h.z - o.z) < h.r) { h.klaar = true; this.halte(h); }
        if (o.x > 7) this.halfweg = true;   // aan de overkant geweest: dan pas telt de taxi
        const [tx, tz] = this.o.taxi, bij = Math.hypot(tx - o.x, tz - o.z) < 1.7; if (bij && this.halfweg) this.klaar = true; else if (bij && !this.hint) { this.hint = true; this.ballon((v) => v.set(o.x, 2.6, o.z), 'Eerst een rondje lopen!', 1.8); }
      }
      if (!this.kijkUit) this.camNaar(); }
    super.update(dt);
  }
  async halte(h) { this.pauze = true; this.loopt = false; this.v.set(0, 0, 0); try { await h.doe(); } finally { this.pauze = false; if (!this.over) { this.s.stilte(); this.groep.scherm(this.s, this.besturing()); this.loopt = true; } } }
  // Het hele bezoek. Geeft het aantal verdiende munten terug.
  async speel() {
    if (this.kijkUit) { await this.klok.wacht(2.1); } await this.welkom(); this.kijkUit = false; this.s.stilte(); this.groep.scherm(this.s, this.besturing()); this.toon(); this.loopt = true; this.tijd = this.o.tijd; let haast = false; this.spel.actief = this;
    await this.klok.elk((dt) => { if (this.pauze) return false; this.tijd -= dt; ui.tijd(this.tijd); if (!haast && this.tijd < 10) { haast = true; this.haast?.(); } return this.klaar || this.tijd <= 0; });
    this.over = true; this.loopt = false; this.spel.actief = null; ui.tijd(null); this.s.stilte(); this.v.set(0, 0, 0); await this.afscheid(this.klaar); return this.n;
  }
}
export { MiniSpel, V, THREE, bouw, KLEUR, klem, tussen, Poppetje, ui, esc, TAU };
