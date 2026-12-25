// De testgame: op je telefoon staat een menu waarmee je elk onderdeel van het spel los start.
// Na elk onderdeel kom je terug in dat menu. Halverwege stoppen kan met het menu op het grote scherm.
import { kies, schud, heel } from '../gedeeld/hulp.js';
import { Spel, POWERUPS } from './spel.js';
import { Bord } from './bord.js';
import { SPLITS } from './bordplan.js';
import { MINIGAMES } from './minigames/index.js';
import { GOKSPELLEN } from './gokken/index.js';
import { Studio, laadVragen, uitzending } from './quiz.js';
import { MiniPodium } from './ceremonie.js';
import { pauzemuziek } from './pauzemuziek.js';
import { geluid } from './geluid.js';
import { ui, esc } from './ui.js';
import * as T from './teksten.js';

export const TESTREGELS = { spelers: 4, bots: 3, rondjes: 1, niveau: 1, dobbel: 10, start: 50, minitijd: 90, gok: 35, denktijd: 15, gebeurtenis: 0, bonus: 1, pauzes: 2, pauzemuziek: 1, intro: 0 };
const MUNTEN = 50;
const RAMPEN = [['beving', 'Aardbeving', 'onweer'], ['happy', 'Happy hour', 'dubbelmunt'], ['storm', 'Storm', 'onweer'], ['pakket', 'Kerstpakket', 'boom'], ['snackkar', 'Snackkar', 'eierbal']];
const PAUZES = [['plas', 'Plasje'], ['poep', 'Poepje'], ['peuk', 'Peukje'], ['drank', 'Drankje']];

// Alles wat je kunt starten: [sleutel, naam, icoon]. De nieuwste minigames staan bovenaan.
function onderdelen(vragen) {
  return [
    { naam: 'Minigames', items: MINIGAMES.filter((m) => m.id !== 'quiz').reverse().map((m) => [`mini:${m.id}`, m.naam, m.id]) },
    { naam: 'Gokken', items: GOKSPELLEN.map((g) => [`gok:${g.id}`, g.naam, g.id]) },
    { naam: 'Tegels', items: [
      ['tegel:minigame', 'Minigame: kies uit vier', 'minigame'], ['tegel:pompeblad', 'Douwe: kies uit vier', 'pompeblad'], ['tegel:quiz', 'Quiz: kies een onderwerp', 'quiz'], ['tegel:cherso', 'Vakantie: Chersonissos', 'cherso'], ['tegel:villa', 'Vakantie: Orihuela', 'villa'],
      ['tegel:munt', 'Munten', 'munt'], ['tegel:minmunt', 'Munten kwijt', 'minmunt'], ['tegel:powerup', 'Powerup: verrassing', 'powerup'], ...Object.entries(POWERUPS).map(([id, u]) => [`power:${id}`, u.naam, u.ic]),
      ['tegel:neutraal', 'Neutrale tegel', 'neutraal'], ['op', 'Gespeelde minigame', 'minigame'], ['start', 'Rondje vol', 'start'], ['splits:brug', 'Splitsing bij de brug', 'links'], ['splits:ijs', 'Splitsing bij Douwe', 'rechts'], ['beurt', 'Een hele beurt', 'dobbel']] },
    { naam: 'Quiz', items: [['tv:1', 'Uitslag op tv', 'tv'], ['tv:3', 'Drie winnaars op tv', 'tv'], ['tv:0', 'Niemand wint op tv', 'tv'], ...vragen.map((o) => [`quiz:${o.naam}`, o.naam, o.icoon])] },
    { naam: 'Tussendoor', items: [
      ['volgorde', 'Wie mag beginnen?', 'dobbel'], ['kroon:1', 'De eerste kroon', 'kroon'], ['kroon:2', 'Kroon afpakken', 'kroon'], ['podium', 'Podium na minigame', 'ster'], ['finale', 'De finale', 'kroon'], ['intro:2', 'Hele uitleg vooraf', 'chat'], ['intro:1', 'Korte uitleg vooraf', 'chat'],
      ...RAMPEN.map(([id, naam, ic]) => [`ramp:${id}`, naam, ic]), ...PAUZES.map(([id, naam]) => [`pauze:${id}`, `Pauze: ${naam.toLowerCase()}`, id])] },
  ];
}

