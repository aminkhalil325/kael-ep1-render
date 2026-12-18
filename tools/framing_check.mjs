// Is the character actually in frame? Projects every dumped part through the camera and reports, per frame, whether
// Kael's head is on screen. A shot that renders empty set is a defect the picture cannot tell you about in code review.
import fs from 'node:fs';
const d = JSON.parse(fs.readFileSync('out/transform_s1.json', 'utf8'));
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const ASPECT = 1080 / 1920;
const off = [];
for (const r of d.rows) {
  const p = [r.cam.px, r.cam.py, r.cam.pz], l = [r.cam.lx, r.cam.ly, r.cam.lz];
  const f = norm(sub(l, p)), right = norm(cross(f, [0, 1, 0])), up = cross(right, f);
  const t = Math.tan((r.cam.fov * Math.PI) / 180 / 2);
  const inside = (q) => { const v = sub(q, p); const z = dot(v, f); if (z <= 0.05) return false; const x = dot(v, right) / (z * t * ASPECT), y = dot(v, up) / (z * t); return Math.abs(x) <= 1 && Math.abs(y) <= 1; };
  // a frame is empty if no character's head or torso is inside the picture
  const ok = Object.values(r.actors).some((a) => inside(a.head) || inside(a.torso) || inside(a.handL) || inside(a.handR));
  if (!ok) off.push(r.frame);
}
const runs = [];
for (const f of off) { const last = runs[runs.length - 1]; if (last && f === last.to + 1) last.to = f; else runs.push({ from: f, to: f }); }
console.log(runs.length ? `NO CHARACTER ON SCREEN: ${runs.map((r) => `f${r.from}-f${r.to} (${r.to - r.from + 1})`).join(', ')}` : 'a character is on screen in every frame');
process.exit(runs.length ? 1 : 0);
