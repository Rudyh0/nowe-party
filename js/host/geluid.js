// Muziek en geluiden van opnames: assets/geluid (herkomst en licenties staan in GELUID.md).
// Lukt het laden niet, dan speelt het reserveorkest uit synth.js, zodat het spel nooit stilvalt.
import { Synth } from './synth.js';

const MAP = 'assets/geluid/', AAN = 0.1;   // elke lus begint 0,1 s na het begin van het bestand
const HARD = { donder: 0.6, fanfare: 0.6, trommel: 0.7, knal: 0.8, jackpot: 0.75, goal: 0.75, beving: 0.75, start: 0.8, tegel: 0.9, stap: 0.55, tik: 0.7, dobbeltik: 0.8, rol: 0.8, haspel: 0.8, bliep: 0.8, net: 0.7, kras: 0.8 };   // zachter dan opgenomen
const VAST = new Set(['fanfare', 'jingle', 'goed', 'fout', 'start', 'aftel', 'klaar', 'meedoen', 'womp', 'powerup', 'jackpot', 'trommel', 'tegel', 'bliep', 'gat', 'rolstop', 'fluitje', 'tijdom', 'deur', 'goal', 'applaus', 'camera']);   // deze houden precies hun toonhoogte

class Geluid extends Synth {
  constructor() { super(); this.pak = null; this.klank = new Map(); this.rauw = new Map(); this.band = new Map(); this.plek = {}; this.vorige = {}; this.wens = 0; this.sfeerWens = 0; }

