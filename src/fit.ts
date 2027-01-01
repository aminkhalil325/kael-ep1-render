// Framing, solved from the subject instead of guessed.
//
// Every bad shot in this episode had the same cause: the camera was authored blind, at a height and distance picked
// before the ground was fixed, so the subject sat small in the middle distance and the ground read as a horizon.
// Her two shots came right when the composition was solved from the drawing's own extents, so this is that one
// method, generalised: give it the subject's world box and the direction you want to look from, and it returns the
// aim point and the distance that fit that subject in the frame with a margin, ground visible underneath.
//
// What it guarantees, and what the renders have been failing on:
//   * the subject fills `1 - headroom - groundShare` of the frame height (default 72%): headroom 12% above it,
//     and at least `groundShare` (16%) of frame below its base, so the surface it stands on is in shot;
//   * the camera's pitch is set so the ground's horizon sits in the upper third (default 30% from the top), so a
//     flat ground reads as a surface receding away and not as a wall at eye level;
//   * the camera never ends up inside the scenery: it is pushed back out of any blocker box it lands in, and it
//     is never closer to the subject than `minDist`.
// It does not guarantee that the subject is interesting, or that nothing occludes it: an occluder has to be listed
// as a blocker to be avoided, and a shot that is still wrong after this is a composition decision, not a bug.
import type { V3 } from './cues';

export type Box = { min: V3; max: V3 };
export type Blocker = Box & { name?: string };

export type FitOpts = {
  box: Box;                 // the subject's world extents, metres
  fov: number;              // vertical field of view in degrees, 1080x1920 frame
  from?: V3;                // look from here: only its horizontal bearing is used
  bearing?: [number, number]; // or give the bearing directly (unit or not; it is normalised)
  headroom?: number;        // frame fraction above the subject's top, default 0.12
  groundShare?: number;     // frame fraction below the subject's base, default 0.16
  horizon?: number;         // frame fraction from the top where the ground horizon sits, default 0.30
  minDist?: number;         // never closer than this to the subject's centre, default 0.9
  minCamY?: number;         // floor on the camera's height in world metres: use only where the ground is at 0
  minCamAbove?: number;     // floor on the camera's height ABOVE THE SUBJECT'S OWN BASE, metres. This is the one to
                            // use: the sets sit on ground that is metres above zero (the gate ground is at 2.2 m),
                            // so an absolute floor is not a height, it is a coincidence.
  blockers?: Blocker[];     // scenery the camera must stay out of
  foreground?: Box[];       // things that are deliberately in front of the subject (a shoulder, a post): they are NOT
                            // fitted, they are only capped, because fitting them is what shrinks the subject to nothing
  fgMax?: number;           // the largest fraction of frame height a foreground box may take, default 0.20
  clearance?: number;       // how far outside a blocker the camera must sit, default 0.35
};

export type Fit = {
  p: V3; l: V3; d: number; camY: number; pitch: number;
  fill: number;             // the subject's actual height fraction in the resulting frame
  widest: number;           // the widest corner's projected offset from the frame's centre, in half-frame units (1.0 = the edge)
  fgFill: number[];         // each foreground box's height fraction in the resulting frame
  notes: string[];          // anything that had to be overridden, in words
};

const ASPECT = 1080 / 1920; // portrait frame: width / height
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

const norm2 = (v: [number, number]): [number, number] => {
  const n = Math.hypot(v[0], v[1]) || 1;
  return [v[0] / n, v[1] / n];
};

export const boxOf = (pts: V3[]): Box => {
  const min: V3 = [Infinity, Infinity, Infinity], max: V3 = [-Infinity, -Infinity, -Infinity];
  for (const q of pts) for (let i = 0; i < 3; i++) { if (q[i] < min[i]) min[i] = q[i]; if (q[i] > max[i]) max[i] = q[i]; }
  return { min, max };
};

