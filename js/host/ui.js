// Alles wat als tekst of kaart over het 3D-beeld heen komt op het grote scherm.
import { THREE, klem, sfeer } from '../gedeeld/hulp.js';
import { basisLicht, rechtop } from '../gedeeld/licht.js';
import { Poppetje } from '../gedeeld/poppetje.js';
import { icoon, QUIZ_ICONEN } from '../gedeeld/iconen.js';
import { geluid } from './geluid.js';

const _v = new THREE.Vector3();
export const $ = (id) => document.getElementById(id);
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };

// ---------------------------------------------------------------- portretten van de poppetjes
// Gemaakt door de tekenaar van het spel zelf, op een klein eigen doek. Een tweede tekenaar zou alle shaders nog eens moeten vertalen.
const PM = 176; let pr = null;
export function portret(s) {
  const sleutel = JSON.stringify(s.pop); if (s._portret?.k === sleutel) return s._portret.url; const M = ui.motor, r = M.r;
  if (!pr) { const scene = new THREE.Scene(); scene.environment = M.env; scene.environmentIntensity = 0.6; basisLicht(scene, { bereik: 3, map: 128 }); const cam = new THREE.PerspectiveCamera(27, 1, 0.1, 30); cam.position.set(0, 1.62, 3.0); cam.lookAt(0, 1.38, 0); const rt = new THREE.WebGLRenderTarget(PM, PM, { samples: 4, colorSpace: THREE.SRGBColorSpace, internalFormat: 'RGBA8' }); rt.isXRRenderTarget = true; const c = document.createElement('canvas'); c.width = c.height = PM; pr = { scene, cam, rt, c, px: new Uint8Array(PM * PM * 4) }; }
  const p = new Poppetje({ ...s.pop, obj: 'geen' }, { schaduw: false }); p.knipper = 9; p.update(0, true); p.obj.rotation.y = 0.28; pr.scene.add(p.obj);
  const oud = { d: r.getRenderTarget(), k: r.getClearColor(new THREE.Color()), a: r.getClearAlpha(), n: sfeer.nevel_.value.z, s: r.shadowMap.autoUpdate, m: sfeer.merk_.value }; r.setClearColor('#000000', 0); r.shadowMap.autoUpdate = true; sfeer.nevel_.value.z = 0; sfeer.merk_.value = 0;
  try { r.setRenderTarget(pr.rt); r.render(pr.scene, pr.cam); r.readRenderTargetPixels(pr.rt, 0, 0, PM, PM, pr.px); } finally { r.setRenderTarget(oud.d); r.setClearColor(oud.k, oud.a); r.shadowMap.autoUpdate = oud.s; sfeer.nevel_.value.z = oud.n; sfeer.merk_.value = oud.m; } p.weg();
  pr.c.getContext('2d').putImageData(rechtop(pr.px, PM), 0, 0); const url = pr.c.toDataURL(); s._portret = { k: sleutel, url }; return url;
}

class UI {
  constructor() { this.klok = null; this.stripStaat = ''; this.labels = new Set(); }

  // ---------------------------------------------------------------- spelersbalk
  strip(groep, beurt = null, kroon = null) {
    const S = $('strip'); S.hidden = false; const l = groep.spelend; S.classList.toggle('veel', l.length > 6); const vorm = l.map((s) => `${s.sid || s.naam}|${s._portret?.k ? 1 : 0}|${s.naam}`).join();
    if (vorm !== this.stripStaat || !S.children.length) { S.innerHTML = ''; for (const s of l) { const d = el(`<div class="sp" style="--k:${s.kleur}"><img alt=""><div><b>${esc(s.naam)}</b><span>${icoon('munt')}<u style="text-decoration:none"></u></span></div><i class="plek" style="font-style:normal"></i><i class="kr">${icoon('kroon')}</i><div class="extra"></div></div>`); d.querySelector('img').src = portret(s); s._kaart = d; S.append(d); } this.stripStaat = l.map((s) => `${s.sid || s.naam}|${s._portret?.k ? 1 : 0}|${s.naam}`).join(); }
    for (const s of l) { const d = s._kaart, p = groep.plek(s); d.className = `sp p${p} ${s === beurt ? 'beurt' : ''} ${s === kroon ? 'gekroond' : ''} ${!s.bot && !s.verbonden ? 'weg' : ''}`; d.querySelector('u').textContent = s.munten; d.querySelector('.plek').textContent = `${p}e`; const x = (s.dubbelMunt ? icoon('dubbelmunt') : '') + (s.dubbelDobbel ? icoon('dubbeldobbel') : ''); if (d.dataset.x !== x) { d.dataset.x = x; d.querySelector('.extra').innerHTML = x; } }
    const maat = `${this.stripStaat}|${innerWidth}x${innerHeight}`; if (S._maat !== maat && S.clientWidth) { S._maat = maat; this.pas(S.querySelectorAll('.sp b')); }
  }
  stripWeg(weg = true) { $('strip').classList.toggle('weg', weg); }
  stripUit() { $('strip').hidden = true; $('strip').innerHTML = ''; this.stripStaat = ''; }
  dansje(s, naam) { if (!s._kaart) return; const d = el(`<div class="dansje">${icoon('muziek')}<span>${esc(naam)}</span></div>`); s._kaart.querySelector('.dansje')?.remove(); s._kaart.append(d); s._kaart.classList.add('danst'); clearTimeout(s._dt); s._dt = setTimeout(() => { d.remove(); s._kaart?.classList.remove('danst'); }, 3600); }
  delta(s, n) { if (!s._kaart || !n) return; const d = el(`<div class="delta ${n < 0 ? 'min' : ''}">${n > 0 ? '+' : '−'}${Math.abs(n)}</div>`); s._kaart.append(d); setTimeout(() => d.remove(), 1700); }
  ronde(html) { const r = $('rondeteller'); r.hidden = !html; if (html) r.innerHTML = html; }

