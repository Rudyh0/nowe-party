// De spelregels die de host vooraf instelt, en de schatting van de speelduur.
import { AFSTEEK, BOTKANS, maakPlan } from './bordplan.js';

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
  { id: 'pauzes', naam: 'Plaspauzes', uitleg: 'Per persoon, 7 minuten per keer.', std: 2, keuzes: [[0, 'Uit', 'Ophouden dus.'], [1, '1 keer'], [2, '2 keer'], [3, '3 keer'], [4, '4 keer'], [5, '5 keer']] },
  { id: 'pauzemuziek', naam: 'Pauzemuziek', uitleg: '', std: 1, keuzes: [[0, 'Uit', 'Het spel zwijgt, dus zet zelf iets op.'], [1, 'Aan', 'Je eigen muziek van de server, of anders die van de lobby.']] },
  { id: 'intro', naam: 'Uitleg vooraf', uitleg: '', std: 2, keuzes: [[0, 'Overslaan', 'Meteen dobbelen.'], [1, 'Kort', 'Alleen het belangrijkste.'], [2, 'Volledig', 'Eppo legt alles uit, en er komt bezoek.']] },
];
export function standaardRegels() { const r = Object.fromEntries(REGELS.map((x) => [x.id, x.std])); try { const o = JSON.parse(localStorage.getItem('nowe-regels') || '{}'); for (const x of REGELS) if (x.keuzes.some((k) => k[0] === o[x.id])) r[x.id] = o[x.id]; } catch { /* mag */ } return r; }

let plan = null;
// Speelt het bord een aantal keer na (alleen het lopen) en telt de tijd per tegel op.
// De seconden per onderdeel zijn gemeten in echte potjes, plus wat extra omdat mensen langer lezen en kiezen dan computers.
export const TIJD = { beurt: 7.5, stap: 0.42, start: 1.5, neutraal: 2.5, munt: 1.5, minmunt: 1.5, powerup: 15, quiz: [50, 8, 0.55], minigame: [51, 0.6], op: 6, pompeblad: 47, vakantie: 62, rondje: 1.8, ramp: 3.6, intro: [2, 45, 135], volgorde: [12, 1], finale: [40, 14] };
export function schatPotjes(r, potjes = 160, D = TIJD) {   // minuten per nagespeeld potje, van kort naar lang
  plan ??= maakPlan(); const n = Math.min(12, Math.max(2, r.spelers + r.bots)), T = plan.tegels, uit = [];
  const duur = { start: D.start, neutraal: D.neutraal, munt: D.munt, minmunt: D.minmunt, powerup: D.powerup, quiz: D.quiz[0] + 3 * (r.denktijd * D.quiz[2] + D.quiz[1]), minigame: D.minigame[0] + r.minitijd * D.minigame[1], pompeblad: D.pompeblad, cherso: D.vakantie, villa: D.vakantie };
  for (let p = 0; p < potjes; p++) {
    const pos = Array(n).fill(0), ron = Array(n).fill(0), kort = Array(n).fill(false), op = new Set(); let t = D.intro[r.intro] + D.volgorde[0] + n * D.volgorde[1] + D.finale[0] + (r.bonus ? D.finale[1] : 0), klaar = false;
    while (!klaar) {
      for (let s = 0; s < n; s++) {
        let w = 1 + Math.floor(Math.random() * r.dobbel); t += D.beurt + w * D.stap; while (w-- > 0) { const q = T[pos[s]], af = q.splitsing && Math.random() < BOTKANS[q.splitsing]; if (af && q.splitsing === AFSTEEK) kort[s] = true; pos[s] = q.volg[af ? 1 : 0]; if (pos[s] === 0) { op.clear(); t += D.rondje; if (kort[s]) { kort[s] = false; continue; } ron[s]++; if (ron[s] >= r.rondjes) klaar = true; } }   // is er iemand rond, dan komen alle gespeelde minigames terug
        const k = T[pos[s]].soort; if (k === 'minigame' && op.has(pos[s])) t += D.op; else { t += duur[k]; if (k === 'minigame') op.add(pos[s]); }
      } if (r.gebeurtenis) t += D.ramp;
    } uit.push(t / 60);
  }
  return uit.sort((a, b) => a - b);
}
export function schatMinuten(r) { const l = schatPotjes(r); return l.reduce((a, b) => a + b, 0) / l.length; }
const uur = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
// De dobbelsteen maakt veel uit, dus we geven een marge: twee van de drie potjes vallen hierbinnen.
export function schatDuur(r) { const l = schatPotjes(r), stap = l[l.length >> 1] > 120 ? 15 : 5, op = (f, k) => k(l[Math.floor(l.length * f)] / stap) * stap, a = Math.max(5, op(0.17, Math.floor)), b = Math.max(a + 5, op(0.83, Math.ceil)); return b <= 90 ? `${a} tot ${b} minuten` : `${uur(a)} tot ${uur(b)} uur`; }