export class TestSpel extends Spel {
  constructor(app) { super(app); this.test = true; this.inst = app.testInst ??= { niveau: 1, tijd: 0, kaal: 0 }; this.laatst = null; }
  begin() { super.begin(); ui.ronde(null); this.motor.gezien = new Set(); this.elk0 = this.motor.elk.slice(); this.onthoud(); }
  weg() { this.motor.gezien = null; super.weg(); }
  onthoud() { this.soorten = this.bord.tegels.map((t) => t.soort); this.bezet = this.spelers.slice(); }
  toonRonde() { ui.ronde('<b>Testgame</b>'); }
  get leider() { return this.groep.mensen.find((s) => s.pop && s.verbonden) || null; }

  async speel() {
    this.groepen ??= onderdelen(await laadVragen());
    while (true) {
      this.fris(); const [wie, wat] = await this.menu(); this.bezig = wat;
      // Gaat er in een onderdeel iets mis, dan zie je wat, en sta je daarna gewoon weer in het menu.
      try { await this.start(wie, wat); } catch (e) { console.error(e); ui.banner('Oeps, dit onderdeel ging mis', String(e.message || e).slice(0, 90), 4); await this.klok.wacht(2.4); this.afbreken(); await new Promise(() => {}); } this.bezig = null;
    }
  }

  // ------------------------------------------------------------ het menu op de telefoon
  menu() {
    this.motor.gezien.clear(); this.toonRonde(); ui.stripWeg(false); geluid.muziek('bord'); geluid.sfeer('dorp'); let wie = null, lijn = null, klaar = false;
    return new Promise((ok) => {
      const geef = () => {
        lijn?.stop(); lijn = null; this.groep.kijk('Testgame', wie ? `${wie.naam} kiest wat we testen.` : 'Even wachten op een telefoon.', 'tv', wie); ui.midden(`<div class="scorebord breed">${wie ? `<i style="background:${wie.kleur}"></i>${esc(wie.naam)} kiest op de telefoon wat we testen` : 'Wacht op een telefoon'}</div>`); if (!wie) return;
        lijn = this.groep.stroom(wie, 'test', (d) => { if (klaar) return; if (d.zet) { this.zetInst(String(d.zet), d.op ? 1 : -1); geluid.fx('klik'); this.groep.bij(wie, { inst: this.instelling() }); return; } const k = String(d.k); if (k !== 'lobby' && !this.zoek(k)) return; klaar = true; lijn.stop(); geluid.fx('kies'); ui.midden(null); ok([wie, k]); });
        this.groep.scherm(wie, { s: 'test', v: lijn.v, groepen: this.groepen, inst: this.instelling(), laatst: this.laatst && this.zoek(this.laatst) });
      };
      this.klok.elk(() => { if (klaar) return true; const l = this.leider; if (l !== wie || !lijn) { if (l !== wie || l) { wie = l; geef(); } } return false; }); wie = this.leider; geef();
    });
  }
  zoek(k) { for (const g of this.groepen) for (const x of g.items) if (x[0] === k) return x; return null; }
  instelling() {
    return [['bots', 'Computerspelers', String(this.bots.length)], ['niveau', 'Niveau computer', ['Makkelijk', 'Normaal', 'Pittig'][this.inst.niveau]], ['tijd', 'Speeltijd minigames', this.inst.tijd ? '30 seconden' : 'Normaal'], ['kaal', 'Uitleg en huldiging', this.inst.kaal ? 'Overslaan' : 'Aan']];
  }
  get bots() { return this.groep.lijst.filter((s) => s.bot); }
  zetInst(id, stap) {
    const I = this.inst; if (id === 'bots') { const l = this.bots; if (stap > 0 && this.groep.lijst.length < 12) this.groep.bot(); else if (stap < 0 && this.groep.lijst.length > 2) this.groep.eruit(l.at(-1)); if (this.bots.length !== l.length) this.fris(); }
    else if (id === 'niveau') I.niveau = Math.max(0, Math.min(2, I.niveau + stap)); else if (id === 'tijd') I.tijd = I.tijd ? 0 : 1; else if (id === 'kaal') I.kaal = I.kaal ? 0 : 1;
  }

