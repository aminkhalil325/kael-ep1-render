import path from 'node:path';
import { selectComposition, renderStill } from '@remotion/renderer';
const root = path.resolve(import.meta.dirname, '..');
const serveUrl = path.join(root, 'out/bundle');
const inputProps = { noAudio: true, noCaptions: true };
const composition = await selectComposition({ serveUrl, id: 'Village', inputProps, chromiumOptions: { gl: 'angle' } });
try {
  await renderStill({ serveUrl, composition, frame: 460, output: '/tmp/probe471.png', inputProps,
    chromiumOptions: { gl: 'angle' }, logLevel: 'verbose', timeoutInMilliseconds: 60000,
    onBrowserLog: (l) => console.log('BLOG', l.type, String(l.text).slice(0, 300)) });
  console.log('OK');
} catch (e) { console.log('ERR', String(e && e.message).slice(0, 600)); }
