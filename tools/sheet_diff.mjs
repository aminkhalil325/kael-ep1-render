// Re-check a shot against the sheet manifest. A byte hash is too strict: two renders of the same frame of the same code
// come back SSIM 0.999 apart, so a hash diff flags noise and would send a good shot back for "reverting". Compare with
// SSIM instead and call anything below 0.99 a real change.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'fs';
import { execSync } from 'child_process';
const KEY = { VillageB: 'vil', Market: 'mkt', Square: 'sq', Home: 'home', Stone: 'stone', Road: 'road', Gate: 'gate' };
const m = JSON.parse(readFileSync('out/stills/sheet_manifest.json', 'utf8'));
const ssim = (a, b) => {
  const out = execSync(`ffmpeg -loglevel info -i ${a} -i ${b} -filter_complex ssim -f null - 2>&1 | grep -o 'All:[0-9.]*' | tail -1`, { encoding: 'utf8' });
  return Number((out.match(/[0-9.]+/) ?? [0])[0]);
};
const rows = [];
for (const f of readdirSync('out/stills')) {
  const mm = f.match(/^rr_([a-z]+)_(\d+)\.jpg$/);
  if (!mm) continue;
  const comp = Object.keys(KEY).find((k) => KEY[k] === mm[1]);
  const row = m.shots.find((r) => r.comp === comp && String(r.frame) === mm[2]);
  if (!row || !row.file) continue;
  const v = ssim(row.file, 'out/stills/' + f);
  rows.push({ comp, shot: row.shot, frame: row.frame, ssim: v, changed: v < 0.99 });
}
rows.sort((a, b) => (a.comp + a.frame).localeCompare(b.comp + b.frame));
writeFileSync('out/stills/rerender_diff.json', JSON.stringify({ checked: rows.length, shots: rows }, null, 1));
for (const r of rows) console.log(`${r.comp} s${r.shot} f${r.frame} ssim=${r.ssim.toFixed(4)} ${r.changed ? 'CHANGED' : 'same'}`);
console.log(`checked ${rows.length}/42, changed ${rows.filter((r) => r.changed).length}`);
