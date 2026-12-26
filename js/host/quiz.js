// De quiz: drie vragen over één onderwerp, gepresenteerd door Eppo. Snel en goed antwoorden geeft de meeste punten.
import { THREE, bouw, KLEUR, Lampjes, kies, schud, heel, tint, TAU, bord as neon } from '../gedeeld/hulp.js';
import { basisLicht } from '../gedeeld/licht.js';
import { Poppetje } from '../gedeeld/poppetje.js';
import { icoon } from '../gedeeld/iconen.js';
import { Toneel } from './motor.js';
import { Eppo } from './figuren.js';
import { ui } from './ui.js';
import { geluid } from './geluid.js';
import { trek } from './teksten.js';
import { Sier } from './sier.js';

// Een trage verbinding mag geen punten kosten: de telefoon meet zelf hoe lang je erover deed. Dat scheelt hooguit een halve seconde.
const eerlijk = (t, ms) => (Number.isFinite(ms) && ms >= 0 ? Math.min(t, Math.max(ms / 1000, t - 0.5)) : t);
import { WAND, UV } from './stralen.js';
import { TvShow } from './ceremonie.js';
import * as D from './decor.js';

let vragen = null;
// Gestelde vragen worden onthouden, ook na het afsluiten: je krijgt ze pas weer als het onderwerp op is.
const gebruikt = (() => { try { const l = JSON.parse(localStorage.getItem('nowe-quiz') || '[]'); return new Set(Array.isArray(l) ? l : []); } catch { return new Set(); } })(), bewaar = () => { try { localStorage.setItem('nowe-quiz', JSON.stringify([...gebruikt])); } catch { /* mag */ } };
export async function laadVragen() { if (!vragen) { const d = await (await fetch('data/vragen.json')).json(); vragen = d.onderwerpen.filter((o) => o.naam && Array.isArray(o.vragen)).map((o) => ({ ...o, icoon: o.icoon || 'quiz', vragen: o.vragen.filter((v) => v.v && Array.isArray(v.a) && v.a.length === 4) })).filter((o) => o.vragen.length >= 3); } return vragen; }

