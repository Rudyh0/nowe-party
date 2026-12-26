// Snelpool: iedereen heeft bij All Round een eigen tafel. Pot de vijf gekleurde ballen en daarna de zwarte acht. Eerst richten, dan de kracht.
import { MiniSpel, V, THREE, doek, textuur, klem, tussen, TAU, Poppetje, bouw, ui, zacht, hoekVerschil } from './basis.js';
import { Tafel, HX, HZ, BR, BAL, NRS, KLEUREN, mik, stoot } from '../../gedeeld/pool.js';
import { Zaal, AKerkhof, TH } from './allround.js';

const P = Math.PI, NUL = new THREE.Matrix4().makeScale(0, 0, 0), UIT = 25, RX = HX + 0.72, RZ = HZ + 0.72, NAAST = 0.47;   // RX en RZ: het looppad om de tafel
function balplaat(nr) {
  const [k, st] = BAL[nr]; return textuur(doek(256, 128, (x) => { x.fillStyle = st ? '#fffdf4' : k; x.fillRect(0, 0, 256, 128); if (st) { x.fillStyle = k; x.fillRect(0, 34, 256, 60); } if (!nr) { x.fillStyle = '#ee2f3c'; for (const a of [64, 192]) { x.beginPath(); x.arc(a, 64, 6, 0, TAU); x.fill(); } return; } for (const a of [64, 192]) { x.fillStyle = '#fffdf4'; x.beginPath(); x.arc(a, 64, 25, 0, TAU); x.fill(); x.fillStyle = '#17151d'; x.font = `400 ${nr > 9 ? 32 : 38}px Lilita, Impact, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(nr, a, 66); } }));
}
const lengte = (x, z) => Math.hypot(x, z);
// het looppad: een rechthoek met s van 0 tot 1, beginnend linksachter
const OM = 4 * (RX + RZ), pad = (s) => { let d = ((s % 1) + 1) % 1 * OM; if (d < 2 * RX) return [d - RX, -RZ]; d -= 2 * RX; if (d < 2 * RZ) return [RX, d - RZ]; d -= 2 * RZ; if (d < 2 * RX) return [RX - d, RZ]; return [-RX, RZ - (d - 2 * RX)]; };
const plek = (x, z) => { let b = 0, m = 1e9; for (let i = 0; i < 96; i++) { const [a, c] = pad(i / 96), d = lengte(a - x, c - z); if (d < m) { m = d; b = i / 96; } } return b; };

export class Pool extends MiniSpel {
  constructor(c) {
    super(c, { fov: 40 }); this.contactVloer = null; this.omgevingSterk = 0.34; const s = this.scene, n = this.n = this.spelers.length, [kol, rij] = this.raster = n <= 2 ? [2, 1] : n <= 4 ? [2, 2] : n <= 6 ? [3, 2] : n <= 9 ? [3, 3] : [4, 3]; this.Z = new Zaal(this, kol, rij, this.spelers.map((sp) => sp.kleur));
    // alle ballen van alle tafels: per nummer één instanced mesh
    const M = kol * rij, bg = new THREE.SphereGeometry(BR, 20, 14); this.ballen = NRS.map((nr) => { const m = new THREE.InstancedMesh(bg, this.balStof(nr), M); m.castShadow = true; m.frustumCulled = false; m.userData.levend = true; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); s.add(m); return m; }); this.lijnenMaken(n);
    this.w = this.spelers.map((sp, i) => {
      const [x, z] = this.Z.plekken[i], T = new Tafel(), p = new Poppetje({ ...sp.pop, obj: 'geen' }, { geenFiets: true }); s.add(p.obj); const keu = bouw((b) => { b.cil(0.013, 0.032, 1.75, '#e6b469', { x: -1.02, rz: -P / 2, seg: 10 }); b.cil(0.034, 0.036, 0.62, sp.kleur, { x: -1.55, rz: -P / 2, seg: 10, laag: 'glans' }); b.cil(0.014, 0.014, 0.05, '#fff', { x: -0.14, rz: -P / 2, seg: 8 }); b.cil(0.014, 0.014, 0.03, '#2f7bff', { x: -0.105, rz: -P / 2, seg: 8 }); }); keu.userData.levend = true; s.add(keu);
      T.b.forEach((b) => { b.q = new THREE.Quaternion().setFromEuler(new THREE.Euler(tussen(0, 6), tussen(0, 6), 0)); b.valT = 0; b.gootje = -1; }); return { s: sp, i, x, z, T, p, keu, fase: 'richt', h: 0, k: 0.8, stoten: 0, pot: 0, potT: 0, klaarT: 0, in: [], sp: plek(-RX, 0), stil: 0, wacht: 0, plan: null, lab: null, zegt: null, haal: 0 };
    }); for (let i = n; i < M; i++) this.leeg(i);
    this.rest = 0; this.afgelopen = 0; this.drift = 0; for (const w of this.w) this.loop(w, 0, true); this.balBeeld(0); const [W, H] = [this.Z.W, this.Z.H]; this.zetCamera([-W * 0.42, 2.7, H / 2 + 3.6], [W * 0.12, 1.2, -H * 0.4]);
  }
  balStof(nr) { const t = balplaat(nr); return new THREE.MeshStandardMaterial({ map: t, color: '#b9b9c4', roughness: 0.2, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: 0.38 }); }
  film() { return new AKerkhof({ klok: this.klok, spelers: this.spelers }); }
  leeg(i) { const [x, z] = this.Z.plekken[i], T = new Tafel(), m = new THREE.Matrix4(); this.Z.vrij = 1; T.b.forEach((b, j) => this.ballen[j].setMatrixAt(i, m.makeTranslation(x + b.x, TH + BR, z + b.z))); }   // een tafel waar niemand speelt
  lijnenMaken(n) { const g = new THREE.BufferGeometry(), v = this.vakjes = n * 26; this.lp = new Float32Array(v * 12); this.lk = new Float32Array(v * 16); g.setAttribute('position', new THREE.BufferAttribute(this.lp, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('color', new THREE.BufferAttribute(this.lk, 4).setUsage(THREE.DynamicDrawUsage)); const ix = []; for (let i = 0; i < v; i++) ix.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 2, i * 4 + 1, i * 4 + 3); g.setIndex(ix); const m = this.lijn = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); m.frustumCulled = false; m.renderOrder = 2; m.userData.levend = true; this.scene.add(m); }
  streep(x0, z0, x1, z1, dik, k, a, a2 = a) { const i = this.ln++; if (i >= this.vakjes) return; const L = lengte(x1 - x0, z1 - z0) || 1e-6, nx = -(z1 - z0) / L * dik / 2, nz = (x1 - x0) / L * dik / 2, y = TH + 0.012; this.lp.set([x0 + nx, y, z0 + nz, x0 - nx, y, z0 - nz, x1 + nx, y, z1 + nz, x1 - nx, y, z1 - nz], i * 12); this.lk.set([...k, a, ...k, a, ...k, a2, ...k, a2], i * 16); }

  // ------------------------------------------------------------ telefoon
  ballijst(w) { return w.T.b.filter((b) => !b.weg).map((b) => [b.nr, Math.round(b.x * 1000) / 1000, Math.round(b.z * 1000) / 1000]); }
  staat(w) { const o = w.T.over; return w.fase === 'klaar' ? { fase: 'klaar', titel: 'Tafel leeg!', tekst: `Je bent nummer ${w.nr}.`, ic: 'kroon' } : ['stoot', 'rolt'].includes(w.fase) ? { fase: 'rolt', titel: 'Daar gaat hij!', tekst: 'Kijk naar het grote scherm.' } : { fase: w.fase, h: Math.round(w.h * 10000) / 10000, tafel: { b: this.ballijst(w) }, tipR: !w.stoten ? 'Stoot af! Wijs met je vinger waar de witte bal heen moet.' : o ? `Nog ${o} gekleurde ${o === 1 ? 'bal' : 'ballen'}, daarna de zwarte 8.` : 'Nu de zwarte 8 en je bent klaar!' }; }
  besturing(s) { const w = this.w.find((x) => x.s === s); return { s: 'slag', ic: 'pool', fijn: 0.005, k: w.k, ...this.staat(w), tafel: { b: this.ballijst(w) } }; }
  slag(s, d) { const w = this.w.find((x) => x.s === s); if (!w || !this.loopt || !['richt', 'kracht'].includes(w.fase)) return; if (Number.isFinite(d.h)) w.h = d.h % TAU; if (Number.isFinite(d.k)) w.k = klem(d.k, 0.03, 1); if (d.o === 'vast') w.fase = 'kracht'; else if (d.o === 'terug') w.fase = 'richt'; else if (d.o === 'sla') this.raak(w); }
  raak(w) {
    w.fase = 'stoot'; w.stoten++; w.plan = null; w.in = []; w.haal = 1; if (!w.s.auto) this.bij(w.s, this.staat(w));
    w.slaT = -0.8;   // eerst naar de goede plek lopen (hooguit 0,8 tel), dan pas stoten
  }
  stoot(w, dt) { if (w.slaT < 0 && w.er) w.slaT = 0; if ((w.slaT += dt) < 0.16) return; w.fase = 'rolt'; w.stil = 0; w.T.sla(w.h, w.k); this.fx('tik', { min: 0.04, v: 0.35 + w.k * 0.6 }); }
  klaarzetten() { for (const w of this.w) { w.lab = ui.label(w.s.naam, w.s.kleur, 'balnaam'); } this.inSpel = true; }
  roep(w, t, duur = 1.5) { w.zegt?.d.remove(); w.zegt = { d: ui.label(t, w.s.kleur, 'praat'), t: duur }; }
  bot(s, dt) {
    const w = this.w.find((x) => x.s === s), Q = this.sterkte; if (!w || !this.loopt || !['richt', 'kracht'].includes(w.fase)) return; if (!w.plan) { const [h, k] = w.stoten ? stoot(w.T) : [tussen(-0.03, 0.03), tussen(0.88, 1)], r = () => Math.random() + Math.random() - 1; w.plan = [h + (w.stoten ? r() * [0.2, 0.12, 0.05][Q] : 0), klem(k * (1 + r() * 0.12), 0.05, 1)]; w.wacht = tussen([5, 4.2, 2.8][Q], [8.5, 7, 5][Q]); }
    w.h += hoekVerschil(w.h, w.plan[0] + (w.wacht > 1 ? Math.sin(this.t * 2.2 + w.i) * 0.16 : 0)) * Math.min(1, dt * 5); w.wacht -= dt; if (w.wacht < 0.9) { w.fase = 'kracht'; w.k += (w.plan[1] - w.k) * Math.min(1, dt * 5); } if (w.wacht < 0) { [w.h, w.k] = w.plan; this.raak(w); }
  }

  // ------------------------------------------------------------ na de stoot
  meld(w, soort, b, v) {
    const x = w.x + b.x, z = w.z + b.z; if (soort === 'tik') { if (v > 0.5) this.fx('tik', { min: 0.1, v: klem(v / 7, 0.12, 0.8) }); if (v > 5) this.deeltjes.spuit({ pos: V(x, TH + 0.1, z), soort: 'vonk', n: 6, kleur: '#cfe0ff', snel: 1.6, maat: 0.14 }); } else if (soort === 'band') { if (v > 1.6) this.fx('land', { min: 0.16, v: klem(v / 16, 0.08, 0.3) }); }
    else { w.in.push(b); b.valT = this.t; b.px = b.x; b.pz = b.z; this.fx(b.nr ? 'gat' : 'leeg', { min: 0.12, v: 0.7 }); if (b.nr) this.deeltjes.spuit({ pos: V(x, TH + 0.15, z), soort: 'vonk', n: 16, kleur: [BAL[b.nr][0] === '#17151d' ? '#ffffff' : BAL[b.nr][0], '#fff'], snel: 2.4, maat: 0.18 }); }
  }
  oordeel(w) {   // alles ligt stil: wat is er gepot?
    const T = w.T, wit = w.in.some((b) => !b.nr), acht = w.in.some((b) => b.nr === 8), kl = w.in.filter((b) => KLEUREN.includes(b.nr)); if (acht && !wit && T.over === 0) { this.leegGespeeld(w); return; }
    if (acht) T.leg(T.bal(8), HX / 2); if (wit) { T.leg(T.wit, -HX / 2); const t = T.b.filter((b) => b.weg && KLEUREN.includes(b.nr)).sort((a, b) => b.valT - a.valT)[0]; if (t) T.leg(t, HX / 2); this.fx('ooh', { min: 1.2, v: 0.4 }); this.roep(w, t ? 'Wit erin! Bal terug' : 'Wit erin!'); } else if (acht) this.roep(w, '8 te vroeg! Terug'); else if (kl.length) { this.roep(w, kl.length > 1 ? `${kl.length} tegelijk!` : ['Raak!', 'Lekker!', 'Erin!'][Math.floor(Math.random() * 3)], 1.1); w.p.emote('juich', 1.2); if (!w.s.auto) this.groep.tril(w.s, [30, 30, 60]); if (kl.length > 1) this.fx('goed', { min: 0.6, v: 0.6 }); }
    w.pot = KLEUREN.length - T.over; if (kl.length && !wit) w.potT = this.t; if (T.over === 0 && kl.length && !wit) this.roep(w, 'Nu de zwarte 8!', 2); w.fase = 'richt'; w.k = 0.45; const doel = T.b.filter((b) => !b.weg && (T.over ? KLEUREN.includes(b.nr) : b.nr === 8)).sort((a, b) => lengte(a.x - T.wit.x, a.z - T.wit.z) - lengte(b.x - T.wit.x, b.z - T.wit.z))[0]; if (doel) w.h = Math.atan2(doel.z - T.wit.z, doel.x - T.wit.x); if (!w.s.auto) this.bij(w.s, { ...this.staat(w), k: 0.45, nieuw: 1 });
  }
  leegGespeeld(w) {
    w.fase = 'klaar'; w.klaarT = this.t; w.pot = 6; w.nr = ++this.afgelopen; this.fx(w.nr === 1 ? 'jackpot' : 'goed', { min: 0.5, v: 0.8 }); this.fx('applaus', { min: 2, v: 0.6 }); this.deeltjes.spuit({ pos: V(w.x, TH + 0.4, w.z), soort: 'vonk', n: 60, kleur: [w.s.kleur, '#fff', '#ffc53d'], snel: 5, op: 4 }); this.roep(w, w.nr === 1 ? 'Als eerste klaar!' : `Klaar! Nummer ${w.nr}`, 3); w.p.zet('staan'); w.p.emote('juich', 9); this.bij(w.s, this.staat(w)); this.groep.tril(w.s, [40, 40, 120]);
    if (w.nr === 1 && this.w.length > 1 && this.tijd > UIT) { this.tijd = UIT; ui.banner?.(`${w.s.naam} is klaar!`, `Nog ${UIT} seconden voor de rest`); }
  }

  // ------------------------------------------------------------ verloop
  update(dt) {
    this.rest += dt; let k = 0; while (this.rest > 1 / 240 && k++ < 26) { this.rest -= 1 / 240; for (const w of this.w) if (w.fase === 'rolt') w.T.stap(1 / 240, (...a) => this.meld(w, ...a)); } if (k > 25) this.rest = 0; this.Z.beweeg(dt, this.inSpel);
    for (const w of this.w) { if (w.fase === 'stoot' && !this.over) this.stoot(w, dt); if (w.fase === 'rolt') { if (w.T.stil) { if ((w.stil += dt) > 0.35) this.oordeel(w); } else w.stil = 0; } this.loop(w, dt); } this.balBeeld(dt); this.lijnen(); if (this.loopt && !this.klaar && this.w.every((w) => w.fase === 'klaar')) { this.klaar = true; }
    if (this.klaar && !this.klaarTekst) this.klaarTekst = `${this.beste().s.naam} wint!`; this.camNaar(dt); super.update(dt);
  }
  // het poppetje loopt om de tafel heen naar de plek achter de witte bal, en de keu ligt klaar
  loop(w, dt, meteen = false) {
    const T = w.T, p = w.p, o = p.obj, mikt = ['richt', 'kracht', 'stoot'].includes(w.fase), wb = T.wit, dx = Math.cos(w.h), dz = Math.sin(w.h); if (mikt && !wb.weg) { const u = Math.min(dx > 0 ? (wb.x + RX) / dx : dx < 0 ? (wb.x - RX) / dx : 9, dz > 0 ? (wb.z + RZ) / dz : dz < 0 ? (wb.z - RZ) / dz : 9); const s = plek(wb.x - dx * u, wb.z - dz * u), [a, b] = pad(s + 0.004), [c, e] = pad(s - 0.004), L = lengte(a - c, b - e) || 1, k = ((a - c) * dz - (b - e) * dx) / L;
      w.doel = s + Math.sign(k || 1) * NAAST / Math.max(0.55, Math.abs(k)) / OM; w.lang = Math.max(1, (u + 0.3) / 1.86); }   // je staat links van de keu, zodat hij langs je hoofd gaat; is de afstand groot, dan pak je de lange keu
    let v = ((w.doel ?? w.sp) - w.sp) % 1; if (v > 0.5) v -= 1; if (v < -0.5) v += 1; const hard = w.fase === 'stoot' ? 2.6 : 1.6, st = meteen ? v : (w.kf ?? 0) > 0.35 && Math.abs(v) * OM >= 0.3 ? 0 : klem(v * Math.min(1, dt * 7), -dt * 3.4 / OM * hard, dt * 3.4 / OM * hard); w.er = Math.abs(v) * OM < 0.3; w.sp += st; const [x, z] = pad(w.sp), loopt = Math.abs(st) * OM > dt * 0.7 && !meteen;
    o.position.set(w.x + x, 0, w.z + z); let d; if (loopt) { const [a, c] = pad(w.sp + Math.sign(st) * 0.02); d = Math.atan2(a - x, c - z); } else if (w.fase === 'klaar') d = 0; else if (mikt && !wb.weg) d = Math.atan2(dx, dz); else d = Math.atan2(-x, -z); const h = o.rotation.y; o.rotation.y = meteen ? d : h + hoekVerschil(h, d) * Math.min(1, dt * 11); p.snelheid = loopt ? 1.3 : 0; w.haal = w.fase === 'kracht' ? w.haal + (w.k - w.haal) * Math.min(1, dt * 8) : w.fase === 'stoot' ? (w.slaT < 0 ? w.haal : Math.max(-0.2, w.haal - dt * 9)) : 0; p.haal = klem(w.haal, 0, 1); if (!p.emoteNu && w.fase !== 'klaar') p.zet(this.over ? 'staan' : loopt || !mikt || (this.loopt && w.fase === 'richt' && Math.abs(v) * OM > 0.3) ? 'staan' : 'keu'); p.update(dt || 0.0001);
    // de keu ligt pas op tafel als je er staat en de goede kant op kijkt; tijdens het lopen draag je hem rechtop naast je
    const op = mikt && !wb.weg && !this.over && w.er && Math.abs(hoekVerschil(o.rotation.y, d)) < 0.35, hier = !p.emoteNu; w.kf = meteen ? 1 : klem((w.kf ?? 0) + (op ? dt : -dt) / 0.26, 0, 1); w.keu.visible = hier || w.kf > 0; const f = zacht(w.kf), sh = Math.sin(o.rotation.y), ch = Math.cos(o.rotation.y); _g.set(o.position.x - ch * 0.46 + sh * 0.1, 0.8, o.position.z + sh * 0.46 + ch * 0.1);
    const y0 = TH + BR + 0.035, s0 = (w.x + wb.x - o.position.x) * dx + (w.z + wb.z - o.position.z) * dz, sr = s0 + 0.06, C = Math.cos(0.085), S = Math.sin(0.085); _d.set(-ch * 0.17, 1, sh * 0.17).normalize(); let punt = 1.88 - (_g.y - 0.04) / _d.y; _p.copy(_g);   // de keu draait om de hand: rechtop en dan voorover de tafel op
    if (f > 0) { _d.lerp(_u.set(dx * C, -S, dz * C), f).normalize(); _p.lerp(_u.set(w.x + wb.x - dx * sr * C, y0 + sr * S, w.z + wb.z - dz * sr * C), f); punt += (sr - 0.03 - Math.max(0, w.haal) * 0.42 - punt) * f; } _p.addScaledVector(_d, punt); _q.setFromUnitVectors(_x, _d);
    w.keu.position.copy(_p); w.keu.quaternion.copy(_q); w.ls = (w.ls || 1) + ((w.lang || 1) - (w.ls || 1)) * Math.min(1, dt * 9 + (meteen ? 1 : 0)); w.keu.scale.x = 1 + (w.ls - 1) * f;
    if (hier && w.keu.visible && w.fase !== 'klaar') { o.updateMatrixWorld(true); if (f > 0.5) { for (const [kant, s, u] of [['R', s0 + 0.06 + Math.max(0, w.haal) * 0.2, 1], ['L', s0 - 0.44, 0.9]]) { if (s < 0.25) continue; _a.set(w.x + wb.x - dx * s, y0 + s * 0.085 - (kant === 'L' ? 0.03 : 0), w.z + wb.z - dz * s); p.reik(kant, _a, u); } } else p.reik('R', _g, 1); }
    if (w.lab) ui.volgLabel(w.lab, V(w.x - 0.95, TH - 0.12, w.z + HZ + 0.42), this.camera); if (w.zegt) { ui.volgLabel(w.zegt.d, V(w.x, TH + 0.75, w.z), this.camera); if ((w.zegt.t -= dt) < 0) { w.zegt.d.remove(); w.zegt = null; } }
  }
  balBeeld(dt) {
    const m = _m, q = _q, as = _a; for (const w of this.w) { let g = 0; for (const b of w.T.b.filter((c) => c.weg && c.nr).sort((a, c) => a.valT - c.valT)) b.gootje = g++; w.T.b.forEach((b, j) => {
      if (!b.weg) { const v = lengte(b.vx, b.vz); if (v > 0) b.q.premultiply(q.setFromAxisAngle(as.set(b.vz / v, 0, -b.vx / v), v * dt / BR)); m.compose(_p.set(w.x + b.x, TH + BR, w.z + b.z), b.q, _s); } else { const f = this.t - b.valT; if (f < 0.22) m.compose(_p.set(w.x + b.px + Math.sign(b.px) * f * 0.25, TH + BR - f * 1.6, w.z + b.pz + Math.sign(b.pz) * f * 0.25), b.q, _s); else if (!b.nr) m.copy(NUL); else { const r = klem((f - 0.45) / 0.7, 0, 1), e = 1.34 - b.gootje * (BR * 2 + 0.03); if (f < 0.45) m.copy(NUL); else m.compose(_p.set(w.x + e - (1 - zacht(r)) * 1.2, TH - 0.1, w.z + HZ + 0.31), q.setFromEuler(_e.set(-0.5, P, 0)), _s); } }
      this.ballen[j].setMatrixAt(w.i, m); }); } for (const b of this.ballen) b.instanceMatrix.needsUpdate = true;
  }
  lijnen() {
    this.ln = 0; if (this.loopt && !this.over) for (const w of this.w) if (['richt', 'kracht'].includes(w.fase) && !w.T.wit.weg) {
      const b = w.T.wit, u = mik(b.x, b.z, w.h, w.T.b.filter((c) => c.nr && !c.weg)), X = w.x, Z = w.z, wit = [1, 1, 1]; this.streep(X + b.x, Z + b.z, X + u.x, Z + u.z, 0.028, wit, 0.95); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU, c = (i + 1) / 18 * TAU; this.streep(X + u.x + Math.cos(a) * BR, Z + u.z + Math.sin(a) * BR, X + u.x + Math.cos(c) * BR, Z + u.z + Math.sin(c) * BR, 0.022, wit, 0.95); }
      if (u.raak) this.streep(X + u.raak.x, Z + u.raak.z, X + u.raak.x + u.dx * 0.6, Z + u.raak.z + u.dz * 0.6, 0.034, [1, 0.86, 0.2], 1, 0.2); else this.streep(X + u.x, Z + u.z, X + u.x + u.dx * 0.45, Z + u.z + u.dz * 0.45, 0.022, wit, 0.6, 0);
    } this.lijn.geometry.setDrawRange(0, Math.min(this.ln, this.vakjes) * 6); if (this.ln) { this.lijn.geometry.attributes.position.needsUpdate = true; this.lijn.geometry.attributes.color.needsUpdate = true; }
  }
  beste() { return [...this.w].sort((a, b) => this.punten(b) - this.punten(a))[0]; }
  punten(w) { return w.fase === 'klaar' ? 1000 - w.klaarT / 10 : w.pot * 10 - (w.pot ? w.potT / 100 : 0); }
  camNaar(dt) {
    const { W, H } = this.Z; if (this.klaar || this.over) { if (this.camera.fov < 39.9) { this.camera.fov += (40 - this.camera.fov) * Math.min(1, dt * 3); this.camera.updateProjectionMatrix(); } const w = this.beste(), o = w.p.obj.position; this.volg([w.x + 0.4, 2.7, w.z + 4.6], [(w.x + o.x) / 2, 0.95, (w.z + o.z) / 2], 2.2); return; } if (!this.inSpel) { this.drift += dt; const f = zacht(Math.min(1, this.drift / 11)); this.volg([-W * 0.42 + f * W * 0.62, 2.7 + f * 1.2, H / 2 + 3.6 + f], [W * 0.12 - f * W * 0.16, 1.2, -H * 0.4], 2.2); return; }
    // tijdens het spel een langere lens van bovenaf, zodat alle tafels ongeveer even groot in beeld zijn
    if (Math.abs(this.camera.fov - 26) > 0.02) { this.camera.fov += (26 - this.camera.fov) * Math.min(1, dt * 2.6); this.camera.updateProjectionMatrix(); } const as = this.camera.aspect || 1.78, hb = Math.tan(13 * P / 180), a = 1.06, D = Math.max((W + 0.9) / 2 / (hb * as) + H * 0.2, (H * 0.87 + 2.5) / 2 / hb), zk = H < 5 ? -0.75 : -0.55; this.volg([0, TH + Math.sin(a) * D, Math.cos(a) * D + zk], [0, TH, zk], 2.6);
  }
  einde() { this.over = true; const b = this.beste(); for (const w of this.w) { if (w.fase !== 'klaar') { w.p.zet(w === b ? 'staan' : 'balen'); } } b.p.emote('juich', 8); }
  get eindSub() { const w = this.beste(); return w.fase === 'klaar' ? `Tafel leeg in ${w.stoten} stoten` : `${w.pot} ${w.pot === 1 ? 'bal' : 'ballen'} gepot`; }
  uitslag() { return this.w.map((w) => ({ spelers: [w.s], score: this.punten(w), tekst: w.fase === 'klaar' ? `Tafel leeg, ${w.stoten} stoten` : `${w.pot} van de 6 ballen`, niks: w.pot === 0 })); }
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _a = new THREE.Vector3(), _p = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1), _e = new THREE.Euler(), _d = new THREE.Vector3(), _g = new THREE.Vector3(), _x = new THREE.Vector3(1, 0, 0), _u = new THREE.Vector3();

