// De natuurkunde van het rad van fortuin: een zwaar rad met pennen op de vakgrenzen, en een verende flipper die daar tegenaan tikt.
// - Een pen duwt de flipper opzij. Dat kost het rad vaart; bij het loslaten klapt de flipper terug en trilt na.
// - Heeft het rad te weinig vaart om de flipper om te buigen, dan duwt de flipper het rad terug het vak in.
// Daardoor blijft het rad nooit op een grens liggen: in rust hangt de flipper altijd recht en vrij in één vak.
export const N = 12, STAP = Math.PI * 2 / N, R = 3.2, HOOG = 3.77, LANG = 0.74;   // pennen op straal R; scharnier van de flipper op HOOG boven het midden; flipper is LANG
const DIK = 0.17, VEER = 0.5, MARGE = 0.1;   // halve dikte van pen en flipper samen; stijfheid tegenover het gewicht van het rad; zo ver blijft het rad minstens van een grens
export class Radwerk {
  constructor(a = 0) { this.a = a; this.w = 0; this.phi = 0; this.dphi = 0; this.kant = new Map(); this.tikken = 0; this.t = 0; this.raak = false; }
  // hoek van pen i ten opzichte van recht boven; positief is rechts, en daar komen de pennen vandaan
  beta(i) { let b = ((i + 0.5) * STAP - this.a) % (N * STAP); if (b > Math.PI) b -= N * STAP; if (b < -Math.PI) b += N * STAP; return b; }
  rand() { let m = 9; for (let i = 0; i < N; i++) { const b = this.beta(i); if (Math.abs(b) < Math.abs(m)) m = b; } return m; }   // dichtstbijzijnde grens
  get vak() { return ((Math.round(this.a / STAP) % N) + N) % N; }
  grens(b) { const x = R * Math.sin(b), y = HOOG - R * Math.cos(b), D = Math.hypot(x, y); return D >= LANG ? null : [Math.atan2(x, y), Math.asin(Math.min(1, DIK / D))]; }
  stap(h) {
    this.t += h; let stuw = 0; this.raak = false;
    for (let i = 0; i < N; i++) {
      const b = this.beta(i), g = this.grens(b); if (!g) { if (this.kant.has(i)) { if (this.kant.get(i) > 0 ? b < 0 : b > 0) this.tikken++; this.kant.delete(i); } continue; }
      if (!this.kant.has(i)) this.kant.set(i, g[0] >= this.phi ? 1 : -1); const k = this.kant.get(i), doel = g[0] - k * g[1]; if (k > 0 ? this.phi < doel : this.phi > doel) continue;
      // contact: de flipper ligt tegen de pen en buigt met hem mee
      this.raak = true; const e = 1e-4, g2 = this.grens(b - e), helling = g2 ? ((g2[0] - k * g2[1]) - doel) / e : 0; this.phi = doel; this.dphi = helling * this.w; if (k > 0 ? doel < 0 : doel > 0) stuw -= VEER * doel * helling;
    }
    if (!this.raak) { this.dphi += (-1500 * this.phi - 17 * this.dphi) * h; this.phi += this.dphi * h; }
    let kr = stuw; const r = this.rand(), traag = Math.abs(this.w) < 0.4; if (traag && Math.abs(stuw) < 0.12 && Math.abs(r) < MARGE + 0.015) kr += Math.sign(r || 1) * -0.55;   // bijna stil vlak naast een pen: het rad zakt het vak in
    // wrijving: flink bij vaart, bijna niks als het rad haast stilhangt, zodat een gebogen flipper het altijd nog terug kan duwen
    const v = Math.abs(this.w), rem = (0.05 + 0.95 * v / (v + 0.7) + 0.12 * v) * h; this.w += kr * h; this.w = Math.abs(this.w) <= rem && Math.abs(kr) < 0.05 ? 0 : this.w - Math.sign(this.w) * Math.min(rem, Math.abs(this.w)); this.a += this.w * h;
  }
  // Eén beeldje vooruit. Geeft true als het rad echt stilstaat, vrij van de pennen.
  beeld(dt) { const n = Math.max(1, Math.ceil(dt / 0.0015)); for (let i = 0; i < n; i++) this.stap(dt / n); return this.w === 0 && !this.raak && Math.abs(this.phi) < 0.01 && Math.abs(this.rand()) >= MARGE; }
}
