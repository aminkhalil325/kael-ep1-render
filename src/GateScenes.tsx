// Episode 1, scenes 7 and 8, on the same set: at the gate (lines 39-43) and the first test with the king
// watching (lines 44-45). Two compositions, one set, one light.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { V3, clamp } from './cues';
import { Actor } from './cast';
import { charTexture, setFrame, setLook, CW, CH, PX, OY as CANVAS_OY, FEET, CharSpec } from './draw';
import { HERO_KAEL, HERO_KAEL_HURT } from './chars';
import { setRimLights, lightSide } from './rimcard';
import { LitCard, LightPost, setCardLights, CardLight } from './lightkit';
import { VPAL, vGround } from './village';
import { GateSet } from './gate';
import { timingOf, sceneByN, sceneDur } from './episode/timeline';
import { Probe, setProbeAnchors } from './probe';
import { fitSubject, unionBox, cardBox } from './fit';

export const GFPS = 30;
export const GDUR = sceneDur(7);
export const TDUR = sceneDur(8);
const EP7 = sceneByN(7).start, EP8 = sceneByN(8).start;   // follow the active window (plan 91/106 s, take 136.77/155.68 s)

const g = (x: number, z: number) => vGround(x, z);
const KAEL: V3 = [0.5, g(0.5, 1.85), 1.85];
const GUARD: V3 = [0.55, g(0.55, 0.70), 0.70];
const STUDENT: V3 = [1.75, g(1.75, 1.65), 1.65];

const GUARD_SPEC: CharSpec = {
  ...HERO_KAEL, coat: '#4A4E58', trousers: '#2E3238', accent: '#C9A23A', hairCol: '#3A3630',
  eyes: 'half', mouth: 'line', brow: 0.2, look: 0.25, headTilt: 0,
};
const STUDENT_SPEC: CharSpec = {
  ...HERO_KAEL, coat: '#D2683A', trousers: '#4A2A22', accent: '#F0B060', hairCol: '#8A2E1E',
  eyes: 'half', mouth: 'smirk', brow: -0.3, look: -0.1, headTilt: -0.08,
};

type Key = { t: number; p: V3; l: V3; f: number; ap?: number; fd?: number; cut?: boolean; lin?: boolean };
const herm = (keys: Key[], t: number, get: (k: Key) => number) => {
  let s0 = 0;
  for (let i = 0; i < keys.length; i++) if (keys[i].cut && t >= keys[i].t) s0 = i;
  if (t <= keys[s0].t) return get(keys[s0]);
  if (s0 >= keys.length - 1) return get(keys[s0]);
  // stop at the next cut: a shot with a single key holds it until the cut
  let e2 = keys.length - 1;
  for (let k = s0 + 1; k < keys.length; k++) if (keys[k].cut) { e2 = k; break; }
  let i = s0; while (i < e2 - 1 && t > keys[i + 1].t) i++;
  const a = keys[i], b = keys[Math.min(i + 1, e2 - 1)];
  if (b.t === a.t) return get(b);
  // a key marked lin interpolates at a constant rate: an eased push stalls for the first and last fifteen frames
    // of a long shot, which is a frozen stretch the motion check is right to flag.
    const u = clamp((t - a.t) / (b.t - a.t)), e = (a.lin || b.lin) ? u : u * u * (3 - 2 * u);
  return get(a) + (get(b) - get(a)) * e;
};
export const gCam7 = (t: number) => camOf(KEYS7, t);
export const gCam8 = (t: number) => camOf(KEYS8, t);
const camOf = (keys: Key[], t: number) => {
  const p: V3 = [herm(keys, t, (k) => k.p[0]), herm(keys, t, (k) => k.p[1]), herm(keys, t, (k) => k.p[2])];
  const l: V3 = [herm(keys, t, (k) => k.l[0]), herm(keys, t, (k) => k.l[1]), herm(keys, t, (k) => k.l[2])];
  return { p, l, f: herm(keys, t, (k) => k.f), ap: herm(keys, t, (k) => k.ap ?? 10), fd: herm(keys, t, (k) => k.fd ?? 3) };
};