  // ---------------------------------------------------------------- banner
  async banner(titel, sub = '', duur = 1.7, o = {}) {
    const B = $('banner'); B.innerHTML = ''; const d = el(`<div class="${o.klas || ''}">${o.ic ? icoon(o.ic) : ''}<h1>${esc(titel)}</h1>${sub ? `<p>${esc(sub)}</p>` : ''}</div>`); B.append(d); if (duur === Infinity) return; await this.klok.wacht(duur); d.classList.add('uit'); await this.klok.wacht(0.22); d.remove();
  }
  bannerWeg() { $('banner').innerHTML = ''; }
  async aftellen(tekst = 'Start!') { for (const n of [3, 2, 1]) { geluid.fx('aftel'); await this.banner(n, '', 0.62, { klas: 'tel' }); } geluid.fx('start'); this.banner(tekst, '', 0.7, { klas: 'woord' }); }
  tijd(s) { const t = $('tijd'); if (s === null) { t.hidden = true; return; } const n = Math.max(0, Math.ceil(s)); t.hidden = false; const x = `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`; if (t.textContent !== x) { t.textContent = x; const kort = n <= 10; if (kort && n > 0) geluid.fx('tik'); t.classList.toggle('kort', kort); } }
  midden(html) { const m = $('midden'); if (html === null) { m.innerHTML = ''; m._h = ''; return; } if (m._h !== html) { m._h = html; m.innerHTML = html; } }