  start() {
    const eerste = !this.ctx; super.start(); if (!eerste || !this.ctx) return; this.slotKeten();
    this.effecten = this.haal('effecten.bin').then((b) => { const n = new DataView(b).getUint32(0, true), lijst = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))); this.pak = { b, begin: 4 + n, ...lijst }; this.warm(); }).catch(() => { this.pak = false; });
  }
  async haal(naam) { const r = await fetch(MAP + naam); if (!r.ok) throw new Error(naam + ' ' + r.status); return r.arrayBuffer(); }
  decodeer(b) { return new Promise((goed, fout) => { const p = this.ctx.decodeAudioData(b, goed, fout); p?.catch?.(fout); }); }
  async warm() { for (const [k, v] of Object.entries(this.pak.stuk)) if (v[1] < 26000) { try { await this.monster(k); } catch { /* dan straks het reserveorkest */ } } }   // korte geluiden alvast klaarzetten

  // ------------------------------------------------------------ effecten

  monster(k) {   // geeft een AudioBuffer, of een belofte daarvan
    const al = this.klank.get(k); if (al) return al; const s = this.pak.stuk[k]; if (!s) return null;
    const p = this.decodeer(this.pak.b.slice(this.pak.begin + s[0], this.pak.begin + s[0] + s[1])).then((b) => { this.klank.set(k, b); return b; }); this.klank.set(k, p); p.catch(() => this.klank.set(k, null)); return p;
  }
  voorbereid(...namen) { if (this.ctx && this.pak) for (const n of namen) for (let i = 0; i < (this.pak.aantal[n] || 0); i++) this.monster(`${n}:${i}`); }   // nu alvast uitpakken, zodat het straks niet hapert
  kies(naam, o) {   // welke opname van dit geluid?
    const n = this.pak.aantal[naam]; if (n === 1) return 0;
    if (naam === 'trommel') return (o.d || 1.4) < 1.25 ? 0 : o.d < 1.8 || !o.d ? 1 : 2;
    if (naam === 'tegel' || naam === 'bliep') { const i = o.n || 0; return i < n ? i : n - 5 + (i - n) % 5; }
    if (naam === 'kegels') return Math.min(n - 1, o.n || 0); if (naam === 'munt') return (o.n ?? Math.floor(Math.random() * 3)) % n; if (naam === 'gat' || naam === 'rolstop' || naam === 'bumper') return Math.min(n - 1, o.n || 0);
    let i = Math.floor(Math.random() * n); if (i === this.vorige[naam]) i = (i + 1) % n; this.vorige[naam] = i; return i;
  }
  fx(naam, o = {}) {
    if (!this.ctx || this.stil || this.alleenMuziek || this.ctx.state !== 'running') return; if (!this.pak || !this.pak.aantal[naam]) return super.fx(naam, o);
    const nu = this.ctx.currentTime; if (nu - (this.laatst[naam] || 0) < (o.min ?? 0.03)) return; this.laatst[naam] = nu;
    const b = this.monster(naam + ':' + this.kies(naam, o)); if (!b) return;
    if (b.then) b.then((x) => { if (this.ctx.currentTime - nu < 0.5) this.speelAf(x, naam, o); }).catch(() => {}); else this.speelAf(b, naam, o);
  }
  rustig(aan) { this.alleenMuziek = aan; if (this.ctx) this.zetVolume(); }   // plaspauze: geen enkel geluidje van het spel, alleen muziek
  // De jingle van de reclame. Het beeld vraagt met reclameTijd() hoe ver het geluid is, zodat het precies gelijk loopt.
  async reclame() {
    this.stopReclame(); const nr = this.reclameNr; if (!this.ctx) return; try { const b = await Promise.race([this.nummer('reclame'), new Promise((_, af) => setTimeout(() => af(new Error('te laat')), 4000))]), c = this.ctx, s = c.createBufferSource(), g = c.createGain(); if (c.state !== 'running' || nr !== this.reclameNr) return; s.buffer = b; s.connect(g).connect(this.bus.effect); const t = c.currentTime + 0.06; s.start(t); this.reclameVan = t; this.reclameBron = s; s.onended = () => { g.disconnect(); }; } catch { /* dan zonder geluid */ }
  }
  // Eén nummer van begin tot eind, voor de slotshow. tijd() loopt gelijk met wat er uit de luidspreker komt, zodat het vuurwerk precies op de tel valt.
  async slotnummer(eigen = null) { if (!this.ctx) return null; if (eigen) try { const r = await fetch(eigen); if (r.ok) { const b = await this.decodeer(await r.arrayBuffer()); if (Math.abs(b.duration - 31.05) < 0.6) return { b, van: 0.01, hard: await this.gelijkAan(b) }; console.warn('Het finalenummer hoort 31 seconden te duren; we nemen het nummer van het spel.'); } } catch { /* dan ons eigen nummer */ } try { const b = await this.decodeer((await this.bestand('muz_slot')).slice(0)); return { b, van: AAN, hard: await this.gelijkAan(b) }; } catch { return null; } }
  // Het finalenummer heeft een eigen weg naar buiten, met een begrenzer erachter. Zo is het net zo hard als een fanfare of een jackpot, en niet zo zacht als achtergrondmuziek.
  slotKeten() { const c = this.ctx, b = this.bus.slot = c.createGain(), l = c.createDynamicsCompressor(); l.threshold.value = -4; l.knee.value = 3; l.ratio.value = 14; l.attack.value = 0.002; l.release.value = 0.12; b.connect(l).connect(c.destination); this.zetVolume(); }
  zetVolume(o) { super.zetVolume(o); if (!this.ctx || !this.bus.slot) return; const t = this.ctx.currentTime, v = this.stil ? 0 : Math.max(this.vol.effect, this.vol.muziek * 1.15); this.bus.slot.gain.setTargetAtTime(v, t, 0.05); if (this.lied_) this.bus.effect.gain.setTargetAtTime(this.stil ? 0 : this.vol.effect * 0.7, t, 0.05); }   // het vuurwerk gaat iets zachter, anders vecht het met het nummer
  // Hoe hard is dit nummer opgenomen? We meten het zoals de radio dat doet (stille stukken tellen niet mee) en geven terug hoeveel harder of zachter het moet.
  async gelijkAan(b, doel = -12) {
    try {
      const c = new OfflineAudioContext(b.numberOfChannels, b.length, b.sampleRate), s = c.createBufferSource(), hoog = c.createBiquadFilter(), laag = c.createBiquadFilter(); s.buffer = b; hoog.type = 'highshelf'; hoog.frequency.value = 1500; hoog.gain.value = 4; laag.type = 'highpass'; laag.frequency.value = 38; laag.Q.value = -6; s.connect(hoog).connect(laag).connect(c.destination); s.start(); const u = await c.startRendering();
      const n = Math.round(b.sampleRate * 0.4), blok = []; for (let i = 0; i + n <= u.length; i += n >> 1) { let m = 0; for (let k = 0; k < u.numberOfChannels; k++) { const d = u.getChannelData(k); let q = 0; for (let j = i; j < i + n; j += 2) q += d[j] * d[j]; m += q / (n / 2); } blok.push(u.numberOfChannels > 1 ? m : m * 2); }
      const db = (l) => -0.691 + 10 * Math.log10(l.reduce((p, q) => p + q, 0) / l.length), hoorbaar = blok.filter((m) => m > 1e-7); if (!hoorbaar.length) return 1; const grens = 10 ** ((db(hoorbaar) - 10 + 0.691) / 10); return Math.min(6, Math.max(0.25, 10 ** ((doel - db(hoorbaar.filter((m) => m > grens))) / 20)));
    } catch { return 1; }
  }
  speelLied({ b, van, hard = 1 }) {
    const c = this.ctx; if (!c) return null; const g = c.createGain(), maat = c.createGain(); maat.gain.value = hard; g.connect(maat).connect(this.bus.slot); this.lied_ = true; this.zetVolume(); let s = null, sinds = 0, plek = 0; const start = () => { s = c.createBufferSource(); s.buffer = b; s.connect(g); sinds = c.currentTime + 0.02; s.start(sinds, van + plek); }; start();
    return { tijd: () => (c.state === 'running' && s ? plek + c.currentTime - sinds - (c.outputLatency || 0) : null), pauze: (aan) => { if (aan && s) { plek = Math.max(0, plek + c.currentTime - sinds); try { s.stop(); } catch { /* al klaar */ } s.disconnect(); s = null; } else if (!aan && !s && plek < b.duration - van) start(); }, uit: (d) => { const t = c.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0.0001, t + d); }, stop: () => { try { s?.stop(); } catch { /* al klaar */ } g.disconnect(); s = null; this.lied_ = false; this.zetVolume(); } };
  }
  stopReclame() { this.reclameNr = (this.reclameNr || 0) + 1; this.reclameVan = null; try { this.reclameBron?.stop(); } catch { /* al klaar */ } this.reclameBron = null; }
  reclameTijd() { return this.ctx?.state === 'running' && this.reclameVan != null ? this.ctx.currentTime - this.reclameVan - (this.ctx.outputLatency || 0) : null; }
  tvRuis(d = 0.6) {   // sneeuw op de beeldbuis
    if (!this.ctx || this.stil) return; const c = this.ctx, n = Math.floor(c.sampleRate * d), b = c.createBuffer(1, n, c.sampleRate), a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 0.6; const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); f.type = 'bandpass'; f.frequency.value = 3200; f.Q.value = 0.5; g.gain.value = 0.16; s.buffer = b; s.connect(f).connect(g).connect(this.bus.effect); s.start(); s.onended = () => g.disconnect();
  }
  speelAf(b, naam, o) {
    const c = this.ctx, s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = o.toon ?? (VAST.has(naam) ? 1 : 0.95 + Math.random() * 0.1);
    let v = (HARD[naam] ?? 1) * (o.v ?? 1); if (naam === 'applaus' && o.n) v *= Math.min(1.25, 0.5 + o.n / 160); g.gain.value = v; s.connect(g); let uit = g;
    if (o.pan) { const p = c.createStereoPanner(); p.pan.value = o.pan; g.connect(p); uit = p; } uit.connect(this.bus.effect); s.start(); s.onended = () => { g.disconnect(); if (uit !== g) uit.disconnect(); };
  }

  // ------------------------------------------------------------ muziek

  bestand(naam) { let p = this.rauw.get(naam); if (!p) { p = this.haal(naam + '.mp3'); this.rauw.set(naam, p); p.catch(() => this.rauw.delete(naam)); } return p; }
  async nummer(naam) {   // uitgepakte muziek is groot: we bewaren de laatste drie
    let p = this.band.get(naam); if (p) { this.band.delete(naam); this.band.set(naam, p); return p; }
    p = this.bestand(naam).then((b) => this.decodeer(b.slice(0))); this.band.set(naam, p); p.catch(() => this.band.delete(naam));
    for (const k of this.band.keys()) { if (this.band.size <= 4) break; if (k !== this.nu?.bestand && k !== this.sfeerNu?.bestand && k !== naam) this.band.delete(k); } return p;
  }
  alvast(...namen) { if (!this.ctx) return; for (const n of namen) this.bestand('muz_' + n).catch(() => {}); }   // vast ophalen, zodat er straks geen stilte valt

  alvastBestand(naam) { if (this.ctx) this.bestand(naam).catch(() => {}); }
  klaarzetten(naam) { if (this.ctx) this.nummer('muz_' + naam).catch(() => {}); }   // ook alvast uitpakken: straks meteen nodig

  muziek(naam, o = {}) {
    if (!this.ctx) { this.wil = naam; return; } if ((this.nu?.naam ?? this.komt) === naam) return;
    const wens = ++this.wens, t = this.ctx.currentTime, oud = this.nu;
    if (oud) { const f = o.fade ?? 0.6; if (oud.bron) this.plek[oud.naam] = this.waar(oud); oud.g.gain.cancelScheduledValues(t); oud.g.gain.setValueAtTime(oud.g.gain.value, t); oud.g.gain.setTargetAtTime(0, t, f / 3); setTimeout(() => { try { oud.bron?.stop(); } catch { /* al gestopt */ } oud.g.disconnect(); }, f * 1000 + 900); this.nu = null; }
    this.komt = naam || null; if (!naam) return;
    this.nummer('muz_' + naam).then((b) => { if (wens !== this.wens) return; this.komt = null; this.band_(naam, b, o); }).catch(() => { if (wens !== this.wens) return; this.komt = null; super.muziek(naam, o); });
  }
  band_(naam, b, o) {
    const c = this.ctx, t = c.currentTime, s = c.createBufferSource(), g = c.createGain(), lus = LUS[naam] || b.duration - 0.6; s.buffer = b; s.loop = true; s.loopStart = AAN; s.loopEnd = AAN + lus;
    const verder = VERDER.has(naam) ? this.plek[naam] || 0 : 0; g.gain.value = verder ? 0.0001 : 0.6; g.gain.setTargetAtTime(1, t, verder ? 0.35 : 0.03); s.connect(g).connect(this.bus.muziek); s.start(t, AAN + verder % lus);
    this.nu = { naam, bestand: 'muz_' + naam, g, bron: s, lus, sinds: t, begin: verder, tempo: 1 };
  }
  waar(n) { return (n.begin + (this.ctx.currentTime - n.sinds) * n.tempo) % n.lus; }
  tempo(f) { const n = this.nu; if (!n) return; if (!n.bron) return super.tempo(f); n.begin = this.waar(n); n.sinds = this.ctx.currentTime; n.tempo = f; n.bron.playbackRate.setTargetAtTime(f, this.ctx.currentTime, 0.12); }
  plan() { if (this.sfeerNu && !this.sfeerNu.bron) this.planSfeer(); if (this.nu && !this.nu.bron) { const s = this.sfeerNu; this.sfeerNu = null; super.plan(); this.sfeerNu = s; } }

  // ------------------------------------------------------------ sfeer

  sfeer(naam) {
    if (!this.ctx) { this.wilSfeer = naam; return; } if ((this.sfeerNu?.naam ?? null) === (naam || null) && !this.sfeerKomt) return; const wens = ++this.sfeerWens, t = this.ctx.currentTime, oud = this.sfeerNu; this.sfeerKomt = naam;
    if (oud?.bron) { oud.g.gain.setTargetAtTime(0, t, 0.35); setTimeout(() => { try { oud.bron.stop(); } catch { /* al gestopt */ } oud.g.disconnect(); }, 2000); this.sfeerNu = null; } else if (oud) super.sfeer(null);
    if (!naam) { this.sfeerKomt = null; return; }
    this.nummer('lus_' + naam).then((b) => { if (wens !== this.sfeerWens) return; this.sfeerKomt = null; const c = this.ctx, s = c.createBufferSource(), g = c.createGain(), lus = SFEER[naam] || b.duration - 0.4; s.buffer = b; s.loop = true; s.loopStart = AAN; s.loopEnd = AAN + lus; g.gain.value = 0; g.gain.setTargetAtTime(1, c.currentTime, 0.6); s.connect(g).connect(this.bus.sfeer); s.start(0, AAN + Math.random() * lus); this.sfeerNu = { naam, bestand: 'lus_' + naam, g, bron: s, stop: [] }; })
      .catch(() => { if (wens !== this.sfeerWens) return; this.sfeerKomt = null; super.sfeer(naam); });
  }
}
const VERDER = new Set(['bord', 'lobby', 'titel']);   // deze gaan verder waar ze gebleven waren
// lengte van elke lus in seconden
const LUS = { spring: 73.84615, bord: 111.30435, titel: 121.90476, lobby: 116.36363, show: 61.93549, quiz: 66.20689, douwe: 110.76923, gok: 68.57143, race: 46.82927, western: 102.85714, vissen: 76.8, strijd: 51.89188, kermis: 65.45454, voetbal: 60.0, spanning: 41.73914, finale: 62.60868, bowl: 54.68354, teken: 123.87098, sneeuw: 92.53011, bowlen: 65.08474, spleef: 54.08451, zombie: 50.52633, cherso: 60, villa: 73.84615, slinger: 50.52633, schans: 70.2439, moi: 67.36841, oliebol: 74.80519, golf: 68.57143, pool: 83.07692, hockey: 51.89188, flipper: 50.23256, pushen: 65.08474, mep: 53.33333, basket: 73.84615 };
const SFEER = { casino: 22.8, storm: 18.8, stadion: 16.8, wind: 14.8, water: 16.8, dorp: 20.8, race: 14.8 };
export const geluid = new Geluid();
