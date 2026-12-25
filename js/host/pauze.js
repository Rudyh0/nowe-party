// De plaspauze: iedere speler mag een paar keer per spel het spel stilzetten, maar alleen als er gedobbeld moet worden.
import { THREE, bouw, KLEUR, bord as neon } from '../gedeeld/hulp.js';
import { geluid } from './geluid.js';
import { ui, esc } from './ui.js';
import { pauzemuziek } from './pauzemuziek.js';
import { icoon } from '../gedeeld/iconen.js';
import { kies } from '../gedeeld/hulp.js';

export const PAUZEDUUR = 7 * 60;   // seconden
export const PAUZES = {
  plas: { naam: 'Plasje', doet: 'is even plassen', bord: 'BEZET', praat: ['De Dixi is van Eppo. Laat hem netjes achter.', 'Handen wassen, want straks zit iedereen weer aan de pepernoten.', 'Zit je op dreef? Het spel wacht netjes op je.', 'Staand of zittend, daar bemoeien wij ons niet mee.'] },
  poep: { naam: 'Poepje', doet: 'zit op de grote pot', bord: 'BEZET', praat: ['Dit kan even duren. Er zit een eierbal in de weg.', 'Zeven minuten. Dat moet lukken met genoeg vezels.', 'Raampje open, alsjeblieft.', 'Goed nadenken over de volgende worp, daar op de troon.'] },
  peuk: { naam: 'Peukje', doet: 'rookt een peukje', bord: 'ROOKPLEK', praat: ['Buiten is het koud. Doe een jas aan!', 'Peuk in de bak, niet in de bloempot.', 'Het rookhok staat uit de wind. Meestal.', 'Douwe wilde ook mee, maar die rookt alleen als hij verliest.'] },
  drank: { naam: 'Drankje', doet: 'haalt wat te drinken', bord: 'DE BAR', praat: ['Neem je voor de rest ook wat mee?', 'Glühwein, biertje of ranja. Alles mag.', 'Wie loopt, die schenkt.', 'Vergeet de borrelnootjes niet.'] },
};
const tijd = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

function hokje(soort) {
  const dixi = soort === 'plas' || soort === 'poep', g = new THREE.Group(), k = dixi ? '#2f7fd6' : soort === 'peuk' ? '#6b7683' : '#c4283a';
  g.add(bouw((b) => {
    if (dixi) { b.doos(1.75, 2.9, 1.6, k, { y: 1.55, r: 0.08, laag: 'glans' }); b.doos(1.9, 0.18, 1.75, '#23282f', { y: 0.09, r: 0.04 }); b.doos(1.9, 0.34, 1.75, '#f4f7fb', { y: 3.1, r: 0.14 }); b.cil(0.1, 0.1, 0.5, '#5a6470', { x: 0.6, y: 3.45, z: -0.5 }); b.doos(1.3, 2.35, 0.06, '#4b97e6', { y: 1.4, z: 0.81, r: 0.04, laag: 'glans' }); b.doos(0.16, 0.34, 0.1, '#23282f', { x: 0.48, y: 1.4, z: 0.87 }); b.cil(0.07, 0.07, 0.05, '#ff3d4f', { x: 0.48, y: 1.49, z: 0.93, rx: Math.PI / 2, laag: 'gloei' }); for (let i = 0; i < 4; i++) b.doos(0.7, 0.05, 0.05, '#1d5aa8', { y: 2.2 + i * 0.09, z: 0.85, r: 0 }); b.doos(2.0, 0.1, 1.85, KLEUR.sneeuw, { y: 3.3, r: 0.05 }); }
    else { for (const x of [-1.15, 1.15]) for (const z of [-0.7, 0.75]) b.cil(0.07, 0.07, 3.1, '#7a4a2a', { x, y: 1.55, z }); b.doos(2.4, 1.5, 0.08, soort === 'peuk' ? '#9fb4c6' : '#8a5530', { y: 1.0, z: -0.7, r: 0.02 }); for (let i = 0; i < 6; i++) b.doos(0.46, 0.12, 2.0, i % 2 ? '#fff6e6' : k, { x: -1.15 + i * 0.46, y: 3.12, z: 0.02, rx: 0.09, r: 0.02 }); b.doos(2.6, 0.08, 2.0, KLEUR.sneeuw, { y: 3.21, rx: 0.09, r: 0.04 });
      if (soort === 'peuk') { b.cil(0.16, 0.13, 0.9, '#c5cede', { x: 0.85, y: 0.45, z: 0.6, laag: 'metaal' }); b.cil(0.14, 0.14, 0.05, '#e8d9b8', { x: 0.85, y: 0.91, z: 0.6 }); } else { b.doos(0.7, 0.1, 0.6, '#7a4a2a', { x: 0.95, y: 1.0, z: 0.55, r: 0.03 }); b.cil(0.06, 0.06, 1, '#5a3a22', { x: 0.95, y: 0.5, z: 0.55 }); for (const [x, z] of [[0.8, 0.6], [1.08, 0.45]]) { b.cil(0.085, 0.07, 0.26, '#f5b52a', { x, y: 1.18, z, laag: 'glans' }); b.cil(0.09, 0.09, 0.06, '#fff8ea', { x, y: 1.33, z }); } } }
  })); const n = neon(PAUZES[soort].bord, { w: 520, h: 130, breed: dixi ? 1.3 : 1.9, kleur: '#fff', achter: '#1b1030', rand: KLEUR.goud, y: dixi ? 2.66 : 3.02, z: dixi ? 0.86 : 1.12 }); g.add(n); return g;
}

