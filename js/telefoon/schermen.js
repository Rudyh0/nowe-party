// Alle schermen van de afstandsbediening. Het grote scherm bepaalt welk scherm je ziet: { s: naam, ...gegevens }.
// Elk scherm geeft { bij(d), weg() } terug: bij() verwerkt kleine wijzigingen zonder het scherm opnieuw op te bouwen.
import { icoon, QUIZ_ICONEN } from '../gedeeld/iconen.js';
import { EMOTES } from '../gedeeld/onderdelen.js';
import { el, esc, joystick, knop, veeg, tril, tempo, RUW } from './bediening.js';
import { teken, raad } from './tekenen.js';
import { kaarten } from './kaarten.js';
import { slag } from './slag.js';
import { testmenu } from './testmenu.js';

// De poppetjesmaker heeft de 3D-bibliotheek nodig. Die laden we apart, zodat de verbinding en de knoppen er al zijn terwijl hij binnenkomt.
const lui = (laad, naam) => (root, d, stuur) => {
  let dicht = false, echt = null; const later = [], w = el('<div class="blad midden"><div class="laadring" role="status" aria-label="Laden"></div></div>'); root.append(w);
  const probeer = (keer) => laad().then((m) => { if (dicht) return; w.remove(); echt = m[naam](root, d, stuur) || {}; for (const q of later) echt.bij?.(q); }).catch((e) => { console.warn(e); if (!dicht && keer < 6) setTimeout(() => probeer(keer + 1), 800 * keer); }); probeer(1);
  return { bij(q) { if (echt) echt.bij?.(q); else later.push(q); }, weg() { dicht = true; echt?.weg?.(); } };
};
const maker = lui(() => import('./maker.js'), 'maker');

const kop = (d) => (d.titel || d.sub ? `<div class="kop">${d.titel ? `<h2>${esc(d.titel)}</h2>` : ''}${d.sub ? `<p>${esc(d.sub)}</p>` : ''}</div>` : '');
const tijdbalk = (s) => (s ? `<div class="balkje"><i></i></div>` : '');
function loopTijd(root, s) { const i = root.querySelector('.balkje i'); if (i && s) i.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: s * 1000, fill: 'forwards' }); }

