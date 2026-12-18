// Per-shot framing report: how big a head is on screen, and whether it is cropped.
// The head is a sphere of radius HEAD_R in the rig's units; the check is geometric, not measured off pixels.
import fs from 'node:fs';
const d = JSON.parse(fs.readFileSync('out/transform_s1.json', 'utf8'));
const HEAD_R = 80 / 220;   // the drawn head is r=80 px in a 220 px-per-metre body space: 0.364 m, 0.73 m across
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const ASPECT = 1080 / 1920;
const shots = [[0, 58, '1 drawing insert'], [58, 210, '2 village wide'], [211, 295, '3 village track'], [296, 408, '4 well / bucket'], [409, 461, '5 workshop'], [462, 529, '6 her and the paper'], [530, 657, '7 her face'], [658, 750, '8 rack to his face']];
for (const [a, b, name] of shots) {
  let worst = 0, worstF = a, crop = [], fr = [], gaps = [];
  for (let f = a; f <= b; f++) {
    const r = d.rows[f]; const p = [r.cam.px, r.cam.py, r.cam.pz], l = [r.cam.lx, r.cam.ly, r.cam.lz];
    const fwd = norm(sub(l, p)), right = norm(cross(fwd, [0, 1, 0])), up = cross(right, fwd);
    const t = Math.tan((r.cam.fov * Math.PI) / 180 / 2);
    let best = 0, bestCrop = false, gap = 9;
    for (const [id, act] of Object.entries(r.actors)) {
      const v = sub(act.head, p); const z = dot(v, fwd); if (z <= 0.3) continue;
      const xc = dot(v, right) / (z * t * ASPECT), yc = dot(v, up) / (z * t);
      // only the actor the frame is actually about: his head has to be inside the picture to be what we see
      if (Math.abs(xc) > 1.25 || Math.abs(yc) > 1.5) continue;
      const frac = (2 * HEAD_R) / (2 * z * t);           // head diameter as a fraction of frame height
      const top = yc + (HEAD_R / (z * t)), bot = yc - (HEAD_R / (z * t));
      const capTop = 1 - 2 * (1300 / 1920);   // the caption block's top edge in ndc (y up)
      if (frac > best) { best = frac; bestCrop = Math.abs(top) > 1; gap = bot - capTop; }
    }
    fr.push(best); gaps.push(gap);
    if (best > worst) { worst = best; worstF = f; }
    if (bestCrop) crop.push(f);
  }
  const mean = fr.reduce((x, y) => x + y, 0) / fr.length;
  const g = Math.min(...gaps);
  console.log(`${name.padEnd(22)} f${a}-${b}  head: mean ${(mean * 100).toFixed(0)}% of frame, max ${(worst * 100).toFixed(0)}% at f${worstF}  ${crop.length ? `CROPPED f${crop[0]}-f${crop[crop.length - 1]} (${crop.length})` : 'not cropped'}  caption gap ${(g * 100).toFixed(0)}% of frame`);
}
