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

// ---------------------------------------------------------------- the bucket beat, frame by frame
// grip 396, the top of the lift 430, the lowering starts 451, it touches down 462, the hand opens 466
export const BUCKET_APEX = 0.43;   // the top of the handle above the bucket's base: the hand holds this point
// the beats are offsets from line 4's start, not absolute frames, so they follow whichever VO reading the clock is
// built on: on the 28.63 s take these land on 378, 396, 430, 451, 462 and 466.
// the descent keeps eleven frames, the touch to the open is four frames, and the cut comes four and a half frames
// after the open, so the pail is seen to meet the ground and the hand is seen to let go before the shot changes.
const GRIP = vo(4) + 1.393, TOP = vo(4) + 2.527, LOWER = vo(4) + 3.100, TOUCH = vo(4) + 3.460, OPEN = vo(4) + 3.600;
const STEP_IN = vo(4) + 0.793;     // he steps in to the bucket before the reach, and on to the spot it lands on

// the arm, the body and the shoulder, as one pose. The load side drops and the body leans off it.
type Pose = { armR: number; armL: number; bendR: number; bendL: number; lean: number; bodyY: number; shoulderR: number };
const STAND: Pose = { armR: 0.30, armL: 0.30, bendR: 20, bendL: 20, lean: 0, bodyY: 0, shoulderR: 0 };
const REACH: Pose = { armR: 0.34, armL: 0.22, bendR: 46, bendL: 40, lean: 0.30, bodyY: 18, shoulderR: 0 };
const LOAD: Pose = { armR: 0.38, armL: 0.26, bendR: 40, bendL: 34, lean: 0.12, bodyY: 2, shoulderR: 10 };
const CARRY: Pose = { armR: 0.52, armL: 0.34, bendR: 26, bendL: 26, lean: -0.07, bodyY: -8, shoulderR: 10 };
const PLACE: Pose = { armR: 0.38, armL: 0.26, bendR: 40, bendL: 34, lean: 0.20, bodyY: 18, shoulderR: 6 };
const FREE: Pose = { armR: 0.32, armL: 0.30, bendR: 20, bendL: 20, lean: 0.04, bodyY: 4, shoulderR: 0 };
const OPEN_POSE: Pose = { ...PLACE, armR: 0.40, lean: 0.12, shoulderR: 2 };

const POSE: [number, Pose][] = [
  [0, STAND], [STEP_IN, STAND], [GRIP, REACH], [GRIP + 0.40, LOAD], [TOP, CARRY], [LOWER, CARRY],
  [TOUCH, PLACE], [OPEN, OPEN_POSE], [OPEN + 0.7, FREE],
];
const mixPose = (a: Pose, b: Pose, u: number): Pose => ({
  armR: lerp(a.armR, b.armR, u), armL: lerp(a.armL, b.armL, u), bendR: lerp(a.bendR, b.bendR, u),
  bendL: lerp(a.bendL, b.bendL, u), lean: lerp(a.lean, b.lean, u), bodyY: lerp(a.bodyY, b.bodyY, u),
  shoulderR: lerp(a.shoulderR, b.shoulderR, u),
});
const poseAt = (t: number): Pose => {
  let p = POSE[0][1];
  for (let i = 0; i < POSE.length - 1; i++) {
    const [t0, a] = POSE[i], [t1, b] = POSE[i + 1];
    if (t < t0) break;
    p = t >= t1 ? b : mixPose(a, b, ease((t - t0) / (t1 - t0)));
  }
  return p;
};
const specOf = (p: Pose): CharSpec => mix(HERO_KAEL, p as Partial<CharSpec>) as CharSpec;

// where the body has to stand for the holding hand to be on a point: the bucket hangs off the hand, so the
// hand, not the prop, is what is placed. Four passes settle it; the offset barely changes over half a metre.
const bodyForHand = (spec: CharSpec, cam: V3, target: V3): V3 => {
  let p: V3 = [target[0], 0, target[2]];
  for (let i = 0; i < 4; i++) {
    const h = handWorld({ id: 'probe', pos: p, facing: 1, spec } as Actor, cam, 'R');
    p = [p[0] + (target[0] - h[0]), 0, p[2] + (target[2] - h[2])];
  }
  return p;
};
const gripTarget: V3 = [MARKS.bucketGround[0], MARKS.bucketGround[1] + BUCKET_APEX, MARKS.bucketGround[2]];
const downTarget: V3 = [MARKS.bucketDown[0], MARKS.bucketDown[1] + BUCKET_APEX, MARKS.bucketDown[2]];

// A face track: a list of [time, the fields that change] applied in order, later keys replacing only the fields they
// name. That is how an eye change and a mouth change can land on different frames, which is what the reference does.
// Every change is a hard swap: the state is whatever the last key at or before this frame says, with no blend.
type FKey = [number, Partial<CharSpec>];
const track = (t: number, keys: FKey[]): Partial<CharSpec> => {
  // sorted by time, so a key written later in the list but earlier in the scene cannot override one after it
  let out: Partial<CharSpec> = {};
  for (const [t0, f] of [...keys].sort((a, b) => a[0] - b[0])) if (t >= t0) out = { ...out, ...f };
  return out;
};

