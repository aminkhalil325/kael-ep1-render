// Episode 1, scene 1, master cut: the shots his document asks for (lines 1-7).
//   shot 1  push-in 10% on the drawing of the academy gate in his mother's hands (line 1)
//   shot 2  cut to the village, tracking beside Kael from the well toward the workshop (lines 3-4)
//   shot 3  cut to him lifting the bucket off the well and setting it down (line 4)
//   shot 4  cut to a close-up of his mother and the paper (lines 5-6)
//   shot 5  rack focus off the paper to Kael's face (line 7)
// The older one-move version stays in VillageScene.tsx as the fallback cut, untouched: its 200 rendered frames are
// still valid for it. This file is the cut that matches the document.
import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { V3, clamp } from './cues';
import { Actor } from './cast';
import { charTexture, setFrame, setLook, CW, CH, PX, OY as CANVAS_OY, FEET, CharSpec } from './draw';
import { HERO_KAEL } from './chars';
import { setRimLights, lightSide } from './rimcard';
import { LitCard, LightPost, setCardLights, CardLight } from './lightkit';
import { VPAL, vGround, VSky, VLand, VGrass, Dust, LensProps, FarHills, FarRoofs, Smoke, MudHouse, Well, Workshop, Barrels, Awning, Pots, ClothLine } from './village';
import { timingOf, sceneByN, sceneDur } from './episode/timeline';
import { Probe, setProbeAnchors } from './probe';
import { castLookOf } from './lookmotion';
import { fitSubject, cardBox } from './fit';
import { FitBoxes } from './fitboxes';

export const VBFPS = 30;
export const VBDUR = sceneDur(1);
const vo = (n: number) => timingOf(n)?.start ?? 0;
const SDUR = sceneByN(1).end - sceneByN(1).start;   // follows whichever window is active

const KAEL: V3 = [1.35, vGround(1.35, -1.2), -1.2];
const MOTHER: V3 = [2.55, vGround(2.55, -3.4), -3.4];
// the drawing sits in her left hand, not 1.8 m away in mid-air: a held prop has to touch the hand holding it
// the drawing is a free-standing prop placed for the opening insert. Putting it in her hand needs shot 1 re-blocked
// against the hand position (the first attempt rendered an empty frame), so it stays here until that pass.
const PAPER: V3 = [2.30, 1.16, -3.18];
const WELL: V3 = [3.3, vGround(3.3, -4.2), -4.2];
const KAEL_WELL: V3 = [2.75, vGround(2.75, -3.75), -3.75];
const KAEL_ROCK: V3 = [-1.05, vGround(-1.05, -5.2), -5.2];
const DAD: V3 = [0.62, vGround(0.62, -5.45), -5.45];
// Her own place, inside the house: the room is built far from the lane so nothing of the village leaks into her shot.
// She is seated: the rig has no seated pose, so the card is dropped 0.45 m and a low bench in front of her hides the
// join. The bench is what makes it read as sitting rather than as a short woman standing in a doorway.
const ROOM: V3 = [40, 0, 40];
const MOM_IN: V3 = [ROOM[0] - 0.1, ROOM[1], ROOM[2] - 1.02];
const BENCH_AT: V3 = [ROOM[0] - 0.1, ROOM[1] + 0.21, ROOM[2] - 0.55];
const PAPER_IN: V3 = [ROOM[0] - 0.05, ROOM[1] + 0.56, ROOM[2] - 0.86];
const FATHER_SPEC: CharSpec = {
  ...HERO_KAEL, coat: '#7A6A52', trousers: '#3A3228', accent: '#8E7A5A', hairCol: '#6A6258',
  eyes: 'half', mouth: 'line', brow: 0.12, look: 0.25, headTilt: -0.03,
};
// one strike: a slow wind-up from the shoulder, a fast fall, a hold. wrist follows after the head lands.
const strike = (t: number) => {
  const c = 1.15, u = (t % c) / c;
  if (u < 0.62) return -0.55 * (u / 0.62);
  if (u < 0.74) return -0.55 + 1.75 * ((u - 0.62) / 0.12);
  return 1.2 - 0.05 * ((u - 0.74) / 0.26);
};

export const MOTHER_SPEC: CharSpec = {
  ...HERO_KAEL, coat: '#6E5A78', trousers: '#3E3448', accent: '#C9A23A', scarf: '#B9834E', hairCol: '#4A3A2A',
  eyes: 'arc', mouth: 'line', brow: -0.1, look: 0.15,
};