  // Alles weer als nieuw: munten, tegels, kroon en iedereen op de starttegel.
  fris() {
    const B = this.bord; this.spelers = this.groep.spelend.slice(); const anders = this.spelers.length !== this.bezet.length || this.spelers.some((s, i) => s !== this.bezet[i]);
    for (const s of this.spelers) { const was = !!(s.pop.henna || s.pop.piercing); s.nieuw(); s.munten = MUNTEN; s.pauzes = this.regels.pauzes; s.stilte(); const p = B.poppen.get(s); if (was && p) p.stel(s.pop); }
    if (anders) { for (const p of B.poppen.values()) p.weg(); B.poppen.clear(); B.zetSpelers(this.spelers); this.bezet = this.spelers.slice(); }
    for (const p of B.poppen.values()) { p.sta(); p.zet('staan'); p.stemming = null; p.lopend = false; p.snelheid = 0; p.obj.visible = true; p.obj.scale.setScalar(p.maat); } B.schik(null, 0);
    if (B.tegels.some((t, i) => t.op || t.soort !== this.soorten[i])) { B.tegels.forEach((t, i) => { t.op = false; t.soort = this.soorten[i]; }); B.bouwTegels(); }
    this.volg = this.spelers.slice(); this.koning = null; B.kroon.weg(); this.beurtVan = null; this.happy = false; this.finish = null; this.eindpodium = null; this.groep.sterkte = this.inst.niveau; this.kaal = !!this.inst.kaal; this.maxTijd = this.inst.tijd ? 30 : 0; this.strip(); this.groep.status(); B.overzicht(2);
  }

  // ------------------------------------------------------------ één onderdeel starten
  // Zet een speler meteen op een tegel van een bepaalde soort, met de camera erbij.
  async zetOp(s, zoek) { const B = this.bord, t = kies(B.tegels.filter(typeof zoek === 'function' ? zoek : (x) => x.soort === zoek)); s.tegel = t.id; B.schik(null, 0); const p = B.poppen.get(s); p.obj.position.copy(B.plek(s)); this.beurtVan = s; this.strip(); B.kijkNaar(s, { soepel: 3.4 }); await this.klok.wacht(0.9); return t; }
  async start(s, wat) {
    const [soort, id] = [wat.split(':')[0], wat.slice(wat.indexOf(':') + 1)], K = this.klok, B = this.bord; if (wat === 'lobby') { await this.app.terugNaarLobby(); return new Promise(() => {}); } this.laatst = wat; this.groep.kijk(this.zoek(wat)[1], 'Kijk naar het grote scherm.', this.zoek(wat)[2]);
    if (soort === 'mini') { const M = MINIGAMES.find((m) => m.id === id); geluid.klaarzetten(M.muziek); await this.miniSpeel(s, M); }
    else if (soort === 'gok') await this.gokLos(s, GOKSPELLEN.find((g) => g.id === id));
    else if (soort === 'tegel') { const t = await this.zetOp(s, id); if (t.soort === 'neutraal') await this.eppoBij(s, [Math.random() < 0.55 ? this.grap() : T.trek('LEEG')]); else await this.tegel(s, false); }
    else if (soort === 'power') { await this.zetOp(s, 'powerup'); if (id === 'ruilen') { const l = schud(B.tegels.slice(1)); this.spelers.forEach((x, i) => { if (x !== s) x.tegel = l[i].id; }); B.schik(null, 0); } await this.powerup(s, false, id); await K.wacht(0.6); }
    else if (soort === 'op') { const t = await this.zetOp(s, 'minigame'); t.op = true; B.bouwTegels(); await this.tegel(s, false); }
    else if (soort === 'start') { await this.zetOp(s, (t) => t.volg.includes(0)); const t = B.tegels.find((x) => x.soort === 'minigame'); t.op = true; B.bouwTegels(); await this.loop(s, 1); await this.eppoBij(s, [T.trek('RONDJE', s.naam)]); }
    else if (soort === 'splits') { await this.zetOp(s, (t) => t.splitsing === id && SPLITS[id]); await this.loop(s, 4); await K.wacht(0.8); }
    else if (soort === 'beurt') { await this.zetOp(s, (t) => t.id > 0); await this.beurt(s); }
    else if (soort === 'quiz') await this.quizHeel(s, id);
    else if (soort === 'tv') await this.opTv(s, Number(id));
    else if (soort === 'volgorde') await this.volgorde();
    else if (soort === 'kroon') { const a = kies(this.spelers.filter((x) => x !== s)); a.munten = MUNTEN + 10; if (id === '2') { this.koning = a; B.kroon.van = a; B.schik(null, 0); await K.wacht(0.8); s.munten = MUNTEN + 20; } else [a.munten, s.munten] = [MUNTEN, MUNTEN + 10]; this.strip(); await this.kroonKijken(s); await K.wacht(0.6); }
    else if (soort === 'podium') { const l = this.prijzen(schud(this.spelers.slice()).map((x, i) => ({ spelers: [x], score: 20 - i }))); await ui.gordijn(() => { ui.alles_weg(); ui.stripWeg(true); this.huldiging = new MiniPodium(K, l, kies(MINIGAMES).naam); this.motor.zet(this.huldiging); geluid.muziek('show'); }); await this.huldiging.speel(); this.huldiging.achterLijst(); await this.uitslag('Podium', l, 'mini'); await this.naarBord(s, () => { this.huldiging.weg(); this.huldiging = null; }); }
    else if (soort === 'finale') { for (const x of this.spelers) { x.munten = heel(5, 90); for (const k of Object.keys(x.stat)) x.stat[k] = heel(0, 6); } this.strip(); await this.finale(); }
    else if (soort === 'intro') { const r = this.regels.intro; this.regels.intro = Number(id); try { await this.intro(); } finally { this.regels.intro = r; } }
    else if (soort === 'ramp') { this.spelers.forEach((x, i) => { x.munten = MUNTEN - i * 3; }); this.strip(); await this.ramp(id); }
    else if (soort === 'pauze') { await this.zetOp(s, (t) => t.id > 0); this.pauze.open(s); this.pauze.start(s, id); await K.wacht(1.8); this.pauze.dicht(); }
    B.verbergFiguur(B.eppo); B.verbergFiguur(B.douwe); B.podium.visible = false; this.dichtDialoog(); ui.kaarten(null);
  }
  // Een gokspel zonder het hele verhaal van Douwe eromheen, of juist met.
  async gokLos(s, G) {
    if (!this.kaal) { await this.zetOp(s, 'pompeblad'); await this.douweTegel(s, G); return; }
    const n = 15, [winst, sp] = await this.gokSpel(s, G, n); await this.naarBord(s, () => sp.weg()); if (winst) this.geef(s, winst * n); await this.klok.wacht(1);
  }
  async opTv(s, n) { let St; await ui.gordijn(() => { ui.alles_weg(); ui.stripWeg(true); St = new Studio(this.spelers); this.motor.zet(St); geluid.muziek('show'); geluid.sfeer(null); geluid.alvastBestand('reclame'); }); await this.klok.wacht(0.8); const w = [s, ...schud(this.spelers.filter((x) => x !== s))].slice(0, n), tv = await uitzending(this, St, w, w.length ? '2.345 punten met Kerst' : 'Niemand had een goed antwoord'); await this.naarBord(s, () => { tv.weg(); St.weg(); }); }
  // De finale eindigt hier niet met een nieuw potje, maar gewoon weer bij het menu.
  async naFinale(_naar, P) { await ui.gordijn(() => { ui.alles_weg(); this.eindpodium = null; this.motor.zet(this.bord); P.weg(); geluid.muziek('bord'); }); }

