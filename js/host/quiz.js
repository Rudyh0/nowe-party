// De quiz: drie vragen over één onderwerp, gepresenteerd door Eppo. Snel en goed antwoorden geeft de meeste punten.
import { THREE, bouw, KLEUR, Lampjes, kies, schud, heel, tint, TAU } from '../gedeeld/hulp.js';
import { basisLicht } from '../gedeeld/licht.js';
import { Poppetje } from '../gedeeld/poppetje.js';
import { icoon } from '../gedeeld/iconen.js';
import { Toneel } from './motor.js';
import { Eppo } from './figuren.js';
import { ui } from './ui.js';
import { geluid } from './geluid.js';
import { trek } from './teksten.js';
import * as D from './decor.js';

let vragen = null;
// Gestelde vragen worden onthouden, ook na het afsluiten: je krijgt ze pas weer als het onderwerp op is.
const gebruikt = (() => { try { const l = JSON.parse(localStorage.getItem('nowe-quiz') || '[]'); return new Set(Array.isArray(l) ? l : []); } catch { return new Set(); } })(), bewaar = () => { try { localStorage.setItem('nowe-quiz', JSON.stringify([...gebruikt])); } catch { /* mag */ } };
export async function laadVragen() { if (!vragen) { const d = await (await fetch('data/vragen.json')).json(); vragen = d.onderwerpen.filter((o) => o.naam && Array.isArray(o.vragen)).map((o) => ({ ...o, icoon: o.icoon || 'quiz', vragen: o.vragen.filter((v) => v.v && Array.isArray(v.a) && v.a.length === 4) })).filter((o) => o.vragen.length >= 3); } return vragen; }

class Studio extends Toneel {
  constructor(spelers) {
    super({ fov: 34 }); const s = this.scene, L = new Lampjes(), n = spelers.length; s.background = new THREE.Color('#1b0a2e'); this.omgevingSterk = 0.4; basisLicht(s, { vanaf: [3, 12, 10], bereik: 12, zon: 1.9, hemel: 0.8 });
    s.add(bouw((b) => { b.cil(11, 11.4, 0.3, '#5a0c1d', { y: -0.15, seg: 48 }); b.cil(10.2, 10.2, 0.04, '#8a1a7a', { y: 0.02, seg: 48, laag: 'glans' }); for (let i = 0; i < 18; i++) { const a = Math.PI + 0.35 + i / 17 * (Math.PI - 0.7); b.doos(2.1, 9, 0.35, i % 2 ? '#b3122b' : '#7d0b1d', { x: Math.cos(a) * 11, y: 4.4, z: Math.sin(a) * 9 + 1, ry: -a + Math.PI / 2, r: 0.15 }); } }));
    for (let i = 0; i < 18; i++) { const a = Math.PI + 0.35 + i / 17 * (Math.PI - 0.7), x = Math.cos(a) * 10.7, z = Math.sin(a) * 8.7 + 1; L.lijn([[x, 0.3, z], [x, 8.6, z]], 0.55, i % 2 ? KLEUR.goud : '#ff7ac0', { soort: 'loop', snel: 1.1, maat: 0.45 }); } L.ring(0, 0.1, 0, 10.3, 60, [KLEUR.goud, '#fff'], { soort: 'loop', snel: 1.4, maat: 0.45 });
    this.desks = spelers.map((q, i) => { const br = Math.min(2.1, 15 / n), x = (i - (n - 1) / 2) * br - 0.4, p = new Poppetje(q.pop, { geenFiets: true, ruimte: br }); p.obj.position.set(x, 0, 2.2); s.add(p.obj); const g = bouw((b) => { b.doos(Math.min(1.5, br * 0.86), 1.0, 0.6, q.kleur, { y: 0.5, r: 0.1, laag: 'glans' }); b.doos(Math.min(1.6, br * 0.92), 0.1, 0.75, KLEUR.goud, { y: 1.02, r: 0.04, laag: 'metaal' }); b.cil(0.13, 0.15, 0.1, KLEUR.rood, { y: 1.1, z: 0.05, laag: 'glans' }); }); g.position.set(x, 0, 2.95); s.add(g); const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), new THREE.MeshBasicMaterial({ color: '#3a2030' })); lamp.position.set(x, 0.55, 3.3); s.add(lamp); return { s: q, p, lamp }; });
    this.eppo = new Eppo(); this.eppo.obj.position.set((n - 1) / 2 * Math.min(2.1, 15 / n) + 2.1, 0, 2.3); this.eppo.obj.rotation.y = -0.35; this.eppo.obj.scale.setScalar(0.85); s.add(this.eppo.obj, L.maak()); const w = Math.max(5, n * Math.min(2.1, 15 / n) + 3.6); this.zetCamera([0.4, 4.9, 7.2 + w * 0.78], [0.4, 3.3 + w * 0.05, 0]);
  }
  zet(q, kleur) { const d = this.desks.find((x) => x.s === q); if (d) d.lamp.material.color.set(kleur); }
  alle(kleur) { for (const d of this.desks) d.lamp.material.color.set(kleur); }
  update(dt) { for (const d of this.desks) d.p.update(dt); this.eppo.update(dt); super.update(dt); }
}