// the drawing: a child's-eye view of the academy gate on old paper, done in ink
const drawingTex = () => {
  const W = 420, H = 560;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d')!;
  g.fillStyle = '#E6D8B8'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 1400; i++) {
    g.fillStyle = `rgba(120,96,64,${0.02 + Math.random() * 0.05})`;
    g.fillRect(Math.random() * W, Math.random() * H, 2 + Math.random() * 5, 1 + Math.random() * 2);
  }
  g.strokeStyle = '#3A2A1E'; g.lineWidth = 6; g.lineCap = 'round';
  // the gate: two piers and an arch
  g.beginPath(); g.moveTo(120, 400); g.lineTo(120, 210); g.quadraticCurveTo(210, 120, 300, 210); g.lineTo(300, 400); g.stroke();
  g.beginPath(); g.moveTo(150, 400); g.lineTo(150, 235); g.quadraticCurveTo(210, 168, 270, 235); g.lineTo(270, 400); g.stroke();
  // three towers above, as a child would draw them
  [[150, 120, 26], [210, 96, 30], [270, 120, 26]].forEach(([x, y, r]) => {
    g.beginPath(); g.rect(x - r / 2, y - 70, r, 70); g.stroke();
    g.beginPath(); g.moveTo(x - r / 2 - 6, y - 70); g.lineTo(x, y - 96); g.lineTo(x + r / 2 + 6, y - 70); g.stroke();
  });
  // ground line and a few stars
  g.beginPath(); g.moveTo(60, 400); g.lineTo(360, 400); g.stroke();
  for (let i = 0; i < 9; i++) {
    const x = 70 + Math.random() * 280, y = 40 + Math.random() * 60;
    g.beginPath(); g.moveTo(x - 6, y); g.lineTo(x + 6, y); g.moveTo(x, y - 6); g.lineTo(x, y + 6); g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};

// the paper in her hands, tilted toward the camera
const Paper: React.FC<{ p: V3 }> = ({ p }) => {
  const tex = useMemo(() => drawingTex(), []);
  const m = useMemo(() => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95, side: THREE.DoubleSide }), [tex]);
  return (
    <group position={p} rotation={[-0.32, -0.42, 0.04]}>
      <mesh material={m} castShadow receiveShadow><planeGeometry args={[0.30, 0.40]} /></mesh>
    </group>
  );
};

// Her room: three walls, a floor, a doorway with the morning standing in it, and the low bench she sits behind.
const Room: React.FC = () => {
  const wall = useMemo(() => new THREE.MeshStandardMaterial({ color: '#8A6A48', roughness: 1 }), []);
  const floor = useMemo(() => new THREE.MeshStandardMaterial({ color: '#6A4E34', roughness: 1 }), []);
  const bench = useMemo(() => new THREE.MeshStandardMaterial({ color: '#7A5A3A', roughness: 0.95 }), []);
  const wood = useMemo(() => new THREE.MeshStandardMaterial({ color: '#8B6640', roughness: 0.9 }), []);
  const clay = useMemo(() => new THREE.MeshStandardMaterial({ color: '#9C6B47', roughness: 0.85 }), []);
  const cloth = useMemo(() => new THREE.MeshStandardMaterial({ color: '#5A3F2E', roughness: 1 }), []);
  return (
    <group position={ROOM}>
      <mesh material={floor} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[6, 6]} /></mesh>
      <mesh material={wall} position={[0, 1.5, -3]} receiveShadow><planeGeometry args={[6, 3]} /></mesh>
      <mesh material={wall} position={[-3, 1.5, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[6, 3]} /></mesh>
      <mesh material={wall} position={[3, 1.5, 0]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[6, 3]} /></mesh>
      {/* the doorway: the morning outside, standing in for the lane we are not showing */}
      <mesh position={[2.98, 1.05, 0.6]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[1.15, 2.1]} />
        <meshBasicMaterial color="#FFE7BE" />
      </mesh>
      {/* a window slit in the back wall and a shelf: two depth cues, so the room is not a flat ochre void */}
      <mesh position={[-0.72, 1.52, -2.97]}>
        <planeGeometry args={[0.78, 1.18]} />
        <meshBasicMaterial color="#FFE7BE" />
      </mesh>
      <mesh material={bench} position={[-1.15, 1.06, -2.88]} castShadow>
        <boxGeometry args={[1.25, 0.06, 0.26]} />
      </mesh>
      {/* no bench is modelled here: hers is drawn into her card, at her hips, so it cannot be occluded from underneath */}
      {/* the room has to be lived in, not a bare box: everything here sits behind her mark (z below -1.6), so nothing
          can come between the lens and her in either of her two shots, and it is all boxes and cylinders, no assets */}
      <mesh material={cloth} position={[0.55, 1.42, -2.94]} rotation={[0, 0, 0.03]} castShadow>
        <planeGeometry args={[0.86, 1.32]} />
      </mesh>
      <mesh material={wood} position={[1.72, 1.34, -2.92]} castShadow>
        <boxGeometry args={[0.5, 0.05, 0.2]} />
      </mesh>
      <mesh material={clay} position={[1.58, 1.45, -2.92]} castShadow>
        <cylinderGeometry args={[0.07, 0.055, 0.17, 12]} />
      </mesh>
      <mesh material={clay} position={[1.86, 1.43, -2.92]} castShadow>
        <cylinderGeometry args={[0.055, 0.045, 0.13, 12]} />
      </mesh>
      {/* the shelf by the window, carrying three jars */}
      <mesh material={clay} position={[-1.58, 1.16, -2.88]} castShadow>
        <cylinderGeometry args={[0.06, 0.05, 0.13, 12]} />
      </mesh>
      <mesh material={clay} position={[-1.14, 1.19, -2.88]} castShadow>
        <cylinderGeometry args={[0.05, 0.045, 0.19, 12]} />
      </mesh>
      <mesh material={clay} position={[-0.72, 1.14, -2.88]} castShadow>
        <cylinderGeometry args={[0.075, 0.06, 0.1, 12]} />
      </mesh>
      {/* the chest against the back wall, and a bowl on it */}
      <mesh material={wood} position={[1.12, 0.19, -2.35]} castShadow receiveShadow>
        <boxGeometry args={[0.78, 0.38, 0.46]} />
      </mesh>
      <mesh material={clay} position={[1.12, 0.44, -2.35]} castShadow>
        <cylinderGeometry args={[0.14, 0.09, 0.11, 14]} />
      </mesh>
      {/* the water jar by the doorway, a rolled mat and a low stool */}
      <mesh material={clay} position={[2.34, 0.23, -1.95]} castShadow receiveShadow>
        <cylinderGeometry args={[0.14, 0.19, 0.46, 14]} />
      </mesh>
      {/* the rolled mat was here and read as a log floating a hand's width off the floor: taken out rather than
          dressed with a second wrong shadow. The room keeps the chest, the jars, the shelf, the water jar and the stool. */}
      <mesh material={wood} position={[0.34, 0.22, -1.95]} castShadow receiveShadow>
        <boxGeometry args={[0.34, 0.44, 0.3]} />
      </mesh>
      <mesh material={cloth} position={[0.34, 0.46, -1.95]} castShadow>
        <boxGeometry args={[0.36, 0.03, 0.32]} />
      </mesh>
    </group>
  );
};

