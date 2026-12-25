// Rondlopen in een arena: gedeeld door ballonnen prikken en de ring.
import { THREE, klem, hoekVerschil, ui, V } from './basis.js';
export * from './basis.js';

export function pompe(q) { const s = new THREE.Shape(); s.moveTo(0, -q); s.bezierCurveTo(-0.57 * q, -0.63 * q, -0.95 * q, -0.13 * q, -0.88 * q, 0.38 * q); s.bezierCurveTo(-0.8 * q, 0.95 * q, -0.18 * q, 0.98 * q, 0, 0.42 * q); s.bezierCurveTo(0.18 * q, 0.98 * q, 0.8 * q, 0.95 * q, 0.88 * q, 0.38 * q); s.bezierCurveTo(0.95 * q, -0.13 * q, 0.57 * q, -0.63 * q, 0, -q); return s; }

export function loopArena(G, dt, snel, grens, o = {}) {
  for (const w of G.w) {
    if (w.uit) continue; const p = w.p.obj.position, j = G.loopt && w.sul <= 0 ? w.s.joy : { x: 0, y: 0 }, L = Math.hypot(j.x, j.y), was = w.sul > 0; w.sul -= dt; if (was && w.sul <= 0 && w.p.pose === 'tol') w.p.zet('staan'); const f = 1 - Math.exp(-dt * (w.glij > 0 ? o.glij ?? 1.4 : o.grip ?? 9)); w.glij = (w.glij || 0) - dt;
    w.v.x += (j.x * snel - w.v.x) * f; w.v.z += (-j.y * snel - w.v.z) * f; p.x += w.v.x * dt; p.z += w.v.z * dt; grens(p, w); if (L > 0.1) w.p.obj.rotation.y += hoekVerschil(w.p.obj.rotation.y, Math.atan2(j.x, -j.y)) * (1 - Math.exp(-dt * 14));
    w.vy -= 24 * dt; w.h += w.vy * dt; if (w.h <= 0 && !w.valt) { if (w.vy < -5) G.fx('land', { min: 0.1 }); w.h = 0; w.vy = 0; } p.y = 0.03 + w.h; w.p.snelheid = Math.hypot(w.v.x, w.v.z) / 3.8; if (w.sul <= 0 && !w.pose) w.p.zet(w.h > 0.08 ? 'spring' : 'staan'); w.p.update(dt); if (w.lab) ui.volgLabel(w.lab, V(p.x, p.y + 3.2, p.z), G.camera);
  }
  for (let i = 0; i < G.w.length; i++) for (let k = i + 1; k < G.w.length; k++) { const a = G.w[i], b = G.w[k]; if (a.uit || b.uit || a.valt || b.valt) continue; const A = a.p.obj.position, B = b.p.obj.position, dx = B.x - A.x, dz = B.z - A.z, d = Math.hypot(dx, dz) || 0.01, R = o.r ?? 1.0; if (d < R && Math.abs(A.y - B.y) < 1.6) { const q = (R - d) / 2; A.x -= dx / d * q; A.z -= dz / d * q; B.x += dx / d * q; B.z += dz / d * q; const rv = (a.v.x - b.v.x) * dx / d + (a.v.z - b.v.z) * dz / d; if (rv > 1.2) { const k = Math.min(1, rv * dt * 1.6); a.p.stoot(-dx / d, -dz / d, k); b.p.stoot(dx / d, dz / d, k); } o.bots?.(a, b, dx / d, dz / d); } }
}
export { klem };
