// Checks the two rules the expression and caption work has to obey, before anything is rendered:
//   1. no two characters change a face on the same frame
//   2. no stretch of the scene runs longer than MAX_GAP frames with nothing changing anywhere on screen
// A change is a face key on a character who is actually drawn at that frame, or a caption state change.
//
//   node tools/density_check.mjs
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const load = async (entry) => {
  const r = await build({
    entryPoints: [path.join(root, entry)], bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent',
    external: ['react', 'react-dom', 'three', '@remotion/three', '@react-three/fiber', 'remotion', 'three/examples/*'],
  });
  const tmp = path.join(root, 'out/.dc_' + path.basename(entry).replace(/[^a-z0-9]/gi, '_') + '.mjs');
  fs.mkdirSync(path.dirname(tmp), { recursive: true });
  fs.writeFileSync(tmp, r.outputFiles[0].text);
  return import('file://' + tmp + '?v=' + Date.now());
};

const S1 = await load('src/kael/s1.ts');
const CAP = await load('src/kael/captions.tsx');
const T = await load('src/episode/timeline.ts');

const FPS = T.FPS;
const scene = T.sceneByN(1);
const first = scene.first, last = scene.last;
const vo4 = T.timingOf(4)?.start ?? 0;
const wellShot = (t) => t >= vo4 && t < vo4 + 3.75;
const SHOT1_END = Math.round((T.timingOf(2)?.start ?? 0) * FPS);   // shot 1 is the drawing: no character is drawn

const MAX_GAP = 20;
const changes = [];   // {frame, what}
const add = (t, what) => { const f = Math.round(t * FPS); if (f >= first && f <= last) changes.push({ frame: f, what }); };

// a key is only a change if the resolved face actually differs from the frame before it: setting a field to the
// value it already has changes nothing on screen and must not count toward the density
const resolve = (keys, t) => { let o = {}; for (const [t0, f] of [...keys].sort((a, b) => a[0] - b[0])) if (t >= t0) o = { ...o, ...f }; return JSON.stringify(o); };
const real = (keys, t, vis) => {
  if (!vis(t)) return false;
  const f = Math.round(t * FPS);
  return resolve(keys, t) !== resolve(keys, (f - 1) / FPS);
};
for (const [t] of S1.KAEL_TRACK) if (real(S1.KAEL_TRACK, t, () => true)) add(t, 'kael face');
for (const [t] of S1.FATHER_TRACK) if (real(S1.FATHER_TRACK, t, (x) => !wellShot(x))) add(t, 'father face');
for (const [t] of S1.MOTHER_TRACK) if (real(S1.MOTHER_TRACK, t, (x) => !wellShot(x))) add(t, 'mother face');
if (process.env.DEBUG_MOTHER) { for (const [t,f] of [...S1.MOTHER_TRACK].sort((a,b)=>a[0]-b[0])) if (t>20.5&&t<23) console.log('M', t.toFixed(3), Math.round(t*30), JSON.stringify(f), real(S1.MOTHER_TRACK, t, (x)=>!wellShot(x))); }
for (const s of CAP.CAP_STATES) add(s.from, 'caption');

changes.sort((a, b) => a.frame - b.frame);

// rule 1: one character change per frame
const byFrame = new Map();
for (const c of changes) { if (!byFrame.has(c.frame)) byFrame.set(c.frame, []); byFrame.get(c.frame).push(c.what); }
const clashes = [...byFrame.entries()].filter(([, w]) => new Set(w.filter((x) => x.includes('face'))).size > 1);

// rule 2: the longest run with nothing changing
const frames = [...new Set(changes.map((c) => c.frame))];
const gaps = [];
let prev = first;
for (const f of frames) { gaps.push({ from: prev, to: f, len: f - prev }); prev = f; }
gaps.push({ from: prev, to: last, len: last - prev });
gaps.sort((a, b) => b.len - a.len);

const faceChanges = changes.filter((c) => c.what.includes('face')).length;
const capChanges = changes.filter((c) => c.what === 'caption').length;
console.log(`scene 1: frames ${first}-${last} (${last - first + 1})`);
console.log(`face changes ${faceChanges}, caption changes ${capChanges}, total ${changes.length}`);
console.log(`mean gap between changes: ${((last - first) / Math.max(1, changes.length)).toFixed(1)} frames`);
console.log(`longest gaps: ${gaps.slice(0, 5).map((g) => `${g.len} (f${g.from}-f${g.to})`).join(', ')}`);
console.log(clashes.length ? `CLASH: ${clashes.length} frame(s) with two character changes: ${clashes.map(([f, w]) => f + ':' + w.join('+')).join(', ')}` : 'no two characters change on the same frame');
const dead = gaps.filter((g) => g.len > MAX_GAP);
console.log(dead.length ? `DEAD: ${dead.length} stretch(es) over ${MAX_GAP} frames: ${dead.map((g) => `${g.len}@f${g.from}`).join(', ')}` : `no stretch over ${MAX_GAP} frames`);

// the harder rule: a character change, not just a caption, inside every window. captions keep the picture moving
// but they do not keep a character alive, so the character gaps are checked on their own.
const fFrames = [...new Set(changes.filter((c) => c.what.includes('face')).map((c) => c.frame))].filter((f) => f >= SHOT1_END);
const fg = []; let pf = SHOT1_END;
for (const f of fFrames) { fg.push({ from: pf, to: f, len: f - pf }); pf = f; }
fg.push({ from: pf, to: last, len: last - pf });
const fdead = fg.filter((g) => g.len > MAX_GAP).sort((a, b) => b.len - a.len);
console.log(fdead.length ? `CHARACTER DEAD: ${fdead.map((g) => `${g.len}@f${g.from}`).join(', ')}` : `a character changes inside every ${MAX_GAP} frames`);
process.exit(clashes.length || dead.length || fdead.length ? 1 : 0);
