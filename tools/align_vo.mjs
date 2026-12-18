// Aligns the 45 script lines to the recorded take, one file per scene, without a speech model: the words are known,
// so each line's span is placed by word share across the file's speech, and every boundary is snapped to the nearest
// silence gap. It is an estimate, not true forced alignment, and it is labelled as such in the file it writes.
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const VO = path.join(root, 'public/audio/vo');
const files = {
  1: 's01.m4a', 2: 's02.m4a', 3: 's03.m4a', 4: 's04.m4a',
  5: 's05.m4a', 6: 's06.m4a', 7: 's07.m4a', 8: 's08.m4a',
};

const linesSrc = fs.readFileSync(path.join(root, 'src/episode/lines.ts'), 'utf8');
const LINES = [...linesSrc.matchAll(/\{ n: (\d+), scene: (\d+), tag: "[^"]+", text: "([^"]+)" \}/g)]
  .map((m) => ({ n: +m[1], scene: +m[2], words: m[3].split(/\s+/).filter(Boolean).length }));

const ff = (args) => execFileSync('ffmpeg', ['-hide_banner', ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const probeDur = (f) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' }));

const out = [];
for (const [scene, file] of Object.entries(files)) {
  const full = path.join(VO, file);
  const dur = probeDur(full);
  const r = spawnSync('ffmpeg', ['-hide_banner', '-i', full, '-af', 'silencedetect=noise=-33dB:d=0.12', '-f', 'null', '-'], { encoding: 'utf8' });
  const log = (r.stderr || '') + (r.stdout || '');
  const sil = [...log.matchAll(/silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)].map((m) => ({ a: +m[1], b: +m[2] }));
  const speechStart = sil.length && sil[0].a < 0.02 ? sil[0].b : 0;
  const speechEnd = sil.length && Math.abs(sil[sil.length - 1].a + (sil[sil.length - 1].b - sil[sil.length - 1].a) - dur) < 0.08 ? sil[sil.length - 1].a : dur;
  const gaps = sil.filter((s) => s.a > speechStart + 0.01 && s.b < speechEnd - 0.01).map((s) => (s.a + s.b) / 2);

  const ls = LINES.filter((l) => l.scene === +scene);
  const W = ls.reduce((a, l) => a + l.words, 0);
  let acc = 0;
  const spans = ls.map((l) => {
    const from = acc / W, to = (acc + l.words) / W; acc += l.words;
    const t0 = speechStart + from * (speechEnd - speechStart);
    const t1 = speechStart + to * (speechEnd - speechStart);
    const snap = (t) => { let best = t, bd = 0.6; for (const g of gaps) { const d = Math.abs(g - t); if (d < bd) { bd = d; best = g; } } return best; };
    return { n: l.n, start: snap(t0), end: snap(t1) };
  });
  // keep them strictly ordered and inside the file
  for (let i = 0; i < spans.length; i++) {
    if (i > 0) spans[i].start = Math.max(spans[i].start, spans[i - 1].end + 0.02);
    spans[i].end = Math.max(spans[i].end, spans[i].start + 0.3);
  }
  for (const s of spans) out.push({ ...s, scene: +scene, file });
  console.log(`scene ${scene}: ${dur.toFixed(2)} s, speech ${speechStart.toFixed(2)}-${speechEnd.toFixed(2)}, ${spans.length} lines, ${gaps.length} gaps`);
}

// write the measured table, relative to each scene's start, in the shape timeline.ts wants
const windowsSrc = fs.readFileSync(path.join(root, 'src/episode/windows.ts'), 'utf8');
const takeLine = windowsSrc.split('const NATURAL_SECONDS = [')[1].split('];')[0].replace(/\/\/.*$/gm, '').trim();
const take = takeLine.replace(/[\[\]]/g, '').split(',').map((x) => parseFloat(x)).filter((x) => !isNaN(x));
const starts = []; let t = 0; for (const d of take) { starts.push(t); t += d; }

const rows = out.map((o) => ({ n: o.n, scene: o.scene, start: +(o.start + starts[o.scene - 1]).toFixed(3), end: +(o.end + starts[o.scene - 1]).toFixed(3) }));
const ts = [];
ts.push('// MEASURED line times, aligned to the recorded take by tools/align_vo.mjs on ' + new Date().toISOString().slice(0, 10) + '.');
ts.push('// This is an estimate from the words and the silences in each file, not a forced alignment by a speech model:');
ts.push('// every line span is placed by its share of the words and snapped to the nearest silence gap. It is far closer to');
ts.push('// the voice than the arithmetic plan, and it should be replaced by a real alignment if one is ever run.');
ts.push('// Times are episode seconds. If this file is deleted, timeline.ts falls back to the planned times.');
ts.push('');
ts.push('export type Measured = { n: number; scene: number; start: number; end: number };');
ts.push('');
ts.push('export const MEASURED_LINES: Measured[] = [');
for (const r of rows) ts.push(`  { n: ${r.n}, scene: ${r.scene}, start: ${r.start}, end: ${r.end} },`);
ts.push('];');
fs.writeFileSync(path.join(root, 'src/episode/measured.ts'), ts.join('\n') + '\n');
console.log('wrote src/episode/measured.ts with', rows.length, 'lines');
