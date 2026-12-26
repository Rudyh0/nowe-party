// Poppetjesmaker op de telefoon: 3D-voorbeeld dat je kunt draaien, tabbladen en plaatjes van elke keuze.
import { THREE, bouw, KLEUR, klem, TAU } from '../gedeeld/hulp.js';
import { maakTekenaar, omgeving, basisLicht, rechtop } from '../gedeeld/licht.js';
import { Poppetje, bewaarLijven } from '../gedeeld/poppetje.js';
import { HUID, HAARKLEUR, STOFKLEUR, LIJSTEN, willekeurig, schoonPop, schoonNaam } from '../gedeeld/onderdelen.js';
import { icoon } from '../gedeeld/iconen.js';
import { el, tril } from './bediening.js';

const MINI = 150;   // beeldpunten van een plaatje
bewaarLijven(5);   // een telefoon heeft minder geheugen dan het grote scherm
const TABS = [
  { n: 'Lichaam', lijst: 'g', kleuren: [['huid', HUID, 'Huidskleur']], cam: 'heel' },
  { n: 'Haar', lijst: 'haar', kleuren: [['haarkleur', HAARKLEUR, 'Haarkleur']], cam: 'hoofd' },
  { n: 'Hoofddeksel', lijst: 'hoed', cam: 'hoed' },
  { n: 'Gezicht', lijst: 'gezicht', cam: 'hoofd' },
  { n: 'Baard', lijst: 'baard', cam: 'hoofd' },
  { n: 'Make-up', lijst: 'makeup', cam: 'hoofd' },
  { n: 'Bovenkleding', lijst: 'top', kleuren: [['topkleur', STOFKLEUR, 'Kleur']], cam: 'romp' },
  { n: 'Onderkleding', lijst: 'broek', kleuren: [['broekkleur', STOFKLEUR, 'Kleur']], cam: 'benen' },
  { n: 'Schoenen', lijst: 'schoen', cam: 'voeten' },
  { n: 'Extra', lijst: 'obj', cam: 'object' },
];
const LIJST = { ...LIJSTEN, g: [['v', 'Vrouw'], ['m', 'Man']] };
// camera: [hoogte kijkpunt, afstand, x]
const CAM = { heel: [0.92, 5.3, 0], hoofd: [1.4, 2.7, 0], hoed: [1.56, 3.5, 0], romp: [0.82, 2.5, 0], benen: [0.42, 2.5, 0], voeten: [0.12, 1.7, 0], object: [0.95, 5.2, -0.25] };

const bewaar = (k, v) => { try { localStorage.setItem(k, v); } catch { /* mag */ } };
const lees = (k) => { try { return localStorage.getItem(k); } catch { return null; } };

