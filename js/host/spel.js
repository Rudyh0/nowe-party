// Het verloop van een spel: intro, beurten, tegels, powerups, rampen en de finale.
import { Pauze } from './pauze.js';
import { THREE, KLEUR, kies, schud, tussen, bouw, klem, TAU, heel } from '../gedeeld/hulp.js';
import { icoon } from '../gedeeld/iconen.js';
import { Bord, Dobbelsteen } from './bord.js';
import { SOORTEN, SPLITS } from './bordplan.js';
import { luchtzwaai } from './luchtzwaai.js';
import { Cherso } from './vakantie/cherso.js';
import { Villa } from './vakantie/villa.js';
import { ui, esc } from './ui.js';
import { geluid } from './geluid.js';
import * as T from './teksten.js';
import { pauzemuziek } from './pauzemuziek.js';
import { bewaar, wis, zetTerug } from './opslag.js';
import { Speler } from './spelers.js';
import { quizRonde } from './quiz.js';
import { MINIGAMES } from './minigames/index.js';
import { GOKSPELLEN } from './gokken/index.js';
import { Podium } from './podium.js';
import { MiniPodium } from './ceremonie.js';
import { willekeurig, EMOTES } from '../gedeeld/onderdelen.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const TROOST = 2;   // munten voor wie niet is ingeloot of buiten de prijzen valt
export const POWERUPS = {
  stelen: { ic: 'stelen', naam: 'Zakkenroller', uitleg: 'Pik munten van iemand anders' }, ruilen: { ic: 'ruilen', naam: 'Wisseltruc', uitleg: 'Ruil van plek met iemand anders' }, nogeens: { ic: 'nogeens', naam: 'Nog een keer', uitleg: 'Je mag meteen nog eens gooien' },
  dubbeldobbel: { ic: 'dubbeldobbel', naam: 'Dubbele dobbelsteen', uitleg: 'Volgende beurt gooi je met twee stenen' }, dubbelmunt: { ic: 'dubbelmunt', naam: 'Dubbele munten', uitleg: 'Een ronde lang krijg je alles dubbel' },
};

export class Spel {
  constructor(app) { this.app = app; this.klok = app.klok; this.groep = app.groep; this.motor = app.motor; this.dia = app.dialoog; this.regels = app.regels; this.ronde = 0; this.actief = null; this.beurtVan = null; this.happy = false; this.vorigeMini = []; this.vorigeOnderwerp = []; this.koning = null; }

  // o: een opgeslagen stand (zie opslag.js), of niets voor een nieuw potje
  begin(o = null) {
    this.bord = new Bord(this.klok); this.motor.gezien = new Set(); this.elk0 = this.motor.elk.slice(); this.motor.zet(this.bord); this.spelers = this.groep.spelend.slice(); this.groep.inSpel = true; this.groep.sterkte = this.regels.niveau; for (const s of this.spelers) { s.nieuw(); s.munten = this.regels.start; s.pauzes = this.regels.pauzes; s.klaar = false; } this.pauze = new Pauze(this);
    this.bord.zetSpelers(this.spelers); if (o) this.hervatVan = zetTerug(this, o); this.strip(); ui.stripWeg(true); this.groep.status(); geluid.muziek('bord'); geluid.sfeer('dorp'); this.bord.zetCamera([0, 44, 52], [0, 0, -2]);
  }
  weg() { this.motor.gezien = null; this.bord?.weg(); this.bord = null; }
  bewaar(fase, s, extra) { if (!this.test) bewaar(this, fase, s, extra); }

  // ------------------------------------------------------------ noodstop
  // Alles wat nog liep vervalt: wachtende stappen, vragen aan telefoons en geluid. Daarna ruimToneel() achter het gordijn.
  stopAlles() {
    const K = this.klok, M = this.motor, P = this.pauze; this.actief = null; if (this.mini) this.mini.loopt = false; K.taken = []; K.pauze = K.rust = false; this.groep.vragen.clear(); M.snelheid = 1; M.zwaai = null; M.elk = this.elk0.slice();
    if (P?.nu) { clearInterval(P.nu.tik); P.nu = null; document.getElementById('pauze').hidden = true; geluid.rustig(false); pauzemuziek.stop(); for (const x of this.spelers) P.stuur(x); } if (P) { P.wens = null; P.dicht(); }
    this.overslaan = null; this.opnieuw = null; this.over = this.dia.over = this.dia.magOver = false; document.getElementById('overslaan').hidden = true; geluid.stopReclame();
  }
  ruimToneel(nieuw) {   // nieuw: het toneel dat blijft staan
    ui.alles_weg(); document.body.classList.remove('film', 'zwart'); document.getElementById('kaarten').classList.remove('eindstand'); const l = new Set([...(this.motor.gezien || []), this.mini, this.huldiging, this.eindpodium, this.bord].filter((t) => t && t !== nieuw)); this.mini = this.huldiging = this.eindpodium = null; for (const t of l) try { t.weg(); } catch (e) { console.warn(e); } this.motor.gezien = null; ui.stripUit();
  }
  strip() { if (this.bord) ui.strip(this.groep, this.beurtVan, this.bord.kroon?.van); }
  eruit(s) { this.spelers = this.spelers.filter((x) => x !== s); const p = this.bord?.poppen.get(s); if (p) { p.weg(); this.bord.poppen.delete(s); } }
  knop(s, k) { this.actief?.knop?.(s, k); } los(s, k) { this.actief?.los?.(s, k); } richt(s, x, y, d) { this.actief?.richt?.(s, x, y, d); }

  // ------------------------------------------------------------ munten
  geef(s, n, o = {}) {
    if (!this.groep.lijst.includes(s)) return 0; if (n > 0 && s.dubbelMunt && !o.vast) n *= 2; if (n < 0) n = -Math.min(s.munten, -n); if (!n) return 0; s.munten += n; if (n < 0) s.stat.verloren -= n; ui.delta(s, n); const m = Math.min(6, Math.abs(n)); for (let i = 0; i < m; i++) this.klok.wacht(i * 0.07).then(() => geluid.fx(n > 0 ? 'munt' : 'muntweg', { n: i, min: 0 })); const p = this.bord.poppen.get(s); if (p && this.motor.toneel === this.bord) this.bord.munten(p.obj.position, n, n < 0); this.strip(); this.groep.status(); return n;
  }

  // ------------------------------------------------------------ hele spel
  // o: verder met een opgeslagen stand
  async speel(o = null) {
    await this.bord.vlieg(this.klok, V(0, 37, 41), V(0, 0, -1.5), o ? 1.6 : 2.6); if (!o) { await this.intro(); await this.volgorde(); } ui.stripWeg(false); let laatste = false, van = this.hervatVan; this.hervatVan = null; if (o) { ui.banner('We gaan weer verder!', van ? `${van.naam} is aan de beurt` : '', 1.8); if (o.fase === 'finale') { await this.finale(); return; } }
    while (!laatste) {
      if (!van) this.ronde++; this.toonRonde(); const l = this.volg.slice(); for (const s of van ? l.slice(Math.max(0, l.indexOf(van))) : l) { if (!this.groep.lijst.includes(s)) continue; if (van && o.fase !== 'gooi') { await this.landen(s, o.extra, o.fase === 'klaar'); if (o.extra) await this.afronden(s); } else await this.beurt(s); van = null; if (s.rondjes >= this.regels.rondjes && !this.finish) { this.finish = s; await this.eppoBij(s, [T.trek('LAATSTE', s.naam)]); } }
      laatste = !!this.finish; this.happy = false; if (!laatste && this.regels.gebeurtenis && this.ronde > 1 && Math.random() < 0.42) { await this.ramp(); await this.kroonKijken(); }
    }
    await this.finale();
  }
  toonRonde() { const max = Math.max(...this.spelers.map((s) => s.rondjes)); ui.ronde(`Beurt <b>${this.ronde}</b> · Rondje <b>${Math.min(this.regels.rondjes, max + 1)}</b> van ${this.regels.rondjes}${this.happy ? ' · <b>Happy hour</b>' : ''}`); }

