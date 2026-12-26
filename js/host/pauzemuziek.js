// Je eigen muziek tijdens de plaspauze: door elkaar, met een kaartje waarop staat wat er speelt.
// De nummers staan in een map op de server (zie muziek.sh). Alleen een gekoppeld scherm krijgt ze te horen.
import { geluid } from './geluid.js';
import { el, esc } from './ui.js';
import { icoon } from '../gedeeld/iconen.js';
import { schud } from '../gedeeld/hulp.js';

const API = 'api/muziek';
class Pauzemuziek {
  constructor() { this.nummers = []; this.rij = []; this.gekoppeld = false; this.aan = false; this.fouten = 0; this.nu = null; this.audio = null; }
  // De link uit muziek.sh: https://…/#muziek=sleutel. De sleutel wordt één keer ingeleverd en staat daarna in een cookie.
  async begin() {
    const m = /^#muziek=([\w-]{20,80})$/.exec(location.hash); if (m) { history.replaceState(null, '', location.pathname + location.search); let goed = false; try { goed = (await fetch(`${API}/koppel`, { headers: { 'X-Muziek-Sleutel': m[1] } })).ok; } catch { /* geen server */ } this.bericht = goed ? 'gekoppeld' : 'mis'; }
    await this.haal(); if (m) this.toonBericht();
  }
  async haal() { try { const r = await fetch(API); if (!r.ok) throw new Error(); const d = await r.json(); this.gekoppeld = !!d.gekoppeld; this.nummers = Array.isArray(d.nummers) ? d.nummers : []; this.finale = this.gekoppeld && /^\w+$/.test(d.finale || '') ? `${API}/nummer/${d.finale}` : null; } catch { this.nummers = []; this.finale = null; } return this.nummers.length; }
  toonBericht() { const goed = this.bericht === 'gekoppeld', n = this.nummers.length; const d = el(`<div class="mzmelding ${goed ? '' : 'mis'}">${icoon('muziek')}<div><b>${goed ? 'Dit scherm is gekoppeld!' : 'Koppelen is niet gelukt'}</b><span>${goed ? (n ? `${n} ${n === 1 ? 'nummer' : 'nummers'} klaar voor de pauze.` : 'Zet nu muziek in de map op de server.') : 'De link klopt niet meer. Maak op de server een nieuwe.'}</span></div></div>`); document.body.append(d); setTimeout(() => d.remove(), 9000); }

  // Geeft meteen terug of er eigen muziek is; anders speelt de pauze de gewone muziek van het spel.
  start() { this.aan = true; this.fouten = 0; if (!this.gekoppeld || !this.nummers.length || !geluid.ctx) { this.haal().then((n) => { if (n && this.aan) { geluid.muziek(null, { fade: 1.2 }); geluid.sfeer(null); this.volgende(); } }); return false; } this.haal().then(() => { if (this.aan && !this.audio?.src) this.volgende(); }); this.volgende(); return true; }
  // Iedere plaat komt één keer langs voordat de stapel opnieuw geschud wordt, ook over meerdere pauzes heen.
  kies() { const er = new Map(this.nummers.filter((x) => !x.stuk).map((x) => [x.id, x])); this.rij = this.rij.filter((id) => er.has(id)); if (!this.rij.length) { this.rij = schud([...er.keys()]); if (this.rij.length > 1 && this.rij[0] === this.nu?.id) this.rij.push(this.rij.shift()); } return er.get(this.rij.shift()); }
  volgende() {
    if (!this.aan) return; const x = this.kies(); if (!x) { this.terugval(); return; } this.nu = x; const a = this.speler(); a.src = `${API}/nummer/${x.id}`; const c = geluid.ctx, t = c.currentTime; this.g.gain.cancelScheduledValues(t); this.g.gain.setValueAtTime(0.0001, t); this.g.gain.setTargetAtTime(0.9, t, 0.35);
    a.play().then(() => { if (this.nu === x && this.aan) { this.fouten = 0; this.kaart(x); } }).catch((e) => { if (e?.name !== 'AbortError' && this.nu === x) this.stuk(); });
  }
  speler() {
    if (this.audio) return this.audio; const a = this.audio = new Audio(); a.preload = 'auto'; this.g = geluid.ctx.createGain(); geluid.ctx.createMediaElementSource(a).connect(this.g).connect(geluid.bus.muziek); a.onended = () => this.volgende(); a.onerror = () => { if (this.aan && a.getAttribute('src')) this.stuk(); }; return a;
  }
  stuk() { const x = this.nu; if (!x || x.stuk) return; x.stuk = true; if (++this.fouten >= 5) { this.terugval(); return; } setTimeout(() => this.volgende(), 150); }   // sla een kapot bestand over
  terugval() { this.kaartWeg(); if (this.aan) geluid.muziek('lobby'); }
  stop() { this.aan = false; this.kaartWeg(); const a = this.audio; if (!a || a.paused) return; const t = geluid.ctx.currentTime; this.g.gain.cancelScheduledValues(t); this.g.gain.setTargetAtTime(0, t, 0.18); setTimeout(() => { if (!this.aan) { a.pause(); a.removeAttribute('src'); a.load(); } }, 800); }

  kaart(x) {
    this.kaartWeg(); const d = this.d = el(`<div class="mzkaart"><div class="mzhoes"><span>${icoon('muziek')}</span></div><div class="mztekst"><small><i></i><i></i><i></i>Nu op de draaitafel</small><b>${esc(x.titel)}</b><span>${esc(x.artiest)}</span><div class="mzbalk"><i></i></div></div><button aria-label="Volgend nummer"><svg viewBox="0 0 24 24"><path d="M5 5l9 7-9 7zM16 5h3v14h-3z" fill="currentColor"/></svg></button></div>`);
    const i = new Image(); i.alt = ''; i.onload = () => { d.querySelector('.mzhoes').replaceChildren(i); const v = this.rij[0]; if (v) new Image().src = `${API}/hoes/${v}`; }; i.src = `${API}/hoes/${x.id}`;   // de server zoekt de hoes op; die van het volgende nummer halen we vast
    d.querySelector('button').onclick = () => { geluid.fx('klik'); this.volgende(); }; document.body.append(d); d.querySelector('b').classList.toggle('lang', x.titel.length > 26); const balk = d.querySelector('.mzbalk i'); this.tik = setInterval(() => { const a = this.audio; if (a?.duration > 0) balk.style.transform = `scaleX(${Math.min(1, a.currentTime / a.duration).toFixed(4)})`; }, 250);
  }
  kaartWeg() { clearInterval(this.tik); const d = this.d; this.d = null; if (!d) return; d.classList.add('weg'); setTimeout(() => d.remove(), 450); }
}
export const pauzemuziek = new Pauzemuziek();