export function maker(root, d, stuur) {
  let pop; try { pop = schoonPop(d.pop || JSON.parse(lees('nowe-pop') || 'null') || willekeurig()); } catch { pop = willekeurig(); }
  let tab = 0, weg = false;
  const bk = el(`<div class="maker">
    <div class="naamrij"><input maxlength="12" placeholder="Je naam" aria-label="Je naam" autocomplete="nickname" autocapitalize="words" spellcheck="false" enterkeyhint="done"><button class="knop" aria-label="Verras me">${icoon('dobbel')}</button></div>
    <div class="podium"><canvas></canvas></div><div class="tabs" role="tablist"></div><div class="keuzes"></div>
    <div class="onderrij">${d.terug ? '<button class="knop stil terug">Toch niet</button>' : ''}<button class="knop groen">Dit ben ik!</button></div></div>`);
  if (d.terug) bk.querySelector('.terug').onclick = () => { bewaar('nowe-pop', JSON.stringify(schoonPop(d.pop))); stuur({ a: 'kleed', aan: false }); };
  root.append(bk);
  const inv = bk.querySelector('input'), canvas = bk.querySelector('canvas'), tabs = bk.querySelector('.tabs'), keuzes = bk.querySelector('.keuzes');
  inv.value = schoonNaam(d.naam || lees('nowe-naam') || '');
  inv.addEventListener('keydown', (e) => { if (e.key === 'Enter') inv.blur(); });

  // --- grote voorbeeld. Eerst komen de knoppen in beeld, daarna pas het poppetje: dan voelt het ook op een trage telefoon meteen klaar.
  let r = null, p3 = null, ms, rt, mcam; const start3d = () => {
  if (weg) return; r = maakTekenaar(canvas, { alpha: true }); const scene = new THREE.Scene(); scene.environment = omgeving(r); scene.environmentIntensity = 0.5; basisLicht(scene, { bereik: 3, map: 1024 });
  scene.add(bouw((b) => { b.cil(0.95, 1.05, 0.16, KLEUR.goud, { y: -0.09, laag: 'glans' }); b.cil(0.88, 0.88, 0.02, KLEUR.fluweel, { y: 0 }); for (let i = 0; i < 18; i++) b.bol(0.04, i % 2 ? '#fff6cf' : '#ffdf80', { x: Math.cos(i * TAU / 18) * 1.0, z: Math.sin(i * TAU / 18) * 1.0, y: -0.06, laag: 'gloei' }); }));
  p3 = new Poppetje(pop); scene.add(p3.obj); const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50); const c = { y: 0.92, a: 5.3, x: 0 }; let draai = 0.25, sleep = null, laatst = 0, stil = 0;
  canvas.addEventListener('pointerdown', (e) => { sleep = e.clientX; canvas.setPointerCapture(e.pointerId); }); canvas.addEventListener('pointermove', (e) => { if (sleep === null) return; draai += (e.clientX - sleep) * 0.013; sleep = e.clientX; stil = 0; }); for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => { sleep = null; });
  const lus = (t) => {
    if (weg) return; requestAnimationFrame(lus); const dt = Math.min(0.05, (t - laatst) / 1000 || 0.016); laatst = t; const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    const pr = Math.min(2, devicePixelRatio || 1); if (canvas.width !== Math.round(w * pr) || canvas.height !== Math.round(h * pr)) { r.setPixelRatio(pr); r.setSize(w, h, false); }
    const doel = CAM[TABS[tab].cam], f = 1 - Math.exp(-dt * 7); c.y += (doel[0] - c.y) * f; c.a += (doel[1] - c.a) * f; c.x += (doel[2] - c.x) * f; stil += dt; if (stil > 2.5 && sleep === null) draai += ((TABS[tab].cam === 'object' ? 0.1 : 0.25) - draai) * dt * 1.5;
    p3.obj.rotation.y = draai; p3.update(dt); cam.aspect = w / h; cam.position.set(c.x, c.y + c.a * 0.12, c.a); cam.lookAt(c.x, c.y, 0); cam.updateProjectionMatrix(); r.render(scene, cam);
  }; requestAnimationFrame(lus);
  // de plaatjes komen van dezelfde tekenaar, op een eigen klein doek: zo hoeft de telefoon alles maar één keer klaar te zetten
  ms = new THREE.Scene(); ms.environment = scene.environment; ms.environmentIntensity = 0.6; basisLicht(ms, { bereik: 3, map: 128 }); mcam = new THREE.PerspectiveCamera(28, 1, 0.1, 50); rt = new THREE.WebGLRenderTarget(MINI, MINI, { samples: 4, colorSpace: THREE.SRGBColorSpace, internalFormat: 'RGBA8' }); rt.isXRRenderTarget = true; if (rijtje.length && !bezig) { bezig = true; setTimeout(werk, 60); }
  };

  // --- plaatjes van de keuzes (één tegelijk, zodat de telefoon soepel blijft)
  const cache = new Map(), px = new Uint8Array(MINI * MINI * 4); let rijtje = [], bezig = false;
  async function mini(lijst, id) {   // geeft een ImageData
    const x = { ...pop, [lijst]: id }; const t = TABS.find((q) => q.lijst === lijst); if (!['obj'].includes(lijst)) x.obj = 'geen'; if (lijst !== 'hoed' && t.cam === 'hoofd') x.hoed = 'geen'; if (lijst === 'gezicht' && ['zonnebril', 'ster'].includes(x.makeup)) x.makeup = 'geen'; if (lijst === 'gezicht' || lijst === 'makeup') x.baard = 'geen'; if (lijst === 'makeup') x.gezicht = 'blij';
    const sleutel = lijst + JSON.stringify(x); if (cache.has(sleutel)) return cache.get(sleutel);
    const q = new Poppetje(x, { schaduw: false }); q.knipper = 9; q.t = 0.5; q.update(0, true); q.obj.rotation.y = lijst === 'schoen' ? 0.7 : 0.3; ms.add(q.obj); let k = { ...{ y: CAM[t.cam][0], a: CAM[t.cam][1], x: 0 } }; if (lijst === 'obj') { const soort = LIJSTEN.obj.find((o) => o[0] === id)[2]; k = soort === 'vriend' ? { y: 0.42, a: 2.2, x: -0.66 } : soort === 'rijd' ? { y: 0.85, a: 4.6, x: 0 } : id === 'geen' ? { y: 0.9, a: 4.6, x: 0 } : { y: 0.82, a: 1.9, x: -0.28 }; }
    mcam.position.set(k.x, k.y + k.a * 0.13, k.a); mcam.lookAt(k.x, k.y, 0); r.setRenderTarget(rt); r.render(ms, mcam); r.setRenderTarget(null); q.weg();
    try { await r.readRenderTargetPixelsAsync(rt, 0, 0, MINI, MINI, px); } catch { r.readRenderTargetPixels(rt, 0, 0, MINI, MINI, px); } if (weg) return null;
    const beeld = rechtop(px, MINI);
    if (cache.size > 260) cache.clear(); cache.set(sleutel, beeld); return beeld;
  }
  async function werk() { if (weg) return; const j = rijtje.shift(); if (!j) { bezig = false; return; } if (j.im.isConnected) try { const b = await mini(j.lijst, j.id); if (b) j.im.getContext('2d').putImageData(b, 0, 0); } catch (e) { console.warn(e); } setTimeout(werk, 12); }

  function toonTab(scroll = true) {
    const t = TABS[tab]; tabs.innerHTML = ''; TABS.forEach((x, i) => { const b = el(`<button role="tab" aria-selected="${i === tab}" class="${i === tab ? 'aan' : ''}">${x.n}</button>`); b.onclick = () => { tab = i; tril(8); toonTab(); }; tabs.append(b); if (i === tab && scroll) requestAnimationFrame(() => b.scrollIntoView({ inline: 'center', block: 'nearest' })); });
    keuzes.innerHTML = ''; rijtje = [];
    const alles = el('<div class="minis"></div>');
    for (const [s, l, naam] of t.kleuren || []) {
      const h = el(`<h3>${naam}</h3>`), rij = el('<div class="kleuren"></div>'); l.forEach((k, i) => { const b = el(`<button style="--k:${k}" class="${pop[s] === i ? 'aan' : ''}" aria-label="${naam} ${i + 1}"></button>`); b.onclick = () => { pop = { ...pop, [s]: i }; tril(8); nieuw(); rij.querySelectorAll('button').forEach((q, j) => q.classList.toggle('aan', j === i)); vul(); }; rij.append(b); }); keuzes.append(h, rij);
    }
    keuzes.append(alles); const vul = () => { rijtje = []; alles.querySelectorAll('button').forEach((b) => rijtje.push({ im: b.querySelector('canvas'), lijst: t.lijst, id: b.dataset.id })); if (!bezig && rt) { bezig = true; setTimeout(werk, 30); } };
    for (const o of LIJST[t.lijst]) { const b = el(`<button data-id="${o[0]}" class="${pop[t.lijst] === o[0] ? 'aan' : ''}"><canvas width="${MINI}" height="${MINI}" aria-hidden="true"></canvas>${o[1]}</button>`); b.onclick = () => { pop = { ...pop, [t.lijst]: o[0] }; tril(10); nieuw(); alles.querySelectorAll('button').forEach((q) => q.classList.toggle('aan', q === b)); if (t.lijst === 'g') { if (o[0] === 'v') pop.baard = 'geen'; vul(); } if (t.lijst === 'obj') p3?.doeActie(1.2); if (['top', 'broek', 'schoen'].includes(t.lijst)) p3?.emote('schouders', 1.4); }; alles.append(b); }
    keuzes.scrollTop = 0; vul();
  }
  function nieuw() { p3?.stel(pop); bewaar('nowe-pop', JSON.stringify(pop)); }
  bk.querySelector('.naamrij .knop').onclick = () => { pop = willekeurig(); tril([10, 40, 10]); nieuw(); p3?.emote('juich', 1.2); toonTab(false); };
  bk.querySelector('.onderrij .groen').onclick = () => {
    const naam = schoonNaam(inv.value); if (!naam) { inv.classList.remove('fout'); void inv.offsetWidth; inv.classList.add('fout'); inv.placeholder = 'Vul je naam in'; inv.focus(); tril([30, 40, 30]); return; }
    inv.blur(); bewaar('nowe-naam', naam); bewaar('nowe-pop', JSON.stringify(pop)); stuur({ a: 'pop', naam, pop });
  };
  toonTab(); requestAnimationFrame(() => setTimeout(start3d, 0));
  return { weg() { weg = true; p3?.weg(); rt?.dispose(); r?.dispose(); r?.forceContextLoss(); } };
}