  // Dansen terwijl een ander bezig is.
  emote(s, id) { const e = EMOTES.find((x) => x[0] === id); if (!e || !this.spelers?.includes(s) || this.klok.t - (s.laatsteDans ?? -9) < 0.5) return; s.laatsteDans = this.klok.t; if (this.eindpodium) { this.eindpodium.pop.get(s)?.emote(id, 4); return; } const p = this.bord?.poppen.get(s); if (p && s !== this.beurtVan && !p.lopend && p.pose === 'staan') p.emote(id, 4); ui.dansje(s, e[1]); }

  // ------------------------------------------------------------ intro
  // Heb je al eens een potje uitgespeeld, dan kun je de uitleg op elk moment overslaan (telefoon van de leider of het grote scherm).
  async intro() {
    if (!this.regels.intro || this.zonderIntro) return; const lang = () => (this.regels.intro === 2 ? this.introLang() : this.introKort()), knop = document.getElementById('overslaan'), B = this.bord; if (!this.app.potjes) return lang();
    let sein; const over = new Promise((ok) => { sein = ok; }); this.dia.magOver = true; knop.hidden = false; this.overslaan = () => { this.overslaan = null; this.over = this.dia.over = true; sein(true); };
    const klaar = lang().catch((e) => { if (!this.over) throw e; }); if (await Promise.race([klaar.then(() => false), over])) await ui.gordijn(async () => { const v = this.motor.snelheid; this.motor.snelheid = Math.max(v, 12); await klaar; this.motor.snelheid = v; this.dichtDialoog(); ui.alles_weg(); for (const st of B.stenen || []) st.weg(); B.stenen = []; B.podium.visible = B.eppo.obj.visible = B.douwe.obj.visible = false; B.eppo.praat = B.douwe.praat = false; B.stormF = 0; B.regen.visible = false; B.schud = 0; geluid.sfeer('dorp'); geluid.muziek('bord'); B.zetCamera([0, 31, 53], [0, 1.2, -2]); });
    knop.hidden = true; this.overslaan = null; this.over = this.dia.over = this.dia.magOver = false;
  }
  leiderAan() { this.dia.telefoons(this.groep.mensen.find((s) => s.pop && s.verbonden) || null); }
  async zeg(f, r) { if (this.over) throw new Error('uitleg overgeslagen'); const [t, g] = Array.isArray(r) ? r : [r]; await this.dia.zeg(f, t, { gebaar: g, blijf: true }); }
  dichtDialoog() { document.getElementById('dialoog').hidden = true; }
  // Laat een tegel op het bord zien: camera erheen, vonken en een grote kaart.
  async wijsAan(soort, tekst) { const B = this.bord, id = { munt: 1, quiz: 3, minigame: 4, powerup: 7, pompeblad: 5, villa: 9 }[soort], t = B.tegels.find((x) => x.soort === soort && x.id >= id) || B.tegels[1], p = t.pos; B.verbergFiguur(B.eppo); B.figuurBij(B.eppo, p, { toon: false, soepel: 2.6 }); await this.klok.wacht(0.55); B.figuurBij(B.eppo, p, { soepel: 2.6 }); const teken = (dt) => { if (Math.random() < dt * 14) B.deeltjes.spuit({ pos: p.clone().setY(p.y + 0.4), soort: 'vonk', n: 3, kleur: [SOORTEN[soort].kleur, '#fff'], snel: 2.5, op: 3, leven: 0.8, maat: 0.32 }); }; B.elk.push(teken); if (soort === 'munt') B.munten(p, 24); await this.zeg(B.eppo, tekst); B.elk.splice(B.elk.indexOf(teken), 1); }
  async introLang() {
    const B = this.bord, e = B.eppo, d = B.douwe; this.leiderAan(); geluid.muziek('show'); await B.vlieg(this.klok, V(0, 3.6, 32.6), V(-0.2, 2.9, 10), 2.2); B.podium.visible = true; B.toonFiguur(e, V(-1.9, 1.96, 22.6), 1.2, 0.16); await this.klok.wacht(0.5); for (const r of T.INTRO_1) await this.zeg(e, r);
    const st = new Dobbelsteen(this.regels.dobbel); st.obj.position.set(2.1, 3.5, 22.8); st.obj.scale.setScalar(1.25); B.scene.add(st.obj); B.stenen = [st]; geluid.fx('plof'); await this.zeg(e, T.INTRO_DOBBEL); st.zet(this.regels.dobbel); geluid.fx('dobbelhit'); B.deeltjes.spuit({ pos: st.obj.position, n: 40 }); await this.klok.wacht(0.7); st.weg(); B.stenen = [];
    await this.wijsAan('munt', T.INTRO_MUNT); await this.wijsAan('quiz', T.INTRO_QUIZ); await this.wijsAan('minigame', T.INTRO_MINI); await this.wijsAan('powerup', T.INTRO_POWER); await this.wijsAan('villa', T.INTRO_VAKANTIE); await this.wijsAan('pompeblad', T.INTRO_POMPE);
    // het wordt spannend
    this.dichtDialoog(); geluid.muziek('spanning'); B.vlieg(this.klok, V(0, 3.4, 33), V(0.2, 3.2, 10), 1.5); await B.storm(true); B.toonFiguur(e, V(-2.6, 1.96, 22.6), 1.15, 0.3); B.flits(); await this.klok.wacht(0.8); for (const r of T.INTRO_SPANNEND) await this.zeg(e, r); this.dichtDialoog(); for (let i = 0; i < 3; i++) { B.flits(); await this.klok.wacht(0.38); }
    geluid.muziek('douwe'); this.douweOp(V(2.0, 1.96, 22.4), 1.02, -0.16, false); e.doe('schrik'); await this.klok.wacht(1.0); geluid.fx('lach'); d.doe('lach'); await this.klok.wacht(1.3); for (const r of T.INTRO_DOUWE) { if (r[1] === 'lach') geluid.fx('lach'); await this.zeg(d, r); } geluid.fx('lach'); d.doe('lach'); this.dichtDialoog(); await this.klok.wacht(1); B.flits(); await this.klok.wacht(0.25); B.verbergFiguur(d); B.flits(); geluid.muziek('bord', { fade: 1.5 }); await B.storm(false);
    B.volg([-1.6, 3.8, 31.6], [-1.4, 3.1, 10], 2.2); for (const r of T.INTRO_2) await this.zeg(e, r); this.dichtDialoog();
  }
  async introKort() { const B = this.bord; this.leiderAan(); await B.vlieg(this.klok, V(0, 3.6, 32.6), V(-0.2, 2.9, 10), 1.8); B.podium.visible = true; B.toonFiguur(B.eppo, V(-1.9, 1.96, 22.6), 1.2, 0.16); for (const r of T.INTRO_KORT) await this.zeg(B.eppo, r); this.dichtDialoog(); }
  douweOp(pos, schaal, ry, zweef = true) { const d = this.bord.douwe; d.zweef(zweef); d.obj.visible = true; d.obj.rotation.y = ry; d.obj.scale.setScalar(schaal); const y = pos.y; this.klok.beweeg(0.55, (f) => { d.obj.position.set(pos.x, y + 13 * (1 - f) ** 2, pos.z); }, null).then(() => { geluid.fx('bots'); this.bord.schud = 0.5; this.bord.deeltjes.spuit({ pos: pos.clone().setY(y + 0.3), soort: 'rook', n: 30, snel: 5, plat: 1, maat: 1.1, kleur: '#b9cbe6' }); }); }

