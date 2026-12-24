// WebSocket-verbinding die zichzelf herstelt. Zowel voor het grote scherm als voor de telefoons.

export class Lijn {
  constructor(o) { this.o = o; this.ws = null; this.poging = 0; this.gestopt = false; this.laatst = 0; this.verbind(); this.timer = setInterval(() => this.bewaak(), 4000); }
  get open() { return this.ws && this.ws.readyState === 1; }

  verbind() {
    if (this.gestopt) return;
    clearTimeout(this.wacht);
    const url = `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws`;
    let ws; try { ws = new WebSocket(url); } catch { this.straks(); return; }
    this.ws = ws; this.laatst = Date.now();
    ws.onopen = () => { if (this.ws !== ws) return; this.poging = 0; this.laatst = Date.now(); this.o.open?.(); };
    ws.onmessage = (e) => { if (this.ws !== ws) return; this.laatst = Date.now(); let m; try { m = JSON.parse(e.data); } catch { return; } if (m && m.t !== 'pong') this.o.bericht?.(m); };
    ws.onclose = () => { if (this.ws !== ws) return; this.ws = null; this.o.dicht?.(); this.straks(); };
    ws.onerror = () => {};
  }
  straks() { if (this.gestopt) return; clearTimeout(this.wacht); this.poging++; this.wacht = setTimeout(() => this.verbind(), Math.min(5000, 250 * 1.7 ** this.poging)); }
  bewaak() {   // telefoons die uit de slaapstand komen hebben soms een dode verbinding die nog open lijkt
    if (this.gestopt) return;
    if (this.open) { if (Date.now() - this.laatst > 13000) { const w = this.ws; this.ws = null; try { w.close(); } catch { /* al dicht */ } this.o.dicht?.(); this.verbind(); } else this.stuur({ t: 'ping' }); }
  }
  meteen() { if (!this.open && !this.gestopt) { this.poging = 0; if (!this.ws || this.ws.readyState > 1) this.verbind(); } else this.stuur({ t: 'ping' }); }
  stuur(m) { if (this.open) { this.ws.send(JSON.stringify(m)); return true; } return false; }
  stop() { this.gestopt = true; clearInterval(this.timer); clearTimeout(this.wacht); if (this.ws) { const w = this.ws; this.ws = null; w.close(); } }
}
