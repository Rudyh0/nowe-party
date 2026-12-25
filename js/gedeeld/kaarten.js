// MOI!: het kaartspel van het bruine café. Hier staan de kaarten en hun tekeningen; het grote scherm en de telefoon gebruiken dezelfde.
// Een kaart is { i, t, n }: volgnummer, plaatje (0 t/m 3, of -1 voor een joker) en hoeveel het er zijn (1 t/m 6) of welke pestkaart het is.
const TAU = Math.PI * 2, Z = '#2b140c';
export const TEKENS = [
  { id: 'bal', naam: 'Kerstballen', k: '#e0304a', d: '#9c1129' }, { id: 'ster', naam: 'Sterren', k: '#2f7de0', d: '#154a9c' },
  { id: 'ei', naam: 'Eierballen', k: '#f59a2e', d: '#b95c0c' }, { id: 'bier', naam: 'Biertjes', k: '#27a862', d: '#0f6a3a' },
];
export const PEST = { pauze: 'Plaspauze', keer: 'Andersom', pak: 'Pak er 2', cola: 'Bacardi-cola', rondje: 'Rondje!' };
export const joker = (k) => k.t < 0;
export function maakStok(keer = 1) { const l = []; let i = 0; for (let q = 0; q < keer; q++) { for (let t = 0; t < 4; t++) { for (let n = 1; n <= 6; n++) l.push([t, n], [t, n]); l.push([t, 'pauze'], [t, 'keer'], [t, 'pak'], [t, 'pak']); } for (let j = 0; j < 4; j++) l.push([-1, 'cola']); l.push([-1, 'rondje'], [-1, 'rondje']); } return l.map(([t, n]) => ({ i: i++, t, n })); }
export const zelfde = (a, b) => a.t >= 0 && a.t === b.t && a.n === b.n;
// Mag deze kaart erop? kl: het plaatje dat nu geldt, schuld: hoeveel kaarten er nog gepakt moeten worden.
export function magOp(k, top, kl, schuld) { return schuld > 0 ? k.n === 'pak' : joker(k) || k.t === kl || (!joker(top) && k.n === top.n); }

