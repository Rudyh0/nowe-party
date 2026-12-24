// De spelregels die de host vooraf instelt, en de schatting van de speelduur.
import { maakPlan } from './bordplan.js';

export const REGELS = [
  { id: 'spelers', hoofd: 1, naam: 'Mensen', uitleg: 'Zoveel telefoons doen er mee.', std: 4, keuzes: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => [n, String(n), n === 1 ? 'In je eentje, met computers erbij.' : '']) },
  { id: 'rondjes', hoofd: 1, naam: 'Rondjes', uitleg: 'Eén rondje duurt al lekker lang.', std: 1, keuzes: [1, 2, 3, 4, 5].map((n) => [n, String(n)]) },
  { id: 'bots', hoofd: 1, naam: 'Computers', uitleg: 'Extra spelers die vanzelf meedoen.', std: 0, keuzes: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => [n, String(n), n ? 'Samen met de mensen hooguit 12.' : '']) },
  { id: 'niveau', naam: 'Niveau computer', uitleg: '', std: 1, keuzes: [[0, 'Makkelijk', 'De computer slaapt nog half.'], [1, 'Normaal', 'Doet leuk mee en maakt genoeg fouten.'], [2, 'Pittig', 'Voor wie een uitdaging wil.']] },
  { id: 'dobbel', naam: 'Dobbelsteen', uitleg: '', std: 10, keuzes: [[6, '1 t/m 6', 'Kleine stapjes, dus een langer spel.'], [10, '1 t/m 10', 'Lekker tempo.']] },
  { id: 'start', naam: 'Startmunten', uitleg: 'Waar iedereen mee begint.', std: 20, keuzes: [[10, '10'], [20, '20'], [50, '50']] },
  { id: 'minitijd', naam: 'Minigames', uitleg: 'Maximale duur per minigame.', std: 90, keuzes: [[60, '1 min'], [90, '1½ min'], [120, '2 min'], [180, '3 min']] },
  { id: 'gok', naam: 'Inzet Douwe', uitleg: '', std: 35, keuzes: [[20, 'Mild', 'Douwe pakt ongeveer een vijfde van je munten.'], [35, 'Stevig', 'Douwe zet ongeveer een derde van je munten in.'], [60, 'Meedogenloos', 'Ruim de helft van je munten op het spel.']] },
  { id: 'denktijd', naam: 'Quizvraag', uitleg: 'Denktijd per vraag. Sneller goed geeft meer punten.', std: 15, keuzes: [[10, '10 sec'], [15, '15 sec'], [20, '20 sec'], [30, '30 sec']] },
  { id: 'gebeurtenis', naam: 'Rampen', uitleg: '', std: 1, keuzes: [[0, 'Uit', 'Het bord blijft zoals het is.'], [1, 'Aan', 'Af en toe een aardbeving, storm of happy hour.']] },
  { id: 'bonus', naam: 'Bonusprijzen', uitleg: '', std: 1, keuzes: [[0, 'Uit', 'Alleen je munten tellen als punten.'], [1, 'Aan', 'Aan het eind drie Gouden Eierballen van 10 punten.']] },
  { id: 'intro', naam: 'Uitleg vooraf', uitleg: '', std: 2, keuzes: [[0, 'Overslaan', 'Meteen dobbelen.'], [1, 'Kort', 'Alleen het belangrijkste.'], [2, 'Volledig', 'Eppo legt alles uit, en er komt bezoek.']] },
];
export function standaardRegels() { const r = Object.fromEntries(REGELS.map((x) => [x.id, x.std])); try { const o = JSON.parse(localStorage.getItem('nowe-regels') || '{}'); for (const x of REGELS) if (x.keuzes.some((k) => k[0] === o[x.id])) r[x.id] = o[x.id]; } catch { /* mag */ } return r; }

let plan = null;
// Speelt het bord een aantal keer na (alleen het lopen) en telt de tijd per tegel op.
export function schatMinuten(r) {
  plan ??= maakPlan(); const n = Math.min(12, Math.max(2, r.spelers + r.bots)), T = plan.tegels, potjes = 60; let som = 0;
  const duur = { start: 1, neutraal: 1.5, munt: 3.5, minmunt: 3.5, powerup: 9, quiz: 24 + 3 * (r.denktijd * 0.55 + 8), minigame: 38 + r.minitijd * 0.6, pompeblad: 44 };
  for (let p = 0; p < potjes; p++) { const pos = Array(n).fill(0), ron = Array(n).fill(0); let t = [6, 45, 120][r.intro] + n * 4 + 55 + (r.bonus ? 30 : 0), klaar = false; while (!klaar) { for (let s = 0; s < n; s++) { let w = 1 + Math.floor(Math.random() * r.dobbel); t += 9 + w * 0.42; while (w-- > 0) { const v = T[pos[s]].volg; pos[s] = v[v.length > 1 && Math.random() < 0.4 ? 1 : 0]; if (pos[s] === 0) { ron[s]++; t += 2.5; if (ron[s] >= r.rondjes) klaar = true; } } t += duur[T[pos[s]].soort]; } if (r.gebeurtenis) t += 3; } som += t; }
  return som / potjes / 60;
}
export function schatDuur(r) { const m = schatMinuten(r), rond = m < 20 ? Math.round(m) : Math.round(m / 5) * 5; if (rond < 60) return `±${rond} minuten`; const u = Math.floor(rond / 60), q = rond % 60; return `±${u} uur${q ? ` en ${q} min` : ''}`; }
