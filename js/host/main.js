// Startpunt van het grote scherm: titel, spelregels, lobby en daarna het spel.
import qrcode from '../../lib/qrcode.min.js';
import { Motor } from './motor.js';
import { Groep } from './spelers.js';
import { Dialoog } from './dialoog.js';
import { Lobby } from './lobby.js';
import { geluid } from './geluid.js';
import { ui, $, el, esc } from './ui.js';
import { icoon } from '../gedeeld/iconen.js';
import { MAX_SPELERS } from '../gedeeld/hulp.js';
import { houdWakker, wakker } from '../gedeeld/wakker.js';
import { REGELS, standaardRegels, schatDuur } from './regels.js';
import { lampsnoer } from './lampsnoer.js';
import { Spel } from './spel.js';
import { TestSpel, TESTREGELS } from './testspel.js';
import { pauzemuziek } from './pauzemuziek.js';

class App {
  constructor() {
    this.motor = new Motor($('doek')); this.klok = this.motor.klok; ui.klok = this.klok; this.groep = new Groep(this.klok); this.dialoog = new Dialoog(this.klok, this.groep); this.fase = 'titel'; this.qrZicht = false; try { this.potjes = Number(localStorage.getItem('nowe-potjes')) || 0; } catch { this.potjes = 0; }
    this.regels = standaardRegels(); this.luisteraars(); this.knoppen(); this.titel(); houdWakker(); lampsnoer(document.querySelector('.lamprand')); pauzemuziek.begin(); this.testKijk(); this.motor.elk.push((dt) => { ui.losOp(dt); for (const s of this.groep.lijst) s.glij(dt); });
  }

  luisteraars() {
    const L = this.groep.luister;
    L.erbij = (s) => { if (this.fase !== 'lobby') return; geluid.fx('klaar'); if (!s.bot) this.groep.scherm(s, { s: 'maker' }); this.plekken(); };
    L.pop = (s) => { s.kleedt = false; if (this.fase === 'lobby') { this.lobby.zetSpeler(s); this.plekken(); } };
    L.eruit = (s) => { this.lobby?.haalWeg(s); if (this.fase === 'lobby') this.plekken(); this.spel?.eruit?.(s); };
    L.weg = () => { if (this.fase === 'lobby') this.plekken(); this.spel?.strip?.(); }; L.terug = (s) => { if (this.fase === 'lobby') this.plekken(); this.spel?.strip?.(); if (s) this.spel?.pauze?.terug(s); };
    L.ready = (s, aan) => { if (this.fase !== 'lobby' || !s.pop || s.kleedt || !this.lobby.magKlaar) return; s.klaar = aan; geluid.fx(aan ? 'klaar' : 'klik'); this.groep.bij(s, { klaar: aan }); this.plekken(); };
    L.knop = (s, k) => { if (this.fase === 'lobby') this.lobby.knop(s, k); else this.spel?.knop?.(s, k); }; L.los = (s, k) => this.spel?.los?.(s, k); L.richt = (s, x, y, d) => this.spel?.richt?.(s, x, y, d); L.pauze = (s, soort) => this.spel?.pauze?.vraag(s, soort); L.verder = (s) => this.spel?.pauze?.verder(s); L.gooi = (s, d) => this.spel?.actief?.gooi?.(s, d); L.teken = (s, d) => this.spel?.actief?.streek?.(s, d); L.raad = (s, t) => this.spel?.actief?.raad?.(s, t); L.kaart = (s, d) => this.spel?.actief?.kaartje?.(s, d); L.slag = (s, d) => this.spel?.actief?.slag?.(s, d);
    L.emote = (s, id) => { if (this.fase === 'lobby') this.lobby.emote(s, id); else this.spel?.emote?.(s, id); }; L.over = (s) => { if (this.dialoog.leider === s) this.spel?.overslaan?.(); }; L.druk = (s) => { if (this.dialoog.leider === s) this.dialoog.druk(); };
    L.verbinding = (aan) => { $('offline').hidden = aan; }; L.opnieuw = (s, naar) => this.spel?.opnieuw?.(naar, s);
    L.kleed = (s, aan) => { if (this.fase !== 'lobby' || !s.pop) return; s.kleedt = aan; s.stilte(); if (aan) { s.klaar = false; geluid.fx('gordijn'); this.groep.scherm(s, { s: 'maker', terug: 1, pop: s.pop, naam: s.naam }); const w = this.lobby.wie.get(s); if (w) this.lobby.praat(w, 'Even omkleden!'); } else this.lobby.bediening(s); this.plekken(); }; L.nieuweCode = () => { if (this.fase === 'lobby') this.toonCode(); };
    L.fout = (m) => { if (m.t === 'overgenomen') { this.groep.lijn?.stop(); this.klok.pauze = true; ui.banner('Geopend in een ander venster', 'Het spel loopt daar verder.', Infinity); } else alert(m.melding); }; L.klaarTel = (n, van) => ui.uitlegVoet(`${n} van ${van} klaar`);
  }

