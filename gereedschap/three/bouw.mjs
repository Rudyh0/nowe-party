// Maakt lib/three.js: alleen de onderdelen die het spel gebruikt (ingang.js), met een paar aanpassingen voor snelle scènewissels.
//   npm install three@0.188 esbuild     (in een map naar keuze)
//   node gereedschap/three/bouw.mjs <die map>
// Aanpassingen:
//  1. Een eenmaal gemaakt shaderprogramma blijft bewaard. three.js gooit het weg zodra het laatste materiaal weg is, en dan moet de
//     videokaart het bij de volgende scène opnieuw maken. Dat geeft haperingen.
//  2. Een eigen shader met dezelfde tekst krijgt altijd hetzelfde nummer, ook als het vorige materiaal al weg is.
//  3. Materialen zonder verlichting delen hun programma tussen scènes: het aantal lampen en schaduwen doet er voor die materialen niet toe.
//  4. Omgevingslicht op 128 in plaats van 256 punten breed: de bron is niet scherper, en het scheelt driekwart van het werk.
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const hier = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(hier, '../..'), map = path.resolve(process.argv[2] || '.'), eis = createRequire(path.join(map, 'x.js')), esbuild = eis('esbuild'), three = path.join(map, 'node_modules/three');
const PLEISTERS = {
  'WebGLPrograms.js': [['if ( -- program.usedTimes === 0 ) {', 'if ( -- program.usedTimes === - 1 ) {'],
    ['fog: !! fog,', 'fog: !! fog, geenLicht: material.isShaderMaterial ? material.lights !== true : ! ( material.isMeshStandardMaterial || material.isMeshLambertMaterial || material.isMeshPhongMaterial || material.isMeshToonMaterial || material.isShadowMaterial ),'],
    ['const array = [];', 'const array = []; if ( parameters.geenLicht || ( parameters.fog && ! parameters.useFog ) ) { parameters = { ...parameters, fog: parameters.fog && parameters.useFog }; if ( parameters.geenLicht ) { for ( const k in parameters ) if ( /^num.*(Light|Shadow)/.test( k ) ) parameters[ k ] = 0; parameters.shadowMapEnabled = false; if ( parameters.shaderID && ! parameters.envMap ) parameters.vertexNormals = false; } }']],
  'WebGLShaderCache.js': [['if ( shaderStage.usedTimes === 0 ) this.shaderCache.delete( shaderStage.code );', '']],
  'PMREMGenerator.js': [['const MIN_SIZE = 256;', 'const MIN_SIZE = 128;'], ['size = 256,', 'size = 128,']],
};
const gedaan = new Set(), pleister = { name: 'pleister', setup(b) {
  b.onLoad({ filter: /src[\\/](renderers|extras)[\\/].*\.js$/ }, (a) => { const l = PLEISTERS[path.basename(a.path)]; if (!l) return; let t = fs.readFileSync(a.path, 'utf8'); for (const [van, naar] of l) { if (t.split(van).length !== 2) throw new Error(`${a.path}: "${van}" staat er niet precies één keer in`); t = t.replace(van, naar); } gedaan.add(path.basename(a.path)); return { contents: t, loader: 'js' }; });
  b.onResolve({ filter: /^three$/ }, () => ({ path: path.join(three, 'src/Three.js'), sideEffects: false }));
  b.onResolve({ filter: /^three\/addons\// }, (a) => ({ path: path.join(three, 'examples/jsm', a.path.slice(13)), sideEffects: false }));
} };
// wordt er in het spel iets gebruikt dat niet in ingang.js staat?
const js = []; const loop = (d) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) loop(p); else if (p.endsWith('.js')) js.push(p); } }; loop(path.join(root, 'js'));
const nodig = new Set(js.flatMap((p) => [...fs.readFileSync(p, 'utf8').matchAll(/\bTHREE\.([A-Za-z_]\w*)/g)].map((m) => m[1]))), ingang = fs.readFileSync(path.join(hier, 'ingang.js'), 'utf8'), mist = [...nodig].filter((n) => !new RegExp(`\\b${n}\\b`).test(ingang)); if (mist.length) { console.error('Niet in ingang.js:', mist.join(', ')); process.exit(1); }
const uit = path.join(root, 'lib/three.js'); await esbuild.build({ entryPoints: [path.join(hier, 'ingang.js')], bundle: true, minify: true, format: 'esm', outfile: uit, legalComments: 'none', plugins: [pleister], target: 'es2022', nodePaths: [path.join(map, 'node_modules')], logLevel: 'warning' });
if (gedaan.size !== Object.keys(PLEISTERS).length) { console.error('Niet alle aanpassingen zijn gebruikt:', [...gedaan]); process.exit(1); }
const versie = JSON.parse(fs.readFileSync(path.join(three, 'package.json'))).version; fs.writeFileSync(uit, `// three.js ${versie} (MIT, zie THREE-LICENSE.txt), samengesteld met gereedschap/three/bouw.mjs\n${fs.readFileSync(uit, 'utf8')}`); console.log(`lib/three.js: ${(fs.statSync(uit).size / 1024).toFixed(0)} kB`);
