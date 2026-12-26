// Eigen iconen in de huisstijl (SVG, 64x64). Gebruikt op de telefoon, het grote scherm en op de tegels van het bord.
const R = '#e0263c', D = '#9c1023', G = '#ffc53d', g = '#c98a12', W = '#fff4dc', Z = '#2b1418', N = '#1fa35c', n = '#0f6a3a', B = '#2f8fe8', b = '#0b4ea2', P = '#ff7ac0', H = '#8a5530', S = '#c5cede', s = '#7d8896';
const c = (x, y, r, k, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k}" ${e}/>`;
const r = (x, y, w, h, k, q = 3, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${k}" ${e}/>`;
const p = (d, k, e = '') => `<path d="${d}" fill="${k}" ${e}/>`;
const l = (d, k, w = 4) => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const t = (x, y, m, k, tekst) => `<text x="${x}" y="${y}" font-family="Lilita,Impact,sans-serif" font-size="${m}" text-anchor="middle" fill="${k}">${tekst}</text>`;
const ster = (x, y, q, k) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, z = i % 2 ? q * 0.45 : q; d += `${i ? 'L' : 'M'}${(x + Math.cos(a) * z).toFixed(1)} ${(y + Math.sin(a) * z).toFixed(1)}`; } return p(d + 'Z', k, `stroke="${k}" stroke-width="2" stroke-linejoin="round"`); };
const blad = (x, y, q, k) => `<g transform="translate(${x} ${y}) scale(${q})">${p('M0 1C-.55 .62-.95 .15-.88-.38-.8-.95-.18-.98 0-.42.18-.98.8-.95.88-.38.95.15.55.62 0 1Z', k)}</g>`;