export async function quizRonde(spel, s) {
  const { klok, groep, motor, dia } = spel, alle = await laadVragen(); let St; await ui.gordijn(() => { ui.alles_weg(); ui.stripWeg(true); St = new Studio(spel.spelers); motor.zet(St); geluid.muziek('show'); geluid.sfeer(null); });
  // onderwerp kiezen
  let lijst = alle; if (lijst.length > 12) { const vers = schud(alle.filter((o) => !spel.vorigeOnderwerp.includes(o.naam))); lijst = [...vers, ...schud(alle.filter((o) => spel.vorigeOnderwerp.includes(o.naam)))].slice(0, 12); }
  groep.kijk(`${s.naam} kiest het onderwerp`, 'Hersens alvast warmdraaien.', 'quiz', s); const toon = ui.keuze(`${s.naam}, kies een onderwerp`, lijst.map((o) => ({ ic: o.icoon, naam: o.naam }))); document.getElementById('kaarten').classList.toggle('klein', lijst.length > 4); document.getElementById('kaarten').classList.toggle('mini', lijst.length > 8); document.querySelector('.kaartrij').style.setProperty('--n', Math.min(4, lijst.length));
  const a = await groep.vraag(s, { s: 'keuze', titel: 'Kies een onderwerp', twee: true, opties: lijst.map((o) => ({ ic: o.icoon, naam: o.naam })) }, { tijd: 25, keur: (d) => lijst[d.i], bot: () => ({ i: heel(0, lijst.length - 1) }) }); toon(a.i); const O = lijst[a.i]; spel.vorigeOnderwerp = [...spel.vorigeOnderwerp, O.naam].slice(-3); await klok.wacht(1.2); ui.kaarten(null);
  await dia.zeg(St.eppo, trek('QUIZ_ONDERWERP', O.naam, spel.regels.denktijd), { gebaar: 'juich' });
  let v3 = schud(O.vragen.filter((v) => !gebruikt.has(v.v))); if (v3.length < 3) { O.vragen.forEach((v) => gebruikt.delete(v.v)); v3 = [...v3, ...schud(O.vragen.filter((v) => !v3.includes(v)))]; } v3 = v3.slice(0, 3); v3.forEach((v) => gebruikt.add(v.v)); bewaar(); const punten = new Map(spel.spelers.map((x) => [x, 0])), T = spel.regels.denktijd;
  for (let i = 0; i < 3; i++) {
    const volg = schud([0, 1, 2, 3]), v = { v: v3[i].v, a: volg.map((q) => v3[i].a[q]) }, juist = volg.indexOf(0), leden = spel.spelers.slice(); geluid.muziek('quiz'); St.alle('#3a2030'); groep.kijk(`Vraag ${i + 1}`, v.v, 'quiz'); let k = ui.quizbord(v, i + 1, 3, { onderwerp: O.naam, ic: O.icoon, verberg: true }); geluid.fx('whoosh'); await klok.wacht(1.4 + v.v.length * 0.028); k.querySelectorAll('.qa').forEach((q, j) => { klok.wacht(j * 0.12).then(() => { q.style.visibility = 'visible'; geluid.fx('kaart', { min: 0 }); }); }); await klok.wacht(0.5);
    const t0 = klok.t, balk = k.querySelector('.balk i'), antw = new Map(), tel = Array(4).fill(0); let klaar = false; const bl = klok.elk(() => { const f = Math.max(0, 1 - (klok.t - t0) / T); balk.style.transform = `scaleX(${f})`; const rest = Math.ceil(f * T); k.querySelector('.binnen').textContent = `${antw.size} van ${leden.length} binnen`; if (rest <= 5 && rest !== k._r) { k._r = rest; geluid.fx('tik'); } return klaar || f <= 0; });
    await Promise.all(leden.map(async (x) => { const r = await groep.vraag(x, { s: 'quiz', vraag: v.v, opties: v.a }, { soort: 'antw', tijd: T, keur: (d) => Number.isInteger(d.i) && d.i >= 0 && d.i < 4, denk: 2 + T * [0.3, 0.2, 0][groep.sterkte ?? 1], denkPlus: T * 0.5, bot: () => ({ i: x.auto && Math.random() < [0.26, 0.36, 0.55][groep.sterkte ?? 1] ? juist : x.auto ? heel(0, 3) : -1 }) }); const i2 = r.telaat && !x.auto ? -1 : r.i; antw.set(x, { i: i2, t: klok.t - t0 }); if (i2 >= 0) { tel[i2]++; St.zet(x, KLEUR.goud); geluid.fx('klaar', { min: 0.08 }); const d = St.desks.find((q) => q.s === x); d?.p.emote('zwaai', 0.7); } })); klaar = true; await bl; await klok.wacht(0.25);
    // antwoord tonen
    geluid.muziek('show'); k.querySelectorAll('.qa').forEach((q, j) => { q.classList.add(j === juist ? 'goed' : 'fout'); q.querySelector('em').textContent = tel[j] || ''; }); let goed = 0; for (const [x, r] of antw) { const ok = r.i === juist, p = ok ? Math.round(500 + 500 * Math.max(0, 1 - r.t / T)) : 0; punten.set(x, punten.get(x) + p); if (ok) { goed++; x.stat.quizgoed++; } groep.bij(x, { juist, goed: ok, tekst: ok ? `Goed! +${p} punten` : r.i < 0 ? 'Te laat!' : 'Helaas, fout.' }); const d = St.desks.find((q) => q.s === x); if (d) { d.lamp.material.color.set(ok ? '#3fe07a' : '#ff3d4f'); d.p.zet(ok ? 'juich' : 'balen'); } } geluid.fx(goed ? 'goed' : 'fout'); if (goed) geluid.fx('applaus', { n: 30 }); St.eppo.doe(goed ? 'juich' : 'schud'); await klok.wacht(2.8); for (const d of St.desks) d.p.zet('staan');
    if (i < 2) { const r = [...punten].sort((x, y) => y[1] - x[1]).slice(0, 5); let nr = 0; ui.ranglijst('Tussenstand', r.map(([x, p], j) => { if (!j || p !== r[j - 1][1]) nr = j + 1; return { s: x, nr, score: `${p} punten` }; })); geluid.fx('jingle'); await klok.wacht(2.3); }
  }
  const rijen = spel.prijzen([...punten].map(([x, p]) => ({ spelers: [x], score: p, tekst: `${p} punten`, niks: !p }))); await spel.uitslag(`Quiz: ${O.naam}`, rijen, 'quiz'); return { rijen, weg: () => St.weg() };
}
export { icoon, kies, tint, TAU, D };
