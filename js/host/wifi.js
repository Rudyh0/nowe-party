// De wifi van de gastheer: naam en wachtwoord invullen, en daar een QR-code van maken die een telefoon meteen op het netwerk zet.
// Alles blijft in de browser van het grote scherm (localStorage). Er gaat niets naar de server of naar de telefoons.
import qrcode from '../../lib/qrcode.min.js';
import { el } from './ui.js';
import { icoon } from '../gedeeld/iconen.js';

const PLEK = 'nowe-wifi';
export const wifi = { naam: '', woord: '' };
try { const o = JSON.parse(localStorage.getItem(PLEK) || '{}'); wifi.naam = String(o.naam || '').slice(0, 32); wifi.woord = String(o.woord || '').slice(0, 64); } catch { /* mag */ }
const bewaar = () => { try { if (wifi.naam || wifi.woord) localStorage.setItem(PLEK, JSON.stringify(wifi)); else localStorage.removeItem(PLEK); } catch { /* mag */ } };

// Een wachtwoord is 8 tot en met 63 tekens, of een sleutel van precies 64 hexadecimale tekens. Leeg is een open netwerk.
const woordKlopt = (w) => !w || (w.length >= 8 && w.length <= 63) || /^[0-9a-f]{64}$/i.test(w);
export const wifiKlaar = () => !!wifi.naam.trim() && woordKlopt(wifi.woord);
// De afgesproken schrijfwijze voor wifi in een QR-code. Een \ ; , : of " krijgt er een schuine streep voor.
export const wifiTekst = (naam = wifi.naam.trim(), woord = wifi.woord) => { const v = (s) => s.replace(/[\\;,:"]/g, '\\$&'); return woord ? `WIFI:T:WPA;S:${v(naam)};P:${v(woord)};;` : `WIFI:T:nopass;S:${v(naam)};;`; };
function uitlegBij() {
  const { naam, woord } = wifi; if (!naam.trim()) return woord ? ['Vul ook de naam van het netwerk in.', 1] : ['Vul dit in, dan scannen je gasten zich meteen je netwerk op.', 0];
  if (!woordKlopt(woord)) return [woord.length < 8 ? 'Een wifiwachtwoord heeft minstens 8 tekens.' : 'Een wifiwachtwoord heeft hooguit 63 tekens.', 1]; if (!woord) return ['Zonder wachtwoord maakt de code verbinding met een open netwerk.', 0]; if (woord !== woord.trim()) return ['Let op: je wachtwoord begint of eindigt met een spatie.', 1];
  return ['De QR-code staat in de lobby. Je wachtwoord blijft op deze computer.', 0];
}

// Een QR-code als scherpe tekening. Letters met accenten gaan er als UTF-8 in.
export function qrBeeld(tekst, label) {
  const q = qrcode(0, 'M'); q.addData(String.fromCharCode(...new TextEncoder().encode(tekst))); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x + 3} ${y + 3}h1v1h-1z`;
  return `<svg viewBox="0 0 ${n + 6} ${n + 6}" shape-rendering="crispEdges" role="img" aria-label="${label}"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#2b1418"/></svg>`;
}

const OOG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/><path class="dicht" d="M4 20 20 4" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
// Het blokje met de twee velden. Het wachtwoord staat achter bolletjes, want het grote scherm kijkt vaak met iedereen mee.
export function wifiVelden(bij) {
  const d = el(`<div class="regel wifi"><span class="wifi-ic">${icoon('wifi')}</span><div class="wifi-uit"><b>Wifi voor je gasten</b><small aria-live="polite"></small></div>
    <label><span>Naam (SSID)</span><input name="netwerk" type="text" maxlength="32" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Wifinaam (SSID)"></label>
    <label><span>Wachtwoord</span><span class="ww"><input name="sleutel" class="bol" type="text" maxlength="64" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Wachtwoord"><button type="button" aria-label="Wachtwoord tonen" aria-pressed="false">${OOG}</button></span></label></div>`);
  const [naam, woord] = d.querySelectorAll('input'), uit = d.querySelector('small'), oog = d.querySelector('button'); naam.value = wifi.naam; woord.value = wifi.woord;
  const zeg = () => { const [t, fout] = uitlegBij(); uit.textContent = t; uit.classList.toggle('fout', !!fout); }; for (const i of [naam, woord]) i.oninput = () => { wifi.naam = naam.value; wifi.woord = woord.value; bewaar(); zeg(); bij?.(); };
  oog.onclick = () => { const open = woord.classList.toggle('bol') === false; oog.setAttribute('aria-pressed', open); oog.setAttribute('aria-label', open ? 'Wachtwoord verbergen' : 'Wachtwoord tonen'); woord.focus(); };
  d.onkeydown = (e) => { if (e.key !== 'Enter' || e.target.tagName !== 'INPUT') return; e.preventDefault(); if (e.target === naam) woord.focus(); else { woord.blur(); d.closest('dialog')?.close(); } }; zeg(); return d;
}
