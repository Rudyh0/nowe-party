// Een 3D-kaart van alles wat in de weg kan staan. Hiermee vinden Eppo en Douwe altijd een vrije plek, en houdt de camera vrij zicht.
import { THREE } from '../gedeeld/hulp.js';

const CEL = 0.3, DY = 0.35, Y0 = -0.6;
export class Ruimte {
  constructor(x0 = -40, z0 = -30, b = 80, d = 62) { this.x0 = x0; this.z0 = z0; this.nx = Math.ceil(b / CEL); this.nz = Math.ceil(d / CEL); this.a = new Uint32Array(this.nx * this.nz); this.h = new Uint32Array(this.nx * this.nz); }   // a: hoogte 0-31, h: hoogte 32-63
  punt(x, y, z) { const i = Math.floor((x - this.x0) / CEL), k = Math.floor((z - this.z0) / CEL), j = Math.floor((y - Y0) / DY); if (i < 0 || k < 0 || i >= this.nx || k >= this.nz || j < 0 || j > 63) return; const n = k * this.nx + i; if (j < 32) this.a[n] |= 1 << j; else this.h[n] |= 1 << (j - 32); }
  vol(x, y, z) { const i = Math.floor((x - this.x0) / CEL), k = Math.floor((z - this.z0) / CEL), j = Math.floor((y - Y0) / DY); if (i < 0 || k < 0 || i >= this.nx || k >= this.nz || j < 0 || j > 63) return false; const n = k * this.nx + i; return j < 32 ? !!(this.a[n] & (1 << j)) : !!(this.h[n] & (1 << (j - 32))); }
  zuil(x, z, r, y0, y1) { for (let a = -r; a <= r; a += CEL * 0.8) for (let c = -r; c <= r; c += CEL * 0.8) if (a * a + c * c <= r * r) for (let y = y0; y <= y1; y += DY * 0.8) this.punt(x + a, y, z + c); }
  leg(wortel) {   // alle vaste onderdelen van een scène op de kaart zetten
    wortel.updateMatrixWorld(true); const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(); const loop = (o) => {
      if (!o.visible || o.userData.beweegt || o.userData.vrij) return; if (o.userData.zwaai) { o.getWorldPosition(A); this.zuil(A.x, A.z, o.userData.zwaai, A.y, A.y + 3.4); } if (o.isMesh && !o.isInstancedMesh && !o.material.isShaderMaterial && !o.userData.vloer) { const g = o.geometry, P = g.attributes.position, I = g.index, n = I ? I.count : P.count, M = o.matrixWorld; for (let t = 0; t < n; t += 3) { A.fromBufferAttribute(P, I ? I.getX(t) : t).applyMatrix4(M); B.fromBufferAttribute(P, I ? I.getX(t + 1) : t + 1).applyMatrix4(M); C.fromBufferAttribute(P, I ? I.getX(t + 2) : t + 2).applyMatrix4(M); this.driehoek(A, B, C); } } for (const k of o.children) loop(k); }; loop(wortel); return this;
  }
  driehoek(A, B, C) {
    const m = Math.max(Math.abs(A.x - B.x), Math.abs(A.y - B.y), Math.abs(A.z - B.z), Math.abs(A.x - C.x), Math.abs(A.y - C.y), Math.abs(A.z - C.z), Math.abs(B.x - C.x), Math.abs(B.y - C.y), Math.abs(B.z - C.z)); if (m > 45) return; const n = Math.max(1, Math.ceil(m / (CEL * 0.95)));
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) { const u = i / n, v = j / n, w = 1 - u - v; this.punt(A.x * w + B.x * u + C.x * v, A.y * w + B.y * u + C.y * v, A.z * w + B.z * u + C.z * v); }
  }
  bezet(x, z, r, y0, y1) { let n = 0; for (let a = -r; a <= r; a += CEL) for (let c = -r; c <= r; c += CEL) if (a * a + c * c <= r * r) for (let y = y0; y <= y1; y += DY) if (this.vol(x + a, y, z + c)) n++; return n; }
  // Hoeveel staat er tussen de camera en dit punt?
  tussen(cam, doel, vrij = 1.0) { const dx = doel.x - cam.x, dy = doel.y - cam.y, dz = doel.z - cam.z, L = Math.hypot(dx, dy, dz); let n = 0; for (let s = 0.4; s < L - vrij; s += 0.22) if (this.vol(cam.x + dx * s / L, cam.y + dy * s / L, cam.z + dz * s / L)) n++; return n; }
}
