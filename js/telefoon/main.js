// De telefoon: verbinden met het spel en tonen wat het grote scherm vraagt.
import { Lijn, SnelLijn, Volgorde, kanSnel } from '../gedeeld/netwerk.js';
import { icoon } from '../gedeeld/iconen.js';
import { SCHERMEN } from './schermen.js';
import { el, esc, tril, tempo } from './bediening.js';
import { houdWakker } from '../gedeeld/wakker.js';

const $ = (i) => document.getElementById(i);
const S = (() => { try { return window.localStorage; } catch { return null; } })();
const lees = (k) => { try { return S?.getItem(k); } catch { return null; } }, zet = (k, v) => { try { S?.setItem(k, v); } catch { /* mag */ } };
let code = (new URLSearchParams(location.search).get('c') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
let lijn = null, huidig = null, laatsteJson = '', meldTimer = null, hostWeg = false, vergeet = false;

// ------------------------------------------------------------ sturen (zie netwerk.js). De nummering heet _n, _p en _r: berichten gebruiken n, p en r zelf ook.
const STAND = { joy: 1, mik: 2, richt: 3, flip: 4 }, BEWAAR = new Set(['pop', 'ready', 'kleed', 'verder', 'over', 'opnieuw', 'raad', 'kaart']), sessie = Math.floor(Math.random() * 1e9) + 1;
let snel = null, snelG = 0, nr = 0, q = Math.floor(Date.now() / 10) | 0, getoond = 0, rij = [], vorig = {}, nog = {};
function stuur(m) {
  if (m.a === 'flip') { flip(m); return; } const s = STAND[m.a]; if (s && !m.v) { stand(m, s); return; }
  if (!lijn?.open && !snel?.open) { if (BEWAAR.has(m.a) || m.v !== undefined) rij.push([Date.now(), m]); return; }   // even geen verbinding: een antwoord gaat niet verloren
  const tekst = JSON.stringify({ t: 'in', ...m, _n: ++nr, _p: sessie, ms: m.v === undefined ? undefined : Math.round(performance.now() - getoond) }); snel?.vast(tekst); if (lijn?.open) lijn.ws.send(tekst);
}
// Een stand van de joystick of het vizier. Rechtstreeks als dat kan; beginnen, stoppen en omkeren gaat voor de zekerheid ook langs de server.
function stand(m, s) {
  q = (q + 1) | 0; const v = vorig[s] || { x: 0, y: 0 }, rand = s === 3 ? false : (!m.x && !m.y) || (!v.x && !v.y) || m.x * v.x + m.y * v.y < 0; vorig[s] = m; clearTimeout(nog[s]); const r = s === 3 ? [3, q, m.X, m.Y, m.t] : m.t === undefined ? [s, q, m.x, m.y] : [s, q, m.x, m.y, m.t];
  if (snel?.los(r)) { let keer = 0; const nogEens = () => { snel?.los(r); if (++keer < 2) nog[s] = setTimeout(nogEens, 70); }; nog[s] = setTimeout(nogEens, 30); if (!rand) return; }   // is er na 30 ms niets nieuws, dan nog eens: een kwijtgeraakt pakketje valt zo niet op
  lijn?.stuur({ t: 'in', ...m, q });
}
// De flippers: hier telt elke milliseconde. Elk pakketje bevat de hele stand (hoe vaak elke kant is ingedrukt en losgelaten, en wanneer precies), dus één dat zoekraakt maakt niets uit.
// Tussen de tikken door gaat er een hartslag overheen. Zonder die hartslag dommelt de wifi van telefoon en laptop in, en dan komt juist de volgende tik te laat.
function flip(m) { q = (q + 1) | 0; const nu = Math.round(performance.now() * 10) / 10, r = Math.round(lijn?.snelst || 0), d = snel?.los([4, q, m.L, m.R, m.tL, m.tR, nu, r]); if (!d || m.nieuw) lijn?.stuur({ t: 'in', a: 'flip', q, L: m.L, R: m.R, tL: m.tL, tR: m.tR, nu, r }); }
const verbinding = () => (snel?.open ? { direct: true, ms: (snel.snelst ?? 0) / 2 } : { direct: false, ms: lijn?.snelst ?? 0 });
function tempoZet() { tempo.ms = snel?.open ? 8 : 22; }
function rtc(m) {   // het grote scherm stelt een rechtstreekse lijn voor
  if (!kanSnel()) return; if (m.g !== snelG || !snel) { if (m.soort !== 'offer') return; snel?.stop(); snelG = m.g; let S; S = snel = new SnelLijn({ sein: (d) => lijn?.stuur({ t: 'in', a: 'rtc', g: m.g, ...d }), vast: (t) => { let d; try { d = JSON.parse(t); } catch { return; } if (snel === S) bericht(d); }, staat: (aan) => { if (snel !== S) return; tempoZet(); if (aan) { if (hostWeg || !lijn?.open) overlay(); } else if (!lijn?.open) kwijt(); else if (hostWeg) wachtHost(); }, klaar: () => { if (snel === S) snel = null; tempoZet(); } }); }
  snel.sein(m);
}
// Spellen met losse tikken: een piepklein berichtje tussendoor houdt de wifi wakker, zodat ook de volgende tik meteen aankomt.
setInterval(() => { if (snel?.open && WAKKER.has(laatsteS) && document.visibilityState === 'visible') snel.los([8]); }, 33);
let reeks = 0, orde = null;
// Berichten van het grote scherm komen over twee wegen: op volgorde zetten en dubbele weglaten.
function bericht(m) {
  if (m.t === 'rtc') { rtc(m); return; } if (!m._n) { verwerk(m); return; } if (m._r < reeks) return; if (m._r > reeks || !orde) { reeks = m._r; orde?.stop(); orde = new Volgorde(verwerk, 400); }
  const n = m._n; delete m._n; delete m._r; orde.neem(n, m);
}

const WAKKER = new Set(['pad', 'mep']); let laatsteS = '';
function toon(d) {
  const j = JSON.stringify(d); if (j === laatsteJson && huidig) return; laatsteJson = j;
  if (d.s === 'wacht' && d.dans && huidig?.dans) { huidig.bij({ titel: '', tekst: '', ...d }); return; }   // blijf lekker dansen als alleen de tekst verandert
  try { huidig?.weg?.(); } catch (e) { console.error(e); }
  $('scherm').innerHTML = ''; const f = SCHERMEN[d.s]; if (!f) return; getoond = performance.now(); laatsteS = d.s; huidig = f($('scherm'), d, stuur, verbinding) || {};
}
function overlay(ic, kop, tekst, knop) { const v = $('verbinding'); if (!ic) { v.hidden = true; return; } $('verbIc').innerHTML = icoon(ic); $('verbKop').textContent = kop; $('verbTekst').textContent = tekst; const k = $('verbKnop'); k.hidden = !knop; if (knop) { k.textContent = knop[0]; k.onclick = knop[1]; } v.hidden = false; }
function status(d) {
  if (d.kleur) document.documentElement.style.setProperty('--speler', d.kleur); const b = $('balk'); b.hidden = d.naam === undefined ? b.hidden : !d.naam; if (d.naam) $('wie').innerHTML = `<i></i><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(d.naam)}</span>`;
  if (d.munten !== undefined) { const oud = $('beurs').dataset.m; $('beurs').innerHTML = d.munten === null ? '' : `${d.plek ? `<em>${d.plek}e</em>` : ''}<span>${icoon('munt')}${d.munten}</span>`; if (oud !== undefined && oud !== String(d.munten)) { $('beurs').classList.remove('tik'); void $('beurs').offsetWidth; $('beurs').classList.add('tik'); } $('beurs').dataset.m = d.munten; }
}
function melding(t) { const m = $('melding'); m.textContent = t; m.hidden = false; clearTimeout(meldTimer); meldTimer = setTimeout(() => { m.hidden = true; }, 2600); }

function verwerk(m) {
  switch (m.t) {
    case 'welkom': erbij = true; zoekt = 0; zet('nowe-sleutel-' + m.code, m.sleutel); hostWeg = !m.host; lijn?.stuur({ t: 'in', a: 'hoi', p: sessie, kan: kanSnel(), snel: !!snel?.open }); { const oud = rij; rij = []; for (const [t, x] of oud) if (Date.now() - t < 8000) stuur(x); } if (m.host) { overlay(); if (!huidig) toon({ s: 'wacht', titel: 'Je bent erbij!', tekst: 'Even geduld, je scherm wordt klaargezet.' }); } else wachtHost(); break;
    case 'host_weg': hostWeg = true; if (!snel?.open) wachtHost(); break;
    case 'host_terug': hostWeg = false; overlay(); break;
    case 'scherm': hostWeg = false; overlay(); toon(m); break;
    case 'bij': huidig?.bij?.(m); laatsteJson = ''; break;
    case 'status': status(m); break;
    case 'tril': tril(m.p); break;
    case 'pauzeknop': { const k = $('pauzeknop'); k.hidden = !m.aan; k.querySelector('span').textContent = `${m.n}x`; break; }
    case 'pauze': pauze(m); break;
    case 'melding': melding(m.tekst); break;
    case 'dag': dag = true; break;
    case 'gekickt': if (dag) einde('Bedankt voor het spelen!', 'Tot de volgende game. Weer meedoen? Scan dan de QR-code op het grote scherm.'); else einde('Je bent uit het spel gezet', 'De host heeft je plek vrijgemaakt. Scan de QR-code om opnieuw mee te doen.'); break;
    case 'kamer_weg': einde('Het spel is afgelopen', 'Het grote scherm is gestopt.'); break;
    case 'overgenomen': vergeet = true; einde('Geopend op een ander scherm', 'Je speelt verder in het andere venster.'); break;
    case 'fout': if (m.code === 'geen_kamer' && erbij && Date.now() - (zoekt ||= Date.now()) < 180000) {   // de server is net opnieuw opgestart en het grote scherm heeft zich nog niet gemeld: blijven proberen
      if (!snel?.open) kwijt(); const l = lijn; setTimeout(() => { if (lijn === l) meld(); }, 900); break;
    } if (m.code === 'geen_kamer') { vraagCode(m.melding); } else { lijn?.stop(); overlay('tv', 'Dat lukt nu niet', m.melding, ['Opnieuw proberen', () => location.reload()]); } break;
  }
}
// Plaspauze: kiezen wat je gaat doen, of zien wie er even weg is.
const PAUZES = [['plas', 'Plasje'], ['poep', 'Poepje'], ['peuk', 'Peukje'], ['drank', 'Drankje']]; let pauzeTik = null;
function pauze(m) {
  const P = $('pauze'); clearInterval(pauzeTik); P.hidden = !m.aan; P.innerHTML = ''; if (!m.aan) return; const eind = Date.now() + m.rest * 1000;
  P.append(el(`<div class="pz"><div class="pz-ic">${icoon(m.soort)}</div><h2>${m.jij ? 'Neem je tijd!' : `${esc(m.wie)} ${esc(m.doet)}`}</h2><b></b><p>${m.jij ? 'Het spel wacht op je. Ben je eerder terug, tik dan op de knop.' : 'Het spel staat stil. Dus moet jij ook even? Dit is je kans.'}</p>${m.jij ? '<button class="knop groen">Ik ben er weer!</button>' : ''}</div>`)); const b = P.querySelector('b'), zetTijd = () => { const r = Math.max(0, Math.ceil((eind - Date.now()) / 1000)); b.textContent = `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`; }; zetTijd(); pauzeTik = setInterval(zetTijd, 250); const k = P.querySelector('button'); if (k) k.onclick = () => stuur({ a: 'verder' });
}
$('pauzeknop').onclick = () => {
  const P = $('pauze'), n = $('pauzeknop').querySelector('span').textContent; P.innerHTML = ''; P.hidden = false; const d = el(`<div class="pz"><h2>Pauze nemen?</h2><p>Zeven minuten, of korter als je eerder terug bent. Je hebt er nog ${parseInt(n, 10)}.</p><div class="pz-keus">${PAUZES.map(([id, naam]) => `<button data-id="${id}">${icoon(id)}<span>${naam}</span></button>`).join('')}</div><button class="knop stil">Toch niet</button></div>`); P.append(d);
  d.querySelector('.stil').onclick = () => { P.hidden = true; }; for (const b of d.querySelectorAll('[data-id]')) b.onclick = () => { P.hidden = true; stuur({ a: 'pauze', soort: b.dataset.id }); };
};
const wachtHost = () => overlay('tv', 'Het grote scherm is even weg', 'Laat je telefoon aan. Je gaat vanzelf verder zodra het scherm terug is.');
const kwijt = () => { if (!hostWeg) overlay('wifi', 'Verbinding kwijt', 'Ik probeer het vanzelf opnieuw.'); };
let dag = false;   // zelf gestopt, of de hele groep stopt
function einde(kop, tekst) { lijn?.stop(); lijn = null; snel?.stop(); snel = null; overlay('kroon', kop, tekst, ['Opnieuw meedoen', () => { if (!vergeet) try { S?.removeItem('nowe-sleutel-' + code); } catch { /* mag */ } location.reload(); }]); }

const meld = () => lijn?.stuur({ t: 'meedoen', code, sleutel: lees('nowe-sleutel-' + code) || undefined });
let erbij = false, zoekt = 0;   // erbij: deze telefoon deed al mee aan dit spel
function verbind() {
  overlay('wifi', 'Verbinden', 'Een momentje.');
  lijn = new Lijn({ open: meld, bericht, dicht: () => { if (!snel?.open) kwijt(); } });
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
