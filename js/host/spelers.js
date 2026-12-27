// Spelers beheren: verbinding met de server, telefoonschermen, vragen stellen en computerspelers.
import { Lijn, SnelLijn, Volgorde, nieuwer, kanSnel } from '../gedeeld/netwerk.js';
import { Naspeler } from './naspelen.js';
import { willekeurig, schoonPop, schoonNaam } from '../gedeeld/onderdelen.js';
import { SPELERKLEUR, kies, schud } from '../gedeeld/hulp.js';

const BOTNAMEN = ['Geesje', 'Harm', 'Jantje', 'Roelof', 'Trijntje', 'Berend', 'Aaltje', 'Klaas-Jan', 'Hillechien', 'Geert-Jan', 'Lammie', 'Siebrand', 'Wubbo', 'Alie', 'Tamme', 'Fenna'];

export class Speler {
  constructor(groep, sid, bot) {
    this.groep = groep; this.sid = sid; this.bot = bot; this.verbonden = !bot; this.wegSinds = 0; this.naam = ''; this.pop = null; this.kleur = '#fff'; this.nr = 0;
    this.joy = { x: 0, y: 0 }; this.knop = {}; this.druk = {}; this.klaar = false; this.net = { q: {}, uit: 0, reeks: Date.now() }; this.scherm = null; this.patch = null; this.munten = 0; this.nieuw();
  }
  nieuw() { if (this.pop) { delete this.pop.henna; delete this.pop.piercing; } this.munten = 0; this.tegel = 0; this.rondjes = 0; this.kort = false; this.dubbelDobbel = false; this.dubbelMunt = 0; this.pauzes = 0; this.stat = { minigames: 0, quizgoed: 0, gokwinst: 0, gokken: 0, gespeeld: 0, stappen: 0, gestolen: 0, verloren: 0 }; }
  get auto() { return this.bot || (!this.verbonden && this.groep.klok.t - this.wegSinds > 4); }      // speelt de computer nu voor deze speler?
  neem(k) { const d = this.druk[k]; this.druk[k] = false; return !!d; }                                // is knop k ingedrukt sinds de vorige keer?
  get direct() { return !!this.net.snel?.open; }      // rechtstreekse lijn met de telefoon, zonder de server ertussen
  // De telefoon stuurt 30 tot 60 standen per seconde. Beginnen, stoppen en omkeren telt direct, de rest glijdt vloeiend over.
  stuur(x, y) { const j = this.joy, d = (this.joyDoel ??= { x: 0, y: 0 }); d.x = x; d.y = y; if ((!x && !y) || Math.hypot(j.x, j.y) < 0.05 || x * j.x + y * j.y < 0) { j.x = x; j.y = y; } }
  glij(dt) { const d = this.joyDoel, j = this.joy; if (!d || this.auto || (j.x === d.x && j.y === d.y)) return; const f = 1 - Math.exp(-dt * (this.direct ? 72 : 42)); j.x += (d.x - j.x) * f; j.y += (d.y - j.y) * f; if (Math.abs(d.x - j.x) + Math.abs(d.y - j.y) < 0.004) { j.x = d.x; j.y = d.y; } }
  stilte() { this.vinger = null; if (this.mik) this.mik.x = this.mik.y = 0; this.joyDoel = null; this.joy.x = this.joy.y = 0; this.knop = {}; this.druk = {}; this.richting = null; }
}

export class Groep {
  constructor(klok) { this.klok = klok; this.lijst = []; this.lijn = null; this.code = null; this.sleutel = null; this.max = 4; this.vragen = new Map(); this.volg = 1; this.luister = {}; this.laatsteStatus = new Map(); }