  knoppen() {
    const fx = () => geluid.fx('klik'); geluid.start(); this.schermhint(); this.versie(); addEventListener('pointerdown', () => geluid.start()); addEventListener('keydown', (e) => { geluid.start(); if (e.target.tagName === 'INPUT') return; if (e.key === 'm') { geluid.stil = !geluid.stil; geluid.zetVolume(); } else if (e.key === 'f') this.vol(); else if (e.key === ' ' || e.key === 'Enter') { if (e.target.tagName !== 'BUTTON') this.dialoog.druk(); } });
    $('nieuw').onclick = () => { fx(); this.kiesRegels(); }; $('terug').onclick = () => { fx(); this.titel(); }; $('open').onclick = () => { fx(); this.openLobby(); };
    $('botbij').onclick = () => { fx(); if (this.ruimte() > 0) this.groep.bot(); this.plekken(); };
    $('overslaan').onclick = () => { fx(); this.spel?.overslaan?.(); };
    const M = $('menu'); $('tandwiel').onclick = () => { fx(); $('volMuziek').value = geluid.vol.muziek; $('volEffect').value = geluid.vol.effect; $('wakker').textContent = { aan: 'Het scherm blijft vanzelf aan.', film: 'Het scherm blijft aan via een omweg. Gaat het toch uit, zet dan de slaapstand van je computer uit.', nee: 'Deze browser kan het scherm niet aan houden. Zet de slaapstand van je computer zelf uit.', uit: 'Het scherm aan houden wordt nog geregeld. Open het menu zo nog eens.' }[wakker.staat]; this.menuSpelers(); $('naarTest').hidden = !this.spel?.magTerug; $('stoppen').hidden = this.fase === 'titel'; this.klok.pauze = this.fase === 'spel'; M.showModal(); }; M.addEventListener('close', () => { this.klok.pauze = false; }); $('menuDicht').onclick = () => M.close(); $('naarTest').onclick = () => { fx(); M.close(); this.spel?.afbreken?.(); }; $('testgame').onclick = () => { fx(); this.testgame(); }; $('volMuziek').oninput = (e) => geluid.zetVolume({ muziek: Number(e.target.value) }); $('volEffect').oninput = (e) => { geluid.zetVolume({ effect: Number(e.target.value) }); fx(); }; $('volscherm').onclick = () => this.vol();
    $('creditsOpen').onclick = () => { fx(); $('credits').showModal(); }; $('creditsDicht').onclick = () => $('credits').close(); this.muis();
    let zeker = false; $('stoppen').onclick = () => { if (!zeker) { zeker = true; $('stoppen').textContent = 'Zeker weten?'; setTimeout(() => { zeker = false; $('stoppen').textContent = 'Spel stoppen'; }, 3000); return; } location.reload(); };
    addEventListener('beforeunload', (e) => { if (this.fase === 'spel' && !zeker) e.preventDefault(); });
  }
  // Eigen muisaanwijzer: buiten de menu's verdwijnt hij als de muis even stilligt.
  muis() { const B = document.body; let t = null; const inMenu = () => $('menu').open || $('credits').open || this.fase === 'titel' || this.fase === 'regels', weg = () => { if (!inMenu()) B.classList.add('muisweg'); else t = setTimeout(weg, 1000); }, wek = () => { B.classList.remove('muisweg'); clearTimeout(t); t = setTimeout(weg, 2500); }; for (const n of ['pointermove', 'pointerdown']) addEventListener(n, (e) => { if (e.pointerType !== 'touch') wek(); }); for (const id of ['menu', 'credits']) $(id).addEventListener('close', wek); wek(); }
  // Staat er een nieuwere versie op de server dan hier geladen is? Dan melden we dat, maar nooit tijdens een spel.
  async versie() {
    const haal = async () => { try { const r = await fetch('assets/versie.txt', { cache: 'no-store' }); return r.ok ? (await r.text()).trim().slice(0, 40) : ''; } catch { return ''; } }, hier = await haal(), K = $('nieuweversie'); if (!hier) return; $('versienr').textContent = `Versie ${hier}`; K.onclick = () => location.reload();
    const kijk = async () => { const vrij = this.fase === 'titel' || this.fase === 'regels' || (this.fase === 'lobby' && !this.groep.mensen.length); if (!vrij) { K.hidden = true; return; } if (!this.nieuwer) { const nu = await haal(); this.nieuwer = !!nu && nu !== hier; } if (this.nieuwer && this.fase === 'titel' && !document.fullscreenElement && !$('menu').open) location.reload(); else K.hidden = !this.nieuwer; }; setInterval(kijk, 20000); this.versieKijk = kijk;
  }
  // De testgame gaat aan met een commando op de server (test.sh). Dan staat er op het startscherm een knop bij, of open de site met ?test erachter.
  async testKijk() {
    const wil = new URLSearchParams(location.search).has('test'), kijk = async () => { if (this.fase !== 'titel') return false; let aan = false; try { const r = await fetch('api/test', { cache: 'no-store' }); aan = r.ok && !!(await r.json()).aan; } catch { /* dan niet */ } $('testgame').hidden = !aan; $('testhint').hidden = aan || !wil; return aan; }; if (wil) history.replaceState(null, '', location.pathname + location.hash); if (await kijk() && wil && this.fase === 'titel') this.testgame(); setInterval(kijk, 8000);
  }
  async testgame() { this.test = true; this.regels = { ...this.regels, ...TESTREGELS }; await this.openLobby(); }
  // Linksboven op het startscherm, zolang het spel nog niet het hele scherm vult.
  schermhint() {
    const H = $('schermhint'), heel = matchMedia('(display-mode: fullscreen)'), zet = () => { H.hidden = this.fase !== 'titel' || !!document.fullscreenElement || heel.matches || !document.fullscreenEnabled; H.querySelector('small').hidden = !geluid.ctx || geluid.ctx.state === 'running'; }; this.schermhintZet = zet; H.onclick = () => { geluid.fx('klik'); this.vol(); }; document.addEventListener('fullscreenchange', zet); heel.addEventListener?.('change', zet); geluid.ctx?.addEventListener('statechange', zet); zet();
    let vraag = null; const I = $('installeer'); addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); vraag = e; I.hidden = false; }); I.onclick = async () => { if (!vraag) return; const v = vraag; vraag = null; I.hidden = true; await v.prompt(); };   // als app mag de muziek van de browser meteen spelen
  }
  vol() { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.().catch(() => {}); }
  menuSpelers() { const m = $('menuSpelers'); m.innerHTML = ''; if (this.fase !== 'lobby' && this.fase !== 'spel') return; for (const s of this.groep.lijst) { if (this.fase === 'spel' && s.bot && !s.over) continue; const d = el(`<div><span>${esc(s.naam || 'Nieuwe speler')}${s.bot ? ' (computer)' : s.verbonden ? '' : ' (even weg)'}</span><button>${this.fase === 'spel' ? 'Computer laten spelen' : 'Verwijderen'}</button></div>`); d.querySelector('button').onclick = () => { if (this.fase === 'spel') { if (!s.bot) { this.groep.lijn?.stuur({ t: 'kick', id: s.sid }); s.bot = s.over = true; s.verbonden = false; } } else this.groep.eruit(s); this.menuSpelers(); this.plekken(); }; if (this.fase === 'spel' && s.bot) d.querySelector('button').remove(); m.append(d); } }

  // Hoeveel computerspelers passen er nog bij, als alle mensen nog komen?
  ruimte() { return MAX_SPELERS - Math.max(this.regels.spelers, this.groep.mensen.length) - (this.groep.lijst.length - this.groep.mensen.length); }

  // ---------------------------------------------------------------- titel en regels
  laag(id) { for (const x of ['titel', 'regels', 'lobbyhud']) $(x).hidden = x !== id; this.schermhintZet?.(); this.versieKijk?.(); }
  titel() { this.fase = 'titel'; if (!this.lobby) this.lobby = new Lobby(this); this.motor.zet(this.lobby); this.laag('titel'); $('telefoonhint').hidden = !matchMedia('(pointer: coarse) and (max-width: 900px)').matches; geluid.muziek('titel'); this.lobby.vasteCamera = true; const L = this.lobby; L.zetCamera([-9, 7, 17], [0, 3, -4]); this.zweef = (dt) => { const t = L.t * 0.12; L.camPlek.set(Math.sin(t) * 9, 6.5 + Math.sin(t * 0.7) * 1.2, 16.5 + Math.cos(t * 1.3) * 2); L.kijk.set(Math.sin(t) * 2, 3.4, -5); }; if (!L.elk.includes(this.zweefF)) { this.zweefF = (dt) => { if (this.fase === 'titel' || this.fase === 'regels') this.zweef(dt); }; L.elk.push(this.zweefF); } }
  kiesRegels() {
    this.fase = 'regels'; this.laag('regels'); const lijst = $('regelLijst'); lijst.innerHTML = ''; const duur = () => { $('duur').textContent = schatDuur(this.regels); };
    for (const r of REGELS) {
      const d = el(`<div class="regel ${r.hoofd ? 'hoofd' : ''}"><b>${esc(r.naam)}</b><small></small><div class="stap"><button aria-label="Minder">−</button><output></output><button aria-label="Meer">+</button></div></div>`), [min, plus] = d.querySelectorAll('button'); const zet = (stap) => { let i = r.keuzes.findIndex((k) => k[0] === this.regels[r.id]); i = Math.max(0, Math.min(r.keuzes.length - 1, i + stap)); this.regels[r.id] = r.keuzes[i][0]; d.querySelector('output').textContent = r.keuzes[i][1]; d.querySelector('small').textContent = r.keuzes[i][2] || r.uitleg; min.disabled = i === 0; plus.disabled = i === r.keuzes.length - 1; duur(); try { localStorage.setItem('nowe-regels', JSON.stringify(this.regels)); } catch { /* mag */ } };
      min.onclick = () => { geluid.fx('bliep', { n: 0 }); zet(-1); }; plus.onclick = () => { geluid.fx('bliep', { n: 5 }); zet(1); }; zet(0); lijst.append(d);
    } duur();
  }

  // ---------------------------------------------------------------- lobby
  async openLobby() {
    this.fase = 'lobby'; this.laag('lobbyhud'); this.lobby.vasteCamera = false; this.qrZicht = true; geluid.muziek('lobby'); geluid.sfeer('casino'); setTimeout(() => geluid.alvast('cherso', 'villa', 'bord', 'show', 'spanning', 'douwe', 'quiz', 'gok'), 6000); this.plekken(); $('code').textContent = '····';
    if (!this.groep.lijn) await this.groep.open(this.regels.spelers); else this.groep.lijn.stuur({ t: 'max', max: this.regels.spelers });
    this.groep.slot(false); await this.toonCode(); for (let i = 0; i < this.regels.bots; i++) { await this.klok.wacht(0.5); if (this.fase === 'lobby' && this.ruimte() > 0) this.groep.bot(); } this.wachtLobby();
  }
  async toonCode() {
    let basis = location.origin + location.pathname.replace(/[^/]*$/, ''); if (['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) { try { const a = (await (await fetch('api/adres')).json()).adressen; if (a?.length) basis = basis.replace(location.hostname, a[0]); } catch { /* dan maar localhost */ } }
    const url = `${basis}speel?c=${this.groep.code}`, q = qrcode(0, 'M'); q.addData(url); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x + 3} ${y + 3}h1v1h-1z`; $('qr').innerHTML = `<svg viewBox="0 0 ${n + 6} ${n + 6}" shape-rendering="crispEdges" role="img" aria-label="QR-code om mee te doen"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#2b1418"/></svg>`; $('adres').textContent = `${basis.replace(/^https?:\/\//, '')}speel`; ui.pas([$('adres')]); document.fonts?.ready.then(() => ui.pas([$('adres')])); $('code').textContent = this.groep.code; this.url = url;
  }
  plekken() {
    if (this.fase !== 'lobby') return; const l = this.groep.lijst, U = $('plekken'), mensen = this.groep.mensen, klaarMetPop = mensen.length > 0 && mensen.every((s) => s.pop), vol = mensen.length >= this.regels.spelers; const mag = klaarMetPop && l.length >= 2;
    U.innerHTML = l.map((s) => `<li><i style="background:${s.kleur}"></i><span>${s.pop ? esc(s.naam) : 'Maakt een poppetje'}</span>${s.kleedt && s.verbonden ? '<em>kleedt zich om</em>' : s.klaar || s.bot ? `<span class="ok">${icoon('klaar')}</span>` : s.verbonden ? '' : '<em>even weg</em>'}</li>`).join('') + Array.from({ length: Math.max(0, this.regels.spelers - mensen.length) }, () => '<li class="leeg"><i></i>Vrije plek</li>').join('');
    if (this.lobby.magKlaar !== mag) { this.lobby.magKlaar = mag; for (const s of mensen) if (s.pop) this.groep.bij(s, { magKlaar: mag }); }
    $('botbij').hidden = this.ruimte() < 1; const nk = mensen.filter((s) => !s.klaar).map((s) => s.naam || 'een nieuwe speler');
    $('lobbytekst').textContent = !mensen.length ? '' : !mag ? (l.length < 2 ? 'Nog minstens één speler nodig. Of zet er een computerspeler bij.' : 'Even wachten tot iedereen een poppetje heeft.') : nk.length ? `${vol ? 'Iedereen is er!' : 'Er is nog plek.'} Druk op "Ik ben klaar!" op je telefoon. Nog niet klaar: ${nk.length > 4 ? `${nk.length} spelers` : nk.join(', ')}.` : 'Daar gaan we!';
  }
  async wachtLobby() {
    const mensen = () => this.groep.mensen; await this.klok.tot(() => { if (!mensen().length || !this.lobby.magKlaar || !mensen().every((s) => s.klaar || !s.verbonden) || !mensen().some((s) => s.klaar)) { this.sinds = null; return false; } this.sinds ??= this.klok.t; return this.klok.t - this.sinds > 1.2; });
    for (const s of mensen().filter((x) => !x.pop)) this.groep.eruit(s); this.fase = 'spel'; this.groep.slot(true); this.laag(null); geluid.sfeer(null); this.qrZicht = false; ui.banner('Daar gaan we!', 'Kijk naar het grote scherm', 2, { ic: 'tv' }); geluid.fx('fanfare'); this.groep.kijk('Daar gaan we!'); for (const w of this.lobby.wie.values()) w.p.emote('juich', 3); await this.klok.wacht(1.6);
    this.spel = new (this.test ? TestSpel : Spel)(this); await ui.gordijn(() => { this.lobby.stop(); ui.alles_weg(); this.spel.begin(); }); this.speelSpel();
  }
  async speelSpel() {
    try { await this.spel.speel(); } catch (e) { console.error(e); ui.banner('Oeps, er ging iets mis', String(e.message || e).slice(0, 90), Infinity); }
  }
  // Na afloop meteen door: zelfde spelers, zelfde regels, zonder de uitleg vooraf.
  async nogEenPotje() { const oud = this.spel; this.groep.kijk('Nog een potje!', 'Daar gaan we weer.', 'dobbel'); geluid.fx('fanfare'); await ui.gordijn(() => { oud.weg(); ui.alles_weg(); ui.stripUit(); ui.ronde(null); this.spel = new Spel(this); this.spel.zonderIntro = true; this.spel.begin(); }); this.speelSpel(); }
  // Na afloop: zelfde spelers, terug naar de lobby.
  async terugNaarLobby() { await ui.gordijn(async () => { this.spel.weg(); this.spel = null; ui.alles_weg(); ui.stripUit(); ui.ronde(null); this.groep.inSpel = false; this.lobby.weg(); this.lobby = new Lobby(this); this.motor.zet(this.lobby); this.fase = 'lobby'; this.laag('lobbyhud'); this.qrZicht = true; this.groep.slot(false); this.lobby.magKlaar = false; geluid.muziek('lobby'); geluid.sfeer('casino'); for (const s of this.groep.lijst.slice()) { s.klaar = s.kleedt = false; s.nieuw(); if (s.pop) this.lobby.zetSpeler(s); } this.groep.laatsteStatus.clear(); this.groep.status(); this.plekken(); }); this.wachtLobby(); }
}

async function start() { await Promise.all([document.fonts.load('40px Lilita')].map((p) => p.catch(() => {}))); window.nowe = new App(); }
start();