  // ------------------------------------------------------------ wie begint?
  async volgorde() {
    const B = this.bord, l = this.spelers, n = l.length, br = Math.min(2.5, 17 / n), z = 21.8; B.verbergFiguur(B.eppo); B.podium.visible = false; B.volg([0, 4.4, z + 9.6 + n * 0.55], [0, 2.1, z - 1], 3); const klaar = []; l.forEach((s, i) => { const p = B.poppen.get(s), b = V((i - (n - 1) / 2) * br, 0, z); klaar.push(B.loopNaar(s, b, 5).then(() => { p.rust = 0; })); }); await Promise.all(klaar); await this.klok.wacht(0.25);
    ui.banner('Wie mag beginnen?', 'Spring tegen de dobbelsteen!', 1.8); let mee = l.slice(); const worp = new Map(); B.stenen = [];
    while (mee.length) {
      this.groep.kijk('Wie mag beginnen?', 'Even wachten op de anderen.', 'dobbel'); await Promise.all(mee.map(async (s) => { const p = B.poppen.get(s), st = new Dobbelsteen(this.regels.dobbel); st.obj.position.copy(p.obj.position).setY(3.25); if (n > 6) st.obj.scale.setScalar(0.85); B.scene.add(st.obj); B.stenen.push(st); await this.groep.vraag(s, { s: 'knop', titel: 'Wie mag beginnen?', sub: 'De hoogste worp gaat eerst.', tekst: 'Spring!', ic: 'dobbel' }, { soort: 'druk', tijd: 20, bot: () => ({}), denk: 0.8, denkPlus: 2 }); worp.set(s, await this.spring(s, st, 1 + Math.floor(Math.random() * this.regels.dobbel))); this.groep.scherm(s, { s: 'wacht', titel: `Je gooide ${worp.get(s)}`, tekst: 'Even wachten op de anderen.', ic: 'dobbel' }); }));
      await this.klok.wacht(0.9); const top = Math.max(...worp.values()), gelijk = l.filter((s) => worp.get(s) === top); for (const st of B.stenen) st.weg(); B.stenen = []; if (gelijk.length < 2) break; await ui.banner('Gelijk!', `${gelijk.map((s) => s.naam).join(' en ')} gooien opnieuw`, 1.6); mee = gelijk; for (const s of gelijk) worp.set(s, -1); for (const s of l) if (!gelijk.includes(s)) worp.set(s, worp.get(s) - 100);
    }
    this.volg = l.map((s) => [s, worp.get(s) + Math.random() * 0.5]).sort((a, b) => b[1] - a[1]).map((x) => x[0]); const w = this.volg[0], p = B.poppen.get(w); p.emote('juich', 3); B.deeltjes.spuit({ pos: p.obj.position.clone().setY(2.5), n: 60 }); geluid.fx('fanfare'); B.kijkNaar(w, { af: 8, hoog: 3, kijk: 0.2 }); this.leiderAan(); B.toonFiguur(B.eppo, p.obj.position.clone().add(V(1.9, 0.1, 1.9)), 0.9, -0.35, true); await this.dia.zeg(B.eppo, T.trek('BEGINT', w.naam), { gebaar: 'wijs' }); B.verbergFiguur(B.eppo); B.volg([0, 5.6, z + 8.6 + n * 0.3], [0, 1.5, z - 3], 2.6); this.groep.kijk('Op naar de start!', `${w.naam} begint.`, 'dobbel'); await this.klok.wacht(0.3); await B.naarStart(this.volg); await this.klok.wacht(0.35); B.overzicht(2); await this.klok.wacht(0.7);
  }
  // Poppetje springt tegen de steen; geeft het gegooide getal terug.
  async spring(s, st, n) {
    const B = this.bord, p = B.poppen.get(s), y = p.obj.position.y; geluid.fx('spring'); p.zet('spring'); const top = st.obj.position.y - y - 2.45; let geraakt = false; const klap = () => { if (geraakt) return; geraakt = true; st.zet(n); geluid.fx('dobbelhit'); this.groep.tril(s, 60); const q = st.obj.getWorldPosition(V(0, 0, 0)); B.deeltjes.spuit({ pos: q, n: 34, snel: 6 }); B.deeltjes.spuit({ pos: q, soort: 'vonk', n: 26, snel: 6, kleur: [KLEUR.goud, '#fff'] }); B.schud = Math.max(B.schud, 0.08); };
    await this.klok.beweeg(0.55, (f) => { p.obj.position.y = y + Math.sin(f * Math.PI) * Math.max(0.7, top); if (f > 0.42) klap(); }, null); klap(); p.obj.position.y = y; p.zet('staan'); const b = st.obj.position.y; this.klok.beweeg(0.4, (f) => { st.obj.position.y = b + Math.sin(f * Math.PI) * 0.6; st.obj.scale.setScalar(st.obj.scale.x + (1.25 - st.obj.scale.x) * f); }, null); await this.klok.wacht(0.35); return n;
  }