export const unionBox = (boxes: Box[]): Box => {
  const min: V3 = [Infinity, Infinity, Infinity], max: V3 = [-Infinity, -Infinity, -Infinity];
  for (const b of boxes) for (let i = 0; i < 3; i++) {
    if (b.min[i] < min[i]) min[i] = b.min[i];
    if (b.max[i] > max[i]) max[i] = b.max[i];
  }
  return { min, max };
};

export const boxAt = (p: V3, half: [number, number, number]): Box => ({
  min: [p[0] - half[0], p[1], p[2] - half[2]],
  max: [p[0] + half[0], p[1] + half[1], p[2] + half[2]],
});

// A billboard character card: its drawing occupies `topRow..supportRow` of the card, the card hangs `feet` below its
// base, and the drawing is centred on card x = CARD_X, not on the card's centre. Half-width is taken in both x and z,
// which is the conservative reading of a card that turns to face the camera.
export const cardBox = (
  pos: V3, s: number, topRow: number, supportRow: number,
  geom: { CW: number; CH: number; PX: number; FEET: number; CARD_X: number } = { CW: 448, CH: 576, PX: 220, FEET: 432, CARD_X: 128 },
  halfWidthFrac = 0.28, // half the drawn body's width as a fraction of the card's width: 448 * 0.22 / 220 = 0.45 m
): Box => {
  const feet = ((geom.CH - geom.FEET) / geom.PX) * s;
  const top = pos[1] - feet + ((geom.CH - topRow) / geom.PX) * s;
  const base = pos[1] - feet + ((geom.CH - supportRow) / geom.PX) * s;
  // the card is a plane that turns to face the lens, so its depth is a hair, not its width
  const half = (geom.CW * halfWidthFrac / geom.PX) * s, thin = 0.05;
  // THE DRAWING IS NOT CENTRED ON THE CARD: the figure stands at column CARD_X of the 448 px card, so the body sits
  // (CARD_X - CW/2)/PX metres to the left of the card's position - 0.44 m at scale 1. Ignoring that put every fitted
  // box half a metre to the RIGHT of the figure it was meant to hold, which is why fitted shots came back with a face
  // cut by the LEFT edge while the fit reported a comfortable margin. Every edge-cut report in this film says "left".
  const headDx = ((geom.CARD_X - geom.CW / 2) / geom.PX) * s;
  return { min: [pos[0] + headDx - half, Math.min(base, top), pos[2] - thin], max: [pos[0] + headDx + half, Math.max(base, top), pos[2] + thin] };
};

type Basis = { f: V3; u: V3; r: V3; tanV: number };
const basis = (b: [number, number], pitch: number, fov: number): Basis => {
  const f: V3 = [-b[0] * Math.cos(pitch), -Math.sin(pitch), -b[1] * Math.cos(pitch)];
  const r: V3 = [-f[2], 0, f[0]]; // cross(forward, worldUp)
  const rn = Math.hypot(r[0], r[1], r[2]) || 1;
  const R: V3 = [r[0] / rn, r[1] / rn, r[2] / rn];
  const u: V3 = [R[1] * f[2] - R[2] * f[1], R[2] * f[0] - R[0] * f[2], R[0] * f[1] - R[1] * f[0]];
  return { f, u, r: R, tanV: Math.tan((fov * Math.PI) / 360) };
};

// where a world point lands: 0 at the top of frame, 1 at the bottom, 0.5 at the optical axis
const frac = (P: V3, C: V3, B: Basis): { y: number; x: number } => {
  const v: V3 = [P[0] - C[0], P[1] - C[1], P[2] - C[2]];
  const z = v[0] * B.f[0] + v[1] * B.f[1] + v[2] * B.f[2];
  const y = v[0] * B.u[0] + v[1] * B.u[1] + v[2] * B.u[2];
  const x = v[0] * B.r[0] + v[1] * B.r[1] + v[2] * B.r[2];
  const yn = y / (Math.max(z, 0.01) * B.tanV);
  const xn = x / (Math.max(z, 0.01) * B.tanV * ASPECT);
  return { y: (1 - yn) / 2, x: xn };
};

