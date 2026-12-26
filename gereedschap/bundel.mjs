// Maakt van de losse bronbestanden de site die online gaat: een paar grote bestanden in plaats van ruim honderd kleine.
//   cd gereedschap && npm install      (één keer)
//   node gereedschap/bundel.mjs        maakt index.html, speel.html en lib/app/ opnieuw
//   node gereedschap/bundel.mjs --kijk controleert alleen of ze nog kloppen met de bron
// De bron staat in paginas/, css/ en js/. In elke bestandsnaam zit een controlegetal van de inhoud. Een browser mag ze daardoor altijd bewaren:
// is er een nieuwe versie, dan heet het bestand anders. Alleen de pagina zelf vraagt hij elke keer opnieuw op, en die is klein.
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const hier = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(hier, '..'), kijk = process.argv.includes('--kijk'), anders = process.argv.slice(2).find((a) => !a.startsWith('--'));
const esbuild = createRequire(path.join(anders ? path.resolve(anders) : hier, 'x.js'))('esbuild'), lees = (f) => fs.readFileSync(path.join(root, f), 'utf8'), uit = new Map(), UIT = 'lib/app';
const getal = (t) => createHash('sha256').update(t).digest('hex').slice(0, 10), oimo = lees('lib/oimo.js'), oimoNaam = `oimo-${getal(oimo)}.js`; uit.set(`${UIT}/${oimoNaam}`, oimo);

const APART = 'lib/three.js';   // three.js komt in een eigen bestand: dat verandert zelden, dus na een update hoeft een browser het niet opnieuw op te halen
async function maak(begin) {
  const r = await esbuild.build({ entryPoints: begin, bundle: true, splitting: true, format: 'esm', minify: true, target: 'es2022', charset: 'utf8', legalComments: 'none', outdir: UIT, entryNames: '[name]-[hash]', chunkNames: '[name]-[hash]', define: { __OIMO__: JSON.stringify(`./${oimoNaam}`) }, absWorkingDir: root, write: false, metafile: true, logLevel: 'warning' });
  const O = r.metafile.outputs; for (const f of r.outputFiles) { const n = path.relative(root, f.path).split(path.sep).join('/'); if (O[n].entryPoint !== APART) uit.set(n, f.text); } const van = (bron) => Object.keys(O).find((f) => O[f].entryPoint === bron);
  const vast = (f, al = new Set()) => { if (!al.has(f)) { al.add(f); for (const i of O[f].imports) if (i.kind === 'import-statement') vast(i.path, al); } return al; };
  const later = (f) => { const al = new Set(); for (const q of vast(f)) for (const i of O[q].imports) if (i.kind === 'dynamic-import' && O[i.path]) vast(i.path, al); for (const q of vast(f)) al.delete(q); return al; };
  return { van, vast, later };
}
// De opmaak gaat in de pagina zelf: dan kan de browser meteen tekenen, zonder eerst nog bestanden op te halen.
const opmaak = async (namen) => { const t = namen.map((n) => lees(n)).join('\n').replace(/url\(\.\.\//g, 'url('); return (await esbuild.transform(t, { loader: 'css', minify: true, charset: 'utf8', legalComments: 'none', target: 'es2022' })).code.trim(); };
async function pagina(naam, begin, extra) {
  const B = await maak({ [path.basename(path.dirname(begin))]: begin, ...extra }), f = B.van(begin); let t = lees(`paginas/${naam}`); const css = [...t.matchAll(/ *<link rel="stylesheet" href="([^"]+)">\n/g)];
  const stijl = await opmaak(css.map((m) => m[1])); css.forEach((m, i) => { t = t.replace(m[0], () => (i ? '' : `  <style>${stijl}</style>\n`)); });
  const regels = [...[...B.vast(f)].map((q) => `  <link rel="modulepreload" href="${q}">`), ...[...B.later(f)].map((q) => `  <link rel="modulepreload" href="${q}" fetchpriority="low">`)].join('\n');
  t = t.replace(/ *<script type="module" src="[^"]*"><\/script>/, () => `${regels}\n  <script type="module" src="${f}"></script>`).replace('<!doctype html>\n', `<!doctype html>\n<!-- Gemaakt door gereedschap/bundel.mjs uit paginas/${naam}. Niet met de hand aanpassen. -->\n`); uit.set(naam, t);
}
await pagina('index.html', 'js/host/main.js', { three: APART });
await pagina('speel.html', 'js/telefoon/main.js', {});

const oud = fs.existsSync(path.join(root, UIT)) ? fs.readdirSync(path.join(root, UIT)).map((f) => `${UIT}/${f}`) : [], fout = [...[...uit].filter(([f, t]) => !fs.existsSync(path.join(root, f)) || lees(f) !== t).map(([f]) => f), ...oud.filter((f) => !uit.has(f))];
if (kijk) { if (fout.length) { console.error(`Niet bijgewerkt: ${fout.join(', ')}\nDraai: node gereedschap/bundel.mjs`); process.exit(1); } console.log('De site klopt met de bron.'); process.exit(0); }
fs.mkdirSync(path.join(root, UIT), { recursive: true }); for (const f of oud) if (!uit.has(f)) fs.unlinkSync(path.join(root, f)); for (const [f, t] of uit) fs.writeFileSync(path.join(root, f), t);
for (const [f, t] of uit) console.log(`${(Buffer.byteLength(t) / 1024).toFixed(0).padStart(5)} kB  ${f}`);
