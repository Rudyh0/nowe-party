// Elk toneel krijgt zijn eigen omgevingslicht: één keer rondkijken vanaf het midden, en dat beeld gebruiken voor weerspiegelingen en zacht licht.
// Zo spiegelt een bal de rode loper en kleurt sneeuw mee met de avondlucht, in plaats van overal dezelfde lege kamer te weerkaatsen.
import { THREE, MAT } from '../gedeeld/hulp.js';

const LAMPEN = [[0.7, 5.2, 0.7, 2.6, 1.7, 26], [-4.2, 3.0, 2.6, 1.0, 1.9, 15], [4.4, 2.6, 1.4, 0.9, 1.9, 13], [-1.6, 2.8, -4.4, 1.9, 0.9, 9], [2.0, 2.2, 4.8, 1.7, 0.9, 11]];   // x, y, z, breed, hoog, fel: zachte studiolampen, voor de glimlichtjes
let rond = null, maker = null, ruimte = null;
const HELDER = 1.0;   // zo licht was de oude omgeving gemiddeld; daarop stemmen we af, zodat een toneel niet ineens donkerder of feller wordt

export function eigenOmgeving(r, toneel, sterk) {
  const s = toneel.scene, N = 96; maker ??= new THREE.PMREMGenerator(r); rond ??= new THREE.CubeCamera(0.1, 260, new THREE.WebGLCubeRenderTarget(N, { type: THREE.HalfFloatType, generateMipmaps: false }));
  s.updateMatrixWorld(true); const weg = []; s.traverse((n) => { if (n.visible && (n.userData.levend || n.userData.geenSpiegel || n.isPoints || n.isSprite || n.isLine)) { weg.push(n); n.visible = false; } });
  const q = toneel.spiegelPunt || [toneel.kijk.x, toneel.kijk.y + 1.4, toneel.kijk.z], fel = MAT.gloei.color, auto = r.shadowMap.autoUpdate; rond.position.set(...q); fel.setScalar(2.4); rond.update(r, s); fel.setScalar(1); r.shadowMap.autoUpdate = auto; for (const n of weg) n.visible = true;
  // Hoe licht is het hier gemiddeld? Boven telt zwaarder dan onder, want daar komt het meeste licht vandaan.
  let som = 0, w = 0; const buf = new Uint16Array(N * N * 4); for (let f = 0; f < 6; f++) { r.readRenderTargetPixels(rond.renderTarget, 0, 0, N, N, buf, f); const g = f === 2 ? 1.6 : f === 3 ? 0.6 : 1; for (let i = 0; i < buf.length; i += 52) { const k = THREE.DataUtils.fromHalfFloat; som += g * Math.min(4, k(buf[i]) * 0.3 + k(buf[i + 1]) * 0.55 + k(buf[i + 2]) * 0.15); w += g; } }
  const licht = som / w; if (!ruimte) { ruimte = new THREE.Scene(); for (const [x, y, z, b, h, f] of LAMPEN) { const m = new THREE.Mesh(new THREE.PlaneGeometry(b, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.96, 0.9).multiplyScalar(f), side: THREE.DoubleSide, toneMapped: false })); m.position.set(x, y, z); m.lookAt(0, 0, 0); ruimte.add(m); } }
  ruimte.background = rond.renderTarget.texture; ruimte.backgroundIntensity = Math.max(0.5, Math.min(6, 0.42 / Math.max(0.03, licht))); const uit = maker.fromScene(ruimte, 0.02, 0.1, 100); s.environment = uit.texture; s.environmentIntensity = sterk * HELDER; toneel._omgeving = uit; toneel._helder = licht; return uit;
}