  // ------------------------------------------------------------ verbinding
  open(max) {
    this.max = max;
    return new Promise((ok) => {
      this.lijn = new Lijn({ open: () => { this.lijn.stuur({ t: 'maak', max: this.max, code: this.code || undefined, sleutel: this.sleutel || undefined, ...this.kenners() }); this.luister.verbinding?.(true); }, dicht: () => this.luister.verbinding?.(false), bericht: (m) => { if (m.t === 'kamer') { const nieuw = this.code && this.code !== m.code; this.code = m.code; this.sleutel = m.sleutel; if (nieuw) this.luister.nieuweCode?.(); ok(m.code); } this.bericht(m); } });
    });
  }
  sluit() { for (const s of this.lijst) { s.net.snel?.stop(); clearTimeout(s.net.tm); } this.lijn?.stop(); this.lijn = null; this.code = this.sleutel = null; }
  slot(dicht) { this.dicht = dicht; this.lijn?.stuur({ t: 'slot', dicht }); }
  // Is de server opnieuw opgestart, dan kent hij niemand meer. Wij wel: we geven door wie er meedoen (alleen een hash van hun sleutel) en of het spel al bezig is.
  kenners() { return this.code ? { spelers: this.lijst.filter((s) => !s.bot && s.sid && s.h).map((s) => [s.sid, s.h]), dicht: !!this.dicht } : {}; }
  bericht(m) {
    if (m.t === 'speler') {
      let s = this.lijst.find((x) => x.sid === m.id); if (!s) { s = new Speler(this, m.id, false); this.lijst.push(s); this.nummer(); this.luister.erbij?.(s); } if (m.h) s.h = m.h;
      const was = s.verbonden && s.net.serverWeg && s.direct; s.net.serverWeg = false; if (was) return;   // alleen de server was even weg, de rechtstreekse lijn niet
      s.verbonden = true; s.wegSinds = 0; this.ververs(s); this.luister.terug?.(s);
    } else if (m.t === 'speler_weg') { const s = this.lijst.find((x) => x.sid === m.id); if (s) { s.net.serverWeg = true; if (!s.direct) this.kwijt(s); } }
    else if (m.t === 'speler_eruit') { const s = this.lijst.find((x) => x.sid === m.id); if (s) this.eruit(s, false); }
    else if (m.t === 'van') { const s = this.lijst.find((x) => x.sid === m.id); if (s) { const d = m.d; const k = d && Number.isInteger(d.q) && { joy: 1, mik: 2, richt: 3, flip: 4 }[d.a]; if (k) this.stand(s, k === 4 ? [4, d.q, d.L, d.R, d.tL, d.tR, d.nu, d.r] : k === 3 ? [3, d.q, d.X, d.Y, d.t] : [k, d.q, d.x, d.y, Number.isFinite(d.t) ? d.t : undefined]); else this.binnen(s, d); } }
    else if (m.t === 'overgenomen' || m.t === 'fout') this.luister.fout?.(m);
  }
  kwijt(s) { if (!s.verbonden) return; s.verbonden = false; s.wegSinds = this.klok.t; s.stilte(); this.luister.weg?.(s); }
  // Alles wat er nu op de telefoon hoort te staan opnieuw sturen, met een nieuwe reeks nummers.
  ververs(s) { s.net.reeks = Math.max(s.net.reeks + 1, Date.now()); s.net.uit = 0; this.laatsteStatus.delete(s); this.stuurStatus(s); if (s.scherm) { this.naar(s, { t: 'scherm', ...s.scherm }); if (s.patch) this.naar(s, { t: 'bij', ...s.patch }); } }