// the well bucket: a wooden pail with an iron rim and a standing handle arc. The handle's top is where the hand
// holds it, so the whole pail turns about that point when it swings, and the well rope lets go of it on the grip.
const Bucket: React.FC<{ p: V3; sway: number; rope: number }> = ({ p, sway, rope }) => {
  const iron = useMemo(() => new THREE.MeshStandardMaterial({ color: '#4A4A50', roughness: 0.6, metalness: 0.4 }), []);
  const wood = useMemo(() => new THREE.MeshStandardMaterial({ color: '#7A5A3A', roughness: 0.9 }), []);
  const ropeM = useMemo(() => new THREE.MeshStandardMaterial({ color: '#C9B08A', roughness: 1 }), []);
  const h = 0.9 * rope;
  return (
    <group position={p}>
      <group position={[0, 0.43, 0]} rotation={[0, 0, sway]}>
        <group position={[0, -0.43, 0]}>
          <mesh material={wood} position={[0, 0.15, 0]} castShadow receiveShadow><cylinderGeometry args={[0.14, 0.11, 0.28, 12]} /></mesh>
          <mesh material={iron} position={[0, 0.29, 0]}><torusGeometry args={[0.14, 0.012, 6, 14]} /></mesh>
          <mesh material={iron} position={[0, 0.29, 0]}><torusGeometry args={[0.14, 0.013, 6, 14, Math.PI]} /></mesh>
          {rope > 0.02 && <mesh material={ropeM} position={[0, 0.30 + h / 2, 0]}><cylinderGeometry args={[0.008, 0.008, h, 6]} /></mesh>}
        </group>
      </group>
    </group>
  );
};