  // ------------------------------------------------------------ beurt
  async beurt(s, extra = false) {
    if (!extra) { this.motor.gezien?.clear(); this.bewaar('gooi', s); } const B = this.bord, p = B.poppen.get(s); this.beurtVan = s; this.strip(); this.toonRonde(); ui.stripWeg(false); geluid.muziek('bord'); B.kijkNaar(s, { soepel: 2.6 }); this.groep.kijk(`${s.naam} is aan de beurt`, 'Kijk naar het grote scherm.', 'dobbel', s); this.groep.tril(s, [40, 60, 40]); if (!extra) await ui.banner(s.naam, 'is aan de beurt', 1.0); else await ui.banner('Nog een keer!', s.naam, 0.9);
    const max = this.regels.dobbel, stenen = (s.dubbelDobbel ? [-0.62, 0.62] : [0]).map((x) => { const st = new Dobbelsteen(max); st.obj.position.copy(p.obj.position).add(V(x, 3.15, 0.05)); B.scene.add(st.obj); return st; }); B.stenen = stenen; s.dubbelDobbel = false; geluid.fx('plof'); p.rust = 0;
    const kijk = this.rondkijken(s, Math.min(12, max * stenen.length)); this.pauze.open(s); await this.groep.vraag(s, { s: 'gooi', titel: 'Jij bent!', sub: stenen.length > 1 ? 'Met twee dobbelstenen.' : '', tekst: 'Gooi!', ic: stenen.length > 1 ? 'dubbeldobbel' : 'dobbel' }, { soort: 'druk', tijd: 60, toonTijd: false, bot: () => ({}), denk: 0.7, denkPlus: 0.9 }); this.pauze.dicht(); if (kijk()) { B.kijkNaar(s, { soepel: 6 }); await this.klok.wacht(0.55); }
    const worpen = stenen.map(() => 1 + Math.floor(Math.random() * max)); await Promise.all(stenen.map((st, i) => (i ? this.klok.wacht(0.3).then(() => { st.zet(worpen[i]); }) : this.spring(s, st, worpen[0])))); const n = worpen.reduce((a, b) => a + b, 0); await this.klok.wacht(0.45); for (const st of stenen) st.weg(); B.stenen = []; this.groep.scherm(s, { s: 'wacht', titel: `Je gooide ${n}`, tekst: 'Daar ga je!', ic: 'dobbel' });
    await this.loop(s, n); this.bewaar('tegel', s, extra); await this.landen(s, extra);
  }
  // Wat er na het lopen gebeurt. over: de tegel overslaan, als het daar steeds misgaat.
  async landen(s, extra = false, over = false) {
    const B = this.bord; if (this.beurtVan !== s) { this.beurtVan = s; this.strip(); B.kijkNaar(s, { soepel: 2.6 }); await this.klok.wacht(1.2); } B.schik(); await this.klok.wacht(0.3); if (s.netRond) { s.netRond = false; if (Math.random() < 0.6) await this.eppoBij(s, [T.trek('RONDJE', s.naam)]); } if (!over) await this.tegel(s, extra); if (!extra) await this.afronden(s); this.beurtVan = null;
  }
  async afronden(s) { if (s.dubbelMunt > 0) { s.dubbelMunt--; this.strip(); } await this.kroonKijken(s); }
  // Wie staat er bovenaan? Bij een gelijke stand houdt de drager zijn kroon; staat er nog niemand alleen bovenaan, dan wacht de kroon nog even.
  async kroonKijken(s = null) {
    const l = this.spelers.filter((x) => this.groep.lijst.includes(x)), K = this.bord.kroon; if (this.koning && !l.includes(this.koning)) { this.koning = null; K.weg(); } if (l.length < 2) return; const top = Math.max(...l.map((x) => x.munten)), boven = l.filter((x) => x.munten === top); if (!top || boven.includes(this.koning) || (!this.koning && boven.length > 1)) return;
    const oud = this.koning, nw = boven.includes(s) ? s : this.volg.find((x) => boven.includes(x)) || boven[0]; this.koning = nw; await this.klok.wacht(0.2);
    for (const x of l) this.groep.scherm(x, x === nw ? { s: 'wacht', titel: 'De kroon is van jou!', tekst: 'Je staat bovenaan. Hou dat zo!', ic: 'kroon' } : x === oud ? { s: 'wacht', titel: 'Je kroon is weg!', tekst: `${nw.naam} staat nu bovenaan.`, ic: 'kroon' } : { s: 'wacht', titel: `${nw.naam} staat bovenaan`, tekst: 'Wie pakt de kroon weer af?', ic: 'kroon', dans: 1 }); this.groep.tril(nw, [50, 40, 50, 40, 140]); if (oud) this.groep.tril(oud, 180); await K.wissel(this, oud, nw);
  }
  async loop(s, n) {
    const B = this.bord, p = B.poppen.get(s), lab = ui.label(String(n), KLEUR.rood); lab.style.fontSize = '3.4rem';  const volg = () => { ui.volgLabel(lab, p.obj.position.clone().setY(p.obj.position.y + 3.1), B.camera); }; B.elk.push(volg); p.lopend = true;
    for (let i = 0; i < n; i++) { const t = B.tegels[s.tegel]; let naar = t.volg[0]; if (t.volg.length > 1) naar = await this.splits(s, t, n - i); lab.textContent = String(n - i); B.kijkNaar(B.tegels[naar].pos, { soepel: 3.4 }); await B.stap(s, naar, i, 1 + Math.min(0.5, n * 0.03)); s.stat.stappen++; if (naar === 0) await this.langsStart(s); }
    B.elk.splice(B.elk.indexOf(volg), 1); lab.remove(); p.lopend = false; p.snelheid = 0; p.rust = 0;
  }
  // Tot waar kun je komen? Geeft per tegel het aantal stappen.
  bereik(van, stappen) { const uit = new Map(); const loop = (id, n) => { if (n > stappen) return; for (const v of this.bord.tegels[id].volg) { if (!(uit.get(v) <= n)) { uit.set(v, n); loop(v, n + 1); } } }; loop(van, 1); return uit; }
  // Met de joystick over het bord kijken voor je gooit of kiest. Geeft een stopfunctie terug (true als er rondgekeken is).
  rondkijken(s, stappen, precies = false) {
    const B = this.bord, van = B.tegels[s.tegel].pos, plek = van.clone(), ver = this.bereik(s.tegel, stappen), nrs = new Map(); let aan = false, h = van.y; s.stilte(); const doos = document.getElementById('vakken');
    const toon = () => { if (!nrs.size) for (const [id, n] of ver) { const d = document.createElement('div'); d.className = `stapnr ${precies && n === stappen ? 'doel' : ''}`; d.textContent = n; doos.append(d); nrs.set(id, d); } }, wis = () => { for (const d of nrs.values()) d.remove(); nrs.clear(); }; if (precies && !s.auto) toon();
    const stap = (dt) => {
      const j = s.joy, L = Math.hypot(j.x, j.y); if (s.neem('B') && aan) { aan = false; plek.copy(van); ui.midden(null); if (!precies) wis(); B.kijkNaar(s, { soepel: 5 }); }
      if (L > 0.12 && !s.auto) { if (!aan) { aan = true; toon(); if (!precies) ui.midden(`<div class="scorebord"><i style="background:${s.kleur}"></i>${esc(s.naam)} kijkt even rond</div>`); } plek.x = klem(plek.x + j.x * 17 * dt, -33, 32); plek.z = klem(plek.z - j.y * 17 * dt, -20, 23); }
      if (aan) { let best = null, m = 1e9; for (const t of B.tegels) { const d = (t.pos.x - plek.x) ** 2 + (t.pos.z - plek.z) ** 2; if (d < m) { m = d; best = t; } } h += (best.pos.y - h) * (1 - Math.exp(-dt * 3)); B.volg([plek.x, h + 12.5, plek.z + 14], [plek.x, h, plek.z - 0.8], 7); }
      for (const [id, d] of nrs) ui.volgLabel(d, B.tegels[id].pos.clone().setY(B.tegels[id].pos.y + 0.55), B.camera);
    }; B.elk.push(stap); return () => { B.elk.splice(B.elk.indexOf(stap), 1); wis(); s.stilte(); if (aan && !precies) ui.midden(null); return aan; };
  }
  async splits(s, t, over = 1) {
    const B = this.bord, p = t.pos, o = SPLITS[t.splitsing]; B.volg([p.x, p.y + 9.5, p.z + 10.5], [p.x, p.y, p.z - 2.5], 3); const pijlen = t.volg.map((id, i) => { const q = B.tegels[id].pos, h = Math.atan2(q.x - p.x, q.z - p.z), g = bouw((b) => { const sh = new THREE.Shape(); sh.moveTo(-0.28, -0.8); sh.lineTo(0.28, -0.8); sh.lineTo(0.28, 0.1); sh.lineTo(0.7, 0.1); sh.lineTo(0, 0.95); sh.lineTo(-0.7, 0.1); sh.lineTo(-0.28, 0.1); b.vorm(sh, 0.14, i ? KLEUR.rood : KLEUR.goud, { rx: P2, r: 0.05, laag: 'gloei' }); }); g.position.set(p.x + Math.sin(h) * 1.9, p.y + 1.1, p.z + Math.cos(h) * 1.9); g.rotation.y = h; B.scene.add(g); return g; }); const wip = (_dt, q) => pijlen.forEach((g, i) => { g.scale.setScalar(1 + Math.sin(q * 6 + i) * 0.12); }); B.elk.push(wip);
    ui.midden(`<div class="scorebord">Welke kant op, ${esc(s.naam)}?</div>`); const kijk = this.rondkijken(s, over, true), a = await this.groep.vraag(s, { s: 'keuze', titel: 'Welke kant op?', sub: over === 1 ? 'Nog 1 stap te gaan' : `Nog ${over} stappen te gaan`, opties: o, stick: 1 }, { tijd: 45, keur: (d) => d.i === 0 || d.i === 1, bot: () => ({ i: Math.random() < 0.5 ? 1 : 0 }) }); kijk(); geluid.fx('kies'); ui.midden(null); B.elk.splice(B.elk.indexOf(wip), 1); pijlen.forEach((g) => { B.scene.remove(g); g.traverse((x) => x.geometry?.dispose()); }); this.groep.scherm(s, { s: 'wacht', titel: o[a.i].naam, tekst: 'Goede reis!', ic: o[a.i].ic }); return t.volg[a.i];
  }
  async langsStart(s) { s.rondjes++; s.netRond = s.rondjes < this.regels.rondjes; this.toonRonde(); geluid.fx('jingle'); this.bord.vuurwerk(this.bord.poppen.get(s).obj.position.clone().setY(4)); const terug = this.tegelsTerug(); this.geef(s, 10); await ui.banner(`Rondje ${Math.min(s.rondjes, 99)}!`, `${s.naam} krijgt ${s.dubbelMunt ? 20 : 10} munten${terug ? '. De minigames zijn terug!' : ''}`, 1.3, { ic: 'start' }); }