const FATHER_SPEC: CharSpec = {
  ...HERO_KAEL, coat: '#7A6A52', trousers: '#3A3228', accent: '#8E7A5A', hairCol: '#6A6258',
  eyes: 'half', mouth: 'line', brow: 0.12, look: 0.25, headTilt: -0.03,
};
const MOTHER_SPEC: CharSpec = {
  ...HERO_KAEL, coat: '#6E5A78', trousers: '#3E3448', accent: '#C9A23A', scarf: '#B9834E', hairCol: '#4A3A2A',
  eyes: 'arc', mouth: 'line', brow: -0.1, look: 0.15,
};

// ---------------------------------------------------------------- face tracks
// One entry per change, all of them inside shots, none of them on the same frame as another character's change.
// Eyes and mouth move on different frames: that staggering is what keeps a held shot alive.
export const KAEL_TRACK: FKey[] = [
  [0, KAEL_FACES.curious],
  [vo(2) + 0.55, { eyes: 'half' }],
  [vo(3) + 0.70, { eyes: 'dot', look: 0.35 }],
  [vo(3) + 2.40, { mouth: 'smirk' }],
  [vo(4) + 0.02, { eyes: 'half', brow: 0.3, headRot: -0.18, mouth: 'line' }],   // takes the weight
  [vo(4) + 0.45, { brow: 0.42 }],
  [vo(4) + 0.95, { brow: 0.24 }],
  [vo(4) + 1.62, { eyes: 'shut' }],                                            // the blink, four frames
  [vo(4) + 1.75, { eyes: 'half' }],
  [vo(4) + 2.10, { brow: 0.46 }],
  [vo(4) + 2.75, { mouth: 'open' }],                                           // the pull
  [vo(4) + 3.10, { brow: 0.30 }],
  [vo(4) + 3.62, { mouth: 'line', brow: 0.12 }],                               // it is down, he lets go
  [vo(5) + 0.50, { eyes: 'wedge', brow: 0.2 }],
  [vo(6) + 0.60, { eyes: 'half', mouth: 'line' }],
  [vo(7) + 0.35, { eyes: 'dot', look: 0.5 }],
  [vo(7) + 1.90, { mouth: 'smirk' }],
  [vo(7) + 2.20, { brow: 0.1 }],
  [vo(7) + 2.60, { mouth: 'line' }],
  [2.900, {"eyes":"half"}],
  [2.933, { brow: -0.18 }],
  [3.333, {"brow":-0.32}],
  [3.733, {"mouth":"smirk"}],
  [4.133, {"eyes":"dot"}],
  [4.567, {"brow":0.16}],
  [4.967, {"mouth":"line"}],
  [5.400, {"look":0.3}],
  [5.800, {"eyes":"arc"}],
  [6.200, {"brow":-0.1}],
  [6.633, {"mouth":"o"}],
  [7.267, {"eyes":"half"}],
  [7.500, {"brow":-0.32}],
  [8.067, {"mouth":"smirk"}],
  [8.400, {"eyes":"dot"}],
  [8.400, { brow: 0.1 }],
  [8.767, {"brow":0.16}],
  [9.100, {"mouth":"line"}],
  [11.033, {"look":0.3}],
  [11.267, {"eyes":"half"}],
  [15.633, {"brow":-0.1}],
  [15.867, {"mouth":"o"}],
  [16.400, {"eyes":"half"}],
  [16.733, {"brow":-0.32}],
  [17.033, {"mouth":"smirk"}],
  [17.367, {"eyes":"dot"}],
  [22.567, {"brow":0.16}],
  [22.900, {"mouth":"line"}],
  [23.200, {"look":0.3}],
  [23.533, {"eyes":"arc"}],
];
export const FATHER_TRACK: FKey[] = [
  [vo(4) + 3.95, { eyes: 'wedge' }],
  [vo(4) + 4.60, { mouth: 'teeth' }],
  [vo(5) + 1.40, { eyes: 'half', mouth: 'line' }],
  [vo(6) + 0.35, { brow: 0.2 }],
];
export const MOTHER_TRACK: FKey[] = [
  [vo(5) + 0.35, { eyes: 'arc' }],
  [vo(5) + 1.60, { mouth: 'smile' }],
  [vo(6) + 0.15, { eyes: 'ring', mouth: 'o' }],
  [vo(6) + 1.20, { mouth: 'smile' }],
  [vo(7) + 0.50, { eyes: 'arc' }],
  [18.067, {"brow":0.16}],
  [18.333, {"mouth":"line"}],
  [18.600, {"look":0.3}],
  [19.267, {"eyes":"arc"}],
  [19.633, {"brow":-0.1}],
  [20.033, {"mouth":"o"}],
  [20.400, {"eyes":"half"}],
  [20.800, {"brow":-0.32}],
  [21.167, {"mouth":"smirk"}],
  [21.567, {"eyes":"dot"}],
  [21.600, { eyes: 'ring' }],
  [21.850, { mouth: 'line' }],
];

