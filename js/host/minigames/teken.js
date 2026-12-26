// Tekenen en raden: wie de minigame begon tekent op de telefoon, de rest raadt mee in de chat. Wie het eerst raadt wint; raadt niemand het, dan wint de tekenaar.
import { verte } from '../landschap.js';
import { MiniSpel, V, THREE, bouw, KLEUR, tint, kies, schud, tussen, kerstboom, vlag, neon, basisLicht, Poppetje, sneeuwval, ui, D, Sier, doek, textuur, esc, el, geluid } from './basis.js';
import { WOORDEN, TEKENING, keur } from './woorden.js';
import { VERF, DIKTE } from '../../gedeeld/verf.js';

const BW = 1000, BH = 750, onthoud = [];
export class Teken extends MiniSpel {
  constructor(c) {
    super(c, { fov: 36 }); this.spiegel = [{ y: 0.03, vak: [-11.4, 11.4, -5.0, 5.8], kracht: 0.24, ruw: 0.07 }]; this.contactVloer = [{ y: -0.07, vak: [-20, 20, -17, 12] }, { y: 0.03, vak: [-11.4, 11.4, -5.2, 5.2] }]; const s = this.scene, L = this.L; s.fog = new THREE.Fog('#2b3f73', 40, 95); s.add(D.lucht('#0a1a3a', '#3a3a7a', '#ff9a5a', 110), verte('#3a3a7a', '#ff9a5a', { y: -1, zaad: 4 })); basisLicht(s, { vanaf: [4, 16, 13], bereik: 14, zon: 1.9, hemel: 0.95 }); const n = this.spelers.length;
    this.tekenaar = this.spelers[0]; const kan = WOORDEN.filter((w) => !onthoud.includes(w[0]) && (!this.tekenaar.auto || TEKENING[w[0]])); this.woord = kies(kan.length ? kan : WOORDEN.filter((w) => TEKENING[w[0]])); onthoud.push(this.woord[0]); if (onthoud.length > 60) onthoud.shift();
    // het schildersbord
    this.c = doek(1024, 768, () => {}); this.x = this.c.getContext('2d'); this.t2 = textuur(this.c); const bx = this.bx = -3.35, by = this.by = 5.05, bz = -2, br = 9.9, ho = br * 0.75;
    const vel = new THREE.Mesh(new THREE.PlaneGeometry(br, ho), new THREE.MeshBasicMaterial({ map: this.t2, toneMapped: false })); vel.position.set(bx, by, bz + 0.2); s.add(vel);
    s.add(bouw((b) => {
      b.cil(60, 60, 0.1, '#9db2de', { y: -0.12, seg: 40, stof: 'sneeuw' }); b.doos(23, 0.3, 11, '#a8652f', { y: -0.12, z: 0.4, r: 0.1, onder: '#6b3d20' }); for (let i = 0; i < 14; i++) b.doos(0.05, 0.02, 10.8, '#7a4a24', { x: -10.6 + i * 1.63, y: 0.04, z: 0.4, r: 0 });
      b.doos(br + 1.0, ho + 1.0, 0.3, '#8a5530', { x: bx, y: by, z: bz, r: 0.2, laag: 'glans' }); b.doos(br + 0.4, ho + 0.4, 0.34, KLEUR.goud, { x: bx, y: by, z: bz, r: 0.1, laag: 'glans' }); b.doos(br + 1.6, 0.34, 0.9, '#8a5530', { x: bx, y: by - ho / 2 - 0.55, z: bz + 0.3, r: 0.08 }); for (const k of [-1, 1]) { b.tussen(V(bx + k * 4.9, 0, bz - 0.4), V(bx + k * 3.6, 10.2, bz - 0.5), 0.17, '#7a4a2a'); } b.tussen(V(bx, 0, bz - 3), V(bx, 9.6, bz - 0.3), 0.17, '#7a4a2a');
      VERF.slice(0, 9).forEach((k, i) => { const x = bx - 3.6 + i * 0.9; b.cil(0.2, 0.17, 0.36, '#f2ead8', { x, y: by - ho / 2 - 0.2, z: bz + 0.5, seg: 12 }); b.cil(0.17, 0.17, 0.05, k, { x, y: by - ho / 2 - 0.02, z: bz + 0.5, seg: 12, laag: 'glans' }); });
      for (const [x, z, h] of [[-11.6, -4, 5.4], [12.4, -9.4, 6.6], [7.6, -9.2, 4.6]]) kerstboom(b, h, { x, z }, L, Math.round(x + 40)); b.cil(1.0, 1.15, 0.98, '#c21d36', { x: 2.3, y: 0.5, z: -0.4, seg: 24 }); b.cil(1.08, 1.08, 0.1, KLEUR.goud, { x: 2.3, y: 0.98, z: -0.4, seg: 24, laag: 'glans' }); D.cadeau(b, -10.2, 0, -1.2, 1.1, KLEUR.rood, '#fff', 0.4); D.cadeau(b, 10.3, 0, -2.6, 1.3, '#1d6fd1'); for (let i = 0; i < 9; i++) b.bol(0.16 + (i % 3) * 0.1, VERF[1 + i % 8], { x: -9 + i * 2.2, y: 0.05, z: 4.2 + (i % 2) * 0.5, sy: 0.12, laag: 'glans' });
    }));
    L.lijn([[bx - br / 2 - 0.36, by - ho / 2 - 0.36, bz + 0.3], [bx + br / 2 + 0.36, by - ho / 2 - 0.36, bz + 0.3], [bx + br / 2 + 0.36, by + ho / 2 + 0.36, bz + 0.3], [bx - br / 2 - 0.36, by + ho / 2 + 0.36, bz + 0.3], [bx - br / 2 - 0.36, by - ho / 2 - 0.36, bz + 0.3]], 0.5, [KLEUR.goud, '#fff', '#ff6b7d'], { soort: 'loop', snel: 1.3, maat: 0.5 });
    this.sier = new Sier(s, L, 13).straat({ R: 26, van: -0.75, tot: 0.95, y: -0.1, cz: 6, s: 1.35, vanaf: 5 }).rij({ van: [4.6, -5.2], tot: [11.8, -3.6], n: 11, naar: [3, 12], s: 1.25 }).slinger([-11, 9.4, -4], [-3.35, 10.4, -3]).slinger([-3.35, 10.4, -3], [11, 9.0, -5], 1.2).lantaarns([[3.4, 0, -2.4], [-9.6, 0, 1.4], [11.6, 0, 1.6]], 3).klaar(); this.vl = [['groningen', 6.4, -5.8], ['drenthe', 10, -6.2]].map(([q, x, z]) => { const f = vlag(q, 2.2, 1.5, { stok: 6 }); f.position.set(x, 0, z); s.add(f); return f; }); this.lampenAf(); s.add(sneeuwval(260, 34, 13, 20)); this.zetCamera([0, 4.9, 16.2], [0, 4.1, 0]);
    const raders = this.spelers.slice(1); this.w = this.spelers.map((sp) => { const t = sp === this.tekenaar, p = new Poppetje({ ...sp.pop, obj: 'geen' }, { geenFiets: true }); const i = raders.indexOf(sp), st = Math.min(1.75, 13 / Math.max(1, raders.length)); if (t) { p.obj.position.set(2.3, 1.03, -0.4); p.obj.rotation.y = -0.5; p.obj.scale.setScalar(1.35); p.g.hR.add(bouw((b) => { b.staaf(0.035, 0.5, '#c98a4a', { y: -0.02, rx: 1.2 }); b.kegel(0.07, 0.2, KLEUR.rood, { z: 0.34, y: 0.1, rx: 1.2 }); })); } else { p.obj.position.set((i - (raders.length - 1) / 2) * st - 0.6, 0.05, 3.6 - (raders.length > 7 && i % 2 ? 1.0 : 0)); p.obj.rotation.y = 0; p.obj.scale.setScalar(raders.length > 7 ? 1.0 : 1.12); } s.add(p.obj); return { s: sp, p, lab: null, wacht: tussen(6, 12), praat: null }; });
    this.lijnen = []; this.inkt = 0; this.punten = 0; this.chat = []; this.vuil = true; this.hint = false; this.winnaar = null; this.wis();
  }
  rol(s) { return s === this.tekenaar ? `Jij tekent: ${this.woord[0]}` : `${this.tekenaar.naam} tekent, jij raadt.`; }
  stappen(s) { return s === this.tekenaar ? [['teken', `Teken op je telefoon: ${this.woord[0].toUpperCase()}`], ['minmunt', 'Schrijf geen letters, dat is vals spelen.'], ['kroon', 'Raadt niemand het? Dan win jij.']] : null; }
  streepjes() { return this.woord[0].split('').map((q, i) => (q === ' ' ? '\u2002' : this.hint && !i ? q.toUpperCase() : '_')).join(' '); }
  besturing(s) { return s === this.tekenaar ? { s: 'teken', id: this.woord[0] + this.t, woord: this.woord[0], chat: this.chat.slice(-3) } : { s: 'raad', titel: `Wat tekent ${this.tekenaar.naam}?`, hint: this.streepjes(), chat: this.chat.slice(-8) }; }
  klaarzetten() { for (const w of this.w) w.lab = ui.label(w.s.naam, w.s.kleur); document.getElementById('vakken').append(this.lijst = el('<div class="chat"><h2 class="streepjes"></h2><ul></ul></div>')); this.bord(); }
  bord() { const h = this.lijst?.querySelector('h2'); if (h) { h.textContent = this.streepjes(); h.style.fontSize = `${Math.min(4.4, 38 / this.woord[0].length / 1.25)}rem`; } }