// the short hammer, swung from the shoulder with the wrist following through
const Hammer: React.FC<{ p: V3; yaw: number; swing: number }> = ({ p, yaw, swing }) => {
  const iron = useMemo(() => new THREE.MeshStandardMaterial({ color: '#4A4A50', roughness: 0.5, metalness: 0.7 }), []);
  const wood = useMemo(() => new THREE.MeshStandardMaterial({ color: '#8A6A44', roughness: 0.9 }), []);
  return (
    <group position={p} rotation={[0, yaw, 0]}>
      <group rotation={[swing, 0, 0]}>
        <mesh material={wood} position={[0, 0.22, 0]} castShadow><cylinderGeometry args={[0.022, 0.026, 0.44, 8]} /></mesh>
        <mesh material={iron} position={[0, 0.46, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><boxGeometry args={[0.09, 0.09, 0.2]} /></mesh>
      </group>
    </group>
  );
};

// the block of rock he is working on, half dressed, with chips round its foot
const RockBlock: React.FC<{ p: V3; yaw: number }> = ({ p, yaw }) => {
  const stone = useMemo(() => new THREE.MeshStandardMaterial({ color: '#B3A493', roughness: 0.92 }), []);
  const chip = useMemo(() => new THREE.MeshStandardMaterial({ color: '#A8998A', roughness: 0.95 }), []);
  return (
    <group position={p} rotation={[0, yaw, 0]}>
      <mesh material={stone} position={[0, 0.34, 0]} rotation={[0, 0.3, 0]} castShadow receiveShadow><boxGeometry args={[0.82, 0.66, 0.7]} /></mesh>
      {[[-0.5, 0.05, 0.2], [0.46, 0.04, -0.16], [0.1, 0.03, 0.44], [-0.3, 0.03, -0.4]].map(([x, y, z], i) => (
        <mesh key={i} material={chip} position={[x, y, z]} rotation={[i, i * 0.7, 0]} castShadow><dodecahedronGeometry args={[0.07, 0]} /></mesh>
      ))}
    </group>
  );
};

// ---------------------------------------------------------------- the village as scene 1's master cut lays it out
// The one difference from the locked set: the workshop stands beside the well, as his text has it ("two steps from the
// well to the workshop"), instead of twelve metres down the lane. Village keeps the original set untouched.
export const VillageSetB: React.FC<{ t: number; cam: V3 }> = ({ t, cam }) => (
  <>
    <VSky t={t} cam={cam} />
    <VLand />
    <VGrass />
    <Dust t={t} />
    <LensProps t={t} />
    <FarHills />
    <FarRoofs t={t} />
    <Smoke t={t} />
    <MudHouse p={[-5.2, 0, 1.0]} yaw={Math.PI / 2 - 0.08} w={5.0} d={3.6} h={3.0} ladder tint="#A9744A" doorCol="#23406E" />
    <MudHouse p={[5.3, 0, -1.0]} yaw={-Math.PI / 2 + 0.1} w={5.6} d={3.8} h= {3.3} tint="#C79A68" doorCol="#23406E" />
    <MudHouse p={[-5.4, 0, -8.5]} yaw={Math.PI / 2 - 0.12} w={4.6} d={3.4} h={2.8} tint="#F0E3CD" doorCol="#23406E" />
    <MudHouse p={[5.6, 0, -10.5]} yaw={-Math.PI / 2 + 0.06} w={5.0} d={3.6} h={3.2} door={false} tint="#B07E52" />
    <MudHouse p={[-5.6, 0, -17.5]} yaw={Math.PI / 2 + 0.1} w={4.4} d={3.2} h={2.6} tint="#CE9E70" />
    <MudHouse p={[5.4, 0, -20.0]} yaw={-Math.PI / 2 - 0.08} w={4.8} d={3.4} h={3.0} tint="#B8875A" />
    <Well p={[3.3, vGround(3.3, -4.2), -4.2]} t={t} />
    {/* the workshop, now beside the well */}
    <Workshop p={[0.15, vGround(0.15, -5.7), -5.7]} yaw={1.30} />
    <RockBlock p={[-0.35, vGround(-0.35, -5.15), -5.15]} yaw={0.35} />
    <Barrels p={[-2.6, vGround(-2.6, -11.2), -11.2]} />
    <Awning p={[-3.05, vGround(-3.05, -7.2), -7.2]} />
    <Pots p={[-3.9, vGround(-3.9, -9.4), -9.4]} />
    <ClothLine p={[-4.4, 0, -6.4]} t={t} />
  </>
);

// CONVENTION (FILM_CRAFT §3): `f` is the VERTICAL field of view in degrees, in a 1080x1920 frame, because that is what
// three.js takes. Every other angle in the docs is derived from it once, here. `p` is the lens, `l` the aim point, both
// in metres. A key marked `cut: true` starts a new shot; the camera does not interpolate across it.
type Key = { t: number; p: V3; l: V3; f: number; ap?: number; fd?: number; cut?: boolean; lin?: boolean };
// The bucket action sits on line 4: grip on frame 396, set-down on 462, release on 466 (the cast table's beats).
// The well shot holds past the release and the workshop shot cuts in before his father's lean starts on frame 470,
// so the cut is measured from the line the action sits on and moves with the take.
const BUCKET_CUT = vo(4) + 3.75;
const IN0 = vo(5) + 0.9;   // first frame of her interior shot

// A card is a 448 px wide billboard whose drawing is centred at card x=128, not at the card's centre 224, and whose
// head sits at a known row. An aim written as a round number therefore points at the card's empty right margin and
// leaves the figure at the frame edge. These two helpers put the aim on the drawing: its head centre, and its feet.
const CARD_HEAD_ROW = 250;   // measured on the drawn card at 2x: head centre, logical row
const CARD_FOOT_X = 128;     // card x of the body centre line
const cardPoint = (pos: V3, s: number, cam: V3, row: number): V3 => {
  const yaw = Math.atan2(cam[0] - pos[0], cam[2] - pos[2]);
  const right: V3 = [Math.cos(yaw), 0, -Math.sin(yaw)];
  const off = ((CARD_FOOT_X - CW / 2) / PX) * s;
  // The card's bottom edge sits `feet` BELOW the base (that is how a standing card plants its soles on the ground),
  // so a card row maps to base - feet + (CH - row)/PX*s. Without the feet term every derived aim sat 0.69 m too high
  // and the shot came out as a portrait of the wall above her head.
  const feet = ((CH - FEET) / PX) * s;
  return [pos[0] + right[0] * off, pos[1] - feet + ((CH - row) / PX) * s, pos[2] + right[2] * off];
};

// Her two shots are composed from the drawing, not by hand: the aim is the midpoint between the top of her head and
// the bench she sits on, and the distance is whatever fits that span in the frame with a margin. Change the pose, the
// scale or the ground and the shot follows; nothing here is a number that has to be re-tuned.
const HER_S = 1.06;
const HER_TOP_ROW = 96;      // topmost ink of the seated card, logical row
const HER_SUPPORT_ROW = 432; // its support row: the sole line, where the bench legs end
const fitHer = (from: V3, fov: number): { p: V3; l: V3 } => {
  // now the general helper, with her drawing as the box: same 85% fill the hand-solved version reached, but derived
  // from the card rather than from a margin constant, and with the ground under the bench held in frame.
  const q = fitSubject({
    box: cardBox(MOM_IN, HER_S, HER_TOP_ROW, HER_SUPPORT_ROW, { CW, CH, PX, FEET, CARD_X: CARD_FOOT_X }),
    fov, from, headroom: 0.075, groundShare: 0.075,
  });
  return { p: q.p, l: q.l };
};

const KEYS_RAW: Key[] = [
  // shot 1: push-in 10% on the drawing (line 1)
  { t: 0.0, p: [2.02, 1.26, -2.62], l: [2.30, 1.16, -3.18], f: 44, ap: 9, fd: 0.9 },
  { t: vo(2), p: [2.14, 1.22, -2.78], l: [2.30, 1.16, -3.18], f: 42, ap: 9, fd: 0.8 },
  // shot 2: cut to a wide of the lane, him small in it (line 2: he was still far from it)
  // hand-placed: 6.7 m out instead of 12, so the two of them are a third of the frame instead of a sixth, and low
  // enough that the empty road in front of them is out of the picture.
  // 4.3 m, not 6.7: at 6.7 the two of them were a sixth of the frame with the road doing nothing under them.
  // the lane then had Kael's head on the right edge (frame 150: a 470 px face, cut). measured off that still:
  // 3.5 m deep, half a metre right of the aim axis, so the lens steps back 1.2 m and 0.25 m to its own right -
  // he lands at half the half-width with a 350 px face, which is the wide this shot was meant to be, and the
  // villager on the left stays whole.
  { t: vo(2), cut: true, p: [0.88, 1.39, 3.01], l: [1.25, 1.15, -2.48], f: 46, ap: 9, fd: 4.3 },
  // shot 3: cut to the village, tracking with him from the well toward the workshop (line 3)
  { t: vo(3), cut: true, p: [0.60, 1.50, 6.00], l: [1.20, 1.20, -2.00], f: 52, ap: 9, fd: 6.0 },
  { t: vo(4), p: [0.35, 1.36, 2.40], l: [1.35, 1.15, -1.40], f: 50, ap: 11, fd: 3.2 },
  // shot 3: cut to him lifting the bucket off the well and setting it down (line 4).
  // One frame for the whole beat: Kael, the bucket and the spot it lands on all stay inside it, so the grip,
  // the carry and the set-down are one action rather than three crops. The camera leads the move slightly
  // instead of chasing the bucket, and the aim sits high enough to keep his head in frame throughout.
  { t: vo(4), cut: true, p: [2.30, 1.85, 0.30], l: [2.35, 0.85, -3.00], f: 52, ap: 11, fd: 3.4 },
  // the frame holds dead still through the reach and the grip (grip is frame 396) and only starts to travel once the
  // hand has closed on the handle, so the grip reads before any camera motion does. Then one slow lateral track.
  { t: vo(4) + 1.63, p: [1.95, 1.90, 0.75], l: [1.95, 0.85, -3.00], f: 52, ap: 11, fd: 3.6 },
  { t: BUCKET_CUT, p: [1.95, 1.90, 0.75], l: [1.95, 0.85, -3.00], f: 52, ap: 11, fd: 3.6 },
  // shot 4: cut to the workshop: his father strikes and holds his lean, Kael pushes the rock (line 4).
  // The camera sits off the workshop post that was eating the left third; his father is the look target, so he
  // is centred in the frame and the shed reads behind him.
  { t: BUCKET_CUT, cut: true, p: [-2.35, 1.42, -6.75], l: [0.62, 1.05, -5.45], f: 42, ap: 11, fd: 3.4 },
  { t: vo(5) + 0.9, p: [-2.05, 1.34, -6.35], l: [0.60, 1.00, -5.42], f: 40, ap: 11, fd: 3.0 },
  // shot 5: cut to her own place, inside the house, seated and mending (line 5). Not the doorway: the lane is where
  // Kael and his father are, and the document's own principle gives each character their own place.
  // literal: 6.6 m out at her chest, from the fit's own line, because the fit sat inside her card
  // her mark is (39.90, 38.98): 3.9 m out at her chest, so the whole figure is in frame with air above her head
  // 8.8 m out: at 3.9 m her card (2.4 m wide) was wider than the frame and her head went off the top
  { t: IN0, cut: true, p: [31.10, 1.40, 38.98], l: [39.90, 1.15, 38.98], f: 46, ap: 9, fd: 8.8 },
  // shot 6: her face as she tells him about the shining city (line 6)
  // literal, 4.3 m out at her chest: the fitHer sat 2.7 m from her and cut her head at the top of the frame. Frame 475
  // is in this shot, not in the one before it: the map's shot boundaries and the keys' cuts disagree by one shot here.
  { t: vo(6), cut: true, p: [35.60, 1.30, 38.98], l: [39.90, 1.10, 38.98], f: 42, ap: 9, fd: 4.3 },
  // shot 7: the cut back to him: he listened, he never saw (line 7). The rack used to cross a room; now it crosses a cut.
  // shot 7: rack focus off the paper to Kael's face (line 7)
  // shot 7: the rack off the paper to his face. He is at the rock by now, not at his starting mark, so the lens aims
  // at where he actually stands: these keys used to point at an empty patch of lane and the last three seconds of
  // the scene rendered as bare desert.
  // shot 7: rack focus off her and onto his face (line 7)
  // shot 7: the doorway's own timber crossed his eyes for the whole shot, so the lens sits 8 cm lower: the beam is
  // close to the camera, so it rises in frame far faster than his face falls, and it now clears above his head.
  // the aim sat on his card's anchor, not on the figure: the drawn body stands 0.44 m left of that anchor, so
  // at frame 570 his head was 0.6 of a half-width off the left edge and half of it was outside the frame.
  // the aim moves onto the head itself (x -1.49, the figure's column) and the last key stops 0.2 m shorter so
  // the head does not grow past half the frame width before the scene ends.
  { t: vo(7), cut: true, p: [0.42, 1.41, -2.89], l: [-1.49, 1.36, -5.20], f: 44, ap: 11, fd: 2.7 },
  { t: vo(7) + 3.4, p: [0.45, 1.41, -2.74], l: [-1.49, 1.36, -5.20], f: 42, ap: 11, fd: 2.9 },
  { t: SDUR, p: [0.54, 1.41, -2.75], l: [-1.49, 1.36, -5.20], f: 39, ap: 11, fd: 3.1 },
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

const KEYS: Key[] = withMove(KEYS_RAW, SDUR);
const segStart = (t: number) => { let s = 0; for (let i = 0; i < KEYS.length; i++) if (KEYS[i].cut && t >= KEYS[i].t) s = i; return s; };
const herm = (t: number, get: (k: Key) => number) => {
  const s0 = segStart(t);
  if (t <= KEYS[s0].t) return get(KEYS[s0]);
  if (s0 >= KEYS.length - 1) return get(KEYS[s0]);
  // stop at the next cut: a shot with a single key must hold that key until the cut, not
  // interpolate into the next shot's first key (that bug flew the camera 60 m across the desert)
  let e2 = KEYS.length - 1;
  for (let k = s0 + 1; k < KEYS.length; k++) if (KEYS[k].cut) { e2 = k; break; }
  let i = s0; while (i < e2 - 1 && t > KEYS[i + 1].t) i++;
  const a = KEYS[i], b = KEYS[Math.min(i + 1, e2 - 1)];
  if (b.t === a.t) return get(b);
  // a key marked lin interpolates at a constant rate: an eased push stalls for the first and last fifteen frames
    // of a long shot, which is a frozen stretch the motion check is right to flag.
    const u = clamp((t - a.t) / (b.t - a.t)), e = (a.lin || b.lin) ? u : u * u * (3 - 2 * u);
  return get(a) + (get(b) - get(a)) * e;
};
export const vbCam = (t: number) => {
  const p: V3 = [herm(t, (k) => k.p[0]), herm(t, (k) => k.p[1]), herm(t, (k) => k.p[2])];
  const l: V3 = [herm(t, (k) => k.l[0]), herm(t, (k) => k.l[1]), herm(t, (k) => k.l[2])];
  return { p, l, f: herm(t, (k) => k.f), ap: herm(t, (k) => k.ap ?? 10), fd: herm(t, (k) => k.fd ?? 3) };
};

const sunDir = (): V3 => [Math.sin(VPAL.az) * Math.cos(VPAL.elev), Math.sin(VPAL.elev), Math.cos(VPAL.az) * Math.cos(VPAL.elev)];
const sunTarget = new THREE.Object3D();

const Setup: React.FC<{ t: number }> = ({ t }) => {
  const { gl, scene, camera } = useThree();
  gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = VPAL.exp;
  gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
  React.useMemo(() => { const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; }, [gl, scene]);
  scene.environmentIntensity = 0.15;
  const c = vbCam(t), cam = camera as THREE.PerspectiveCamera;
  cam.position.set(...c.p); cam.up.set(0, 1, 0); cam.lookAt(...c.l); cam.near = 0.05; cam.far = 6000; cam.fov = c.f; cam.updateProjectionMatrix();
  console.log('LIVEVIL t=' + t.toFixed(2) + ' p=' + c.p.map((v) => v.toFixed(2)).join(',') + ' l=' + c.l.map((v) => v.toFixed(2)).join(',') + ' f=' + c.f.toFixed(1));
  return null;
};

const Char: React.FC<{ a: Actor; cam: V3 }> = ({ a, cam }) => {
  const s = a.s ?? 1;
  const side = lightSide(a.pos, cam, 1.4 * s);
  const tex = charTexture(side ? { ...a.spec, shadeSide: (side > 0 ? -1 : 1) as 1 | -1 } : a.spec);
  const w = (CW / PX) * s, h = (CH / PX) * s;
  // One support row for every card: FEET (432), which the standing art's lowest ink (434.5) confirms. The seated card
  // used to hang 65 px below it because its block counted bodyY twice; that is fixed in draw.ts, so there is no
  // special case here any more.
  const ground = FEET;
  const feet = ((CH - ground) / PX) * s;   // soles are drawn at card FEET now that charTexture does not translate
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

export type SceneCast = (t: number, cam: V3) => Actor[];
export type BucketAt = (t: number, actors: Actor[], cam: V3) => V3;

export const VillageSceneB: React.FC<{ t: number; frame: number; cast?: SceneCast; bucketAt?: BucketAt; bucketState?: (t: number) => { sway: number; rope: number } }> = ({ t, frame, cast, bucketAt, bucketState }) => {
  setFrame(frame);
  setLook('locked', false);
  const c = vbCam(t), sd = sunDir();
  const camV = new THREE.Vector3(...c.p), lookV = new THREE.Vector3(...c.l);
  const dist = camV.distanceTo(lookV);
  const look = lookV.clone().sub(camV).normalize().multiplyScalar(Math.min(dist, 40)).add(camV);
  const sDist = 300, halfView = Math.tan(((c.f * Math.PI) / 180) / 2) * Math.min(dist, 60);
  const sc = clamp(halfView * 1.7 + 3, 4, 60);
  // He used to leave the well at vo(4)+0.85, three seconds before the camera did, so the bucket shot filmed an empty
  // lane with half of him hanging off the left edge (frame 355): measured, he was 30 degrees left of that axis, outside
  // a 15.3 degree half-frame. He now stays at the well until the bucket shot ends and is at the rock from the cut on,
  // which is what the next shot's own note says he is.
  const atRock = t >= BUCKET_CUT;
  const atWell = t >= vo(4) && t < BUCKET_CUT;
  // [EST] the empty establishing head: the lane is on screen with nobody in it for 0.35 s before he walks in from
  // behind the well. A new place gets its own image before anyone uses it, and this one costs 11 frames of nothing.
  const EST = vo(2) + 0.35;
  const walkingIn = t >= vo(2) && t < vo(3);
  const walkFrom: V3 = [2.55, vGround(2.55, -4.0), -4.0];
  const walkU = walkingIn ? Math.min(1, Math.max(0, (t - EST) / Math.max(0.001, vo(3) - EST))) : 1;
  const walkPos: V3 = [
    walkFrom[0] + (KAEL[0] - walkFrom[0]) * walkU,
    vGround(walkFrom[0] + (KAEL[0] - walkFrom[0]) * walkU, walkFrom[2] + (KAEL[2] - walkFrom[2]) * walkU),
    walkFrom[2] + (KAEL[2] - walkFrom[2]) * walkU,
  ];
  const kaelPos: V3 = atRock ? KAEL_ROCK : atWell ? KAEL_WELL : walkingIn ? walkPos : KAEL;
  const kaelIn = !(t >= vo(2) && t < EST);
  const swing = strike(t);
  const inRoom = t >= IN0 && t < vo(7);
  // her own shot, in her own place: seated behind the bench, mending, the drawing on the bench in front of her
  const momIn: Actor = { id: 'mom_in', pos: MOM_IN, facing: 1, ground: true, s: 1.06,
    spec: { ...MOTHER_SPEC, sitting: true, bodyY: 65, benchCol: '#6B4A32', propR: 'needle', propL: 'cloth', look: 0.05,
      headDY: (MOTHER_SPEC.headDY ?? 0) + 0.5 * Math.sin(t * 1.9 + 1),
      headRot: 0.14, armR: 0.62, armL: 0.82, brow: -0.05 } };
  const actors: Actor[] = inRoom ? [momIn] : [
    { id: 'kael_1b', pos: kaelPos, facing: 1, ground: true,
      spec: { ...HERO_KAEL, headDY: (HERO_KAEL.headDY ?? 0) + 0.8 * Math.sin(t * 2.1),
        armL: atRock ? 0.95 : HERO_KAEL.armL, armR: atRock ? 0.95 : HERO_KAEL.armR,
        brow: atRock ? 0.15 : HERO_KAEL.brow } },
    { id: 'dad_1b', pos: DAD, facing: -1, ground: true, s: 1.12,
      spec: { ...FATHER_SPEC, headDY: (FATHER_SPEC.headDY ?? 0) + 0.5 * Math.sin(t * 1.7),
        armR: 0.35 + 1.15 * Math.max(0, swing), armL: 0.3, bendR: 20 + 20 * Math.max(0, swing) } },
    // his mother: mending, needle in one hand and the cloth in the other; on line 5 her eyes come up to him
    { id: 'mom_1b', pos: MOTHER, facing: -1, ground: true, s: 1.06,
      spec: { ...MOTHER_SPEC, propR: 'needle', propL: 'cloth',
        headDY: (MOTHER_SPEC.headDY ?? 0) + 0.6 * Math.sin(t * 1.9 + 1),
        look: 0.15 + 0.4 * Math.min(1, Math.max(0, (t - vo(5)) / 0.6)),
        headRot: 0.05 - 0.1 * Math.min(1, Math.max(0, (t - vo(5)) / 0.6)),
        armR: 0.55, armL: 0.75 } },
  ];
  console.log('ACTORS t=' + t.toFixed(2) + ' ' + actors.map((a) => a.id + '@' + a.pos.map((v) => v.toFixed(2)).join(',')).join(' | '));
  // her room is a separate place on the map (x 40) and the cast table only knows the lane: in the room the table
  // returned the lane's three, forty metres away, so the room shots rendered the set with nobody in it for five and a
  // half seconds (frames 384-563). In the room the local cast is the cast.
  const castActors = (cast && !inRoom ? castLookOf(cast, t, c.p) : actors).filter((a) => kaelIn || a.id !== 'kael_1b');
  setProbeAnchors(castActors.map((a) => ({ name: a.id, pos: a.pos as number[] })));

  const card: CardLight[] = [{ dir: sd, col: VPAL.sun, i: VPAL.sunI * 1.12, rim: 0 }];
  setCardLights(card, { amb: VPAL.amb, ambI: VPAL.ambI, at: inRoom ? MOM_IN : KAEL, level: 1.3 / VPAL.exp });
  setRimLights([{ dir: sd, col: VPAL.sun, s: VPAL.sunI * 0.15, shadow: false }]);
  return (
    <>
      <Setup t={t} />
      <color attach="background" args={[VPAL.fog]} />
      <fog attach="fog" args={[VPAL.fog, VPAL.fogNear, VPAL.fogFar]} />
      <hemisphereLight args={[VPAL.hemiTop, VPAL.hemiBot, VPAL.hemi]} />
      <primitive object={sunTarget} position={[look.x, look.y, look.z]} />
      <directionalLight target={sunTarget} position={[look.x + sd[0] * sDist, look.y + sd[1] * sDist, look.z + sd[2] * sDist]}
        intensity={VPAL.sunI * 1.12} color={VPAL.sun} castShadow
        shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-normalBias={0.02}
        shadow-camera-left={-sc} shadow-camera-right={sc} shadow-camera-top={sc} shadow-camera-bottom={-sc}
        shadow-camera-near={sDist - 150} shadow-camera-far={sDist + 150} shadow-bias={-0.0004} shadow-radius={2.5} />
      {inRoom && <Room />}
      {/* her card is the box for the interior shots; the lane shots are framed on him, so both are drawn */}
      <FitBoxes boxes={[cardBox(MOM_IN, HER_S, HER_TOP_ROW, HER_SUPPORT_ROW, { CW, CH, PX, FEET, CARD_X: CARD_FOOT_X }), cardBox([1.35, 0, -1.2], 1, 31, 434)]} />
      {!inRoom && <VillageSetB t={t} cam={c.p} />}
      {/* the drawing is a prop of the two shots that are about it: the insert on line 1 and her hands on lines 5-6.
          In the well shot it would hang in the air beside the well, attached to nothing. */}
      {!inRoom && t < vo(2) && <Paper p={PAPER} />}
      {!inRoom && <Bucket p={bucketAt ? bucketAt(t, castActors, c.p) : [WELL[0] - 0.55, WELL[1] + 0.02, WELL[2] + 0.45]}
        sway={bucketState ? bucketState(t).sway : 0.06 * Math.sin(t * 2.6)}
        rope={bucketState ? bucketState(t).rope : 1} />}
      {!inRoom && <Hammer p={[DAD[0] - 0.30, DAD[1] + 0.62, DAD[2] + 0.10]} yaw={-0.5} swing={swing} />}
      {castActors.map((a) => <Char key={a.id} a={a} cam={c.p} />)}
      {castActors.map((a) => {
        // the blob sits under the DRAWING, not under the card's world origin: the body is drawn on card x=128, not on
        // the card's centre 224, so a blob at the origin reads offset to her left. Same fault as the camera aims.
        const cp = cardPoint(a.pos, a.s ?? 1, c.p, FEET);
        return (
        <mesh key={'c' + a.id} position={[cp[0], a.pos[1] + 0.012, cp[2]]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
          <planeGeometry args={[0.62 * (a.s ?? 1), 0.34 * (a.s ?? 1)]} />
          <meshBasicMaterial map={blobTex()} color="#1A0E38" transparent opacity={0.6} depthWrite={false} />
        </mesh>
        );
      })}
      <LightPost fd={c.fd} ap={c.ap} bloom={0.16} expo={VPAL.exp} metal={1.0} />
    </>
  );
};

export const VillageVideoB: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#10141c' }}>
      <ThreeCanvas width={1080} height={1920} dpr={1} gl={{ antialias: false, preserveDrawingBuffer: true }} camera={{ fov: 40, position: [0, 2, 6] }} shadows>
        <Probe cam={vbCam} dur={SDUR} name="s1" />
        <VillageSceneB t={frame / VBFPS} frame={frame} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