const VLOER = `uniform float t; uniform vec3 a, b, c; varying vec2 vU;
void main(){ vec2 p = (vU - 0.5) * 2.0; float r = length(p), h = atan(p.y, p.x); if (r > 1.0) discard; float vak = floor(r * 7.0), s = floor((h / 6.28318 + 0.5) * 24.0); float aan = 0.5 + 0.5 * sin(vak * 1.3 - t * 2.6 + mod(s, 2.0) * 3.14159); vec3 k = mix(a * 0.55, b, aan); float l1 = smoothstep(0.02, 0.07, fract(r * 7.0)) * smoothstep(0.98, 0.93, fract(r * 7.0)); float hs = fract((h / 6.28318 + 0.5) * 24.0); float l2 = smoothstep(0.0, 0.04, hs) * smoothstep(1.0, 0.96, hs); k = mix(c * 0.9, k, l1 * mix(1.0, l2, smoothstep(0.1, 0.2, r))); k += c * exp(-r * 5.0) * 0.5;
 gl_FragColor = vec4(k * 0.8, 1.0);
 #include <colorspace_fragment>
}`;
const SFEER = { rust: ['#2a0a5e', '#7a1fd0', '#ffc53d'], vraag: ['#0a1f6b', '#1f6be0', '#8fe0ff'], goed: ['#064a34', '#17b36a', '#fff2a0'], fout: ['#4a0618', '#c21d36', '#ff9a5a'] };
export class Studio extends Toneel {
  constructor(spelers) {
    super({ fov: 34 }); this.spiegel = [{ y: 0.03, rond: [0, 1, 9.55], kracht: 0.55, ruw: 0.025 }]; this.contactVloer = [{ y: -0.47, vak: [-26, 26, -16, 16] }, { y: 0.01, vak: [-12, 12, -6.5, 11] }]; const s = this.scene, L = new Lampjes(), n = spelers.length; s.background = new THREE.Color('#12052a'); this.omgevingSterk = 0.4; basisLicht(s, { vanaf: [3, 12, 10], bereik: 14, zon: 1.9, hemel: 0.85, lucht: '#e6d4ff', grond: '#5a1a7a' });
    const K = () => new THREE.Color(), u = this.u = { t: { value: 0 }, stand: { value: 0 }, a: { value: K().set(SFEER.rust[0]) }, b: { value: K().set(SFEER.rust[1]) }, c: { value: K().set(SFEER.rust[2]) } }; this.doel = SFEER.rust.map((k) => new THREE.Color(k));
    const wand = new THREE.Mesh(new THREE.CylinderGeometry(19, 19, 16, 64, 1, true, Math.PI - 1.12, 2.24), new THREE.ShaderMaterial({ vertexShader: UV, fragmentShader: WAND, uniforms: u, side: THREE.BackSide, toneMapped: false })); wand.position.set(0, 7.6, 4); s.add(wand);
    const vloer = new THREE.Mesh(new THREE.CircleGeometry(9.6, 72), new THREE.ShaderMaterial({ vertexShader: UV, fragmentShader: VLOER, uniforms: u, toneMapped: false })); vloer.rotation.x = -Math.PI / 2; vloer.position.set(0, 0.03, 1); s.add(vloer);
    s.add(bouw((b) => {
      b.cil(40, 40, 0.1, '#1a0b38', { y: -0.52, seg: 40 }); b.cil(9.9, 10.5, 0.5, '#3a1470', { y: -0.24, z: 1, seg: 64, laag: 'glans' }); b.ring(9.75, 0.1, KLEUR.goud, { y: 0.03, z: 1, rx: Math.PI / 2, laag: 'metaal' });
      // showtrap met goudkleurige treden
      for (let i = 0; i < 6; i++) b.doos(7.4 - i * 0.42, 0.42 * (i + 1), 0.62, i % 2 ? '#6a1fb8' : '#4a148f', { y: 0.21 * (i + 1), z: -3.4 - i * 0.62, r: 0.04, laag: 'glans' }); for (let i = 0; i < 6; i++) b.doos(7.5 - i * 0.42, 0.06, 0.1, KLEUR.goud, { y: 0.42 * (i + 1), z: -3.1 - i * 0.62, r: 0.02, laag: 'metaal' });
      // lichtbrug met vakwerk
      for (const y of [8.7, 9.5]) for (const z of [-2.0, -1.2]) b.cil(0.07, 0.07, 19.2, '#b9c2d6', { y, z, rz: Math.PI / 2, laag: 'metaal' }); for (let i = 0; i < 22; i++) { const x = -9.5 + i * 0.864; b.tussen(new THREE.Vector3(x, 8.7, -1.2), new THREE.Vector3(x + 0.864, 9.5, -1.2), 0.035, '#b9c2d6', { laag: 'metaal', seg: 5 }); } for (const x of [-9.5, 9.5]) for (const z of [-2.0, -1.2]) b.cil(0.09, 0.09, 10, '#b9c2d6', { x, y: 4.6, z, laag: 'metaal' });
      // het bord hangt met twee kabels aan een buis van wand tot wand
      for (const y of [9.7, 10.2]) b.cil(0.08, 0.08, 21.2, '#b9c2d6', { y, z: -6.35, rz: Math.PI / 2, laag: 'metaal' }); for (let i = 0; i < 24; i++) { const x = -10.4 + i * 0.866; b.tussen(new THREE.Vector3(x, 9.7, -6.35), new THREE.Vector3(x + 0.866, 10.2, -6.35), 0.035, '#b9c2d6', { laag: 'metaal', seg: 5 }); } for (const x of [-2.3, 2.3]) { b.cil(0.045, 0.045, 1.6, '#b9c2d6', { x, y: 8.95, z: -6.3, laag: 'metaal' }); b.bol(0.12, KLEUR.goud, { x, y: 8.26, z: -6.28, laag: 'metaal' }); b.ring(0.13, 0.04, KLEUR.goud, { x, y: 9.7, z: -6.35, ry: Math.PI / 2, laag: 'metaal' }); }
      // gouden zuilen met sterren en gordijn aan de zijkant
      for (const k of [-1, 1]) { for (let i = 0; i < 5; i++) b.bol(0.95, i % 2 ? '#8a0d3a' : '#b3124a', { x: k * (15.2 + i * 0.75), y: 4.4, z: 3.8 + i * 0.5, sy: 5.8, sx: 0.75, sz: 0.75 }); b.cil(0.42, 0.5, 5.4, KLEUR.goud, { x: k * 7.4, y: 2.7, z: -4.2, laag: 'glans' }); b.bol(0.8, '#fff2b8', { x: k * 7.4, y: 5.9, z: -4.2, laag: 'gloei' }); b.ring(0.62, 0.1, KLEUR.goud, { x: k * 7.4, y: 5.2, z: -4.2, rx: Math.PI / 2, laag: 'metaal' }); }
    }));
    // drie neonbogen achter elkaar, die om de beurt oplichten
    this.bogen = [0, 1, 2].map((i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(5.0 + i * 1.25, 0.13, 10, 64, Math.PI), new THREE.MeshBasicMaterial({ color: '#fff', toneMapped: false })); m.position.set(0, 0.3, -7.4 - i * 0.7); s.add(m); return m; }); for (let i = 0; i < 3; i++) { const R = 5.0 + i * 1.25, k = 46 + i * 8; for (let j = 0; j <= k; j++) { const h = j / k * Math.PI; L.lamp(Math.cos(h) * (R + 0.1), 0.3 + Math.sin(h) * (R + 0.1), -7.34 - i * 0.7, j % 2 ? KLEUR.goud : '#ff7ac0', { soort: 'loop', snel: 1.5, fase: (j % 8) / 8, maat: 0.5, richt: [Math.cos(h), Math.sin(h), 0.4] }); } }
    const bord = neon('QUIZ!', { w: 760, h: 300, breed: 6.2, kleur: KLEUR.goud, achter: '#5a0c5e', rand: '#ff7ac0', y: 7.0, z: -6.2 }); s.add(bord); this.bord = bord; L.rand(6.5, 2.75, -6.1, 0.42, ['#fff2c0', '#ff7ac0'], { y: 7.0, soort: 'loop', snel: 1.8, maat: 0.6 }); L.ring(0, 0.1, 1, 9.75, 76, [KLEUR.goud, '#fff', '#ff7ac0'], { soort: 'loop', snel: 1.4, maat: 0.5 }); for (const y of [8.6, 9.6]) L.lijn([[-9.3, y, -1.1], [9.3, y, -1.1]], 0.6, [KLEUR.goud, '#8fe0ff'], { soort: 'twinkel', snel: 2, maat: 0.4 });
    // draaiende vraagtekens, discobal en bewegende spots
    this.vraag = [-1, 1].map((k) => { const g = new THREE.Group(); g.add(bouw((b) => { b.doos(1.5, 1.5, 1.5, k < 0 ? '#ff3d8a' : '#1fa3ff', { r: 0.2, laag: 'glans' }); b.doos(1.56, 0.16, 1.56, KLEUR.goud, { y: 0.55, r: 0.04, laag: 'metaal' }); b.doos(1.56, 0.16, 1.56, KLEUR.goud, { y: -0.55, r: 0.04, laag: 'metaal' }); })); for (let i = 0; i < 4; i++) { const q = neon('?', { w: 128, h: 128, breed: 1.25, maat: 116, achter: null, kleur: '#fff', gloed: false }); q.position.set(Math.sin(i * Math.PI / 2) * 0.79, 0, Math.cos(i * Math.PI / 2) * 0.79); q.rotation.y = i * Math.PI / 2; g.add(q); } g.position.set(k * 6.0, 3.2, -1.6); s.add(g); return g; });
    this.disco = new THREE.Mesh(new THREE.IcosahedronGeometry(0.75, 3), new THREE.MeshStandardMaterial({ color: '#f0e6ff', metalness: 0.95, roughness: 0.1, flatShading: true })); this.disco.position.set(0, 9.4, 0.2); s.add(this.disco); L.lamp(0, 9.4, 1, '#fff', { maat: 2, soort: 'twinkel', snel: 4 });
    const keg = new THREE.ConeGeometry(1.5, 13, 22, 1, true).translate(0, -6.5, 0); keg.computeBoundingBox(); this.spots = Array.from({ length: 8 }, (_, i) => { const m = new THREE.Mesh(keg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false, uniforms: { k: { value: new THREE.Color(['#ffc53d', '#ff5fb0', '#5fc8ff', '#b48aff'][i % 4]) }, st: { value: 0.3 } }, vertexShader: 'varying float vY; void main(){ vY = -position.y / 13.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'uniform vec3 k; uniform float st; varying float vY; void main(){ gl_FragColor = vec4(k * st * pow(1.0 - vY, 1.6), 1.0); }' })); m.position.set(-8.4 + i * 2.4, 8.9, -1.6); m.renderOrder = 5; s.add(m); return m; });
    s.add(bouw((b) => { for (let i = 0; i < 8; i++) { b.cil(0.24, 0.32, 0.5, '#1c1430', { x: -8.4 + i * 2.4, y: 8.65, z: -1.6, laag: 'glans' }); b.bol(0.22, '#fff8d8', { x: -8.4 + i * 2.4, y: 8.4, z: -1.6, laag: 'gloei', seg: 10 }); } }));
    this.sier = new Sier(s, L, 21).tribune({ x: -11.9, y: -0.4, z: -1.2, ry: 0.98, br: 7.4, rijen: 4, s: 1.1, kleur: '#6a1fb8' }).tribune({ x: 11.9, y: -0.4, z: -1.2, ry: -0.98, br: 7.4, rijen: 4, s: 1.1, kleur: '#b3124a' }).klaar();
    this.desks = spelers.map((q, i) => { const br = Math.min(2.1, 15 / n), x = (i - (n - 1) / 2) * br - 0.4, p = new Poppetje(q.pop, { geenFiets: true, ruimte: br }); p.obj.position.set(x, 0, 2.2); s.add(p.obj); const w = Math.min(1.5, br * 0.86), g = bouw((b) => { b.doos(w, 1.0, 0.6, q.kleur, { y: 0.5, r: 0.1, laag: 'glans' }); b.doos(w * 0.8, 0.5, 0.05, '#17062e', { y: 0.55, z: 0.3, r: 0.05, laag: 'glans' }); b.doos(Math.min(1.6, br * 0.92), 0.1, 0.75, KLEUR.goud, { y: 1.02, r: 0.04, laag: 'metaal' }); b.cil(0.13, 0.15, 0.1, KLEUR.rood, { y: 1.1, z: 0.05, laag: 'glans' }); }); g.position.set(x, 0, 2.95); s.add(g); for (let k = 0; k < 5; k++) L.lamp(x + (k / 4 - 0.5) * w * 0.86, 0.94, 3.28, KLEUR.goud, { soort: 'loop', snel: 1.6, fase: k / 5, maat: 0.28 }); const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), new THREE.MeshBasicMaterial({ color: '#3a2030' })); lamp.position.set(x, 0.55, 3.3); s.add(lamp); return { s: q, p, lamp, x }; });
    this.eppo = new Eppo(); this.eppo.obj.position.set((n - 1) / 2 * Math.min(2.1, 15 / n) + 2.1, 0.05, 2.3); this.eppo.obj.rotation.y = -0.35; this.eppo.obj.scale.setScalar(0.85); s.add(this.eppo.obj, L.maak()); const w = Math.max(5, n * Math.min(2.1, 15 / n) + 3.6); this.zetCamera([0.4, 4.6, 7.4 + w * 0.78], [0.4, 3.5 + w * 0.085, 0]); this.vonkT = 0;
  }
  zet(q, kleur) { const d = this.desks.find((x) => x.s === q); if (d) d.lamp.material.color.set(kleur); }
  alle(kleur) { for (const d of this.desks) d.lamp.material.color.set(kleur); }
  sfeer(naam) { this.nu = naam; this.doel = SFEER[naam].map((k) => new THREE.Color(k)); if (naam === 'goed') { this.sier.juich(3); this.vonkT = 1.6; this.schud = 0.08; } if (naam === 'fout') this.vonkT = 0; }
  update(dt) {
    const u = this.u, f = 1 - Math.exp(-dt * 3.5); u.t.value += dt * (this.nu === 'vraag' ? 1.25 : this.nu === 'goed' ? 2.2 : 1); u.a.value.lerp(this.doel[0], f); u.b.value.lerp(this.doel[1], f); u.c.value.lerp(this.doel[2], f);
    this.bogen.forEach((m, i) => { const q = 0.35 + 0.65 * Math.max(0, Math.sin(this.t * 3.2 - i * 1.1)) ** 2; m.material.color.copy(i % 2 ? u.c.value : u.b.value).multiplyScalar(0.5 + q * 1.3); }); this.vraag.forEach((g, i) => { g.rotation.y += dt * (i ? -0.9 : 0.9); g.rotation.z = Math.sin(this.t * 1.3 + i) * 0.12; g.position.y = 3.2 + Math.sin(this.t * 1.6 + i * 2) * 0.25; }); this.disco.rotation.y += dt * 0.9; this.bord.scale.setScalar(1 + Math.sin(this.t * 4) * 0.012);
    this.spots.forEach((m, i) => { m.rotation.z = Math.sin(this.t * 0.8 + i * 0.9) * 0.5; m.rotation.x = -0.35 + Math.cos(this.t * 0.6 + i * 1.7) * 0.28; m.material.uniforms.st.value = this.nu === 'vraag' ? 0.16 : 0.3 + 0.12 * Math.sin(this.t * 5 + i); });
    if (this.vonkT > 0) { this.vonkT -= dt; for (const x of [-8.4, -5.2, 5.2, 8.4]) this.deeltjes.spuit({ pos: new THREE.Vector3(x, 0.2, -1.8), soort: 'vonk', n: 3, kleur: ['#fff6cf', KLEUR.goud], snel: 2, op: 10, zwaar: 9, leven: 1.1, maat: 0.34 }); }
    this.sier.beweeg(dt); for (const d of this.desks) d.p.update(dt); this.eppo.update(dt); super.update(dt);
  }
}

