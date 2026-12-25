// MOI! op de telefoon: je eigen kaarten, de stapel om van te pakken en de grote MOI!-knop.
import { TEKENS, tekenKaart, tekenAchterkant, plaatje, joker } from '../gedeeld/kaarten.js';
import { el, esc, tril } from './bediening.js';

const dichtheid = () => Math.min(2.5, devicePixelRatio || 1), rang = (k) => (k.t < 0 ? 900 : k.t * 100) + (typeof k.n === 'number' ? k.n : 20 + k.n.length);
function verf(c, b, fn) { const d = dichtheid(), w = Math.max(20, Math.round(b * d)), h = Math.round(w * 1.5); if (c.width !== w) { c.width = w; c.height = h; } const x = c.getContext('2d'); x.clearRect(0, 0, w, h); fn(x, w, h); }
export function kaarten(root, d, stuur) {
  const b = el(`<div class="blad kaartblad"><div class="kb-kop"><h2></h2><p></p></div><div class="balkje"><i></i></div><div class="kb-tafel"><div class="kb-top"><canvas></canvas><i></i></div><button class="kb-stok"><canvas></canvas><b>Pak</b></button><button class="kb-moi">MOI!</button></div><div class="kb-hand"></div><div class="kb-kies" hidden><h2>Welk plaatje wordt het?</h2><div></div><button class="knop stil">Toch niet</button></div></div>`); root.append(b);
  const q = (s) => b.querySelector(s), hand = q('.kb-hand'), top = q('.kb-top canvas'), stok = q('.kb-stok'), moi = q('.kb-moi'), kies = q('.kb-kies'), per = new Map(); let S = { hand: [], mag: [], er: [], ...d }, br = 0, topS = '', gestuurd = 0, anim = null, jokerId = null;
  const zend = (m) => { stuur({ a: 'kaart', ...m }); };
  TEKENS.forEach((t, i) => { const k = el(`<button style="--k:${t.k};--d:${t.d}"><canvas width="160" height="160"></canvas><span>${t.naam}</span></button>`); plaatje(k.firstChild.getContext('2d'), t.id, 80, 82, 66); k.onclick = () => { if (jokerId === null) return; tril(25); zend({ o: 'leg', i: jokerId, t: i }); weg(jokerId); dicht(); }; kies.children[1].append(k); });
  const dicht = () => { jokerId = null; kies.hidden = true; }; kies.querySelector('.stil').onclick = dicht;
  const weg = (id) => { gestuurd = id; const k = per.get(id); if (k) k.d.classList.add('weg'); setTimeout(() => { if (per.get(id) === k) k?.d.classList.remove('weg'); }, 900); };
  function tik(id) {
    const k = per.get(id); if (!k) return; const mag = S.mag.includes(id), er = S.er.includes(id); if (!mag && !er) { k.d.classList.remove('nee'); void k.d.offsetWidth; k.d.classList.add('nee'); tril(60); return; }
    if (joker(k.k)) { jokerId = id; kies.hidden = false; tril(12); return; } tril(20); zend({ o: 'leg', i: id }); weg(id);
  }
  stok.onclick = () => { if (!S.jij) return; tril(20); zend({ o: 'pak' }); }; moi.addEventListener('pointerdown', (e) => { e.preventDefault(); tril(S.moi === 'moet' ? [30, 30, 80] : 15); zend({ o: 'moi' }); });
  function maat() {   // zo groot mogelijk, maar alles moet erop passen
    const W = hand.clientWidth, H = hand.clientHeight, n = Math.max(1, per.size), g = 8; if (W < 20 || H < 20) return; let m = 0; for (let c = 1; c <= n; c++) { const r = Math.ceil(n / c), w = Math.min((W - g * (c - 1)) / c, (H - 14 - g * (r - 1)) / r / 1.5); if (w > m) m = w; } m = Math.floor(Math.max(52, Math.min(128, m)));
    if (m !== br) { br = m; hand.style.setProperty('--b', `${m}px`); for (const v of per.values()) verf(v.c, br, (x, w, h) => tekenKaart(x, w, h, v.k)); }
  }
  function zet(nieuw) {
    const oud = S; S = { ...S, ...nieuw }; const l = S.hand.map(([i, t, n]) => ({ i, t, n })).sort((a, z) => rang(a) - rang(z)), er = new Set(l.map((k) => k.i));
    for (const [i, v] of per) if (!er.has(i)) { v.d.remove(); per.delete(i); } let vorig = null;
    for (const k of l) { let v = per.get(k.i); if (!v) { const e = el('<button class="kk-kaart"><canvas></canvas></button>'); v = { d: e, c: e.firstChild, k }; e.onclick = () => tik(k.i); per.set(k.i, v); if (br) verf(v.c, br, (x, w, h) => tekenKaart(x, w, h, k)); } const na = vorig ? vorig.nextSibling : hand.firstChild; if (na !== v.d) hand.insertBefore(v.d, na); vorig = v.d; v.d.classList.toggle('mag', S.mag.includes(k.i)); v.d.classList.toggle('er', S.er.includes(k.i)); if (!S.mag.includes(k.i) && !S.er.includes(k.i)) v.d.classList.remove('weg'); }
    if (jokerId !== null && !S.mag.includes(jokerId)) dicht(); maat();
    const s = `${S.top}|${S.kl}`; if (s !== topS) { topS = s; const K = { t: S.top[0], n: S.top[1] }; verf(top, 84, (x, w, h) => { tekenKaart(x, w, h, K); if (joker(K)) { x.beginPath(); x.arc(w * 0.75, w * 0.27, w * 0.23, 0, 7); x.fillStyle = TEKENS[S.kl].k; x.fill(); x.lineWidth = w * 0.045; x.strokeStyle = '#fff8e6'; x.stroke(); plaatje(x, TEKENS[S.kl].id, w * 0.75, w * 0.27, w * 0.155); } }); if (oud.top) { top.classList.remove('nieuw'); void top.offsetWidth; top.classList.add('nieuw'); } }
    b.classList.toggle('jij', !!S.jij); q('.kb-kop h2').textContent = S.moi === 'moet' ? 'Roep MOI!' : S.jij ? 'Jij bent!' : S.er.length ? 'Gooi hem ertussen!' : `${S.wie} is aan de beurt`;
    const K = TEKENS[S.kl].naam.toLowerCase(); q('.kb-kop p').textContent = S.moi === 'moet' ? 'Snel, anders pak je er twee.' : S.er.length && !S.jij ? 'Je hebt precies dezelfde kaart.' : S.schuld ? (S.jij ? (S.mag.length ? `Leg een +2, of pak er ${S.schuld}.` : `Pech, je moet er ${S.schuld} pakken.`) : `Er staan ${S.schuld} kaarten open.`) : S.jij && !S.mag.length ? 'Niks wat past. Pak een kaart.' : typeof S.top[1] === 'number' ? `Leg ${K}, of een kaart met ${S.top[1] === 1 ? 'één plaatje' : `${S.top[1]} plaatjes`}.` : `Leg ${K}${S.top[0] < 0 ? '' : ' of dezelfde pestkaart'}.`;
    stok.disabled = !S.jij; stok.querySelector('b').textContent = S.jij && S.schuld ? `Pak ${S.schuld}` : S.gepakt ? 'Pas' : 'Pak'; stok.classList.toggle('moet', !!S.jij && !S.mag.length); moi.dataset.stand = S.moi; moi.textContent = S.moi === 'gezegd' ? 'Klaar!' : 'MOI!';
    if (S.moi === 'moet' && oud.moi !== 'moet') tril([50, 40, 50, 40, 90]);
    if (nieuw.rest !== undefined || nieuw.jij !== undefined) { const i = q('.balkje i'); anim?.cancel(); anim = S.jij && S.rest > 0 ? i.animate([{ transform: `scaleX(${Math.min(1, S.rest / 9)})` }, { transform: 'scaleX(0)' }], { duration: S.rest * 1000, fill: 'forwards' }) : null; if (!anim) i.style.transform = 'scaleX(0)'; }
  }
  verf(stok.querySelector('canvas'), 84, tekenAchterkant); const ro = new ResizeObserver(maat); ro.observe(hand); zet(d); void esc; void gestuurd; return { bij: zet, weg() { ro.disconnect(); anim?.cancel(); } };
}
