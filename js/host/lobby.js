// De lobby: een casinohal in kerstsfeer waar iedereen rondloopt tot het spel begint.
import { THREE, alsSneeuw, bouw, KLEUR, Lampjes, tint, klem, tussen, kies, TAU, zaadje, kerstboom, vlag, bord, gloed, hoekVerschil, doek, textuur, schud } from '../gedeeld/hulp.js';
import { basisLicht } from '../gedeeld/licht.js';
import { Poppetje, DANS } from '../gedeeld/poppetje.js';
import { objectInfo, EMOTES } from '../gedeeld/onderdelen.js';
import { Toneel, sneeuwval, EASE } from './motor.js';
import * as D from './decor.js';
import { geluid } from './geluid.js';
import { ui } from './ui.js';
import { Discovloer, KopVanJut, Kanon, Lobbybal, Merkjes } from './lobbyspul.js';

const P = Math.PI, B = 12.6, Zv = -7.2, Za = 7.4;     // loopgebied: x van -B tot B, z van Zv (achter) tot Za (voor)
const SPEECH = { links: ['We moeten linksaf!', 'Dit komt in een commissie.', 'Daar heb ik geen actieve herinnering aan.', 'Rechtsaf? Nooit!', 'Eerst een onderzoek.'], rechts: ['We moeten rechtsaf!', 'Ik was het niet.', 'Dat staat zo in het akkoord.', 'Linksaf? Onbespreekbaar!', 'Geen tijd, talkshow.'] };
const LEES = ['"En toen kwam er nog een eierbal."', '"Hoofdstuk 1: Moi."', '"Hoofdstuk 2: Nog es moi."', '"Het was mistig in Marum."', '"Ze aten nog lang en vettig."'];

// Wat gebeurt er als je op B drukt? Ook gebruikt op andere plekken waar poppetjes vrij rondlopen.
export function objectActie(toneel, p, praat, anderen = []) {
  const id = p.handId || p.object.id, v = p.plek('hR'), d = toneel.deeltjes, hier = p.obj.position; p.doeActie(1);
  const naast = p.vriendHouder ? p.vriendHouder.getWorldPosition(new THREE.Vector3()).setY(0.7) : v;
  switch (id) {
    case 'telefoon': geluid.fx('camera'); d.spuit({ pos: v, soort: 'vonk', n: 14, kleur: '#fff', snel: 3, maat: 0.5, leven: 0.3 }); p.emote('schouders', 1.5); break;
    case 'hond': geluid.fx('hond'); break; case 'kat': geluid.fx('kat'); break; case 'tijger': case 'dino': geluid.fx('brul'); d.spuit({ pos: naast, soort: 'rook', n: 6, snel: 1.5, maat: 0.3 }); anderen.forEach((q) => { if (q !== p && q.obj.position.distanceTo(hier) < 2.6) q.schrik?.(); }); break;
    case 'fatbike': geluid.fx('fietsbel'); p.sprint = 1.1; break;
    case 'sigaret': geluid.fx('zwiep'); d.spuit({ pos: p.plek('hoofd'), soort: 'rook', n: 9, snel: 0.5, op: 0.9, maat: 0.32, leven: 1.8, kleur: '#dfe5ec' }); break;
    case 'wijn': case 'bier': case 'cola': geluid.fx('slurp'); if (Math.random() < 0.3) setTimeout(() => geluid.fx('boer'), 700); break;
    case 'toverstaf': { geluid.fx('toverij'); d.spuit({ pos: v, soort: 'vonk', n: 40, kleur: ['#ffe25a', '#ff7ac0', '#7fd4ff'], snel: 3, op: 1.5, leven: 1.1 }); const q = anderen.filter((x) => x !== p && x.obj.position.distanceTo(hier) < 4).sort((a, b) => a.obj.position.distanceTo(hier) - b.obj.position.distanceTo(hier))[0]; if (q) { q.emote(kies(Object.keys(DANS)), 3); d.spuit({ pos: q.plek('hoofd'), soort: 'vonk', n: 30, kleur: ['#ffe25a', '#ff7ac0'], snel: 2 }); } break; }
    case 'kwast': geluid.fx('verf'); toneel.klodder?.(hier, p.obj.rotation.y); break;
    case 'boek': geluid.fx('kaart'); praat?.(kies(LEES)); break;
    case 'alien': geluid.fx('alien'); d.spuit({ pos: naast, soort: 'vonk', n: 26, kleur: '#8dff6a', snel: 2.4, op: 1 }); break;
    case 'cobra': { geluid.fx('lont'); let t = 0; const lont = toneel.elk.push((dt) => { t += dt; if (t < 1.1) { d.spuit({ pos: p.plek('hR').setY(p.plek('hR').y + 0.2), soort: 'vonk', n: 2, kleur: '#ffcf5a', snel: 1.4, leven: 0.3 }); } else if (t < 90) { t = 99; toneel.elk.splice(toneel.elk.indexOf(f), 1); const q = p.plek('hR'); geluid.fx('knal'); toneel.schud = 0.45; d.spuit({ pos: q, soort: 'vonk', n: 70, kleur: ['#fff2b0', '#ff9a1f', '#ff4d2e'], snel: 9, maat: 0.5, leven: 0.7 }); d.spuit({ pos: q, soort: 'rook', n: 26, snel: 3, maat: 1, kleur: '#4a4650', leven: 2 }); p.stemming = 'verbaasd'; setTimeout(() => { p.stemming = null; }, 2500); for (const x of anderen) if (x.obj.position.distanceTo(hier) < 4.2) x.omver?.(hier); } }); const f = toneel.elk[lont - 1]; break; }
    case 'sap': geluid.fx('fluitje'); p.sprint = 1; break;
    case 'links': case 'rechts': geluid.fx('klik'); praat?.(kies(SPEECH[id])); break;
    case 'eierbal': geluid.fx('slurp'); d.spuit({ pos: p.plek('hoofd'), n: 10, kleur: ['#c98438', '#8a4f1f'], snel: 1.5, maat: 0.07 }); break;
    default: p.emote('zwaai', 1.6); geluid.fx('spring');
  }
}

