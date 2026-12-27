// De verbinding tussen telefoon en groot scherm. Er zijn twee wegen:
// 1. Lijn: een WebSocket via de server. Die is er altijd en herstelt zichzelf.
// 2. SnelLijn: rechtstreeks van telefoon naar scherm (WebRTC). Binnen hetzelfde wifi-netwerk scheelt dat de hele omweg over internet.
// Losse berichten (knoppen, antwoorden, schermen) gaan genummerd over allebei de wegen: de eerste die aankomt telt, de andere wordt genegeerd.
// Standen (joystick, mikken) gaan over de snelle weg zonder herhaling: een oude stand opnieuw sturen heeft geen zin, de nieuwste telt.

export class Lijn {
  constructor(o) { this.o = o; this.ws = null; this.poging = 0; this.gestopt = false; this.laatst = 0; this.rtt = 0; this.snelst = undefined;   // snelst: de reistijd op een goed moment, zonder de keren dat een van beide kanten even druk was
    this.verbind(); this.timer = setInterval(() => this.bewaak(), 2500); this.net = () => this.meteen(); addEventListener('online', this.net); }
  get open() { return this.ws && this.ws.readyState === 1; }

  verbind() {
    if (this.gestopt) return;
    clearTimeout(this.wacht);
    const url = `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws`;
    let ws; try { ws = new WebSocket(url); } catch { this.straks(); return; }
    this.ws = ws; this.laatst = Date.now();
    ws.onopen = () => { if (this.ws !== ws) return; this.poging = 0; this.laatst = Date.now(); this.o.open?.(); this.tik(); };
    ws.onmessage = (e) => { if (this.ws !== ws) return; this.laatst = Date.now(); let m; try { m = JSON.parse(e.data); } catch { return; } if (!m) return; if (m.t === 'pong') { if (m.tijd) { const r = performance.now() - m.tijd; this.rtt = this.rtt ? this.rtt * 0.8 + r * 0.2 : r; this.snelst = Math.min(r, (this.snelst ?? r) + 4); } return; } this.o.bericht?.(m); };
    ws.onclose = () => { if (this.ws !== ws) return; this.ws = null; this.o.dicht?.(); this.straks(); };
    ws.onerror = () => {};
  }
  straks() { if (this.gestopt) return; clearTimeout(this.wacht); this.poging++; this.wacht = setTimeout(() => this.verbind(), Math.min(5000, 150 * 1.7 ** this.poging)); }
  tik() { this.stuur({ t: 'ping', tijd: Math.round(performance.now() * 10) / 10 }); }
  bewaak() {   // telefoons die uit de slaapstand komen hebben soms een dode verbinding die nog open lijkt
    if (this.gestopt) return;
    if (this.open) { if (Date.now() - this.laatst > 8500) { const w = this.ws; this.ws = null; try { w.close(); } catch { /* al dicht */ } this.o.dicht?.(); this.verbind(); } else this.tik(); }
  }
  meteen() { if (!this.open && !this.gestopt) { this.poging = 0; if (!this.ws || this.ws.readyState > 1) this.verbind(); } else this.tik(); }
  stuur(m) { if (this.open) { this.ws.send(JSON.stringify(m)); return true; } return false; }
  // Vast begin van het bericht, zodat de server de inhoud ongezien kan doorgeven.
  naar(id, tekst) { if (this.open) { this.ws.send(`{"t":"naar","id":"${id}","d":${tekst}}`); return true; } return false; }
  stop() { this.gestopt = true; clearInterval(this.timer); clearTimeout(this.wacht); removeEventListener('online', this.net); if (this.ws) { const w = this.ws; this.ws = null; w.close(); } }
}

// Zet genummerde berichten die over twee wegen binnenkomen op volgorde, en elk maar één keer.
export class Volgorde {
  constructor(klaar, geduld = 250) { this.klaar = klaar; this.geduld = geduld; this.n = 0; this.later = new Map(); this.tm = null; }
  neem(n, m) {
    if (n <= this.n || this.later.has(n)) return; if (n === this.n + 1) { this.n = n; this.klaar(m); this.rest(); return; }
    this.later.set(n, m); this.tm ??= setTimeout(() => this.sla(), this.geduld);   // er mist er een: die komt zo over de andere weg
  }
  rest() { let m; while ((m = this.later.get(this.n + 1)) !== undefined) { this.later.delete(++this.n); this.klaar(m); } if (!this.later.size) { clearTimeout(this.tm); this.tm = null; } }
  sla() { this.tm = null; if (!this.later.size) return; this.n = Math.min(...this.later.keys()) - 1; this.rest(); if (this.later.size) this.tm = setTimeout(() => this.sla(), this.geduld); }
  stop() { clearTimeout(this.tm); this.later.clear(); }
}