  // ------------------------------------------------------------ tegels
  async tegel(s, extra) {
    const B = this.bord, t = B.tegels[s.tegel], p = B.poppen.get(s); switch (t.soort) {
      case 'munt': { const n = this.happy ? 10 : 5; p.zet('juich'); this.geef(s, n); await this.klok.wacht(1.3); p.zet('staan'); break; }
      case 'minmunt': { p.zet('balen'); p.stoot(0.4, -1, 5); if (s.munten) this.geef(s, -4); else ui.banner('Niks te halen', 'Je zakken zijn al leeg.', 1.1); geluid.fx('fout'); await this.klok.wacht(1.4); p.zet('staan'); break; }
      case 'powerup': await this.powerup(s, extra); break; case 'quiz': await this.quizTegel(s); break; case 'minigame': if (t.op) { await this.eppoBij(s, [T.trek('MINI_OP')]); break; } await this.miniTegel(s); this.tegelOp(t); await this.klok.wacht(0.9); break; case 'pompeblad': await this.douweTegel(s); break; case 'cherso': case 'villa': await this.vakantie(s, t.soort); break;
      default: if (Math.random() < 0.4) await this.eppoBij(s, [Math.random() < 0.55 ? this.grap() : T.trek('LEEG')]); else await this.klok.wacht(0.5);
    }
  }
  // Even op vakantie: met een zwiep door de lucht naar een klein eiland, daar een rondje lopen en weer terug.
  async vakantie(s, soort) { geluid.klaarzetten(soort);
    const B = this.bord, p = B.poppen.get(s), cherso = soort === 'cherso'; p.zet('juich'); geluid.fx('powerup'); B.deeltjes.spuit({ pos: p.obj.position.clone().setY(p.obj.position.y + 1.5), soort: 'vonk', n: 60, kleur: [SOORTEN[soort].kleur, KLEUR.goud, '#fff'], snel: 6 }); this.groep.kijk(`${s.naam} gaat op vakantie`, cherso ? 'Eén rondje over de strip van Chersonissos.' : 'Eén rondje om de villa in Orihuela.', soort, s); this.groep.scherm(s, { s: 'wacht', titel: 'Vakantie!', tekst: cherso ? 'Je vliegt naar Chersonissos.' : 'Je vliegt naar Orihuela.', ic: soort });
    await ui.banner('Vakantie!', cherso ? 'Eén avondje Chersonissos' : 'Even naar de villa aan de Calle Navia', 1.5, { ic: soort }); p.zet('staan'); let G; geluid.muziek(soort, { fade: 0.9 });
    await luchtzwaai(this.motor, this.klok, () => { ui.alles_weg(); ui.stripWeg(true); G = new (cherso ? Cherso : Villa)({ klok: this.klok, groep: this.groep, s, motor: this.motor, dia: this.dia, spel: this }).overzicht(); this.motor.zet(G); G.update(0.001); geluid.sfeer(cherso ? 'casino' : 'water'); }, { van: 'bord', naar: soort });
    const n = await G.speel(); this.groep.scherm(s, { s: 'wacht', titel: 'Weer naar huis', tekst: n ? `Je neemt ${n} munten mee.` : 'Geen munten, wel herinneringen.', ic: 'munt' }); ui.midden(null); document.getElementById('dialoog').hidden = true;
    await luchtzwaai(this.motor, this.klok, () => { ui.alles_weg(); p.stel(s.pop); this.motor.zet(B); G.weg(); B.kijkNaar(s, { soepel: 60 }); B.camPlek.copy(B.camDoel); B.kijk.copy(B.kijkDoel); ui.stripWeg(false); this.strip(); geluid.muziek('bord'); geluid.sfeer('dorp'); }, { van: soort, naar: 'bord' }); B.kijkNaar(s, { soepel: 2.6 });
    if (n) { p.zet('juich'); this.geef(s, n); await this.klok.wacht(1.2); p.zet('staan'); } else await this.klok.wacht(0.5);
  }
  // Een gespeelde minigametegel verdwijnt, tot de eerstvolgende speler zijn rondje afmaakt. Dan komen ze allemaal terug.
  tegelOp(t) { const B = this.bord; t.op = true; B.bouwTegels(); geluid.fx('plof'); B.deeltjes.spuit({ pos: t.pos.clone().setY(t.pos.y + 0.5), soort: 'rook', n: 24, snel: 2.6, maat: 0.9, kleur: '#d9c6ff' }); B.deeltjes.spuit({ pos: t.pos.clone().setY(t.pos.y + 0.5), soort: 'vonk', n: 30, kleur: [SOORTEN.minigame.kleur, '#fff'], snel: 4 }); }
  tegelsTerug() { const B = this.bord, l = B.tegels.filter((t) => t.op); if (!l.length) return 0; for (const t of l) { t.op = false; B.deeltjes.spuit({ pos: t.pos.clone().setY(t.pos.y + 0.5), soort: 'vonk', n: 40, kleur: [SOORTEN.minigame.kleur, KLEUR.goud, '#fff'], snel: 5 }); } B.bouwTegels(); geluid.fx('toverij'); return l.length; }
  grap() { return T.trek('HALVERWEGE'); }
  async eppoBij(s, regels) { const B = this.bord, p = B.poppen.get(s).obj.position; this.dia.telefoons(s.auto ? null : s); B.figuurBij(B.eppo, p); await this.klok.wacht(0.35); await this.dia.reeks(B.eppo, regels); B.verbergFiguur(B.eppo); }

  async kiesSpeler(s, titel, sub) { const l = this.spelers.filter((x) => x !== s); if (l.length === 1) return l[0]; const a = await this.groep.vraag(s, { s: 'keuze', titel, twee: l.length > 4, opties: l.map((x) => ({ naam: x.naam, sub: sub(x), kleur: x.kleur })) }, { tijd: 20, keur: (d) => Number.isInteger(d.i) && d.i >= 0 && d.i < l.length, bot: () => ({ i: l.indexOf(l.slice().sort((x, y) => y.munten - x.munten)[Math.random() < 0.6 ? 0 : heel(0, l.length - 1)]) }) }); return l[a.i]; }
  async powerup(s, extra, vast) {
    const B = this.bord, p = B.poppen.get(s), ids = Object.keys(POWERUPS).filter((x) => !(extra && x === 'nogeens') && !(x === 'ruilen' && this.spelers.length < 2) && !(x === 'stelen' && !this.spelers.some((q) => q !== s && q.munten > 0))), id = vast || kies(ids), U = POWERUPS[id]; geluid.fx('trommel', { d: 1.1 });
    // kaartenrad: iconen flitsen voorbij en stoppen
    for (let i = 0, w = 0.05; i < 13; i++, w *= 1.14) { ui.banner(POWERUPS[ids[i % ids.length]].naam, '', Infinity, { ic: POWERUPS[ids[i % ids.length]].ic }); document.querySelector('#banner > div').style.animation = 'none'; await this.klok.wacht(w); } geluid.fx('powerup'); B.deeltjes.spuit({ pos: p.obj.position.clone().setY(p.obj.position.y + 1.5), soort: 'vonk', n: 60, kleur: ['#ff7ac0', KLEUR.goud, '#fff'], snel: 6 }); p.zet('juich'); ui.bannerWeg(); await ui.banner(U.naam, U.uitleg, 1.9, { ic: U.ic }); p.zet('staan');
    if (id === 'stelen') { const v = await this.kiesSpeler(s, 'Van wie steel je?', (x) => `${x.munten} munten`), n = Math.min(v.munten, klem(Math.round(v.munten * 0.3), 3, 20)); if (n) { B.kijkNaar(v); await this.klok.wacht(0.7); B.poppen.get(v).zet('balen'); B.poppen.get(v).stoot(1, 0.3, 6); this.geef(v, -n); this.groep.tril(v, [80, 40, 120]); this.groep.meld(v, `${s.naam} heeft ${n} munten van je gestolen!`); await this.klok.wacht(1.1); B.poppen.get(v).zet('staan'); B.kijkNaar(s); this.geef(s, n, { vast: 1 }); s.stat.gestolen += n; await ui.banner('Gestolen!', `${s.naam} pikt ${n} munten van ${v.naam}`, 1.7, { ic: 'stelen' }); } else await ui.banner('Lege zakken', `${v.naam} heeft niks om te stelen`, 1.5); }
    else if (id === 'ruilen') { const v = await this.kiesSpeler(s, 'Met wie ruil je van plek?', (x) => (x.tegel === s.tegel ? 'Staat naast je' : `${this.afstand(s.tegel, x.tegel)} tegels verderop`)); B.overzicht(4); geluid.fx('toverij'); const a = B.poppen.get(s), b = B.poppen.get(v), pa = a.obj.position.clone(), pb = b.obj.position.clone(); await this.klok.wacht(0.5); [s.tegel, v.tegel] = [v.tegel, s.tegel]; a.tuimel({ vy: 6, draai: 8 }); b.tuimel({ vy: 7, draai: -8 }); await this.klok.beweeg(1.3, (f) => { a.obj.position.lerpVectors(pa, pb, f); b.obj.position.lerpVectors(pb, pa, f); a.obj.position.y += Math.sin(f * Math.PI) * 5; b.obj.position.y += Math.sin(f * Math.PI) * 7; }); a.sta(); b.sta(); a.zet('staan'); b.zet('staan'); B.schik(); geluid.fx('land'); this.groep.meld(v, `${s.naam} heeft met jou van plek geruild!`); await ui.banner('Geruild!', `${s.naam} en ${v.naam} staan op elkaars plek`, 1.6, { ic: 'ruilen' }); }
    else if (id === 'nogeens') await this.beurt(s, true); else if (id === 'dubbeldobbel') { s.dubbelDobbel = true; this.strip(); } else { s.dubbelMunt = 2; this.strip(); }
  }
  afstand(a, b) { const T2 = this.bord.tegels; let l = [[a, 0]], gezien = new Set([a]); while (l.length) { const [q, n] = l.shift(); if (q === b) return n; for (const v of T2[q].volg) if (!gezien.has(v)) { gezien.add(v); l.push([v, n + 1]); } } return 0; }

