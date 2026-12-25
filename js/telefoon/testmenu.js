// Het menu van de testgame: tabbladen met alles wat je los kunt starten, en onderaan een paar instellingen.
import { icoon } from '../gedeeld/iconen.js';
import { el, esc, tril } from './bediening.js';

const stand = { tab: 0, rol: {} };   // na elk onderdeel kom je terug op dezelfde plek in de lijst
export function testmenu(root, d, stuur) {
  const b = el(`<div class="blad testmenu"><div class="kop"><h2>Testgame</h2><p>Tik op wat je wilt starten. Terug kan altijd met het menu op het grote scherm.</p></div>${d.laatst ? `<button class="knop groen weer">${icoon(d.laatst[2])}<span>Nog eens: ${esc(d.laatst[1])}</span></button>` : ''}<div class="tabs"></div><div class="testlijst"></div></div>`); root.append(b);
  const T = b.querySelector('.tabs'), L = b.querySelector('.testlijst'), namen = [...d.groepen.map((g) => g.naam), 'Instellingen']; let klaar = false, inst = d.inst;
  const start = (k, knop) => { if (klaar) return; klaar = true; tril(25); knop.classList.add('raak'); stuur({ a: 'test', v: d.v, k }); };
  if (d.laatst) b.querySelector('.weer').onclick = (e) => start(d.laatst[0], e.currentTarget);
  const regels = () => { L.innerHTML = ''; for (const [id, naam, waarde] of inst) { const r = el(`<div class="testregel"><div><b>${esc(naam)}</b><span>${esc(waarde)}</span></div><button class="knop stil" aria-label="${esc(naam)}: vorige">−</button><button class="knop stil" aria-label="${esc(naam)}: volgende">+</button></div>`); r.querySelectorAll('button').forEach((k, i) => { k.onclick = () => { tril(12); stuur({ a: 'test', v: d.v, zet: id, op: i }); }; }); L.append(r); } const t = el('<button class="knop">Naar de lobby</button>'); t.onclick = () => start('lobby', t); L.append(t, el('<p class="hint">In de lobby kun je je omkleden en kunnen er telefoons bij.</p>')); };
  const toon = (i) => {
    stand.tab = i; [...T.children].forEach((k, j) => k.classList.toggle('aan', j === i)); const g = d.groepen[i]; L.classList.toggle('inst', !g); if (!g) { regels(); return; } L.innerHTML = '';
    for (const [k, naam, ic] of g.items) { const o = el(`<button class="optie"><span class="vak">${icoon(ic)}</span><b>${esc(naam)}</b></button>`); o.onclick = () => start(k, o); L.append(o); } L.scrollTop = stand.rol[i] || 0;
  };
  namen.forEach((n, i) => { const k = el(`<button>${esc(n)}</button>`); k.onclick = () => { tril(10); toon(i); k.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); }; T.append(k); }); L.addEventListener('scroll', () => { if (d.groepen[stand.tab]) stand.rol[stand.tab] = L.scrollTop; }, { passive: true });
  toon(Math.min(stand.tab, namen.length - 1)); T.children[stand.tab].scrollIntoView({ inline: 'center', block: 'nearest' });
  return { bij(q) { if (q.inst) { inst = q.inst; if (!d.groepen[stand.tab]) regels(); } } };
}
