// The sheet's manifest: one row per shot, whether its still exists, its hash, and whether it has been marked as reading.
// Written after every still so a run that dies leaves the work behind. Read at the start of a run to know what is done.
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { createHash } from 'crypto';
import { execSync } from 'child_process';

const KEY = { VillageB: 'vil', Market: 'mkt', Square: 'sq', Home: 'home', Stone: 'stone', Road: 'road', Gate: 'gate' };
const mids = JSON.parse(execSync('node tools/shot_mids.mjs', { encoding: 'utf8' }).split('\n')[0]);
const path = 'out/stills/sheet_manifest.json';
const prev = existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : { shots: [] };
const prevBy = new Map(prev.shots.map((r) => [`${r.comp}:${r.frame}`, r]));

const shots = mids.map((m) => {
  const file = `out/stills/sheet_${KEY[m.comp]}_${m.mid}.jpg`;
  const old = prevBy.get(`${m.comp}:${m.mid}`) ?? {};
  const exists = existsSync(file);
  const hash = exists ? createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 16) : null;
  return { comp: m.comp, shot: m.shot, from: m.from, to: m.to, frame: m.mid, file: exists ? file : null, hash, reads: old.hash === hash ? old.reads ?? null : null };
});
const done = shots.filter((s) => s.file).length;
writeFileSync(path, JSON.stringify({ updated: new Date().toISOString(), total: shots.length, done, shots }, null, 1));
console.log(`manifest: ${done}/${shots.length} rendered`);
for (const s of shots) if (!s.file) console.log('missing', s.comp, s.shot, s.frame);