  // Terug naar het bord na een quiz, minigame of gokspel
  async naarBord(s, voor, cam) { await ui.gordijn(() => { voor?.(); ui.alles_weg(); this.motor.zet(this.bord); if (cam) this.bord.volg(...cam, 3.2); else this.bord.kijkNaar(s); this.bord.camPlek.copy(this.bord.camDoel); this.bord.kijk.copy(this.bord.kijkDoel); ui.stripWeg(false); this.strip(); geluid.muziek('bord'); geluid.sfeer('dorp'); }); }
  prijzen(groepen) {   // groepen: [{ spelers, score }], hoogste eerst; gelijk = zelfde plek
    const g = groepen.slice().sort((a, b) => b.score - a.score), P = g.length <= 2 ? [10, 3] : [10, 6, 3], rijen = []; let nr = 0; g.forEach((x, i) => { if (!i || x.score !== g[i - 1].score) nr = i + 1; for (const s of x.spelers) rijen.push({ s, nr, score: x.tekst ?? x.score, winst: x.niks ? 0 : P[nr - 1] || 0 }); }); return rijen;
  }
  async uitslag(titel, rijen, soort) { if (soort === 'quiz') geluid.fx('jingle'); else { geluid.muziek('show'); geluid.fx('fanfare'); } ui.stripWeg(true); for (const r of rijen) if (r.s.dubbelMunt) r.winst *= 2; ui.ranglijst(titel, rijen); for (const r of rijen) if (this.groep.lijst.includes(r.s)) { this.groep.scherm(r.s, { s: 'wacht', titel: `${r.nr}e plek`, tekst: r.winst ? `Je krijgt ${r.winst} munten.` : 'Volgende keer beter!', ic: r.nr === 1 ? 'kroon' : 'munt' }); if (r.nr === 1 && soort === 'mini') r.s.stat.minigames++; } if (soort !== 'quiz') geluid.fx('applaus'); await this.klok.wacht(soort === 'quiz' ? 2.4 + rijen.length * 0.25 : 2.4 + rijen.length * 0.35); return rijen; }
  async betaalUit(rijen) { for (const r of rijen.slice().reverse()) if (r.winst) { this.geef(r.s, r.winst, { vast: 1 }); await this.klok.wacht(0.35); } await this.klok.wacht(0.8); }

  // Wie niet was ingeloot, krijgt een kleinigheid, zodat je door de loting niet achterop raakt.
  async troost(mee) { const l = this.spelers.filter((x) => !mee.includes(x) && this.groep.lijst.includes(x)); if (!l.length) return; for (const x of l) { this.geef(x, TROOST); this.groep.meld(x, `Je was niet ingeloot, dus je krijgt ${TROOST * (x.dubbelMunt ? 2 : 1)} munten.`); } ui.banner('Toeschouwers', `krijgen ${TROOST} munten`, 1.5, { ic: 'munt' }); await this.klok.wacht(1.7); }

  // De quiz, de uitzending en de reclame, en terug op het bord nog even kort het overzicht van de punten.
  async quizHeel(s, vast) { const r = await quizRonde(this, s, vast); await this.naarBord(s, () => r.weg()); await this.uitslag(r.titel, r.rijen, 'quiz'); ui.kaarten(null); ui.stripWeg(false); await this.klok.wacht(0.35); await this.betaalUit(r.rijen); }
  async quizTegel(s) { await this.eppoBij(s, [T.trek('QUIZ_BEGIN')]); await this.quizHeel(s); if (Math.random() < 0.5) await this.eppoBij(s, [T.trek('QUIZ_EIND')]); }

  // ------------------------------------------------------------ minigames
  async miniTegel(s) {
    await this.eppoBij(s, [T.trek('MINI_BEGIN')]); const n = this.spelers.length, kan = MINIGAMES.filter((m) => m.id !== 'quiz' || n > 1), vers = schud(kan.filter((m) => !this.vorigeMini.includes(m.id))), rest = schud(kan.filter((m) => this.vorigeMini.includes(m.id))), vier = [...vers, ...rest].slice(0, 4); ui.stripWeg(true); for (const m of vier) m.Spel?.nodig?.().catch(() => {}); this.groep.kijk(`${s.naam} kiest een minigame`, 'Zet je schrap.', 'minigame', s);
    const toon = ui.keuze(`${s.naam}, kies een minigame`, vier.map((m) => ({ ic: m.id, naam: m.naam, sub: m.kort }))); const a = await this.groep.vraag(s, { s: 'keuze', titel: 'Kies een minigame', opties: vier.map((m) => ({ ic: m.id, naam: m.naam, sub: m.kort })) }, { tijd: 25, keur: (d) => vier[d.i], bot: () => ({ i: heel(0, 3) }) }); toon(a.i); const M = vier[a.i]; this.vorigeMini = [...this.vorigeMini, M.id].slice(-3); geluid.klaarzetten(M.muziek || 'quiz'); await this.klok.wacht(1.3); await this.miniSpeel(s, M);
  }
  // Eén minigame van begin tot eind: wie doen er mee, spelen, en terug op het bord uitbetalen.
  async miniSpeel(s, M) {
    if (M.id === 'quiz') { ui.kaarten(null); await this.quizHeel(s); return; }
    let mee; if (M.max === 2 && this.spelers.length > 1) { ui.kaarten(null); mee = [s, this.kaal ? this.spelers.find((x) => x !== s && !x.bot) || this.spelers.find((x) => x !== s) : await this.kiesSpeler(s, 'Tegen wie speel je?', (x) => `${x.munten} munten`)]; } else mee = [s, ...schud(this.spelers.filter((x) => x !== s)).sort((x, y) => x.stat.gespeeld - y.stat.gespeeld)].slice(0, M.max);   // wie het minst gespeeld heeft, gaat voor
    for (const x of mee) x.stat.gespeeld++; while (mee.length < (M.min || 2)) { const b = new Speler(this.groep, null, true); b.naam = kies(['Invaller Sjors', 'Invaller Bea', 'Invaller Wim', 'Invaller Truus'].filter((q) => !mee.some((m) => m.naam === q))); b.pop = willekeurig(); b.kleur = ['#7f8b99', '#a08471', '#5f6b78'][mee.length % 3]; b.inval = true; mee.push(b); }
    const rijen = await this.speelMini(M, mee); await this.naarBord(s, () => { this.huldiging?.weg(); this.huldiging = null; this.mini.weg(); this.mini = null; }); if (this.kaal) return; await this.betaalUit(rijen.filter((r) => !r.s.inval)); await this.troost(mee); if (Math.random() < 0.6) await this.eppoBij(s, [T.trek('MINI_EIND')]);
  }
  async speelMini(M, mee) {
    let G, F; await M.Spel.nodig?.(); await ui.gordijn(() => { ui.alles_weg(); G = this.mini = new M.Spel({ klok: this.klok, groep: this.groep, spelers: mee, duur: this.regels.minitijd, motor: this.motor }); F = (!this.kaal && G.film?.()) || null; this.motor.zet(F || G); geluid.muziek(M.muziek); geluid.sfeer(M.sfeer || null); ui.stripWeg(true); });
    if (F) { this.groep.kijk(M.naam, 'Kijk naar het grote scherm.', M.id); document.body.classList.add('film'); await F.speel(); await ui.zwart(true); this.motor.zet(G); F.weg(); document.body.classList.remove('film'); await this.klok.wacht(0.25); ui.zwart(false); }   // sommige spellen beginnen met een filmpje
    const kijkers = this.spelers.filter((x) => !mee.includes(x)); if (!this.kaal) { ui.uitleg(M, `0 van ${mee.length} klaar`); for (const k of kijkers) this.groep.scherm(k, { s: 'uitleg', titel: M.naam, sub: '', stappen: M.stappen, kijk: true }); await this.groep.wachtKlaar(mee, (s) => ({ s: 'uitleg', titel: M.naam, sub: G.rol?.(s) || '', stappen: G.stappen?.(s) || M.stappen }), 40); } ui.kaarten(null);
    for (const s of mee) { s.stilte(); this.groep.scherm(s, G.besturing(s)); } for (const k of kijkers) this.groep.scherm(k, { s: 'wacht', titel: 'Aanmoedigen!', tekst: `${M.naam} is bezig.`, ic: M.id, dans: 1 }); G.klaarzetten?.(); await ui.aftellen(M.start || 'Start!'); this.actief = G; G.loopt = true; G.tijd = M.eigenTijd ? M.eigenTijd : M.tijd ? Math.min(M.tijd, this.regels.minitijd) : this.regels.minitijd; if (this.maxTijd) G.tijd = Math.min(G.tijd, this.maxTijd);
    let haast = false; await this.klok.elk((dt) => { G.tijd -= dt; ui.tijd(G.tijd); if (!haast && G.tijd < 10) { haast = true; geluid.tempo(1.12); } for (const s of mee) if (s.auto) G.bot?.(s, dt); return G.klaar || G.tijd <= 0; }); G.loopt = false; this.actief = null; ui.tijd(null); geluid.fx(G.klaar ? 'fluitje' : 'tijdom'); G.einde?.(); for (const s of mee) { s.stilte(); this.groep.tril(s, 120); } await ui.banner(G.klaar ? G.klaarTekst || 'Klaar!' : G.tijdTekst || 'Tijd!', G.eindSub || '', G.eindSub ? 2.8 : 1.5); ui.midden(null); document.getElementById('vakken').innerHTML = ''; const rijen = this.prijzen(G.uitslag()); for (const r of rijen) r.winst = Math.max(r.winst, TROOST);   // meedoen levert nooit minder op dan toekijken
    // eerst de huldiging op het podium, daarna pas de hele lijst
    if (this.kaal) return this.uitslag(M.naam, rijen, 'mini');
    this.groep.kijk('Wie heeft gewonnen?', 'Kijk naar het podium.', 'kroon'); geluid.sfeer(null); await ui.gordijn(() => { ui.alles_weg(); ui.stripWeg(true); this.huldiging = new MiniPodium(this.klok, rijen, M.naam); this.motor.zet(this.huldiging); geluid.muziek('show'); }); await this.huldiging.speel(); ui.midden(null); this.huldiging.achterLijst(); return this.uitslag(M.naam, rijen, 'mini');
  }

