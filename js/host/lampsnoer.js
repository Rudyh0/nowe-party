// Een snoer echte kerstlampjes om een element heen: gedraaid groen draad, fittingen en gekleurde glazen peertjes die om de beurt oplichten.
// Het branden zit in drie losse lagen. Zo hoeft de browser alleen de doorzichtigheid te veranderen en niets opnieuw te tekenen.
const KLEUREN = [['#ffc53d', '#8a5a08'], ['#ff3b4e', '#6d0716'], ['#46b4ff', '#0c3f70'], ['#4fdc84', '#0d5a2e'], ['#ff86c6', '#7a2154']];

function teken(el) {
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize), W = el.offsetWidth, H = el.offsetHeight; if (!W || !H) return; const sleutel = `${W}x${H}`; if (el._maat === sleutel) return; el._maat = sleutel;
  const R = Math.min(3 * rem, W / 2, H / 2), a = W - 2 * R, b = H - 2 * R, q = Math.PI / 2 * R, om = 2 * (a + b) + 4 * q, L = 2.5 * rem, n = Math.max(15, Math.round(om / (3.75 * rem) / 15) * 15);
  const punt = (s) => {   // plek en richting naar buiten op de rand, vanaf linksboven met de klok mee
    s = (s % om + om) % om; const hoek = (x, y, h0, d) => { const h = h0 + d / R; return [x + Math.cos(h) * R, y + Math.sin(h) * R, h]; };
    for (const [len, f] of [[a, (d) => [R + d, 0, -Math.PI / 2]], [q, (d) => hoek(W - R, R, -Math.PI / 2, d)], [b, (d) => [W, R + d, 0]], [q, (d) => hoek(W - R, H - R, 0, d)], [a, (d) => [W - R - d, H, Math.PI / 2]], [q, (d) => hoek(R, H - R, Math.PI / 2, d)], [b, (d) => [0, H - R - d, Math.PI]], [q, (d) => hoek(R, R, Math.PI, d)]]) { if (s <= len) return f(s); s -= len; } return [R, 0, -Math.PI / 2];
  };
  const g = (v) => v.toFixed(1), draad = (teken_, uit) => { let d = ''; const k = n * 6; for (let i = 0; i <= k; i++) { const [x, y, h] = punt(i / k * om), w = Math.sin(i / 6 * Math.PI * 2) * teken_ * uit; d += `${i ? 'L' : 'M'}${g(x + Math.cos(h) * w)} ${g(y + Math.sin(h) * w)}`; } return d; };
  const plekken = Array.from({ length: n }, (_, i) => { const [x, y, h] = punt((i + 0.5) / n * om); return { x, y, r: h * 180 / Math.PI + 90 + Math.sin(i * 2.4) * 9, k: i % KLEUREN.length, laag: i % 3 }; }), l = (f) => (f * L).toFixed(1);
  const glas = `M${l(-0.17)} ${l(-0.2)}C${l(-0.44)} ${l(-0.46)} ${l(-0.25)} ${l(-0.86)} 0 ${l(-1.08)}C${l(0.25)} ${l(-0.86)} ${l(0.44)} ${l(-0.46)} ${l(0.17)} ${l(-0.2)}Z`, zet = (p) => `transform="translate(${g(p.x)} ${g(p.y)}) rotate(${g(p.r)})"`;
  const verf = (id, f) => KLEUREN.map((k, i) => f(k, `${id}${i}`)).join(''), svg = (klas, inhoud) => `<svg class="${klas}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${inhoud}</svg>`;
  const uit = svg('snoer', `<defs>${verf('ku', ([k, d], id) => `<linearGradient id="${id}" x1="0" x2="1" y1="0" y2="0.3"><stop offset="0" stop-color="${k}" stop-opacity=".95"/><stop offset=".45" stop-color="${k}"/><stop offset="1" stop-color="${d}"/></linearGradient>`)}<linearGradient id="kf"><stop offset="0" stop-color="#2f8a55"/><stop offset=".4" stop-color="#1b5e38"/><stop offset="1" stop-color="#0a2c19"/></linearGradient></defs>`
    + [[1, '#0c3a20'], [-1, '#15583a']].map(([t, k]) => `<path d="${draad(t, 0.2 * rem)}" fill="none" stroke="${k}" stroke-width="${g(0.3 * rem)}" stroke-linejoin="round"/>`).join('')
    + plekken.map((p) => `<g ${zet(p)}><path d="${glas}" fill="url(#ku${p.k})" stroke="${KLEUREN[p.k][1]}" stroke-width="${l(0.03)}"/><path d="M${l(-0.17)} ${l(-0.42)}Q${l(-0.2)} ${l(-0.66)} ${l(-0.05)} ${l(-0.86)}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="${l(0.06)}" stroke-linecap="round"/><rect x="${l(-0.19)}" y="${l(-0.26)}" width="${l(0.38)}" height="${l(0.42)}" rx="${l(0.06)}" fill="url(#kf)"/><path d="M${l(-0.19)} ${l(-0.12)}H${l(0.19)}M${l(-0.19)} ${l(0.02)}H${l(0.19)}" stroke="#06200f" stroke-opacity=".55" stroke-width="${l(0.03)}"/></g>`).join(''));
  const aan = [0, 1, 2].map((laag) => svg(`brand b${laag}`, `<defs>${verf(`g${laag}_`, ([k], id) => `<radialGradient id="${id}"><stop offset="0" stop-color="${k}" stop-opacity=".85"/><stop offset=".35" stop-color="${k}" stop-opacity=".34"/><stop offset="1" stop-color="${k}" stop-opacity="0"/></radialGradient>`)}${verf(`a${laag}_`, ([k], id) => `<radialGradient id="${id}" cx=".5" cy=".62" r=".62"><stop offset="0" stop-color="#fffdf0"/><stop offset=".3" stop-color="#fff3cf" stop-opacity=".95"/><stop offset=".72" stop-color="${k}"/><stop offset="1" stop-color="${k}"/></radialGradient>`)}</defs>`
    + plekken.filter((p) => p.laag === laag).map((p) => `<g ${zet(p)}><circle cy="${l(-0.6)}" r="${l(1.55)}" fill="url(#g${laag}_${p.k})"/><path d="${glas}" fill="url(#a${laag}_${p.k})"/></g>`).join('')));
  el.innerHTML = uit + aan.join('');
}

export function lampsnoer(el) { const doe = () => teken(el); new ResizeObserver(doe).observe(el); document.fonts?.ready.then(doe); doe(); }
