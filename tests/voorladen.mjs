// Zet in index.html en speel.html welke bestanden de pagina nodig heeft, zodat de browser ze in één keer ophaalt in plaats van laag voor laag.
//   node tests/voorladen.mjs          bijwerken
//   node tests/voorladen.mjs --kijk   alleen controleren (fout als er iets niet klopt)
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), kijk = process.argv.includes('--kijk'); let fout = 0;
const nodig = (begin, al = new Map()) => { const loop = (f, d) => { if (al.has(f) && al.get(f) <= d) return; al.set(f, d); for (const m of fs.readFileSync(path.join(root, f), 'utf8').matchAll(/^(?:import|export)\s[^'"\n]*?from\s*['"]([^'"]+)['"]|^import\s*['"]([^'"]+)['"]/gm)) loop(path.posix.join(path.posix.dirname(f), m[1] || m[2]), d + 1); }; loop(begin, 0); return al; };
const PAGINA = { 'index.html': [['js/host/main.js']], 'speel.html': [['js/telefoon/main.js'], ['js/telefoon/maker.js', 'js/telefoon/podiumpje.js']] };
for (const [html, groepen] of Object.entries(PAGINA)) {
  const al = new Set(), regels = []; groepen.forEach((g, i) => { const m = new Map(); for (const b of g) nodig(b, m); for (const [f] of [...m].sort((a, b) => a[1] - b[1])) { if (al.has(f)) continue; al.add(f); regels.push(`  <link rel="modulepreload" href="${f}"${i ? ' fetchpriority="low"' : ''}>`); } });
  const p = path.join(root, html), t = fs.readFileSync(p, 'utf8'), n = t.replace(/ *<!-- voorladen -->[\s\S]*?<!-- \/voorladen -->\n/, '').replace(/( *<script type="module")/, `  <!-- voorladen -->\n${regels.join('\n')}\n  <!-- /voorladen -->\n$1`);
  if (n !== t) { if (kijk) { console.error(`${html}: draai node tests/voorladen.mjs`); fout = 1; } else { fs.writeFileSync(p, n); console.log(`${html}: ${regels.length} bestanden`); } }
}
process.exit(fout);
