// Kiest hoe mooi het beeld mag zijn, zodat deze computer het soepel bijhoudt en de videokaart lucht overhoudt.
// Los van de motor, zodat het na te rekenen is (tests/test_beeld.mjs). werk[n] is hoeveel werk stand n ongeveer kost; stand 0 is de mooiste.
const DRUK = 14.5, RUST = 0.8;   // vanaf zoveel milliseconden per beeld gaat het omlaag, en omhoog mag alleen als er dan nog een vijfde over blijft. Bij 60 Hz is er 16,7 ms per beeld.
export class Beeldkeuze {
  constructor(werk) { this.werk = werk; this.max = werk.length - 1; this.n = 0; this.scenes = new Map(); this.hier = this.nieuw(); this.scherm(); this.leeg(); }
  nieuw() { return { n: null, mis: [], van: null, vast: false }; }
  scherm() { this.druk = DRUK; this.vlot = this.traagScherm = false; }
  leeg() { this.m = []; this.goed = this.rondes = 0; this.omhoog = false; }
  // Een ander scherm of een andere grootte: alles wat we wisten klopt niet meer.
  anders() { this.scenes.clear(); this.hier = this.nieuw(); this.scherm(); this.leeg(); }
  // Elke scène weegt anders en onthoudt dus zijn eigen stand. Geeft de stand waarmee deze begint.
  scene(sleutel) { this.hier.n = this.n; let h = this.scenes.get(sleutel); if (!h) this.scenes.set(sleutel, h = this.nieuw()); h.van = null; this.hier = h; this.leeg(); this.over = 20; if (h.n !== null) this.n = h.n; return this.n; }
  // dt: tijd sinds het vorige beeld (s). gpu: hoe lang de videokaart over een beeld doet (ms), 0 als de browser dat niet vertelt. Geeft een nieuwe stand, of null.
  meet(dt, gpu) {
    if (this.over > 0) { this.over--; return null; } const m = this.m; m.push(dt); if (m.length < (gpu > this.druk * (this.traagScherm ? 2.8 : 1.4) ? 45 : 90)) return null;
    const l = m.slice().sort((a, b) => a - b), s = l[Math.floor(l.length * 0.6)], H = this.hier, n = this.n; m.length = 0; this.rondes++;
    if (l[5] < 0.0195) { this.vlot = true; this.traagScherm = false; } else if (!this.vlot && s > 0.03 && s < 0.036 && ((gpu && gpu < 7) || n >= this.max - 1)) this.traagScherm = true;   // vlot: dit scherm kan 60 beelden per seconde. Anders is het er een van 30, en is er per beeld twee keer zoveel tijd
    const maal = this.traagScherm ? 2 : 1, druk = this.druk * maal, rust = druk * RUST, traag = s > (n < 3 ? 0.0215 : n < this.max - 1 ? 0.026 : 0.034) * maal, vol = gpu / this.werk[n];
    if (gpu > druk || traag) {
      this.goed = 0; if (this.omhoog && this.rondes < 4) H.mis[n] = (H.mis[n] || 0) + 1;   // net omhoog gegaan en meteen te zwaar: dat blijven we niet proberen
      if (gpu > druk) { H.van = null; const t = this.werk.findIndex((w, i) => i > n && vol * w <= rust); return this.naar(t < 0 ? this.max : t); }
      // Traag, maar niet aantoonbaar door ons beeld: de browser vertelt het niet, of het scherm eromheen kost te veel (een grote tv). Een paar stappen proberen, en onthouden of dat hielp.
      if (H.vast || (gpu && gpu < 5)) return null; H.van ??= { n, s, gpu }; if (s < H.van.s * 0.9) H.van = { n, s, gpu };
      else if (n - H.van.n >= (gpu ? 2 : 4) || n === this.max) { const t = H.van.n; H.van = null; if (this.vlot) H.vast = true; else this.traagScherm = true; return this.naar(t); }   // het hielp niet: dan ligt het aan iets anders, en is een kaler beeld zonde
      return this.naar(n + 1);
    }
    if (H.van) { if (H.van.gpu && n > H.van.n && s < H.van.s * 0.9) this.druk = Math.max(6, Math.min(this.druk, H.van.gpu * 0.96)); H.van = null; }   // het hielp wel: dan ligt de grens op dit scherm lager
    if (s > 0.0185 * maal) { this.goed = 0; return null; } this.goed++; if (!n || (H.mis[n - 1] || 0) > 1) return null;
    const straks = gpu ? vol * this.werk[n - 1] : 0; if (straks > rust || this.goed < (straks && straks < rust * 0.8 ? 3 : 8)) return null; this.naar(n - 1); this.omhoog = true; return this.n;
  }
  naar(n) { n = Math.min(n, this.max); if (n === this.n) return null; this.n = n; this.leeg(); return n; }
}