// ------------------------------------------------------------ plaatjes, met de straal als maat en het midden op 0,0
const lijn = (x, w = 0.12) => { x.lineWidth = w; x.strokeStyle = Z; x.lineJoin = x.lineCap = 'round'; x.stroke(); };
const rond = (x, a, b, r, k) => { x.beginPath(); x.arc(a, b, r, 0, TAU); x.fillStyle = k; x.fill(); };
const tekst = (x, t, a, b, m, k) => { x.save(); x.translate(a, b); x.scale(m / 60, m / 60); x.font = '60px Lilita, Impact, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = k; x.fillText(t, 0, 0); x.restore(); };   // op ware grootte tekenen, anders lopen de letters uit elkaar
const PLAAT = {
  bal(x) {
    x.beginPath(); x.arc(0, -0.86, 0.13, 0, TAU); lijn(x, 0.24); x.lineWidth = 0.1; x.strokeStyle = '#ffd65e'; x.stroke(); x.beginPath(); x.roundRect(-0.24, -0.82, 0.48, 0.28, 0.06); x.fillStyle = '#ffd65e'; x.fill(); lijn(x, 0.1);
    x.save(); x.beginPath(); x.arc(0, 0.18, 0.76, 0, TAU); x.fillStyle = '#fff6e2'; x.fill(); x.clip(); x.fillStyle = '#e0304a'; x.fillRect(-1, -0.1, 2, 0.56); x.fillStyle = '#ffd65e'; for (let i = -3; i <= 3; i++) { x.beginPath(); x.moveTo(i * 0.27, -0.02); x.lineTo(i * 0.27 + 0.13, 0.18); x.lineTo(i * 0.27, 0.38); x.lineTo(i * 0.27 - 0.13, 0.18); x.fill(); } x.fillStyle = 'rgba(90,20,30,.16)'; x.beginPath(); x.arc(0.3, 0.5, 0.86, 0, TAU); x.arc(-0.1, 0.06, 0.86, 0, TAU, true); x.fill(); x.restore();
    x.beginPath(); x.arc(0, 0.18, 0.76, 0, TAU); lijn(x); x.save(); x.rotate(-0.6); x.beginPath(); x.ellipse(-0.36, -0.28, 0.2, 0.1, 0, 0, TAU); x.fillStyle = 'rgba(255,255,255,.95)'; x.fill(); x.restore();
  },
  ster(x) {
    x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.46 : 1; x.lineTo(Math.cos(a) * r, 0.06 + Math.sin(a) * r); } x.closePath(); const g = x.createLinearGradient(0, -1, 0, 1); g.addColorStop(0, '#fff0a0'); g.addColorStop(0.5, '#ffd23f'); g.addColorStop(1, '#f5a416'); x.fillStyle = g; x.fill(); lijn(x, 0.13);
    x.beginPath(); x.moveTo(0, -0.66); x.lineTo(-0.2, -0.2); x.lineTo(-0.62, -0.14); x.lineTo(-0.1, 0.02); x.closePath(); x.fillStyle = 'rgba(255,255,255,.6)'; x.fill();
  },
  ei(x) {   // doorgesneden eierbal: korst, ragout, eiwit en een geel hart
    rond(x, 0, 0, 0.94, '#b4702a'); for (let i = 0; i < 40; i++) { const a = i * 2.4, r = 0.76 + (i % 4) * 0.05; rond(x, Math.cos(a) * r, Math.sin(a) * r, 0.05 + (i % 3) * 0.018, i % 2 ? '#e2a04c' : '#85481a'); }
    x.beginPath(); x.arc(0, 0, 0.94, 0, TAU); lijn(x); rond(x, 0, 0, 0.7, '#d99a4e'); x.beginPath(); x.ellipse(0, 0.01, 0.57, 0.53, 0.2, 0, TAU); x.fillStyle = '#fffdf4'; x.fill(); x.lineWidth = 0.05; x.strokeStyle = 'rgba(120,70,20,.5)'; x.stroke(); rond(x, 0.05, 0.03, 0.3, '#ffbe1f'); x.beginPath(); x.ellipse(-0.05, -0.07, 0.11, 0.07, -0.6, 0, TAU); x.fillStyle = '#fff2b8'; x.fill();
  },
  bier(x) {   // een fluitje met een flinke schuimkraag
    x.beginPath(); x.moveTo(-0.52, -0.72); x.lineTo(-0.36, 0.86); x.quadraticCurveTo(0, 1.0, 0.36, 0.86); x.lineTo(0.52, -0.72); x.closePath(); const g = x.createLinearGradient(-0.5, 0, 0.5, 0); g.addColorStop(0, '#ffd34d'); g.addColorStop(0.55, '#ffb21c'); g.addColorStop(1, '#e98d0b'); x.fillStyle = g; x.fill(); lijn(x);
    x.beginPath(); x.moveTo(-0.32, -0.2); x.lineTo(-0.23, 0.68); x.lineWidth = 0.13; x.strokeStyle = 'rgba(255,255,255,.75)'; x.stroke(); for (const [a, b] of [[0.1, 0.5], [0.22, 0.1], [-0.02, 0.2], [0.16, -0.16], [0.04, 0.72]]) rond(x, a, b, 0.055, 'rgba(255,255,255,.7)');
    x.beginPath(); x.moveTo(-0.6, -0.36); x.bezierCurveTo(-0.86, -0.62, -0.62, -0.98, -0.36, -0.84); x.bezierCurveTo(-0.22, -1.1, 0.16, -1.08, 0.24, -0.88); x.bezierCurveTo(0.56, -1.04, 0.84, -0.66, 0.6, -0.4); x.bezierCurveTo(0.5, -0.22, 0.34, -0.36, 0.22, -0.34); x.bezierCurveTo(0.1, -0.12, -0.06, -0.3, -0.16, -0.32); x.bezierCurveTo(-0.32, -0.16, -0.5, -0.24, -0.6, -0.36); x.closePath(); x.fillStyle = '#fffdf6'; x.fill(); lijn(x);
  },
  cola(x) {   // longdrinkglas met cola, ijsblokjes, schijf limoen en een rietje
    x.save(); x.translate(0.2, -0.62); x.rotate(0.22); x.beginPath(); x.roundRect(-0.07, -0.62, 0.14, 0.9, 0.05); x.fillStyle = '#ff4d63'; x.fill(); lijn(x, 0.08); x.restore();
    x.beginPath(); x.moveTo(-0.52, -0.62); x.lineTo(-0.4, 0.92); x.quadraticCurveTo(0, 1.02, 0.4, 0.92); x.lineTo(0.52, -0.62); x.closePath(); x.fillStyle = 'rgba(235,246,255,.95)'; x.fill(); x.save(); x.clip(); const g = x.createLinearGradient(0, -0.4, 0, 1); g.addColorStop(0, '#8a4520'); g.addColorStop(0.35, '#4d1f10'); g.addColorStop(1, '#2a0f0a'); x.fillStyle = g; x.fillRect(-1, -0.36, 2, 2); for (const [a, b, h] of [[-0.18, -0.26, 0.3], [0.2, -0.12, -0.35], [-0.08, 0.16, 0.7]]) { x.save(); x.translate(a, b); x.rotate(h); x.beginPath(); x.roundRect(-0.17, -0.17, 0.34, 0.34, 0.07); x.fillStyle = 'rgba(225,242,255,.62)'; x.fill(); x.lineWidth = 0.05; x.strokeStyle = 'rgba(255,255,255,.9)'; x.stroke(); x.restore(); } for (const [a, b] of [[0.18, 0.4], [-0.2, 0.55], [0.05, 0.7], [0.25, 0.68]]) rond(x, a, b, 0.045, 'rgba(255,220,190,.6)'); x.restore();
    x.beginPath(); x.moveTo(-0.52, -0.62); x.lineTo(-0.4, 0.92); x.quadraticCurveTo(0, 1.02, 0.4, 0.92); x.lineTo(0.52, -0.62); x.closePath(); lijn(x); x.beginPath(); x.moveTo(-0.36, -0.4); x.lineTo(-0.27, 0.66); x.lineWidth = 0.09; x.strokeStyle = 'rgba(255,255,255,.55)'; x.stroke();
    x.save(); x.translate(-0.5, -0.62); rond(x, 0, 0, 0.36, '#3fae3a'); x.beginPath(); x.arc(0, 0, 0.36, 0, TAU); lijn(x, 0.09); rond(x, 0, 0, 0.28, '#eaffb8'); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; x.beginPath(); x.moveTo(Math.cos(a) * 0.05, Math.sin(a) * 0.05); x.arc(0, 0, 0.24, a + 0.1, a + TAU / 8 - 0.1); x.closePath(); x.fillStyle = '#9fdc4a'; x.fill(); } x.restore();
  },
  pauze(x) {   // toiletdeur met een hartje en een rol papier
    x.beginPath(); x.roundRect(-0.6, -0.92, 1.2, 1.84, 0.1); x.fillStyle = '#8a5230'; x.fill(); lijn(x); x.beginPath(); for (const k of [-0.2, 0.2]) { x.moveTo(k, -0.84); x.lineTo(k, 0.86); } x.lineWidth = 0.05; x.strokeStyle = 'rgba(40,15,5,.45)'; x.stroke(); x.beginPath(); x.moveTo(0, -0.14); x.bezierCurveTo(-0.6, -0.54, -0.22, -0.88, 0, -0.56); x.bezierCurveTo(0.22, -0.88, 0.6, -0.54, 0, -0.14); x.fillStyle = '#2b140c'; x.fill(); rond(x, 0.42, 0.16, 0.08, '#ffd65e');
    x.beginPath(); x.roundRect(-0.36, 0.08, 0.66, 0.42, 0.08); x.fillStyle = '#fffdf6'; x.fill(); lijn(x, 0.08); tekst(x, 'WC', -0.03, 0.31, 0.38, Z);
  },
  keer(x) { for (const h of [0, Math.PI]) { x.save(); x.rotate(h); x.beginPath(); x.arc(0, 0, 0.66, Math.PI * 1.06, Math.PI * 1.8); x.lineCap = 'butt'; x.lineWidth = 0.52; x.strokeStyle = Z; x.stroke(); x.beginPath(); x.moveTo(0.98, -0.62); x.lineTo(0.78, 0.18); x.lineTo(0.12, -0.3); x.closePath(); x.fillStyle = '#fffdf6'; x.fill(); lijn(x, 0.2); x.beginPath(); x.arc(0, 0, 0.66, Math.PI * 1.09, Math.PI * 1.84); x.lineCap = 'butt'; x.lineWidth = 0.32; x.strokeStyle = '#fffdf6'; x.stroke(); x.beginPath(); x.moveTo(0.98, -0.62); x.lineTo(0.78, 0.18); x.lineTo(0.12, -0.3); x.closePath(); x.fill(); x.restore(); } },
  pak(x) { for (const [a, h, k] of [[-0.24, -0.2, '#ffd65e'], [0.22, 0.16, '#fffdf6']]) { x.save(); x.translate(a, a * 0.2); x.rotate(h); x.beginPath(); x.roundRect(-0.46, -0.74, 0.92, 1.44, 0.14); x.fillStyle = k; x.fill(); lijn(x); x.restore(); } x.save(); x.translate(0.22, 0.04); x.rotate(0.16); tekst(x, '+2', 0, 0.04, 0.72, '#c21d36'); x.restore(); },
  rondje(x) { x.save(); x.scale(0.62, 0.62); for (const [a, b, h] of [[-0.86, 0.1, -0.16], [0.86, 0.1, 0.16], [0, 0.3, 0]]) { x.save(); x.translate(a, b); x.rotate(h); PLAAT.bier(x); x.restore(); } x.restore(); x.save(); x.translate(0, 0.86); x.beginPath(); x.ellipse(0, 0, 0.98, 0.17, 0, 0, TAU); x.fillStyle = '#c98a3a'; x.fill(); lijn(x, 0.09); x.restore(); },
};
export function plaatje(x, naam, a, b, r, draai = 0) { x.save(); x.translate(a, b); x.rotate(draai); x.scale(r, r); PLAAT[naam](x); x.restore(); }