function wacht(root, d, stuur) {
  if (d.dans) return wachtdans(root, d, stuur);
  const b = el(`<div class="blad midden"><div class="groot-ic">${icoon(d.ic || 'tv')}</div><h1></h1><p></p></div>`); root.append(b); const zet = (q) => { if (q.titel !== undefined) b.querySelector('h1').textContent = q.titel; if (q.tekst !== undefined) b.querySelector('p').textContent = q.tekst; if (q.ic) b.querySelector('.groot-ic').innerHTML = icoon(q.ic); }; zet({ titel: '', tekst: '', ...d });
  return { bij: zet };
}
// Wachten met iets te doen: je eigen poppetje laten dansen. Iedereen ziet het op het grote scherm.
function wachtdans(root, d, stuur) {
  const b = el(`<div class="blad wachtdans"><div class="wd-kop"><div class="wd-ic"></div><div><h2></h2><p></p></div></div><div class="wd-podium"></div><div class="wd-dansjes"></div></div>`); root.append(b); const zet = (q) => { if (q.titel !== undefined) b.querySelector('h2').textContent = q.titel; if (q.tekst !== undefined) b.querySelector('p').textContent = q.tekst; if (q.ic) b.querySelector('.wd-ic').innerHTML = icoon(q.ic); }; zet({ titel: '', tekst: '', ic: 'tv', ...d });
  let P = null, weg = false; const later = setTimeout(() => { import('./podiumpje.js').then((m) => { if (!weg) P = m.podiumpje(b.querySelector('.wd-podium')); }).catch(() => { /* dan alleen de knoppen */ }); }, 350);
  for (const [id, naam] of EMOTES) { const k = el(`<button>${esc(naam)}</button>`); k.onclick = () => { tril(18); stuur({ a: 'emote', id }); P?.dans(id); b.querySelectorAll('.aan').forEach((x) => x.classList.remove('aan')); k.classList.add('aan'); setTimeout(() => k.classList.remove('aan'), 4000); }; b.querySelector('.wd-dansjes').append(k); }
  return { dans: true, bij: zet, weg() { weg = true; clearTimeout(later); P?.weg(); } };
}
// Dobbelen: de grote knop, plus een joystick om eerst over het bord te kijken.
function gooi(root, d, stuur) {
  const b = el(`<div class="blad gooi"><div class="kop"><h2>${esc(d.titel || '')}</h2><p>${esc(d.sub || '')}</p></div><button class="mega">${icoon(d.ic || 'dobbel')}<span>${esc(d.tekst || 'Gooi!')}</span></button><div class="kijkrij"><div class="stickzone"></div><button class="knop stil terug" disabled>Terug naar mij</button></div><p class="hint">Kijk eerst rond met de joystick</p></div>`); root.append(b); let klaar = false; const t = b.querySelector('.terug');
  const js = joystick(b.querySelector('.stickzone'), (x, y) => { if (klaar) return; if (x || y) t.disabled = false; stuur({ a: 'joy', x, y }); }); t.onclick = () => { t.disabled = true; tril(12); stuur({ a: 'knop', k: 'B', neer: 1 }); };
  knop(b.querySelector('.mega'), () => { if (klaar) return; klaar = true; b.querySelector('.mega').style.filter = 'saturate(.4) brightness(.8)'; tril(25); stuur({ a: 'druk', v: d.v }); }); return { weg() { js.stop(); } };
}
function drukknop(root, d, stuur) {   // één grote knop
  const b = el(`<div class="blad midden zij"><div><h1>${esc(d.titel || '')}</h1><p style="margin-top:10px">${esc(d.sub || '')}</p></div><button class="mega">${d.ic ? icoon(d.ic) : ''}<span>${esc(d.tekst || 'Druk!')}</span></button>${d.over ? '<button class="knop stil over">Uitleg overslaan</button>' : ''}</div>`); root.append(b); let klaar = false; const ov = b.querySelector('.over'); if (ov) ov.onclick = () => { ov.disabled = true; tril(20); stuur({ a: 'over' }); };
  knop(b.querySelector('.mega'), () => { if (klaar) return; if (!d.vaak) { klaar = true; b.querySelector('.mega').style.filter = 'saturate(.4) brightness(.8)'; } tril(d.vaak ? 8 : 25); stuur({ a: 'druk', v: d.v }); });
  return { bij(q) { if (q.sub !== undefined) b.querySelector('p').textContent = q.sub; if (q.titel !== undefined) b.querySelector('h1').textContent = q.titel; } };
}
function keuze(root, d, stuur) {
  const n = d.opties.length, b = el(`<div class="blad">${kop(d)}<div class="opties ${d.twee && n > 6 ? `veel ${d.opties[0].ic ? 'metic' : ''}` : d.twee ? 'twee' : n < 3 ? 'een' : n < 6 ? 'vier' : 'veel'}"></div>${d.stick ? '<div class="kijkrij klein"><div class="stickzone"></div><p class="hint">Kijk rond voor je kiest</p></div>' : ''}${tijdbalk(d.tijd)}</div>`), l = b.querySelector('.opties'); root.append(b); let klaar = false; const js = d.stick ? joystick(b.querySelector('.stickzone'), (x, y) => stuur({ a: 'joy', x, y })) : null;
  d.opties.forEach((o, i) => { const k = el(`<button class="optie">${o.ic || o.kleur ? `<span class="vak" ${o.kleur ? `style="background:${esc(o.kleur)}"` : ''}>${o.ic ? icoon(o.ic) : ''}</span>` : ''}<span><b>${esc(o.naam)}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</span></button>`); k.onclick = () => { if (klaar) return; klaar = true; tril(20); [...l.children].forEach((x, j) => x.classList.add(j === i ? 'raak' : 'weg')); stuur({ a: 'kies', i, v: d.v }); }; l.append(k); });
  loopTijd(b, d.tijd); return { weg() { js?.stop(); } };
}
function quiz(root, d, stuur) {
  const b = el(`<div class="blad"><div class="quizvraag">${esc(d.vraag)}</div><div class="opties twee"></div>${tijdbalk(d.tijd)}</div>`), l = b.querySelector('.opties'); root.append(b); let klaar = false; l.style.maxHeight = 'none';
  d.opties.forEach((o, i) => { const k = el(`<button class="antw" style="background:${QUIZ_ICONEN[i][1]}">${icoon(QUIZ_ICONEN[i][0])}<span>${esc(o)}</span></button>`); k.onclick = () => { if (klaar) return; klaar = true; tril(20); [...l.children].forEach((x, j) => x.classList.add(j === i ? 'kies' : 'dof')); stuur({ a: 'antw', i, v: d.v }); }; l.append(k); });
  loopTijd(b, d.tijd);
  return { bij(q) { if (q.juist !== undefined) { klaar = true; [...l.children].forEach((x, j) => x.classList.toggle('juist', j === q.juist)); b.querySelector('.quizvraag').textContent = q.tekst; tril(q.goed ? [20, 40, 40] : 120); } } };
}
function uitleg(root, d, stuur) {
  const b = el(`<div class="blad"><div class="kop"><h2>${esc(d.titel)}</h2><p>${esc(d.sub || '')}</p></div><div class="opties een" style="align-content:center;grid-auto-rows:auto;justify-items:center"><div class="stappen">${d.stappen.map(([ic, t]) => `<div class="stap"><span>${icoon(ic)}</span><div>${esc(t)}</div></div>`).join('')}</div></div>${d.kijk ? '<p style="text-align:center;font-size:18px">Jij kijkt dit keer toe.</p>' : '<button class="knop groen">Ik snap het</button>'}</div>`); root.append(b);
  const k = b.querySelector('.knop'); if (k) k.onclick = () => { k.disabled = true; k.textContent = 'Wachten op de rest'; tril(20); stuur({ a: 'druk', v: d.v }); }; return {};
}

