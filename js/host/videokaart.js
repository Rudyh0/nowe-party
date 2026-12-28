// Welke videokaart gebruikt de browser: een losse, of een die in de processor zit? Daar hangt van af of het spel standaard in 4K tekent.
// Bij twijfel is het 'ingebouwd': dan begint het spel in Full HD en kun je 4K zelf aanzetten.
const LOS = [
  /geforce|quadro|\brtx\b|\bgtx\b|nvidia|nouveau|\btitan\b|tesla/i,          // NVIDIA maakt voor pc's alleen losse kaarten
  /\brx (?!vega \d{1,2} graphics)(vega )?\d{2,4}/i,                          // Radeon RX 6600, RX Vega 56, maar niet de RX Vega 11 Graphics in een processor
  /radeon (pro|vii)\b|firepro|radeon r[579] (m?\d{3}|fury|nano)|radeon hd [5-7][5-9]\d\d|radeon 5[2-6]\dx?\b/i,
  /navi ?\d\d|polaris|\bvega(10|12|20)\b|ellesmere|baffin|\bfiji\b|tonga|hawaii|pitcairn|tahiti|oland/i,   // zo noemt Linux ze soms
  /\barc\b[^,]*\b[ab]\d{3}m?\b|xe max|\bdg[12]\b|\bbmg\b/i,                  // Intel Arc A770 en B580, niet de Arc 140V in een processor
];
const NIET = /swiftshader|llvmpipe|softpipe|basic render|graphics.*\b(renoir|lucienne|cezanne|raven|picasso|barcelo|rembrandt|phoenix|raphael|mendocino|hawk ?point|strix|krackan)|tegra/i;
export const isLos = (naam) => !NIET.test(naam) && LOS.some((r) => r.test(naam));
// 'ANGLE (AMD, AMD Radeon Graphics (radeonsi, renoir, LLVM 15.0.7), OpenGL 4.6)' wordt 'AMD Radeon Graphics'
export function kaartNaam(naam) {
  let t = naam.replace(/^ANGLE \((.*)\)$/, '$1'); const d = t.split(', '); if (d.length > 1 && /^(amd|ati|nvidia|intel|apple|mesa|qualcomm|google)\b/i.test(d[0]) && !/\(/.test(d[0])) t = d.slice(1).join(', ');
  t = t.replace(/^ANGLE Metal Renderer: /, '').replace(/^Vulkan [\d.]+ \(/, '').replace(/^Mesa /, '').replace(/\((R|TM)\)/gi, ''); return t.split(/ \(|, |\/| Direct3D| OpenGL/)[0].replace(/\s+/g, ' ').trim().slice(0, 40) || 'onbekend';
}

const PLEK = 'nowe-4k';
export function leesVierK(los) { try { const w = localStorage.getItem(PLEK); if (w === '1' || w === '0') return w === '1'; } catch { /* geen opslag */ } return los; }
export function bewaarVierK(aan) { try { localStorage.setItem(PLEK, aan ? '1' : '0'); } catch { /* geen opslag */ } }
export const HD = 1920 * 1080, UHD = 3840 * 2160;
// Hoeveel beeldpunten per schermpunt? Zonder 4K hooguit Full HD in totaal, met 4K alles wat het scherm heeft. deel: hoe groot de beeldstand het wil (1 = helemaal).
export function dichtheid(b, h, dpr, vierK, deel = 1) { const vol = Math.min(dpr || 1, Math.sqrt((vierK ? UHD : HD) / (b * h))); return Math.max(Math.min(vol, 486 / h), vol * deel); }