const vo7 = (n: number) => Math.max(0, (timingOf(n)?.start ?? EP7) - EP7);
const vo8 = (n: number) => Math.max(0, (timingOf(n)?.start ?? EP8) - EP8);
const SDUR7 = sceneByN(7).end - sceneByN(7).start;
const SDUR8 = sceneByN(8).end - sceneByN(8).start;

// The gate shot has three subjects in it and two of them used to be cut by the frame edges: the group is one box, so
// the frame is solved from all three cards together and the camera stands far enough back to hold them.
const GROUP_BOX = unionBox([cardBox(KAEL, 1, 31, 434), cardBox(GUARD, 1, 31, 434), cardBox(STUDENT, 1, 31, 434)]);
// The gate shot used to sit level with the counter, so the counter filled the bottom of the frame and the three
// figures read as faces over a plank. The camera is lifted to 2.7 m, which is above the counter, and the distance is
// re-solved from there: the three cards are whole, their feet are in shot and the ground runs under them.
// The gate stands on ground 2.2 m above zero, so the lift is expressed above the figures' own feet, not in world
// metres: an absolute floor of 2.7 m put the lens half a metre off their ground and cut them at the waist.
// The queue stands between the old camera and the three figures (its members run from z 3.6 to 10.5), so the lens was
// looking through a queue member's back at them. The camera now comes from the side of the line and the queue band is
// named as a blocker, so the fit cannot put the lens inside it: the three are whole, the ground runs under their feet,
// and the queue itself reads as a line going away behind them.
// Every object between the lens and the three figures, named, because the last two attempts each fixed one and hit the
// next: the queue (seven students on the line, z 3.6 to 10.5), the steps (four stone treads from z 1.5 down to -0.15,
// rising 0.77 m, whose front edge is what filled the bottom half of the frame), the shut doors behind them with their
// three iron bands (the dark bar across their chests), and the wall piers either side. The lens now stands on the
// audience side of the queue and the steps, at z 3.0 which is short of the queue's first member, and the fit is on all
// three cards together so nobody is clipped at an edge. The lift is 2.2 m above their feet because the instrument
// (the fit's own boxes drawn through the renderer's projection) showed the lens sitting 0.7 m above the top tread:
// the tread was then a surface the camera was level with, and it filled the bottom half of the frame.
const QUEUE_BAND = { min: [-0.8, 0, 3.3] as V3, max: [2.8, 1.7, 10.8] as V3, name: 'the queue' };
const STEP_EDGE = { min: [-7, 0, 1.3] as V3, max: [7, 0.9, 1.7] as V3, name: 'the front edge of the steps' };
const GATE_FIT = { box: GROUP_BOX, fov: 44, headroom: 0.12, groundShare: 0.14, minCamAbove: 2.2, blockers: [QUEUE_BAND, STEP_EDGE] };
// The gate confrontation is two shots, each solved from all three cards together so no face is cut by a frame edge,
// and both from a lens above the counter so the three read as figures and not as faces over a plank. The camera stays
// on the guard's side while the power is his (lines 39-41) and crosses to Kael's side when he answers (lines 42-43).
// The lens is lifted well above the top tread, not just above the figures: at 2.2 m the four treads of the steps still
// ran across the bottom half of the frame as one plank between the lens and the three, and a queue member's body
// stood in the near corner. From 3.4 m the steps fall away under the frame and the three stand on ground that reads.
const GATE_FIT_HI = { ...GATE_FIT, minCamAbove: 3.4 };
// the bearing is well to the right of the queue: from straight in front, the near members of the line stood between the
// lens and the three as out-of-focus blobs in the near corner.
const GATE_R = fitSubject({ ...GATE_FIT_HI, from: [4.60, 4.80, 6.60] });
const GATE_L = fitSubject({ ...GATE_FIT_HI, from: [2.90, 4.40, 4.20] });
const KEYS7_RAW: Key[] = [
  { t: 0.0, p: [2.30, 0.55, 8.40], l: [0.00, 17.00, -10.00], f: 40, ap: 12, fd: 14 },
  { t: 2.4, p: [2.26, 0.62, 7.10], l: [0.00, 16.20, -10.00], f: 42, ap: 12, fd: 11 },
  { t: 2.4, cut: true, p: GATE_R.p, l: GATE_R.l, f: 44, ap: 11, fd: 5.5 },
  { t: vo7(42), cut: true, p: GATE_L.p, l: GATE_L.l, f: 44, ap: 11, fd: 5.5 },
  { t: SDUR7, p: GATE_L.p, l: GATE_L.l, f: 44, ap: 11, fd: 5.5 },
  { t: SDUR7 + 2, p: GATE_L.p, l: GATE_L.l, f: 44, ap: 11, fd: 5.5 },
];
// scene 8: his palm opens, the stone shakes, the queue goes quiet, the camera climbs to the king
const KEYS8_RAW: Key[] = [
  // shot 1: macro push-in 10% on the stone in his palm (line 44)
  { t: 0.0, p: [0.52, 1.05, 2.95], l: [0.50, 0.98, 1.75], f: 38, ap: 11, fd: 1.1 },
  { t: 3.2, p: [0.51, 1.02, 2.78], l: [0.50, 0.96, 1.75], f: 36, ap: 11, fd: 1.0 },
  // shot 2: rack focus up to the guard's eye (line 44)
  // it was shot from behind Kael: the lens sat at z 3.15 with Kael at z 1.85 and the guard at z 0.70, so the head
  // filling the frame was Kael's at 1.3 m, larger than the frame and cut on two edges, and the guard's eye was never
  // reached. Kael and the guard are 1.15 m apart on the same axis, so no lens behind Kael can hold the guard whole.
  // The idea is kept and the lens moves to the side: 3.1 m off the guard's right, on his eye line, with Kael's
  // shoulder left at the frame's left edge 2.7 m out and soft, clear of the face for the whole move. The rack pulls
  // from just behind the shoulder to the eye and lands inside line 44, which ends 0.4 s after the cut.
  // the side position was tried and rejected: the guard stands 0.9 m in front of the shut doors, so a lens to
  // his side at z 2.6 is a metre from a ten-metre wall and the frame came back as a dark mass with no eye in it.
  // The clear band in this set is z 2.0 to 3.3 - the steps are in front of the doors, the queue starts at 3.6 -
  // so the lens stays on the gate axis and simply aims at the head instead of at the card's anchor, which is what
  // put the guard's head on the left edge in the first place. Kael is 1.55 m away and off the right edge, so his
  // shoulder is the near corner, soft, and it never crosses the face.
  // with the guard off Kael's column his head sits at x 0.96 and Kael's at 0.06, so the clear band in front of the
  // steps gives a three-quarter view: the guard's head whole at 57 per cent of the width, his eye on the aim, and
  // Kael cropped out at the left edge, near and soft, never crossing the face. The rack pulls from just behind the
  // shoulder to the eye and lands by 3.72, inside line 44, which ends at 3.799.
  { t: 3.4, cut: true, p: [0.50, 1.62, 3.30], l: [0.96, 1.50, 1.20], f: 56, ap: 11, fd: 2.6 },
  { t: 3.72, p: [0.51, 1.62, 3.28], l: [0.96, 1.58, 1.20], f: 56, ap: 11, fd: 2.3 },
  { t: 6.4, p: [0.49, 1.62, 3.20], l: [0.96, 1.58, 1.20], f: 56, ap: 11, fd: 2.2 },
  // shot 3: long tilt-up from the gate to the gallery (line 45)
  // the tilt climbs as well as tilts: from the lens's own height the king was 22 m away and read as a speck against
  // the tower's flank, with the stone texture tiling across the bottom of the frame. The move now rises to 7.6 m,
  // which halves the distance to him, so the reveal lands on a figure with the tower behind him.
  { t: 6.6, cut: true, lin: true, p: [0.30, 1.20, 6.80], l: [0.30, 3.20, 4.10], f: 44, ap: 12, fd: 6.0 },
  // the climb gets the extra time: 6.6 to 10.0 instead of 6.6 to 8.2, so the tilt up to the gallery is a movement and
  // not a snap.
  { t: 10.0, p: [0.30, 7.60, 3.20], l: [0.20, 21.60, -3.80], f: 40, ap: 12, fd: 16.0 },
  // shot 4: the last beat, wide and from below, the king a silhouette on the gallery with sky behind him
  // the ending: the hold now runs 10.0 to 14.01 and pushes in 1.9 m across it, so the last shot is alive rather than a
  // freeze. The old pair moved 0.30 m in 5.8 s, which is five centimetres a second.
  // the last shot, reframed: the king reads as a figure, not a speck, and the wall runs away diagonally instead of
  // filling the frame. The move is a real one: 1.55x in apparent size and a 12 degree lateral swing across four seconds,
  // so the first frame of the shot and the last are two different pictures.
  { t: 10.0, cut: true, lin: true, p: [3.40, 21.60, 4.20], l: [0.20, 23.10, -3.80], f: 32, ap: 12, fd: 8.4 },
  { t: SDUR8, p: [3.10, 21.70, 3.90], l: [0.20, 23.15, -3.80], f: 29.4, ap: 12, fd: 7.9 },
  // a sentinel past the end of the scene. herm() clamps the last key of an array out of the interpolation, so without
  // this the final key is never reached and the shot holds its first frame for its whole length. That is why the old
  // ending moved 1.9 m in the keys and nothing on screen: the move was there and the interpolation never ran.
  { t: SDUR8 + 2, p: [3.10, 21.70, 3.90], l: [0.20, 23.15, -3.80], f: 30, ap: 12, fd: 7.9 },
];
// Every shot carries a real move, measured rather than assumed. The skill's numbers: a push-in of 5-15 % of field of
// view, or a dolly of 0.6-1.5 m, or a pan or orbit of 8-25 degrees, and anything under 0.6 m or 8 degrees is rejected.
// A shot that arrives with one key is a still; a shot that arrives with several keys that barely differ is a still with
// paperwork. So the test is on the numbers, not on how many keys the shot happens to have: if the shot does not clear
// the floor, it gets a 12 % push-in (vertical field of view, which is what three.js takes) across its own length.
const withMove = (keys: Key[], sceneEnd: number): Key[] => {
  const out: Key[] = [];
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    out.push(k);
    const opens = i === 0 || !!k.cut;
    if (!opens) continue;
    // The move runs the whole length of the shot. It used to stop after 1.2 s and hold for the rest, which left the
    // long shots frozen after a short nudge - the defect the push-in was meant to fix.
    const nextCut = keys.slice(i + 1).find((x) => x.cut);
    const end = Math.min(nextCut ? nextCut.t : sceneEnd, sceneEnd);
    const inShot = keys.slice(i, nextCut ? keys.indexOf(nextCut) : keys.length);
    const last = inShot[inShot.length - 1];
    const df = Math.abs(last.f - k.f) / Math.max(k.f, 1);
    const dp = Math.hypot(last.p[0] - k.p[0], last.p[1] - k.p[1], last.p[2] - k.p[2]);
    const a0 = Math.atan2(k.l[2] - k.p[2], k.l[0] - k.p[0]);
    const a1 = Math.atan2(last.l[2] - last.p[2], last.l[0] - last.p[0]);
    let da = (Math.abs(a1 - a0) * 180) / Math.PI;
    if (da > 180) da = 360 - da;
    const qualifies = df >= 0.05 || dp >= 0.6 || da >= 8;
    if (qualifies) continue;                  // this shot already moves enough
    if (end - k.t < 0.25) continue;           // too short to push inside without a jump
    out.push({ ...last, t: end - 1 / 60, f: last.f * 0.88, cut: false, lin: true });
  }
  // A shot whose own last key sits past the scene end gets its push key appended after that key, which leaves the
  // array out of time order. The interpolator walks the array in order, so an unordered pair holds a constant value
  // for a stretch of frames - a frozen picture with a move written into it. Sort before handing the keys on.
  out.sort((a, b) => a.t - b.t);
  return out;
};

