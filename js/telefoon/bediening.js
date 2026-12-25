// Bouwstenen voor de besturing: joystick, knoppen en trillen.
export const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export function tril(p = 12) { try { navigator.vibrate?.(p); } catch { /* iPhone kan dit niet */ } }

// Hoe vaak een stand de deur uit gaat (in ms ertussen). Rechtstreeks mag dat elke beweging, langs de server wat rustiger.
export const tempo = { ms: 22 };
export const RUW = 'onpointerrawupdate' in window ? 'pointerrawupdate' : 'pointermove';   // Chrome geeft bewegingen dan door zodra ze er zijn, in plaats van één keer per beeldje

// Joystick. cb(x, y) met waarden van -1 tot 1 (y naar boven is positief).
// - het midden komt onder je duim te liggen en schuift mee als je te ver gaat, dus omkeren werkt meteen
// - beginnen, stoppen en omkeren gaat direct de deur uit, daartussen zo vaak als de verbinding aankan (zie tempo)
// - zolang je hem vasthoudt wordt de stand herhaald, zodat hij ook werkt als er net een nieuw spel begint
export function joystick(zone, cb, o = {}) {
  const basis = el(`<div class="stick ${o.lr ? 'lr' : ''}"><i></i></div>`), dop = basis.firstElementChild; zone.append(basis);
  let id = null, x = 0, y = 0, vx = 0, vy = 0, laatst = 0, wacht = null, herhaal = null, R = 60, mx = 0, my = 0, cx = 0, cy = 0, ex = 0, ey = 0, teken = 0;
  const stuur = () => { clearTimeout(wacht); wacht = null; laatst = performance.now(); vx = x; vy = y; cb(x, y); };
  const zend = () => {
    if (x === vx && y === vy) return; const nu = performance.now(), om = (!x && !y) || (!vx && !vy) || x * vx + y * vy < 0;
    if (om || nu - laatst >= tempo.ms) stuur(); else if (!wacht) wacht = setTimeout(() => { if (x !== vx || y !== vy) stuur(); else wacht = null; }, tempo.ms - (nu - laatst));
  };
  const beeld = () => { teken = 0; if (id === null) { dop.style.transform = basis.style.transform = ''; return; } let a = ex - mx, b = ey - my; if (o.lr) b = 0; dop.style.transform = `translate3d(${a}px, ${b}px, 0)`; basis.style.transform = `translate3d(${mx - cx}px, ${my - cy}px, 0)`; };
  const zet = (e) => {
    ex = e.clientX; ey = e.clientY; let a = ex - mx, b = o.lr ? 0 : ey - my, L = Math.hypot(a, b);
    if (L > R) { const f = (L - R) / L; mx += a * f; if (!o.lr) my += b * f; a -= a * f; b -= b * f; L = R; }   // midden komt achter je duim aan
    const D = R * 0.1, V = R * 0.9; if (L < D) { x = 0; y = 0; } else { let f = Math.min(1, (L - D) / (V - D)); f = f * (0.65 + 0.35 * f); x = Math.round(a / L * f * 100) / 100; y = Math.round(-b / L * f * 100) / 100; if (o.lr) y = 0; }
    zend(); if (!teken) teken = requestAnimationFrame(beeld);
  };
  const los = (e) => { if (id === null || (e && e.pointerId !== id)) return; id = null; clearInterval(herhaal); basis.classList.remove('in'); x = 0; y = 0; zend(); if (!teken) teken = requestAnimationFrame(beeld); };
  zone.addEventListener('pointerdown', (e) => {
    if (id !== null) return; id = e.pointerId; try { zone.setPointerCapture(id); } catch { /* mag */ } e.preventDefault(); tril(8); basis.style.transform = ''; const r = basis.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; R = r.width / 2 * (o.lr ? 0.56 : 0.6);
    // dicht bij het midden of ernaast: het midden springt naar je duim. Raak je bewust de rand, dan telt dat meteen als richting.
    const L = Math.hypot(e.clientX - cx, o.lr ? 0 : e.clientY - cy); if (L > r.width * 0.2 && L < r.width / 2) { mx = cx; my = o.lr ? e.clientY : cy; } else { mx = e.clientX; my = e.clientY; }
    if (o.lr) cy = my; basis.classList.add('in'); zet(e); clearInterval(herhaal); herhaal = setInterval(() => { if (id !== null && (x || y)) stuur(); }, 180);
  });
  zone.addEventListener(RUW, (e) => { if (e.pointerId === id) zet(e); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) zone.addEventListener(n, los);
  zone.addEventListener('touchstart', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });   // geen terugveeg of vergrootglas op de iPhone
  const weg = () => los(); addEventListener('blur', weg); return { stop() { removeEventListener('blur', weg); id = null; clearTimeout(wacht); clearInterval(herhaal); cancelAnimationFrame(teken); if (vx || vy) cb(0, 0); } };
}

// Knop die indrukken en loslaten doorgeeft.
export function knop(b, neer, op) {
  let id = null;
  b.addEventListener('pointerdown', (e) => { if (id !== null) return; id = e.pointerId; try { b.setPointerCapture(id); } catch { /* mag */ } e.preventDefault(); b.classList.add('in'); tril(14); neer?.(); });
  const los = (e) => { if (id === null || e.pointerId !== id) return; id = null; b.classList.remove('in'); op?.(); };
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, los);
  // Toetsenbord en schermlezers sturen alleen een klik.
  b.addEventListener('click', (e) => { if (e.detail === 0) { neer?.(); setTimeout(() => op?.(), 60); } });
  return b;
}

// Vegen: geeft bij loslaten { hoek, kracht } door. hoek 0 = recht omhoog, positief = naar rechts.
export function veeg(zone, ding, cb) {
  let id = null, sp = [], x0 = 0, y0 = 0; const zet = (dx, dy) => { ding.style.transform = `translate(${dx}px, ${dy}px)`; };
  zone.addEventListener('pointerdown', (e) => { if (id !== null || zone.dataset.uit) return; id = e.pointerId; try { zone.setPointerCapture(id); } catch { /* mag */ } e.preventDefault(); x0 = e.clientX; y0 = e.clientY; sp = [[e.clientX, e.clientY, e.timeStamp]]; tril(8); });
  zone.addEventListener('pointermove', (e) => { if (e.pointerId !== id) return; sp.push([e.clientX, e.clientY, e.timeStamp]); if (sp.length > 12) sp.shift(); zet(e.clientX - x0, e.clientY - y0); });
  const los = (e) => {
    if (e.pointerId !== id) return; id = null; const eind = sp[sp.length - 1]; const begin = sp.find((p) => eind[2] - p[2] < 130) || sp[0]; const dx = eind[0] - begin[0], dy = begin[1] - eind[1], dt = Math.max(16, eind[2] - begin[2]);
    const snel = Math.hypot(dx, dy) / dt / (zone.clientHeight / 420); if (e.type !== 'pointerup' || dy < 14 || snel < 0.25) { zet(0, 0); return; }
    ding.style.transition = 'transform .28s ease-in, opacity .28s'; zet(dx * 3, -zone.clientHeight); ding.style.opacity = 0; setTimeout(() => { ding.style.transition = 'none'; zet(0, 0); requestAnimationFrame(() => { ding.style.transition = 'opacity .2s'; ding.style.opacity = 1; }); }, 420);
    tril(20); cb({ hoek: Math.round(Math.atan2(dx, dy) * 1000) / 1000, kracht: Math.round(Math.min(1, snel / 2.6) * 1000) / 1000 });
  };
  for (const n of ['pointerup', 'pointercancel']) zone.addEventListener(n, los);
}
