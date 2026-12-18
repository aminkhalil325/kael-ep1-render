// Bundle the project once so tools/dbg.mjs can skip it: node tools/bundle.mjs
import path from 'node:path';
import { bundle } from '@remotion/bundler';
const root = path.resolve(import.meta.dirname, '..');
await bundle({ entryPoint: path.join(root, 'src/index.ts'), outDir: path.join(root, 'out/bundle') });
console.log('bundled');
