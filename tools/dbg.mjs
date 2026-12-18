// Quick low-res still for checking a camera key while iterating: node tools/dbg.mjs <compositionId> <frame> <out.jpg> [scale]
import path from 'node:path';
import fs from 'node:fs';
import { bundle } from '@remotion/bundler';
import { selectComposition, renderStill } from '@remotion/renderer';
const root = path.resolve(import.meta.dirname, '..');
const [id, frameArg, out, scaleArg] = process.argv.slice(2);
const frame = Number(frameArg), scale = Number(scaleArg || 0.3);
const GL = process.env.GL || 'swangle';
const bundleDir = path.join(root, 'out/bundle');
// REUSE=1 skips the bundle step; run tools/bundle.mjs first whenever the source changed
if (process.env.REUSE !== '1') {
  await bundle({ entryPoint: path.join(root, 'src/index.ts'), outDir: bundleDir });
}
const composition = await selectComposition({ serveUrl: bundleDir, id, inputProps: {}, chromiumOptions: { gl: GL } });
const t0 = Date.now();
await renderStill({ serveUrl: bundleDir, composition, frame, output: out, imageFormat: 'jpeg', jpegQuality: 82, scale, chromiumOptions: { gl: GL }, timeoutInMilliseconds: 240000 });
console.log(`ok ${id} f${frame} -> ${out} ${((Date.now() - t0) / 1000).toFixed(1)}s`);