// Universele besturing: joystick en/of knoppen. knoppen: [{k, tekst, ic, kleur, groot, letter}]
function pad(root, d, stuur) {
  const b = el(`<div class="pad"><div class="boven"><h2></h2><p></p><div class="stand" hidden></div>${d.balans ? '<div class="balans" hidden><i></i></div>' : ''}</div><div class="vloer"><div class="stickzone"></div><div class="knoppen"></div></div></div>`); root.append(b);
  if (d.lobby) { const rij = el('<div class="lobbyrij"><button class="knop stil dansknop">Dansjes</button><button class="knop groen" hidden>Klaar!</button><button class="knop kleed">Omkleden</button></div>'); b.prepend(rij); rij.children[0].onclick = () => emotes(b, stuur); const dr = el('<div class="dansrooster"></div>'); dansjes(dr, stuur); b.querySelector('.boven').after(dr); rij.children[2].onclick = () => { tril(18); stuur({ a: 'kleed', aan: true }); }; let aan = false; rij.children[1].onclick = () => { aan = !aan; stuur({ a: 'ready', aan }); tril(25); }; b._ready = (zien, op) => { aan = op; rij.children[1].hidden = !zien; rij.children[1].textContent = op ? 'Toch niet klaar' : 'Ik ben klaar!'; rij.children[1].classList.toggle('stil', op); rij.children[1].classList.toggle('groen', !op); }; b._ready(!!d.magKlaar, !!d.klaar); }
  let js = null; if (d.stick) js = joystick(b.querySelector('.stickzone'), (x, y) => stuur({ a: 'joy', x, y }), { lr: d.stick === 'lr' });
  const kn = b.querySelector('.knoppen'), K = {}; for (const o of d.knoppen || []) { const q = el(`<button class="rond ${o.groot ? 'groot' : ''}" style="--k:${o.kleur || '#1fa35c'}" aria-label="${esc(o.tekst)}"><i class="laad"></i>${o.letter ? `<b class="letter">${o.letter}</b>` : ''}${o.ic ? icoon(o.ic) : ''}<span>${esc(o.tekst)}</span></button>`); knop(q, () => stuur({ a: 'knop', k: o.k, neer: 1 }), () => stuur({ a: 'knop', k: o.k, neer: 0 })); kn.append(q); K[o.k] = q; }
  if (!d.stick) b.querySelector('.stickzone').remove(), b.querySelector('.vloer').style.gridTemplateColumns = '1fr', kn.style.justifyContent = 'center';
  if (!(d.knoppen || []).length) { kn.remove(); b.classList.add('alleenstick'); }
  const zet = (q) => { if (q.titel !== undefined) b.querySelector('h2').textContent = q.titel; if (q.sub !== undefined) b.querySelector('.boven p').textContent = q.sub; if (q.stand !== undefined) { const s = b.querySelector('.stand'); s.hidden = q.stand === null; s.textContent = q.stand ?? ''; } if (q.bal !== undefined) { const m = b.querySelector('.balans'); if (m) { m.hidden = q.bal === null; if (q.bal !== null) { m.firstChild.style.left = `${50 + q.bal * 46}%`; m.classList.toggle('mis', Math.abs(q.bal) > 0.62); } } } if (q.teksten) for (const [k, t] of Object.entries(q.teksten)) if (K[k]) { K[k].querySelector('span').textContent = t; } if (q.uit) for (const [k, u] of Object.entries(q.uit)) K[k]?.classList.toggle('uit', !!u); if (q.laad) for (const [k, v] of Object.entries(q.laad)) K[k]?.style.setProperty('--l', v); if (b._ready && (q.magKlaar !== undefined || q.klaar !== undefined)) { d = { ...d, ...q }; b._ready(!!d.magKlaar, !!d.klaar); } }; zet(d);
  return { bij: zet, weg() { js?.stop(); } };
}
export function dansjes(rooster, stuur, na) { for (const [id, naam] of EMOTES) { const k = el(`<button>${esc(naam)}</button>`); k.onclick = () => { tril(18); stuur({ a: 'emote', id }); na?.(); }; rooster.append(k); } }
function emotes(b, stuur) {
  const e = el('<div class="emotes"><div class="kop"><h2>Dansjes</h2></div><div class="rooster"></div><button class="knop stil">Terug</button></div>'); dansjes(e.querySelector('.rooster'), stuur, () => e.remove()); e.querySelector('.stil').onclick = () => e.remove(); b.append(e);
}