export class Lobby extends Toneel {
  constructor(app) {
    super({ fov: 36 }); this.contactVloer = [{ y: 0, vak: [-15.4, 15.4, -11, 10] }]; this.app = app; this.klok = app.motor.klok; this.wie = new Map(); this.ballen = []; this.plekken = []; this.bouw(); this.zetCamera([0, 15, 24], [0, 0.5, -1.5]); this.nummer = 0; this.klodders = [];
  }

  bouw() {
    const s = this.scene, L = new Lampjes(); s.fog = new THREE.Fog('#2b2440', 34, 88); this.hemel = D.lucht('#0a1530', '#33244f', '#e0704a', 120); s.add(this.hemel);
    basisLicht(s, { vanaf: [6, 18, 12], bereik: 17, zon: 1.55, hemel: 0.7, lucht: '#ffd9b8', grond: '#6a1a2a', map: 2048 });
    for (const [x, k] of [[-9, '#ff5a6e'], [0, '#ffc53d'], [9, '#4fb4ff']]) { const l = new THREE.PointLight(k, 60, 16, 1.7); l.position.set(x, 5, -5); s.add(l); }

    // tapijt met patroon
    const c = doek(512, 512, (x) => { x.fillStyle = '#8c1026'; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { x.save(); x.translate(128 + i * 256, 128 + j * 256); x.strokeStyle = '#d29a2e'; x.lineWidth = 9; x.beginPath(); x.moveTo(0, -118); x.lineTo(118, 0); x.lineTo(0, 118); x.lineTo(-118, 0); x.closePath(); x.stroke(); x.fillStyle = (i + j) % 2 ? '#6b0a1b' : '#14593a'; x.beginPath(); x.moveTo(0, -92); x.lineTo(92, 0); x.lineTo(0, 92); x.lineTo(-92, 0); x.closePath(); x.fill(); x.strokeStyle = '#ffd77a'; x.lineWidth = 7; x.lineCap = 'round'; for (let q = 0; q < 3; q++) { x.rotate(P / 3); x.beginPath(); x.moveTo(-46, 0); x.lineTo(46, 0); x.moveTo(26, 0); x.lineTo(40, -14); x.moveTo(26, 0); x.lineTo(40, 14); x.moveTo(-26, 0); x.lineTo(-40, -14); x.moveTo(-26, 0); x.lineTo(-40, 14); x.stroke(); } x.restore(); } });
    const vloer = new THREE.Mesh(new THREE.PlaneGeometry(31, 21), new THREE.MeshStandardMaterial({ map: textuur(c, { herhaal: [7.75, 5.25] }), roughness: 0.92 })); vloer.rotation.x = -P / 2; vloer.position.set(0, 0, -0.5); vloer.receiveShadow = true; s.add(vloer);
    const sneeuw = new THREE.Mesh(new THREE.CircleGeometry(80, 40), new THREE.MeshStandardMaterial({ color: '#7f8fb8', roughness: 1 })); alsSneeuw(sneeuw); sneeuw.rotation.x = -P / 2; sneeuw.position.y = -0.12; sneeuw.receiveShadow = true; s.add(sneeuw);

    s.add(bouw((b) => {
      for (const z of [-11, 10]) b.doos(31.6, 0.3, 0.4, KLEUR.goud, { y: 0.02, z, r: 0.08, laag: 'metaal' }); for (const x of [-15.6, 15.6]) b.doos(0.4, 0.3, 21, KLEUR.goud, { x, y: 0.02, z: -0.5, r: 0.08, laag: 'metaal' });
      // podium
      b.doos(9.2, 0.7, 3.6, '#5a0c1d', { y: 0.35, z: -9.3, r: 0.12 }); b.doos(9.3, 0.12, 3.7, '#a8652f', { y: 0.74, z: -9.3, r: 0.05, laag: 'glans' }); for (let i = 0; i < 3; i++) b.doos(2.4, 0.24 * (3 - i), 0.34, '#7a1428', { y: 0.12 * (3 - i), z: -7.4 + i * 0.32 - 0.0, r: 0.04 });
      for (const q of [-1, 1]) { b.cil(0.34, 0.4, 7.4, KLEUR.goud, { x: q * 4.95, y: 3.7, z: -10.2, laag: 'glans' }); b.cil(0.55, 0.55, 0.3, KLEUR.goud, { x: q * 4.95, y: 7.4, z: -10.2, laag: 'glans' }); for (let i = 0; i < 6; i++) b.bol(0.5, i % 2 ? '#b3122b' : '#8a0d20', { x: q * (4.55 - i * 0.26), y: 3.6, z: -10.75, sy: 6.4, sx: 0.55, sz: 0.55 }); }
      b.doos(9.4, 6.4, 0.2, '#1c1a45', { y: 3.9, z: -11.2, r: 0.05 }); for (let i = 0; i < 46; i++) b.bol(0.05 + (i % 3) * 0.03, i % 4 ? '#ffe9a8' : '#ffb14d', { x: Math.sin(i * 12.9) * 3.6, y: 1.6 + ((i * 0.618) % 1) * 4.6, z: -11.08, laag: 'gloei', seg: 6 }); b.bol(0.85, '#ffe08a', { x: 2.3, y: 5.2, z: -11.1, sz: 0.1, laag: 'gloei' });
      b.doos(11, 0.9, 0.7, '#8a0d20', { y: 7.0, z: -10.5, r: 0.2 }); for (let i = 0; i < 10; i++) b.bol(0.62, i % 2 ? '#b3122b' : '#9a1026', { x: -4.95 + i * 1.1, y: 6.6, z: -10.35, sy: 0.75, sz: 0.4 });
      // sneeuwhoop, cadeaus, paaltjes
      const r = zaadje(7); for (let i = 0; i < 12; i++) b.bol(0.55 + r() * 0.35, KLEUR.sneeuw, { x: -11.6 + r() * 2 - 1, y: 0.15 + r() * 0.3, z: 5.4 + r() * 1.4 - 0.7 }); for (let i = 0; i < 7; i++) b.bol(0.16, '#fff', { x: -10.4 + r() * 0.8, y: 0.15, z: 6.3 + r() * 0.8 });
      D.sneeuwpop(b, -13.7, 3.4, 1, { ry: 0.6 }); for (const [x, z, q, k, l] of [[10.3, 5.4, 0.9, KLEUR.rood], [11.1, 3.7, 1.1, KLEUR.groen], [10.6, 6.6, 0.7, '#1d6fd1', '#fff'], [12.6, 2.95, 0.7, KLEUR.roze, '#fff'], [-8.45, -8.75, 0.8, KLEUR.groen], [8.5, -10.6, 0.9, KLEUR.rood, '#fff']]) D.cadeau(b, x, 0, z, q, k, l, x);
      kerstboom(b, 5.4, { x: 13.1, z: 5.6 }, L, 2); kerstboom(b, 4.6, { x: -14.0, z: 7.6 }, L, 3); kerstboom(b, 5.0, { x: -14.2, z: -8.8 }, L, 4); kerstboom(b, 5.0, { x: 14.3, z: -9.0 }, L, 5); kerstboom(b, 3.4, { x: -7.0, z: -9.8 }, L, 6); kerstboom(b, 3.4, { x: 6.4, z: -12.3 }, L, 7);
      D.palm(b, -17.2, -3, 5.5, L); D.palm(b, 17, -4, 6, L); D.palm(b, 17.5, 5, 5, L); D.palm(b, -17.8, 5, 5.4, L);
    }));
    L.rand(9.4, 6.2, -10.0, 0.5, [KLEUR.goud, KLEUR.rood], { y: 4.0, maat: 0.5 }); L.lijn([[-4.6, 0.78, -7.42], [4.6, 0.78, -7.42]], 0.42, '#fff2c0', { soort: 'loop', snel: 1.5, maat: 0.42, richt: 'voor' });
    for (const z of [-11, 10]) L.lijn([[-15.6, 0.22, z], [15.6, 0.22, z]], 0.8, [KLEUR.goud, KLEUR.rood, '#3fd27f'], { soort: 'knipper', snel: 3, maat: 0.4 }); for (const x of [-15.6, 15.6]) L.lijn([[x, 0.22, -11], [x, 0.22, 10]], 0.8, [KLEUR.goud, KLEUR.rood, '#3fd27f'], { soort: 'knipper', snel: 3, maat: 0.4 });
    // slingers boven de zaal
    for (const [a, b] of [[[-14, 7.5, -9], [0, 8.4, 1]], [[14, 7.5, -9], [0, 8.4, 1]], [[-15, 6.5, 7], [0, 8.4, 1]], [[15, 6.5, 7], [0, 8.4, 1]]]) L.lijn([a, b], 0.7, [KLEUR.goud, KLEUR.rood, '#4fc3ff', '#7dffa0'], { soort: 'twinkel', snel: 1.4, maat: 0.5, zak: 1.9 });

    // borden
    const titel = bord('NoWe PARTY!', { w: 1024, h: 230, breed: 9.2, kleur: KLEUR.goud, achter: '#4d0613', rand: '#ff5b6e', y: 8.6, z: -10.2 }); s.add(titel); L.rand(9.4, 2.2, -10.1, 0.4, ['#fff2c0', KLEUR.goud], { y: 8.6, soort: 'loop', snel: 1.6, maat: 0.5 });
    const g1 = D.neonShowgirl(5.6), g2 = D.neonShowgirl(5.6); g1.position.set(-10.2, 3.6, -11.4); g2.position.set(10.2, 3.6, -11.4); g2.scale.x = -1; s.add(g1, g2); this.beweeg = [g1, g2];
    for (const [x, k] of [[-10.2, '#ff5a6e'], [10.2, '#ff5a6e']]) s.add(gloed(k, 9, { x, y: 6.4, z: -11.8, sterk: 0.28 }));

    // fruitautomaten
    this.automaten = [-12.2, -10.6, -9.0, -7.4].map((x, i) => { const plek = { x, z: -7.9 }, a = D.automaat([KLEUR.rood, KLEUR.groen, '#1d6fd1', '#c2417e'][i], L, plek); a.position.set(x, 0, -7.9); s.add(a); this.plekken.push({ x, z: -6.9, r: 0.95, label: 'Gokken', ...(i === 1 ? { ic: 'slot', mx: -9.8, mz: -7.2, hoog: 3.5 } : {}), doe: (w) => this.gok(a, w) }); return a; });
    const bar = D.bar(); bar.position.set(9.8, 0, -7.6); s.add(bar); this.plekken.push({ x: 9.6, z: -6.0, r: 2.3, label: 'Drankje', ic: 'glas', mx: 11.6, mz: -6.9, hoog: 2.6, doe: (w) => this.tap(w) });
    const kast = new Poppetje({ g: 'm', huid: 1, haar: 'kaalmetrand', haarkleur: 7, hoed: 'kerstmuts', gezicht: 'blij', baard: 'kerstman', makeup: 'geen', top: 'smoking', topkleur: 0, broek: 'net', broekkleur: 0, schoen: 'net', obj: 'geen' }, { schaduw: false }); kast.obj.position.set(9.4, 0.12, -8.5); s.add(kast.obj); this.npc = [kast];
    const juke = D.jukebox(); juke.position.set(14.1, 0, -1.4); juke.rotation.y = -P / 2; s.add(juke); L.ring(14.1, 1.2, -1.4, 0.75, 14, [KLEUR.goud, '#ff5fa2'], { vlak: 'zy', soort: 'loop', snel: 1.4, maat: 0.3 }); this.platen = ['lobby', 'bord', 'kermis', 'gok', 'titel']; this.plaat = 0; this.plekken.push({ x: 12.4, z: -1.4, r: 1.35, label: 'Ander liedje', ic: 'muziek', mx: 13.9, mz: -1.4, hoog: 2.8, doe: (w) => { this.plaat = (this.plaat + 1) % this.platen.length; geluid.fx('klik'); geluid.muziek(this.platen[this.plaat]); w.p.emote('schouders', 2.5); } });
    const muur = D.snackmuur(); muur.position.set(-14.4, 0, -1.6); muur.rotation.y = P / 2; s.add(muur); this.plekken.push({ x: -12.6, z: -1.6, r: 1.6, label: 'Eierbal', ic: 'eierbal', mx: -14.0, mz: -1.6, hoog: 4.0, doe: (w) => { geluid.fx('munt'); w.p.pak('eierbal'); w.leenT = 25; this.praat(w, kies(['Lekker heet!', 'Met mosterd, toch?', 'Au, mien tong!', 'Beter wordt het niet.'])); } });
    this.plekken.push({ x: -10.4, z: 5.6, r: 1.9, label: 'Sneeuwbal', ic: 'sneeuwbal', mx: -11.6, mz: 5.4, hoog: 1.9, doe: (w) => { w.p.pak('sneeuwbal'); w.bal = true; w.leenT = 40; geluid.fx('verf'); } }, { x: 11.6, z: 5.2, r: 2.0, label: 'Schudden', ic: 'boom', mx: 13.1, mz: 5.6, hoog: 6.4, doe: (w) => { geluid.fx('beving'); this.schud = 0.12; const v = new THREE.Vector3(12.8, 4, 5.6); this.deeltjes.spuit({ pos: v, soort: 'sneeuw', n: 90, kleur: '#fff', snel: 2.4, straal: 1.2, leven: 2.2, grond: 0.05, maat: 0.2 }); this.deeltjes.spuit({ pos: v, n: 16, snel: 3, straal: 1, grond: 0.05 }); this.praat(w, kies(['Oeps.', 'Het sneeuwt!', 'Daar gaat de piek.'])); } }, { x: 0, z: -6.6, r: 1.9, label: 'Optreden', ic: 'ster', mx: 0, mz: -8.2, hoog: 3.4, doe: (w) => this.optreden(w) });

    // dansvloer en speelgoed
    this.vloer = new Discovloer(s, L); this.spiegel = [this.vloer.glansvlak]; this.jut = new KopVanJut(this, L, 13.5, 2.2); this.kanon = new Kanon(this, -5.9, 6.5); this.bal = new Lobbybal(this, 6.6, 4.9, { x: 9.3, z: 6.2, br: 2.3 });
    this.plekken.push({ x: 12.0, z: 2.6, r: 1.25, label: 'Kop van Jut', ic: 'hamer', mx: 13.5, mz: 2.4, hoog: 7.2, doe: (w) => this.jut.begin(w) }, { x: -5.9, z: 5.5, r: 1.45, label: 'Het kanon in', ic: 'kanon', mx: -5.9, mz: 6.5, hoog: 3.3, doe: (w) => this.kanon.schiet(w) });
    this.balPlek = { x: 0, z: 0, r: 0, label: 'Schieten', doe: (w) => this.bal.schop(w) }; this.dansPlek = { x: 0, z: 0.7, r: 0, label: 'Dansen', ic: 'dans', mx: 0, mz: -2.2, hoog: 3.7, doe: (w) => this.dansje(w) };
    this.merkjes = new Merkjes(this); this.merkjes.zet([...this.plekken, this.dansPlek, { x: 9.3, z: 6.2, ic: 'voetbal', hoog: 2.0, label: '' }]);

    // danseressen op het podium
    [-2.6, 0, 2.6].forEach((x, i) => { const p = new Poppetje({ g: 'v', huid: [1, 5, 3][i], haar: ['lang', 'knotje', 'staart'][i], haarkleur: [4, 0, 5][i], hoed: 'veren', gezicht: ['lachen', 'knipoog', 'blij'][i], baard: 'geen', makeup: 'lippen', top: 'santa', topkleur: 0, broek: 'tutu', broekkleur: 0, schoen: 'hakken', obj: 'geen' }); p.obj.position.set(x, 0.8, -9.5); p.dansNr = i; s.add(p.obj); this.npc.push(p); });
    this.vlaggen = [['groningen', -5.9, -8.4], ['drenthe', 5.9, -8.4], ['drenthe', -15.4, 1.4], ['groningen', 15.4, 1.6], ['groningen', -9.6, 9.4], ['drenthe', 9.6, 9.4]].map(([n, x, z]) => { const v = vlag(n, 1.9, 1.27, { stok: 4.6 }); v.position.set(x, 0, z); s.add(v); return v; });

    // skyline
    for (const o of [{ x: -26, z: -26, b: 7, h: 15, kleur: '#5b2340', tekst: 'HOTEL\nRODEN', zaad: 3, th: 330 }, { x: -15, z: -29, b: 6, h: 11, kleur: '#23405f', tekst: 'BINGO', zaad: 4, tk: '#7fe0ff', tr: '#2f9bff' }, { x: -5, z: -32, b: 8, h: 18, kleur: '#6d3a1f', tekst: 'LEEK\nLAS VEGAS', zaad: 5, th: 330, dak: 'koepel' }, { x: 7, z: -30, b: 7, h: 13, kleur: '#3f2a5e', tekst: 'CASINO\nPEIZE', zaad: 6, th: 330, tk: '#ff8fd0' }, { x: 17, z: -28, b: 6, h: 16, kleur: '#1f4d3d', tekst: 'NORG\nPALACE', zaad: 7, th: 330, tk: '#9dffb0', tr: '#1fa35c' }, { x: 27, z: -25, b: 7, h: 12, kleur: '#5a2230', tekst: 'ZUIDHORN\nGRAND', zaad: 8, th: 330 }]) s.add(D.gebouw(o, L));
    const wiel = D.reuzenrad(null, 5, 12); wiel.position.set(36, 0, -30); wiel.rotation.y = -0.6; s.add(wiel); const toren = D.martinitoren(L, { x: -38, z: -30 }); s.add(toren); this.beweeg.push(wiel, toren);
    s.add(L.maak(), sneeuwval(700, 60, 16, 44));
  }