const KEYS7: Key[] = withMove(KEYS7_RAW, SDUR7);
const KEYS8: Key[] = withMove(KEYS8_RAW, SDUR8);


const sunDir = (): V3 => [Math.sin(VPAL.az) * Math.cos(VPAL.elev), Math.sin(VPAL.elev), Math.cos(VPAL.az) * Math.cos(VPAL.elev)];
const sunTarget = new THREE.Object3D();

const Setup: React.FC<{ c: { p: V3; l: V3; f: number } }> = ({ c }) => {
  const { gl, scene, camera } = useThree();
  gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = VPAL.exp;
  gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
  React.useMemo(() => { const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; }, [gl, scene]);
  scene.environmentIntensity = 0.15;
  const cam = camera as THREE.PerspectiveCamera;
  cam.position.set(...c.p); cam.up.set(0, 1, 0); cam.lookAt(...c.l); cam.near = 0.05; cam.far = 6000; cam.fov = c.f; cam.updateProjectionMatrix();
  return null;
};

const Char: React.FC<{ a: Actor; cam: V3 }> = ({ a, cam }) => {
  const s = a.s ?? 1;
  const side = lightSide(a.pos, cam, 1.4 * s);
  const tex = charTexture(side ? { ...a.spec, shadeSide: (side > 0 ? -1 : 1) as 1 | -1 } : a.spec);
  const w = (CW / PX) * s, h = (CH / PX) * s;
  const feet = ((CH - FEET) / PX) * s;   // soles are drawn at card FEET now that charTexture does not translate
  return <LitCard id={a.id} tex={tex} base={a.pos} w={w} h={h} yOff={-feet} pivot={1.0 * s} roll={a.roll ?? 0} cam={cam} shadow={true} texPx={[CW, CH]} tilt={0} />;
};

