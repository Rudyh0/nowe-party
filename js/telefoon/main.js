// De telefoon: verbinden met het spel en tonen wat het grote scherm vraagt.
import { Lijn } from '../gedeeld/netwerk.js';
import { icoon } from '../gedeeld/iconen.js';
import { SCHERMEN } from './schermen.js';
import { el, esc, tril } from './bediening.js';
import { houdWakker } from '../gedeeld/wakker.js';

const $ = (i) => document.getElementById(i);
const S = (() => { try { return window.localStorage; } catch { return null; } })();
const lees = (k) => { try { return S?.getItem(k); } catch { return null; } }, zet = (k, v) => { try { S?.setItem(k, v); } catch { /* mag */ } };
let code = (new URLSearchParams(location.search).get('c') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
let lijn = null, huidig = null, laatsteJson = '', meldTimer = null, hostWeg = false, vergeet = false;

function toon(d) {
  const j = JSON.stringify(d); if (j === laatsteJson && huidig) return; laatsteJson = j;
  if (d.s === 'wacht' && d.dans && huidig?.dans) { huidig.bij({ titel: '', tekst: '', ...d }); return; }   // blijf lekker dansen als alleen de tekst verandert
  try { huidig?.weg?.(); } catch (e) { console.error(e); }
  $('scherm').innerHTML = ''; const f = SCHERMEN[d.s]; if (!f) return; huidig = f($('scherm'), d, (m) => lijn?.stuur({ t: 'in', ...m })) || {};
}
function overlay(ic, kop, tekst, knop) { const v = $('verbinding'); if (!ic) { v.hidden = true; return; } $('verbIc').innerHTML = icoon(ic); $('verbKop').textContent = kop; $('verbTekst').textContent = tekst; const k = $('verbKnop'); k.hidden = !knop; if (knop) { k.textContent = knop[0]; k.onclick = knop[1]; } v.hidden = false; }
function status(d) {
  if (d.kleur) document.documentElement.style.setProperty('--speler', d.kleur); const b = $('balk'); b.hidden = d.naam === undefined ? b.hidden : !d.naam; if (d.naam) $('wie').innerHTML = `<i></i><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(d.naam)}</span>`;
  if (d.munten !== undefined) { const oud = $('beurs').dataset.m; $('beurs').innerHTML = d.munten === null ? '' : `${d.plek ? `<em>${d.plek}e</em>` : ''}<span>${icoon('munt')}${d.munten}</span>`; if (oud !== undefined && oud !== String(d.munten)) { $('beurs').classList.remove('tik'); void $('beurs').offsetWidth; $('beurs').classList.add('tik'); } $('beurs').dataset.m = d.munten; }
}
function melding(t) { const m = $('melding'); m.textContent = t; m.hidden = false; clearTimeout(meldTimer); meldTimer = setTimeout(() => { m.hidden = true; }, 2600); }

function bericht(m) {
  switch (m.t) {
    case 'welkom': zet('nowe-sleutel-' + m.code, m.sleutel); hostWeg = !m.host; if (m.host) { overlay(); if (!huidig) toon({ s: 'wacht', titel: 'Je bent erbij!', tekst: 'Even geduld, je scherm wordt klaargezet.' }); } else wachtHost(); break;
    case 'host_weg': hostWeg = true; wachtHost(); break;
    case 'host_terug': hostWeg = false; overlay(); break;
    case 'scherm': hostWeg = false; overlay(); toon(m); break;
    case 'bij': huidig?.bij?.(m); laatsteJson = ''; break;
    case 'status': status(m); break;
    case 'tril': tril(m.p); break;
    case 'pauzeknop': { const k = $('pauzeknop'); k.hidden = !m.aan; k.querySelector('span').textContent = `${m.n}x`; break; }
    case 'pauze': pauze(m); break;
    case 'melding': melding(m.tekst); break;
    case 'gekickt': einde('Je bent uit het spel gezet', 'De host heeft je plek vrijgemaakt. Scan de QR-code om opnieuw mee te doen.'); break;
    case 'kamer_weg': einde('Het spel is afgelopen', 'Het grote scherm is gestopt.'); break;
    case 'overgenomen': vergeet = true; einde('Geopend op een ander scherm', 'Je speelt verder in het andere venster.'); break;
    case 'fout': if (m.code === 'geen_kamer') { vraagCode(m.melding); } else { lijn?.stop(); overlay('tv', 'Dat lukt nu niet', m.melding, ['Opnieuw proberen', () => location.reload()]); } break;
  }
}
// Plaspauze: kiezen wat je gaat doen, of zien wie er even weg is.
const PAUZES = [['plas', 'Plasje'], ['poep', 'Poepje'], ['peuk', 'Peukje'], ['drank', 'Drankje']]; let pauzeTik = null;
function pauze(m) {
  const P = $('pauze'); clearInterval(pauzeTik); P.hidden = !m.aan; P.innerHTML = ''; if (!m.aan) return; const eind = Date.now() + m.rest * 1000;
  P.append(el(`<div class="pz"><div class="pz-ic">${icoon(m.soort)}</div><h2>${m.jij ? 'Neem je tijd!' : `${esc(m.wie)} ${esc(m.doet)}`}</h2><b></b><p>${m.jij ? 'Het spel wacht op je. Ben je eerder terug, tik dan op de knop.' : 'Het spel staat stil. Dus moet jij ook even? Dit is je kans.'}</p>${m.jij ? '<button class="knop groen">Ik ben er weer!</button>' : ''}</div>`)); const b = P.querySelector('b'), zetTijd = () => { const r = Math.max(0, Math.ceil((eind - Date.now()) / 1000)); b.textContent = `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`; }; zetTijd(); pauzeTik = setInterval(zetTijd, 250); const k = P.querySelector('button'); if (k) k.onclick = () => lijn?.stuur({ t: 'in', a: 'verder' });
}
$('pauzeknop').onclick = () => {
  const P = $('pauze'), n = $('pauzeknop').querySelector('span').textContent; P.innerHTML = ''; P.hidden = false; const d = el(`<div class="pz"><h2>Pauze nemen?</h2><p>Zeven minuten, of korter als je eerder terug bent. Je hebt er nog ${parseInt(n, 10)}.</p><div class="pz-keus">${PAUZES.map(([id, naam]) => `<button data-id="${id}">${icoon(id)}<span>${naam}</span></button>`).join('')}</div><button class="knop stil">Toch niet</button></div>`); P.append(d);
  d.querySelector('.stil').onclick = () => { P.hidden = true; }; for (const b of d.querySelectorAll('[data-id]')) b.onclick = () => { P.hidden = true; lijn?.stuur({ t: 'in', a: 'pauze', soort: b.dataset.id }); };
};
const wachtHost = () => overlay('tv', 'Het grote scherm is even weg', 'Laat je telefoon aan. Je gaat vanzelf verder zodra het scherm terug is.');
function einde(kop, tekst) { lijn?.stop(); lijn = null; overlay('kroon', kop, tekst, ['Opnieuw meedoen', () => { if (!vergeet) try { S?.removeItem('nowe-sleutel-' + code); } catch { /* mag */ } location.reload(); }]); }

function verbind() {
  overlay('wifi', 'Verbinden', 'Een momentje.');
  lijn = new Lijn({ open: () => lijn.stuur({ t: 'meedoen', code, sleutel: lees('nowe-sleutel-' + code) || undefined }), bericht, dicht: () => { if (!hostWeg) overlay('wifi', 'Verbinding kwijt', 'Ik probeer het vanzelf opnieuw.'); } });
}
function vraagCode(fout) {
  lijn?.stop(); lijn = null; overlay(); huidig = null; laatsteJson = '';
  const b = el(`<div class="blad midden"><div class="groot-ic">${icoon('tv')}</div><h1>Doe mee!</h1><p>${esc(fout || 'Scan de QR-code op het grote scherm, of vul de code in.')}</p><form style="display:grid;gap:18px;justify-items:center"><input class="codeveld" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Spelcode" placeholder="ABCD"><button class="knop groen">Meedoen</button></form></div>`); $('scherm').innerHTML = ''; $('scherm').append(b);
  b.querySelector('form').onsubmit = (e) => { e.preventDefault(); const c = b.querySelector('input').value.toUpperCase().replace(/[^A-Z]/g, ''); if (c.length !== 4) return; code = c; history.replaceState(null, '', `?c=${c}`); $('scherm').innerHTML = ''; verbind(); };
}

// scherm aan houden, en meteen herstellen als je terugkomt uit een andere app
houdWakker(); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') lijn?.meteen(); });
addEventListener('pageshow', (e) => { if (e.persisted) lijn?.meteen(); });
for (const n of ['contextmenu', 'gesturestart', 'dblclick']) document.addEventListener(n, (e) => { if (e.target.tagName !== 'INPUT') e.preventDefault(); });

if (code.length === 4) verbind(); else vraagCode();
