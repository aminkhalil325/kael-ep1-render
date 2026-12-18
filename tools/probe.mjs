// Camera occlusion probe: one still per composition with inputProps { probe: true }, the scene's own Probe component
// sweeps every 0.25 s of camera keys and raycasts from the lens to the shot's look point, and this script collects
// the results off the browser console. Verdicts: buried (first hit under 0.35 m), blocked (something between the lens
// and the look point), clear (the look point is reached), open (nothing hit at all).
import path from 'node:path';
import fs from 'node:fs';
import { bundle } from '@remotion/bundler';
import { selectComposition, renderStill } from '@remotion/renderer';

const root = path.resolve(import.meta.dirname, '..');
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : null;
const ids = (only ? [only] : ['VillageB', 'Market', 'Square', 'Home', 'Stone', 'Road', 'Gate', 'Test']);
const GL = process.env.GL || 'swangle';
const bundleDir = path.join(root, 'out/bundle');
if (process.env.REUSE !== '1') await bundle({ entryPoint: path.join(root, 'src/index.ts'), outDir: bundleDir });
fs.mkdirSync(path.join(root, 'out/probe'), { recursive: true });

const rows = [];
for (const id of ids) {
  const logs = [];
  const composition = await selectComposition({ serveUrl: bundleDir, id, inputProps: { probe: true }, chromiumOptions: { gl: GL } });
  await renderStill({
    serveUrl: bundleDir, composition, frame: 0, inputProps: { probe: true },
    output: path.join(root, 'out/probe', id + '.jpg'), imageFormat: 'jpeg', jpegQuality: 30, scale: 0.08,
    chromiumOptions: { gl: GL }, timeoutInMilliseconds: 300000,
    onBrowserLog: (l) => { if (l.text && l.text.startsWith('PROBE ')) logs.push(l.text); },
  });
  for (const line of logs) {
    const m = line.match(/^PROBE (\S+) (\[.*\])$/);
    if (!m) continue;
    for (const r of JSON.parse(m[2])) rows.push({ scene: m[1], ...r });
  }
  console.log(`${id}: ${logs.length} probe line(s)`);
}
const badOcc = (r) => r.verdict === 'buried' || r.verdict === 'blocked';
const badFrame = (r) => r.framing && r.framing !== 'ok';
const bad = rows.filter((r) => badOcc(r) || badFrame(r));
fs.writeFileSync(path.join(root, 'out/probe/report.json'), JSON.stringify({ when: new Date().toISOString(), total: rows.length, bad }, null, 2));
console.log(`probe: ${rows.length} samples, ${bad.length} flagged (${rows.filter(badOcc).length} occlusion, ${rows.filter(badFrame).length} framing)`);
for (const r of bad) {
  const occ = badOcc(r) ? `occlusion ${r.verdict}: first hit ${r.hit} at ${r.d} m of ${r.dist} m` : `occlusion ${r.verdict}`;
  const fr = badFrame(r) ? `framing ${r.framing}: anchor ${JSON.stringify(r.anchor)} height ${r.h}` : `framing ok (anchor ${JSON.stringify(r.anchor)}, height ${r.h})`;
  console.log(`  ${r.scene} t=${r.t} | ${occ} | ${fr}`);
}
