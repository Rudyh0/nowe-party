// Startpunt van het grote scherm: titel, spelregels, lobby en daarna het spel.
import { Motor } from './motor.js';
import { Groep } from './spelers.js';
import { Dialoog } from './dialoog.js';
import { Lobby } from './lobby.js';
import { geluid } from './geluid.js';
import { ui, $, el, esc, portret } from './ui.js';
import { icoon } from '../gedeeld/iconen.js';
import { MAX_SPELERS } from '../gedeeld/hulp.js';
import { houdWakker, wakker } from '../gedeeld/wakker.js';
import { REGELS, standaardRegels, schatDuur } from './regels.js';
import { lampsnoer } from './lampsnoer.js';
import { Spel } from './spel.js';
import { laadNatuur } from './natuur.js';
import { laadVragen } from './quiz.js';
import { TestSpel, TESTREGELS } from './testspel.js';
import { pauzemuziek } from './pauzemuziek.js';
import { Speler } from './spelers.js';
import * as opslag from './opslag.js';
import { trek } from './teksten.js';
import { wifi, wifiKlaar, wifiTekst, wifiVelden, qrBeeld } from './wifi.js';

class App {
  constructor() {
    this.motor = new Motor($('doek')); this.klok = this.motor.klok; ui.klok = this.klok; ui.motor = this.motor; this.groep = new Groep(this.klok); this.dialoog = new Dialoog(this.klok, this.groep); this.fase = 'titel'; this.qrZicht = false; try { this.potjes = Number(localStorage.getItem('nowe-potjes')) || 0; } catch { this.potjes = 0; }
    this.regels = standaardRegels(); this.luisteraars(); this.knoppen(); this.titel(); houdWakker(); lampsnoer(document.querySelector('.lamprand')); pauzemuziek.begin(); this.testKijk(); this.motor.elk.push((dt) => { if (this.fase === 'lobby' || this.fase === 'titel') this.motor.warmOp(); ui.losOp(dt); for (const s of this.groep.lijst) s.glij(dt); this.waak(dt); }); this.motor.opFout = (e) => this.vast(e);
  }

  luisteraars() {
    const L = this.groep.luister;
    L.erbij = (s) => { if (this.hervat && !s.bot) { this.wieBenJij(s); return; } if (this.fase !== 'lobby') return; geluid.fx('klaar'); if (!s.bot) this.groep.scherm(s, { s: 'maker' }); this.plekken(); };
    L.pop = (s) => { s.kleedt = false; clearTimeout(s._pt); s._pt = setTimeout(() => { if (this.fase === 'lobby' && s.pop && this.groep.lijst.includes(s)) portret(s); }, 1500);   // het plaatje voor de spelersbalk alvast maken
      if (this.fase === 'lobby') { this.lobby.zetSpeler(s); this.plekken(); } };
    L.eruit = (s) => { this.lobby?.haalWeg(s); if (this.fase === 'lobby') this.plekken(); this.spel?.eruit?.(s); if (this.kiezen?.delete(s)) this.keuzeKlaar(); };
    L.weg = () => { if (this.fase === 'lobby') this.plekken(); this.keuzeKlaar(); this.spel?.strip?.(); }; L.terug = (s) => { if (s?.pop && this.hervat && this.groep.lijst.includes(s)) { s.zoek = false; if (this.fase === 'lobby') this.groep.scherm(s, { s: 'wacht', titel: `Welkom terug, ${s.naam}!`, tekst: 'We gaan zo verder waar je was.', ic: 'loop' }); else if (!this.groep.lijst.some((x) => x.zoek)) { this.hervat = null; this.groep.slot(true); } } if (this.fase === 'lobby') this.plekken(); this.spel?.strip?.(); if (s) this.spel?.pauze?.terug(s); };
    L.ready = (s, aan) => { if (this.hervat || this.fase !== 'lobby' || !s.pop || s.kleedt || !this.lobby.magKlaar) return; s.klaar = aan; geluid.fx(aan ? 'klaar' : 'klik'); this.groep.bij(s, { klaar: aan }); this.plekken(); };
    L.knop = (s, k, op) => { if (this.fase === 'lobby') this.lobby.knop(s, k); else this.spel?.knop?.(s, k, op); }; L.los = (s, k) => this.spel?.los?.(s, k); L.richt = (s, x, y, d) => this.spel?.richt?.(s, x, y, d); L.pauze = (s, soort) => this.spel?.pauze?.vraag(s, soort); L.verder = (s) => this.spel?.pauze?.verder(s); L.gooi = (s, d) => this.spel?.actief?.gooi?.(s, d); L.teken = (s, d) => this.spel?.actief?.streek?.(s, d); L.raad = (s, t) => this.spel?.actief?.raad?.(s, t); L.kaart = (s, d) => this.spel?.actief?.kaartje?.(s, d); L.slag = (s, d) => this.spel?.actief?.slag?.(s, d);
    L.emote = (s, id) => { if (this.fase === 'lobby') this.lobby.emote(s, id); else this.spel?.emote?.(s, id); }; L.over = (s) => { if (this.dialoog.leider === s) this.spel?.overslaan?.(); }; L.druk = (s) => { if (this.dialoog.leider === s) this.dialoog.druk(); };
    L.verbinding = (aan) => { $('offline').hidden = aan || (this.groep.mensen.length > 0 && this.groep.mensen.every((s) => s.direct)); };   // iedereen rechtstreeks verbonden: niets aan de hand
    L.opnieuw = (s, naar) => this.verder_(s, naar);
    L.kleed = (s, aan) => { if (this.fase !== 'lobby' || !s.pop) return; s.kleedt = aan; s.stilte(); if (aan) { s.klaar = false; geluid.fx('gordijn'); this.groep.scherm(s, { s: 'maker', terug: 1, pop: s.pop, naam: s.naam }); const w = this.lobby.wie.get(s); if (w) this.lobby.praat(w, 'Even omkleden!'); } else this.lobby.bediening(s); this.plekken(); }; L.nieuweCode = () => { if (this.fase === 'lobby') this.toonCode(); };
    L.fout = (m) => { if (m.t === 'overgenomen') { this.groep.lijn?.stop(); this.klok.pauze = true; ui.banner('Geopend in een ander venster', 'Het spel loopt daar verder.', Infinity); } else alert(m.melding); }; L.klaarTel = (n, van) => ui.uitlegVoet(`${n} van ${van} klaar`);
  }

