// Re-render one shot and compare its hash with the sheet manifest: a shot whose hash changed is a shot to look at again.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { createHash } from 'crypto';
const KEY = { VillageB: 'vil', Market: 'mkt', Square: 'sq', Home: 'home', Stone: 'stone', Road: 'road', Gate: 'gate' };
const m = JSON.parse(readFileSync('out/stills/sheet_manifest.json', 'utf8'));
const [comp, frame] = process.argv.slice(2);
const row = m.shots.find((r) => r.comp === comp && String(r.frame) === String(frame));
if (!row) { console.log('no such shot', comp, frame); process.exit(1); }
const f = `out/stills/rr_${KEY[comp]}_${row.frame}.jpg`;
if (!existsSync(f)) { console.log('not rendered', f); process.exit(2); }
const h = createHash('sha256').update(readFileSync(f)).digest('hex').slice(0, 16);
const p = 'out/stills/rerender_diff.json';
const d = existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : { shots: [] };
d.shots = d.shots.filter((s) => !(s.comp === comp && s.frame === row.frame));
d.shots.push({ comp, shot: row.shot, frame: row.frame, before: row.hash, after: h, same: h === row.hash });
writeFileSync(p, JSON.stringify(d, null, 1));
console.log(`${comp} s${row.shot} f${row.frame}: ${row.hash} -> ${h} ${h === row.hash ? 'SAME' : 'CHANGED'}`);
