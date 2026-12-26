// Elk toneel krijgt zijn eigen omgevingslicht: één keer rondkijken vanaf het midden, en dat beeld gebruiken voor weerspiegelingen en zacht licht.
// Zo spiegelt een bal de rode loper en kleurt sneeuw mee met de avondlucht, in plaats van overal dezelfde lege kamer te weerkaatsen.
// Dit gebeurt helemaal op de videokaart: de processor hoeft nergens op te wachten. Speel je hetzelfde spel nog eens, dan staat het licht al klaar.
import { THREE, MAT } from '../gedeeld/hulp.js';

const LAMPEN = [[0.7, 5.2, 0.7, 2.6, 1.7, 26], [-4.2, 3.0, 2.6, 1.0, 1.9, 15], [4.4, 2.6, 1.4, 0.9, 1.9, 13], [-1.6, 2.8, -4.4, 1.9, 0.9, 9], [2.0, 2.2, 4.8, 1.7, 0.9, 11]];   // x, y, z, breed, hoog, fel: zachte studiolampen, voor de glimlichtjes
let rond = null, maker = null, ruimte = null; const klaar = new Map(), MAX = 16;   // klaar: per soort toneel het licht van de vorige keer

// De wanden van de kamer tonen wat er rondom te zien was. Hoe licht is het daar gemiddeld? Boven telt zwaarder dan onder, want daar komt het meeste licht vandaan.
// Daarop stemmen we af, zodat een toneel niet ineens donkerder of feller wordt.
// De foto van rondom is met dezelfde shaders gemaakt als het gewone beeld, dus met schermkleuren: `licht` rekent dat terug naar echt licht. Zo zijn er geen extra shaders nodig.
const LICHT = `vec3 licht(vec3 c){ vec3 v = mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); float m = max(0.0, min(v.r, min(v.g, v.b))), p = max(v.r, max(v.g, v.b)); if (p > 0.76 && p < 0.99) v *= (0.0576 / (1.0 - p) + 0.52) / p; return v + (m < 0.04 ? sqrt(m / 6.25) - m : 0.04); }`;
const wanden = (beeld) => new THREE.Mesh(new THREE.BoxGeometry(60, 60, 60), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, toneMapped: false, uniforms: { beeld: { value: beeld } }, vertexShader: `varying vec3 vR; varying float vF; uniform samplerCube beeld; ${LICHT}
void main(){ vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); float som = 0.0, w = 0.0; for (int f = 0; f < 6; f++) { float g = f == 2 ? 1.6 : f == 3 ? 0.6 : 1.0; for (int j = 0; j < 12; j++) for (int i = 0; i < 12; i++) { vec2 u = (vec2(float(i), float(j)) + 0.5) / 6.0 - 1.0; vec3 r = f == 0 ? vec3(1.0, u) : f == 1 ? vec3(-1.0, u) : f == 2 ? vec3(u.x, 1.0, u.y) : f == 3 ? vec3(u.x, -1.0, u.y) : f == 4 ? vec3(u, 1.0) : vec3(u, -1.0); som += g * min(4.0, dot(licht(textureLod(beeld, r, 0.0).rgb), vec3(0.3, 0.55, 0.15))); w += g; } } vF = clamp(0.42 / max(0.03, som / w), 0.5, 6.0); }`,
  fragmentShader: `varying vec3 vR; varying float vF; uniform samplerCube beeld; ${LICHT}
void main(){ gl_FragColor = vec4(licht(textureLod(beeld, vR, 0.0).rgb) * vF, 1.0); }` }));

export function eigenOmgeving(r, toneel, sterk) {
  const s = toneel.scene, sleutel = `${(toneel.spelers || []).length}|${toneel.spiegelPunt || ''}|${toneel.omgevingKenmerk || ''}`, eigen = klaar.get(toneel.constructor), al = eigen?.get(sleutel); s.environmentIntensity = sterk;
  if (al) { klaar.delete(toneel.constructor); klaar.set(toneel.constructor, eigen); s.environment = al.texture; return; }
  const N = 96; maker ??= new THREE.PMREMGenerator(r); if (!rond) { rond = new THREE.CubeCamera(0.1, 260, new THREE.WebGLCubeRenderTarget(N, { type: THREE.HalfFloatType, generateMipmaps: false, colorSpace: THREE.SRGBColorSpace })); rond.renderTarget.isXRRenderTarget = true; }
  s.updateMatrixWorld(true); const weg = []; s.traverse((n) => { if (n.visible && (n.userData.levend || n.userData.geenSpiegel || n.userData.contact || n.isPoints || n.isSprite || n.isLine)) { weg.push(n); n.visible = false; } });
  const q = toneel.spiegelPunt || [toneel.kijk.x, toneel.kijk.y + 1.4, toneel.kijk.z], fel = MAT.gloei.color, auto = r.shadowMap.autoUpdate; rond.position.set(...q); fel.setScalar(2.4); rond.update(r, s); fel.setScalar(1); r.shadowMap.autoUpdate = auto; for (const n of weg) n.visible = true;
  if (!ruimte) { ruimte = new THREE.Scene(); for (const [x, y, z, b, h, f] of LAMPEN) { const m = new THREE.Mesh(new THREE.PlaneGeometry(b, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.96, 0.9).multiplyScalar(f), side: THREE.DoubleSide, toneMapped: false })); m.position.set(x, y, z); m.lookAt(0, 0, 0); ruimte.add(m); } const w = wanden(rond.renderTarget.texture); w.renderOrder = -1; ruimte.add(w); }
  const uit = maker.fromScene(ruimte, 0.02, 0.1, 100); s.environment = uit.texture; (eigen || klaar.set(toneel.constructor, new Map()).get(toneel.constructor)).set(sleutel, uit);
  let n = 0; for (const l of klaar.values()) n += l.size; for (const [k, l] of klaar) { if (n <= MAX) break; if (k === toneel.constructor) continue; for (const t of l.values()) { t.dispose(); n--; } klaar.delete(k); }
}
