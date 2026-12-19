// Which shot covers which frames, per composition, read out of the source rather than off a comment.
// The sound cue sheet assumes the same mapping, so both go wrong together if it is wrong: this prints the mapping
// from the KEYS arrays themselves, evaluating each key's `t` expression with the episode clock.
import { readFileSync } from 'fs';
import { createRequire } from 'module';
const T = createRequire(import.meta.url)('/tmp/tl/timeline.js');

const SHOWS = [
  { comp: 'VillageB', file: 'src/VillageSceneB.tsx', scene: 1 },
  { comp: 'Market',   file: 'src/MarketScene.tsx',   scene: 2 },
  { comp: 'Square',   file: 'src/SquareScene.tsx',   scene: 3 },
  { comp: 'Home',     file: 'src/HomeScene.tsx',     scene: 4 },
  { comp: 'Stone',    file: 'src/StoneScene.tsx',    scene: 5 },
  { comp: 'Road',     file: 'src/RoadScene.tsx',     scene: 6 },
  { comp: 'Gate',     file: 'src/GateScenes.tsx',    scene: 7 },
];

const FRAME = 120;
for (const s of SHOWS) {
  const src = readFileSync(s.file, 'utf8');
  const start = T.sceneByN(s.scene).start;
  const vo = (n) => Math.max(0, (T.timingOf(n)?.start ?? start) - start);
  const dur = T.sceneDur(s.scene);
  const bind = {
    vo, vo7: vo, vo8: vo, SDUR: dur, SLEN: T.sceneDur(3), TDUR: T.sceneDur(8),
    SDUR7: T.sceneDur(7), SDUR8: T.sceneDur(8), IN0: vo(5) + 0.9, BUCKET_CUT: vo(4) + 3.75,
  };
  // every key in the file, in order, with its t expression and whether it starts a shot
  const keys = [];
  const re = /\{\s*t:\s*([^,]+),\s*(cut:\s*true,\s*)?p:/g;
  let m;
  while ((m = re.exec(src))) {
    let t;
    try { t = new Function(...Object.keys(bind), `return (${m[1]});`)(...Object.values(bind)); } catch { t = NaN; }
    if (!Number.isFinite(t)) t = keys.length === 0 ? 0 : NaN; // a key whose expression will not evaluate is reported, not hidden
    keys.push({ t, cut: !!m[2] });
  }
  const bad = keys.filter((k) => !Number.isFinite(k.t)).length;
  const frames = keys.map((k, i) => (Number.isFinite(k.t) ? Math.round(k.t * 30) : (i === 0 ? 0 : null)));
  const shots = keys.map((k, i) => ({ from: frames[i], to: i + 1 < keys.length ? frames[i + 1] - 1 : Math.round(dur * 30) - 1, cut: k.cut }));
  const at = shots.findIndex((sh) => FRAME >= sh.from && FRAME <= sh.to);
  const shotAt120 = at + 1;
  const line = shots.map((sh, i) => `s${i + 1} ${sh.from}-${sh.to}${sh.cut ? ' (cut)' : ''}`).join(' | ');
  const total = Math.round(dur * 30);
  console.log(`${s.comp.padEnd(9)} frames 0-${total - 1}  shots: ${line}`);
  console.log(`${''.padEnd(9)} frame ${FRAME} is shot ${shotAt120} (frames ${shots[at]?.from}-${shots[at]?.to})`);
}
