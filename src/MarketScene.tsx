// Episode 1, scene 2 composition: the market and the red-flag caravan (14 s = 420 frames).
// Camera: low by the cart wheels, pan to the guard stepping down, a close on the coin in the dirt, then a near-frontal
// two-shot of the father and Kael. Cast and acting are first pass; the set is the one built in market.tsx.
import React from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { V3, clamp } from './cues';
import { Actor } from './cast';
import { charTexture, setFrame, setLook, CW, CH, PX, OY as CANVAS_OY, FEET, CharSpec } from './draw';
import { HERO_KAEL } from './chars';
import { setRimLights, lightSide } from './rimcard';
import { LitCard, LightPost, setCardLights, CardLight } from './lightkit';
import { MarketSet } from './market';
import { VPAL, vGround, VLand, VSky, Dust } from './village';
import { timingOf, sceneByN, sceneDur } from './episode/timeline';
import { Probe, setProbeAnchors } from './probe';
import { fitSubject, boxAt } from './fit';
import { FitBoxes } from './fitboxes';

export const MFPS = 30;
export const MDUR = sceneDur(2);

const EP2 = sceneByN(2).start;   // follows whichever window is active (plan 16 s, take 28.62 s)
const vo = (n: number) => Math.max(0, (timingOf(n)?.start ?? EP2) - EP2);
const SDUR = sceneByN(2).end - sceneByN(2).start;

// a village father: plain work clothes, dark hair, weathered face; a caravan guard: clean armour with a fire sigil
const FATHER: CharSpec = {
  coat: '#7A6248', trousers: '#4A4038', accent: '#D8C6A2', outfit: 'overalls', boots: false,
  hairStyle: 'side', hairCol: '#2E2620', eyes: 'dot', mouth: 'line', brow: 0.05, headRot: 0.06, headDY: 2,
  armL: 0.3, armR: 0.3, legL: 0.05, legR: -0.05, bendL: 20, bendR: 20, headShape: 'squircle', headTilt: -0.03, bodyShape: 'barrel',
};
const GUARD: CharSpec = {
  coat: '#8E2A22', trousers: '#3A3038', accent: '#C9A24A', outfit: 'uniform', boots: true,
  hairStyle: 'slick', hairCol: '#2A2226', eyes: 'half', mouth: 'line', brow: 0.3, headRot: -0.08, headDY: -2,
  armL: 0.3, armR: 0.3, legL: 0.05, legR: -0.05, bendL: 20, bendR: 20, headShape: 'egg', headTilt: 0.02, bodyShape: 'barrel',
};

const KAEL: V3 = [-2.0, vGround(-2.0, -3.6), -3.6];
const DAD: V3 = [-2.75, vGround(-2.75, -4.5), -4.5];
const GRD: V3 = [1.9, vGround(1.9, -12.4), -12.4];
const VEND: V3 = [-3.0, vGround(-3.0, -5.9), -5.9];

// The caravan is the subject of the opening shot, so the shot is solved from the cart's own box: 2.4 m of cart and
// banner, fitted to 72% of frame with the ground's horizon in the upper third. The camera keeps the bearing the shot
// was written with (from the near kerb, slightly to its left) and its distance and height come out of the fit.
// the cart's real extents, read off market.tsx rather than guessed: wheels to +/-1.27 across, the bed 1.3 deep, the
// banner pole to 2.7 m and the banner itself to 2.8. The old box was 3.4 m deep and 2.6 tall, so the fit was fitting
// empty space in front of the cart and a little air above it.
const CART_BOX = { min: [-0.07, 0, -14.3] as V3, max: [2.47, 2.8, -12.7] as V3 };
const CART_A = fitSubject({ box: CART_BOX, fov: 46, from: [0.65, 0.48, -6.6] });
const CART_B = fitSubject({ box: CART_BOX, fov: 46, from: [0.85, 0.50, -8.2] });