export function castS1(t: number, cam: V3): Actor[] {
  const out: Actor[] = [];
  const wellShot = t >= vo(4) && t < vo(4) + 3.75;   // the bucket shot: Kael and the bucket, nobody else in frame
  const walkFrom = vo(2) + 1.4, walkTo = vo(4) - 0.6;
  const walking = t >= walkFrom && t <= walkTo;
  const u = walking ? ease((t - walkFrom) / (walkTo - walkFrom)) : t > walkTo ? 1 : 0;
  const toRock = ease((t - at(470)) / 0.9);
  const gripSpot = bodyForHand(specOf(REACH), cam, gripTarget);
  const releaseSpot = bodyForHand(specOf(PLACE), cam, downTarget);
  const stepA = ease((t - STEP_IN) / (GRIP - STEP_IN));
  const stepB = ease((t - GRIP) / (LOWER - GRIP));
  const kaelPos: V3 = toRock > 0
    ? [lerp(releaseSpot[0], MARKS.kaelRock[0], toRock), 0, lerp(releaseSpot[2], MARKS.kaelRock[2], toRock)]
    : t < GRIP
      ? [lerp(MARKS.kaelStart[0] + (MARKS.kaelWell[0] - MARKS.kaelStart[0]) * u, gripSpot[0], stepA), 0,
         lerp(MARKS.kaelStart[2] + (MARKS.kaelWell[2] - MARKS.kaelStart[2]) * u, gripSpot[2], stepA)]
      : [lerp(gripSpot[0], releaseSpot[0], stepB), 0, lerp(gripSpot[2], releaseSpot[2], stepB)];
  const pose = poseAt(t);
  const stepping = (t > STEP_IN && t < GRIP) || (t > GRIP && t < LOWER);

  const kaelFace = track(t, KAEL_TRACK);
  const legs = walking ? walkLegs(t, walkFrom) : stepping ? walkLegs(t, t < GRIP ? STEP_IN : GRIP) : { legL: 0.05, legR: -0.05 };
  out.push({
    id: 'kael_1', pos: kaelPos, facing: 1, ground: true,
    spec: mix(HERO_KAEL,
      kaelFace,
      pose as Partial<CharSpec>,
      legs,
      life(t, 0.3, 0.6)),
  });

  // the well shot is his alone: his father and mother stand where the next shots need them, and in this frame they
  // are an out-of-focus head at one edge and a cloth at the other, in front of the action. They are not drawn here.
  if (wellShot) return out;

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
      track(t, FATHER_TRACK),
      { armR: 0.35 + 1.15 * Math.max(0, strikeU(t)), armL: 0.3, bendR: 20 + 20 * Math.max(0, strikeU(t)) },
      { lean: 0.3 * ease((t - at(470)) / 0.9) },
      life(t, 1.1, 0.6)),
  });

  // the mother: needle and cloth in her hands, the look up on line 5, the wonder on line 6
  const motherFace = track(t, MOTHER_TRACK);
  const work = 0.5 + 0.5 * Math.sin(t * 2.4);
  out.push({
    id: 'mom_1', pos: MARKS.mother, facing: -1, ground: true, s: 1.06,
    spec: mix(MOTHER_SPEC,
      motherFace,
      { propR: 'needle', propL: 'cloth', armR: 0.55 + 0.06 * work, armL: 0.75 - 0.05 * work },
      life(t, 1.9, 0.6)),
  });

  return out;
}

// where the bucket is: on its mark until the hand closes on the handle, then hanging off the holding hand for the
// whole carry and set-down, and on its new mark from the frame it touches down. No frame jumps between the three.
export function bucketS1(t: number, actors: Actor[], cam: V3): V3 {
  const k = actors.find((a) => a.id === 'kael_1');
  if (!k || t < GRIP) return MARKS.bucketGround;
  if (t >= TOUCH) return MARKS.bucketDown;
  const h = handWorld(k, cam, 'R');
  return [h[0], h[1] - BUCKET_APEX, h[2]];
}

// the bucket's own motion: the rope lets go of the well the moment he takes the weight, it swings against his step
// once he is carrying it, and it settles for half a second after it touches down.
export function bucketStateS1(t: number): { sway: number; rope: number } {
  const carried = t >= GRIP && t < TOUCH;
  const stepping = (t > STEP_IN && t < GRIP) || (t > GRIP && t < LOWER);
  const swing = carried && stepping ? 0.055 * Math.sin((t - GRIP) * 2.1 * Math.PI - 1.1) : 0;
  const settle = t >= TOUCH ? 0.05 * Math.sin((t - TOUCH) * 24) * Math.exp(-(t - TOUCH) * 7) : 0;
  const rope = t < GRIP ? 1 : t < GRIP + 0.27 ? 1 - (t - GRIP) / 0.27 : 0;
  return { sway: swing + settle, rope };
}
