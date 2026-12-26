// Automatisch opslaan. Na elke worp en aan het begin van elke beurt bewaart het grote scherm de stand in de browser.
// Loopt het spel vast of gaat de pagina dicht, dan kun je verder vanaf de laatste worp.
const SLEUTEL = 'nowe-potje', HOUDBAAR = 24 * 3600 * 1000, VELDEN = ['munten', 'tegel', 'rondjes', 'kort', 'dubbelDobbel', 'dubbelMunt', 'pauzes', 'stat'];
const kopie = (x) => JSON.parse(JSON.stringify(x));

// fase: 'gooi' (moet nog gooien), 'tegel' (heeft gegooid en staat op zijn nieuwe tegel), 'klaar' (tegel overslaan) of 'finale'
export function bewaar(spel, fase, s = null, extra = false) {
  const l = spel.spelers.filter((x) => spel.groep.lijst.includes(x)), nr = (x) => (x ? l.indexOf(x) : -1);
  const o = { v: 1, tijd: Date.now(), code: spel.groep.code, sleutel: spel.groep.sleutel, regels: spel.regels, ronde: spel.ronde, fase, extra, wie: nr(s), volg: spel.volg.map(nr).filter((i) => i >= 0), happy: spel.happy, finish: nr(spel.finish), koning: nr(spel.koning), vorigeMini: spel.vorigeMini, vorigeOnderwerp: spel.vorigeOnderwerp, mis: 0, tegels: spel.bord.tegels.map((t) => [t.soort, t.op ? 1 : 0]), spelers: l.map((x) => ({ sid: x.sid, bot: !!x.bot, over: !!x.over, naam: x.naam, pop: x.pop, kleur: x.kleur, ...Object.fromEntries(VELDEN.map((k) => [k, x[k]])) })) };
  schrijf(o); return o;
}
export function schrijf(o) { try { localStorage.setItem(SLEUTEL, JSON.stringify(o)); } catch { /* dan maar niet */ } }
export function lees() {
  try { const o = JSON.parse(localStorage.getItem(SLEUTEL)); return o?.v === 1 && Date.now() - o.tijd < HOUDBAAR && Array.isArray(o.spelers) && o.spelers.length > 1 && o.spelers.every((s) => s.naam && s.pop) && o.volg?.length ? o : null; } catch { return null; }
}
export function wis() { try { localStorage.removeItem(SLEUTEL); } catch { /* mag */ } }
export function omschrijf(o) {
  const m = o.spelers.filter((s) => !s.bot).map((s) => s.naam), c = o.spelers.length - m.length, d = new Date(o.tijd), wie = [...m, ...(c ? [c === 1 ? '1 computer' : `${c} computers`] : [])]; return `Opgeslagen om ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}, beurt ${Math.max(1, o.ronde)}. Met ${wie.length > 1 ? `${wie.slice(0, -1).join(', ')} en ${wie.at(-1)}` : wie[0]}.`;
}
// De opgeslagen stand terugzetten in de spelers en op het bord.
export function zetTerug(spel, o) {
  const l = o.spelers.map((q) => spel.groep.lijst.find((s) => s.naam === q.naam)), B = spel.bord, wie = (i) => (i >= 0 ? l[i] || null : null); o.spelers.forEach((q, i) => { const s = l[i]; if (s) Object.assign(s, kopie(Object.fromEntries(VELDEN.map((k) => [k, q[k]])))); });
  spel.ronde = o.ronde; spel.volg = o.volg.map(wie).filter((s) => s && spel.spelers.includes(s)); for (const s of spel.spelers) if (!spel.volg.includes(s)) spel.volg.push(s); spel.happy = o.happy; spel.finish = wie(o.finish); spel.vorigeMini = o.vorigeMini || []; spel.vorigeOnderwerp = o.vorigeOnderwerp || [];
  if (o.tegels.length === B.tegels.length) { B.tegels.forEach((t, i) => { [t.soort, t.op] = [o.tegels[i][0], !!o.tegels[i][1]]; }); B.bouwTegels(); } for (const s of spel.spelers) if (!B.tegels[s.tegel]) s.tegel = 0; B.schik(null, 0); for (const [s, p] of B.poppen) p.obj.position.copy(B.plek(s)); spel.koning = wie(o.koning); if (spel.koning) B.kroon.van = spel.koning; return wie(o.wie);
}
