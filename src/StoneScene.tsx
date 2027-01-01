// Episode 1, scene 5 composition: the first stone moves (lines 30-34).
// Camera: on Kael at the pile, down to the grit, holds on the stone as it moves, back up to his face, then finds his
// father at the wall. One continuous move. Only dust and small stones: nothing bigger than a fist, nothing airborne.
import React from 'react';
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
import { VPAL, vGround, VSky, FarHills, Dust } from './village';
import { YardSet, StoneHeap, MovingStone } from './yard';
import { timingOf, sceneByN, sceneDur } from './episode/timeline';
import { Probe, setProbeAnchors } from './probe';
import { fitSubject, boxAt, unionBox, cardBox } from './fit';
import { FitBoxes } from './fitboxes';

export const KFPS = 30;
export const KDUR = sceneDur(5);
const EP = sceneByN(5).start;     // follows whichever window is active (plan 65 s, take 104.59 s)
const vo = (n: number) => Math.max(0, (timingOf(n)?.start ?? EP) - EP);
const SDUR = sceneByN(5).end - sceneByN(5).start;

const g = (x: number, z: number) => vGround(x, z);
const KAEL: V3 = [0.35, g(0.35, -0.45), -0.45];
const DAD: V3 = [1.55, g(1.55, -1.75), -1.75];
const PILE: V3 = [0.62, g(0.62, -1.35), -1.35];
const STONE_A_FROM: V3 = [0.5, 0.1, -1.15];
const STONE_A_TO: V3 = [0.34, 0.16, -0.72];
const STONE_B_FROM: V3 = [0.74, 0.09, -1.28];
const STONE_B_TO: V3 = [0.6, 0.15, -0.86];

const FATHER_SPEC: CharSpec = {
  ...HERO_KAEL, coat: '#7A6A52', trousers: '#3A3228', accent: '#8E7A5A', hairCol: '#6A6258',
  eyes: 'half', mouth: 'line', brow: 0.12, look: 0.2, headTilt: -0.03,
};

// He and the pile are one subject for the opening shot, so the frame is solved from both boxes together: his card
// (top of the drawing to the soles) and the heap he is standing at. That is what puts the ground under the pile in
// shot instead of the horizon behind it.
const PILE_BOX = unionBox([cardBox(KAEL, 1, 31, 434), boxAt(PILE, [0.7, 0.55, 0.7])]);
const PILE_A = fitSubject({ box: PILE_BOX, fov: 46, from: [0.55, 1.20, 1.55] });
// The close-up on the stone and the hand: the stone's own box with the ground under it, solved the same way.
const STONE_BOX = boxAt([0.5, 0, -1.15], [0.24, 0.22, 0.24]);
const HAND_A = fitSubject({ box: STONE_BOX, fov: 40, from: [0.62, 0.36, -0.28] });
const HAND_B = fitSubject({ box: STONE_BOX, fov: 40, from: [0.48, 0.34, -0.15] });

