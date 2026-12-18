// Render an arbitrary list of frames so a probe flag can be checked against the picture before any fix.
// SPEC is a JSON array of [compositionId, frame] pairs, e.g. '[["Home",200],["Stone",165]]'.
// node tools/frames.mjs            -> renders SPEC at scale 0.4 into out/frames/
import path from 'node:path';
import fs from 'node:fs';
import { bundle } from '@remotion/bundler';
import { selectComposition, renderStill } from '@remotion/renderer';

const root = path.resolve(import.meta.dirname, '..');
const spec = JSON.parse(process.env.SPEC || '[]');
if (!spec.length) { console.error('SPEC is empty'); process.exit(1); }
const GL = process.env.GL || 'swangle';
const scale = Number(process.env.SCALE || 0.4);
const bundleDir = path.join(root, 'out/bundle');
if (process.env.REUSE !== '1') await bundle({ entryPoint: path.join(root, 'src/index.ts'), outDir: bundleDir });
const outDir = path.join(root, 'out/frames');
fs.mkdirSync(outDir, { recursive: true });
for (const [id, frame] of spec) {
  const composition = await selectComposition({ serveUrl: bundleDir, id, inputProps: {}, chromiumOptions: { gl: GL } });
  const out = path.join(outDir, `${id}_f${frame}.jpg`);
  const t0 = Date.now();
  await renderStill({ serveUrl: bundleDir, composition, frame, output: out, imageFormat: 'jpeg', jpegQuality: 88, scale, chromiumOptions: { gl: GL }, timeoutInMilliseconds: 300000 });
  console.log(`ok ${id} f${frame} ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}
