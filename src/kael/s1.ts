// Scene 1, the cast table. The acting sheet is /downloads/kael_scene1_acting_sheet.md; every number below is a row in it.
// Built on the shipped pattern: a cast table plus castLookOf (lookmotion.ts) for the smoothing, blinks and holds.
import { Actor, mix, life, handWorld } from '../cast';
import { V3, clamp, lerp } from '../cues';
import { HERO_KAEL } from '../chars';
import { CharSpec } from '../draw';
import { timingOf, sceneByN } from '../episode/timeline';
import { KAEL_FACES, FaceName } from './faces';

const F = 30;
const at = (frame: number) => frame / F;
const vo = (n: number) => timingOf(n)?.start ?? 0;
const ease = (x: number) => { const u = clamp(x); return u * u * (3 - 2 * u); };

// the marks, one copy, shared with the set
export const MARKS = {
  kaelStart: [1.35, 0, -1.2] as V3,
  kaelWell: [2.45, 0, -2.80] as V3,   // at the well's near rim on the lane side: 2.75,-3.75 was inside the stone ring
  kaelRock: [-1.05, 0, -5.2] as V3,
  dad: [0.62, 0, -5.45] as V3,
  mother: [3.05, 0, -1.62] as V3,   // at her own door per his document: mending on the doorstep, not beside the well
  bucketGround: [2.75, 0.02, -3.3] as V3,
  bucketDown: [1.55, 0.02, -3.05] as V3,   // set down away from where it was lifted: the carry has to go somewhere
};

// a walk that never lifts the actor: legs scissor about 15-20 degrees, feet planted
const walkLegs = (t: number, from: number) => {
  const u = (t - from) * 2.1;
  return { legL: 0.30 * Math.sin(u * Math.PI), legR: -0.30 * Math.sin(u * Math.PI) };
};

// the lift as one number: 0 before the grip, 1 at the top of the carry, back to 0 when the bucket is set down
const liftU = (t: number) => {
  const grip = at(396), top = at(430), down = at(462);
  if (t < grip) return 0;
  if (t < top) return ease((t - grip) / (top - grip));
  if (t < down) return 1 - ease((t - top) / (down - top));
  return 0;
};

// knees and body pitch over the bucket, then straighten through the lift
const bendU = (t: number) => {
  const w = at(354), g = at(396), d = at(462);
  if (t < w) return 0;
  if (t < g) return ease((t - w) / (g - w));
  if (t < d) return 1 - 0.55 * ease((t - g) / (d - g));
  return 0.45 * (1 - ease((t - d) / 0.4));
};

const faceAt = (t: number, list: [number, FaceName][], d: FaceName): Partial<CharSpec> => {
  let cur: FaceName = d;
  for (const [t0, f] of list) if (t >= t0) cur = f;
  return KAEL_FACES[cur];
};

const FATHER_SPEC: CharSpec = {
  ...HERO_KAEL, coat: '#7A6A52', trousers: '#3A3228', accent: '#8E7A5A', hairCol: '#6A6258',
  eyes: 'half', mouth: 'line', brow: 0.12, look: 0.25, headTilt: -0.03,
};
const MOTHER_SPEC: CharSpec = {
  ...HERO_KAEL, coat: '#6E5A78', trousers: '#3E3448', accent: '#C9A23A', scarf: '#B9834E', hairCol: '#4A3A2A',
  eyes: 'arc', mouth: 'line', brow: -0.1, look: 0.15,
};

