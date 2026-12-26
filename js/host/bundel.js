// Losse stukken decor met hetzelfde materiaal gaan in één tekenopdracht naar de videokaart. Dat scheelt op het bord honderden opdrachten per beeld.
// De losse meshes blijven bestaan en zijn nog steeds de baas: hun plek en zichtbaarheid worden elk beeld overgenomen. Verandert er iets anders
// (een ander materiaal, een andere vorm), dan stapt dat stuk uit de bundel en tekent het weer zichzelf.
import { THREE, MAT, eigenMat } from '../gedeeld/hulp.js';

const VAN = new Map(), schaduw = new THREE.MeshDepthMaterial(), MAXP = 9000; schaduw.userData.gedeeld = true;   // MAXP: grotere stukken gaan los, daar valt niets te winnen
export const stofVoor = (m) => { let k = VAN.get(m); if (!k) { k = eigenMat(m); k.onBeforeCompile = m.onBeforeCompile; k.customProgramCacheKey = m.customProgramCacheKey; VAN.set(m, k); } return k; };
const soort = (g) => (g.index ? 'i' : '') + Object.keys(g.attributes).sort().map((n) => { const a = g.attributes[n]; return a.isInterleavedBufferAttribute ? '?' : n + a.itemSize + a.array.constructor.name + (a.normalized ? 'n' : ''); }).join();
const mag = (o) => {
  if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.isBatchedMesh || Array.isArray(o.material) || o.customDepthMaterial || o.onBeforeRender !== THREE.Mesh.prototype.onBeforeRender) return false;
  const m = o.material, g = o.geometry, p = g.attributes.position; return (m === MAT.mat || m === MAT.glans || m === MAT.metaal || m === MAT.gloei) && !o.morphTargetInfluences && !g.groups.length && g.drawRange.count === Infinity && p.count <= MAXP && p.version === 0 && o.matrixWorld.determinant() > 0;
};

export class Bundel {
  constructor(scene, min = 4) {
    this.scene = scene; this.l = []; this.b = []; scene.updateMatrixWorld(true); const groep = new Map();
    scene.traverse((o) => { if (!mag(o)) return; const k = [o.material.uuid, +o.castShadow, +o.receiveShadow, o.renderOrder, soort(o.geometry)].join('|'); if (k.includes('?')) return; const l = groep.get(k); if (l) l.push(o); else groep.set(k, [o]); });
    for (const l of groep.values()) {
      if (l.length < min) continue; const vormen = new Set(l.map((o) => o.geometry)); let p = 0, n = 0; for (const g of vormen) { p += g.attributes.position.count; n += g.index ? g.index.count : 0; }
      const o0 = l[0], b = new THREE.BatchedMesh(l.length, p, n || 1, stofVoor(o0.material)), nr = new Map(); for (const g of vormen) { nr.set(g, b.addGeometry(g)); g.dispose(); }   // op de videokaart staat hij nu in de bundel; is hij toch nog eens los nodig, dan gaat hij vanzelf opnieuw
      b.castShadow = o0.castShadow; b.receiveShadow = o0.receiveShadow; b.renderOrder = o0.renderOrder; b.customDepthMaterial = schaduw; b.frustumCulled = false; b.matrixAutoUpdate = false; b.userData.bundel = true;
      for (const o of l) { const id = b.addInstance(nr.get(o.geometry)); b.setMatrixAt(id, o.matrixWorld); this.l.push({ o, b, id, m: o.material, g: o.geometry, v: o.geometry.attributes.position.version, e: o.matrixWorld.elements.slice(), zicht: true, lagen: o.layers.mask }); o.layers.mask = 0; } this.b.push(b);
    }
    for (const b of this.b) scene.add(b); if (this.b.length) { const f = scene.onBeforeRender; scene.onBeforeRender = (...a) => { this.bij(); f.apply(scene, a); }; }
  }
  bij() {   // na het bijwerken van alle plekken, vlak voor het tekenen
    const S = this.scene, l = this.l;
    for (let i = 0; i < l.length; i++) {
      const x = l[i], o = x.o; if (o.material !== x.m || o.geometry !== x.g || x.g.attributes.position.version !== x.v || o.castShadow !== x.b.castShadow || o.renderOrder !== x.b.renderOrder) { x.b.deleteInstance(x.id); o.layers.mask = x.lagen; l.splice(i--, 1); continue; }
      let z = o.visible, q = o.parent; while (z && q !== S) { if (!q || !q.visible) z = false; else q = q.parent; } if (z !== x.zicht) { x.zicht = z; x.b.setVisibleAt(x.id, z); } if (!z) continue;
      const a = o.matrixWorld.elements, e = x.e; for (let k = 0; k < 16; k++) if (a[k] !== e[k]) { for (; k < 16; k++) e[k] = a[k]; x.b.setMatrixAt(x.id, o.matrixWorld); break; }
    }
  }
}