  // ------------------------------------------------------------ rechtstreekse lijn (zie netwerk.js)
  hoi(s, d) {   // de telefoon meldt zich, na elke (her)verbinding met de server
    const N = s.net; if (N.p !== d.p) { N.p = d.p; N.in?.stop(); N.in = null; N.q = {}; N.flip = null; N.snel?.stop(); N.snel = null; N.pogingen = 0; } else if (!d.snel && N.snel) { N.snel.stop(); N.snel = null; }
    if (d.kan && !N.snel) this.snel(s);
  }
  snel(s) {
    if (!kanSnel() || this.geenSnel || !this.lijst.includes(s)) return; const N = s.net, g = N.g = (N.g || 0) + 1; clearTimeout(N.tm); let S; const mij = () => N.snel === S;
    S = N.snel = new SnelLijn({ begin: true, sein: (m) => this.lijn?.naar(s.sid, JSON.stringify({ t: 'rtc', g, ...m })), los: (m) => mij() && this.stand(s, m), vast: (t) => { if (!mij()) return; let m; try { m = JSON.parse(t); } catch { return; } this.binnen(s, m); },
      staat: (aan) => { if (!mij()) return; if (aan) N.pogingen = 0; else if (N.serverWeg) this.kwijt(s); }, klaar: () => { if (!mij()) return; N.snel = null; N.pogingen = (N.pogingen || 0) + 1; if (N.pogingen < 4) N.tm = setTimeout(() => { if (s.verbonden && !N.snel) this.snel(s); }, [0, 4000, 15000, 45000][N.pogingen]); } });
  }
  binnen(s, d) { if (!d || typeof d !== 'object') return; if (d.a === 'rtc') { if (d.g === s.net.g) s.net.snel?.sein(d); return; } if (d.a === 'hoi') { this.hoi(s, d); return; } if (!Number.isInteger(d._n)) { this.invoer(s, d); return; } if (d._p !== s.net.p) return; (s.net.in ??= new Volgorde((m) => this.invoer(s, m))).neem(d._n, d); }
  // Flippers (4). Elk pakketje heeft de hele stand: hoe vaak elke kant van stand wisselde en wanneer hij voor het laatst omlaag ging, volgens de klok van de telefoon.
  // Uit de pakketjes die er het vlotst doorheen kwamen leiden we af hoe die klok met de onze samenvalt. Zo weten we op de milliseconde wanneer de duim neerkwam.
  flip(s, [L, R, tL, tR, nu, r], hier = performance.now()) {
    if (![L, R, tL, tR, nu].every(Number.isFinite)) return; const weg = s.direct ? Math.min(20, (s.net.snel?.snelst ?? 4) / 2) : Math.min(60, ((this.lijn?.snelst ?? 20) + (Number.isFinite(r) ? r : 20)) / 2);
    const f = (s.net.flip ??= { n: [L - (L & 1), R - (R & 1)], af: Infinity, weg: 0 }), x = hier - nu; f.af += 0.02; if (x <= f.af || Math.abs(x - f.af) > 5000) { f.af = x; f.weg = weg; }
    [[L, tL], [R, tR]].forEach(([n, t], i) => { const k = i ? 'R' : 'L'; let d = n - f.n[i]; if (d <= 0) return; if (d > 4) { f.n[i] += d - (d & 1 ? 1 : 2); d = n - f.n[i]; } const op = Math.min(hier, t + f.af - f.weg); while (d-- > 0) { const neer = ++f.n[i] & 1; s.knop[k] = !!neer; if (neer) { s.druk[k] = true; this.luister.knop?.(s, k, op); } else this.luister.los?.(s, k); } });
  }
  // Joystick (1), mikken (2) of richten (3): alleen de nieuwste stand telt.
  stand(s, [soort, q, a, b, t, ...meer]) { if (!nieuwer(q, s.net.q[soort])) return; s.net.q[soort] = q; if (soort === 4) { this.flip(s, [a, b, t, ...meer]); return; } this.invoer(s, soort === 3 ? { a: 'richt', X: a, Y: b, t } : { a: soort === 2 ? 'mik' : 'joy', x: a, y: b, t }); }