  // ---------------------------------------------------------------- spelers
  zetSpeler(sp) {
    let w = this.wie.get(sp); const nieuw = !w; if (nieuw) { w = { s: sp, v: new THREE.Vector3(), leenT: 0, denk: 0, plek: null, om: 0, h: 0, vy: 0 }; w.p = new Poppetje(sp.pop); const a = this.nummer++ * 1.1; w.p.obj.position.set(Math.sin(a) * 2.4 + 0.5, 0, 3 + Math.cos(a) * 1.4); w.p.obj.scale.setScalar(1.18); this.scene.add(w.p.obj); this.wie.set(sp, w); w.label = ui.label(sp.naam, sp.kleur); } else { w.p.stel(sp.pop); w.label.textContent = sp.naam; }
    w.p.omver = (van) => this.omver(w, van); w.p.schrik = () => { w.p.stemming = 'verbaasd'; w.vy = 3; this.klok.wacht(1.2).then(() => { w.p.stemming = null; }); };
    this.deeltjes.spuit({ pos: w.p.obj.position.clone().setY(1), n: 40, snel: 5 }); this.deeltjes.spuit({ pos: w.p.obj.position.clone().setY(1), soort: 'rook', n: 14, snel: 2.4, maat: 0.8, kleur: '#fff' }); geluid.fx('meedoen'); if (nieuw) w.p.emote('juich', 1.8); this.bediening(sp); return w;
  }
  haalWeg(sp) { const w = this.wie.get(sp); if (!w) return; this.deeltjes.spuit({ pos: w.p.obj.position.clone().setY(1), soort: 'rook', n: 16, snel: 2, kleur: '#fff' }); w.p.weg(); w.label.remove(); this.wie.delete(sp); }
  bediening(sp) { const o = objectInfo(sp.pop.obj); this.app.groep.scherm(sp, { s: 'pad', lobby: 1, stick: 'vrij', titel: '', sub: 'Loop rond en probeer alles uit.', magKlaar: this.magKlaar, klaar: sp.klaar, knoppen: [{ k: 'B', letter: 'B', tekst: o.actie || 'Zwaaien', kleur: '#c9820a' }, { k: 'A', letter: 'A', tekst: 'Springen', kleur: '#1fa35c' }] }); const w = this.wie.get(sp); if (w) w.aLabel = 'Springen'; }
  praat(w, tekst) { w.ballon?.remove(); w.ballon = ui.label(tekst, w.s.kleur, 'praat'); w.ballonT = 2.4; }
  omver(w, van) { if (w.om > 0) return; w.om = 1.3; w.p.stopEmote(); const d = w.p.obj.position.clone().sub(van).setY(0); if (d.lengthSq() < 0.01) d.set(Math.random() - 0.5, 0, 1); d.normalize().multiplyScalar(6); w.v.copy(d); w.vy = 4; w.p.stemming = 'verbaasd'; w.p.klap({ vx: d.x * 0.9, vy: 5, vz: d.z * 0.9, draai: 7, duur: 0.75, grond: 0, plof: () => geluid.fx('plof', { min: 0.12, v: 0.6 }) }); }

