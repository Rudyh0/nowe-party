// Test van de volgorde- en dubbelcontrole in js/gedeeld/netwerk.js: node tests/test_netwerk.mjs
import { Volgorde, nieuwer } from '../js/gedeeld/netwerk.js';
import assert from 'node:assert';

const wacht = (ms) => new Promise((ok) => setTimeout(ok, ms));
let zaad = 7; const r = () => (zaad = (zaad * 16807) % 2147483647) / 2147483647;

// twee wegen, elk op volgorde, met eigen vertraging: alles precies één keer en op volgorde
for (let keer = 0; keer < 200; keer++) {
  const uit = [], V = new Volgorde((m) => uit.push(m), 1000), n = 60, wegen = [0, 1].map((w) => { let t = 0; return Array.from({ length: n }, (_, i) => ({ t: (t = Math.max(t, i * 5) + r() * (w ? 40 : 8)), n: i + 1 })).filter((x) => w || x.n > 5); });
  for (const x of wegen.flat().sort((a, b) => a.t - b.t)) V.neem(x.n, x.n);
  V.stop(); assert.deepStrictEqual(uit, Array.from({ length: n }, (_, i) => i + 1));
}
// een bericht dat over geen enkele weg aankomt houdt de rest niet lang op
{ const uit = [], V = new Volgorde((m) => uit.push(m), 30); V.neem(1, 1); V.neem(3, 3); V.neem(4, 4); assert.deepStrictEqual(uit, [1]); await wacht(60); assert.deepStrictEqual(uit, [1, 3, 4]); V.neem(2, 2); V.neem(5, 5); assert.deepStrictEqual(uit, [1, 3, 4, 5]); V.neem(8, 8); V.neem(7, 7); await wacht(60); assert.deepStrictEqual(uit, [1, 3, 4, 5, 7, 8]); V.stop(); }
// tellers die rondgaan
assert(nieuwer(5, 4)); assert(!nieuwer(4, 5)); assert(!nieuwer(5, 5)); assert(nieuwer(1, undefined)); assert(nieuwer((2147483647 + 1) | 0, 2147483647));
console.log('Alles goed: volgorde en dubbele berichten.');
