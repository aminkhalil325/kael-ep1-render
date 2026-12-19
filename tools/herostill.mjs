// Hero design stills with a cached bundle, so a second round doesn't pay for bundling again.
// HEROES=A,B node tools/herostill.mjs hero 100   -> out/stills/heroA_100.jpg, out/stills/heroB_100.jpg
// Delete out/bundle after changing src/.
import path from 'node:path';
import fs from 'node:fs';
import { bundle } from '@remotion/bundler';
import { selectComposition, renderStill } from '@remotion/renderer';

const [prefix, ...frames] = process.argv.slice(2);
const T0 = Date.now();
const log = (...a) => console.log(((Date.now()-T0)/1000).toFixed(1)+'s', ...a);
const root = path.resolve(import.meta.dirname, '..');
const bundleDir = path.join(root, 'out/bundle');
const GL = process.env.GL || 'swangle';
let serveUrl = bundleDir;
if (!fs.existsSync(path.join(bundleDir, 'index.html'))) {
  serveUrl = await bundle({ entryPoint: path.join(root, 'src/index.ts'), outDir: bundleDir });
  console.log('bundled ->', serveUrl);
}
const HEROES = (process.env.HEROES || '').split(',').filter(Boolean);
const baseProps = { noAudio: true, noCaptions: process.env.CAPTIONS !== '1' };
for (const hero of (HEROES.length ? HEROES : [''])) {
  const inputProps = hero ? { ...baseProps, hero } : baseProps;
  log('selecting composition', hero);
  const composition = await selectComposition({ serveUrl, id: process.env.COMP || 'Film', inputProps, chromiumOptions: { gl: GL } });
  for (const f of frames) {
    log('rendering frame', f, hero);
    const output = path.join(root, 'out/stills', `${prefix}${hero}_${f}.jpg`);
    try { await renderStill({ serveUrl, composition, frame: Number(f), output, inputProps, imageFormat: 'jpeg', jpegQuality: 92, scale: Number(process.env.SCALE || 1), chromiumOptions: { gl: GL }, timeoutInMilliseconds: 180000, onBrowserLog: (l) => console.log('BROWSER', l.type, String(l.text).slice(0, 200)) });
    log('wrote', output); } catch (e) { console.log('RENDER ERROR:', e && e.message ? e.message : e); console.log((e && e.stack ? e.stack : '').split('\n').slice(0,12).join('\n')); process.exit(1); }
  }
}