  invoer(s, d) {
    if (!d || typeof d !== 'object') return; const n = (v) => (Number.isFinite(v) ? Math.max(-1, Math.min(1, v)) : 0);
    switch (d.a) {
      case 'joy': s.stuur(n(d.x), n(d.y)); break;
      case 'knop': { const k = String(d.k).slice(0, 2); s.knop[k] = !!d.neer; if (d.neer) { s.druk[k] = true; this.luister.knop?.(s, k); } else this.luister.los?.(s, k); break; }
      case 'richt': this.luister.richt?.(s, n(d.x), n(d.y), d); break;
      case 'pauze': this.luister.pauze?.(s, String(d.soort)); break;
      case 'mik': { const m = (s.mik ??= { x: 0, y: 0 }); m.x = n(d.x); m.y = n(d.y); if (Number.isFinite(d.t)) (s.vinger ??= new Naspeler()).neem(m.x, m.y, d.t); break; }
      case 'verder': this.luister.verder?.(s); break;
      case 'pop': { const naam = schoonNaam(d.naam); if (!naam) return; s.naam = this.uniek(naam, s); s.pop = schoonPop(d.pop); this.laatsteStatus.delete(s); this.stuurStatus(s); this.luister.pop?.(s); break; }
      case 'emote': this.luister.emote?.(s, String(d.id)); break;
      case 'ready': this.luister.ready?.(s, !!d.aan); break;
      case 'teken': this.luister.teken?.(s, d); break;
      case 'raad': this.luister.raad?.(s, String(d.tekst ?? '').slice(0, 60)); break;
      case 'kaart': this.luister.kaart?.(s, d); break;
      case 'slag': this.luister.slag?.(s, d); break;
      case 'over': this.luister.over?.(s); break;
      case 'opnieuw': this.luister.opnieuw?.(s, d.naar === 'weg' ? 'weg' : 'nog'); break;
      case 'kleed': this.luister.kleed?.(s, !!d.aan); break;
      default: {
        if (d.v === undefined || d.v === null) { if (d.a === 'druk') this.luister.druk?.(s); else if (d.a === 'gooi') this.luister.gooi?.(s, d); return; }
        const q = this.vragen.get(d.v); if (q && q.s === s && q.soort === d.a) { if (q.keur && !q.keur(d)) return; if (q.elk) q.elk(d); else { this.vragen.delete(d.v); q.ok(d); } }
      }
    }
  }
  // Een telefoon met een nieuwe sleutel krijgt de plek van een speler uit een opgeslagen potje.
  neemPlek(nieuw, s) { this.lijst = this.lijst.filter((x) => x !== nieuw); for (const [v, q] of this.vragen) if (q.s === nieuw) this.vragen.delete(v); s.sid = nieuw.sid; s.net.snel?.stop(); s.net = nieuw.net; nieuw.net = { q: {}, uit: 0, reeks: Date.now() }; s.net.in?.stop(); { const o = s.net.in; if (o) { s.net.in = new Volgorde((m) => this.invoer(s, m)); s.net.in.n = o.n; } } s.net.snel?.stop(); s.net.snel = null; s.net.pogingen = 0; s.verbonden = true; s.wegSinds = 0; s.zoek = false; this.ververs(s); this.snel(s); this.luister.terug?.(s); }
  uniek(naam, s) { let x = naam, i = 2; while (this.lijst.some((q) => q !== s && q.naam.toLowerCase() === x.toLowerCase())) x = `${naam.slice(0, 10)} ${i++}`; return x; }

  // ------------------------------------------------------------ telefoonschermen
  // Over allebei de wegen, met een nummer: de telefoon neemt wat het eerst binnen is.
  naar(s, d) { if (s.bot || !s.verbonden) return; const N = s.net, tekst = JSON.stringify({ ...d, _r: N.reeks, _n: ++N.uit }); N.snel?.vast(tekst); this.lijn?.naar(s.sid, tekst); }
  scherm(s, d) { s.scherm = d; s.patch = null; this.naar(s, { t: 'scherm', ...d }); }
  bij(s, d) { s.patch = { ...s.patch, ...d }; this.naar(s, { t: 'bij', ...d }); }
  tril(s, p = 40) { this.naar(s, { t: 'tril', p }); }
  meld(s, tekst) { this.naar(s, { t: 'melding', tekst }); }
  allen(d, behalve = null) { for (const s of this.lijst) if (s !== behalve && s.pop) this.scherm(s, d); }
  kijk(titel, tekst = 'Kijk naar het grote scherm.', ic = 'tv', behalve = null) { this.allen({ s: 'wacht', titel, tekst, ic, dans: this.inSpel ? 1 : undefined }, behalve); }
  stuurStatus(s, inSpel = this.inSpel) { if (s.bot) return; const d = { naam: s.naam, kleur: s.kleur, munten: inSpel ? s.munten : null, plek: inSpel ? this.plek(s) : 0 }, j = JSON.stringify(d); if (this.laatsteStatus.get(s) === j) return; this.laatsteStatus.set(s, j); this.naar(s, { t: 'status', ...d }); }
  status() { for (const s of this.lijst) if (s.pop) this.stuurStatus(s); }
  plek(s) { return 1 + this.lijst.filter((x) => x.pop && x.munten > s.munten).length; }

