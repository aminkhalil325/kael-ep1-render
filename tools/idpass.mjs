// Render the ID pass for a list of frames: the same Episode scene graph with every object in a flat unique colour.
// node tools/idpass.mjs 462,594,690  -> out/idpass/f0462.png ... and out/idpass/idmap.json
import path from 'node:path';
import fs from 'node:fs';
import { bundle } from '@remotion/bundler';
import { selectComposition, renderStill } from '@remotion/renderer';

const root = path.resolve(import.meta.dirname, '..');
const frames = (process.env.FRAMES || process.argv[2] || '').split(',').filter(Boolean).map(Number);
if (!frames.length) { console.error('give frames, e.g. FRAMES=462,594 node tools/idpass.mjs'); process.exit(1); }
const scale = Number(process.env.SCALE || 0.25);   // 1080x1920 -> 270x480
const GL = process.env.GL || 'swangle';
const bundleDir = path.join(root, 'out/bundle');
if (process.env.REUSE !== '1') await bundle({ entryPoint: path.join(root, 'src/index.ts'), outDir: bundleDir });
const outDir = path.join(root, 'out/idpass');
fs.mkdirSync(outDir, { recursive: true });
const maps = {};
const composition = await selectComposition({
  serveUrl: bundleDir, id: 'Episode', inputProps: { idPass: true }, chromiumOptions: { gl: GL },
});
for (const f of frames) {
  const out = path.join(outDir, `f${String(f).padStart(4, '0')}.png`);
  const t0 = Date.now();
  await renderStill({
    serveUrl: bundleDir, composition, frame: f, output: out, imageFormat: 'png', scale,
    inputProps: { idPass: true }, chromiumOptions: { gl: GL }, timeoutInMilliseconds: 300000,
    onBrowserLog: (l) => {
      const m = /^IDMAP (.*)$/.exec(l.text || '');
      if (m) { try { const o = JSON.parse(m[1]); maps[f] = o.map; } catch {} }
    },
  });
  console.log(`ok f${f} ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}
fs.writeFileSync(path.join(outDir, 'idmap.json'), JSON.stringify(maps, null, 1));
