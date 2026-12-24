// Tekenspel op de telefoon: een tekenvel voor de tekenaar en een chat voor de raders.
import { el, esc, tril } from './bediening.js';
import { VERF, DIKTE } from '../gedeeld/verf.js';

const BW = 1000, BH = 750, NAAM = ['Zwart', 'Rood', 'Oranje', 'Geel', 'Groen', 'Blauw', 'Paars', 'Bruin', 'Roze', 'Gum']; let bewaard = { id: null, l: [] };
const regel = (m) => `<li class="${m.g ? 'goed' : ''}" style="--k:${esc(m.k)}"><b>${esc(m.n)}</b> ${esc(m.t)}</li>`;

export function teken(root, d, stuur) {
  const b = el(`<div class="blad tekenblad"><div class="tb-kop"><small>Teken:</small><h2>${esc(d.woord)}</h2><b class="tb-tijd"></b></div><div class="tb-vel"><canvas></canvas></div><ul class="tb-chat"></ul><div class="tb-verf"></div><div class="tb-rij"><div class="tb-dik"></div><button class="knop stil">Terug</button><button class="knop rood">Wissen</button></div></div>`); root.append(b);
  if (bewaard.id !== d.id) bewaard = { id: d.id, l: [] }; const L = bewaard.l, vak = b.querySelector('.tb-vel'), c = b.querySelector('canvas'), x = c.getContext('2d'); let k = 0, dik = 1, id = null, nu = null, rest = [], tm = null, F = 1;
  const trek = (l, van = 0) => { const p = l.p; x.strokeStyle = x.fillStyle = VERF[l.k]; x.lineWidth = DIKTE[l.d] * F * (l.k === 9 ? 2.2 : 1); x.lineCap = x.lineJoin = 'round'; if (p.length <= 2) { x.beginPath(); x.arc(p[0] * F, p[1] * F, x.lineWidth / 2, 0, 7); x.fill(); return; } const a = Math.max(0, van - 2); x.beginPath(); x.moveTo(p[a] * F, p[a + 1] * F); for (let i = a + 2; i < p.length; i += 2) x.lineTo(p[i] * F, p[i + 1] * F); x.stroke(); };
  const alles = () => { x.fillStyle = VERF[9]; x.fillRect(0, 0, c.width, c.height); L.forEach((l) => trek(l)); };
  const maat = () => { const w = Math.min(vak.clientWidth - 18, (vak.clientHeight - 18) * 4 / 3), pr = Math.min(2, devicePixelRatio || 1); if (w < 20) return; c.style.width = `${w}px`; c.style.height = `${w * 0.75}px`; c.width = Math.round(w * pr); c.height = Math.round(w * 0.75 * pr); F = c.width / BW; alles(); }; const ro = new ResizeObserver(maat); ro.observe(vak);
  const pt = (e) => { const r = c.getBoundingClientRect(); return [Math.round(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * BW), Math.round(Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)) * BH)]; }, zend = () => { clearTimeout(tm); tm = null; if (rest.length) { stuur({ a: 'teken', o: 'verder', p: rest }); rest = []; } };
  c.addEventListener('pointerdown', (e) => { if (id !== null) return; id = e.pointerId; try { c.setPointerCapture(id); } catch { /* mag */ } e.preventDefault(); nu = { k, d: dik, p: pt(e) }; L.push(nu); trek(nu); stuur({ a: 'teken', o: 'begin', k, d: dik, p: nu.p.slice() }); });
  c.addEventListener('pointermove', (e) => { if (e.pointerId !== id || !nu) return; const van = nu.p.length; for (const q of e.getCoalescedEvents?.() || [e]) { const p = pt(q), n = nu.p.length; if (Math.hypot(p[0] - nu.p[n - 2], p[1] - nu.p[n - 1]) < 4) continue; nu.p.push(...p); rest.push(...p); } if (nu.p.length > van) trek(nu, van); if (rest.length > 300) zend(); else if (rest.length && !tm) tm = setTimeout(zend, 50); });
  for (const n of ['pointerup', 'pointercancel']) c.addEventListener(n, (e) => { if (e.pointerId !== id) return; id = null; nu = null; zend(); });
  const vf = b.querySelector('.tb-verf'), dk = b.querySelector('.tb-dik'), zet = () => { [...vf.children].forEach((q, i) => q.classList.toggle('aan', i === k)); [...dk.children].forEach((q, i) => q.classList.toggle('aan', i === dik)); };
  VERF.forEach((kl, i) => { const q = el(`<button aria-label="${NAAM[i]}" style="--k:${kl}" class="${i === 9 ? 'gum' : ''}">${i === 9 ? 'Gum' : ''}</button>`); q.onclick = () => { k = i; tril(10); zet(); }; vf.append(q); }); DIKTE.forEach((m, i) => { const q = el(`<button aria-label="Dikte ${i + 1}"><i style="width:${8 + i * 8}px;height:${8 + i * 8}px"></i></button>`); q.onclick = () => { dik = i; tril(10); zet(); }; dk.append(q); }); zet();
  b.querySelector('.stil').onclick = () => { if (!L.length) return; L.pop(); alles(); tril(12); stuur({ a: 'teken', o: 'terug' }); }; b.querySelector('.rood').onclick = () => { if (!L.length) return; L.length = 0; alles(); tril(25); stuur({ a: 'teken', o: 'wis' }); };
  const klok = b.querySelector('.tb-tijd'); let eind = 0; const tel = setInterval(() => { if (!eind) return; const n = Math.max(0, Math.ceil((eind - performance.now()) / 1000)); klok.textContent = `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`; klok.classList.toggle('kort', n <= 15); }, 250);
  const bij = (q) => { if (q.rest) eind = performance.now() + q.rest * 1000; if (q.chat) b.querySelector('.tb-chat').innerHTML = q.chat.slice(-2).map(regel).join('') || '<li>Zodra iemand raadt, zie je het hier.</li>'; }; bij({ chat: d.chat || [] }); return { bij, weg() { clearInterval(tel); ro.disconnect(); clearTimeout(tm); } };
}

export function raad(root, d, stuur) {
  const b = el(`<div class="blad raadblad"><div class="kop"><h2>${esc(d.titel)}</h2><p class="streepjes"></p></div><form><input type="text" maxlength="40" placeholder="Wat is het?" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="send" aria-label="Jouw antwoord"><button class="knop groen">Raad!</button></form><ul class="rb-chat"></ul></div>`); root.append(b); const i = b.querySelector('input'), knop = b.querySelector('.knop');
  knop.addEventListener('pointerdown', (e) => e.preventDefault());   // het toetsenbord blijft open
  b.querySelector('form').onsubmit = (e) => { e.preventDefault(); const t = i.value.trim(); if (!t) return; stuur({ a: 'raad', tekst: t }); i.value = ''; i.focus(); tril(12); };
  const bij = (q) => { if (q.hint !== undefined) { const h = b.querySelector('.streepjes'); h.textContent = q.hint; h.style.setProperty('--n', Math.max(6, q.hint.length)); } if (q.chat) b.querySelector('.rb-chat').innerHTML = q.chat.slice().reverse().map(regel).join(''); }; bij({ chat: [], ...d }); return { bij, weg() { i.blur(); } };
}
