// Tekent het gezicht van een poppetje op een canvas (net als bij een Mii: ogen, mond, baard en make-up zijn 2D).
import { ster } from './hulp.js';

const T = Math.PI * 2;

export function tekenGezicht(x, M, d, st) {
  // x = canvas, M = maat (px), d = {gezicht, baard, makeup, g, haarkleur, huidDonker}, st = {dicht, praat, stemming}
  const s = M / 256;
  x.clearRect(0, 0, M, M); x.save(); x.scale(s, s);
  x.lineCap = 'round'; x.lineJoin = 'round';
  const g = st.stemming || d.gezicht;
  const oogY = 112, dx = 41, L = 128 - dx, R = 128 + dx, inkt = '#251a1c';

  // --- henna op je voorhoofd, de souvenir van Chersonissos
  if (d.henna) { x.save(); x.translate(128, 47); x.fillStyle = x.strokeStyle = '#7a2f0c'; x.globalAlpha = 0.9; x.font = '30px Lilita, Impact'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(d.henna, 0, 0); x.lineWidth = 3; for (const k of [-1, 1]) { x.beginPath(); x.moveTo(k * 34, 2); x.bezierCurveTo(k * 46, -14, k * 60, -4, k * 50, 6); x.bezierCurveTo(k * 44, 11, k * 42, 3, k * 48, 1); x.stroke(); for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(k * (62 + i * 8), 4 + i * 3, 3 - i * 0.6, 0, T); x.fill(); } } x.restore(); }

  // --- make-up onder de ogen
  if (d.makeup === 'blosjes' || d.makeup === 'clown' || g === 'aangeschoten') {
    x.globalAlpha = d.makeup === 'clown' ? 0.9 : 0.5; x.fillStyle = '#ff4f6d';
    for (const k of [L - 20, R + 20]) { x.beginPath(); x.ellipse(k, 152, 19, 13, 0, 0, T); x.fill(); } x.globalAlpha = 1;
  }
  if (d.makeup === 'sproeten') { x.fillStyle = d.huidDonker; for (const k of [-1, 1]) for (const [a, b] of [[44, 148], [56, 154], [34, 156], [48, 162], [66, 147]]) { x.beginPath(); x.arc(128 + k * a, b, 3, 0, T); x.fill(); } }
  if (d.makeup === 'smokey') { x.fillStyle = 'rgba(70,30,90,.72)'; for (const k of [L, R]) { x.beginPath(); x.ellipse(k, oogY - 4, 27, 25, 0, 0, T); x.fill(); } }
  if (d.makeup === 'glitter') { x.fillStyle = 'rgba(255,120,200,.45)'; for (const k of [L, R]) { x.beginPath(); x.ellipse(k, oogY - 10, 27, 22, 0, Math.PI, T); x.fill(); } [[70, 142], [60, 128], [78, 154], [186, 142], [197, 128], [178, 154]].forEach(([a, b], i) => ster(x, a, b, 6 + i % 3, i % 2 ? '#fff3a0' : '#ffd1ee', 4, 0.35)); }
  if (d.makeup === 'ster') { ster(x, R, oogY, 42, '#ffb400'); ster(x, R, oogY, 33, '#ffe066'); }
  if (d.makeup === 'clown') { x.fillStyle = '#fff'; for (const k of [L, R]) { x.beginPath(); x.ellipse(k, oogY - 4, 25, 35, 0, 0, T); x.fill(); } }

  // --- ogen
  const oog = (k, h = 23, b = 13.5) => {
    x.fillStyle = inkt; x.beginPath(); x.ellipse(k, oogY, b, h, 0, 0, T); x.fill();
    x.fillStyle = '#fff'; x.beginPath(); x.ellipse(k + 4, oogY - h * 0.38, b * 0.36, h * 0.27, 0, 0, T); x.fill();
    x.globalAlpha = 0.7; x.beginPath(); x.ellipse(k - 4, oogY + h * 0.42, b * 0.2, h * 0.13, 0, 0, T); x.fill(); x.globalAlpha = 1;
  };
  const boog = (k, op, b = 17, h = 13) => { x.strokeStyle = inkt; x.lineWidth = 8; x.beginPath(); x.moveTo(k - b, oogY + (op ? h * 0.4 : -h * 0.3)); x.quadraticCurveTo(k, oogY + (op ? -h : h), k + b, oogY + (op ? h * 0.4 : -h * 0.3)); x.stroke(); };
  const hart = (k) => { x.fillStyle = '#ff2f5e'; x.save(); x.translate(k, oogY - 2); x.beginPath(); x.moveTo(0, 22); x.bezierCurveTo(-34, -4, -18, -32, 0, -12); x.bezierCurveTo(18, -32, 34, -4, 0, 22); x.fill(); x.fillStyle = 'rgba(255,255,255,.75)'; x.beginPath(); x.ellipse(-9, -10, 4, 6, 0.6, 0, T); x.fill(); x.restore(); };
  const half = (k, f = 0.5) => { oog(k); x.fillStyle = d.huid; x.beginPath(); x.rect(k - 20, oogY - 30, 40, 30 * f * 2 - 8); x.fill(); x.strokeStyle = inkt; x.lineWidth = 6; x.beginPath(); x.moveTo(k - 17, oogY - 38 + 60 * f); x.lineTo(k + 17, oogY - 38 + 60 * f); x.stroke(); };
  const dicht = st.dicht;
  if (dicht && !['lachen', 'juichen'].includes(g)) { boog(L, false, 16, 9); boog(R, false, 16, 9); }
  else switch (g) {
    case 'lachen': case 'juichen': boog(L, true); boog(R, true); break;
    case 'knipoog': oog(L); boog(R, true); break;
    case 'verliefd': hart(L); hart(R); break;
    case 'verbaasd': for (const k of [L, R]) { x.fillStyle = '#fff'; x.beginPath(); x.arc(k, oogY, 25, 0, T); x.fill(); x.strokeStyle = inkt; x.lineWidth = 4; x.stroke(); x.fillStyle = inkt; x.beginPath(); x.arc(k, oogY, 11, 0, T); x.fill(); } break;
    case 'slaperig': half(L, 0.55); half(R, 0.55); break;
    case 'aangeschoten': half(L, 0.45); oog(R, 20); break;
    case 'stoer': half(L, 0.36); half(R, 0.36); break;
    case 'gemeen': case 'boos': oog(L, 20); oog(R, 20); break;
    default: oog(L); oog(R);
  }
  if (d.g === 'v' && !['verliefd'].includes(g)) { x.strokeStyle = inkt; x.lineWidth = 4.5; for (const k of [-1, 1]) for (const [a, b, c, e] of [[12, -17, 21, -25], [15, -9, 26, -14]]) { x.beginPath(); x.moveTo(128 + k * (dx + a), oogY + b); x.lineTo(128 + k * (dx + c), oogY + e); x.stroke(); } }
  if (d.makeup === 'ster') { x.strokeStyle = '#b27200'; x.lineWidth = 2; }

  // --- wenkbrauwen
  x.strokeStyle = d.haarTint; x.lineWidth = d.g === 'v' ? 6 : 9;
  const wb = (hoek, y = 72, krom = -7) => { for (const k of [-1, 1]) { x.beginPath(); x.moveTo(128 + k * 23, y + hoek); x.quadraticCurveTo(128 + k * 42, y + krom, 128 + k * 60, y - hoek * 0.5 + 2); x.stroke(); } };
  if (g === 'boos' || g === 'gemeen') wb(13, 77, 0); else if (g === 'sip') wb(-9, 74, 0); else if (g === 'verbaasd') wb(-3, 60, -9); else if (g === 'stoer') { wb(4, 78, 0); } else wb(0);

  // --- baard
  const bk = d.baard === 'kerstman' ? '#f7f7f5' : d.haarTint;
  x.fillStyle = bk; x.strokeStyle = bk;
  const snor = () => { x.beginPath(); x.moveTo(128, 160); x.bezierCurveTo(108, 150, 84, 158, 76, 176); x.bezierCurveTo(98, 180, 118, 178, 128, 170); x.bezierCurveTo(138, 178, 158, 180, 180, 176); x.bezierCurveTo(172, 158, 148, 150, 128, 160); x.fill(); };
  switch (d.baard) {
    case 'stoppels': x.globalAlpha = 0.45; for (let i = 0; i < 150; i++) { const a = (i * 137.5) * Math.PI / 180, r = Math.sqrt(i / 150); const px = 128 + Math.cos(a) * r * 78, py = 200 + Math.sin(a) * r * 44; if (py > 168) x.fillRect(px, py, 3, 3); } x.globalAlpha = 1; break;
    case 'snor': snor(); break;
    case 'krulsnor': snor(); x.lineWidth = 8; for (const k of [-1, 1]) { x.beginPath(); x.arc(128 + k * 57, 163, 11, k > 0 ? Math.PI * 0.5 : Math.PI * 0.5, k > 0 ? -Math.PI * 0.6 : Math.PI * 1.6, k > 0); x.stroke(); } break;
    case 'sik': x.beginPath(); x.moveTo(110, 208); x.quadraticCurveTo(128, 202, 146, 208); x.quadraticCurveTo(146, 244, 128, 252); x.quadraticCurveTo(110, 244, 110, 208); x.fill(); break;
    case 'ringbaard': x.lineWidth = 13; x.beginPath(); x.ellipse(128, 190, 38, 30, 0, 0, T); x.stroke(); x.beginPath(); x.ellipse(128, 226, 20, 18, 0, 0, T); x.fill(); break;
    case 'vol': case 'kerstman': x.beginPath(); x.moveTo(20, 128); x.bezierCurveTo(48, 160, 72, 156, 92, 160); x.bezierCurveTo(112, 150, 144, 150, 164, 160); x.bezierCurveTo(184, 156, 208, 160, 236, 128); x.lineTo(256, 256); x.lineTo(0, 256); x.closePath(); x.fill(); break;
  }

  // --- mond
  const my = 190, lip = d.makeup === 'lippen' ? '#d4122f' : d.makeup === 'clown' ? '#e0142f' : null;
  const mond = d.huidDonker;
  if (d.makeup === 'clown') { x.fillStyle = '#fff'; x.beginPath(); x.ellipse(128, my, 50, 27, 0, 0, T); x.fill(); }
  const openMond = (b, h, tong = true) => { x.fillStyle = '#6b1420'; x.beginPath(); x.moveTo(128 - b, my - h * 0.35); x.quadraticCurveTo(128, my - h * 0.1, 128 + b, my - h * 0.35); x.quadraticCurveTo(128 + b * 0.75, my + h, 128, my + h); x.quadraticCurveTo(128 - b * 0.75, my + h, 128 - b, my - h * 0.35); x.fill(); if (tong) { x.save(); x.clip(); x.fillStyle = '#ff7488'; x.beginPath(); x.ellipse(128, my + h * 0.95, b * 0.6, h * 0.5, 0, 0, T); x.fill(); x.fillStyle = '#fff'; x.fillRect(128 - b, my - h * 0.5, b * 2, h * 0.36); x.restore(); } if (lip) { x.strokeStyle = lip; x.lineWidth = 7; x.stroke(); } };
  const lijn = (kr, b = 27, dik = 7) => { x.strokeStyle = lip || mond; x.lineWidth = lip ? dik + 6 : dik; x.beginPath(); x.moveTo(128 - b, my - kr * 0.5); x.quadraticCurveTo(128, my + kr, 128 + b, my - kr * 0.5); x.stroke(); if (lip) { x.strokeStyle = 'rgba(60,0,10,.5)'; x.lineWidth = 2.5; x.stroke(); } };
  if (st.praat > 0.05) openMond(15 + st.praat * 8, 6 + st.praat * 20, st.praat > 0.5);
  else switch (g) {
    case 'lachen': case 'juichen': openMond(33, 32); break;
    case 'blij': case 'verliefd': openMond(27, 20); break;
    case 'verbaasd': x.fillStyle = '#6b1420'; x.beginPath(); x.ellipse(128, my + 2, 13, 18, 0, 0, T); x.fill(); if (lip) { x.strokeStyle = lip; x.lineWidth = 7; x.stroke(); } break;
    case 'knipoog': lijn(15, 28); break;
    case 'boos': lijn(-13, 25); break;
    case 'sip': lijn(-10, 20); break;
    case 'slaperig': lijn(4, 15); break;
    case 'aangeschoten': x.strokeStyle = lip || mond; x.lineWidth = lip ? 12 : 7; x.beginPath(); x.moveTo(98, my); x.quadraticCurveTo(113, my + 13, 128, my); x.quadraticCurveTo(143, my - 11, 158, my + 3); x.stroke(); break;
    case 'tong': openMond(27, 15, false); x.fillStyle = '#ff6b84'; x.beginPath(); x.roundRect(116, my + 2, 27, 35, 13); x.fill(); x.strokeStyle = '#d14560'; x.lineWidth = 3; x.beginPath(); x.moveTo(129.5, my + 8); x.lineTo(129.5, my + 24); x.stroke(); break;
    case 'stoer': x.strokeStyle = lip || mond; x.lineWidth = lip ? 12 : 7; x.beginPath(); x.moveTo(106, my + 3); x.quadraticCurveTo(135, my + 9, 155, my - 8); x.stroke(); break;
    case 'gemeen': x.fillStyle = '#fff'; x.strokeStyle = inkt; x.lineWidth = 5; x.beginPath(); x.moveTo(92, my - 11); x.quadraticCurveTo(128, my + 4, 164, my - 11); x.quadraticCurveTo(150, my + 21, 128, my + 21); x.quadraticCurveTo(106, my + 21, 92, my - 11); x.fill(); x.stroke(); x.lineWidth = 2.5; for (const k of [110, 128, 146]) { x.beginPath(); x.moveTo(k, my - 3); x.lineTo(k, my + 19); x.stroke(); } break;
    default: lijn(13);
  }

  // --- brillen gaan over alles heen
  if (d.makeup === 'bril') { x.strokeStyle = '#1e1c24'; x.lineWidth = 8; for (const k of [L, R]) { x.beginPath(); x.arc(k, oogY, 33, 0, T); x.fillStyle = 'rgba(200,235,255,.18)'; x.fill(); x.stroke(); } x.beginPath(); x.moveTo(L + 32, oogY - 5); x.lineTo(R - 32, oogY - 5); x.moveTo(L - 33, oogY - 6); x.lineTo(8, oogY - 16); x.moveTo(R + 33, oogY - 6); x.lineTo(248, oogY - 16); x.stroke(); }
  if (d.makeup === 'zonnebril') { x.fillStyle = '#17161d'; x.strokeStyle = '#17161d'; x.lineWidth = 9; for (const k of [L, R]) { x.beginPath(); x.moveTo(k - 36, oogY - 24); x.lineTo(k + 36, oogY - 24); x.quadraticCurveTo(k + 35, oogY + 28, k, oogY + 29); x.quadraticCurveTo(k - 35, oogY + 28, k - 36, oogY - 24); x.fill(); } x.beginPath(); x.moveTo(6, oogY - 20); x.lineTo(250, oogY - 20); x.stroke(); x.fillStyle = 'rgba(255,255,255,.35)'; for (const k of [L, R]) { x.beginPath(); x.moveTo(k - 24, oogY - 16); x.lineTo(k - 6, oogY - 16); x.lineTo(k - 20, oogY + 12); x.closePath(); x.fill(); } }
  x.restore();
}