const I = {
  // kersticonen voor de quiz
  boom: p('M32 5 47 25H40L52 41H43L56 55H8L21 41H12L24 25H17Z', N) + p('M32 5 47 25H40L52 41H43L56 55H32Z', n) + r(27, 54, 10, 7, H, 1) + c(28, 24, 3, G) + c(38, 35, 3, R) + c(24, 40, 3, P) + c(42, 49, 3, G) + c(29, 49, 3, B) + ster(32, 7, 7, G),
  ster: ster(32, 34, 28, G) + ster(32, 34, 17, '#ffe08a'),
  bal: r(26, 4, 12, 9, S, 3) + l('M32 5V2', S, 3) + c(32, 37, 25, R) + p('M8 31Q32 42 56 31L57 41Q32 53 7 41Z', W) + c(23, 27, 5, '#ff8f9b') + ster(32, 43, 5, G),
  klok: p('M32 6C17 6 17 24 15 36L8 47H56L49 36C47 24 47 6 32 6Z', G) + p('M32 6C47 6 47 24 49 36L56 47H32Z', g) + c(32, 53, 6, D) + c(32, 6, 4, G) + p('M18 12Q32 0 32 10 32 0 46 12 40 20 32 13 24 20 18 12Z', R),
  // tegels
  neutraal: c(32, 32, 20, 'none', `stroke="${W}" stroke-width="6"`) + c(32, 32, 7, W),
  quiz: t(32, 53, 58, W, '?'),
  pompeblad: blad(32, 32, 27, R) + c(24, 24, 3.5, W) + c(40, 24, 3.5, W) + l('M20 17 27 21M44 17 37 21', W, 3) + l('M24 40Q32 33 40 40', W, 3.5),
  minigame: r(6, 20, 52, 28, W, 14) + r(15, 31, 14, 5, Z, 1) + r(19.5, 26.5, 5, 14, Z, 1) + c(42, 38, 4, R) + c(49, 30, 4, N) + l('M32 20Q32 10 40 9', W, 4),
  munt: c(32, 32, 25, g) + c(32, 32, 21, G) + t(32, 44, 32, g, 'N') + l('M17 24Q22 14 32 13', '#fff0b8', 4),
  minmunt: c(32, 32, 24, g) + c(32, 32, 20, G) + r(18, 27, 28, 10, R, 3),
  powerup: p('M37 3 12 36H28L23 61 52 25H35Z', G) + p('M37 3 35 25H52L23 61 28 36H12Z', g, 'opacity=".45"'),
  start: p('M9 4H14V61H9Z', S) + r(14, 7, 44, 30, W, 2) + Array.from({ length: 24 }, (_, i) => ((i % 6 + Math.floor(i / 6)) % 2 ? '' : r(14 + (i % 6) * 7.333, 7 + Math.floor(i / 6) * 7.5, 7.5, 7.6, Z, 0))).join(''),
  cherso: r(9, 50, 46, 7, W, 2) + r(12, 43, 40, 6, W, 1) + [16, 25, 34, 43].map((x) => r(x, 22, 6, 21, W, 2)).join('') + p('M32 4 57 21H7Z', W) + c(32, 15, 3.4, '#0d5eaf') + l('M8 61Q16 56 24 61T40 61T56 61', '#bff3f5', 3),
  villa: c(46, 17, 10, G) + p('M27 60C25 46 27 34 33 25L37 27C32 37 31 47 33 60Z', H) + p('M35 26C28 14 16 14 9 23 18 20 27 21 35 26Z', N) + p('M35 26C24 24 15 31 14 42 20 33 27 29 35 26Z', n) + p('M35 26C40 13 52 15 57 25 49 21 42 22 35 26Z', N) + p('M35 26C46 26 53 34 52 45 47 35 42 30 35 26Z', n) + p('M8 60Q30 48 56 60Z', W),
  // powerups
  stelen: c(38, 40, 17, g) + c(38, 40, 13, G) + t(38, 47, 18, g, 'N') + p('M4 22Q14 8 28 16L38 24Q42 29 36 31L26 27 30 36Q28 41 23 38L6 34Z', W) + r(0, 18, 9, 18, D, 3),
  ruilen: l('M12 24H46M38 13 50 24 38 35', G, 6) + l('M52 42H18M26 31 14 42 26 53', R, 6),
  nogeens: r(13, 17, 34, 34, W, 7) + c(22, 26, 3.6, R) + c(38, 26, 3.6, R) + c(30, 34, 3.6, R) + c(22, 42, 3.6, R) + c(38, 42, 3.6, R) + l('M46 9A27 27 0 0 1 59 28M59 28 62 19M59 28 50 24', G, 4),
  dubbeldobbel: r(5, 9, 30, 30, W, 6) + r(28, 26, 31, 31, R, 6) + c(14, 18, 3.3, R) + c(26, 30, 3.3, R) + c(37, 35, 3.3, W) + c(50, 35, 3.3, W) + c(37, 48, 3.3, W) + c(50, 48, 3.3, W),
  dubbelmunt: c(24, 37, 19, g) + c(24, 37, 15, G) + c(40, 27, 19, g) + c(40, 27, 15, G) + t(40, 34, 20, g, 'x2'),
  // casino
  blackjack: r(8, 14, 28, 40, W, 4, 'transform="rotate(-10 22 34)"') + t(20, 42, 24, Z, 'A') + r(27, 10, 28, 42, W, 4, 'transform="rotate(8 41 31)"') + p('M42 40C33 32 28 25 34 20 38 17 41 20 42 23 43 20 46 17 50 20 56 25 51 32 42 40Z', R),
  slot: r(6, 10, 46, 46, D, 7) + r(11, 20, 36, 20, W, 3) + r(22.5, 20, 1.5, 20, s, 0) + r(34, 20, 1.5, 20, s, 0) + t(17, 36, 16, R, '7') + t(29, 36, 16, R, '7') + t(41, 36, 16, R, '7') + r(16, 45, 26, 5, G, 2) + l('M54 40V22', S, 4) + c(54, 18, 5, R),
  kraslot: r(6, 12, 52, 40, G, 5) + r(11, 24, 42, 22, S, 3) + p('M14 40 24 27 32 42 40 28 50 39V46H14Z', W) + c(22, 38, 4, R) + c(33, 38, 4, R) + r(12, 15, 28, 5, D, 2) + c(49, 50, 10, g) + c(49, 50, 7, '#ffe08a'),
  dobbelen: r(5, 24, 30, 30, R, 6, 'transform="rotate(-9 20 39)"') + c(13, 34, 3, W) + c(27, 46, 3, W) + c(20, 40, 3, W) + r(31, 9, 28, 28, W, 6, 'transform="rotate(12 45 23)"') + c(39, 16, 3, R) + c(52, 19, 3, R) + c(38, 28, 3, R) + c(50, 31, 3, R),
  paarden: p('M14 58C14 40 20 33 27 28L24 20 31 23C38 12 47 11 52 17L58 32Q58 38 51 37L42 34Q38 38 42 58Z', H) + p('M31 23C24 26 13 35 10 52L14 58C14 40 20 33 27 28Z', Z) + c(45, 23, 2.6, Z) + l('M42 34 51 24M34 40 50 33', G, 3) + p('M26 22 27 10 35 19Z', H),
  toto: r(5, 9, 54, 38, Z, 5) + r(9, 13, 46, 30, N, 2) + c(32, 28, 9, W) + p('M32 23 37 27 35 33H29L27 27Z', Z) + r(26, 47, 12, 6, s, 0) + r(18, 53, 28, 5, s, 2) + l('M14 19H22M42 19H50M14 37H22M42 37H50', W, 3),
  roulette: c(32, 32, 28, g) + c(32, 32, 25, Z) + Array.from({ length: 8 }, (_, i) => `<path d="M32 32 32 8A24 24 0 0 1 49 15Z" fill="${i === 0 ? N : i % 2 ? R : Z}" transform="rotate(${i * 45} 32 32)"/>`).join('') + c(32, 32, 11, g) + c(32, 32, 7, G) + c(42, 14, 4, W),
  rad: c(32, 34, 27, g) + Array.from({ length: 6 }, (_, i) => `<path d="M32 34 32 11A23 23 0 0 1 52 22.5Z" fill="${[R, W, N, G, b, P][i]}" transform="rotate(${i * 60} 32 34)"/>`).join('') + c(32, 34, 6, Z) + p('M25 2H39L32 15Z', Z),
  // minigames
  race: r(14, 14, 36, 42, R, 10) + r(18, 23, 28, 12, '#bfe6ff', 4) + r(20, 42, 24, 8, D, 3) + r(9, 18, 7, 13, Z, 3) + r(48, 18, 7, 13, Z, 3) + r(9, 40, 7, 13, Z, 3) + r(48, 40, 7, 13, Z, 3) + r(29, 14, 6, 42, W, 0, 'opacity=".85"') + r(16, 6, 32, 6, Z, 3),
  ballon: p('M24 6C8 6 7 30 24 38 41 30 40 6 24 6Z', R) + p('M44 14C32 14 31 33 44 39 57 33 56 14 44 14Z', B) + l('M24 38Q20 48 28 60M44 39Q48 48 40 60', W, 2.5) + c(18, 17, 4, '#ff9ba6') + c(40, 22, 3, '#a8d6ff'),
  ring: `<ellipse cx="32" cy="46" rx="29" ry="13" fill="${g}"/><ellipse cx="32" cy="43" rx="25" ry="10" fill="${W}"/>` + c(21, 24, 9, R) + c(43, 24, 9, B) + p('M12 42Q12 30 21 30 30 30 30 42Z', R) + p('M34 42Q34 30 43 30 52 30 52 42Z', B) + ster(32, 18, 7, G),
  vissen: l('M8 56 40 6', H, 4) + l('M40 6Q56 14 52 30', W, 2) + p('M36 40C44 28 56 32 60 40 56 49 44 52 36 40L28 48V32Z', B) + c(53, 38, 2.5, Z) + l('M4 60Q10 55 16 60T28 60 40 60 52 60 62 58', '#8fd3ff', 3),
  voetbal: c(32, 32, 26, W) + p('M32 21 42 28.5 38 40H26L22 28.5Z', Z) + p('M32 6 40 9 32 14 24 9ZM8 24 12 16 16 25 11 32ZM56 24 52 16 48 25 53 32ZM17 51 14 43 23 45 26 54ZM47 51 50 43 41 45 38 54Z', Z) + l('M32 21V14M42 28 48 25M38 40 41 45M26 40 23 45M22 28 16 25', Z, 2),
  western: p('M8 40Q4 34 14 35L20 36C20 20 24 14 32 18 40 14 44 20 44 36L50 35Q60 34 56 40 46 48 32 48 18 48 8 40Z', H) + p('M20 31H44V37Q32 41 20 37Z', R) + ster(32, 34, 5, G) + c(47, 54, 7, Z) + c(47, 54, 3, S),
  skeeball: r(13, 4, 38, 56, H, 5) + c(32, 20, 14, W) + c(32, 20, 10, R) + c(32, 20, 5, Z) + p('M22 60 27 36H37L42 60Z', g) + c(32, 51, 6, W),
  teken: r(8, 10, 40, 34, W, 4) + l('M14 36Q20 20 27 30T41 20', '#2380e8', 4) + p('M30 50L50 24 58 30 38 56 28 59Z', G) + p('M50 24L54 19 62 25 58 30Z', R) + p('M28 59L30 50 38 56Z', '#2b1418'),
  sneeuwbal: c(24, 38, 20, W) + c(24, 38, 20, S, 'opacity=".35"') + c(20, 34, 17, W) + l('M44 12 58 6M48 22 61 20M40 5 50 1', '#8fd3ff', 4) + p('M52 42 54.5 48 61 48.6 56 53 57.6 59.5 52 56 46.4 59.5 48 53 43 48.6 49.5 48Z', G) + c(13, 28, 4, '#fff') + c(29, 45, 3, S) + c(17, 48, 2.5, S),
  glas: p('M14 16H42V54Q42 59 37 59H19Q14 59 14 54Z', G) + l('M42 25H50Q55 25 55 31V39Q55 46 48 46H42', W, 5) + p('M11 18Q8 10 16 9 20 2 28 6 36 2 40 9 48 10 45 18 42 23 36 20 30 25 25 20 14 24 11 18Z', W) + l('M22 30V50M32 30V50', g, 4),
  eierbal: c(32, 32, 26, '#a9682c') + c(32, 32, 26, 'none', 'stroke="#7a4517" stroke-width="4" stroke-dasharray="3 5"') + `<ellipse cx="32" cy="32" rx="17" ry="15" fill="${W}"/>` + c(33, 33, 8, G),
  hamer: l('M14 58 40 26', H, 7) + p('M26 12 46 4 60 22 44 36Z', S) + p('M26 12 32 9.500 50 31 44 36Z', s) + ster(14, 16, 9, G),
  kanon: p('M8 34 44 8 56 24 20 48Z', R) + p('M41 6 59 27 53 31 36 10Z', G) + c(20, 46, 13, Z) + c(20, 46, 8, G) + c(20, 46, 3, Z) + c(57, 9, 6, Z),
  bowlen: p('M40 6Q46 6 46 13 46 19 43 23 50 31 50 42 50 52 46 58H34Q30 52 30 42 30 31 37 23 34 19 34 13 34 6 40 6Z', W) + l('M36.500 21H43.500M35.500 25.500H44.500', R, 3) + c(20, 43, 16, B) + c(15, 36, 2.2, Z) + c(21, 34, 2.2, Z) + c(19, 40, 2.2, Z),
  spleef: r(6, 34, 24, 24, '#8fb6e8', 0) + r(6, 34, 24, 8, W, 0) + r(34, 34, 24, 24, '#8fb6e8', 0) + r(34, 34, 24, 8, W, 0) + l('M18 30 42 6', H, 5) + p('M36 4 50 2 60 12 58 26 50 18 44 12Z', '#7fe0e6') + r(28, 46, 5, 5, W, 0) + r(30, 54, 4, 4, '#8fb6e8', 0),
  plas: p('M32 5Q52 30 52 42A20 20 0 0 1 12 42Q12 30 32 5Z', '#ffd84a') + l('M22 43Q23 51 31 53', W, 4),
  poep: p('M34 5Q46 12 40 21 52 23 49 33 60 36 57 47 55 57 44 57H20Q8 57 7 47 6 37 16 34 12 24 24 21 34 18 34 5Z', '#8a5530') + c(25, 40, 4.6, W) + c(39, 40, 4.6, W) + c(26, 41, 2, Z) + c(38, 41, 2, Z) + l('M26 49Q32 53 38 49', Z, 2.6),
  peuk: r(6, 41, 32, 11, W, 2) + r(38, 41, 12, 11, '#ff7a2a', 2) + r(6, 41, 12, 11, '#e0a45a', 2) + l('M47 33Q40 27 47 21 54 15 47 8M57 34Q52 28 57 23', '#c5cede', 4),
  drank: r(12, 20, 32, 38, '#f5b52a', 4) + l('M44 28H51Q56 28 56 33V42Q56 47 51 47H44', W, 5) + c(18, 18, 8, W) + c(28, 14, 9, W) + c(38, 18, 8, W) + r(12, 17, 32, 8, W, 3) + l('M22 33V50M33 33V50', '#ffe08a', 4),
  bom: c(28, 38, 20, '#2a2f3a') + c(21, 31, 5, '#5a6478') + r(36, 14, 12, 10, '#5a6478', 2) + l('M43 14Q46 6 54 9', H, 4) + ster(56, 10, 7, G),
  zombie: c(32, 30, 22, '#8fd06a') + p('M12 24Q14 6 32 6 50 6 52 24L46 18 40 23 34 16 27 23 20 17Z', '#3a4a2a') + c(24, 31, 6.5, W) + c(41, 31, 5, W) + c(25, 32, 2.6, R) + c(41, 32, 2, R) + r(23, 41, 19, 7, '#3a1420', 2) + r(26, 41, 4, 4, W, 0) + r(35, 44, 4, 4, W, 0) + p('M14 58Q16 50 26 51H38Q48 50 50 58Z', '#5f6f9a') + l('M46 13 51 20', '#5f9a48', 2.6),
  chat: p('M12 8H52Q58 8 58 14V38Q58 44 52 44H30L18 56V44H12Q6 44 6 38V14Q6 8 12 8Z', W) + c(21, 26, 4, '#2b1418') + c(32, 26, 4, '#2b1418') + c(43, 26, 4, '#2b1418'),
  taxi: r(24, 9, 16, 9, W, 2) + p('M16 32 21 20H43L48 32 56 35V48H8V35Z', G) + p('M20 32 24 24H31V32ZM34 24H41L45 32H34Z', H) + c(19, 48, 6.5, '#241d2b') + c(45, 48, 6.5, '#241d2b') + c(19, 48, 2.6, W) + c(45, 48, 2.6, W),
  duik: c(44, 20, 7, '#f2c39a') + p('M39 25 20 38 12 34 8 39 21 47 45 33Z', '#f2c39a') + p('M22 36 29 32 34 38 25 44Z', R) + l('M5 50Q12 44 19 50T33 50T47 50T60 50', '#5fd0ff', 4) + l('M5 58Q12 52 19 58T33 58T47 58T60 58', '#bff3f5', 4),
  basket: r(8, 4, 48, 34, W, 4) + r(8, 4, 48, 34, 'none', 4, `stroke="${B}" stroke-width="4"`) + r(22, 14, 20, 16, 'none', 1, `stroke="${R}" stroke-width="3.500"`) + l('M20 34 25 52M44 34 39 52M28 34 34 52M36 34 30 52M23 42H41', '#fff', 2) + l('M17 33H47', R, 5) + c(47, 47, 13, '#e8742a') + l('M34 47H60M47 34V60M38 38Q46 47 38 56M56 38Q48 47 56 56', Z, 2),
  mepdouwe: `<ellipse cx="27" cy="52" rx="23" ry="9" fill="${H}"/><ellipse cx="27" cy="51" rx="18" ry="6" fill="${Z}"/>` + c(27, 38, 14, '#f0b896') + r(16, 10, 22, 19, Z, 2) + r(10, 27, 34, 5, Z, 2) + r(16, 22, 22, 4, W, 0) + c(22, 37, 2.4, Z) + c(32, 37, 2.4, Z) + c(27, 41, 3.4, '#e58a72') + l('M18 45Q23 49 27 45 31 49 36 45', '#a87431', 4) + `<g transform="rotate(38 50 22)">` + r(47, 20, 6, 34, '#d9b27a', 2) + r(38, 8, 24, 15, R, 4) + r(36, 7, 6, 17, G, 2) + r(58, 7, 6, 17, G, 2) + '</g>',
  pushen: r(4, 8, 56, 50, '#3a1a8a', 8) + r(9, 13, 46, 22, '#a11f7a', 4) + r(9, 33, 46, 8, '#8a5cff', 2) + r(9, 41, 46, 11, '#5a3fae', 2) + [[16, 31], [26, 31], [37, 31], [48, 31], [14, 45], [24, 46], [34, 45], [45, 46], [30, 40]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.200" fill="${G}" stroke="${g}" stroke-width="1.500"/>`).join('') + `<ellipse cx="38" cy="57" rx="6" ry="5" fill="${G}" stroke="${g}" stroke-width="1.500"/>` + r(27, 16, 10, 9, R, 2) + l('M32 16V25', W, 2),
  flipper: p('M14 60V22Q14 4 32 4 50 4 50 22V60Z', '#2f1a78') + p('M18 57V23Q18 8 32 8 46 8 46 23V57Z', '#7a3fd0') + c(25, 20, 6, R) + c(39, 20, 6, G) + c(32, 31, 6, N) + l('M20 45 29 51', W, 5) + l('M44 45 35 51', W, 5) + c(37, 40, 3.6, S) + c(36, 39, 1.2, '#fff'),
  airhockey: r(4, 10, 56, 44, '#2a1766', 12) + r(8, 14, 48, 36, '#f4f8ff', 9) + l('M32 14V50', '#7a3fd0', 3) + c(32, 32, 8, 'none', 'stroke="#7a3fd0" stroke-width="3"') + r(5, 25, 5, 14, '#ff3d5a', 2) + r(54, 25, 5, 14, '#2f9bff', 2) + c(18, 38, 9, '#ff3d5a') + c(18, 37, 4, '#ff9aa8') + c(47, 24, 9, '#2f9bff') + c(47, 23, 4, '#a8d4ff') + c(33, 35, 5.5, Z) + c(33, 34, 3, G),
  pool: `<path d="M8 58L42 22" stroke="#2b140c" stroke-width="10" stroke-linecap="round"/><path d="M8 58L42 22" stroke="#e0a050" stroke-width="5" stroke-linecap="round"/><path d="M8 58l9-9.500" stroke="#ee2f3c" stroke-width="5" stroke-linecap="round"/><circle cx="41" cy="40" r="19" fill="#17151d" stroke="#2b140c" stroke-width="3"/><circle cx="41" cy="40" r="10" fill="#fffdf4"/><path d="M41 34.500a2.800 2.800 0 1 0 .01 0M41 40.200a3.500 3.500 0 1 0 .01 0" fill="none" stroke="#17151d" stroke-width="2.600"/><circle cx="33" cy="29" r="3" fill="#fff" opacity=".85"/><circle cx="16" cy="22" r="10" fill="#ffc81f" stroke="#2b140c" stroke-width="3"/><circle cx="13" cy="19" r="2.500" fill="#fff"/>`,
  golf: `<path d="M20 58V8" stroke="#2b140c" stroke-width="8" stroke-linecap="round"/><path d="M20 58V8" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M22 9l27 9-27 11z" fill="#ff4fd2" stroke="#2b140c" stroke-width="3" stroke-linejoin="round"/><ellipse cx="26" cy="57" rx="20" ry="5" fill="#12062a" stroke="#38e1ff" stroke-width="3"/><circle cx="45" cy="46" r="11" fill="#7dff5a" stroke="#2b140c" stroke-width="3"/><circle cx="41" cy="42" r="3" fill="#fff"/>`,
  oliebol: `<circle cx="31" cy="38" r="21" fill="#b9742f" stroke="#2b140c" stroke-width="3"/><circle cx="18" cy="46" r="5" fill="#c98a3e"/><circle cx="42" cy="50" r="5" fill="#a5622a"/><circle cx="27" cy="52" r="3" fill="#2b140c"/><circle cx="46" cy="39" r="3" fill="#2b140c"/><circle cx="14" cy="38" r="2.6" fill="#2b140c"/><path d="M12 33c2-11 11-16 19-16s17 5 19 15c-3 5-7-1-10 3s-6 1-9 4-6-3-9-1-7 0-10-5z" fill="#fff" stroke="#2b140c" stroke-width="2.4"/><path d="M35 18c1-6 6-8 11-7" fill="none" stroke="#2b140c" stroke-width="7" stroke-linecap="round"/><path d="M35 18c1-6 6-8 11-7" fill="none" stroke="#f1dfb0" stroke-width="3.4" stroke-linecap="round"/><path d="M52 3l1.8 5 5-1.6-2.6 4.6 4.6 2.6-5.2 1 .4 5.2-3.8-3.6-3.8 3.6 .2-5.2-4.8-1.4 4.6-2.4-2.2-4.6 4.8 1.6z" fill="#ffc53d" stroke="#e0263c" stroke-width="1.6"/>`,
  moi: `<g transform="rotate(-14 24 34)"><rect x="6" y="12" width="30" height="44" rx="5" fill="#fff8e6" stroke="#2b140c" stroke-width="3"/><rect x="10.5" y="16.5" width="21" height="35" rx="3" fill="#2f7de0"/><path d="M21 24l3 7 7.5.6-5.7 5 1.7 7.4L21 40l-6.5 4 1.7-7.4-5.7-5L18 31z" fill="#ffd23f" stroke="#2b140c" stroke-width="1.6"/></g><g transform="rotate(12 42 34)"><rect x="28" y="11" width="31" height="45" rx="5" fill="#fff8e6" stroke="#2b140c" stroke-width="3"/><rect x="32.5" y="15.5" width="22" height="36" rx="3" fill="#e0304a"/><circle cx="43.5" cy="35" r="8.5" fill="#fff6e2" stroke="#2b140c" stroke-width="1.8"/><path d="M35.5 33.5h16v4.5h-16z" fill="#ffc53d"/><path d="M41.5 23.5h4v3.6h-4z" fill="#ffc53d" stroke="#2b140c" stroke-width="1.4"/></g>`,
  ertussen: `<rect x="5" y="14" width="24" height="36" rx="4" fill="#fff8e6" stroke="#2b140c" stroke-width="3" transform="rotate(-10 17 32)"/><rect x="35" y="14" width="24" height="36" rx="4" fill="#fff8e6" stroke="#2b140c" stroke-width="3" transform="rotate(10 47 32)"/><rect x="20" y="6" width="24" height="36" rx="4" fill="#27a862" stroke="#2b140c" stroke-width="3"/><path d="M32 60V44M25 51l7-8 7 8" fill="none" stroke="#2b140c" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 60V44M25 51l7-8 7 8" fill="none" stroke="#ffc53d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  slinger: l('M6 8H58', H, 6) + l('M30 10 44 40', '#e8c98a', 4) + c(47, 42, 6.5, '#f2c39a') + l('M44 40 40 50 30 52M40 50 34 58', R, 5) + l('M44 40 47 36', '#f2c39a', 4) + l('M8 40Q14 54 24 58', G, 3) + p('M20 53 30 60 19 63Z', G),
  schans: p('M4 60V14Q22 16 32 38 38 48 60 50V60Z', W) + l('M4 14Q22 16 32 38', '#9cc8f2', 4) + c(45, 17, 6, '#f2c39a') + l('M43 22 36 32M36 32 44 36', R, 6) + l('M27 38 54 33', G, 4),
  piercing: l('M20 22A17 17 0 1 0 44 22', W, 8) + c(19, 20, 8, G) + c(45, 20, 8, G) + c(16.5, 17.5, 2.4, W) + c(42.5, 17.5, 2.4, W),
  spring: c(22, 47, 13, R) + p('M9.5 44Q22 50 34.5 44L35 50Q22 56 9 50Z', W) + r(19, 31, 6, 5, G, 1) + c(41, 11, 7, W) + l('M41 19V33M41 23 29 17M41 23 53 17M41 33 32 40 24 33M41 33 50 38 57 31', W, 6) + l('M50 56H58M44 50H60', G, 4),
  // quizonderwerpen
  minecraft: r(8, 8, 48, 48, '#5fae4d', 2) + r(8, 26, 48, 30, H, 2) + r(8, 26, 8, 6, '#5fae4d', 0) + r(24, 26, 8, 10, '#5fae4d', 0) + r(40, 26, 8, 6, '#5fae4d', 0) + r(16, 40, 8, 8, '#6b3f20', 0) + r(36, 44, 8, 8, '#a87048', 0) + r(48, 36, 8, 8, '#6b3f20', 0) + r(16, 12, 8, 8, '#7fd06a', 0) + r(40, 14, 8, 6, '#4a9239', 0),
  sport: p('M18 6H46V24Q46 40 32 42 18 40 18 24Z', G) + l('M18 11H8Q8 27 20 29M46 11H56Q56 27 44 29', G, 5) + r(28, 41, 8, 9, g, 0) + r(18, 50, 28, 8, R, 3) + ster(32, 22, 8, W),
  nederland: r(4, 12, 56, 13, R, 2) + r(4, 25, 56, 13, W, 0) + r(4, 38, 56, 13, B, 2) + p('M27 58L29.5 32H36.5L39 58Z', H) + p('M28 33Q33 24 38 33Z', Z) + l('M20 19 46 45M46 19 20 45', Z, 3.5) + l('M20 19 24 15M46 19 50 23M46 45 42 49M20 45 16 41', G, 4) + c(33, 32, 3, G),
  youtube: r(4, 13, 56, 38, W, 9) + r(8, 17, 48, 30, Z, 6) + p('M26 23 43 32 26 41Z', G) + r(4, 54, 56, 5, s, 2) + r(4, 54, 30, 5, R, 2),
  // overig
  kroon: p('M7 20 18 32 32 10 46 32 57 20 52 52H12Z', G) + r(12, 47, 40, 8, g, 2) + c(7, 18, 4, R) + c(32, 8, 5, R) + c(57, 18, 4, R),
  dobbel: r(9, 9, 46, 46, W, 10) + c(22, 22, 5, R) + c(42, 22, 5, R) + c(32, 32, 5, R) + c(22, 42, 5, R) + c(42, 42, 5, R),
  tv: r(5, 12, 54, 36, Z, 5) + r(9, 16, 46, 28, B, 2) + r(22, 50, 20, 5, s, 2) + ster(32, 30, 9, G),
  dans: c(38, 10, 7, W) + l('M36 20 30 36 40 46 36 60M30 36 20 46 10 44M34 24 48 26 54 16M34 24 22 26 16 18', W, 6),
  klaar: l('M12 34 26 48 53 17', W, 9),
  onweer: p('M16 38Q4 38 6 28 8 20 17 21 21 8 35 11 45 13 46 22 59 22 58 32 57 38 48 38Z', S) + p('M34 34 22 50H31L27 62 43 45H34L39 34Z', G),
  wifi: l('M8 26Q32 4 56 26M17 36Q32 22 47 36M25 45Q32 38 39 45', W, 5) + c(32, 54, 4, W),
  blad: p('M10 54C6 24 24 6 56 8 58 40 40 58 14 50Z', N) + p('M56 8C58 40 40 58 14 50Z', n) + l('M8 60Q20 34 44 20M22 38 20 24M30 31 30 17M25 42 40 42M33 33 47 31', W, 3),
  muziek: l('M22 48V14L52 8V42', W, 6) + p('M20 11 54 4V18L20 25Z', G) + `<ellipse cx="15" cy="49" rx="10" ry="8" fill="${R}" transform="rotate(-18 15 49)"/><ellipse cx="45" cy="43" rx="10" ry="8" fill="${R}" transform="rotate(-18 45 43)"/>`,
  computer: r(6, 8, 52, 35, Z, 5) + r(10, 12, 44, 27, B, 2) + l('M17 20 24 26 17 32M28 33H38', W, 4) + p('M10 48H54L60 58H4Z', S) + r(14, 50, 36, 3, s, 1),
  loop: l('M10 40Q10 14 32 14 54 14 54 34 54 52 34 52H22M30 42 20 52 30 62', G, 6),
  links: p('M42 8 14 32 42 56Z', W), rechts: p('M22 8 50 32 22 56Z', W), omhoog: p('M8 44 32 14 56 44Z', W),
  hendel: r(18, 48, 28, 12, D, 4) + l('M32 50V20', S, 7) + c(32, 15, 11, R) + c(28, 11, 3.5, '#ff9ba6'),
  gas: r(20, 8, 24, 48, S, 6) + l('M26 18H38M26 27H38M26 36H38M26 45H38', s, 4),
  rem: r(8, 18, 48, 28, S, 7) + l('M18 24V40M27 24V40M37 24V40M46 24V40', s, 4),
  schieten: c(32, 32, 20, 'none', `stroke="${W}" stroke-width="5"`) + l('M32 4V18M32 46V60M4 32H18M46 32H60', W, 5) + c(32, 32, 4, R),
  trap: p('M8 12H24V34Q38 38 54 40 60 44 58 52H8Z', W) + r(8, 50, 51, 7, Z, 3) + l('M28 34 33 28M36 37 40 31', R, 4),
  beuk: p('M14 26Q14 14 28 14H44Q54 14 54 28 54 44 42 46H22Q12 46 12 36Z', R) + l('M24 16V28M33 15V28M42 15V28', D, 3) + r(20, 45, 24, 11, W, 3),
  hengel: l('M8 58 44 8', H, 5) + l('M44 8V36', W, 2) + l('M44 36Q44 46 37 46 31 46 31 40', S, 4) + c(20, 42, 7, R),
};
export function icoon(naam, maat) { return `<svg class="ic" viewBox="0 0 64 64" ${maat ? `width="${maat}" height="${maat}"` : ''} aria-hidden="true">${I[naam] || I.ster}</svg>`; }
export function svgBron(naam, maat = 256) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${maat}" height="${maat}">${I[naam]}</svg>`); }
export function laadPlaatje(naam, maat = 256) { return new Promise((ok) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = svgBron(naam, maat); }); }
export const ICONEN = Object.keys(I);
export const QUIZ_ICONEN = [['boom', '#14804a'], ['ster', '#c9820a'], ['bal', '#c21d36'], ['klok', '#1d63b8']];
