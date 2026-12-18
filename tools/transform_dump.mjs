// The exact per-frame transform of everything the scene draws, taken from the code rather than measured off pixels.
// One row per frame: the camera's position, aim and lens, and for every actor the world point of the head, the torso,
// the hips, both hands and both feet, plus the bucket and the top of its handle.
//
//   node tools/transform_dump.mjs                     writes out/transform_s1.csv and out/transform_s1.json
//   node tools/transform_dump.mjs --scene 1 --out x  a different scene or prefix
//
// It does not render anything and it changes no frame. The numbers come from the same functions the render calls.
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const arg = (name, dflt) => { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : dflt; };
const SCENE = Number(arg('scene', 1));
const OUT = path.resolve(root, arg('out', `out/transform_s${SCENE}`));

const load = async (entry) => {
  const r = await build({
    entryPoints: [path.join(root, entry)], bundle: true, write: false, format: 'esm', platform: 'node',
    logLevel: 'silent',
    external: ['react', 'react-dom', 'three', '@remotion/three', '@react-three/fiber', 'remotion', 'three/examples/*'],
  });
  // written to a file rather than a data: URL so bare imports (three, react) resolve from node_modules
  const tmp = path.join(root, 'out/.dump_' + path.basename(entry).replace(/[^a-z0-9]/gi, '_') + '.mjs');
  fs.mkdirSync(path.dirname(tmp), { recursive: true });
  fs.writeFileSync(tmp, r.outputFiles[0].text);
  return import('file://' + tmp + '?v=' + Date.now());
};

const S1 = await load('src/kael/s1.ts');
const C = await load('src/cast.ts');
const VB = await load('src/VillageSceneB.tsx');
const T = await load('src/episode/timeline.ts');

const scene = T.sceneByN(SCENE);
const FPS = T.FPS;
const frames = scene.last - scene.first + 1;
const parts = ['head', 'torso', 'hips', 'handL', 'handR', 'footL', 'footR'];

const rows = [];
for (let f = scene.first; f <= scene.last; f++) {
  const t = f / FPS;
  const cam = VB.vbCam(t);
  const actors = S1.castS1(t, cam.p);
  const bucket = S1.bucketS1(t, actors, cam.p);
  const row = {
    frame: f, sceneFrame: f - scene.first, t: +t.toFixed(4),
    cam: { px: cam.p[0], py: cam.p[1], pz: cam.p[2], lx: cam.l[0], ly: cam.l[1], lz: cam.l[2], fov: cam.f },
    bucket: { x: bucket[0], y: bucket[1], z: bucket[2] },
    handle: { x: bucket[0], y: bucket[1] + S1.BUCKET_APEX, z: bucket[2] },
    actors: {},
  };
  for (const a of actors) {
    const o = { pos: a.pos, facing: a.facing };
    for (const p of parts) o[p] = C.partWorld(a, cam.p, p);
    row.actors[a.id] = o;
  }
  rows.push(row);
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT + '.json', JSON.stringify({ scene: SCENE, fps: FPS, frames, rows }, null, 0) + '\n');

// the flat table: one line per frame per part, so a spreadsheet or a diff can read it
const head = ['frame', 't', 'actor', 'part', 'x', 'y', 'z'];
const lines = [head.join(',')];
lines.push([0, 0, 'camera', 'lens', 0, 0, 0].map((v, i) => (i < 3 ? v : v)).join(','));
for (const r of rows) {
  lines.push([r.frame, r.t, 'camera', 'pos', r.cam.px, r.cam.py, r.cam.pz].join(','));
  lines.push([r.frame, r.t, 'camera', 'aim', r.cam.lx, r.cam.ly, r.cam.lz].join(','));
  lines.push([r.frame, r.t, 'bucket', 'base', r.bucket.x, r.bucket.y, r.bucket.z].join(','));
  lines.push([r.frame, r.t, 'bucket', 'handle', r.handle.x, r.handle.y, r.handle.z].join(','));
  for (const [id, o] of Object.entries(r.actors)) for (const p of parts) {
    const v = o[p] ?? [0, 0, 0];
    lines.push([r.frame, r.t, id, p, v[0], v[1], v[2]].join(','));
  }
}
fs.writeFileSync(OUT + '.csv', lines.join('\n') + '\n');
console.log(`${path.relative(root, OUT)}.json and .csv: ${frames} frames, ${Object.keys(rows[0].actors).length} actors, ${lines.length - 1} rows`);
