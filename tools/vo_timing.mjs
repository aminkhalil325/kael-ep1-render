// Writes VO_TIMING.md: every voiceover line with its planned time, its episode frame and its frame inside its scene,
// plus the caption chunks the cut will use. The numbers come from src/episode/timeline.ts, never from a second copy.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const tmp = '/tmp/vo_timing_build.mjs';
execFileSync('npx', ['esbuild', path.join(root, 'src/episode/timeline.ts'), '--bundle', '--format=esm', '--outfile=' + tmp, '--log-level=error'], { cwd: root });
const mod = await import(tmp + '?t=' + Date.now());
const { SCENES, LINE_TIMINGS, CAPTIONS, FPS, EPISODE_FRAMES, VO_RATE, VO_PAD, VO_GAP } = mod;

const f = (x) => x.toFixed(2);
const out = [];
out.push('# VO timing plan');
out.push('');
out.push(`Generated from src/episode/timeline.ts. ${LINE_TIMINGS.length} lines, ${EPISODE_FRAMES} frames at ${FPS} fps.`);
out.push('');
out.push(`The take does not exist yet, so these windows are the plan the take is cut to: inside each scene the lines run in order, each as long as its word count needs at Amin's own rate of ${VO_RATE} words/second, with ${VO_GAP}s between lines and ${VO_PAD}s of silence at each scene edge. When the take lands, replace start/end with the alignment times; the frame columns and the captions follow automatically.`);
out.push('');
out.push('## Scene windows');
out.push('');
out.push('| scene | title | seconds | episode frames | lines |');
out.push('|---|---|---|---|---|');
for (const s of SCENES) out.push(`| ${s.n} | ${s.titleEn} | ${s.start}-${s.end} | ${s.first}-${s.last} | ${s.lines[0]}-${s.lines[s.lines.length - 1]} |`);
out.push('');
out.push('## Lines');
out.push('');
out.push('| line | scene | tag | start s | end s | dur s | episode frame | scene frame | words | text |');
out.push('|---|---|---|---|---|---|---|---|---|---|');
for (const l of LINE_TIMINGS) {
  const sc = SCENES[l.scene - 1];
  const ep0 = Math.round(l.start * FPS), ep1 = Math.round(l.end * FPS) - 1;
  out.push(`| ${l.n} | ${l.scene} | ${l.tag} | ${f(l.start)} | ${f(l.end)} | ${f(l.dur)} | ${ep0}-${ep1} | ${ep0 - sc.first}-${ep1 - sc.first} | ${l.text.split(/\s+/).filter(Boolean).length} | ${l.text} |`);
}
out.push('');
out.push('## Captions');
out.push('');
out.push('Three words maximum per line, per his document. Each chunk is inside its line\'s window.');
out.push('');
out.push('| line | start s | end s | episode frame | text |');
out.push('|---|---|---|---|---|');
for (const c of CAPTIONS) out.push(`| ${c.line} | ${f(c.start)} | ${f(c.end)} | ${Math.round(c.start * FPS)} | ${c.text} |`);
out.push('');
fs.writeFileSync(path.join(root, 'VO_TIMING.md'), out.join('\n'));
console.log('wrote VO_TIMING.md:', LINE_TIMINGS.length, 'lines,', CAPTIONS.length, 'caption chunks');