type Key = { t: number; p: V3; l: V3; f: number; ap?: number; fd?: number; cut?: boolean; lin?: boolean };
const KEYS_READING: Key[] = [
  // shot 1: low tracking with the caravan wheels as it comes in (lines 8-9)
  { t: 0.0, p: CART_A.p, l: CART_A.l, f: 46, ap: 10, fd: CART_A.d },
  { t: vo(10), p: CART_B.p, l: CART_B.l, f: 46, ap: 10, fd: CART_B.d },
  // shot 2: the crowd pulling its sacks aside to open the road (line 9)
  // hand-placed: 4 m from the guard at chest height, so he fills about three fifths of the frame with the cart behind
  // him and the ground only in the bottom fifth. The fitted camera sat 8.6 m back and left him a quarter of the frame.
  { t: vo(9), cut: true, p: [1.35, 1.15, -8.40], l: [1.90, 0.95, -12.40], f: 44, ap: 4.1, fd: 4.1 },
  // shot 3: eighteen degree pan to the guard stepping down (line 10)
  { t: vo(10), cut: true, p: [0.90, 1.00, -9.60], l: [1.45, 1.15, -12.2], f: 48, ap: 11, fd: 3.0 },
  { t: vo(11), p: [0.85, 1.02, -9.55], l: [1.90, 1.18, -12.4], f: 48, ap: 11, fd: 2.9 },
  // shot 3: cut close on the coin touching the dirt (line 11)
  { t: vo(11), cut: true, p: [-0.70, 0.55, -3.60], l: [-1.20, 0.20, -4.60], f: 40, ap: 12, fd: 1.1 },
  { t: vo(12), p: [-0.74, 0.53, -3.66], l: [-1.20, 0.20, -4.60], f: 39, ap: 12, fd: 1.0 },
  // shot 5: near-frontal close-up of his father and Kael (line 12)
  // distance from the painted ink (about 2.1 m at his scale) for a 0.65 fill, not a scene distance: at 2.2 m the two
  // heads filled the frame and lost their tops.
  { t: vo(12), cut: true, p: [0.20, 1.46, -1.23], l: [-2.40, 1.20, -4.00], f: 46, ap: 11, fd: 3.8 },
  // shot 6: his father says the line, looking at the guard, not the lens (line 13)
  // 4.0 m on the same aim: full ink with air, no chin on the frame edge.
  // two-shot of him and his father, solved from both cards instead of aimed by hand: the old key stood 3.1 m from him,
  // so his card was larger than the frame and his face sat on the left edge for the whole shot.
  { t: vo(13), cut: true, p: [-2.01, 1.34, 3.31], l: [-2.30, 0.33, -3.98], f: 37.8, ap: 11, fd: 7.4 },
  // shot 7: Kael did not understand, but he kept the sentence (line 14)
  { t: vo(14), cut: true, p: [-1.50, 1.30, -2.50], l: [-2.00, 1.25, -3.70], f: 42, ap: 11, fd: 1.4 },
  { t: vo(14) + 2.4, p: [-1.44, 1.29, -2.42], l: [-1.55, 1.24, -5.60], f: 43, ap: 11, fd: 1.9 },
  { t: SDUR, p: [-1.40, 1.28, -2.36], l: [-1.45, 1.23, -6.20], f: 44, ap: 12, fd: 2.1 },
];
// The keys are written in reading order, not in time order: the cart key for line 10 sits above the crowd key for
// line 9, and the coin key for line 11 sits above the pan that ends on the guard. segStart walks the array as written,
// so it picks the wrong cut and the wrong pair of keys. Sort a stable copy by time and cut the shots from that.
const KEYS_RAW: Key[] = (KEYS_READING as Key[]).map((k, i) => ({ k, i })).sort((a, b) => a.k.t - b.k.t || a.i - b.i).map((z) => z.k);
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

const KEYS: Key[] = withMove(KEYS_RAW, MDUR);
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
export const mCam = (t: number) => {
  const p: V3 = [herm(t, (k) => k.p[0]), herm(t, (k) => k.p[1]), herm(t, (k) => k.p[2])];
  const l: V3 = [herm(t, (k) => k.l[0]), herm(t, (k) => k.l[1]), herm(t, (k) => k.l[2])];
  return { p, l, f: herm(t, (k) => k.f), ap: herm(t, (k) => k.ap ?? 10), fd: herm(t, (k) => k.fd ?? 6) };
};

const sunDir = (): V3 => [Math.sin(VPAL.az) * Math.cos(VPAL.elev), Math.sin(VPAL.elev), Math.cos(VPAL.az) * Math.cos(VPAL.elev)];
const sunTarget = new THREE.Object3D();

const Setup: React.FC<{ t: number }> = ({ t }) => {
  const { gl, scene, camera } = useThree();
  gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = VPAL.exp;
  gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
  React.useMemo(() => { const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; }, [gl, scene]);
  scene.environmentIntensity = 0.15;
  const c = mCam(t), cam = camera as THREE.PerspectiveCamera;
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
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!;
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(0,0,0,0.85)'); gr.addColorStop(0.45, 'rgba(0,0,0,0.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); BLOB = new THREE.CanvasTexture(c); return BLOB;
};

export const MarketScene: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  setFrame(frame);
  setLook('locked', false);
  const c = mCam(t), sd = sunDir();
  const camV = new THREE.Vector3(...c.p), lookV = new THREE.Vector3(...c.l);
  const dist = camV.distanceTo(lookV);
  const look = lookV.clone().sub(camV).normalize().multiplyScalar(Math.min(dist, 40)).add(camV);
  const sDist = 300, halfView = Math.tan(((c.f * Math.PI) / 180) / 2) * Math.min(dist, 60);
  const sc = clamp(halfView * 1.7 + 3, 4, 60);
  const actors: Actor[] = [
    { id: 'kael_2', pos: KAEL, facing: 1, ground: true, spec: { ...HERO_KAEL, headDY: (HERO_KAEL.headDY ?? 0) + 0.8 * Math.sin(t * 2.1) } },
    { id: 'dad_2', pos: DAD, facing: 1, ground: true, s: 1.14, spec: { ...FATHER, headDY: (FATHER.headDY ?? 0) + 0.7 * Math.sin(t * 1.9 + 1) } },
    { id: 'guard_2', pos: GRD, facing: -1, ground: true, s: 1.08, spec: GUARD },
    { id: 'vendor_2', pos: VEND, facing: 1, ground: true, s: 1.06, spec: { ...FATHER, coat: '#8A7256', hairCol: '#6A6258', brow: -0.3 } },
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
      <VSky t={t} cam={c.p} />
      <VLand />
      <FitBoxes boxes={[CART_BOX]} />
      <MarketSet t={t} />
      <Dust t={t} />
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

export const MarketVideo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#10141c' }}>
      <ThreeCanvas width={1080} height={1920} dpr={1} gl={{ antialias: false, preserveDrawingBuffer: true }} camera={{ fov: 40, position: [0, 2, 6] }} shadows>
        <Probe cam={mCam} dur={SDUR} name="s2" />
        <MarketScene t={frame / MFPS} frame={frame} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