  // ---------------------------------------------------------------- kaarten
  kaarten(node, klas = '') { const k = $('kaarten'); k.className = klas; k.innerHTML = ''; if (!node) { k.hidden = true; return null; } k.hidden = false; k.append(...[].concat(node)); return k; }
  keuze(titel, opties, o = {}) { const k = this.kaarten([el(`<h1>${esc(titel)}</h1>`), el(`<div class="kaartrij" style="--n:${Math.min(o.kolommen || 99, opties.length)}">${opties.map((x, i) => `<div class="kk" style="animation-delay:${i * 0.1}s"><div class="vak">${icoon(x.ic)}</div><b>${esc(x.naam)}</b><small>${esc(x.sub || '')}</small></div>`).join('')}</div>`)], `${o.klas || ''} ${o.fries ? 'fries' : ''}`.trim()); this.pas(k.querySelectorAll('.kk b')); opties.forEach((_, i) => setTimeout(() => geluid.fx('kaart'), i * 100)); return (i) => { k.querySelectorAll('.kk').forEach((q, j) => { q.style.animation = 'none'; q.classList.add(j === i ? 'raak' : 'niet'); }); geluid.fx('kies'); }; }
  // Lange namen (Sneeuwballengevecht) krijgen kleinere letters, zodat ze binnen hun kaart blijven.
  pas(l) { for (const b of l) { b.style.fontSize = ''; const vol = b.clientWidth, br = b.scrollWidth; if (vol && br > vol) { const m = parseFloat(getComputedStyle(b).fontSize); b.style.fontSize = `${Math.max(m * 0.6, m * vol / br - 0.4).toFixed(1)}px`; } } }
  uitleg(info, voet) { return this.kaarten(el(`<div class="uitlegkaart"><div class="vak">${icoon(info.id)}</div><div><h1>${esc(info.naam)}</h1><ul>${info.stappen.map(([ic, t]) => `<li><span>${icoon(ic)}</span><div>${esc(t)}</div></li>`).join('')}</ul><footer>${esc(voet || '')}</footer></div></div>`)); }
  uitlegVoet(t) { const f = document.querySelector('.uitlegkaart footer'); if (f) f.textContent = t; }
  ranglijst(titel, rijen) { return this.kaarten([el(`<h1>${esc(titel)}</h1>`), el(`<ul class="rang ${rijen.length > 5 ? 'dubbel' : ''}" style="--rijen:${Math.ceil(rijen.length / 2)}">${rijen.map((r, i) => `<li class="${r.nr === 1 ? 'eerste' : ''}" style="--k:${r.s.kleur};animation-delay:${(rijen.length - 1 - i) * 0.16}s"><span class="nr">${r.nr}</span><img alt="" src="${portret(r.s)}"><span>${esc(r.s.naam)}</span><span class="score">${esc(r.score ?? '')}</span><span class="winst">${r.winst ? `+${r.winst}${icoon('munt')}` : ''}</span></li>`).join('')}</ul>`)]); }
  quizbord(v, n, van, o = {}) { const k = this.kaarten(el(`<div class="quizbord vol"><div class="teller"><span>Vraag ${n} van ${van}</span></div><div class="onderwerp">${icoon(o.ic || 'quiz')}<span>${esc(o.onderwerp || '')}</span></div><span class="binnen"></span><div class="vraag">${esc(v.v)}</div><div class="balk"><i></i></div><div class="antwoorden">${v.a.map((a, i) => `<div class="qa" style="background:${QUIZ_ICONEN[i][1]};visibility:${o.verberg ? 'hidden' : 'visible'}">${icoon(QUIZ_ICONEN[i][0])}<span>${esc(a)}</span><em></em></div>`).join('')}</div></div>`)); return k; }

  // ---------------------------------------------------------------- vakken voor gedeeld scherm
  vakken(spelers, kols) { const V = $('vakken'); V.innerHTML = ''; if (!spelers) return []; const n = spelers.length, kol = kols || (n <= 1 ? 1 : n <= 4 ? 2 : 3), rij = Math.ceil(n / kol); return spelers.map((s, i) => { const r = Math.floor(i / kol), inRij = r === rij - 1 ? n - r * kol : kol, w = 100 / inRij, h = 100 / rij, x = (i - r * kol) * w, y = r * h; const d = el(`<div class="vakrand" style="--k:${s.kleur};left:${x}%;top:${y}%;width:${w}%;height:${h}%"><b>${esc(s.naam)}</b><span>0</span></div>`); V.append(d); return { el: d, x: x / 100, y: y / 100, w: w / 100, h: h / 100, score: (t) => { const q = d.querySelector('span'); if (q.textContent !== String(t)) q.textContent = t; }, plus: (t, px, py, min) => { const p = el(`<div class="plus ${min ? 'min' : ''}" style="left:${px * 100}%;top:${py * 100}%">${esc(t)}</div>`); d.append(p); setTimeout(() => p.remove(), 1100); } }; }); }

  // naam boven een poppetje: labels volgen een 3D-punt
  label(tekst, k, klas = '') { const d = el(`<div class="naamlabel ${klas}" style="--k:${k}">${esc(tekst)}</div>`); $('vakken').append(d); return d; }
  zetLabel(d) { const t = `translate(${Math.round(d._x)}px, ${Math.round(d._y + (d._dy || 0))}px)`; if (t !== d._tr) { d._tr = t; d.style.transform = t; } }   // alleen verschuiven: de browser hoeft de pagina niet opnieuw in te delen
  volgLabel(d, punt, camera) { const v = _v.copy(punt).project(camera), zien = v.z < 1 && Math.abs(v.x) < 1.15 && Math.abs(v.y) < 1.15; d.style.display = zien ? '' : 'none'; d._zien = zien; this.labels.add(d); if (zien) { const t = d.textContent; if (d._t !== t) { d._t = t; d._b = 0; } if (!d._b) { d._b = d.offsetWidth; d._h = d.offsetHeight; } const m = d._b / 2 / innerWidth * 100 + 0.8, h = d._h / innerHeight * 100 + 0.8; const x = klem((v.x + 1) * 50, m, 100 - m), y = Math.max((1 - v.y) * 50, h); d._x = x * innerWidth / 100; d._y = y * innerHeight / 100; this.zetLabel(d); } }
  // Staan spelers dicht op elkaar, dan schuiven hun namen boven elkaar in plaats van over elkaar heen.
  losOp(dt) {
    const l = []; for (const d of this.labels) { if (!d.isConnected) { this.labels.delete(d); continue; } if (d._zien) l.push(d); else if (d._dy) d._dy = 0; } if (l.length < 2 && !l.some((d) => d._dy)) return;
    l.sort((a, b) => b._y - a._y || (a._x - b._x)); const klaar = []; for (const d of l) { let y = d._y; const hoog = d._h * 0.92, max = d._y - Math.min(d._h * 3.2, d._y - d._h); for (let r = 0; r < 6; r++) { const q = klaar.find((k) => Math.abs(k.x - d._x) < (k.b + d._b) / 2 - 2 && y > k.y - k.h && y - hoog < k.y); if (!q) break; y = q.y - q.h; if (y < max) { y = d._y; break; } } klaar.push({ x: d._x, y, b: d._b, h: hoog }); d._doel = y - d._y; }
    for (const d of l) { const v = d._dy || 0, n = v + (d._doel - v) * Math.min(1, dt * 11); if (Math.abs(n - v) > 0.15 || (d._dy && !d._doel)) { d._dy = Math.abs(n) < 0.3 ? 0 : n; this.zetLabel(d); } }
  }