  knop(sp, k) {
    const w = this.wie.get(sp); if (!w || w.om > 0) return; if (w.slag && k === 'A') { w.slag(); return; } if (w.vast) return; if (k === 'B') { objectActie(this, w.p, (t) => this.praat(w, t), [...this.wie.values()].map((x) => x.p)); return; }
    if (w.bal) { this.gooi(w); return; } if (w.plek) { if (!w.bezig) w.plek.doe(w); return; } if (w.h <= 0.01) { w.vy = 5.4; geluid.fx('spring'); }
  }
  emote(sp, id) { const w = this.wie.get(sp); if (!w || !DANS[id] || w.om > 0) return; w.v.set(0, 0, 0); w.p.snelheid = 0; w.p.emote(id, id === 'zwaai' ? 2.4 : id === 'juich' ? 2.6 : 7); }
  gooi(w) { w.bal = false; w.p.pak(); w.leenT = 0; const r = w.p.obj.rotation.y, m = bouw((b) => b.bol(0.15, '#fff', {})); m.position.copy(w.p.obj.position).setY(1.3); this.scene.add(m); w.p.zet('gooi'); this.klok.wacht(0.45).then(() => { if (w.p.pose === 'gooi') w.p.zet('staan'); }); geluid.fx('zwiep'); this.ballen.push({ m, v: new THREE.Vector3(Math.sin(r) * 11, 2.6, Math.cos(r) * 11), van: w, t: 0 }); }
  async gok(a, w) { if (a.bezig) return; a.bezig = true; w.bezig = true; w.p.obj.rotation.y = P; const win = Math.random() < 0.3, x = Math.floor(Math.random() * 6), uit = win ? [x, x, x] : schud([0, 1, 2, 3, 4, 5]).slice(0, 3); await a.draai(this.klok, uit, (n, o) => geluid.fx(n, o)); if (win) { geluid.fx('jackpot'); this.deeltjes.spuit({ pos: a.position.clone().setY(1.2).add(new THREE.Vector3(0, 0, 0.6)), n: 60, kleur: [KLEUR.goud, '#ffe08a', '#c98a12'], snel: 6, maat: 0.22 }); w.p.emote('juich', 2.4); this.praat(w, 'JACKPOT!'); } else { geluid.fx('womp'); this.praat(w, kies(['Bijna!', 'Nog eentje dan...', 'Dat ding is stuk.', 'Volgende keer raak.'])); } a.bezig = false; w.bezig = false; }
  async optreden(w) { if (this.artiest) return; this.artiest = w; w.bezig = true; const o = w.p.obj, van = o.position.clone(), naar = new THREE.Vector3(0, 0.8, -8.3); w.vast = true; geluid.fx('spring'); await this.klok.beweeg(0.6, (f) => { o.position.lerpVectors(van, naar, f); o.position.y += Math.sin(f * P) * 1.2; }); o.rotation.y = 0; w.p.emote(kies(['stuiter', 'heupen', 'telefoondans', 'molen']), 5); geluid.fx('applaus'); for (let i = 0; i < 4; i++) { this.deeltjes.spuit({ pos: naar.clone().add(new THREE.Vector3(tussen(-3, 3), 2, 0)), n: 30, snel: 5 }); await this.klok.wacht(1.1); } geluid.fx('applaus'); const terug = new THREE.Vector3(0, 0, -5.6); const nu = o.position.clone(); await this.klok.beweeg(0.5, (f) => { o.position.lerpVectors(nu, terug, f); o.position.y += Math.sin(f * P) * 1; }); w.vast = false; w.bezig = false; w.h = 0; this.artiest = null; }
  // De bar: de barman draait zich om en schuift je een glas toe. Elke vijfde is een rondje voor iedereen.
  tap(w) {
    if (this.tapT > this.t) return; this.tapT = this.t + 0.5; const b = this.npc[0], d = w.p.obj.position; b.obj.rotation.y = Math.atan2(d.x - b.obj.position.x, d.z - b.obj.position.z); b.emote('zwaai', 1.2); this.rondje = (this.rondje || 0) + 1; w.slokken = (w.slokken || 0) + 1; const g = bouw((q) => { q.cil(0.13, 0.11, 0.3, '#ffb52e', { laag: 'glans' }); q.bol(0.13, '#fffdf4', { y: 0.16, sy: 0.5 }); }); g.scale.setScalar(1.5); const y = 1.4, x0 = 7.4, x1 = klem(d.x, 7.6, 11.8); this.scene.add(g); geluid.fx('glas');
    this.klok.beweeg(0.5, (f) => g.position.set(x0 + (x1 - x0) * f, y, -7.3)).then(() => { this.scene.remove(g); if (!this.wie.has(w.s)) return; w.p.pak(kies(['bier', 'wijn', 'cola'])); w.leenT = 25; geluid.fx('slurp'); this.praat(w, w.slokken % 4 === 0 ? kies(['Hik!', 'Staat de vloer scheef?', 'Ik zie twee Eppo’s.']) : kies(['Proost!', 'Doe mij d’r ook ain.', 'Op de gezondheid!', 'Die is van het huis.', 'Lekker, lutje potje.'])); if (w.slokken % 4 === 0) w.dizzy = 7; });
    if (this.rondje % 5 === 0) this.klok.wacht(0.9).then(() => { geluid.fx('fanfare'); this.deeltjes.spuit({ pos: new THREE.Vector3(9.6, 3, -6.4), n: 90, snel: 8 }); for (const q of this.wie.values()) { if (q.vast) continue; q.p.pak('bier'); q.leenT = 25; } this.praat(w, 'Rondje van de zaak!'); });
  }
  // Iedereen op de discovloer danst mee, in de maat en met dezelfde pas.
  dansje(w) { const l = [...this.wie.values()].filter((q) => this.vloer.erop(q.p.obj.position) && !q.vast && !q.bezig && q.om <= 0), id = kies(['stuiter', 'heupen', 'telefoondans', 'molen', 'schouders', 'robot', 'schlager'].filter((x) => x !== this.pas)); this.pas = id; for (const q of l) { q.v.set(0, 0, 0); q.p.snelheid = 0; q.p.obj.rotation.y = 0; q.p.emote(id, 6); if (!q.s.auto) this.app.groep.tril(q.s, 25); } this.vloer.feest = 6; geluid.fx('jingle', { min: 1.5 }); const o = w.p.obj.position; this.deeltjes.spuit({ pos: o.clone().setY(1.4), soort: 'vonk', n: 24 + l.length * 8, kleur: ['#ff5fb0', '#5fc8ff', KLEUR.goud], snel: 5 }); if (l.length >= 3) { geluid.fx('applaus', { n: 50, min: 3 }); for (const x of [-4.6, 4.6]) this.deeltjes.spuit({ pos: new THREE.Vector3(x, 0.4, -2.4), n: 50, snel: 8 }); this.praat(w, 'DANSFEEST!'); } }
  klodder(pos, r) { const k = kies([KLEUR.rood, KLEUR.goud, KLEUR.groen, '#1d6fd1', KLEUR.roze]), m = new THREE.Mesh(new THREE.CircleGeometry(1, 14), new THREE.MeshStandardMaterial({ color: k, roughness: 0.35, polygonOffset: true, polygonOffsetFactor: -3 })); const p = m.geometry.attributes.position; for (let i = 1; i < p.count; i++) { const f = 0.75 + Math.abs(Math.sin(i * 2.7)) * 0.5; p.setXY(i, p.getX(i) * f, p.getY(i) * f); } m.rotation.x = -P / 2; m.scale.setScalar(tussen(0.35, 0.6)); m.position.set(pos.x + Math.sin(r) * 0.8, 0.075 + this.klodders.length * 0.0004, pos.z + Math.cos(r) * 0.8); m.receiveShadow = true; this.scene.add(m); this.klodders.push(m); if (this.klodders.length > 40) { const o = this.klodders.shift(); this.scene.remove(o); o.geometry.dispose(); o.material.dispose(); } }

