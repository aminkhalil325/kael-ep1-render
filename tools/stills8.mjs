// One still per scene, all eight in one run, so the whole episode can be judged at once instead of scene by scene.
// node tools/stills8.mjs            -> writes out/stills/s1..s8_*.jpg
// node tools/stills8.mjs --only 3   -> one scene
// The first failure stops the run (FAIL_FAST default on) so a broken renderer does not burn an hour of timeouts.
import path from 'node:path';
import fs from 'node:fs';
import { bundle } from '@remotion/bundler';
import { selectComposition, renderStill } from '@remotion/renderer';

const root = path.resolve(import.meta.dirname, '..');
const GL = process.env.GL || 'swangle';
const args = process.argv.slice(2);
const only = args.includes('--only') ? Number(args[args.indexOf('--only') + 1]) : null;
const failFast = !args.includes('--keep-going');

// the frame each still is taken at: the moment the scene's main beat is on screen
const SCENES = [
  { n: 1, id: 'VillageB', frame: 150, name: 'village', why: 'his mother and the gate drawing (the master cut)' },
  { n: 1, id: 'VillageB', frame: 500, name: 'village_late', why: 'the workshop beat, late in scene 1' },
  { n: 2, id: 'Market', frame: 210, name: 'market', why: 'the coin in the dirt under the guard' },
  { n: 2, id: 'Market', frame: 380, name: 'market_late', why: 'the father and Kael after the sentence' },
  { n: 3, id: 'Square', frame: 75, name: 'square', why: 'the sealed board and the crowd' },
  { n: 3, id: 'Square', frame: 500, name: 'square_late', why: 'the clerk, the marks and the king portrait' },
  { n: 4, id: 'Home', frame: 200, name: 'price', why: 'the tools laid out on their cloth' },
  { n: 4, id: 'Home', frame: 330, name: 'price_late', why: 'the goodbye, late in scene 4' },
  { n: 5, id: 'Stone', frame: 165, name: 'stone', why: 'the stone moving toward his hand' },
  { n: 5, id: 'Stone', frame: 300, name: 'stone_late', why: 'his father reaction, late in scene 5' },
  { n: 6, id: 'Road', frame: 150, name: 'road_early', why: 'the caravan and the ice box on the road' },
  { n: 6, id: 'Road', frame: 300, name: 'road', why: 'the city and the academy on the hill' },
  { n: 7, id: 'Gate', frame: 40, name: 'gate_early', why: 'the towers above the gate, scene 7 opens' },
  { n: 7, id: 'Gate', frame: 90, name: 'gate', why: 'shot 2, the three of them at the gate' },
  { n: 7, id: 'Gate', frame: 170, name: 'gate_mid', why: 'shot 3, the guard stopping him' },
  { n: 7, id: 'Gate', frame: 250, name: 'gate_late', why: 'shot 4, Kael answering' },
  { n: 7, id: 'Gate', frame: 330, name: 'gate_end', why: 'shot 5, the guard looking down at the stone' },
  { n: 8, id: 'Scene8', frame: 200, name: 'test_early', why: 'the stone in his palm, scene 8 opens' },
  { n: 8, id: 'Scene8', frame: 340, name: 'test', why: 'the king on his gallery' },
];

const outDir = path.join(root, 'out/stills');
fs.mkdirSync(outDir, { recursive: true });
const bundleDir = path.join(root, 'out/bundle');
const serveUrl = fs.existsSync(path.join(bundleDir, 'index.html'))
  ? bundleDir
  : await bundle({ entryPoint: path.join(root, 'src/index.ts'), outDir: bundleDir });

const results = [];
for (const s of SCENES) {
  if (only !== null && s.n !== only) continue;
  const out = path.join(outDir, `s${s.n}_${s.name}.jpg`);
  const t0 = Date.now();
  try {
    const composition = await selectComposition({ serveUrl, id: s.id, inputProps: {}, chromiumOptions: { gl: GL } });
    await renderStill({ serveUrl, composition, frame: s.frame, output: out, imageFormat: 'jpeg', jpegQuality: 88,
      chromiumOptions: { gl: GL }, timeoutInMilliseconds: 240000 });
    const dt = ((Date.now() - t0) / 1000).toFixed(1);
    results.push({ n: s.n, id: s.id, out, ok: true, seconds: dt });
    console.log(`ok   scene ${s.n} ${s.id} frame ${s.frame} -> ${out} (${dt}s)`);
  } catch (e) {
    const dt = ((Date.now() - t0) / 1000).toFixed(1);
    results.push({ n: s.n, id: s.id, out, ok: false, seconds: dt, error: String(e && e.message).slice(0, 200) });
    console.log(`FAIL scene ${s.n} ${s.id} frame ${s.frame} (${dt}s): ${String(e && e.message).slice(0, 160)}`);
    if (failFast) { console.log('stopping after the first failure (pass --keep-going to continue)'); break; }
  }
}
const okCount = results.filter((r) => r.ok).length;
fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify({ when: new Date().toISOString(), results }, null, 2));
console.log(`done: ${okCount}/${results.length} stills written to ${outDir}`);
// a run that wrote the index but no pictures is a failed run, and the workflow must say so
if (okCount !== results.length) {
  console.error(`${results.length - okCount} still(s) failed`);
  process.exit(1);
}