  knoppen() {
    const fx = () => geluid.fx('klik'); geluid.start(); this.schermhint(); this.versie(); addEventListener('pointerdown', () => geluid.start()); addEventListener('keydown', (e) => { geluid.start(); if (e.target.tagName === 'INPUT') return; if (e.key === 'm') { geluid.stil = !geluid.stil; geluid.zetVolume(); } else if (e.key === 'f') this.vol(); else if (e.key === 'p') this.meter(); else if (e.key === ' ' || e.key === 'Enter') { if (e.target.tagName !== 'BUTTON') this.dialoog.druk(); } });
    $('nieuw').onclick = () => { fx(); this.kiesRegels(); }; $('terug').onclick = () => { fx(); this.titel(); }; $('open').onclick = () => { fx(); this.openLobby(); };
    $('wifiknop').onclick = $('wifianders').onclick = () => { fx(); $('wifivelden').replaceChildren(wifiVelden(() => this.toonWifi())); $('wifidialoog').showModal(); }; $('wifiDicht').onclick = () => { fx(); $('wifidialoog').close(); };
    $('botbij').onclick = () => { fx(); if (this.ruimte() > 0) this.groep.bot(); this.plekken(); };
    $('overslaan').onclick = () => { fx(); this.spel?.overslaan?.(); };
    const M = $('menu'); $('tandwiel').onclick = () => { fx(); $('volMuziek').value = geluid.vol.muziek; $('volEffect').value = geluid.vol.effect; $('wakker').textContent = { aan: 'Het scherm blijft vanzelf aan.', film: 'Het scherm blijft aan via een omweg. Gaat het toch uit, zet dan de slaapstand van je computer uit.', nee: 'Deze browser kan het scherm niet aan houden. Zet de slaapstand van je computer zelf uit.', uit: 'Het scherm aan houden wordt nog geregeld. Open het menu zo nog eens.' }[wakker.staat]; this.vierKToon(); this.menuSpelers(); $('naarTest').hidden = !this.spel?.magTerug; $('naarWorp').hidden = this.fase !== 'spel' || !!this.test || !!this.herstelt || !opslag.lees(); $('stoppen').hidden = this.fase === 'titel'; this.klok.pauze = this.fase === 'spel'; if (this.klok.pauze) this.spel?.slot?.pauze(true); M.showModal(); }; M.addEventListener('close', () => { this.klok.pauze = false; this.spel?.slot?.pauze(false); }); $('menuDicht').onclick = () => M.close(); $('vierk').onclick = () => this.vierK(!this.motor.vierK); $('naarTest').onclick = () => { fx(); M.close(); this.spel?.afbreken?.(); }; $('testgame').onclick = () => { fx(); this.testgame(); }; $('verder').onclick = () => { fx(); this.verder(); }; $('gaverder').onclick = () => { fx(); this.gaVerder = true; };
    let zekerW = null; $('naarWorp').onclick = () => { fx(); const k = $('naarWorp'); if (!zekerW) { k.textContent = 'Zeker weten? Alles na de laatste worp vervalt'; zekerW = setTimeout(() => { zekerW = null; k.textContent = 'Terug naar de laatste worp'; }, 3500); return; } clearTimeout(zekerW); zekerW = null; k.textContent = 'Terug naar de laatste worp'; M.close(); const o = opslag.lees(); if (o) this.herstart(o); }; $('volMuziek').oninput = (e) => geluid.zetVolume({ muziek: Number(e.target.value) }); $('volEffect').oninput = (e) => { geluid.zetVolume({ effect: Number(e.target.value) }); fx(); }; $('volscherm').onclick = () => this.vol();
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
  // De 4K-tv-modus staat bij de spelregels en in het menu. Allebei tonen ze hetzelfde.
  vierK(aan) { const M = this.motor; geluid.fx('bliep', { n: aan ? 5 : 0 }); M.zetVierK(aan); this.vierKToon(); }
  vierKTekst() {
    const M = this.motor, maat = [screen.width, screen.height].map((v) => Math.round(v * (devicePixelRatio || 1))), klein = maat[0] * maat[1] < 2200000, kaart = M.naam === 'onbekend' ? '' : ` (${M.naam})`;
    if (M.vierK && !M.los) return [`Let op: deze computer heeft alleen een ingebouwde videokaart${kaart}. Die kan 4K waarschijnlijk niet soepel aan.`, 'Let op: waarschijnlijk niet soepel met je ingebouwde videokaart.'];
    if (klein) return [`Dit scherm is ${maat.join(' × ')}, dus je ziet nu geen verschil.`, 0]; return M.vierK ? [`Het spel tekent in de volle ${maat.join(' × ')} van dit scherm.`, 0] : [M.los ? 'Het spel tekent in Full HD. Je losse videokaart kan waarschijnlijk meer aan.' : 'Het spel tekent in Full HD. Dat past het best bij je ingebouwde videokaart.', 0];
  }
  vierKToon() {
    const aan = this.motor.vierK, [t, let_] = this.vierKTekst(); $('vierk').setAttribute('aria-checked', aan); for (const s of [$('vierkuitleg'), $('regelLijst').querySelector('.vierk small')]) if (s) { s.textContent = let_ && s.id !== 'vierkuitleg' ? let_ : t; s.classList.toggle('letop', !!let_); }
    const d = $('regelLijst').querySelector('.vierk'); if (d) { const [min, plus] = d.querySelectorAll('button'); d.querySelector('output').textContent = aan ? 'Aan' : 'Uit'; min.disabled = !aan; plus.disabled = aan; }
  }
  // Toets P: klein metertje in de hoek, om op je eigen computer te zien hoe zwaar het beeld is.
  meter() { const oud = $('meter'); if (oud) { oud.remove(); clearInterval(this.meterT); return; } const d = el('<div id="meter"></div>'), toon = () => { d.textContent = this.motor.cijfers; }; document.body.append(d); toon(); this.meterT = setInterval(toon, 500); }
  menuSpelers() { const m = $('menuSpelers'); m.innerHTML = ''; if (this.fase !== 'lobby' && this.fase !== 'spel') return; for (const s of this.groep.lijst) { if (this.fase === 'spel' && s.bot && !s.over) continue; const d = el(`<div><span>${esc(s.naam || 'Nieuwe speler')}${s.bot ? ' (computer)' : s.verbonden ? '' : ' (even weg)'}</span><button>${this.fase === 'spel' ? 'Computer laten spelen' : 'Verwijderen'}</button></div>`); d.querySelector('button').onclick = () => { if (this.fase === 'spel') { if (!s.bot) { this.groep.lijn?.stuur({ t: 'kick', id: s.sid }); s.bot = s.over = true; s.verbonden = false; } } else this.groep.eruit(s); this.menuSpelers(); this.plekken(); }; if (this.fase === 'spel' && s.bot) d.querySelector('button').remove(); m.append(d); } }

  // Hoeveel computerspelers passen er nog bij, als alle mensen nog komen?
  ruimte() { return MAX_SPELERS - Math.max(this.regels.spelers, this.groep.mensen.length) - (this.groep.lijst.length - this.groep.mensen.length); }

  // ---------------------------------------------------------------- titel en regels
  laag(id) { for (const x of ['titel', 'regels', 'lobbyhud']) $(x).hidden = x !== id; this.schermhintZet?.(); this.versieKijk?.(); }
  titel() { this.fase = 'titel'; if (!this.lobby) this.lobby = new Lobby(this); this.motor.zet(this.lobby); this.laag('titel'); this.verderKnop(); $('telefoonhint').hidden = !matchMedia('(pointer: coarse) and (max-width: 900px)').matches; geluid.muziek('titel'); this.lobby.vasteCamera = true; const L = this.lobby; L.zetCamera([-9, 7, 17], [0, 3, -4]); this.zweef = (dt) => { const t = L.t * 0.12; L.camPlek.set(Math.sin(t) * 9, 6.5 + Math.sin(t * 0.7) * 1.2, 16.5 + Math.cos(t * 1.3) * 2); L.kijk.set(Math.sin(t) * 2, 3.4, -5); }; if (!L.elk.includes(this.zweefF)) { this.zweefF = (dt) => { if (this.fase === 'titel' || this.fase === 'regels') this.zweef(dt); }; L.elk.push(this.zweefF); } }
  kiesRegels() {
    this.fase = 'regels'; this.laag('regels'); const lijst = $('regelLijst'); lijst.innerHTML = ''; const duur = () => { $('duur').textContent = schatDuur(this.regels); };
    for (const r of REGELS) {
      const d = el(`<div class="regel ${r.hoofd ? 'hoofd' : ''}"><b>${esc(r.naam)}</b><small></small><div class="stap"><button aria-label="Minder">−</button><output></output><button aria-label="Meer">+</button></div></div>`), [min, plus] = d.querySelectorAll('button'); const zet = (stap) => { let i = r.keuzes.findIndex((k) => k[0] === this.regels[r.id]); i = Math.max(0, Math.min(r.keuzes.length - 1, i + stap)); this.regels[r.id] = r.keuzes[i][0]; d.querySelector('output').textContent = r.keuzes[i][1]; d.querySelector('small').textContent = r.keuzes[i][2] || r.uitleg; min.disabled = i === 0; plus.disabled = i === r.keuzes.length - 1; duur(); try { localStorage.setItem('nowe-regels', JSON.stringify(this.regels)); } catch { /* mag */ } };
      min.onclick = () => { geluid.fx('bliep', { n: 0 }); zet(-1); }; plus.onclick = () => { geluid.fx('bliep', { n: 5 }); zet(1); }; zet(0); lijst.append(d);
    }
    { const d = el('<div class="regel vierk"><b>4K-tv-modus</b><small aria-live="polite"></small><div class="stap"><button aria-label="Uit">−</button><output></output><button aria-label="Aan">+</button></div></div>'), [min, plus] = d.querySelectorAll('button'); min.onclick = () => this.vierK(false); plus.onclick = () => this.vierK(true); lijst.append(d); this.vierKToon(); }
    $('regelkop').querySelector('.wifi')?.remove(); $('regelkop').append(wifiVelden()); duur();
  }

  // ---------------------------------------------------------------- lobby
  async openLobby() {
    this.fase = 'lobby'; this.laag('lobbyhud'); this.lobby.vasteCamera = false; this.qrZicht = true; geluid.muziek('lobby'); geluid.sfeer('casino'); setTimeout(() => geluid.alvast('cherso', 'villa', 'bord', 'show', 'spanning', 'douwe', 'quiz', 'gok'), 6000); setTimeout(() => { laadNatuur().catch(() => {}); laadVragen().catch(() => {}); }, 9000);   // alles wat straks nodig is vast ophalen
    this.plekken(); $('code').textContent = '····';
    if (!this.groep.lijn) await this.groep.open(this.regels.spelers); else this.groep.lijn.stuur({ t: 'max', max: this.regels.spelers });
    this.groep.slot(false); await this.toonCode(); for (let i = 0; i < this.regels.bots; i++) { await this.klok.wacht(0.5); if (this.fase === 'lobby' && this.ruimte() > 0) this.groep.bot(); } this.wachtLobby();
  }
  async toonCode() {
    let basis = location.origin + location.pathname.replace(/[^/]*$/, ''); if (['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) { try { const a = (await (await fetch('api/adres')).json()).adressen; if (a?.length) basis = basis.replace(location.hostname, a[0]); } catch { /* dan maar localhost */ } }
    const url = `${basis}speel?c=${this.groep.code}`; $('qr').innerHTML = qrBeeld(url, 'QR-code om mee te doen'); this.toonWifi(); $('adres').textContent = `${basis.replace(/^https?:\/\//, '')}speel`; ui.pas([$('adres')]); document.fonts?.ready.then(() => ui.pas([$('adres')])); $('code').textContent = this.groep.code; this.url = url;
  }
  // Is de wifi ingevuld, dan staat die code links en de code van het spel rechts: eerst op het netwerk, dan meedoen.
  toonWifi() {
    const er = wifiKlaar(); $('qrkaart').classList.toggle('metwifi', er); $('wifivak').hidden = !er; $('wifiqr').innerHTML = er ? qrBeeld(wifiTekst(), 'QR-code voor de wifi') : ''; $('wifinaam').textContent = er ? wifi.naam.trim() : ''; $('wifiknop').hidden = er; ui.pas([$('adres'), $('wifinaam')]);
  }
  plekken() {
    if (this.fase !== 'lobby') return; const l = this.groep.lijst, U = $('plekken'), mensen = this.groep.mensen, klaarMetPop = mensen.length > 0 && mensen.every((s) => s.pop), vol = mensen.length >= this.regels.spelers; const mag = klaarMetPop && l.length >= 2;
    U.innerHTML = l.map((s) => `<li><i style="background:${s.kleur}"></i><span>${s.pop ? esc(s.naam) : 'Maakt een poppetje'}</span>${s.kleedt && s.verbonden ? '<em>kleedt zich om</em>' : s.klaar || s.bot ? `<span class="ok">${icoon('klaar')}</span>` : s.verbonden ? '' : '<em>even weg</em>'}</li>`).join('') + Array.from({ length: Math.max(0, this.regels.spelers - mensen.length) }, () => '<li class="leeg"><i></i>Vrije plek</li>').join('');
    if (this.lobby.magKlaar !== mag) { this.lobby.magKlaar = mag; for (const s of mensen) if (s.pop) this.groep.bij(s, { magKlaar: mag }); }
    $('gaverder').hidden = !this.hervat || !mensen.some((s) => s.verbonden); if (this.hervat) { $('botbij').hidden = true; for (const li of U.querySelectorAll('.leeg')) li.remove(); const weg = mensen.filter((s) => !s.verbonden).map((s) => s.naam); $('lobbytekst').textContent = weg.length ? `We wachten op ${weg.length > 1 ? `${weg.slice(0, -1).join(', ')} en ${weg.at(-1)}` : weg[0]}. Open het spel weer op je telefoon, of scan de code.${mensen.length > weg.length ? ' Niet wachten? Dan speelt de computer zolang voor wie er nog niet is.' : ''}` : 'Iedereen is er weer. Daar gaan we!'; return; }
    $('botbij').hidden = this.ruimte() < 1; const nk = mensen.filter((s) => !s.klaar).map((s) => s.naam || 'een nieuwe speler');
    $('lobbytekst').textContent = !mensen.length ? '' : !mag ? (l.length < 2 ? 'Nog minstens één speler nodig. Of zet er een computerspeler bij.' : 'Even wachten tot iedereen een poppetje heeft.') : nk.length ? `${vol ? 'Iedereen is er!' : 'Er is nog plek.'} Druk op "Ik ben klaar!" op je telefoon. Nog niet klaar: ${nk.length > 4 ? `${nk.length} spelers` : nk.join(', ')}.` : 'Daar gaan we!';
  }
  async wachtLobby() {
    const mensen = () => this.groep.mensen, nr = this.lobbyNr = (this.lobbyNr || 0) + 1; await this.klok.tot(() => { if (nr !== this.lobbyNr) return true; if (this.kiezen || !mensen().length || !this.lobby.magKlaar || !mensen().every((s) => s.klaar || !s.verbonden) || !mensen().some((s) => s.klaar)) { this.sinds = null; return false; } this.sinds ??= this.klok.t; return this.klok.t - this.sinds > 1.2; }); if (nr !== this.lobbyNr) return;   // de groep is intussen gestopt
    for (const s of mensen().filter((x) => !x.pop)) this.groep.eruit(s); this.fase = 'spel'; this.groep.slot(true); this.laag(null); geluid.sfeer(null); this.qrZicht = false; ui.banner('Daar gaan we!', 'Kijk naar het grote scherm', 2, { ic: 'tv' }); geluid.fx('fanfare'); this.groep.kijk('Daar gaan we!'); for (const w of this.lobby.wie.values()) w.p.emote('juich', 3); geluid.klaarzetten('spanning'); await this.klok.wacht(1.6); if (!this.test) await this.voorspel(nr); if (nr !== this.lobbyNr) return;
    this.spel = new (this.test ? TestSpel : Spel)(this); this.spel.zonderIntro = !!this.kent && mensen().every((s) => this.kent.has(s)); this.kent = null; await ui.gordijn(() => { $('voorspel').hidden = true; this.lobby.stop(); ui.alles_weg(); this.spel.begin(); }); this.speelSpel();
  }
  // Iedereen is klaar: eerst een zwart scherm met spannende muziek en de lijfspreuk. De woorden vallen op de zware tellen van het nummer. Daarna gaat het gordijn er overheen dicht.
  async voorspel(nr) {
    const V = $('voorspel'), w = [...V.querySelectorAll('span')], tel = 60 / 92 * 2, weg = () => nr !== this.lobbyNr; for (const x of w) x.className = ''; V.classList.remove('aan'); V.hidden = false; void V.offsetWidth; V.classList.add('aan'); geluid.muziek(null, { fade: 0.5 });
    await this.klok.tot(weg, 0.7); geluid.muziek('spanning'); await this.klok.tot(() => weg() || geluid.nu?.naam === 'spanning', 1.2); const t0 = performance.now(), op = (n) => this.klok.tot(() => weg() || performance.now() - t0 >= n * tel * 1000);
    for (const [i, n] of [2, 4, 6].entries()) { await op(n); if (weg()) break; w[i].className = 'op'; }
    await op(7.8);
  }
  async speelSpel(o = null) {
    const S = this.spel; try { await S.speel(o); } catch (e) { console.error(e); if (this.spel === S) this.vast(e); }
  }

  // ---------------------------------------------------------------- vastgelopen, en verder met een opgeslagen potje
  // Er ging iets mis: terug naar de laatste worp. Gaat het op dezelfde plek weer mis, dan slaan we die tegel over.
  vast(e) {
    if (this.fase !== 'spel' || this.herstelt) return; if (this.test) { this.spel?.afbreken?.(); return; } const o = opslag.lees(); if (!o || o.mis >= 4) { ui.banner('Oeps, er ging iets mis', String(e?.message || e || '').slice(0, 90), Infinity); return; }
    o.mis++; if (o.mis >= 2 && o.fase === 'tegel') o.fase = 'klaar'; opslag.schrijf(o); this.herstart(o, 'Oeps, er ging iets mis');
  }
  async herstart(o, titel = 'Terug naar de laatste worp') {
    if (this.herstelt) return; this.herstelt = true; const oud = this.spel; oud.stopAlles(); this.motor.fouten = 0; this.groep.kijk('Even terugspoelen', 'We gaan verder vanaf de laatste worp.', 'loop'); ui.banner(titel, 'We gaan verder vanaf de laatste worp', 2.4, { ic: 'loop' });
    try { await this.klok.wacht(1.2); await ui.gordijn(() => { oud.ruimToneel(); ui.ronde(null); oud.bord = null; this.spel = new Spel(this); this.spel.begin(o); }); } finally { this.herstelt = false; } this.speelSpel(o);
  }
  // Bewaker: blijft het doek dicht of staat er niets meer te gebeuren, dan is het spel vastgelopen.
  waak(dt) { const S = this.spel; if (this.fase !== 'spel' || !S || this.herstelt || S.eindpodium || (this.test && !S.magTerug)) { this.stil = this.doek = 0; return; } this.stil = this.klok.taken.length ? 0 : (this.stil || 0) + dt; this.doek = $('gordijn').classList.contains('dicht') ? (this.doek || 0) + dt : 0; if (this.stil > 6 || this.doek > 20) { this.stil = this.doek = 0; this.vast(new Error('Het spel stond stil')); } }
  verderKnop() { const o = opslag.lees(); $('verderblok').hidden = !o; if (o) $('verderblok').querySelector('p').textContent = opslag.omschrijf(o); }
  // Verder met een opgeslagen potje, bijvoorbeeld na het herladen van de pagina. Telefoons die nog open staan komen vanzelf terug.
  async verder() {
    const o = opslag.lees(); if (!o) { this.verderKnop(); return; } const G = this.groep; this.hervat = o; this.gaVerder = false; this.regels = { ...this.regels, ...o.regels }; this.fase = 'lobby'; this.laag('lobbyhud'); this.lobby.vasteCamera = false; this.qrZicht = true; geluid.muziek('lobby'); geluid.sfeer('casino'); $('code').textContent = '····';
    G.code = o.code; G.sleutel = o.sleutel; G.max = 12; G.lijst = o.spelers.map((q, i) => { const s = new Speler(G, q.sid, q.bot); Object.assign(s, { naam: q.naam, pop: q.pop, kleur: q.kleur, nr: i, over: q.over, verbonden: false, wegSinds: 0, zoek: !q.bot }); return s; }); for (const s of G.lijst) this.lobby.zetSpeler(s); this.plekken();
    await G.open(12); G.lijn.stuur({ t: 'max', max: 12 }); G.slot(false); await this.toonCode(); this.plekken(); let t0 = null;
    await this.klok.tot(() => { const m = G.mensen, er = m.filter((s) => s.verbonden); if (this.gaVerder && er.length) return true; if (!er.length || er.length < m.length) { t0 = null; return false; } t0 ??= this.klok.t; return this.klok.t - t0 > 2.5; });
    this.fase = 'spel'; if (!G.lijst.some((s) => s.zoek)) { this.hervat = null; G.slot(true); } this.laag(null); geluid.sfeer(null); this.qrZicht = false; G.kijk('Daar gaan we weer!', 'We gaan verder waar je was.', 'dobbel'); geluid.fx('fanfare'); this.spel = new Spel(this); await ui.gordijn(() => { this.lobby.stop(); ui.alles_weg(); this.spel.begin(o); }); this.speelSpel(o);
  }
  // Een telefoon die we niet meer herkennen vragen we welke speler het is.
  async wieBenJij(s) {
    const G = this.groep, l = G.lijst.filter((x) => x.zoek); if (!l.length) { G.eruit(s); return; } if (l.length === 1) { G.neemPlek(s, l[0]); return; }
    const a = await G.vraag(s, { s: 'keuze', titel: 'Wie ben jij?', sub: 'We gaan verder met het opgeslagen potje.', twee: l.length > 4, opties: l.map((x) => ({ naam: x.naam, kleur: x.kleur })) }, { toonTijd: false, stop: () => !G.lijst.includes(s) || !s.verbonden, keur: (d) => !!l[d.i], bot: () => ({ af: true }) }); if (a.af) { if (G.lijst.includes(s)) G.eruit(s, false); return; } if (l[a.i].zoek) G.neemPlek(s, l[a.i]); else this.wieBenJij(s);
  }
  // Na afloop: zelfde spelers, terug naar de lobby. Na de slotshow is het doek al dicht en het beeld zwart; daar wachten we op het laatste geluid.
  async terugNaarLobby({ show = null, eind = null, op = null } = {}) {
    this.hervat = null; await ui.gordijn(async () => {
      if (show) { await show.klaar; show.weg(); } op?.(); this.spel.weg(); this.spel = null; ui.alles_weg(); ui.stripUit(); ui.ronde(null); this.groep.inSpel = false; this.lobby.weg(); this.lobby = new Lobby(this); this.motor.zet(this.lobby); this.fase = 'lobby'; this.laag('lobbyhud'); this.qrZicht = true; this.groep.slot(false); this.lobby.magKlaar = false; geluid.muziek('lobby'); geluid.sfeer('casino');
      for (const s of this.groep.lijst.slice()) { s.klaar = s.kleedt = false; s.nieuw(); if (s.pop) this.lobby.zetSpeler(s); } this.groep.laatsteStatus.clear(); this.groep.status(); this.kent = new Set(this.groep.mensen); this.plekken(); if (eind) this.vraagVerder(eind); if (show) ui.uitDonker(0.5);
    }, { stil: !!show }); this.wachtLobby();
  }
  // Nog een game, of naar huis? Op de telefoon kiest iedereen voor zichzelf, op het grote scherm kies je voor de hele groep.
  vraagVerder(eind) {
    const K = $('slotkeuze'), W = eind.filter((e) => e.nr === 1).map((e) => e.s.naam), namen = W.length > 1 ? `${W.slice(0, -1).join(', ')} en ${W.at(-1)}` : W[0]; this.kiezen = new Set(this.groep.mensen); this.mee = [];
    K.querySelector('.lijst').innerHTML = ui.stand(eind); K.querySelector('.zegt').textContent = trek('FINALE_SLOT', namen); $('lobbyhud').hidden = true; K.hidden = false; ui.pas(K.querySelectorAll('.stand span')); $('nogeen').onclick = () => { geluid.fx('kies'); this.keuzeDicht(); }; $('verlaat').onclick = () => { geluid.fx('klik'); this.stopGroep(); };
    for (const s of this.kiezen) { const e = eind.find((x) => x.s === s); this.groep.scherm(s, { s: 'eind', plek: e?.nr || 0, titel: !e ? 'En nu?' : e.nr === 1 ? 'Je hebt gewonnen!' : `Je werd ${e.nr}e`, tekst: `${e ? `${e.punten} punten. ` : ''}Nog een keer?` }); } this.keuzeTekst();
  }
  keuzeTekst() { const p = $('slotkeuze').querySelector('.wie'), n = this.kiezen.size, m = this.mee; p.textContent = m.length ? `${m.length > 3 ? `${m.length} spelers doen` : `${m.join(' en ')} ${m.length > 1 ? 'doen' : 'doet'}`} weer mee.${n ? ` Nog ${n} te gaan.` : ''}` : 'Kies op je telefoon voor jezelf, of hier voor iedereen.'; }
  verder_(s, naar) {
    if (!this.kiezen?.delete(s)) return; if (naar === 'weg') { this.groep.naar(s, { t: 'dag' }); this.groep.eruit(s); if (!this.groep.mensen.length) { this.stopGroep(); return; } } else { this.mee.push(s.naam); geluid.fx('klaar'); this.lobby.bediening(s); } this.keuzeKlaar();
  }
  keuzeKlaar() { if (!this.kiezen) return; this.keuzeTekst(); if (![...this.kiezen].some((s) => s.verbonden)) this.keuzeDicht(); }
  keuzeDicht() { const k = this.kiezen; if (!k) return; this.kiezen = null; $('slotkeuze').hidden = true; for (const s of k) if (this.groep.lijst.includes(s) && s.pop) this.lobby.bediening(s); if (this.fase === 'lobby') { this.laag('lobbyhud'); this.plekken(); ui.pas([$('adres')]); } }
  // De hele groep stopt: iedereen gedag zeggen en terug naar het startscherm.
  async stopGroep() {
    if (this.stopt) return; this.stopt = true; this.lobbyNr++; this.kiezen = null; $('slotkeuze').hidden = true; for (const s of this.groep.mensen) this.groep.naar(s, { t: 'dag' });
    await ui.gordijn(() => { $('voorspel').hidden = true; for (const s of this.groep.lijst.slice()) this.groep.eruit(s); this.groep.sluit(); this.kent = null; this.qrZicht = false; geluid.sfeer(null); this.titel(); }); this.stopt = false;
  }
}

// Eerst het logo op het scherm, dan pas het zware werk: de wereld verschijnt erachter zodra hij klaar is.
async function start() {
  document.body.classList.add('start'); $('titel').hidden = false; await document.fonts.load('40px Lilita').catch(() => {}); await new Promise((ok) => { requestAnimationFrame(() => setTimeout(ok, 0)); setTimeout(ok, 400); });
  const A = window.nowe = new App(), t0 = performance.now(), kijk = () => { if (A.motor.getekend > 1 || performance.now() - t0 > 6000) document.body.classList.remove('start'); else setTimeout(kijk, 50); }; kijk();
}
start();