export function castS1(t: number, cam: V3): Actor[] {
  const out: Actor[] = [];
  const walkFrom = vo(2) + 1.4, walkTo = vo(4) - 0.6;
  const walking = t >= walkFrom && t <= walkTo;
  const u = walking ? ease((t - walkFrom) / (walkTo - walkFrom)) : t > walkTo ? 1 : 0;
  const b = bendU(t);
  const lift = liftU(t);
  const toRock = ease((t - at(470)) / 0.9);
  const kaelPos: V3 = toRock > 0
    ? [lerp(MARKS.kaelWell[0], MARKS.kaelRock[0], toRock), 0, lerp(MARKS.kaelWell[2], MARKS.kaelRock[2], toRock)]
    : [lerp(MARKS.kaelStart[0], MARKS.kaelWell[0], u), 0, lerp(MARKS.kaelStart[2], MARKS.kaelWell[2], u)];

  const kaelFace: [number, FaceName][] = [
    [vo(4), 'effort'], [at(451), 'settled'], [at(470), 'effort'], [at(740), 'listening'], [at(791), 'quiet'],
  ];
  const legs = walking ? walkLegs(t, walkFrom) : { legL: 0.05, legR: -0.05 };
  out.push({
    id: 'kael_1', pos: kaelPos, facing: 1, ground: true,
    spec: mix(HERO_KAEL,
      faceAt(t, kaelFace, 'curious'),
      {
        bodyY: 10 * b, lean: 0.34 * b,
        armL: lerp(0.3, 0.12, b) + 0.9 * lift,
        armR: lerp(0.3, 0.12, b) + 0.9 * lift,
        bendL: 20 + 30 * b, bendR: 20 + 30 * b,
      },
      legs,
      life(t, 0.3, 0.6)),
  });

  // the father: three strikes on the hit word, then a held lean into the rock beside Kael
  const strikes = [at(486), at(486) + 1.15, at(486) + 2.3];
  const strikeU = (tt: number) => {
    let v = 0;
    for (const s of strikes) {
      const d = tt - s;
      if (d < -0.4 || d > 0.3) continue;
      if (d < 0) v = Math.max(v, -0.55 * ease((d + 0.4) / 0.4));
      else if (d < 0.12) v = Math.max(v, -0.55 + 1.75 * ease(d / 0.12));
      else v = Math.max(v, 1.2);
    }
    return v;
  };
  out.push({
    id: 'dad_1', pos: MARKS.dad, facing: -1, ground: true, s: 1.12,
    spec: mix(FATHER_SPEC,
      { armR: 0.35 + 1.15 * Math.max(0, strikeU(t)), armL: 0.3, bendR: 20 + 20 * Math.max(0, strikeU(t)) },
      { lean: 0.3 * ease((t - at(470)) / 0.9) },
      life(t, 1.1, 0.6)),
  });

  // the mother: needle and cloth in her hands, the look up on line 5, the wonder on line 6
  const motherFace: [number, FaceName][] = [[vo(5), 'warm'], [vo(6), 'wonder']];
  const work = 0.5 + 0.5 * Math.sin(t * 2.4);
  out.push({
    id: 'mom_1', pos: MARKS.mother, facing: -1, ground: true, s: 1.06,
    spec: mix(MOTHER_SPEC,
      faceAt(t, motherFace, 'warm'),
      { propR: 'needle', propL: 'cloth', armR: 0.55 + 0.06 * work, armL: 0.75 - 0.05 * work },
      life(t, 1.9, 0.6)),
  });

  return out;
}

// where the bucket is: on the ground until the grip, in the right hand through the carry, eased onto its new
// surface during the set-down, and still there after. No frame jumps between the two.
export function bucketS1(t: number, actors: Actor[], cam: V3): V3 {
  const k = actors.find((a) => a.id === 'kael_1');
  const grip = at(396), startDown = at(451), endDown = at(462);
  if (!k || t < grip) return MARKS.bucketGround;
  if (t >= endDown) return MARKS.bucketDown;
  const h = handWorld(k, cam, 'R');
  const held: V3 = [h[0], Math.max(MARKS.bucketGround[1], h[1] - 0.12), h[2]];
  if (t < startDown) return held;
  const u = ease((t - startDown) / (endDown - startDown));
  return [lerp(held[0], MARKS.bucketDown[0], u), lerp(held[1], MARKS.bucketDown[1], u), lerp(held[2], MARKS.bucketDown[2], u)];
}