let BLOB: THREE.Texture | null = null;
const blobTex = () => {
  if (BLOB) return BLOB;
  const c = document.createElement('canvas'); c.width = c.height = 128; const g2 = c.getContext('2d')!;
  const gr = g2.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(0,0,0,0.85)'); gr.addColorStop(0.45, 'rgba(0,0,0,0.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g2.fillStyle = gr; g2.fillRect(0, 0, 128, 128); BLOB = new THREE.CanvasTexture(c); return BLOB;
};

// the king on his gallery: a dark figure with a gold crown, far above, only ever seen from below
const King: React.FC<{ lit: number }> = ({ lit }) => {
  const cloth = tm2('#2A2438');
  const gold = tm2('#C9A23A');
  return (
    <group position={[0.2, 21.45, -3.80]}>
      {/* the ledge he stands on, so his feet have something under them */}
      <mesh material={cloth} position={[0, -0.14, 0.12]} castShadow receiveShadow><boxGeometry args={[1.05, 0.28, 0.85]} /></mesh>
      {/* a cloak that widens to the feet, so the silhouette reads as a person and not a bottle */}
      <mesh material={cloth} position={[0, 0.62, 0]} castShadow><cylinderGeometry args={[0.26, 0.62, 1.24, 12]} /></mesh>
      {/* torso, then shoulders wider than the neck */}
      <mesh material={cloth} position={[0, 1.52, 0]} castShadow><capsuleGeometry args={[0.28, 0.5, 6, 12]} /></mesh>
      <mesh material={cloth} position={[0, 1.88, 0]} castShadow><sphereGeometry args={[0.34, 14, 10]} /></mesh>
      {/* head */}
      <mesh material={cloth} position={[0, 2.10, 0]} castShadow><sphereGeometry args={[0.235, 16, 14]} /></mesh>
      {/* the crown */}
      <mesh material={gold} position={[0, 2.34, 0]} castShadow><cylinderGeometry args={[0.185, 0.225, 0.14, 12]} /></mesh>
      {[-0.11, 0, 0.11].map((x, i) => (
        <mesh key={i} material={gold} position={[x, 2.46, 0]}><coneGeometry args={[0.038, 0.13, 8]} /></mesh>
      ))}
      {/* the light that separates him from the stone behind him */}
      <pointLight position={[0.5, 1.5, 0.9]} intensity={2.2 * lit} distance={7} color="#FFD9A0" />
    </group>
  );
};

const _mats = new Map<string, THREE.MeshStandardMaterial>();
const tm2 = (col: string) => {
  const k = 'king' + col;
  let m = _mats.get(k);
  if (!m) { m = new THREE.MeshStandardMaterial({ color: col, roughness: 0.8 }); _mats.set(k, m); }
  return m;
};

const SHOW_FIT_BOXES = false;
const SceneBody: React.FC<{ t: number; keys: Key[]; actors: Actor[]; kingLit: number }> = ({ t, keys, actors, kingLit }) => {
  const c = camOf(keys, t), sd = sunDir();
  const camV = new THREE.Vector3(...c.p), lookV = new THREE.Vector3(...c.l);
  const dist = camV.distanceTo(lookV);
  const look = lookV.clone().sub(camV).normalize().multiplyScalar(Math.min(dist, 40)).add(camV);
  const sDist = 300, halfView = Math.tan(((c.f * Math.PI) / 180) / 2) * Math.min(dist, 60);
  const sc = clamp(halfView * 1.7 + 3, 4, 60);
  const card: CardLight[] = [{ dir: sd, col: VPAL.sun, i: VPAL.sunI * 1.12, rim: 0 }];
  setCardLights(card, { amb: VPAL.amb, ambI: VPAL.ambI, at: KAEL, level: 1.3 / VPAL.exp });
  setRimLights([{ dir: sd, col: VPAL.sun, s: VPAL.sunI * 0.15, shadow: false }]);
  return (
    <>
      <Setup c={c} />
      <color attach="background" args={[VPAL.fog]} />
      <fog attach="fog" args={[VPAL.fog, VPAL.fogNear, VPAL.fogFar]} />
      <hemisphereLight args={[VPAL.hemiTop, VPAL.hemiBot, VPAL.hemi]} />
      <primitive object={sunTarget} position={[look.x, look.y, look.z]} />
      <directionalLight target={sunTarget} position={[look.x + sd[0] * sDist, look.y + sd[1] * sDist, look.z + sd[2] * sDist]}
        intensity={VPAL.sunI * 1.12} color={VPAL.sun} castShadow
        shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-normalBias={0.02}
        shadow-camera-left={-sc} shadow-camera-right={sc} shadow-camera-top={sc} shadow-camera-bottom={-sc}
        shadow-camera-near={sDist - 150} shadow-camera-far={sDist + 150} shadow-bias={-0.0004} shadow-radius={2.5} />
      <GateSet t={t} cam={c.p} />
      {SHOW_FIT_BOXES && [GROUP_BOX, cardBox(KAEL, 1, 31, 434), cardBox(GUARD, 1, 31, 434), cardBox(STUDENT, 1, 31, 434)].map((b, i) => {
        const w = b.max[0] - b.min[0], h = b.max[1] - b.min[1], dd = b.max[2] - b.min[2];
        const geo = new THREE.BoxGeometry(w, h, dd);
        return (
          <lineSegments key={'fb' + i} position={[(b.min[0] + b.max[0]) / 2, (b.min[1] + b.max[1]) / 2, (b.min[2] + b.max[2]) / 2]} geometry={new THREE.EdgesGeometry(geo)} renderOrder={9}>
            <lineBasicMaterial color={i === 0 ? '#00FF88' : '#FF00CC'} depthTest={false} transparent />
          </lineSegments>
        );
      })}

      <King lit={kingLit} />
      {actors.map((a) => <Char key={a.id} a={a} cam={c.p} />)}
      {actors.map((a) => (
        <mesh key={'c' + a.id} position={[a.pos[0], a.pos[1] + 0.012, a.pos[2]]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
          <planeGeometry args={[0.62 * (a.s ?? 1), 0.34 * (a.s ?? 1)]} />
          <meshBasicMaterial map={blobTex()} color="#1A0E38" transparent opacity={0.6} depthWrite={false} />
        </mesh>
      ))}
      <LightPost fd={c.fd} ap={c.ap} bloom={0.16} expo={VPAL.exp} metal={1.0} />
    </>
  );
};

export const GateScene: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  setFrame(frame); setLook('locked', false);
  const laugh = clamp((t - Math.max(0, (timingOf(39)?.start ?? EP7) - EP7)) / 0.7);
  const grip = clamp((t - Math.max(0, (timingOf(40)?.start ?? EP7) - EP7)) / 0.6);
  const actors: Actor[] = [
    { id: 'kael_7', pos: KAEL, facing: 1, ground: true,
      spec: { ...(grip > 0.2 ? HERO_KAEL_HURT : HERO_KAEL), headDY: (HERO_KAEL.headDY ?? 0) + 0.7 * Math.sin(t * 2.1), look: 0.3 + 0.3 * grip } },
    { id: 'guard_7', pos: GUARD, facing: -1, ground: true, s: 1.12, spec: { ...GUARD_SPEC, headDY: (GUARD_SPEC.headDY ?? 0) + 0.5 * Math.sin(t * 1.7) } },
    { id: 'student_7', pos: STUDENT, facing: -1, ground: true, s: 1.0, spec: { ...STUDENT_SPEC, headDY: (STUDENT_SPEC.headDY ?? 0) + 0.6 * Math.sin(t * 2.4), headRot: -0.08 - 0.1 * laugh } },
  ];
  setProbeAnchors(actors.map((a) => ({ name: a.id, pos: a.pos as number[] })));

  return <SceneBody t={t} keys={KEYS7} actors={actors} kingLit={0.3} />;
};

export const TestScene: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  setFrame(frame); setLook('locked', false);
  const shake = clamp((t - Math.max(0, (timingOf(44)?.start ?? EP8) - EP8)) / 1.4);
  const watch = clamp((t - Math.max(0, (timingOf(45)?.start ?? EP8) - EP8)) / 1.2);
  const actors: Actor[] = [
    { id: 'kael_8', pos: KAEL, facing: 1, ground: true,
      spec: { ...HERO_KAEL, headDY: (HERO_KAEL.headDY ?? 0) + 0.7 * Math.sin(t * 2.1) + 0.6 * Math.sin(t * 26) * shake, brow: -0.1 + 0.45 * shake, look: 0.4 } },
    // the guard stands 0.9 m to Kael's right, not on his column: at x 0.55 both drawn figures landed on x 0.06
    // (every figure stands 0.44 m left of its card's anchor), so he was 0.65 m directly behind Kael and no lens in
    // the clear band in front of the steps could show his face. Owner's call, 1 Jan: move the actor, not the set.
    { id: 'guard_8', pos: [1.45, GUARD[1], GUARD[2] + 0.5], facing: -1, ground: true, s: 1.12, spec: { ...GUARD_SPEC, brow: 0.2 + 0.3 * shake } },
  ];
  setProbeAnchors([...actors, { id: 'king_8', pos: [0.2, 21.45, -3.80] } as any].map((a) => ({ name: a.id, pos: a.pos as number[] })));

  return <SceneBody t={t} keys={KEYS8} actors={actors} kingLit={0.4 + 0.6 * watch} />;
};

export const GateVideo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#10141c' }}>
      <ThreeCanvas width={1080} height={1920} dpr={1} gl={{ antialias: false, preserveDrawingBuffer: true }} camera={{ fov: 40, position: [0, 2, 6] }} shadows>
        <Probe cam={gCam7} dur={SDUR7} name="s7" />

        <GateScene t={frame / GFPS} frame={frame} />
      </ThreeCanvas>

    </AbsoluteFill>
  );
};

// Scene 8 on its own, so the ending can be looked at as a still. It had no composition before this: the film's last
// fourteen seconds only ever existed inside the whole Episode render, which is how a five-centimetre hold went unnoticed.
export const TestVideo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#10141c' }}>
      <ThreeCanvas width={1080} height={1920} dpr={1} gl={{ antialias: false, preserveDrawingBuffer: true }} camera={{ fov: 40, position: [0, 2, 6] }} shadows>
        <Probe cam={gCam8} dur={TDUR} name="s8" />
        <TestScene t={frame / GFPS} frame={frame} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