function twee(root, d, stuur) {   // zombies: links lopen, rechts richten en schieten
  const b = el(`<div class="pad twee"><div class="boven"><h2></h2><div class="stand"></div><div class="tw-lev"></div></div><div class="tw-mid"><div class="tw-wapen" hidden></div><button class="knop tw-bom">${icoon('bom')}<span></span></button></div><div class="vloer"><div class="stickzone"><small>Lopen</small></div><div class="stickzone schiet"><small>Schieten</small></div></div></div>`); root.append(b); const z = b.querySelectorAll('.stickzone'), A = joystick(z[0], (x, y) => stuur({ a: 'joy', x, y })), B = joystick(z[1], (x, y) => stuur({ a: 'mik', x, y })); let st = { ...d };
  knop(b.querySelector('.tw-bom'), () => { if (st.bom) stuur({ a: 'knop', k: 'B', neer: 1 }); });
  const zet = (q) => { st = { ...st, ...q }; if (q.titel !== undefined) b.querySelector('h2').textContent = q.titel; if (q.stand !== undefined) b.querySelector('.stand').textContent = q.stand; if (q.levens !== undefined) b.querySelector('.tw-lev').innerHTML = Array.from({ length: 3 }, (_, i) => `<i class="${i < q.levens ? '' : 'op'}">♥</i>`).join(''); if (q.bom !== undefined) { const k = b.querySelector('.tw-bom'); k.classList.toggle('uit', !q.bom); k.querySelector('span').textContent = q.bom ? `Bom ${q.bom}x` : 'Op'; } if (q.wapen !== undefined) { const w = b.querySelector('.tw-wapen'); w.hidden = !q.wapen; w.textContent = q.wapen; w.style.background = q.wk || ''; } }; zet({ levens: 3, bom: 1, stand: 0, ...d }); return { bij: zet, weg() { A.stop(); B.stop(); } };
}
function richt(root, d, stuur) {   // western: richten door te slepen, met een grote vuurknop
  const b = el(`<div class="pad richtpad"><div class="boven"><h2></h2><div class="stand"></div><div class="kogels"></div></div><div class="richtveld">Sleep hier om te richten</div><div class="vuurrij"><button class="knop vuur" style="background:var(--rood);color:#fff;box-shadow:0 8px 0 #7d0b1d">${icoon('schieten')}Vuur!</button></div></div>`); root.append(b); const v = b.querySelector('.richtveld'); let id = null, x0, y0, X = 0, Y = 0, vuil = false, tm = null, stip = null;
  // We sturen steeds de hele afgelegde weg met het tijdstip erbij. Het grote scherm speelt dat vloeiend na, ook als het netwerk hapert.
  let laatst = 0; const zend = (vuur = 0) => { clearTimeout(tm); tm = null; if (!vuil && !vuur) return; vuil = false; laatst = performance.now(); stuur({ a: 'richt', X: Math.round(X * 1e4) / 1e4, Y: Math.round(Y * 1e4) / 1e4, t: Math.round(laatst * 10) / 10, v: vuur || undefined }); };
  v.addEventListener('pointerdown', (e) => { if (id !== null) return; id = e.pointerId; try { v.setPointerCapture(id); } catch { /* mag */ } e.preventDefault(); x0 = e.clientX; y0 = e.clientY; v.firstChild.textContent = ''; stip = el('<i></i>'); v.append(stip); plek(e); });
  const plek = (e) => { const r = v.getBoundingClientRect(); stip.style.left = `${e.clientX - r.left}px`; stip.style.top = `${e.clientY - r.top}px`; };
  v.addEventListener(RUW, (e) => { if (e.pointerId !== id) return; const S = Math.min(v.clientWidth, 420); X += (e.clientX - x0) / S; Y -= (e.clientY - y0) / S; vuil = true; x0 = e.clientX; y0 = e.clientY; plek(e); if (!tm) { const nu = performance.now(); const T = Math.min(20, tempo.ms); if (nu - laatst >= T) zend(); else tm = setTimeout(zend, T - (nu - laatst)); } });
  const los = (e) => { if (e.pointerId !== id) return; id = null; stip?.remove(); stip = null; zend(); }; for (const n of ['pointerup', 'pointercancel']) v.addEventListener(n, los);
  knop(b.querySelector('.vuur'), () => zend(1));
  const zet = (q) => { if (q.titel !== undefined) b.querySelector('h2').textContent = q.titel; if (q.stand !== undefined) b.querySelector('.stand').textContent = q.stand; if (q.kogels !== undefined) b.querySelector('.kogels').innerHTML = Array.from({ length: 6 }, (_, i) => `<i class="${i < q.kogels ? '' : 'op'}"></i>`).join(''); }; zet({ kogels: 6, stand: 0, ...d }); return { bij: zet, weg() { clearTimeout(tm); } };
}
// Airhockey: jouw stuk van de tafel, precies zoals op het grote scherm. De duwer zit onder je vinger.
function hockey(root, d, stuur) {
  const b = el(`<div class="pad hockeypad"><div class="boven"><h2></h2><div class="stand"></div><p></p></div><div class="hveldruimte"><div class="hveld ${d.kant}" style="--k:${esc(d.kleur)};--t:${esc(d.team)};--v:${Number(d.verh) || 1};--d:${Number(d.doel) || 0}"><span>${esc(d.plek || '')}</span><b></b><i></i></div></div></div>`); root.append(b); const v = b.querySelector('.hveld'), dop = v.querySelector('i'); let id = null, x = 0, y = 0, laatst = 0, tm = null, herhaal = null, r = null, m = 0, teken = 0, op = 0;   // op: het moment van de meting zelf, niet van het versturen
  const beeld = () => { teken = 0; dop.style.transform = `translate3d(${x * (r.width / 2 - m)}px, ${-y * (r.height / 2 - m)}px, 0)`; };
  const stuurNu = () => { clearTimeout(tm); tm = null; laatst = performance.now(); stuur({ a: 'mik', x: Math.round(x * 2000) / 2000, y: Math.round(y * 2000) / 2000, t: Math.round((op || laatst) * 10) / 10 }); }, zend = () => { const nu = performance.now(), T = Math.min(22, tempo.ms); if (nu - laatst >= T) stuurNu(); else if (!tm) tm = setTimeout(stuurNu, T - (nu - laatst)); };
  const kl = (q) => Math.max(-1, Math.min(1, q)), zet = (e) => { op = e.timeStamp; x = kl((e.clientX - r.left - r.width / 2) / (r.width / 2 - m)); y = kl(-(e.clientY - r.top - r.height / 2) / (r.height / 2 - m)); if (!teken) teken = requestAnimationFrame(beeld); zend(); };
  const zone = b.querySelector('.hveldruimte'); zone.addEventListener('pointerdown', (e) => { if (id !== null) return; id = e.pointerId; try { zone.setPointerCapture(id); } catch { /* mag */ } e.preventDefault(); v.classList.add('in'); r = v.getBoundingClientRect(); m = dop.offsetWidth / 2; tril(8); zet(e); clearInterval(herhaal); herhaal = setInterval(() => { if (performance.now() - laatst > 150) { op = 0; stuurNu(); } }, 200); }); zone.addEventListener(RUW, (e) => { if (e.pointerId === id) zet(e); }); const los = (e) => { if (e.pointerId !== id) return; id = null; clearInterval(herhaal); v.classList.remove('in'); }; for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) zone.addEventListener(n, los); zone.addEventListener('touchstart', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });
  const bij = (q) => { if (q.titel !== undefined) b.querySelector('h2').textContent = q.titel; if (q.stand !== undefined) b.querySelector('.stand').textContent = q.stand; if (q.sub !== undefined) b.querySelector('.boven p').textContent = q.sub; }; bij(d); return { bij, weg() { clearTimeout(tm); clearInterval(herhaal); cancelAnimationFrame(teken); } };
}
// Flipperknoppen: de linkerhelft is links, de rechterhelft rechts, ook ertussen en langs de rand. Iedere vinger telt: tik je met een tweede vinger
// terwijl de eerste nog drukt, dan slaat de flipper gewoon opnieuw.
// tel: hoe vaak elke kant van stand wisselde (oneven = ingedrukt), op: wanneer hij voor het laatst omlaag ging. Zie flip() in main.js.
const tel = [0, 0], op = [0, 0];
function flips(zone, kn, stuur) {
  let tik = null, laatst = 0; const nog = [], pak = (nieuw) => { laatst = performance.now(); stuur({ a: 'flip', L: tel[0], R: tel[1], tL: op[0], tR: op[1], nieuw }); };
  const hart = () => { if (performance.now() - laatst > 24) pak(false); }; pak(true); tik = setInterval(hart, 30);
  const aan = new Map(), n = [0, 0], zend = (i, neer, t) => { if ((tel[i] & 1) === (neer ? 1 : 0)) return; tel[i]++; if (neer) op[i] = Math.round((t || performance.now()) * 10) / 10; pak(true); while (nog.length) clearTimeout(nog.pop()); for (const ms of [5, 13]) nog.push(setTimeout(() => pak(false), ms)); }, beeld = (i) => kn[i].classList.toggle('in', n[i] > 0);
  const los = (id) => { const i = aan.get(id); if (i === undefined) return; aan.delete(id); if (!--n[i]) zend(i, 0); beeld(i); };
  zone.addEventListener('pointerdown', (e) => { e.preventDefault(); los(e.pointerId); const r = zone.getBoundingClientRect(), i = e.clientX > r.left + r.width / 2 ? 1 : 0; try { zone.setPointerCapture(e.pointerId); } catch { /* mag */ } aan.set(e.pointerId, i); if (n[i]++) zend(i, 0); zend(i, 1, e.timeStamp); beeld(i); tril(14); });
  for (const w of ['pointerup', 'pointercancel', 'lostpointercapture']) zone.addEventListener(w, (e) => los(e.pointerId));
  zone.addEventListener('touchstart', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false }); for (const w of ['touchend', 'touchcancel']) zone.addEventListener(w, (e) => { if (!e.touches.length) for (const id of [...aan.keys()]) los(id); });
  kn.forEach((k, i) => k.addEventListener('click', (e) => { if (e.detail === 0) { zend(i, 1); setTimeout(() => zend(i, 0), 60); } }));
  return () => { clearInterval(tik); while (nog.length) clearTimeout(nog.pop()); if ((tel[0] | tel[1]) & 1) { tel[0] += tel[0] & 1; tel[1] += tel[1] & 1; pak(true); } };
}
// De flipperkast: twee grote knoppen en een duwtje tegen de kast
function flipper(root, d, stuur, verbinding) {
  const b = el('<div class="pad flippad"><div class="boven"><h2></h2><div class="stand"></div><p></p><small class="lijntje"></small></div><button class="knop duwtje">Duw tegen de kast</button><div class="flips"><button class="flip links" aria-label="Linkerflipper"><i></i><span>Links</span></button><button class="flip rechts" aria-label="Rechterflipper"><i></i><span>Rechts</span></button></div></div>'); root.append(b); const stop = flips(b.querySelector('.flips'), [...b.querySelectorAll('.flip')], stuur), lijntje = b.querySelector('.lijntje'), zie = () => { const v = verbinding?.(); if (v) lijntje.textContent = v.ms ? `${v.direct ? 'Rechtstreeks' : 'Via de server'}, ${Math.max(1, Math.round(v.ms))} ms` : ''; }, tm = setInterval(zie, 1000); zie(); knop(b.querySelector('.duwtje'), () => stuur({ a: 'knop', k: 'D', neer: 1 }));
  const bij = (q) => { if (q.titel !== undefined) b.querySelector('h2').textContent = q.titel; if (q.stand !== undefined) b.querySelector('.stand').textContent = q.stand; if (q.sub !== undefined) b.querySelector('.boven p').textContent = q.sub; }; bij(d); return { bij, weg() { clearInterval(tm); stop(); } };
}
// Mep Douwe: zes gaten, net als op de kast. Waar hij zit, zie je alleen op het grote scherm.
function mep(root, d, stuur) {
  const b = el(`<div class="pad meppad"><div class="boven"><h2></h2><div class="stand"></div><p></p></div><div class="gaten">${Array.from({ length: 6 }, (_, i) => `<button class="gat" aria-label="Gat ${i + 1}"><i></i></button>`).join('')}</div></div>`); root.append(b); b.querySelectorAll('.gat').forEach((q, i) => knop(q, () => stuur({ a: 'knop', k: String(i), neer: 1 })));
  const bij = (q) => { if (q.titel !== undefined) b.querySelector('h2').textContent = q.titel; if (q.stand !== undefined) b.querySelector('.stand').textContent = q.stand; if (q.sub !== undefined) b.querySelector('.boven p').textContent = q.sub; }; bij(d); return { bij };
}
function veegscherm(root, d, stuur) {
  const b = el(`<div class="pad"><div class="boven"><h2></h2><p></p><div class="stand" hidden></div></div><div class="veeg"><div class="pijl">${icoon('omhoog')}</div><div class="ding ${d.ding ? 'plaat' : ''}">${d.ding ? icoon(d.ding) : ''}</div></div></div>`); root.append(b); const z = b.querySelector('.veeg'); let klaar = false;
  veeg(z, z.querySelector('.ding'), (w) => { if (klaar) return; if (d.eens) klaar = true; stuur({ a: 'gooi', v: d.v, ...w }); });
  const zet = (q) => { if (q.titel !== undefined) b.querySelector('h2').textContent = q.titel; if (q.sub !== undefined) b.querySelector('.boven p').textContent = q.sub; if (q.stand !== undefined) { const s = b.querySelector('.stand'); s.hidden = false; s.textContent = q.stand; } if (q.dicht !== undefined) { if (q.dicht) z.dataset.uit = 1; else delete z.dataset.uit; z.style.opacity = q.dicht ? 0.45 : 1; } }; zet(d); return { bij: zet };
}

