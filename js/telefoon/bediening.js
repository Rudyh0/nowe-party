// Bouwstenen voor de besturing: joystick, knoppen en trillen.
export const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export function tril(p = 12) { try { navigator.vibrate?.(p); } catch { /* iPhone kan dit niet */ } }

// Joystick. cb(x, y) met waarden van -1 tot 1 (y naar boven is positief). Verstuurt rustig (hooguit ~20x per seconde).
export function joystick(zone, cb, o = {}) {
  const basis = el(`<div class="stick ${o.lr ? 'lr' : ''}"><i></i></div>`), dop = basis.firstElementChild; zone.append(basis);
  let id = null, x = 0, y = 0, laatst = 0, wacht = null, vx = 0, vy = 0;
  const zend = () => { const nu = performance.now(); clearTimeout(wacht); if (nu - laatst < 48) { wacht = setTimeout(zend, 50 - (nu - laatst)); return; } if (x === vx && y === vy) return; laatst = nu; vx = x; vy = y; cb(x, y); };
  // Het midden van de joystick is waar je duim neerkomt: zo hoef je niet naar je telefoon te kijken.
  let mx = 0, my = 0;
  const zet = (e) => {
    const R = basis.offsetWidth / 2 * (o.lr ? 0.62 : 0.66); let a = (e.clientX - mx) / R, b = -(e.clientY - my) / R; if (o.lr) b = 0;
    const L = Math.hypot(a, b); if (L > 1) { a /= L; b /= L; } dop.style.transform = `translate(${a * R}px, ${-b * R}px)`;
    const D = 0.14, m = Math.min(1, L); if (m < D) { x = 0; y = 0; } else { const f = (m - D) / (1 - D) / (Math.hypot(a, b) || 1); x = Math.round(a * f * 50) / 50; y = Math.round(b * f * 50) / 50; } zend();
  };
  const los = (e) => { if (id === null || (e && e.pointerId !== id)) return; id = null; dop.style.transform = ''; basis.style.transform = ''; x = 0; y = 0; zend(); };
  zone.addEventListener('pointerdown', (e) => { if (id !== null) return; id = e.pointerId; try { zone.setPointerCapture(id); } catch { /* mag */ } e.preventDefault(); tril(8); const r = basis.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, dx = e.clientX - cx, dy = e.clientY - cy, L = Math.hypot(dx, dy), vrij = r.width * 0.16;
    // vlak naast het midden telt nog als midden; verder weg schuift de joystick naar je duim toe
    if (L > r.width / 2) { mx = e.clientX; my = e.clientY; basis.style.transform = `translate(${dx}px, ${dy}px)`; } else if (L < vrij) { mx = e.clientX; my = e.clientY; } else { mx = cx; my = cy; } zet(e); });
  zone.addEventListener('pointermove', (e) => { if (e.pointerId === id) zet(e); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) zone.addEventListener(n, los);
  return { stop() { clearTimeout(wacht); if (vx || vy) cb(0, 0); } };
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