  // Stel een vraag aan een speler. Geeft het antwoord, of na `tijd` seconden (of bij een computerspeler) het antwoord van `bot()`.
  async vraag(s, scherm, o) {
    const v = this.volg++; let klaar = null; const p = new Promise((ok) => { this.vragen.set(v, { s, soort: o.soort || 'kies', ok: (d) => { klaar = d; ok(d); }, keur: o.keur }); });
    this.scherm(s, { ...scherm, v, tijd: o.toonTijd === false ? undefined : o.tijd });
    const start = this.klok.t, denk = (o.denk ?? 1.2) + Math.random() * (o.denkPlus ?? 1.4); let autoSinds = null;
    this.klok.tot(() => {
      if (klaar) return true; if (o.stop?.()) { klaar = { af: true }; } else if (s.auto) { autoSinds ??= this.klok.t; if (this.klok.t - Math.max(autoSinds, start) >= denk) klaar = o.bot(); } else { autoSinds = null; if (o.tijd && this.klok.t - start > o.tijd + 0.6) klaar = { ...o.bot(), telaat: true }; }
      if (klaar) { const q = this.vragen.get(v); this.vragen.delete(v); q?.ok(klaar); return true; } return false;
    });
    return p;
  }
  // Blijvend luisteren naar antwoorden (zoals krassen). Geeft { v, stop }.
  stroom(s, soort, elk) { const v = this.volg++; this.vragen.set(v, { s, soort, elk, ok() {} }); return { v, stop: () => this.vragen.delete(v) }; }
  // Wacht tot alle spelers op "klaar" hebben gedrukt (of de tijd om is).
  async wachtKlaar(spelers, maakScherm, tijd = 25) { const klaar = new Set(); await Promise.all(spelers.map((s) => this.vraag(s, maakScherm(s), { soort: 'druk', tijd, toonTijd: false, denk: 1.5, bot: () => ({}) }).then(() => { klaar.add(s); this.luister.klaarTel?.(klaar.size, spelers.length); }))); }

  // ------------------------------------------------------------ lijst
  nummer() { const vrij = SPELERKLEUR.filter((k) => !this.lijst.some((s) => s.kleur === k)); for (const s of this.lijst) if (s.kleur === '#fff') s.kleur = vrij.shift(); this.lijst.forEach((s, i) => { s.nr = i; }); }
  eruit(s, kick = true) { const i = this.lijst.indexOf(s); if (i < 0) return; this.lijst.splice(i, 1); s.net.snel?.stop(); s.net.in?.stop(); clearTimeout(s.net.tm); if (kick && !s.bot) this.lijn?.stuur({ t: 'kick', id: s.sid }); this.nummer(); this.luister.eruit?.(s); }
  bot() { const s = new Speler(this, null, true); const vrij = schud(BOTNAMEN).find((n) => !this.lijst.some((x) => x.naam === n)) || 'Robot'; s.naam = vrij; s.pop = willekeurig(); const v = ['Geesje', 'Jantje', 'Trijntje', 'Aaltje', 'Hillechien', 'Lammie', 'Alie', 'Fenna'].includes(vrij); s.pop.g = v ? 'v' : 'm'; if (v) { s.pop.baard = 'geen'; if (['kort', 'kaal', 'kaalmetrand', 'matje'].includes(s.pop.haar)) s.pop.haar = kies(['lang', 'bob', 'staart']); } this.lijst.push(s); this.nummer(); this.luister.erbij?.(s); this.luister.pop?.(s); return s; }
  get mensen() { return this.lijst.filter((s) => !s.bot); }
  get spelend() { return this.lijst.filter((s) => s.pop); }
}