  // het hele beeld even zwart, voor de overgang van een filmpje naar het spel
  async zwart(aan) { document.body.classList.toggle('zwart', aan); await this.klok.wacht(0.35); }
  // ---------------------------------------------------------------- slotshow
  donker(f) { const z = $('donker'); z.style.opacity = f; z.hidden = f <= 0; }
  async uitDonker(duur = 0.5) { await this.klok.beweeg(duur, (f) => this.donker(1 - f)); this.donker(0); }
  weg_(d) { d.classList.add('uit'); setTimeout(() => { if (d.classList.contains('uit')) d.hidden = true; }, 420); }
  slotTitel(W) {
    const d = $('slottitel'); if (!W) { this.weg_(d); return; } const n = W.map((e) => e.s.naam), wie = n.length > 1 ? `${n.slice(0, -1).join(', ')} en ${n.at(-1)}` : n[0]; d.className = ''; d.hidden = false;
    d.innerHTML = `${icoon('kroon')}<small>${n.length > 1 ? 'De winnaars van NoWe Party!' : 'De winnaar van NoWe Party!'}</small><h1>${esc(wie)}</h1><p>${W[0].punten} punten</p>`; this.pas([d.querySelector('h1')]);
  }
  // Eindstand: rij = [{ s, nr, punten, bonus }]
  stand(rij) { return `<ol class="stand${rij.length > 9 ? ' klein mini' : rij.length > 7 ? ' klein' : ''}">${rij.map((e, i) => `<li class="${e.nr === 1 ? 'eerste' : ''}" style="--k:${e.s.kleur};--i:${i}"><b>${e.nr}</b><img alt="" src="${portret(e.s)}"><span>${esc(e.s.naam)}</span><em>${e.punten}</em>${e.bonus ? `<small>+${e.bonus} bonus</small>` : ''}</li>`).join('')}</ol>`; }
  slotStand(rij) { const d = $('slotstand'); if (!rij) { this.weg_(d); return; } d.className = ''; d.hidden = false; d.innerHTML = `<h2>Eindstand</h2>${this.stand(rij)}`; this.pas(d.querySelectorAll('li span')); }

  // ---------------------------------------------------------------- overgang met het rode gordijn
  async gordijn(wissel, { stil = false } = {}) { const g = $('gordijn'); g.classList.remove('direct'); g.classList.add('zicht'); void g.offsetWidth; g.classList.add('dicht'); if (!stil) geluid.fx('gordijn'); await this.klok.wacht(1.15); await wissel?.(); await this.klok.wacht(0.35); const M = this.motor; if (M) await this.klok.tot(() => M.handmatig || !M.tekenen || M.getekend > 2, 4); g.classList.remove('dicht'); geluid.fx('gordijn'); this.klok.wacht(0.8).then(() => { if (!g.classList.contains('dicht')) g.classList.remove('zicht'); }); await this.klok.wacht(0.45); }
  flits(sterk = 0.85) { $('flits').animate([{ opacity: sterk }, { opacity: 0.1, offset: 0.15 }, { opacity: sterk * 0.7, offset: 0.25 }, { opacity: 0 }], { duration: 650 }); }
  alles_weg() { this.kaarten(null); this.bannerWeg(); this.tijd(null); this.midden(null); $('vakken').innerHTML = ''; $('dialoog').hidden = true; }
}
export const ui = new UI();
