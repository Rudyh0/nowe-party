// Houdt het scherm aan zolang de pagina open staat. De browser kan het slot zelf loslaten (ander tabblad, lage accu); dan vragen we het opnieuw.
let slot = null, bezig = false, film = null;
export const wakker = { staat: 'uit' };

async function vraag() {
  if (slot || bezig || document.visibilityState !== 'visible') return; bezig = true;
  try { if (!navigator.wakeLock) throw new Error('geen wakeLock'); slot = await navigator.wakeLock.request('screen'); wakker.staat = 'aan'; slot.addEventListener('release', () => { slot = null; wakker.staat = 'uit'; setTimeout(vraag, 800); }); }
  catch { slot = null; reserve(); } finally { bezig = false; }
}
// Lukt dat niet, dan laten we een onzichtbaar klein filmpje lopen: ook daar blijft een scherm van aan.
function reserve() {
  if (!document.createElement('canvas').captureStream) { wakker.staat = 'nee'; return; }
  if (!film) { const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d'); let n = 0; setInterval(() => { x.fillStyle = n++ % 2 ? '#000' : '#010101'; x.fillRect(0, 0, 16, 16); }, 500); film = document.createElement('video'); film.muted = true; film.playsInline = true; film.setAttribute('aria-hidden', 'true'); film.style.cssText = 'position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:.01;pointer-events:none'; film.srcObject = c.captureStream(4); document.body.append(film); }
  film.play().then(() => { if (!slot) wakker.staat = 'film'; }).catch(() => { wakker.staat = 'nee'; });
}
export function houdWakker() {
  vraag(); for (const n of ['pointerdown', 'keydown']) document.addEventListener(n, vraag, { passive: true }); document.addEventListener('visibilitychange', vraag); addEventListener('focus', vraag); document.addEventListener('fullscreenchange', vraag); setInterval(vraag, 15000);
}