  // ------------------------------------------------------------ halverwege terug naar het menu
  // Wat nog liep wordt weggegooid: alle wachtende stappen vervallen, en het bord wordt achter het gordijn opnieuw opgebouwd.
  get magTerug() { return !!this.bezig && !this.breekt; }
  async afbreken() {
    if (!this.magTerug) return; this.breekt = true; const K = this.klok, M = this.motor, P = this.pauze; this.actief = null; if (this.mini) this.mini.loopt = false; K.taken = []; K.pauze = K.rust = false; this.groep.vragen.clear(); M.snelheid = 1; M.zwaai = null; M.elk = this.elk0.slice();
    if (P.nu) { clearInterval(P.nu.tik); P.nu = null; document.getElementById('pauze').hidden = true; geluid.rustig(false); pauzemuziek.stop(); for (const x of this.spelers) P.stuur(x); } P.wens = null; P.dicht();
    this.overslaan = null; this.over = this.dia.over = this.dia.magOver = false; document.getElementById('overslaan').hidden = true; geluid.stopReclame(); this.groep.kijk('Terug naar het testmenu', 'Een momentje.', 'loop'); for (const x of this.spelers) this.groep.tril(x, 30);
    await ui.gordijn(() => {
      ui.alles_weg(); document.body.classList.remove('film', 'zwart'); document.getElementById('kaarten').classList.remove('eindstand'); const oud = new Set([...M.gezien, this.mini, this.huldiging, this.eindpodium, this.bord].filter(Boolean)); this.mini = this.huldiging = this.eindpodium = null; this.bord = new Bord(K); this.bord.zetSpelers(this.spelers); this.onthoud(); M.zet(this.bord); this.bord.zetCamera([0, 31, 53], [0, 1.2, -2]); M.gezien.clear(); ui.stripWeg(false); ui.stripUit(); this.strip(); geluid.muziek('bord'); geluid.sfeer('dorp');
      for (const t of oud) try { t.weg(); } catch (e) { console.warn(e); }
    }); this.breekt = false; this.bezig = null; this.app.speelSpel();
  }
}
