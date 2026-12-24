// Tekstballonnen van Eppo en Douwe, met brabbelstemmetje. De "leider" mag met zijn telefoon doorklikken.
import { $, esc } from './ui.js';
import { geluid } from './geluid.js';

export class Dialoog {
  constructor(klok, groep) { this.klok = klok; this.groep = groep; this.leider = null; this.door = false; this.tempo = 1; this.vorigeTekst = {}; }
  druk() { this.door = true; }
  telefoons(leider) { this.leider = leider; for (const s of this.groep.lijst) if (s.pop) { if (s === leider && !s.bot) this.groep.scherm(s, { s: 'knop', titel: 'Luister even', sub: 'Of tik om door te gaan.', tekst: 'Verder', ic: 'rechts', vaak: true, over: this.magOver ? 1 : undefined }); else this.groep.scherm(s, { s: 'wacht', titel: 'Even luisteren', tekst: 'Kijk naar het grote scherm.', ic: 'tv', dans: this.groep.inSpel ? 1 : undefined }); } }
  // figuur: Eppo of Douwe. o.gebaar: beweging, o.blijf: ballon laten staan
  async zeg(figuur, tekst, o = {}) {
    const D = $('dialoog'), T = D.querySelector('.tekst'), douwe = figuur.naam.startsWith('Douwe'); D.className = `bezig ${douwe ? 'douwe' : ''}`; D.querySelector('.naam').textContent = figuur.naam; if (D.hidden) D.hidden = false; if (o.gebaar) figuur.doe(o.gebaar); figuur.praat = true; this.door = false;
    let n = 0, vorig = -1, tel = 0; const v = (o.snel || 34) / this.tempo; await this.klok.elk((dt) => { if (this.over) return true; n += dt * v; const i = Math.min(tekst.length, Math.floor(n)); if (i !== vorig) { for (let q = vorig + 1; q <= i; q++) if (++tel % 3 === 0 && tekst[q]) geluid.brabbel(tekst[q], figuur.stem); vorig = i; T.innerHTML = `${esc(tekst.slice(0, i))}<s>${esc(tekst.slice(i))}</s>`; } if (this.door) { this.door = false; T.textContent = tekst; return true; } return i >= tekst.length; });
    figuur.praat = false; D.classList.remove('bezig'); this.door = false; await this.klok.tot(() => this.door || this.over, (o.wacht ?? 0.9 + tekst.length * 0.022) * this.tempo); this.door = false; if (!o.blijf) D.hidden = true;
  }
  async reeks(figuur, regels, o = {}) { for (let i = 0; i < regels.length; i++) { const r = regels[i], [t, g] = Array.isArray(r) ? r : [r]; await this.zeg(figuur, t, { ...o, gebaar: g, blijf: i < regels.length - 1 || o.blijf }); } }
}
