// node tools/still_from_bundle.mjs <serveUrl> <compId> <out.jpg> <frame> [scale]
import { selectComposition, renderStill } from '@remotion/renderer';
const [serveUrl, compId, outFile, frame, scaleArg] = process.argv.slice(2);
const browserExecutable = process.env.CHROME_WRAP || undefined;
const composition = await selectComposition({ serveUrl, id: compId, inputProps: {}, browserExecutable, chromiumOptions: { gl: 'swangle' } });
const t0 = Date.now();
await renderStill({
  serveUrl, composition, frame: Number(frame), output: outFile, inputProps: {},
  imageFormat: 'jpeg', jpegQuality: 90,
  scale: Number(scaleArg || 1),
  browserExecutable,
  chromiumOptions: { gl: 'swangle' },
  timeoutInMilliseconds: 240000,
});
console.log('STILL_OK', outFile, 'ms', Date.now() - t0);