type Key = { t: number; p: V3; l: V3; f: number; ap?: number; fd?: number; cut?: boolean; lin?: boolean };
const KEYS_RAW: Key[] = [
  // shot 1: he stands at the pile (line 30)
  { t: 0.0, p: PILE_A.p, l: PILE_A.l, f: 46, ap: 10, fd: PILE_A.d },
  // shot 2: side close-up on his hand and the stone at ground level (line 31)
  { t: vo(31), cut: true, p: HAND_A.p, l: HAND_A.l, f: 40, ap: 11, fd: HAND_A.d },
  // shot 3: the dolly follows the stone 0.8 m as it slides (line 31)
  { t: vo(32), p: HAND_B.p, l: HAND_B.l, f: 40, ap: 11, fd: HAND_B.d },
  // shot 3b: cut to the second stone trembling on its own (line 32)
  { t: vo(32) + 0.6, cut: true, p: [0.78, 0.40, -0.20], l: [0.62, 0.20, -0.90], f: 40, ap: 11, fd: 1.0 },
  // shot 4: cut to a near-frontal face of his father (line 33)
  { t: vo(33), cut: true, p: [1.90, 1.40, 0.90], l: [1.50, 1.16, -1.60], f: 48, ap: 11, fd: 2.4 },
  // shot 5: the two of them as he lifts the bag (line 34)
  { t: vo(34), cut: true, p: [1.62, 1.24, 1.45], l: [1.20, 0.88, -1.25], f: 48, ap: 12, fd: 3.4 },
  // the same pair from the other side, as his father settles beside him
  // frame 2700 (local 358) showed one man filling the left half, cut at the top of the head and at the left edge, with
  // bare road to his right: at 3.2 m and 44 degrees a head is about 560 px wide, so only one of the pair could ever fit.
  // The note on this shot says "the same pair from the other side", so the lens steps back to 5.7 m and aims at the
  // point between them at chest height, where the frame is 2.6 m wide and both of them and the road are inside it.
  { t: vo(34) + 0.9, cut: true, p: [-1.02, 1.26, 4.17], l: [0.40, 1.10, -1.35], f: 44, ap: 11, fd: 5.7 },
  { t: SDUR, p: [-1.10, 1.28, 4.05], l: [0.40, 1.12, -1.35], f: 43, ap: 11, fd: 5.5 },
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
export const kCam = (t: number) => {
  const p: V3 = [herm(t, (k) => k.p[0]), herm(t, (k) => k.p[1]), herm(t, (k) => k.p[2])];
  const l: V3 = [herm(t, (k) => k.l[0]), herm(t, (k) => k.l[1]), herm(t, (k) => k.l[2])];
  return { p, l, f: herm(t, (k) => k.f), ap: herm(t, (k) => k.ap ?? 10), fd: herm(t, (k) => k.fd ?? 2) };
};

const sunDir = (): V3 => [Math.sin(VPAL.az) * Math.cos(VPAL.elev), Math.sin(VPAL.elev), Math.cos(VPAL.az) * Math.cos(VPAL.elev)];
const sunTarget = new THREE.Object3D();

const Setup: React.FC<{ t: number }> = ({ t }) => {
  const { gl, scene, camera } = useThree();
  gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = VPAL.exp;
  gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
  React.useMemo(() => { const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; }, [gl, scene]);
  scene.environmentIntensity = 0.15;
  const c = kCam(t), cam = camera as THREE.PerspectiveCamera;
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

export const StoneScene: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  setFrame(frame);
  setLook('locked', false);
  const c = kCam(t), sd = sunDir();
  const camV = new THREE.Vector3(...c.p), lookV = new THREE.Vector3(...c.l);
  const dist = camV.distanceTo(lookV);
  const look = lookV.clone().sub(camV).normalize().multiplyScalar(Math.min(dist, 40)).add(camV);
  const sDist = 300, halfView = Math.tan(((c.f * Math.PI) / 180) / 2) * Math.min(dist, 60);
  const sc = clamp(halfView * 1.7 + 3, 4, 60);

  const a1 = clamp((t - vo(31)) / 1.1);       // the first stone, on its line
  const a2 = clamp((t - vo(32)) / 1.3);       // the second, a beat later
  const fatherStop = clamp((t - vo(33)) / 0.6);
  const fatherStep = clamp((t - vo(34)) / 1.2);

  const actors: Actor[] = [
    { id: 'kael_5', pos: KAEL, facing: 1, ground: true,
      spec: { ...HERO_KAEL, headDY: (HERO_KAEL.headDY ?? 0) + 0.7 * Math.sin(t * 2.1), look: 0.5, brow: -0.3 + 0.5 * a2, eyes: a2 > 0.3 ? 'arc' : 'dot' } },
    { id: 'dad_5', pos: [DAD[0] - 0.5 * fatherStep, DAD[1], DAD[2] + 0.4 * fatherStep], facing: -1, ground: true, s: 1.14,
      spec: { ...FATHER_SPEC, headDY: (FATHER_SPEC.headDY ?? 0) + 0.5 * Math.sin(t * 1.8 + 1), brow: 0.12 + 0.2 * fatherStop, look: 0.2 + 0.3 * fatherStop } },
  ];
  setProbeAnchors(actors.map((a) => ({ name: a.id, pos: a.pos as number[] })));

  const card: CardLight[] = [{ dir: sd, col: VPAL.sun, i: VPAL.sunI * 1.12, rim: 0 }];
  setCardLights(card, { amb: VPAL.amb, ambI: VPAL.ambI, at: KAEL, level: 1.3 / VPAL.exp });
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
      <FitBoxes boxes={[PILE_BOX, STONE_BOX]} />
      <YardSet t={t} cam={c.p} />
      <StoneHeap p={PILE} n={14} seed={5} />
      <MovingStone p={STONE_A_TO} from={STONE_A_FROM} u={a1} hop={0.02} />
      <MovingStone p={STONE_B_TO} from={STONE_B_FROM} u={a2} hop={0.025} />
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

export const StoneVideo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#10141c' }}>
      <ThreeCanvas width={1080} height={1920} dpr={1} gl={{ antialias: false, preserveDrawingBuffer: true }} camera={{ fov: 40, position: [0, 2, 6] }} shadows>
        <Probe cam={kCam} dur={SDUR} name="s5" />
        <StoneScene t={frame / KFPS} frame={frame} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
