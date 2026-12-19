// Checks src/fit.ts against the three things the shots keep failing on. Every check prints its number, and the
// script exits non-zero on a miss; `--prove` runs the same checks with one expectation deliberately wrong, so the
// harness is shown to fail when the thing it tests is broken rather than only ever printing PASS.
import { fitSubject, boxAt, unionBox, cardBox } from '/tmp/fitjs/fit.js';

const prove = process.argv.includes('--prove');
const near = (a, b, tol) => Math.abs(a - b) <= tol;
let bad = 0;
const check = (name, ok, detail) => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}  ${detail}`); };

const man = boxAt([0, 0, -4], [0.35, 1.78, 0.35]);
const f46 = fitSubject({ box: man, fov: 46, from: [0, 1.2, 1.5] });
check('fill is 72% of frame height', near(f46.fill, prove ? 0.90 : 0.72, 0.03), `fill=${f46.fill.toFixed(3)} want=${prove ? 0.90 : 0.72}`);
check('camera sits above the subject base', f46.p[1] > 0.30, `camY=${f46.p[1].toFixed(2)} base=${man.min[1]}`);
check('camera stands off the subject', f46.d > 2.0, `d=${f46.d.toFixed(2)} m`);

const big = fitSubject({ box: boxAt([0, 0, -4], [0.35, 3.56, 0.35]), fov: 46, from: [0, 1.2, 1.5] });
check('a twice-as-tall subject pulls the camera back about twice as far', near(big.d / f46.d, 2.0, 0.15), `ratio=${(big.d / f46.d).toFixed(2)}`);

const wide = fitSubject({ box: unionBox([boxAt([-2.2, 0, -4], [0.35, 1.78, 0.35]), boxAt([2.2, 0, -4], [0.35, 1.78, 0.35])]), fov: 46, from: [0, 1.2, 1.5] });
check('a two-subject group is pushed back until both fit', wide.d > f46.d * 1.5, `d=${wide.d.toFixed(2)} vs single ${f46.d.toFixed(2)}`);

// the camera must not be left inside scenery: put a blocker right where the solved camera wants to be
const blocked = fitSubject({ box: man, fov: 46, from: [0, 1.2, 1.5], blockers: [{ ...boxAt(f46.p, [0.6, 1.6, 0.6]), name: 'wall' }] });
const stillIn = blocked.p[0] > f46.p[0] - 0.95 && blocked.p[0] < f46.p[0] + 0.95 && blocked.p[2] > f46.p[2] - 0.95 && blocked.p[2] < f46.p[2] + 0.95;
check('camera is pushed out of a blocker', !stillIn && blocked.d > f46.d, `d ${f46.d.toFixed(2)} -> ${blocked.d.toFixed(2)} notes=${blocked.notes.join('; ') || 'none'}`);

// a group seen on an oblique bearing: the near box is much closer than the far one, so a width measured at the group's
// centre depth under-reads and the near figure is clipped. Every corner must be inside the frame after the fit.
const oblique = fitSubject({
  box: unionBox([boxAt([0, 0, -1], [0.45, 1.78, 0.05]), boxAt([2.6, 0, -6], [0.45, 1.78, 0.05])]),
  fov: 44, from: [5.2, 1.6, 4.4],
});
check('no corner of an oblique group is outside the frame', oblique.widest <= 0.93, `widest=${oblique.widest.toFixed(2)} d=${oblique.d.toFixed(2)}`);
const headon = fitSubject({ box: unionBox([boxAt([0, 0, -4], [0.45, 1.78, 0.05]), boxAt([2.6, 0, -4], [0.45, 1.78, 0.05])]), fov: 44, from: [1.3, 1.6, 4.4] });
check('an oblique group is pushed further back than the same group head-on', oblique.d > headon.d * 1.15, `oblique ${oblique.d.toFixed(2)} vs head-on ${headon.d.toFixed(2)}`);

// a foreground element is capped, not fitted: the subject must stay the subject
const fg = fitSubject({ box: boxAt([0, 0, -4], [0.45, 1.78, 0.05]), fov: 44, from: [0, 1.5, 2.0], foreground: [boxAt([0.4, 0, 0.3], [0.5, 1.9, 0.1])], fgMax: 0.2 });
check('a foreground box is held under its cap', fg.fgFill.every((f) => f <= 0.21), `fgFill=${fg.fgFill.map((f) => f.toFixed(2)).join(',')} d=${fg.d.toFixed(2)} notes=${fg.notes.join('; ')}`);

// a card subject: her seated card, top row 96, support 432, at 1.06 scale
const cb = cardBox([3.05, 0, -1.62], 1.06, 96, 432);
check('cardBox spans her drawing, base under the bench', cb.max[1] > cb.min[1] && cb.min[1] < 0.1, `min=${cb.min.map((n) => n.toFixed(2))} max=${cb.max.map((n) => n.toFixed(2))}`);

console.log(bad ? `${bad} check(s) failed` : 'all checks pass');
process.exit(bad ? 1 : 0);
