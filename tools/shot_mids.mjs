// One frame from the middle of every shot, per scene, read out of the KEYS arrays rather than off a comment.
// A shot starts at a key with cut:true, and at the top of the scene; it runs to the next cut or the scene's end.
// Frames are at the scene's own fps, so the number printed is the frame to hand to the still tool.
import { readFileSync } from 'fs';
import { createRequire } from 'module';
const T = createRequire(import.meta.url)('/tmp/tl/timeline.js');

const SHOWS = [
  { comp: 'VillageB', file: 'src/VillageSceneB.tsx', scene: 1, fps: 30 },
  { comp: 'Market',   file: 'src/MarketScene.tsx',   scene: 2, fps: 30 },
  { comp: 'Square',   file: 'src/SquareScene.tsx',   scene: 3, fps: 30 },
  { comp: 'Home',     file: 'src/HomeScene.tsx',     scene: 4, fps: 30 },
  { comp: 'Stone',    file: 'src/StoneScene.tsx',    scene: 5, fps: 30 },
  { comp: 'Road',     file: 'src/RoadScene.tsx',     scene: 6, fps: 30 },
  { comp: 'Gate',     file: 'src/GateScenes.tsx',    scene: 7, fps: 30 },
];

const out = [];
for (const s of SHOWS) {
  const src = readFileSync(s.file, 'utf8');
  const start = T.sceneByN(s.scene).start;
  const vo = (n) => Math.max(0, (T.timingOf(n)?.start ?? start) - start);
  const dur = T.sceneByN(s.scene).end - start;
  const bind = { vo, SDUR: dur, SLEN: T.sceneDur(3), TDUR: T.sceneDur(8), SDUR7: T.sceneDur(7), SDUR8: T.sceneDur(8), IN0: vo(5) + 0.9, BUCKET_CUT: vo(4) + 3.75 };
  const names = Object.keys(bind);
  const vals = names.map((n) => bind[n]);
  const cuts = [];
  const re = /\{\s*t:\s*([^,]+),\s*(cut:\s*true,\s*)?p:/g;
  let m;
  while ((m = re.exec(src))) {
    if (!m[2]) continue;
    let t;
    try { t = Function(...names, `return (${m[1]});`)(...vals); } catch { continue; }
    if (Number.isFinite(t)) cuts.push(t);
  }
  cuts.push(0);
  const ts = [...new Set(cuts.map((v) => +v.toFixed(3)))].sort((a, b) => a - b).filter((v) => v >= 0 && v < dur);
  const shots = ts.map((t, i) => ({ shot: i + 1, from: Math.round(t * s.fps), to: Math.round(((ts[i + 1] ?? dur) - 1 / s.fps) * s.fps) }));
  for (const sh of shots) {
    if (sh.to <= sh.from) continue;
    out.push({ comp: s.comp, shot: sh.shot, from: sh.from, to: sh.to, mid: Math.round((sh.from + sh.to) / 2) });
  }
}
console.log(JSON.stringify(out));
const by = {};
for (const r of out) (by[r.comp] ||= []).push(r.mid);
for (const k of Object.keys(by)) console.log(k, by[k].join(' '));
console.log('total shots', out.length);