export class Pauze {
  constructor(spel) { this.spel = spel; this.groep = spel.groep; this.moment = false; this.nu = null; this.wens = null; this.doos = document.getElementById('pauze'); this.doos.querySelector('button').onclick = () => { geluid.fx('klik'); this.stop(); }; }
  // Laat op elke telefoon zien of er nu gepauzeerd mag worden, en hoe vaak nog.
  knop(s) { this.groep.naar(s, { t: 'pauzeknop', n: s.pauzes || 0, aan: this.moment && !this.nu && s.pauzes > 0 }); }
  knoppen() { for (const s of this.spel.spelers) this.knop(s); }
  open(s) { this.moment = true; this.knoppen(); if (this.wens) { const [x, k] = this.wens; this.wens = null; if (this.mag(x)) this.start(x, k); } void s; }
  dicht() { if (!this.moment) return; this.moment = false; this.knoppen(); }
  mag(s) { return this.spel.spelers.includes(s) && !s.bot && s.pauzes > 0; }
  vraag(s, soort) { if (!PAUZES[soort] || this.nu || !this.mag(s)) return; if (this.moment) this.start(s, soort); else if (!this.wens) { this.wens = [s, soort]; this.groep.meld(s, 'Er is al gedobbeld. Je pauze begint bij de volgende beurt.'); } }
  start(s, soort) {
    const S = this.spel, B = S.bord, p = B.poppen.get(s), P = PAUZES[soort], n = this.nu = { s, soort, eind: Date.now() + PAUZEDUUR * 1000, terug: null }; s.pauzes--; S.klok.rust = true; this.knoppen(); geluid.rustig(true); geluid.sfeer(null); geluid.muziek(!S.regels.pauzemuziek || pauzemuziek.start() ? null : 'lobby'); ui.stripWeg(true); document.getElementById('banner').innerHTML = '';
    if (p) { const h = n.hok = hokje(soort), o = p.obj.position; h.position.copy(o); h.position.y -= 0.05; B.scene.add(h); n.y = h.position.y; n.val = 0; n.dixi = soort === 'plas' || soort === 'poep'; n.p = p; n.wijk = B.uitwijk(o.clone(), p); n.stap = (dt) => this.beweeg(dt); B.elk.push(n.stap); B.kijkNaar(o.clone(), { soepel: 2.6, af: 8.4, hoog: 4.2, kijk: 0.7, x: 1.9 }); } for (const d of B.stenen || []) d.obj.visible = false;
    const D = this.doos; D.hidden = false; D.querySelector('.pz-ic').innerHTML = icoon(soort); D.querySelector('h1').innerHTML = `<i style="background:${s.kleur}"></i>${esc(s.naam)} ${P.doet}`; this.praat(); this.klok(); n.tik = setInterval(() => this.klok(), 200); for (const x of S.spelers) this.stuur(x); this.groep.tril(s, 60);
  }
  praat() { const n = this.nu, l = PAUZES[n.soort].praat; let t; do t = kies(l); while (t === n.tekst && l.length > 1); n.tekst = t; n.praatT = Date.now() + 9000; this.doos.querySelector('p').textContent = t; }
  klok() { const n = this.nu; if (!n) return; const r = Math.max(0, (n.eind - Date.now()) / 1000); this.doos.querySelector('b').textContent = tijd(Math.ceil(r)); this.doos.classList.toggle('haast', r < 30); if (Date.now() > n.praatT) this.praat(); if (r < 60 && !n.gemeld) { n.gemeld = true; this.groep.tril(n.s, [200, 100, 200]); this.groep.meld(n.s, 'Nog een minuut!'); } const h = Math.ceil(r); if (h <= 5 && h > 0 && h !== n.tel) { n.tel = h; geluid.fx('aftel'); } if (r <= 0 || !this.spel.groep.lijst.includes(n.s) || n.s.bot) this.stop(); }
  beweeg(dt) {
    const n = this.nu; if (!n?.hok) return; n.val += dt; const f = Math.min(1, n.val / 0.45), h = n.hok, q = n.val - 0.45; for (const [p, a, b] of n.wijk) { const g = Math.min(1, n.val / 0.4); p.obj.position.lerpVectors(a, b, g); p.obj.position.y += Math.sin(g * Math.PI) * 0.7; } h.position.y = n.y + (1 - f * f) * 7; if (f >= 1 && !n.plof) { n.plof = true; geluid.fx('beuk', { v: 0.6 }); if (n.dixi) n.p.obj.visible = false; else n.p.emote?.(n.soort === 'drank' ? 'juich' : 'zwaai', 2); this.spel.bord.deeltjes.spuit({ pos: h.position.clone(), soort: 'sneeuw', n: 34, kleur: ['#fff', '#dcebff'], snel: 4, op: 2, maat: 0.3 }); }
    const s = q > 0 ? 1 + 0.14 * Math.exp(-q * 6) * Math.cos(q * 22) : 1; h.scale.set(1 / Math.sqrt(s), s, 1 / Math.sqrt(s)); if (n.dixi && q > 0.8) { const w = Math.max(0, Math.sin(q * 0.9) - 0.72) * (n.soort === 'poep' ? 0.22 : 0.12); h.rotation.z = Math.sin(q * 24) * w; h.rotation.x = Math.cos(q * 19) * w * 0.5; }
    n.walm = (n.walm || 0) - dt; if (q > 0.6 && n.walm < 0 && n.soort !== 'drank') { n.walm = n.soort === 'plas' ? 1.4 : 0.5; const o = h.position.clone(); if (n.dixi) { o.y += 3.7; o.x += 0.6; o.z -= 0.5; } else { o.y += 1.7; o.z += 0.6; o.x += 0.25; } this.spel.bord.deeltjes.spuit({ pos: o, soort: 'rook', n: 2, kleur: n.soort === 'poep' ? '#9ecb5a' : '#e8edf2', snel: 0.5, op: 1.3, maat: 0.6, leven: 1.6, zwaar: -0.4 }); }
  }
  // Bericht voor één telefoon. Ook opnieuw na een verbroken verbinding.
  stuur(s) { const n = this.nu; this.groep.naar(s, n ? { t: 'pauze', aan: 1, jij: s === n.s, wie: n.s.naam, doet: PAUZES[n.soort].doet, soort: n.soort, rest: Math.max(0, Math.round((n.eind - Date.now()) / 1000)) } : { t: 'pauze', aan: 0 }); }
  terug(s) { this.stuur(s); this.knop(s); }
  verder(s) { if (this.nu?.s === s) this.stop(); }
  stop() {
    const n = this.nu, S = this.spel, B = S.bord; if (!n) return; this.nu = null; geluid.rustig(false); for (const d of B?.stenen || []) d.obj.visible = true; clearInterval(n.tik); this.doos.hidden = true; if (n.hok && B) { B.scene.remove(n.hok); n.hok.traverse((m) => m.geometry?.dispose()); B.elk.splice(B.elk.indexOf(n.stap), 1); n.p.obj.visible = true; B.deeltjes.spuit({ pos: n.hok.position.clone().setY(n.y + 1.2), soort: 'rook', n: 26, snel: 3.4, maat: 1, kleur: '#fff' }); geluid.fx('plof'); }
    if (S.beurtVan && B?.poppen.get(S.beurtVan)) { B.kijkNaar(S.beurtVan, { soepel: 3 }); this.groep.tril(S.beurtVan, [40, 60, 40]); } pauzemuziek.stop(); geluid.muziek('bord'); geluid.sfeer('dorp'); ui.stripWeg(false); S.klok.rust = false; if (n.wijk?.length) B.schik(null, 0.5); for (const x of S.spelers) this.stuur(x); this.knoppen(); ui.banner('We gaan weer verder!', S.beurtVan ? `${S.beurtVan.naam} is aan de beurt` : '', 1.6);
  }
}