  // ------------------------------------------------------------ Douwe
  async douweTegel(s, vast) {
    const B = this.bord, p = B.poppen.get(s), q = p.obj.position; this.dia.telefoons(s.auto ? null : s); geluid.muziek('spanning'); geluid.klaarzetten('douwe'); p.stemming = 'verbaasd'; const W = B.plaatsBij(q, B.douwe); B.volg(...W.volg, 3.2); await B.storm(true); B.flits(); geluid.muziek('douwe'); this.douweOp(W.pos, 0.98, W.ry); await this.klok.wacht(0.9); geluid.fx('lach'); await this.dia.zeg(B.douwe, T.trek('DOUWE_KOMT', s.naam), { gebaar: 'lach' });
    const blut = s.munten < 1, inzet = blut ? 5 : klem(Math.round(s.munten * this.regels.gok / 100), 1, s.munten); await this.dia.zeg(B.douwe, blut ? T.trek('DOUWE_BLUT') : T.trek('DOUWE_INZET', inzet, inzet === s.munten), { gebaar: 'wijs' }); let G = vast; ui.stripWeg(true);
    if (!G) {
      const vier = schud(GOKSPELLEN).slice(0, 4), opt = vier.map((g) => ({ ic: g.id, naam: g.naam, sub: g.kort })); await this.dia.zeg(B.douwe, T.trek('DOUWE_KIES'), { gebaar: 'spreid' });
      const toon = ui.keuze(`${s.naam}, inzet ${inzet} ${inzet === 1 ? 'munt' : 'munten'}`, opt, { fries: true }), a = await this.groep.vraag(s, { s: 'keuze', titel: 'Kies je gokspel', sub: `Je inzet is ${inzet} ${inzet === 1 ? 'munt' : 'munten'}`, opties: opt }, { tijd: 25, keur: (d) => vier[d.i], bot: () => ({ i: heel(0, 3) }) }); toon(a.i); G = vier[a.i]; geluid.klaarzetten('gok'); await this.klok.wacht(1.2);
    }
    const [winst, sp] = await this.gokSpel(s, G, inzet, blut);
    await this.naarBord(s, () => sp.weg(), W.volg); geluid.muziek('douwe'); p.stemming = null; p.zet(winst > 0 ? 'juich' : winst < 0 ? 'balen' : 'staan'); this.dia.telefoons(s.auto ? null : s); if (winst > 0) { this.geef(s, inzet); s.stat.gokwinst += inzet; } else if (winst < 0 && !blut) this.geef(s, -inzet); await this.klok.wacht(0.9); const [t, g] = winst > 0 ? T.trek('DOUWE_VERLIEST') : winst < 0 ? T.trek('DOUWE_WINT') : T.trek('DOUWE_GELIJK'); if (g === 'lach') geluid.fx('lach'); await this.dia.zeg(B.douwe, t, { gebaar: g }); B.flits(); await this.klok.wacht(0.2); B.verbergFiguur(B.douwe); p.zet('staan'); geluid.muziek('bord'); await B.storm(false);
  }

  // Het gokspel zelf. Geeft [1 = gewonnen, 0 = gelijk of -1 = verloren, het toneel].
  async gokSpel(s, G, inzet, blut = false) {
    s.stat.gokken++; this.groep.kijk(`${s.naam} gokt bij Douwe`, `${G.naam}, inzet ${inzet}.`, G.id, s);
    let sp; await ui.gordijn(() => { ui.alles_weg(); sp = new G.Spel({ klok: this.klok, groep: this.groep, s, inzet, motor: this.motor, dia: this.dia }); this.motor.zet(sp); this.actief = sp; geluid.muziek('gok'); geluid.sfeer('casino'); ui.stripWeg(true); ui.midden(`<div class="scorebord"><i style="background:${s.kleur}"></i>${esc(s.naam)}<span class="gok">${icoon('munt')} Inzet ${inzet}</span></div>`); });
    const winst = await sp.speel();
    this.actief = null; geluid.fx(winst > 0 ? 'jackpot' : winst < 0 ? 'womp' : 'klik'); await ui.banner(winst > 0 ? 'Gewonnen!' : winst < 0 ? 'Verloren!' : 'Gelijk!', winst > 0 ? `+${inzet * (s.dubbelMunt ? 2 : 1)} munten` : winst < 0 ? (blut ? 'De lening is kwijt' : `−${inzet} munten`) : 'Je houdt je inzet', 1.9, { klas: winst < 0 ? 'blauw' : '' });
    return [winst, sp];
  }

