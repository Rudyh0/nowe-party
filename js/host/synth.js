// Reserveorkest: maakt alle muziek en geluiden ter plekke met WebAudio. Wordt gebruikt zolang (of als) de echte opnames er niet zijn, zie geluid.js.
import { LIEDJES } from './liedjes.js';

const NOOT = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export function midi(n) { const m = /^([A-G])([#b]?)(-?\d)$/.exec(n); if (!m) throw new Error('noot? ' + n); return 12 * (Number(m[3]) + 1) + NOOT[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); }
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
const SOORT = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10], 6: [0, 4, 7, 9], m6: [0, 3, 7, 9], dim: [0, 3, 6, 9], 9: [0, 4, 10, 14], m7b5: [0, 3, 6, 10], sus: [0, 5, 7] };
export function akkoord(a) { const m = /^([A-G][#b]?)(.*)$/.exec(a); const r = midi(m[1] + '3') % 12; const s = SOORT[m[2]]; if (!s) throw new Error('akkoord? ' + a); return { r, s }; }

export class Synth {
  constructor() { this.ctx = null; this.vol = { muziek: 0.55, effect: 0.8 }; this.stil = false; this.nu = null; this.sfeerNu = null; this.laatst = {}; try { Object.assign(this.vol, JSON.parse(localStorage.getItem('nowe-volume') || '{}')); } catch { /* mag */ } }

  start() {
    if (this.ctx) { if (this.ctx.state !== 'running') this.ctx.resume?.()?.catch?.(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const c = this.ctx = new AC({ latencyHint: 'interactive' });
    this.meester = c.createGain(); this.pers = c.createDynamicsCompressor(); this.pers.threshold.value = -14; this.pers.ratio.value = 5; this.pers.attack.value = 0.004; this.pers.release.value = 0.2;
    this.meester.connect(this.pers).connect(c.destination);
    this.bus = {}; for (const n of ['muziek', 'effect', 'sfeer']) { this.bus[n] = c.createGain(); this.bus[n].connect(this.meester); }
    this.duik = c.createGain(); this.bus.muziek.disconnect(); this.bus.muziek.connect(this.duik).connect(this.meester);
    // zaalgalm
    const n = c.sampleRate * 1.6, ir = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2.6; }
    this.galm = c.createConvolver(); this.galm.buffer = ir; const gg = c.createGain(); gg.gain.value = 0.22; this.galm.connect(gg).connect(this.meester);
    const rn = c.sampleRate * 2; this.ruis = c.createBuffer(1, rn, c.sampleRate); const rd = this.ruis.getChannelData(0); for (let i = 0; i < rn; i++) rd[i] = Math.random() * 2 - 1;
    this.zetVolume();
    this.timer = setInterval(() => this.plan(), 70);
    if (this.wil) { const w = this.wil; this.wil = null; this.muziek(w); }
    if (this.wilSfeer) { const w = this.wilSfeer; this.wilSfeer = null; this.sfeer(w); }
  }
  zetVolume(o) {
    if (o) { Object.assign(this.vol, o); try { localStorage.setItem('nowe-volume', JSON.stringify(this.vol)); } catch { /* mag */ } }
    if (!this.ctx) return; const s = this.stil ? 0 : 1, t = this.ctx.currentTime;
    this.bus.muziek.gain.setTargetAtTime(this.vol.muziek * 1.15 * s, t, 0.05); const e = this.alleenMuziek ? 0 : s; this.bus.effect.gain.setTargetAtTime(this.vol.effect * e, t, 0.05); this.bus.sfeer.gain.setTargetAtTime(this.vol.effect * 0.95 * e, t, 0.05);
  }
  demp(f = 0.35, duur = 1) { if (!this.ctx) return; const g = this.duik.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(f, t, 0.05); g.setTargetAtTime(1, t + duur, 0.3); }

  // ------------------------------------------------------------ bouwstenen

  toon(o) {   // o: f, f2, d (duur), v, golf, a (aanzet), r (uitsterven), t (start), filter, q, bus, pan, galm, tril
    const c = this.ctx; if (!c) return null; const t = o.t ?? c.currentTime, d = o.d ?? 0.2, os = c.createOscillator(), g = c.createGain();
    os.type = o.golf || 'sine'; os.frequency.setValueAtTime(Math.max(1, o.f), t); if (o.f2) os.frequency.exponentialRampToValueAtTime(Math.max(1, o.f2), t + (o.glij ?? d)); if (o.stem) os.detune.value = o.stem;
    const a = o.a ?? 0.005, v = o.v ?? 0.2; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); if (o.houd) g.gain.setValueAtTime(v, t + Math.max(a, d - (o.r ?? 0.06))); g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(a + 0.01, d));
    let uit = g; os.connect(g);
    if (o.filter) { const f = c.createBiquadFilter(); f.type = o.filterSoort || 'lowpass'; f.frequency.setValueAtTime(o.filter, t); if (o.filter2) f.frequency.exponentialRampToValueAtTime(o.filter2, t + d); f.Q.value = o.q ?? 0.8; g.connect(f); uit = f; }
    if (o.pan) { const p = c.createStereoPanner(); p.pan.value = o.pan; uit.connect(p); uit = p; }
    if (o.tril) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = o.trilF || 5.5; lg.gain.value = o.tril; l.connect(lg).connect(os.frequency); l.start(t); l.stop(t + d + 0.05); }
    uit.connect(o.naar || this.bus[o.bus || 'effect']); if (o.galm) { const s = c.createGain(); s.gain.value = o.galm; uit.connect(s).connect(this.galm); }
    os.start(t); os.stop(t + d + 0.05); return os;
  }
  sis(o) {   // gefilterde ruis: o: d, v, filter, filter2, soort, q, t, a, bus
    const c = this.ctx; if (!c) return; const t = o.t ?? c.currentTime, d = o.d ?? 0.15, s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter();
    s.buffer = this.ruis; s.loop = true; f.type = o.soort || 'bandpass'; f.frequency.setValueAtTime(o.filter || 2000, t); if (o.filter2) f.frequency.exponentialRampToValueAtTime(o.filter2, t + d); f.Q.value = o.q ?? 0.9;
    const v = o.v ?? 0.2, a = o.a ?? 0.002; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(a + 0.01, d));
    s.connect(f).connect(g); let uit = g; if (o.pan) { const p = c.createStereoPanner(); p.pan.value = o.pan; g.connect(p); uit = p; } uit.connect(o.naar || this.bus[o.bus || 'effect']); if (o.galm) { const x = c.createGain(); x.gain.value = o.galm; uit.connect(x).connect(this.galm); }
    s.start(t, Math.random() * 1.5); s.stop(t + d + 0.05);
  }

  // ------------------------------------------------------------ instrumenten voor de muziek

  speel(inst, m, t, d, v, uit) {
    const f = hz(m), n = { t, naar: uit };
    switch (inst) {
      case 'bas': this.toon({ ...n, f, golf: 'triangle', d: Math.min(d * 1.1, 0.55), v: v * 0.62, a: 0.006, filter: 900, filter2: 260 }); this.toon({ ...n, f: f * 2, golf: 'sine', d: 0.09, v: v * 0.14 }); break;
      case 'tuba': this.toon({ ...n, f, golf: 'sawtooth', d: d * 0.85, v: v * 0.4, a: 0.02, filter: 520, filter2: 230, houd: 1 }); this.toon({ ...n, f, golf: 'triangle', d: d * 0.85, v: v * 0.35, a: 0.02 }); break;
      case 'piano': this.toon({ ...n, f, golf: 'triangle', d: d * 0.7 + 0.55, v: v * 0.26 }); this.toon({ ...n, f: f * 2.001, golf: 'sine', d: 0.45, v: v * 0.1 }); this.toon({ ...n, f: f * 4.01, golf: 'sine', d: 0.14, v: v * 0.05 }); break;
      case 'vibra': this.toon({ ...n, f, golf: 'sine', d: d + 0.75, v: v * 0.3, galm: 0.35 }); this.toon({ ...n, f: f * 3.98, golf: 'sine', d: 0.24, v: v * 0.09 }); this.toon({ ...n, f: f * 1.002, golf: 'sine', d: d + 0.6, v: v * 0.12 }); break;
      case 'koper': for (const s of [-7, 6]) this.toon({ ...n, f, golf: 'sawtooth', stem: s, d: d * 0.9 + 0.05, v: v * 0.13, a: 0.025, filter: 900, filter2: 2600, q: 1.4, houd: 1, galm: 0.18 }); break;
      case 'bel': this.toon({ ...n, f: f * 2, golf: 'sine', d: 0.9, v: v * 0.15, galm: 0.4 }); this.toon({ ...n, f: f * 5.43, golf: 'sine', d: 0.3, v: v * 0.05 }); break;
      case 'orgel': for (const [h, g] of [[0.5, 0.35], [1, 1], [2, 0.6], [3, 0.35], [4, 0.2]]) this.toon({ ...n, f: f * h, golf: 'sine', d: d * 0.96, v: v * 0.13 * g, a: 0.015, houd: 1, tril: f * h * 0.006, trilF: 6.4, galm: h === 1 ? 0.3 : 0 }); break;
      case 'accordeon': for (const s of [-11, 11]) this.toon({ ...n, f, golf: 'square', stem: s, d: d * 0.92, v: v * 0.075, a: 0.03, filter: 2300, houd: 1 }); this.toon({ ...n, f: f * 2, golf: 'sawtooth', d: d * 0.92, v: v * 0.03, a: 0.03, filter: 3000, houd: 1 }); break;
      case 'kermis': for (const [h, g] of [[1, 1], [2, 0.7], [4, 0.22]]) this.toon({ ...n, f: f * h, golf: 'square', d: d * 0.85, v: v * 0.055 * g, a: 0.012, filter: 3400, houd: 1 }); this.sis({ ...n, d: 0.03, v: v * 0.025, filter: 4200 }); break;
      case 'banjo': this.toon({ ...n, f, golf: 'sawtooth', d: 0.32, v: v * 0.22, a: 0.002, filter: 4200, filter2: 700, q: 2 }); this.toon({ ...n, f: f * 2.003, golf: 'triangle', d: 0.16, v: v * 0.1 }); break;
      case 'gitaar': this.toon({ ...n, f, golf: 'sawtooth', d: d + 0.45, v: v * 0.2, a: 0.003, filter: 2600, filter2: 520, q: 3, tril: f * 0.006, trilF: 6, galm: 0.35 }); break;
      case 'fluit': this.toon({ ...n, f, golf: 'sine', d: d * 0.96, v: v * 0.24, a: 0.05, houd: 1, tril: f * 0.012, galm: 0.6 }); this.sis({ ...n, d: d * 0.6, v: v * 0.012, filter: f * 2, q: 6 }); break;
      case 'synth': for (const s of [-6, 6]) this.toon({ ...n, f, golf: 'square', stem: s, d: d * 0.8, v: v * 0.085, a: 0.004, filter: 3200, filter2: 1100, houd: 1 }); break;
      case 'pluk': this.toon({ ...n, f, golf: 'square', d: 0.17, v: v * 0.13, a: 0.002, filter: 2600, filter2: 600 }); break;
      case 'strijk': for (const s of [-9, 0, 9]) this.toon({ ...n, f, golf: 'sawtooth', stem: s, d: d * 1.05, v: v * 0.06, a: 0.12, filter: 1500, houd: 1, r: 0.2, galm: 0.3 }); break;
    }
  }
  trom(s, t, v, uit) {
    const n = { t, naar: uit };
    switch (s) {
      case 'k': this.toon({ ...n, f: 135, f2: 44, glij: 0.09, d: 0.2, v: v * 0.75 }); break;
      case 's': this.sis({ ...n, d: 0.14, v: v * 0.3, filter: 2200, q: 0.5 }); this.toon({ ...n, f: 210, f2: 150, d: 0.09, v: v * 0.22, golf: 'triangle' }); break;
      case 'b': this.sis({ ...n, d: 0.16, v: v * 0.14, filter: 3600, q: 0.4, a: 0.02 }); break;
      case 'h': this.sis({ ...n, d: 0.045, v: v * 0.13, filter: 8200, soort: 'highpass' }); break;
      case 'o': this.sis({ ...n, d: 0.24, v: v * 0.12, filter: 7600, soort: 'highpass' }); break;
      case 'r': this.sis({ ...n, d: 0.22, v: v * 0.07, filter: 6400, q: 2 }); this.toon({ ...n, f: 3150, d: 0.16, v: v * 0.012, golf: 'square' }); break;
      case 'j': for (const f of [4100, 5230, 6420]) this.toon({ ...n, f, d: 0.09, v: v * 0.025, golf: 'triangle' }); this.sis({ ...n, d: 0.06, v: v * 0.06, filter: 7000, soort: 'highpass' }); break;
      case 'c': for (const q of [0, 0.012, 0.026]) this.sis({ t: t + q, naar: uit, d: 0.09, v: v * 0.2, filter: 1500, q: 0.9 }); break;
      case 'x': this.toon({ ...n, f: 1750, d: 0.035, v: v * 0.13, golf: 'square' }); break;
      case 't': this.toon({ ...n, f: 170, f2: 85, d: 0.26, v: v * 0.5 }); break;
      case 'p': this.toon({ ...n, f: 92, f2: 72, d: 0.75, v: v * 0.6 }); this.sis({ ...n, d: 0.1, v: v * 0.09, filter: 300 }); break;
      case 'w': this.toon({ ...n, f: 620, f2: 860, d: 0.05, v: v * 0.14, golf: 'triangle' }); break;
      case 'C': this.sis({ ...n, d: 1.1, v: v * 0.16, filter: 5200, soort: 'highpass' }); break;
    }
  }

  // ------------------------------------------------------------ muziek

  muziek(naam, o = {}) {
    if (!this.ctx) { this.wil = naam; return; }
    if (this.nu && this.nu.naam === naam) return;
    const t = this.ctx.currentTime;
    if (this.nu) { const oud = this.nu; oud.g.gain.cancelScheduledValues(t); oud.g.gain.setTargetAtTime(0, t, (o.fade ?? 0.6) / 3); setTimeout(() => oud.g.disconnect(), (o.fade ?? 0.6) * 1000 + 700); this.nu = null; }
    const l = naam && LIEDJES[naam]; if (!l) return;
    const g = this.ctx.createGain(); g.gain.value = 0.0001; g.gain.setTargetAtTime((l.vol ?? 1) * 0.65, t, 0.12); g.connect(this.bus.muziek);
    this.nu = { naam, l, g, start: t + 0.12, maat: 0, tempo: 1 };
    this.plan();
  }
  tempo(f) { if (this.nu) this.nu.tempo = f; }
  plan() {
    if (this.sfeerNu) this.planSfeer();
    const n = this.nu; if (!n) return; const c = this.ctx, vooruit = document.hidden ? 1.6 : 0.4;
    while (n.start < c.currentTime + vooruit) { if (n.start < c.currentTime - 1) n.start = c.currentTime + 0.05; n.start += this.planMaat(n, n.maat, n.start); n.maat++; }
  }
  planMaat(n, i, t0) {   // plant één maat en geeft de duur terug
    const l = n.l, tel = 60 / (l.bpm * n.tempo), T = l.tellen || 4, lang = l.akkoorden.length, k = i % lang, ronde = Math.floor(i / lang), sw = l.swing || 0;
    const tijd = (b) => { const h = Math.floor(b * 2 + 1e-6), f = b * 2 - h; const sch = h % 2 ? sw * 0.5 * (1 - f) : f * sw * 0.5; return t0 + (h / 2 + (f / 2) + sch) * tel; };
    const ak = l.akkoorden[k].split(' ').map(akkoord), akOp = (b) => ak[Math.min(ak.length - 1, Math.floor(b / T * ak.length))], volg = akkoord(l.akkoorden[(k + 1) % lang].split(' ')[0]);
    for (const s of l.stemmen) {
      if (s.vanaf && ronde % (s.van || 2) < s.vanaf) continue; if (s.alleen !== undefined && ronde % (s.van || 2) !== s.alleen) continue;
      const v = s.v ?? 0.5;
      if (s.m) {   // uitgeschreven melodie, per maat een stukje
        const stuk = s.m[k % s.m.length]; if (!stuk) continue; const q = stuk.split(' '), st = T / q.length;
        for (let a = 0; a < q.length; a++) { if (q[a] === '.' || q[a] === '-') continue; let L = 1; while (q[a + L] === '-') L++; for (const nt of q[a].split('+')) this.speel(s.i, midi(nt) + (s.oct || 0) * 12, tijd(a * st), L * st * tel, v, n.g); }
      } else if (s.b) {  // baslijn uit de akkoorden
        const B = (r) => { let m = 36 + r; if (m > 45) m -= 12; return m; };
        if (s.b === 'loop') for (let b = 0; b < T; b++) { const a = akOp(b), r = B(a.r); let m = [r, r + a.s[1], r + a.s[2], r + (a.s[3] ?? 12)][b % 4]; if (b === T - 1) { const d = B(volg.r); m = d + (Math.random() < 0.5 ? 1 : -1); } if (ak.length > 1 && b === T / 2) m = r; this.speel(s.i || 'bas', m, tijd(b), tel, v, n.g); }
        else if (s.b === 'oempa') for (let b = 0; b < T; b++) { const a = akOp(b), r = B(a.r); if (T === 3 ? b === 0 : b % 2 === 0) this.speel(s.i || 'tuba', b === 2 ? r + a.s[2] - 12 + (r < 33 ? 12 : 0) : r, tijd(b), tel * 0.8, v, n.g); }
        else if (s.b === 'acht') for (let b = 0; b < T; b += 0.5) { const a = akOp(b); this.speel(s.i || 'bas', B(a.r) + (b % 1 ? 12 : 0), tijd(b), tel * 0.45, v, n.g); }
        else { const p = s.b; for (let a = 0; a < p.length; a++) if (p[a] !== '.') { const b = a * T / p.length, q = akOp(b); this.speel(s.i || 'bas', B(q.r) + { 1: 0, 3: q.s[1], 5: q.s[2], 8: 12, 7: q.s[3] ?? 10 }[p[a]], tijd(b), tel * 0.5, v, n.g); } }
      } else if (s.ritme) {   // akkoordslagen
        const p = Array.isArray(s.ritme) ? s.ritme[k % s.ritme.length] : s.ritme; for (let a = 0; a < p.length; a++) if (p[a] !== '.') { const b = a * T / p.length, q = akOp(b); const onder = 60 + (s.oct || 0) * 12; let L = 1; while (p[a + L] === '-') L++; if (p[a] === '-') continue; for (const x of q.s) { let m = q.r + x; while (m < onder - 5) m += 12; while (m > onder + 8) m -= 12; this.speel(s.i, m, tijd(b), L * tel * T / p.length * 0.9, v * (p[a] === 'X' ? 1.25 : 0.9), n.g); } }
      } else if (s.arp) { const p = s.arp; for (let a = 0; a < p.length; a++) if (p[a] !== '.') { const b = a * T / p.length, q = akOp(b), x = Number(p[a]); let m = q.r + q.s[x % q.s.length] + 12 * Math.floor(x / q.s.length) + 60 + (s.oct || 0) * 12; this.speel(s.i, m, tijd(b), tel * T / p.length, v, n.g); } }
    }
    const laatste = k % 8 === 7;
    for (const [s, p0] of Object.entries(l.drums || {})) { const p = Array.isArray(p0) ? p0[k % p0.length] : p0; for (let a = 0; a < p.length; a++) if (p[a] !== '.') this.trom(s, tijd(a * T / p.length), (p[a] === 'X' ? 1 : 0.62) * (l.dv ?? 0.7), n.g); }
    if (laatste && l.vul !== false) for (let a = 0; a < 4; a++) this.trom(l.vul || 's', tijd(T - 1 + a * 0.25), 0.3 + a * 0.12, n.g);
    return T * tel;
  }

  // ------------------------------------------------------------ sfeer (achtergrondgeluid)

  sfeer(naam) {
    if (!this.ctx) { this.wilSfeer = naam; return; }
    if (this.sfeerNu?.naam === naam) return; const c = this.ctx, t = c.currentTime;
    if (this.sfeerNu) { const o = this.sfeerNu; o.g.gain.setTargetAtTime(0, t, 0.25); setTimeout(() => { o.stop.forEach((x) => { try { x.stop(); } catch { /* al gestopt */ } }); o.g.disconnect(); }, 1500); this.sfeerNu = null; }
    if (!naam) return;
    const g = c.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(0.5, t, 0.5); g.connect(this.bus.sfeer); const s = { naam, g, stop: [], volgende: t + 0.5 };
    const laag = (filter, q, v, lfo, diepte, soort = 'bandpass') => { const b = c.createBufferSource(); b.buffer = this.ruis; b.loop = true; const f = c.createBiquadFilter(); f.type = soort; f.frequency.value = filter; f.Q.value = q; const a = c.createGain(); a.gain.value = v; const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = lfo; lg.gain.value = v * diepte; l.connect(lg).connect(a.gain); b.connect(f).connect(a).connect(g); b.start(t, Math.random()); l.start(t); s.stop.push(b, l); };
    if (naam === 'casino') { laag(420, 1.6, 0.3, 0.31, 0.4); laag(900, 2.2, 0.12, 1.7, 0.6); laag(1500, 3, 0.05, 2.9, 0.8); }
    else if (naam === 'storm') { laag(5200, 0.4, 0.13, 0.2, 0.3, 'highpass'); laag(320, 0.9, 0.55, 0.13, 0.7); }
    else if (naam === 'stadion') { laag(600, 0.9, 0.32, 0.23, 0.5); laag(1100, 1.4, 0.14, 0.9, 0.6); }
    else if (naam === 'wind') { laag(480, 3, 0.3, 0.11, 0.8); }
    else if (naam === 'water') { laag(700, 0.7, 0.13, 0.21, 0.7); laag(260, 1.2, 0.2, 0.13, 0.6); }
    this.sfeerNu = s;
  }
  planSfeer() {
    const s = this.sfeerNu, c = this.ctx; if (s.volgende > c.currentTime + 0.2) return; const t = Math.max(c.currentTime, s.volgende), pan = Math.random() * 1.6 - 0.8, w = Math.random();
    if (s.naam === 'casino') {
      const ladder = [72, 76, 79, 81, 84, 88, 91];
      if (w < 0.5) { const n = 4 + Math.floor(Math.random() * 6); for (let i = 0; i < n; i++) this.toon({ t: t + i * 0.085, f: hz(ladder[Math.floor(Math.random() * 7)]), golf: 'square', d: 0.1, v: 0.022, pan, naar: s.g, filter: 3000 }); }
      else if (w < 0.75) for (let i = 0; i < 8; i++) this.toon({ t: t + i * 0.05 + Math.random() * 0.02, f: 3200 + Math.random() * 1500, d: 0.07, v: 0.03, golf: 'triangle', pan, naar: s.g });
      else if (w < 0.9) for (let i = 0; i < 3; i++) this.toon({ t: t + i * 0.13, f: hz(84 + i * 4), d: 0.4, v: 0.045, pan, naar: s.g }); else for (let i = 0; i < 5; i++) this.sis({ t: t + i * 0.12, d: 0.06, v: 0.05, filter: 1700 + Math.random() * 500, pan, naar: s.g });
      s.volgende = t + 0.5 + Math.random() * 1.6;
    } else if (s.naam === 'storm') { this.toon({ t, f: 70 + Math.random() * 30, f2: 35, d: 1.6, v: 0.25, a: 0.1, golf: 'triangle', pan, naar: s.g }); s.volgende = t + 3 + Math.random() * 4; } else if (s.naam === 'stadion') { if (w < 0.5) for (let i = 0; i < 4; i++) this.sis({ t: t + i * 0.33, d: 0.1, v: 0.1, filter: 1300, pan, naar: s.g }); s.volgende = t + 3 + Math.random() * 3; } else s.volgende = t + 2;
  }

  // ------------------------------------------------------------ effecten

  fx(naam, o = {}) {
    if (!this.ctx || this.stil) return; const nu = this.ctx.currentTime;
    if (nu - (this.laatst[naam] || 0) < (o.min ?? 0.03)) return; this.laatst[naam] = nu;
    const f = EFFECT[naam]; if (f) f(this, nu, o);
  }
  // Brabbelstemmetje: elke letter wordt een klankje.
  brabbel(letter, o) {
    if (!this.ctx || this.stil) return; const c = letter.toLowerCase().charCodeAt(0), kl = 'aeiou'.indexOf(letter.toLowerCase()); if (c < 97 || c > 122) return;
    const f = o.hoog * (1 + ((c * 7) % 11 - 5) * 0.022 + (Math.random() - 0.5) * 0.05), form = [820, 520, 380, 600, 420][kl < 0 ? c % 5 : kl] * (o.vorm || 1), t = this.ctx.currentTime;
    this.toon({ t, f, f2: f * (kl < 0 ? 0.92 : 1.06), golf: 'sawtooth', d: kl < 0 ? 0.055 : 0.085, v: (o.v ?? 0.24), a: 0.008, filter: form * 1.7, q: 5 }); this.toon({ t, f: f * 2, golf: 'triangle', d: 0.06, v: 0.05 }); if (kl < 0) this.sis({ t, d: 0.02, v: 0.04, filter: 2600 + c * 14 });
  }
}

const rij = (g, t, noten, st, o = {}) => noten.forEach((n, i) => { if (n) for (const x of [].concat(n)) g.toon({ t: t + i * st, f: hz(midi(x)), d: o.d ?? st * 1.6, v: o.v ?? 0.13, golf: o.golf || 'triangle', galm: o.galm ?? 0.2 }); });
export const EFFECT = {
  klik: (g, t) => g.toon({ t, f: 900, f2: 1300, d: 0.05, v: 0.12, golf: 'triangle' }),
  bliep: (g, t, o) => g.toon({ t, f: hz(72 + (o.n || 0)), d: 0.1, v: 0.12, golf: 'square', filter: 2600 }),
  kies: (g, t) => rij(g, t, ['E5', 'A5'], 0.06, { golf: 'square', v: 0.07 }),
  munt: (g, t, o) => { const n = (o.n || 0) % 8; g.toon({ t, f: hz(83 + n), d: 0.07, v: 0.12, golf: 'square', filter: 5000 }); g.toon({ t: t + 0.06, f: hz(88 + n), d: 0.34, v: 0.12, golf: 'square', filter: 5000 }); },
  muntweg: (g, t, o) => g.toon({ t, f: hz(76 - (o.n || 0) % 8), f2: hz(64 - (o.n || 0) % 8), d: 0.16, v: 0.14, golf: 'square', filter: 1800 }),
  stap: (g, t) => { g.sis({ t, d: 0.05, v: 0.07, filter: 900 }); g.toon({ t, f: 190, f2: 120, d: 0.05, v: 0.08 }); },
  tegel: (g, t, o) => { g.toon({ t, f: hz(67 + [0, 2, 4, 7, 9, 12, 14, 16, 19, 21][(o.n || 0) % 10]), d: 0.13, v: 0.13, golf: 'triangle' }); g.sis({ t, d: 0.04, v: 0.06, filter: 1100 }); },
  spring: (g, t) => g.toon({ t, f: 240, f2: 720, d: 0.2, v: 0.17, golf: 'square', filter: 1600 }),
  land: (g, t) => { g.sis({ t, d: 0.1, v: 0.18, filter: 380 }); g.toon({ t, f: 120, f2: 60, d: 0.12, v: 0.25 }); },
  dobbeltik: (g, t) => { g.toon({ t, f: 1250 + Math.random() * 500, d: 0.028, v: 0.07, golf: 'square' }); },
  dobbelhit: (g, t) => { g.toon({ t, f: 170, f2: 60, d: 0.2, v: 0.4 }); g.sis({ t, d: 0.12, v: 0.25, filter: 1600 }); rij(g, t + 0.05, ['C5', 'E5', 'G5', 'C6'], 0.045, { golf: 'square', v: 0.07 }); },
  goed: (g, t) => rij(g, t, ['G5', 'C6', 'E6'], 0.08, { golf: 'square', v: 0.08, d: 0.25 }),
  fout: (g, t) => { g.toon({ t, f: 196, d: 0.18, v: 0.13, golf: 'sawtooth', filter: 1200 }); g.toon({ t: t + 0.17, f: 146, d: 0.36, v: 0.14, golf: 'sawtooth', filter: 1000 }); },
  klaar: (g, t) => rij(g, t, ['C5', 'G5'], 0.09, { v: 0.14 }),
  meedoen: (g, t) => { rij(g, t, ['C5', 'E5', 'G5', 'B5', 'C6'], 0.06, { golf: 'square', v: 0.07 }); g.sis({ t, d: 0.3, v: 0.04, filter: 6000 }); },
  aftel: (g, t) => g.toon({ t, f: hz(69), d: 0.22, v: 0.2, golf: 'square', filter: 2400 }),
  start: (g, t) => { for (const n of ['A5', 'C#6', 'E6']) g.toon({ t, f: hz(midi(n)), d: 0.65, v: 0.1, golf: 'square', filter: 3600, galm: 0.4 }); },
  tik: (g, t) => g.toon({ t, f: 1500, d: 0.03, v: 0.1, golf: 'square' }),
  tijdom: (g, t) => { for (let i = 0; i < 3; i++) { g.toon({ t: t + i * 0.16, f: 880, d: 0.12, v: 0.13, golf: 'square', filter: 2600 }); } },
  fluitje: (g, t) => { for (const f of [2300, 2380]) g.toon({ t, f, d: 0.45, v: 0.09, golf: 'square', tril: 90, trilF: 28 }); },
  fanfare: (g, t) => { const s = 0.13; [['C5', 'E5', 'G5'], ['C5', 'E5', 'G5'], ['C5', 'E5', 'G5'], ['F5', 'A5', 'C6'], 0, ['D5', 'G5', 'B5'], ['E5', 'G5', 'C6']].forEach((a, i) => a && a.forEach((n) => g.speel('koper', midi(n), t + i * s, i > 5 ? 0.9 : s, 0.9, g.bus.effect))); g.trom('C', t + 6 * s, 1, g.bus.effect); for (const i of [0, 1, 2, 3, 5, 6]) g.trom('t', t + i * s, 0.8, g.bus.effect); },
  jingle: (g, t) => { [['E5', 'G5'], ['F5', 'A5'], ['G5', 'B5'], ['A5', 'C6']].forEach((a, i) => a.forEach((n) => g.speel('koper', midi(n), t + i * 0.1, i > 2 ? 0.6 : 0.1, 0.7, g.bus.effect))); g.trom('C', t + 0.3, 0.7, g.bus.effect); },
  womp: (g, t) => ['Bb3', 'A3', 'Ab3', 'G3'].forEach((n, i) => g.toon({ t: t + i * 0.27, f: hz(midi(n)), d: i > 2 ? 0.9 : 0.26, v: 0.17, golf: 'sawtooth', filter: 900, tril: i > 2 ? 7 : 0, houd: 1 })),
  applaus: (g, t, o) => { const n = o.n || 60; for (let i = 0; i < n; i++) { const q = Math.random(); g.sis({ t: t + q * 2.2, d: 0.03, v: 0.07 * (1 - q * 0.7), filter: 1100 + Math.random() * 1100, pan: Math.random() * 1.6 - 0.8 }); } for (let i = 0; i < 3; i++) g.toon({ t: t + 0.15 + i * 0.35, f: 1100 + i * 90, f2: 1900 + i * 100, d: 0.24, v: 0.03 }); },
  ooh: (g, t) => { for (let i = 0; i < 6; i++) { const f = 210 + i * 34; g.toon({ t: t + Math.random() * 0.08, f, f2: f * 0.8, d: 0.8, v: 0.045, a: 0.1, golf: 'sawtooth', filter: 620, pan: Math.random() - 0.5 }); } },
  donder: (g, t) => { g.sis({ t, d: 0.09, v: 0.5, filter: 3500, q: 0.3 }); g.sis({ t: t + 0.05, d: 2.4, v: 0.6, filter: 420, filter2: 60, soort: 'lowpass', galm: 0.5 }); g.toon({ t: t + 0.05, f: 68, f2: 28, d: 1.8, v: 0.5 }); },
  lach: (g, t) => { for (let i = 0; i < 7; i++) { const f = 128 - i * 5; g.toon({ t: t + i * 0.17, f: f * 1.25, f2: f * 0.8, d: 0.15, v: 0.3, a: 0.02, golf: 'sawtooth', filter: 780, q: 4, galm: 0.4 }); g.sis({ t: t + i * 0.17, d: 0.07, v: 0.09, filter: 900 }); } },
  beving: (g, t) => { g.sis({ t, d: 2.6, v: 0.55, filter: 130, soort: 'lowpass', a: 0.4 }); for (let i = 0; i < 16; i++) g.sis({ t: t + 0.3 + i * 0.13, d: 0.05, v: 0.1, filter: 1400 + Math.random() * 1800 }); g.toon({ t, f: 42, d: 2.4, v: 0.4, a: 0.4, tril: 8, trilF: 11 }); },
  hendel: (g, t) => { for (let i = 0; i < 5; i++) g.sis({ t: t + i * 0.035, d: 0.03, v: 0.14, filter: 900 + i * 120 }); g.toon({ t: t + 0.2, f: 210, f2: 90, d: 0.14, v: 0.26 }); },
  rol: (g, t) => g.toon({ t, f: 420 + Math.random() * 90, d: 0.03, v: 0.08, golf: 'square', filter: 1800 }),
  rolstop: (g, t, o) => { g.toon({ t, f: 180, f2: 90, d: 0.12, v: 0.3 }); g.toon({ t, f: hz(72 + (o.n || 0) * 4), d: 0.22, v: 0.12, golf: 'square', filter: 3000 }); },
  jackpot: (g, t) => { for (let i = 0; i < 20; i++) g.toon({ t: t + i * 0.07, f: hz([72, 76, 79, 84, 88, 91][i % 6]), d: 0.12, v: 0.09, golf: 'square', filter: 4200, galm: 0.2 }); for (let i = 0; i < 26; i++) g.toon({ t: t + 0.2 + i * 0.05, f: 2900 + Math.random() * 1900, d: 0.09, v: 0.045, golf: 'triangle' }); },
  kaart: (g, t) => g.sis({ t, d: 0.09, v: 0.2, filter: 1500, filter2: 4200 }),
  kras: (g, t) => g.sis({ t, d: 0.05, v: 0.1, filter: 3600 + Math.random() * 900 }),
  bal: (g, t) => g.toon({ t, f: 1900 + Math.random() * 400, d: 0.035, v: 0.08, golf: 'triangle' }),
  galop: (g, t) => { for (const q of [0, 0.075, 0.15]) g.toon({ t: t + q, f: 330 - q * 700, f2: 130, d: 0.05, v: 0.08, golf: 'triangle' }); },
  hinnik: (g, t) => g.toon({ t, f: 1300, f2: 480, d: 0.75, v: 0.12, golf: 'sawtooth', filter: 2300, tril: 110, trilF: 17 }),
  breek: (g, t) => { g.sis({ t, d: 0.13, v: 0.16, filter: 900 }); g.sis({ t: t + 0.05, d: 0.09, v: 0.09, filter: 1700 }); },
  plof: (g, t) => { g.toon({ t, f: 520, f2: 90, d: 0.13, v: 0.32 }); g.sis({ t, d: 0.06, v: 0.24, filter: 2400 }); },
  knal: (g, t) => { g.sis({ t, d: 0.7, v: 0.8, filter: 2600, filter2: 90, soort: 'lowpass', galm: 0.6 }); g.toon({ t, f: 150, f2: 32, d: 0.55, v: 0.7 }); g.sis({ t, d: 0.05, v: 0.5, filter: 5000, q: 0.3 }); },
  lont: (g, t) => g.sis({ t, d: 1.2, v: 0.09, filter: 5600, a: 0.05 }),
  vuurwerk: (g, t) => { g.toon({ t, f: 500, f2: 1700, d: 0.5, v: 0.03 }); g.sis({ t: t + 0.5, d: 0.6, v: 0.24, filter: 1300, filter2: 280, soort: 'lowpass', galm: 0.6 }); for (let i = 0; i < 9; i++) g.sis({ t: t + 0.65 + Math.random() * 0.7, d: 0.03, v: 0.05, filter: 5200, soort: 'highpass' }); },
  ballon: (g, t) => { g.sis({ t, d: 0.09, v: 0.42, filter: 1900, q: 0.4 }); g.toon({ t, f: 900, f2: 180, d: 0.06, v: 0.2 }); },
  pijl: (g, t) => g.sis({ t, d: 0.18, v: 0.12, filter: 1200, filter2: 3600 }),
  plons: (g, t) => { g.sis({ t, d: 0.4, v: 0.28, filter: 1100, filter2: 380 }); g.toon({ t: t + 0.05, f: 320, f2: 820, d: 0.13, v: 0.1 }); },
  haspel: (g, t) => g.toon({ t, f: 2300, d: 0.018, v: 0.07, golf: 'square' }),
  beet: (g, t) => { rij(g, t, ['A5', 'A5', 'E6'], 0.07, { golf: 'square', v: 0.1 }); },
  bots: (g, t) => { g.toon({ t, f: 150, f2: 55, d: 0.18, v: 0.45 }); g.sis({ t, d: 0.09, v: 0.25, filter: 700 }); },
  beuk: (g, t) => { g.toon({ t, f: 300, f2: 70, d: 0.2, v: 0.4, golf: 'triangle' }); g.sis({ t, d: 0.13, v: 0.32, filter: 1100 }); },
  trap: (g, t) => { g.toon({ t, f: 240, f2: 80, d: 0.12, v: 0.45 }); g.sis({ t, d: 0.05, v: 0.2, filter: 1700 }); },
  kop: (g, t) => { g.toon({ t, f: 420, f2: 210, d: 0.09, v: 0.3, golf: 'triangle' }); },
  goal: (g, t) => { EFFECT.applaus(g, t, { n: 70 }); for (let i = 0; i < 2; i++) for (const f of [349, 440, 523]) g.toon({ t: t + i * 0.3, f, d: i ? 0.8 : 0.24, v: 0.075, golf: 'sawtooth', filter: 1900 }); },
  schot: (g, t) => { g.sis({ t, d: 0.24, v: 0.42, filter: 3200, filter2: 300, soort: 'lowpass', galm: 0.35 }); g.toon({ t, f: 230, f2: 55, d: 0.1, v: 0.35 }); },
  ting: (g, t, o) => { g.toon({ t, f: 1700 + (o.n || 0) * 130, d: 0.35, v: 0.13, golf: 'triangle', galm: 0.3 }); g.toon({ t, f: 4310, d: 0.12, v: 0.045 }); },
  glas: (g, t) => { for (let i = 0; i < 7; i++) g.toon({ t: t + Math.random() * 0.09, f: 2300 + Math.random() * 3400, d: 0.13, v: 0.05, golf: 'triangle' }); g.sis({ t, d: 0.16, v: 0.18, filter: 5200, soort: 'highpass' }); },
  leeg: (g, t) => g.toon({ t, f: 700, d: 0.03, v: 0.12, golf: 'square' }),
  herlaad: (g, t) => { for (const q of [0, 0.11]) g.sis({ t: t + q, d: 0.04, v: 0.22, filter: 1900 + q * 4000 }); },
  rolbal: (g, t) => g.sis({ t, d: 0.75, v: 0.16, filter: 240, a: 0.1 }),
  gat: (g, t, o) => { g.toon({ t, f: 260, f2: 120, d: 0.13, v: 0.3 }); rij(g, t + 0.06, ['C6', 'E6', 'G6', 'C7'].slice(0, 1 + (o.n || 0)), 0.07, { golf: 'square', v: 0.08 }); },
  toeter: (g, t) => { for (const f of [370, 466]) g.toon({ t, f, d: 0.28, v: 0.1, golf: 'sawtooth', filter: 1800, houd: 1 }); },
  fietsbel: (g, t) => { for (const q of [0, 0.14]) for (const f of [2093, 2637]) g.toon({ t: t + q, f, d: 0.45, v: 0.07 }); },
  whoosh: (g, t) => g.sis({ t, d: 0.4, v: 0.2, filter: 500, filter2: 2700, a: 0.12 }),
  zwiep: (g, t) => g.sis({ t, d: 0.18, v: 0.16, filter: 2600, filter2: 700, a: 0.03 }),
  toverij: (g, t) => { for (let i = 0; i < 12; i++) g.toon({ t: t + i * 0.045, f: hz(84 + [0, 2, 4, 7, 9][i % 5] + 12 * Math.floor(i / 5)), d: 0.3, v: 0.05, galm: 0.5 }); },
  powerup: (g, t) => rij(g, t, ['G4', 'C5', 'E5', 'G5', 'C6', 'E6', 'G6'], 0.055, { golf: 'square', v: 0.08 }),
  slurp: (g, t) => { for (let i = 0; i < 4; i++) g.toon({ t: t + i * 0.11, f: 300 + i * 40, f2: 520 + i * 40, d: 0.08, v: 0.13, golf: 'triangle' }); },
  boer: (g, t) => g.toon({ t, f: 105, f2: 72, d: 0.5, v: 0.24, golf: 'sawtooth', filter: 620, q: 3, tril: 22, trilF: 27 }),
  camera: (g, t) => { g.sis({ t, d: 0.04, v: 0.25, filter: 3600 }); g.sis({ t: t + 0.09, d: 0.05, v: 0.2, filter: 2300 }); },
  verf: (g, t) => g.sis({ t, d: 0.25, v: 0.17, filter: 900, filter2: 400 }),
  sneeuwbal: (g, t) => { g.sis({ t, d: 0.15, v: 0.25, filter: 1500, q: 0.4 }); g.toon({ t, f: 260, f2: 130, d: 0.08, v: 0.16 }); },
  hond: (g, t) => { for (const q of [0, 0.22]) { g.toon({ t: t + q, f: 520, f2: 280, d: 0.12, v: 0.25, golf: 'sawtooth', filter: 1300, q: 3 }); } },
  kat: (g, t) => { g.toon({ t, f: 520, f2: 840, d: 0.2, v: 0.13, golf: 'sawtooth', filter: 1700, q: 4, houd: 1 }); g.toon({ t: t + 0.18, f: 840, f2: 460, d: 0.36, v: 0.13, golf: 'sawtooth', filter: 1500, q: 4 }); },
  brul: (g, t) => { g.toon({ t, f: 170, f2: 75, d: 0.9, v: 0.34, a: 0.06, golf: 'sawtooth', filter: 760, q: 2, tril: 26, trilF: 31 }); g.sis({ t, d: 0.8, v: 0.24, filter: 520, a: 0.06 }); },
  alien: (g, t) => { for (let i = 0; i < 6; i++) g.toon({ t: t + i * 0.09, f: 500 + (i * 577) % 900, f2: 700 + (i * 331) % 900, d: 0.1, v: 0.1 }); },
  mekker: (g, t) => g.toon({ t, f: 430, f2: 370, d: 0.7, v: 0.13, golf: 'sawtooth', filter: 1500, q: 3, tril: 38, trilF: 13 }),
  deur: (g, t) => { rij(g, t, ['E5', 'C5'], 0.3, { d: 0.6, v: 0.13 }); },
  gordijn: (g, t) => g.sis({ t, d: 0.9, v: 0.13, filter: 700, filter2: 1900, a: 0.3 }),
  pijlaf: (g, t) => { g.sis({ t, d: 0.7, v: 0.2, filter: 900, filter2: 4200 }); g.toon({ t, f: 500, f2: 1900, d: 0.6, v: 0.05 }); },
  boomrol: (g, t) => g.sis({ t, d: 1.6, v: 0.18, filter: 700, a: 0.2 }),
  balrol: (g, t) => g.sis({ t, d: 1.2, v: 0.14, filter: 300, a: 0.2 }),
  au: (g, t) => g.toon({ t, f: 520, f2: 330, d: 0.25, v: 0.14, golf: 'sawtooth', filter: 1400, q: 3 }),
  puck: (g, t, o) => { const q = o.v ?? 0.5; g.toon({ t, f: 1150 + q * 500, f2: 620, d: 0.045, v: 0.34, golf: 'triangle' }); g.sis({ t, d: 0.03, v: 0.3, filter: 3000 + q * 1500 }); g.toon({ t, f: 330, f2: 180, d: 0.05, v: 0.16 }); },
  puckwand: (g, t) => { g.toon({ t, f: 640, f2: 380, d: 0.05, v: 0.22, golf: 'triangle' }); g.sis({ t, d: 0.03, v: 0.16, filter: 1900 }); },
  goaldoos: (g, t) => { g.toon({ t, f: 240, f2: 95, d: 0.16, v: 0.4 }); for (let i = 0; i < 5; i++) { g.toon({ t: t + 0.09 + i * 0.055, f: 420 - i * 30, d: 0.04, v: 0.13 * (1 - i * 0.15), golf: 'triangle' }); g.sis({ t: t + 0.09 + i * 0.055, d: 0.03, v: 0.1, filter: 1300 }); } },
  flip: (g, t) => { g.toon({ t, f: 190, f2: 90, d: 0.045, v: 0.3, golf: 'square', filter: 1200 }); g.sis({ t, d: 0.025, v: 0.24, filter: 2400 }); },
  bumper: (g, t, o) => { g.toon({ t, f: 260, f2: 110, d: 0.07, v: 0.36 }); g.toon({ t, f: [1320, 1568, 1976][o.n || 0], d: 0.22, v: 0.1, golf: 'triangle', galm: 0.2 }); g.sis({ t, d: 0.03, v: 0.2, filter: 3200 }); },
  sling: (g, t) => { g.toon({ t, f: 420, f2: 170, d: 0.06, v: 0.3, golf: 'triangle' }); g.sis({ t, d: 0.03, v: 0.24, filter: 2800 }); },
  molen: (g, t) => { for (let i = 0; i < 9; i++) g.sis({ t: t + 0.03 * i + i * i * 0.004, d: 0.018, v: 0.16 * (1 - i * 0.08), filter: 2600 }); },
  muntin: (g, t) => { for (let i = 0; i < 4; i++) g.toon({ t: t + 0.05 + i * 0.075 + Math.random() * 0.02, f: 2300 + Math.random() * 900, d: 0.05, v: 0.07 * (1 - i * 0.18), golf: 'triangle' }); g.toon({ t: t + 0.38, f: 3100, f2: 2700, d: 0.09, v: 0.07, golf: 'triangle' }); },
  netbal: (g, t) => { g.sis({ t, d: 0.13, v: 0.08, filter: 3200, a: 0.05 }); g.sis({ t: t + 0.11, d: 0.1, v: 0.2, filter: 4200, filter2: 2600 }); },
  ringtik: (g, t) => { g.toon({ t, f: 520, f2: 470, d: 0.2, v: 0.16, golf: 'triangle' }); g.toon({ t, f: 1370, d: 0.1, v: 0.07, golf: 'triangle' }); g.sis({ t, d: 0.03, v: 0.16, filter: 1700 }); },
  bordtik: (g, t) => { g.toon({ t, f: 210, f2: 120, d: 0.1, v: 0.34, golf: 'triangle' }); g.sis({ t, d: 0.05, v: 0.2, filter: 900 }); },
  stuiter: (g, t) => { g.toon({ t, f: 150, f2: 78, d: 0.09, v: 0.4 }); g.sis({ t, d: 0.025, v: 0.1, filter: 800 }); },
  mep: (g, t) => { g.toon({ t, f: 340, f2: 85, d: 0.12, v: 0.5, golf: 'triangle' }); g.sis({ t, d: 0.06, v: 0.34, filter: 1500 }); g.toon({ t: t + 0.02, f: 900, f2: 1500, d: 0.09, v: 0.09, golf: 'triangle' }); },
  mepmis: (g, t) => { g.toon({ t, f: 170, f2: 80, d: 0.08, v: 0.3 }); g.sis({ t, d: 0.05, v: 0.16, filter: 700 }); },
  plopop: (g, t) => g.toon({ t, f: 260, f2: 620, d: 0.07, v: 0.14, golf: 'triangle' }),
  net: (g, t) => g.toon({ t, f: 1400, d: 0.05, v: 0.05 }),
  trommel: (g, t, o) => { const d = o.d || 1.5, n = Math.round(d * 24); for (let i = 0; i < n; i++) g.trom('s', t + i * d / n, 0.12 + 0.45 * i / n, g.bus.effect); g.trom('C', t + d, 0.9, g.bus.effect); g.trom('k', t + d, 1, g.bus.effect); },
};