// ------------------------------------------------------------ kaarten
const STIP = { 1: [[0, 0]], 2: [[0, -1], [0, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
function rand(x, w, h) { x.beginPath(); x.roundRect(w * 0.012, w * 0.012, w * 0.976, h - w * 0.024, w * 0.11); x.fillStyle = '#fff8e6'; x.fill(); x.lineWidth = w * 0.016; x.strokeStyle = '#4a2413'; x.stroke(); }
const vlak = (x, w, h) => { const m = w * 0.062; x.beginPath(); x.roundRect(m, m, w - m * 2, h - m * 2, w * 0.075); };
function viltje(x, a, b, r) { x.beginPath(); for (let i = 0; i <= 72; i++) { const q = i / 72 * TAU, s = r * (1 + Math.cos(q * 18) * 0.022); x.lineTo(a + Math.cos(q) * s, b + Math.sin(q) * s); } x.closePath(); x.fillStyle = '#fff3d2'; x.fill(); x.lineWidth = r * 0.045; x.strokeStyle = Z; x.stroke(); x.beginPath(); x.arc(a, b, r * 0.87, 0, TAU); x.lineWidth = r * 0.035; x.strokeStyle = 'rgba(160,90,30,.55)'; x.stroke(); }   // bierviltje achter een pestkaart
function naam(x, t, a, b, br, m) { x.textAlign = 'center'; x.textBaseline = 'middle'; const f = () => { x.font = `${m}px Lilita, Impact, sans-serif`; }; f(); while (m > 6 && x.measureText(t).width > br) { m *= 0.95; f(); } x.lineJoin = 'round'; x.lineWidth = m * 0.24; x.strokeStyle = Z; x.strokeText(t, a, b); x.fillStyle = '#fff'; x.fillText(t, a, b); }
export function tekenKaart(x, w, h, k) {
  x.save(); rand(x, w, h); x.save(); vlak(x, w, h); x.clip();
  if (joker(k)) TEKENS.forEach((t, i) => { x.beginPath(); x.moveTo(w / 2, h * 0.47); x.arc(w / 2, h * 0.47, h, i * TAU / 4 + 0.6, (i + 1) * TAU / 4 + 0.61); x.closePath(); x.fillStyle = t.k; x.fill(); });
  else { const t = TEKENS[k.t], g = x.createRadialGradient(w / 2, h * 0.4, w * 0.1, w / 2, h / 2, h * 0.62); g.addColorStop(0, t.k); g.addColorStop(1, t.d); x.fillStyle = g; x.fillRect(0, 0, w, h); x.globalAlpha = 0.1; x.fillStyle = '#fff'; const s = w * 0.115; for (let i = -1; i < 12; i++) for (let j = -1; j < 18; j++) if ((i + j) % 2 === 0) { x.beginPath(); x.moveTo(i * s, j * s - s * 0.34); x.lineTo(i * s + s * 0.34, j * s); x.lineTo(i * s, j * s + s * 0.34); x.lineTo(i * s - s * 0.34, j * s); x.fill(); } x.globalAlpha = 1; }
  x.restore();
  if (typeof k.n === 'number') { const p = STIP[k.n], r = k.n === 1 ? w * 0.34 : k.n === 2 ? w * 0.24 : k.n === 3 ? w * 0.2 : w * 0.175, dx = w * (k.n === 3 ? 0.2 : 0.21), dy = h * (k.n === 6 ? 0.285 : k.n === 2 ? 0.225 : k.n === 3 ? 0.27 : 0.255); for (const [a, b] of p) plaatje(x, TEKENS[k.t].id, w / 2 + a * dx, h / 2 + b * dy, r); }
  else { const y = h * 0.44, r = w * 0.4; viltje(x, w / 2, y, r); plaatje(x, k.n, w / 2, y, r * (k.n === 'rondje' ? 0.72 : k.n === 'cola' ? 0.68 : 0.62)); naam(x, PEST[k.n].toUpperCase(), w / 2, h * 0.865, w * 0.82, w * 0.16); if (!joker(k)) { plaatje(x, TEKENS[k.t].id, w * 0.175, w * 0.185, w * 0.085); } }
  x.restore();
}
export function tekenAchterkant(x, w, h) {
  x.save(); rand(x, w, h); x.save(); vlak(x, w, h); x.clip(); x.fillStyle = '#7c1424'; x.fillRect(0, 0, w, h); const s = w * 0.12; for (let i = -1; i < 11; i++) for (let j = -1; j < 16; j++) { const o = (i + j) % 2 === 0; x.fillStyle = o ? '#a3202f' : '#5d0d1c'; x.beginPath(); x.moveTo(i * s, j * s - s * 0.42); x.lineTo(i * s + s * 0.42, j * s); x.lineTo(i * s, j * s + s * 0.42); x.lineTo(i * s - s * 0.42, j * s); x.fill(); } x.restore();
  x.lineWidth = w * 0.02; x.strokeStyle = '#ffc53d'; const m = w * 0.115; x.beginPath(); x.roundRect(m, m, w - m * 2, h - m * 2, w * 0.05); x.stroke(); viltje(x, w / 2, h / 2, w * 0.33); x.translate(w / 2, h / 2); x.rotate(-0.16); naam(x, 'MOI!', 0, w * 0.01, w * 0.5, w * 0.27); x.restore();
}