  // ------------------------------------------------------------ rampen tussen de rondes
  async ramp(vast) {
    const B = this.bord, soort = vast || kies(['beving', 'happy', 'storm', 'pakket', 'snackkar']), R = soort === 'beving' ? T.trek('RAMP_BEVING') : [T.trek('RAMP_' + soort.toUpperCase())], l = this.spelers.slice().sort((a, b) => b.munten - a.munten); this.leiderAan(); B.volg([-1.4, 4, 32], [-1, 3.6, 8], 2.4); await this.klok.wacht(0.8); B.podium.visible = true; B.toonFiguur(B.eppo, V(-1.4, 1.96, 22.6), 1.2, 0.12);
    if (soort === 'beving') { geluid.fx('beving'); B.schud = 1.4; B.toren.schud = 1.6; const st = this.klok.t, tr = () => { if (this.klok.t - st < 2.2) { B.schud = Math.max(B.schud, 0.5); for (const p of B.poppen.values()) p.stoot(Math.random() - 0.5, Math.random() - 0.5, 1.1); } }; B.elk.push(tr); await this.zeg(B.eppo, R[0]); B.elk.splice(B.elk.indexOf(tr), 1); this.dichtDialoog(); B.overzicht(3); await this.klok.wacht(1); const kan = B.tegels.filter((t) => t.id && !t.splitsing), wissel = schud(kan).slice(0, 14), srt = schud(wissel.map((t) => [t.soort, !!t.op])); geluid.fx('beving'); B.schud = 1; B.toren.schud = 1.4; for (const p of B.poppen.values()) p.klap({ vx: tussen(-2, 2), vy: tussen(3, 5), vz: tussen(-1, 2), draai: tussen(4, 8), duur: tussen(0.9, 1.5), grond: p.obj.position.y }); wissel.forEach((t, i) => { [t.soort, t.op] = srt[i]; B.deeltjes.spuit({ pos: t.pos.clone().setY(t.pos.y + 0.5), soort: 'rook', n: 8, snel: 2, maat: 0.8, kleur: '#e8dcc8' }); }); B.bouwTegels(); await this.klok.wacht(1.8); B.volg([-1.4, 4, 32], [-1, 3.6, 8], 3); await this.klok.wacht(0.7); await this.zeg(B.eppo, R[1]); }
    else if (soort === 'happy') { geluid.fx('fanfare'); await this.zeg(B.eppo, R[0]); this.happy = true; }
    else if (soort === 'storm') { B.storm(true); geluid.fx('whoosh'); await this.zeg(B.eppo, R[0]); const a = l[0], b = l[l.length - 1], n = Math.min(8, Math.floor(a.munten / 2)); ui.stripWeg(false); if (a !== b && n) { this.dichtDialoog(); this.geef(a, -n); await this.klok.wacht(0.7); this.geef(b, n, { vast: 1 }); await ui.banner('Weggewaaid!', `${n} munten van ${a.naam} naar ${b.naam}`, 2); } await B.storm(false); }
    else if (soort === 'pakket') { geluid.fx('jingle'); await this.zeg(B.eppo, R[0]); this.dichtDialoog(); const b = l[l.length - 1]; this.geef(b, 10, { vast: 1 }); await ui.banner('Kerstpakket!', `${b.naam} krijgt 10 munten`, 2, { ic: 'boom' }); }
    else { geluid.fx('toeter'); await this.zeg(B.eppo, R[0]); this.dichtDialoog(); for (const s of l) { this.geef(s, 3, { vast: 1 }); await this.klok.wacht(0.15); } await this.klok.wacht(0.8); }
    this.dichtDialoog(); B.verbergFiguur(B.eppo); B.podium.visible = false; await this.klok.wacht(0.3);
  }

  // Na de eindstand: meteen nog een potje, of terug naar de lobby. Wie voor de lobby kiest krijgt direct zijn zin.
  // Wil iemand nog een potje, dan loopt er een korte aftelling, zodat een ander nog naar de lobby kan. Kan op elke telefoon en met de muis.
  watNu(l) {
    return new Promise((ok) => {
      const V = document.createElement('div'); V.className = 'eindknoppen'; V.innerHTML = '<p></p><div><button class="knop groen">Nog een potje</button><button class="knop stil">Terug naar de lobby</button></div>'; document.getElementById('kaarten').append(V); const p = V.querySelector('p'), [potje, lobby] = V.querySelectorAll('button'), wil = new Set(); let rest = null, klaar = false, laatst = -1; p.textContent = 'Kies op je telefoon, of hier.';
      const af = (naar) => { if (klaar) return; klaar = true; this.opnieuw = null; geluid.fx('kies'); V.remove(); ok(naar); };
      this.opnieuw = (naar, s) => {
        if (klaar) return; if (naar === 'lobby') { af('lobby'); return; } wil.add(s || 'host'); if (rest === null) { rest = WACHT_POTJE; geluid.fx('klaar'); potje.disabled = true; const wie = s ? `${s.naam} wil nog een potje!` : 'Nog een potje!'; this.wie = wie; for (const q of l) if (!q.bot) this.groep.bij(q, { wil: `${q === s ? 'Zo meteen beginnen we.' : wie} Liever eerst naar de lobby? Dan kan dat nu nog.` }); }
        const mee = l.filter((q) => !q.bot && q.verbonden); if (mee.length && mee.every((q) => wil.has(q))) rest = Math.min(rest, 1.2);
      };
      potje.onclick = () => this.opnieuw?.('potje', null); lobby.onclick = () => this.opnieuw?.('lobby', null);
      this.klok.elk((dt) => { if (klaar) return true; if (rest !== null) { rest -= dt; const n = Math.max(1, Math.ceil(rest)); if (n !== laatst) { laatst = n; p.textContent = `${this.wie} We beginnen over ${n}...`; geluid.fx('tik'); } if (rest <= 0) af('potje'); } return klaar; });
    });
  }
  // ------------------------------------------------------------ finale
  async finale() {
    this.bewaar('finale'); const g = this.groep, l = this.spelers.filter((s) => g.lijst.includes(s)); let P; ui.ronde(null); g.kijk('De finale!', 'Kijk naar het grote scherm.', 'kroon'); await ui.gordijn(() => { ui.alles_weg(); ui.stripWeg(true); P = this.eindpodium = new Podium(this.klok, l); this.motor.zet(P); this.app.potjes++; try { localStorage.setItem('nowe-potjes', this.app.potjes); } catch { /* mag */ } geluid.muziek('show'); }); this.leiderAan(); await this.dia.reeks(P.eppo, T.trek('FINALE')); const bonus = new Map(l.map((s) => [s, 0]));
    if (this.regels.bonus) { await this.dia.zeg(P.eppo, T.trek('FINALE_BONUS')[0], { gebaar: 'juich' }); const kan = schud(Object.keys(T.BONUS)).filter((k) => l.some((s) => s.stat[k] > 0)).slice(0, 3); for (const k of kan) { const top = Math.max(...l.map((s) => s.stat[k])), w = l.filter((s) => s.stat[k] === top); geluid.fx('trommel', { d: 1.4 }); await this.dia.zeg(P.eppo, `En ${T.BONUS[k][0]} gaat naar...`, { gebaar: 'wijs', wacht: 0.5 }); geluid.fx('fanfare'); for (const s of w) { bonus.set(s, bonus.get(s) + 10); P.eierbal(s); g.tril(s, [60, 40, 60, 40, 120]); g.meld(s, 'Je wint een Gouden Eierbal!'); } await ui.banner(w.map((s) => s.naam).join(' & '), `${T.BONUS[k][1]}: +10 punten`, 2.4, { ic: 'kroon' }); } }
    const eind = l.map((s) => ({ s, punten: s.munten + bonus.get(s) })).sort((a, b) => b.punten - a.punten); let nr = 0; eind.forEach((e, i) => { if (!i || e.punten !== eind[i - 1].punten) nr = i + 1; e.nr = nr; }); const top = eind.filter((e) => e.nr === 1), namen = top.map((e) => e.s.naam).join(' en ');
    geluid.muziek('spanning'); await this.klok.wacht(0.6); geluid.fx('trommel', { d: 2.2 }); await P.onthul(eind); geluid.muziek('finale'); geluid.fx('fanfare'); geluid.fx('applaus', { n: 120 }); await this.dia.zeg(P.eppo, T.trek('FINALE_WINNAAR', namen), { gebaar: 'juich', wacht: 1.8 }); P.douweBalen(); await this.dia.zeg(P.douwe, T.trek('FINALE_DOUWE')[0], { gebaar: 'boos' }); await this.dia.zeg(P.eppo, T.trek('FINALE_SLOT', namen), { gebaar: 'juich' }); ui.ranglijst('Eindstand', eind.map((e) => ({ s: e.s, nr: e.nr, score: `${e.s.munten} munten${bonus.get(e.s) ? ` + ${bonus.get(e.s)} bonus` : ''}`, winst: 0 }))); document.querySelectorAll('.rang .winst').forEach((w, i) => { w.textContent = `${eind[i].punten} pt`; });
    for (const e of eind) g.scherm(e.s, { s: 'eind', plek: e.nr, titel: e.nr === 1 ? 'Gewonnen!' : `${e.nr}e plek`, tekst: `Je eindigt met ${e.punten} punten.`, leider: true }); if (!this.test) wis(); P.feest = true; P.uitzoomen(); document.getElementById('kaarten').classList.add('eindstand'); const naar = await this.watNu(eind.map((e) => e.s)); document.getElementById('kaarten').classList.remove('eindstand'); await this.naFinale(naar, P);
  }
  async naFinale(naar, P) { this.bord.weg(); this.bord = P; if (naar === 'potje') await this.app.nogEenPotje(); else await this.app.terugNaarLobby(); }
}
const WACHT_POTJE = 6;   // zoveel tellen kan iemand nog voor de lobby kiezen
const P2 = Math.PI / 2;
export { tussen, TAU };