const KAART = (k) => (k ? `<div class="speelkaart ${k[1] === 'h' || k[1] === 'r' ? 'rood' : ''}"><span>${k[0]}</span><span>${{ h: '♥', r: '♦', s: '♠', k: '♣' }[k[1]]}</span></div>` : '<div class="speelkaart dicht"></div>');
function blackjack(root, d, stuur) {
  const b = el(`<div class="blad">${kop(d)}<div class="tafel"><div><h3>Douwe <span class="dp"></span></h3><div class="kaarten dk"></div></div><div><h3>Jij <span class="jp"></span></h3><div class="kaarten jk"></div></div></div><div class="rijknop"><button class="knop groen">Kaart</button><button class="knop">Passen</button></div></div>`); root.append(b); const kn = b.querySelectorAll('.knop'); kn.forEach((k, i) => { k.onclick = () => { kn.forEach((q) => { q.disabled = true; }); tril(20); stuur({ a: 'kies', i, v: d.v }); }; });
  const zet = (q) => { d = { ...d, ...q }; b.querySelector('.dk').innerHTML = d.dealer.map(KAART).join(''); b.querySelector('.jk').innerHTML = d.hand.map(KAART).join(''); b.querySelector('.jp').textContent = d.punten; b.querySelector('.dp').textContent = d.dpunten || ''; kn.forEach((k) => { k.disabled = !d.kan; }); }; zet(d); return { bij: zet };
}
function slot(root, d, stuur) {
  const b = el(`<div class="blad">${kop(d)}<div class="slotkast"><div class="slotrollen">${[0, 1, 2].map(() => `<div>${icoon('kroon')}</div>`).join('')}</div><div class="hendel" role="button" tabindex="0" aria-label="Hendel"><i></i></div></div><p style="text-align:center;font-size:18px">Trek de hendel naar beneden</p></div>`); root.append(b); const h = b.querySelector('.hendel'), bol = h.firstElementChild; let id = null, y0 = 0, klaar = false;
  const trek = () => { if (klaar) return; klaar = true; tril([20, 30, 60]); bol.style.transition = 'transform .5s cubic-bezier(.3,1.6,.6,1)'; bol.style.transform = ''; b.querySelectorAll('.slotrollen div').forEach((x) => x.classList.add('draait')); stuur({ a: 'druk', v: d.v }); };
  h.addEventListener('pointerdown', (e) => { if (klaar) return; id = e.pointerId; try { h.setPointerCapture(id); } catch { /* mag */ } y0 = e.clientY; e.preventDefault(); bol.style.transition = 'none'; }); h.addEventListener('pointermove', (e) => { if (e.pointerId !== id || klaar) return; const m = h.clientHeight - 90, q = Math.max(0, Math.min(m, e.clientY - y0)); bol.style.transform = `translateY(${q}px)`; if (q > m * 0.72) trek(); }); for (const n of ['pointerup', 'pointercancel']) h.addEventListener(n, () => { id = null; if (!klaar) { bol.style.transition = 'transform .2s'; bol.style.transform = ''; } }); h.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') trek(); });
  return { bij(q) { if (q.rol) { const x = b.querySelectorAll('.slotrollen div')[q.rol[0]]; x.classList.remove('draait'); x.innerHTML = icoon(q.rol[1]); tril(30); } } };
}
function kras(root, d, stuur) {
  const b = el(`<div class="blad">${kop(d)}<div class="krasveld"><div class="kraslot"><div class="onder">${d.vakken.map((v) => `<div>${icoon(v)}</div>`).join('')}</div><canvas></canvas></div></div></div>`); root.append(b); const lot = b.querySelector('.kraslot'), c = lot.querySelector('canvas'), x = c.getContext('2d', { willReadFrequently: true }), open = new Set(d.open || []); let vorig = null;
  requestAnimationFrame(() => { const n = c.clientWidth || 300, pr = Math.min(2, devicePixelRatio || 1); c.width = c.height = n * pr; x.scale(pr, pr); const g = x.createLinearGradient(0, 0, n, n); g.addColorStop(0, '#dfe5ec'); g.addColorStop(0.5, '#aab4c0'); g.addColorStop(1, '#d5dce4'); x.fillStyle = g; x.fillRect(0, 0, n, n); x.fillStyle = 'rgba(40,50,70,.28)'; x.font = `${n * 0.066}px Lilita, Impact`; x.textAlign = 'center'; for (let i = 0; i < 7; i++) x.fillText('DOUWE  DOUWE  DOUWE', n / 2 + (i % 2 ? 18 : -18), n * (0.1 + i * 0.145)); x.globalCompositeOperation = 'destination-out'; x.lineWidth = n * 0.145; x.lineCap = 'round'; open.forEach(maakOpen); });
  function maakOpen(i) { const n = c.clientWidth, s = n / 3; x.clearRect((i % 3) * s, Math.floor(i / 3) * s, s, s); }
  function check() { const n = c.width, s = Math.floor(n / 3); for (let i = 0; i < 9; i++) { if (open.has(i)) continue; const im = x.getImageData((i % 3) * s, Math.floor(i / 3) * s, s, s).data; let leeg = 0, tot = 0; for (let q = 3; q < im.length; q += 4 * 31) { tot++; if (im[q] < 40) leeg++; } if (leeg / tot > 0.42) { open.add(i); maakOpen(i); tril(20); stuur({ a: 'kras', i, v: d.v }); } } }
  const pt = (e) => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }; c.addEventListener('pointerdown', (e) => { vorig = pt(e); try { c.setPointerCapture(e.pointerId); } catch { /* mag */ } e.preventDefault(); }); let tel = 0; c.addEventListener('pointermove', (e) => { if (!vorig) return; const p = pt(e); x.beginPath(); x.moveTo(...vorig); x.lineTo(...p); x.stroke(); vorig = p; if (++tel % 4 === 0) { tril(4); check(); } }); for (const n of ['pointerup', 'pointercancel']) c.addEventListener(n, () => { if (vorig) { vorig = null; check(); } });
  return { bij(q) { if (q.win) { c.style.display = 'none'; lot.querySelectorAll('.onder div').forEach((v, i) => v.classList.toggle('win', q.win.includes(i))); } } };
}
function toto(root, d, stuur) {
  const b = el(`<div class="blad"><div class="site"><div class="url"><b>www.douwes-toto.nep</b></div><div class="merk">Douwes Toto <small>niet te vertrouwen</small></div><div class="inhoud"><div class="match">${esc(d.thuis)} – ${esc(d.uit)}</div><div class="vorm"><span>Vorm ${esc(d.thuis)}: <b>${esc(d.vormThuis)}</b></span><span>Vorm ${esc(d.uit)}: <b>${esc(d.vormUit)}</b></span></div><div class="odds"></div><p class="klein">${esc(d.tip)}</p><p class="klein">W = winst, G = gelijk, V = verlies. Inzet: ${esc(d.inzet)} munten.</p></div></div>${tijdbalk(d.tijd)}</div>`); root.append(b); let klaar = false; d.opties.forEach((o, i) => { const k = el(`<button><span>${esc(o.naam)}</span><span>${esc(o.kans)}</span></button>`); k.onclick = () => { if (klaar) return; klaar = true; tril(20); k.style.background = '#ffc53d'; stuur({ a: 'kies', i, v: d.v }); }; b.querySelector('.odds').append(k); }); loopTijd(b, d.tijd); return {};
}
// Terug in de lobby na de slotshow: nog een game, of naar huis?
function eind(root, d, stuur) {
  const b = el(`<div class="blad midden eind"><div class="groot-ic">${icoon(d.plek === 1 ? 'kroon' : 'dobbel')}</div><h1>${esc(d.titel)}</h1><p>${esc(d.tekst)}</p><div class="eindkeus"><button class="knop groen">Nog een game</button><button class="knop">Game verlaten</button><p class="hint">Bij nog een game kun je je eerst nog omkleden.</p></div></div>`); root.append(b); const kn = [...b.querySelectorAll('.knop')];
  kn.forEach((k, i) => { k.onclick = () => { for (const q of kn) q.disabled = true; tril(25); stuur({ a: 'opnieuw', naar: i ? 'weg' : 'nog' }); }; }); return {};
}

export const SCHERMEN = { maker, wacht, gooi, knop: drukknop, keuze, quiz, uitleg, pad, twee, richt, hockey, flipper, mep, veeg: veegscherm, blackjack, slot, kras, toto, eind, teken, raad, kaarten, slag, test: testmenu };
