// node tools/bundle_once.mjs <outDir>  -> bundles the project once so stills can be rendered without re-bundling
import path from 'node:path';
import { bundle } from '@remotion/bundler';
const out = process.argv[2] || '/tmp/bundle-scene1';
const root = path.resolve(import.meta.dirname, '..');
const serveUrl = await bundle({ entryPoint: path.join(root, 'src/index.ts'), outDir: out });
console.log('BUNDLE_OK', serveUrl);
