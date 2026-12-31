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
  { n: 7, id: 'Gate', frame: 90, name: 'cand_A_fitgroup', why: 'candidate A: fitted group' },
  { n: 7, id: 'Gate', frame: 120, name: 'cand_B_wide54', why: 'candidate B: wide hand aim' },
  { n: 7, id: 'Gate', frame: 150, name: 'cand_C_wide56', why: 'candidate C: wider still' },
  { n: 7, id: 'Gate', frame: 180, name: 'cand_D_kaelfit', why: 'candidate D: Kael fitted' },
  { n: 7, id: 'Gate', frame: 210, name: 'cand_E_kaelhand', why: 'candidate E: Kael hand aim' },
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