  bot(w, dt) {   // computerspelers slenteren rond en gek doen
    w.denk -= dt; const o = w.p.obj.position; if (w.denk < 0) { w.denk = tussen(2, 5); const r = Math.random(); if (r < 0.3 && w.h <= 0.01) { w.doel = null; this.emote(w.s, kies(EMOTES)[0]); w.denk = 5; } else if (r < 0.5) { const q = Math.random() < 0.25 ? { x: tussen(-4, 4), z: tussen(-1.5, 3) } : kies(this.plekken); w.doel = [q.x, q.z, true]; } else if (r < 0.62) { w.doel = null; this.knop(w.s, 'B'); } else w.doel = [tussen(-8, 8), tussen(-4, 6), false]; }
    const j = { x: 0, y: 0 }; if (w.doel) { const dx = w.doel[0] - o.x, dz = w.doel[1] - o.z, L = Math.hypot(dx, dz); if (L < 0.5) { if (w.doel[2]) this.knop(w.s, 'A'); w.doel = null; } else { j.x = dx / L * 0.75; j.y = -dz / L * 0.75; } } if (w.bal && Math.random() < dt * 0.5) this.knop(w.s, 'A'); return j;
  }

  update(dt) {
    const alle = [...this.wie.values()], mid = new THREE.Vector3(); let uit = 0;
    for (const w of alle) {
      const o = w.p.obj, s = w.s; let j = s.auto ? this.bot(w, dt) : s.joy; w.om = Math.max(0, w.om - dt); if (w.om === 0 && w.p.stemming === 'verbaasd' && w.vy === 0) w.p.stemming = null;
      if (!w.vast) {
        if (w.dizzy > 0) { w.dizzy -= dt; const h = Math.sin(this.t * 2.3) * 0.9, c = Math.cos(h), q = Math.sin(h), jx = j.x * c - j.y * q; j = { x: jx, y: j.x * q + j.y * c }; o.rotation.z = Math.sin(this.t * 5) * 0.13; if (w.dizzy <= 0) o.rotation.z = 0; }
        const L = Math.hypot(j.x, j.y), v = (w.p.sprint > 0 ? 9 : w.p.fiets ? 6 : 4.7); if (w.p.sprint > 0) w.p.sprint -= dt; const f = 1 - Math.exp(-dt * (w.om > 0 ? 1.6 : 11)); const kan = w.om > 0 || w.bezig ? 0 : 1; w.v.x += ((w.om > 0 ? 0 : j.x * v * kan) - w.v.x) * f; w.v.z += ((w.om > 0 ? 0 : -j.y * v * kan) - w.v.z) * f;
        o.position.x = klem(o.position.x + w.v.x * dt, -B, B); o.position.z = klem(o.position.z + w.v.z * dt, Zv, Za); if (L > 0.1 && kan) { o.rotation.y += hoekVerschil(o.rotation.y, Math.atan2(j.x, -j.y)) * (1 - Math.exp(-dt * 13)); w.p.stopEmote(); }
        w.vy -= 17 * dt; w.h += w.vy * dt; if (w.h <= 0) { if (w.vy < -4) geluid.fx('land', { min: 0.1 }); w.h = 0; w.vy = 0; } o.position.y = w.h; w.p.snelheid = w.om > 0 ? 0 : Math.hypot(w.v.x, w.v.z) / 3.4; w.schopT = (w.schopT || 0) - dt; if (!['gooi'].includes(w.p.pose) && w.schopT <= 0) w.p.zet(w.om <= 0 && w.h > 0.05 && !w.p.fiets ? 'spring' : 'staan');
        // niet door de spullen heen
        for (const [x, z, r] of [[13.1, 5.6, 1.3], [-11.6, 5.4, 1.1], [-5.9, 6.7, 1.15], [9.8, 6.2, 0.95]]) if (r) { const dx = o.position.x - x, dz = o.position.z - z, q = Math.hypot(dx, dz); if (q < r) { o.position.x = x + dx / q * r; o.position.z = z + dz / q * r; } } if (o.position.x > 6.8 && o.position.z < -5.9) o.position.z = -5.9; if (o.position.x < -6.4 && o.position.z < -6.7) o.position.z = -6.7;
        for (const q of alle) if (q !== w && !q.vast) { const dx = o.position.x - q.p.obj.position.x, dz = o.position.z - q.p.obj.position.z, a = Math.hypot(dx, dz) || 0.01; if (a < 0.85) { const k = (0.85 - a) / 2; o.position.x += dx / a * k; o.position.z += dz / a * k; q.p.obj.position.x -= dx / a * k; q.p.obj.position.z -= dz / a * k; } }
        w.plek = null; let best = 9; for (const q of this.plekken) { const a = Math.hypot(q.x - o.position.x, q.z - o.position.z); if (a < q.r && a < best) { best = a; w.plek = q; } } if (!w.plek && this.vloer.erop(o.position)) w.plek = this.dansPlek; { const b = this.bal.p; if (b.y < 1.5 && Math.hypot(b.x - o.position.x, b.z - o.position.z) < 1.35 && !this.bal.rust) w.plek = this.balPlek; } const lb = w.slag ? 'Slaan!' : w.bal ? 'Gooien' : w.plek ? w.plek.label : 'Springen'; if (lb !== w.aLabel && !s.bot) { w.aLabel = lb; this.app.groep.bij(s, { teksten: { A: lb } }); }
      }
      if (w.leenT > 0) { w.leenT -= dt; if (w.leenT <= 0) { w.p.pak(); w.bal = false; } if (w.p.handId !== w.handWas && !s.bot) { this.app.groep.bij(s, { teksten: { B: { bier: 'Proosten', wijn: 'Slok nemen', cola: 'Slok nemen', eierbal: 'Hapje nemen' }[w.p.handId] || objectInfo(s.pop.obj).actie || 'Zwaaien' } }); } } w.handWas = w.p.handId;
      w.p.update(dt); mid.add(o.position); for (const q of alle) uit = Math.max(uit, Math.abs(o.position.x - q.p.obj.position.x) * 0.62, Math.abs(o.position.z - q.p.obj.position.z));
      const boven = o.position.clone(); boven.y += 2.75; ui.volgLabel(w.label, boven, this.camera); if (w.ballon) { w.ballonT -= dt; boven.y += 0.55; ui.volgLabel(w.ballon, boven, this.camera); if (w.ballonT < 0) { w.ballon.remove(); w.ballon = null; } }
    }
    for (const b of this.ballen.slice()) { b.t += dt; b.v.y -= 9 * dt; b.m.position.addScaledVector(b.v, dt); let raak = b.m.position.y < 0.1 || b.t > 3; for (const w of alle) if (w !== b.van && w.p.obj.position.clone().setY(1).distanceTo(b.m.position) < 0.95) { raak = true; this.omver(w, b.m.position.clone().sub(b.v.clone().multiplyScalar(0.1)).setY(0)); this.app.groep.tril(w.s, [60, 40, 60]); } if (raak) { geluid.fx('sneeuwbal'); this.deeltjes.spuit({ pos: b.m.position, soort: 'sneeuw', n: 22, snel: 3.4, maat: 0.2 }); this.scene.remove(b.m); this.ballen.splice(this.ballen.indexOf(b), 1); } }
    // dansvloer, speelgoed, danseressen
    this.vloer.update(dt, this.t, alle.map((w) => w.p.obj.position)); this.jut.update(dt); this.bal.update(dt, alle); for (const q of this.beweeg) q.beweeg(dt, this.t); for (const v of this.vlaggen) v.wapper(this.t);
    this.npc.forEach((p) => { if (p.dansNr !== undefined && !p.emoteNu) { this.choreo = this.choreo || 0; p.emote(['heupen', 'schouders', 'stuiter', 'telefoondans', 'molen'][Math.floor(this.t / 8) % 5], 8 - this.t % 8); } p.update(dt); });
    // camera houdt iedereen in beeld
    if (!this.vasteCamera) { const n = alle.length || 1; mid.divideScalar(n); if (!alle.length) mid.set(0, 0, -1); const a = klem(12.5 + uit * 1.15, 15, 25); const sch = this.app.qrZicht ? -a * 0.1 : 0; this.volg([mid.x * 0.55 + sch * 0.9, 1.5 + a * 0.52, mid.z * 0.5 + a * 0.92], [mid.x * 0.6 + sch, 1.5, mid.z * 0.5 - 1.6], 1.8); }
    super.update(dt); this.merkjes.update(this.t, alle, !this.vasteCamera);
  }
  _k = new THREE.Color();
  stop() { this.merkjes.weg(); for (const w of this.wie.values()) { w.p.weg(); w.label.remove(); w.ballon?.remove(); } this.wie.clear(); }
}
export { EASE, tint };
