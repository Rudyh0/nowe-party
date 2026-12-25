// De overgang naar een vakantie-eiland en terug. De camera zwiept omhoog de lucht in, het beeld loopt warm over in het licht,
// je ziet even alleen lucht, en dan klapt hij in één haal naar beneden op de nieuwe plek.
import { THREE, klem, meng } from '../gedeeld/hulp.js';
import { geluid } from './geluid.js';

const LUCHT = { bord: ['#4b3f9c', '#e3a4b8'], cherso: ['#0a1030', '#4a2f78'], villa: ['#1f6fd6', '#a6d8f7'] };
const zachtUit = (f) => 1 - (1 - f) ** 3;

// wissel: zet het nieuwe toneel klaar. Dat gebeurt terwijl je alleen de lucht ziet.
export async function luchtzwaai(motor, klok, wissel, { van = 'bord', naar = 'cherso' } = {}) {
  const A = LUCHT[van].map((k) => new THREE.Color(k).convertLinearToSRGB()), B = LUCHT[naar].map((k) => new THREE.Color(k).convertLinearToSRGB()), z = motor.zwaai = { kijk: 0, belicht: 0, rand: 0, wit: 0, lucht: 0, veeg: 0, t: 0, boven: A[0].clone(), onder: A[1].clone() }, loopt = (dt) => { z.t += dt; }; motor.elk.push(loopt);
  try {
    geluid.fx('whoosh', { min: 0, toon: 0.7 }); let s2 = false;
    await klok.beweeg(1.2, (f) => {   // omhoog: eerst langzaam, dan steeds harder
      if (f > 0.55 && !s2) { s2 = true; geluid.fx('zwiep', { min: 0, toon: 0.6 }); } z.kijk = 1.15 * f ** 3.2; z.belicht = klem(f * 1.15, 0, 1) ** 1.6; z.rand = 0.05 * f ** 4; z.veeg = 0.1 * f ** 5; z.wit = klem((f - 0.84) / 0.16, 0, 1) ** 1.3;
    }, null);
    z.lucht = 1; await klok.beweeg(0.1, () => {}, null); await wissel?.(); motor.laatst = 0;
    await klok.beweeg(1.25, (f) => { z.wit = f < 0.3 ? 1 - f / 0.3 : f > 0.8 ? ((f - 0.8) / 0.2) ** 1.5 * 0.92 : 0; const k = klem((f - 0.12) / 0.7, 0, 1); z.boven.copy(A[0]).lerp(B[0], k); z.onder.copy(A[1]).lerp(B[1], k); }, null);
    geluid.fx('zwiep', { min: 0 }); geluid.fx('whoosh', { min: 0, toon: 1.25 }); z.lucht = 0; z.belicht = 1;
    await klok.beweeg(0.46, (f) => { const e = zachtUit(f); z.kijk = meng(1.2, -0.07, e); z.wit = 0.92 * (1 - klem(f / 0.3, 0, 1)); z.rand = 0.075 * (1 - f) + 0.02; z.veeg = 0.13 * (1 - e) + 0.012; z.belicht = meng(1, 0.72, f); }, null); geluid.fx('land', { min: 0 });
    await klok.beweeg(0.85, (f) => { const e = zachtUit(f); z.kijk = -0.07 * (1 - e) * Math.cos(f * 5); z.belicht = 0.72 * (1 - f) ** 1.7; z.rand = 0.02 * (1 - e); z.veeg = 0.02 * (1 - e); }, null);
  } finally { motor.elk.splice(motor.elk.indexOf(loopt), 1); motor.zwaai = null; }
}