  // ------------------------------------------------------------ tekenen
  wis() { const x = this.x; x.fillStyle = '#fffdf6'; x.fillRect(0, 0, 1024, 768); this.vuil = true; }
  trek(l, van = 0) {
    const x = this.x, F = 1024 / BW, p = l.p; x.strokeStyle = x.fillStyle = l.k === 9 ? '#fffdf6' : VERF[l.k]; x.lineWidth = DIKTE[l.d] * F * (l.k === 9 ? 2.2 : 1); x.lineCap = x.lineJoin = 'round'; this.vuil = true;
    if (p.length <= 2) { x.beginPath(); x.arc(p[0] * F, p[1] * F, x.lineWidth / 2, 0, 7); x.fill(); return; } x.beginPath(); const a = Math.max(0, van - 2); x.moveTo(p[a] * F, p[a + 1] * F); for (let i = a + 2; i < p.length; i += 2) x.lineTo(p[i] * F, p[i + 1] * F); x.stroke();
  }
  streek(s, d) {   // berichten van de telefoon: begin, verder, terug, wis
    if (s !== this.tekenaar || !this.loopt) return; const pt = Array.isArray(d.p) ? d.p.slice(0, 400).map((v, i) => Math.round(Math.max(0, Math.min(i % 2 ? BH : BW, Number(v) || 0)))) : []; if (pt.length % 2) pt.pop();
    if (d.o === 'begin' && pt.length && this.punten < 60000) { const l = { k: Math.max(0, Math.min(9, d.k | 0)), d: Math.max(0, Math.min(DIKTE.length - 1, d.d | 0)), p: pt }; this.lijnen.push(l); this.nu = l; this.punten += pt.length; this.trek(l); this.fx('kras', { min: 0.12, v: 0.7 }); }
    else if (d.o === 'verder' && this.nu && pt.length && this.punten < 60000) { const l = this.nu, van = l.p.length; for (let i = 0; i < pt.length; i += 2) { const j = l.p.length; if (l.k !== 9) this.inkt += Math.hypot(pt[i] - l.p[j - 2], pt[i + 1] - l.p[j - 1]); l.p.push(pt[i], pt[i + 1]); } this.punten += pt.length; this.trek(l, van); this.fx('kras', { min: 0.14, v: 0.7 }); }
    else if (d.o === 'terug') { this.lijnen.pop(); this.nu = null; this.wis(); for (const l of this.lijnen) this.trek(l); }
    else if (d.o === 'wis') { this.lijnen = []; this.nu = null; this.wis(); this.fx('verf'); }
  }