// Is nummer a nieuwer dan b? Blijft kloppen als de teller rondgaat.
export const nieuwer = (a, b) => b === undefined || ((a - b) | 0) > 0;

export const kanSnel = () => typeof RTCPeerConnection === 'function';
// o: { begin (het scherm begint), sein(obj) voor de afspraken via de server, los(arr), vast(tekst), staat(open) }
export class SnelLijn {
  constructor(o) {
    this.o = o; this.open = false; this.rtt = 0; this.snelst = undefined; this.laatst = 0; this.weg_ = false; this.ijs = []; this.klaar = false;
    const eigen = location.protocol === 'https:' && !/^[\d.:[\]]+$/.test(location.hostname), pc = this.pc = new RTCPeerConnection({ iceServers: eigen ? [{ urls: `stun:${location.hostname}:3478` }] : [] });
    this.k1 = pc.createDataChannel('los', { negotiated: true, id: 1, ordered: false, maxRetransmits: 0 }); this.k2 = pc.createDataChannel('vast', { negotiated: true, id: 2, ordered: true });
    pc.onicecandidate = (e) => { if (e.candidate?.candidate && !this.weg_) o.sein({ ijs: e.candidate.candidate, mid: e.candidate.sdpMid }); };
    pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed' || pc.connectionState === 'closed') this.stop(); };
    this.k1.onopen = () => this.tik(); this.k1.onmessage = (e) => { this.leeft(); let m; try { m = JSON.parse(e.data); } catch { return; } if (m[0] === 8) return; if (m[0] === 0) this.los([9, m[1]], true); else if (m[0] === 9) { const r = performance.now() - m[1]; this.rtt = this.rtt ? this.rtt * 0.8 + r * 0.2 : r; this.snelst = Math.min(r, (this.snelst ?? r) + 1.5); } else o.los?.(m); };
    this.k2.onmessage = (e) => { this.leeft(); o.vast?.(e.data); }; this.k2.onclose = () => this.stop();
    this.tm = setInterval(() => this.tik(), 700); if (o.begin) this.doe(async () => { await pc.setLocalDescription(); o.sein({ sdp: pc.localDescription.sdp, soort: 'offer' }); });
  }
  doe(f) { this.rij = (this.rij || Promise.resolve()).then(() => (this.weg_ ? null : f())).catch((e) => { if (!this.weg_) { console.warn('snelle lijn lukt niet', e?.message || e); this.stop(); } }); }
  // Afspraak van de andere kant (via de server binnengekomen).
  sein(d) {
    if (d.sdp) this.doe(async () => { await this.pc.setRemoteDescription({ type: d.soort === 'offer' ? 'offer' : 'answer', sdp: String(d.sdp) }); this.klaar = true; for (const c of this.ijs.splice(0)) await this.voeg(c); if (d.soort === 'offer') { await this.pc.setLocalDescription(); this.o.sein({ sdp: this.pc.localDescription.sdp, soort: 'answer' }); } });
    else if (d.ijs) this.doe(() => (this.klaar ? this.voeg(d) : void this.ijs.push(d)));
  }
  voeg(d) { return this.pc.addIceCandidate({ candidate: String(d.ijs), sdpMid: d.mid ?? '0' }).catch(() => {}); }
  leeft() { this.laatst = performance.now(); if (!this.open && !this.weg_ && this.k2.readyState === 'open') { this.open = true; this.o.staat?.(true); } }
  tik() { if (this.weg_) return; if (this.open && performance.now() - this.laatst > 2300) { this.open = false; this.o.staat?.(false); } this.los([0, Math.round(performance.now() * 10) / 10], true); }   // even niets gehoord: dan neemt de server het meteen over
  los(m, altijd) { if ((this.open || altijd) && this.k1.readyState === 'open' && this.k1.bufferedAmount < 4096) { try { this.k1.send(JSON.stringify(m)); return true; } catch { /* net dicht */ } } return false; }
  vast(tekst) { if (this.open && this.k2.readyState === 'open') { try { this.k2.send(tekst); return true; } catch { /* net dicht */ } } return false; }
  stop() { if (this.weg_) return; this.weg_ = true; clearInterval(this.tm); const was = this.open; this.open = false; try { this.pc.close(); } catch { /* al dicht */ } if (was) this.o.staat?.(false); this.o.klaar?.(); }
}
