// node tools/chain.mjs <from> <to> <chunk>  -> renders [from..to] in chunks of <chunk> frames, one browser, one bundle.
// Each finished chunk is written as out/measure_Village_<a>-<b>.mp4 and logged, so a run that ends mid-chain keeps
// every chunk that already landed. Re-run with the next frame number to continue.
import path from 'node:path';
import fs from 'node:fs';
import { bundle } from '@remotion/bundler';
import { selectComposition, renderMedia } from '@remotion/renderer';

const [fromS, toS, chunkS] = process.argv.slice(2);
const from = Number(fromS), to = Number(toS), chunk = Number(chunkS || 4);
const root = path.resolve(import.meta.dirname, '..');
const bundleDir = path.join(root, 'out/bundle');
const GL = process.env.GL || 'swangle';
const FLAGS = process.env.SP ? { 'single-process': true, 'no-zygote': true, 'no-sandbox': true, 'disable-dev-shm-usage': true } : (process.env.UNSAFE_SW ? { 'enable-unsafe-swiftshader': true } : undefined);
const chromeOpts = { gl: GL, ...(FLAGS ? { flags: FLAGS } : {}) };
const T0 = Date.now();
const log = (...x) => console.log(((Date.now() - T0) / 1000).toFixed(1) + 's', ...x);
let serveUrl = bundleDir;
if (!fs.existsSync(path.join(bundleDir, 'index.html'))) serveUrl = await bundle({ entryPoint: path.join(root, 'src/index.ts'), outDir: bundleDir });
const inputProps = { noAudio: true, noCaptions: true };
const comp = process.env.COMP || 'Village';
const composition = await selectComposition({ serveUrl, id: comp, inputProps, chromiumOptions: chromeOpts, ...(process.env.BROWSER ? { browserExecutable: process.env.BROWSER } : {}) });
log('composition', comp, composition.width + 'x' + composition.height, 'chunks of', chunk);
for (let a = from; a <= to; a += chunk) {
  const b = Math.min(a + chunk - 1, to);
  const out = path.join(root, 'out', `measure_${comp}_${a}-${b}.mp4`);
  if (fs.existsSync(out)) { log('skip (exists)', a + '-' + b); continue; }
  const t0 = Date.now();
  await renderMedia({ serveUrl, composition, codec: 'h264', crf: 23, frameRange: [a, b], outputLocation: out, inputProps, muted: true, chromiumOptions: chromeOpts, ...(process.env.BROWSER ? { browserExecutable: process.env.BROWSER } : {}), concurrency: 1, timeoutInMilliseconds: 900000, ...(process.env.LOGV ? { logLevel: 'verbose', onBrowserLog: (l) => console.log('BLOG', l.type, String(l.text).slice(0, 240)) } : {}) });
  const dt = (Date.now() - t0) / 1000, n = b - a + 1;
  log(`wrote ${a}-${b} frames=${n} ${dt.toFixed(1)}s per_frame=${(dt / n).toFixed(2)}`);
}
log('chain done');