  // ------------------------------------------------------------ raden
  raad(s, tekst) {
    const t = String(tekst ?? '').replace(/\s+/g, ' ').trim().slice(0, 40), w = this.w.find((x) => x.s === s); if (!t || !w || !this.loopt || this.klaar || s === this.tekenaar) return; if (this.t - (w.laatst ?? -9) < 0.35) return; w.laatst = this.t;
    const r = keur(t, this.woord); this.zeg(s, t, r === 'goed'); if (r === 'goed') { this.winnaar = s; this.klaar = true; this.klaarTekst = `${s.naam} heeft het!`; this.fx('goed'); w.p.emote('juich', 4); this.sier.juich(5); this.groep.tril(s, [30, 40, 80]); const p = w.p.obj.position; this.deeltjes.spuit({ pos: V(p.x, 2.6, p.z), n: 90, snel: 7 }); }
    else { this.fx('bliep', { n: this.chat.length % 5, min: 0.05 }); if (r === 'bijna') this.groep.meld(s, 'Bijna goed! Kijk naar de spelling.'); }
  }
  zeg(s, tekst, goed) {
    this.chat.push({ n: s.naam, k: s.kleur, t: tekst, g: goed ? 1 : 0 }); if (this.chat.length > 40) this.chat.shift(); const w = this.w.find((x) => x.s === s), li = el(`<li class="${goed ? 'goed' : ''}" style="--k:${s.kleur}"><b>${esc(s.naam)}</b><span>${esc(tekst)}</span></li>`), u = this.lijst?.querySelector('ul'); if (u) { u.append(li); while (u.children.length > 9) u.firstChild.remove(); }
    w.praat?.d.remove(); w.praat = { d: ui.label(tekst, s.kleur, 'praat'), t: 2.6 }; for (const x of this.spelers) this.bij(x, { chat: this.chat.slice(x === this.tekenaar ? -3 : -8) });
  }
  bot(s, dt) {
    const w = this.w.find((x) => x.s === s); if (!w || this.klaar) return;
    if (s === this.tekenaar) {   // stap voor stap een voorbeeld natekenen
      if (!this.plan) { const T = TEKENING[this.woord[0]]; this.plan = T ? T().map((l) => ({ ...l, p: l.p.slice() })) : []; this.stil = 1.2; } this.stil -= dt; if (this.stil > 0 || !this.plan.length) return; const l = this.plan[0], beeft = (v) => v + tussen(-3, 3);
      if (!l.bezig) { l.bezig = 1; this.streek(s, { o: 'begin', k: l.k, d: l.d, p: l.p.splice(0, 2).map(beeft) }); this.stil = 0.05; } else if (l.p.length) { this.streek(s, { o: 'verder', p: l.p.splice(0, 2).map(beeft) }); this.stil = 0.075; } else { this.plan.shift(); this.stil = tussen(0.4, 1.1); } return;
    }
    w.wacht -= dt; if (w.wacht > 0 || this.inkt < 250 || this.gelopen < 20) return; const bots = this.w.filter((x) => x.s.auto && x.s !== this.tekenaar).length, kans = Math.min(0.5, Math.max(0, (this.inkt - 900) / 9000)) * Math.min(1, Math.max(0, (this.gelopen - [100, 75, 45][this.sterkte]) / 90)) * [0.4, 0.6, 1][this.sterkte] / Math.sqrt(bots); w.wacht = tussen(8, 20);
    const woord = Math.random() < kans ? this.woord[0] : kies(WOORDEN.filter((q) => q !== this.woord))[0]; this.raad(s, Math.random() < 0.3 ? `Is het een ${woord}?` : Math.random() < 0.5 ? woord : `${woord}!`);
  }
  update(dt) {
    if (this.loopt && this.t - (this.tz ?? -99) > 10) { this.tz = this.t; this.bij(this.tekenaar, { rest: Math.round(this.tijd) }); }
    this.gelopen = (this.gelopen || 0) + (this.loopt ? dt : 0); for (const f of this.vl) f.wapper(this.t); if (this.loopt && !this.hint && this.tijd < 45) { this.hint = true; this.bord(); for (const s of this.spelers) if (s !== this.tekenaar) this.bij(s, { hint: this.streepjes() }); this.fx('klaar'); }
    if (this.vuil && this.t - (this.tv || 0) > 0.045) { this.vuil = false; this.tv = this.t; this.t2.needsUpdate = true; }
    for (const w of this.w) { w.p.update(dt); const p = w.p.obj.position, h = 2.15 * w.p.obj.scale.x; if (w.lab) ui.volgLabel(w.lab, V(p.x, w.s === this.tekenaar ? p.y + 3.7 : 0.5, p.z + 0.5), this.camera); if (w.praat) { ui.volgLabel(w.praat.d, V(p.x, h, p.z), this.camera); if ((w.praat.t -= dt) < 0) { w.praat.d.remove(); w.praat = null; } } } super.update(dt);
  }
  get eindSub() { return `Het was: ${this.woord[0]}`; }
  get tijdTekst() { return this.inkt > 200 ? 'Niet geraden!' : 'Tijd!'; }
  uitslag() {   // de rader wint; een goed getekend plaatje levert de tekenaar de tweede plaats op
    return this.w.map(({ s }) => { const t = s === this.tekenaar, win = this.winnaar ? s === this.winnaar : t && this.inkt > 200; return { spelers: [s], score: win ? 2 : t && this.winnaar ? 1 : 0, tekst: win ? (t ? 'Niemand raadde het' : 'Geraden!') : t ? (this.winnaar ? 'Goed getekend' : 'Niks getekend') : 'Niet geraden', niks: !win && !(t && this.winnaar) }; });
  }
}
export { tint, schud, geluid };