export async function quizRonde(spel, s, vast) {
  const { klok, groep, motor, dia } = spel, alle = await laadVragen(); let St; await ui.gordijn(() => { ui.alles_weg(); ui.stripWeg(true); St = new Studio(spel.spelers); motor.zet(St); geluid.muziek('show'); geluid.sfeer(null); geluid.alvastBestand('reclame'); });
  // onderwerp kiezen
  let O = vast && alle.find((o) => o.naam === vast); if (!O) {
  let lijst = alle; if (lijst.length > 12) { const vers = schud(alle.filter((o) => !spel.vorigeOnderwerp.includes(o.naam))); lijst = [...vers, ...schud(alle.filter((o) => spel.vorigeOnderwerp.includes(o.naam)))].slice(0, 12); }
  groep.kijk(`${s.naam} kiest het onderwerp`, 'Hersens alvast warmdraaien.', 'quiz', s); const toon = ui.keuze(`${s.naam}, kies een onderwerp`, lijst.map((o) => ({ ic: o.icoon, naam: o.naam })), { klas: lijst.length > 8 ? 'klein mini' : lijst.length > 4 ? 'klein' : '', kolommen: 4 });
  const a = await groep.vraag(s, { s: 'keuze', titel: 'Kies een onderwerp', twee: true, opties: lijst.map((o) => ({ ic: o.icoon, naam: o.naam })) }, { tijd: 25, keur: (d) => lijst[d.i], bot: () => ({ i: heel(0, lijst.length - 1) }) }); toon(a.i); O = lijst[a.i]; spel.vorigeOnderwerp = [...spel.vorigeOnderwerp, O.naam].slice(-3); await klok.wacht(1.2); ui.kaarten(null); }
  await dia.zeg(St.eppo, trek('QUIZ_ONDERWERP', O.naam, spel.regels.denktijd), { gebaar: 'juich' });
  let v3 = schud(O.vragen.filter((v) => !gebruikt.has(v.v))); if (v3.length < 3) { O.vragen.forEach((v) => gebruikt.delete(v.v)); v3 = [...v3, ...schud(O.vragen.filter((v) => !v3.includes(v)))]; } v3 = v3.slice(0, 3); v3.forEach((v) => gebruikt.add(v.v)); bewaar(); const punten = new Map(spel.spelers.map((x) => [x, 0])), T = spel.regels.denktijd;
  for (let i = 0; i < 3; i++) {
    const volg = schud([0, 1, 2, 3]), v = { v: v3[i].v, a: volg.map((q) => v3[i].a[q]) }, juist = volg.indexOf(0), leden = spel.spelers.slice(); geluid.muziek('quiz'); St.sfeer('vraag'); St.alle('#3a2030'); groep.kijk(`Vraag ${i + 1}`, v.v, 'quiz'); let k = ui.quizbord(v, i + 1, 3, { onderwerp: O.naam, ic: O.icoon, verberg: true }); geluid.fx('whoosh'); await klok.wacht(1.4 + v.v.length * 0.028); k.querySelectorAll('.qa').forEach((q, j) => { klok.wacht(j * 0.12).then(() => { q.style.visibility = 'visible'; geluid.fx('kaart', { min: 0 }); }); }); await klok.wacht(0.5);
    const t0 = klok.t, balk = k.querySelector('.balk i'), antw = new Map(), tel = Array(4).fill(0); let klaar = false; const bl = klok.elk(() => { const f = Math.max(0, 1 - (klok.t - t0) / T); balk.style.transform = `scaleX(${f})`; const rest = Math.ceil(f * T); k.querySelector('.binnen').textContent = `${antw.size} van ${leden.length} binnen`; if (rest <= 5 && rest !== k._r) { k._r = rest; geluid.fx('tik'); } return klaar || f <= 0; });
    await Promise.all(leden.map(async (x) => { const r = await groep.vraag(x, { s: 'quiz', vraag: v.v, opties: v.a }, { soort: 'antw', tijd: T, keur: (d) => Number.isInteger(d.i) && d.i >= 0 && d.i < 4, denk: 2 + T * [0.3, 0.2, 0][groep.sterkte ?? 1], denkPlus: T * 0.5, bot: () => ({ i: x.auto && Math.random() < [0.26, 0.36, 0.55][groep.sterkte ?? 1] ? juist : x.auto ? heel(0, 3) : -1 }) }); const i2 = r.telaat && !x.auto ? -1 : r.i; antw.set(x, { i: i2, t: eerlijk(klok.t - t0, r.ms) }); if (i2 >= 0) { tel[i2]++; St.zet(x, KLEUR.goud); geluid.fx('klaar', { min: 0.08 }); const d = St.desks.find((q) => q.s === x); d?.p.emote('zwaai', 0.7); } })); klaar = true; await bl; await klok.wacht(0.25);
    // antwoord tonen
    geluid.muziek('show'); k.querySelectorAll('.qa').forEach((q, j) => { q.classList.add(j === juist ? 'goed' : 'fout'); q.querySelector('em').textContent = tel[j] || ''; }); let goed = 0; for (const [x, r] of antw) { const ok = r.i === juist, p = ok ? Math.round(500 + 500 * Math.max(0, 1 - r.t / T)) : 0; punten.set(x, punten.get(x) + p); if (ok) { goed++; x.stat.quizgoed++; } groep.bij(x, { juist, goed: ok, tekst: ok ? `Goed! +${p} punten` : r.i < 0 ? 'Te laat!' : 'Helaas, fout.' }); const d = St.desks.find((q) => q.s === x); if (d) { d.lamp.material.color.set(ok ? '#3fe07a' : '#ff3d4f'); d.p.zet(ok ? 'juich' : 'balen'); } } geluid.fx(goed ? 'goed' : 'fout'); if (goed) geluid.fx('applaus', { n: 30 }); St.eppo.doe(goed ? 'juich' : 'schud'); St.sfeer(goed ? 'goed' : 'fout'); await klok.wacht(2.8); for (const d of St.desks) d.p.zet('staan');
    if (i < 2) { const r = [...punten].sort((x, y) => y[1] - x[1]).slice(0, 5); let nr = 0; ui.ranglijst('Tussenstand', r.map(([x, p], j) => { if (!j || p !== r[j - 1][1]) nr = j + 1; return { s: x, nr, score: `${p} punten` }; })); geluid.fx('jingle'); await klok.wacht(2.3); }
  }
  St.sfeer('goed'); for (const d of St.desks) d.p.zet('staan'); const rijen = spel.prijzen([...punten].map(([x, p]) => ({ spelers: [x], score: p, tekst: `${p} punten`, niks: !p }))); // de uitzending: de winnaar op een ouderwetse tv bij RTV Zulthe, en dan de hele lijst
  const win = rijen.filter((r) => r.nr === 1 && !(r.winst === 0)).map((r) => r.s), tv = await uitzending(spel, St, win, win.length ? `${Math.max(...punten.values())} punten met ${O.naam}` : 'Niemand had een goed antwoord'); return { rijen, titel: `Quiz: ${O.naam}`, weg: () => { tv.weg(); St.weg(); } };
}
// De uitslag op tv bij RTV Zulthe, met de reclame erachteraan.
export async function uitzending({ klok, groep, motor }, St, win, tekst) {
  groep.kijk('Je bent op tv!', 'RTV Zulthe zendt de uitslag uit.', 'tv'); geluid.muziek('show'); const tv = new TvShow(klok, St, win, tekst); ui.alles_weg(); motor.zet(tv); await tv.speel(); groep.kijk('Reclame!', 'Even geduld, we zijn zo terug.', 'tv'); await tv.reclame(); return tv;
}
export { icoon, kies, tint, TAU, D };
