// Records van de afstandsspellen. Ze blijven bewaard op het scherm waarop gespeeld wordt.
export function record(id) { try { const r = JSON.parse(localStorage.getItem('nowe-record-' + id)); return r && Number.isFinite(r.m) ? { m: r.m, naam: String(r.naam || '').slice(0, 14) } : null; } catch { return null; } }
export function nieuwRecord(id, m, naam) { const oud = record(id); if (oud && oud.m >= m) return false; try { localStorage.setItem('nowe-record-' + id, JSON.stringify({ m, naam })); } catch { /* dan niet */ } return true; }
export const meter = (m) => m.toFixed(1).replace('.', ',');