const inside = (P: V3, b: Box, c: number) =>
  P[0] > b.min[0] - c && P[0] < b.max[0] + c && P[1] > b.min[1] - c && P[1] < b.max[1] + c && P[2] > b.min[2] - c && P[2] < b.max[2] + c;

export const fitSubject = (o: FitOpts): Fit => {
  const { box, fov } = o;
  const headroom = clamp01(o.headroom ?? 0.12);
  const groundShare = clamp01(o.groundShare ?? 0.16);
  const hz = clamp01(o.horizon ?? 0.30);
  const minDist = o.minDist ?? 0.9;
  const clearance = o.clearance ?? 0.35;
  const notes: string[] = [];
  const cx = (box.min[0] + box.max[0]) / 2, cz = (box.min[2] + box.max[2]) / 2;
  const baseY = box.min[1], topY = box.max[1];
  const h = Math.max(topY - baseY, 0.02);

  let b: [number, number];
  if (o.bearing) b = norm2(o.bearing);
  else if (o.from) b = norm2([o.from[0] - cx, o.from[2] - cz]);
  else { b = [0, 1]; notes.push('no bearing or from: looked from +z'); }

  // pitch that puts the ground's horizon at `hz` from the top of frame
  const tanV = Math.tan((fov * Math.PI) / 360);
  const pitch = Math.atan(tanV * (1 - 2 * hz));
  const B = basis(b, pitch, fov);
  const Pbase: V3 = [cx, baseY, cz];
  const Ptop: V3 = [cx, topY, cz];
  const at = (d: number, camY: number): V3 => [cx + b[0] * d, camY, cz + b[1] * d];

  // Two unknowns (distance and camera height), two constraints (the base sits `groundShare` above the bottom of
  // frame, the top sits `headroom` below the top). The height is solved exactly for any distance, so the distance is
  // found by bisection over that: three alternating passes oscillate between the two constraints instead of settling.
  const wantBase = 1 - groundShare;
  const camYFor = (dist: number): number => {
    let lo = baseY - 40, hi = baseY + 200;
    for (let i = 0; i < 70; i++) {
      const mid = (lo + hi) / 2;
      if (frac(Pbase, at(dist, mid), B).y < wantBase) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  };
  let dlo = 0.25, dhi = 400;
  for (let i = 0; i < 70; i++) {
    const mid = (dlo + dhi) / 2;
    if (frac(Ptop, at(mid, camYFor(mid)), B).y < headroom) dlo = mid; else dhi = mid;
  }
  let d = (dlo + dhi) / 2;
  let camY = camYFor(d);

  // the camera must not sit in the ground or below the subject's base, and a shot that has to see over a counter is
  // given a floor on its height; the distance is then re-solved so the top of the subject keeps its headroom.
  const floorY = Math.max(baseY + 0.25, baseY + (o.minCamAbove ?? 0), o.minCamY ?? -Infinity);
  if (camY < floorY) {
    camY = floorY;
    notes.push(o.minCamY !== undefined && floorY === o.minCamY
      ? `camera lifted to ${camY.toFixed(2)} m to see over what is in front of the subject`
      : `camera lifted to ${camY.toFixed(2)} m to stay above the ground`);
    let lo = 0.25, hi = 400;
    for (let i = 0; i < 70; i++) {
      const mid = (lo + hi) / 2;
      if (frac(Ptop, at(mid, camY), B).y < headroom) lo = mid; else hi = mid;
    }
    d = (lo + hi) / 2;
  }

  if (d < minDist) { d = minDist; notes.push(`held at minDist ${minDist} m`); }

  // Width: a subject wider than the frame (the margin is 22% of the half-frame, not 14%: the shot also carries a
  // push-in, and a 14% margin is exactly what a 12% push eats, which is how fitted shots came back with a face cut by
  // an edge) at this distance pushes the camera back. The width is measured at the
  // subject's own depth (the corners' offset along the camera's right axis over the depth of the box's centre), not at
  // whichever corner happens to be nearest the lens: measured at the near face, a box with any depth reads far wider
  // than it is and the camera gets pushed back until the subject is small again.
  const corners: V3[] = [];
  for (const x of [box.min[0], box.max[0]]) for (const y of [box.min[1], box.max[1]]) for (const z of [box.min[2], box.max[2]]) corners.push([x, y, z]);
  // Each corner is measured at ITS OWN depth, not at the depth of the box's centre. On an oblique bearing the near
  // subject is closer and projects wider than the centre depth suggests, so a centre-depth measure under-reads and the
  // near figure is clipped by the frame edge: that is exactly how Gate's left figure was lost.
  const widestAt = (dist: number): number => {
    const C = at(dist, camY);
    let w = 0;
    for (const q of corners) {
      const zq = (q[0] - C[0]) * B.f[0] + (q[1] - C[1]) * B.f[1] + (q[2] - C[2]) * B.f[2];
      // a corner at or behind the lens has no meaningful projected width; it means the camera is inside the subject's
      // own depth, which is a push-back, not a ratio to multiply by (that mistake sent the distance to 126 m)
      if (zq < 0.35) return 2.0;
      const xr = Math.abs((q[0] - C[0]) * B.r[0] + (q[1] - C[1]) * B.r[1] + (q[2] - C[2]) * B.r[2]);
      w = Math.max(w, xr / (zq * B.tanV * ASPECT));
    }
    return w;
  };
  for (let i = 0; i < 6; i++) {
    const w = widestAt(d);
    if (w <= 0.78) break;
    d *= Math.min(w / 0.78, 2);
    if (i === 0) notes.push('pushed back so every corner of the subject is inside the frame width');
  }

  // never inside the scenery: step out along the bearing until clear of every blocker
  let p = at(d, camY);
  if (o.blockers && o.blockers.length) {
    let guard = 0;
    while (o.blockers.some((k) => inside(p, k, clearance)) && guard < 400) {
      d += 0.05; p = at(d, camY); guard++;
    }
    if (guard > 0) {
      const who = o.blockers.filter((k) => inside(at(d - 0.06, camY), k, clearance)).map((k) => k.name ?? 'blocker');
      notes.push(`camera moved out of ${who.join(', ') || 'scenery'}: ${(d).toFixed(2)} m back`);
    }
  }

  const l: V3 = [p[0] + B.f[0] * d, p[1] + B.f[1] * d, p[2] + B.f[2] * d];
  // Foreground boxes are capped, not fitted. A shoulder or a post belongs in the frame as a deliberate crop; if the fit
  // treats it as a subject the camera pulls back until the whole thing is in shot and the actual subject shrinks.
  const fgMax = o.fgMax ?? 0.20;
  const fgFillAt = (dist: number): number[] => {
    const C = at(dist, camY);
    return (o.foreground ?? []).map((b) => {
      const bBase: V3 = [(b.min[0] + b.max[0]) / 2, b.min[1], (b.min[2] + b.max[2]) / 2];
      const bTop: V3 = [(b.min[0] + b.max[0]) / 2, b.max[1], (b.min[2] + b.max[2]) / 2];
      return frac(bBase, C, B).y - frac(bTop, C, B).y;
    });
  };
  for (let i = 0; i < 4; i++) {
    const fills = fgFillAt(d);
    const over = Math.max(0, ...fills.map((f) => f / fgMax));
    if (over <= 1) break;
    d *= Math.min(over, 3);
    if (i === 0) notes.push(`pushed back so the foreground stays under ${Math.round(fgMax * 100)}% of the frame`);
  }

  const fill = frac(Pbase, p, B).y - frac(Ptop, p, B).y;
  return { p, l, d, camY, pitch, fill, widest: widestAt(d), fgFill: fgFillAt(d), notes };
};
