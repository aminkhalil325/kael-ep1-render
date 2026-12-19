// Print the frame range for one chunk of the episode, snapped to scene boundaries.
// node tools/chunk_range.mjs <chunkIndex> <chunkCount>   ->  "FROM TO" on one line
// A stitch must never cut inside a scene; where an even split lands within SNAP frames of a scene edge, the boundary
// moves to that edge so the chunk starts on a cut.
import fs from 'node:fs';
const [idx, count] = process.argv.slice(2).map(Number);
const tl = JSON.parse(fs.readFileSync('src/episode/timeline.generated.json', 'utf8'));
const total = tl.totalFrames;
const SNAP = 45;
const edges = new Set();
for (const s of tl.scenes) { edges.add(s.firstFrame); edges.add(s.lastFrame + 1); }
const bounds = [0];
for (let i = 1; i < count; i++) {
  let b = Math.round((i * total) / count);
  let best = b, bestD = SNAP + 1;
  for (const e of edges) { const d = Math.abs(e - b); if (d < bestD) { bestD = d; best = e; } }
  bounds.push(bestD <= SNAP ? best : b);
}
bounds.push(total);
const from = bounds[idx], to = Math.min(bounds[idx + 1] - 1, total - 1);
console.log(`${from} ${to}`);
