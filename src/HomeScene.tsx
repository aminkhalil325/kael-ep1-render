// Episode 1, scene 4 composition: the price of the trip (lines 25-29).
// Camera: over Kael's shoulder as his father reads, down to the tools on the bench, across to the bag in his mother's
// hands, then a wide that holds the three of them. One move, no cut.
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
import { HomeYard } from './home';
import { MarketTableSet, MARKET_AT } from './marketTable';
import { timingOf, sceneByN, sceneDur } from './episode/timeline';
import { Probe, setProbeAnchors } from './probe';
import { fitSubject, boxAt, unionBox, cardBox } from './fit';
import { FitBoxes } from './fitboxes';

export const HFPS = 30;
export const HDUR = sceneDur(4);
const EP = sceneByN(4).start;                 // the episode second this scene starts on (plan 51 s, take 86.78 s)
const vo = (n: number) => Math.max(0, (timingOf(n)?.start ?? EP) - EP);
const SDUR = sceneByN(4).end - sceneByN(4).start;

const g = (x: number, z: number) => vGround(x, z);
const KAEL: V3 = [0.55, g(0.55, -0.9), -0.9];
const DAD: V3 = [0.15, g(0.15, -2.0), -2.0];
const MOM: V3 = [1.85, g(1.85, -1.9), -1.9];
// the morning half, at the market table
const KAEL_M: V3 = [MARKET_AT[0] + 0.55, vGround(MARKET_AT[0] + 0.55, 1.9), MARKET_AT[2] + 1.9];
const DAD_M: V3 = [MARKET_AT[0] - 0.05, vGround(MARKET_AT[0] - 0.05, 0.55), MARKET_AT[2] + 0.55];
const MOM_M: V3 = [MARKET_AT[0] + 1.75, vGround(MARKET_AT[0] + 1.75, 0.90), MARKET_AT[2] + 0.90];

// the parents, in the locked look: same body plan, costume and hair only
const FATHER_SPEC: CharSpec = {
  ...HERO_KAEL, coat: '#7A6A52', trousers: '#3A3228', accent: '#8E7A5A', hairCol: '#6A6258',
  eyes: 'half', mouth: 'line', brow: 0.12, look: 0.2, headTilt: -0.03,
  // line 26: he turns the announcement over in his hands. The paper is drawn into his card, held at his chest.
  paper: true,
};
const MOTHER_SPEC: CharSpec = {
  ...HERO_KAEL, coat: '#6E5A78', trousers: '#3E3448', accent: '#C9A23A', scarf: '#B9834E', hairCol: '#4A3A2A',
  eyes: 'arc', mouth: 'line', brow: -0.1, look: 0.15,
};

// The bench with the tools on it is the subject of this shot, and the yard wall and the bench are named as blockers so
// the camera cannot be solved into either of them. The market table shot is solved from the table's own box the same way.
const BENCH_BOX = unionBox([boxAt([-1.7, 0, -2.4], [0.95, 0.95, 0.6]), boxAt([-1.1, 0, -1.5], [0.55, 1.15, 0.45])]);
const HOME_BLOCKERS = [
  { min: [-6, 0, -3.6] as V3, max: [6, 3.2, -2.7] as V3, name: 'the yard wall' },
  { min: [-2.7, 0, -3.0] as V3, max: [-0.7, 1.0, -1.8] as V3, name: 'the bench' },
];
const BENCH_A = fitSubject({ box: BENCH_BOX, fov: 44, from: [-0.35, 0.98, 0.30], blockers: HOME_BLOCKERS });
const TABLE_BOX = boxAt([MARKET_AT[0], 0, MARKET_AT[2] + 0.95], [1.15, 1.05, 0.75]);
// Over-the-shoulder: Kael is the foreground and is capped, the father and the table are the subject and are fitted.
// Fitting his head as a subject is what made him fill half the frame and pushed the market out of shot.
const KAEL_M_BOX = cardBox(KAEL_M, 1, 31, 434);
const TABLE_FIT = { box: unionBox([TABLE_BOX, cardBox(DAD_M, 1.14, 31, 434)]), foreground: [KAEL_M_BOX], fgMax: 0.2, blockers: HOME_BLOCKERS };
const TABLE_A = fitSubject({ ...TABLE_FIT, fov: 42, from: [60.10, 1.06, 1.05] });
const TABLE_B = fitSubject({ ...TABLE_FIT, fov: 41, from: [60.06, 1.02, 0.92] });
// shot 8 is the one that covers frame 120's neighbour and the frame the look check renders at 330: the wide of the
// table with the market behind it. Same fit, same foreground cap.
const TABLE_W = fitSubject({ ...TABLE_FIT, fov: 50, from: [60.35, 1.46, 3.20] });

type Key = { t: number; p: V3; l: V3; f: number; ap?: number; fd?: number; cut?: boolean; lin?: boolean };
const KEYS_READING: Key[] = [
  // shot 1: he comes home with the announcement, over his shoulder on his father (line 25)
  // hand-placed front-on: the card is about 2.4 m of ink, so a full figure needs about 5 m, not the 2 m that filled the
  // frame with a head. The push-in that follows is 8% of that distance, so the move stays a push and not a cut.
  { t: 0.0, p: [-1.75, 1.52, 1.75], l: [0.15, 1.05, -2.00], f: 44, ap: 10, fd: 4.2 },
  // shot 2: push-in 8% as his father reads it (line 25)
  // the push-in's end: the same front-on line, 4.9 m instead of 5.1 m.
  { t: vo(26), p: [-1.60, 1.50, 1.60], l: [0.15, 1.05, -2.00], f: 44, ap: 10, fd: 4.0 },
  // shot 2b: cut to his father's hand on his own tools (line 26)
  { t: vo(26) + 0.9, cut: true, p: BENCH_A.p, l: BENCH_A.l, f: 44, ap: 11, fd: BENCH_A.d },
  // shot 3: time cut to the morning, the tools out on the market table (line 27)
  { t: vo(27), cut: true, p: TABLE_A.p, l: TABLE_A.l, f: 42, ap: 11, fd: TABLE_A.d },
  { t: vo(27) + 1.5, p: TABLE_B.p, l: TABLE_B.l, f: 41, ap: 11, fd: TABLE_B.d },
  // shot 4: tracking with his mother as she ties the food bag (line 28)
  // literal, 4.3 m out at her chest: the old key was 1.1 m from her, and the frame was mostly ground
  // she is at (61.75, 0.90) and the table stood between her and the old lens: from her right at 4.5 m, over the table
  // 7.9 m out from her right, over the table: her card is 2.4 m wide and needs the room
  { t: vo(28), cut: true, p: [69.00, 1.60, 4.00], l: [61.75, 1.15, 0.90], f: 46, ap: 11, fd: 7.9 },
  { t: vo(28) + 1.5, p: [68.80, 1.60, 3.90], l: [61.75, 1.15, 0.90], f: 46, ap: 11, fd: 7.7 },
  // shot 5: the three of them in the morning, and the hold on Kael (line 29)
  { t: vo(29), cut: true, p: TABLE_W.p, l: TABLE_W.l, f: 50, ap: 12, fd: TABLE_W.d },
  // he looks from the tools to his parents (his line 29)
  { t: vo(29) + 1.5, cut: true, p: [60.95, 1.32, 2.85], l: [60.55, 1.26, 1.90], f: 42, ap: 11, fd: 1.6 },
  { t: SDUR, p: [60.99, 1.31, 2.76], l: [60.55, 1.26, 1.90], f: 41, ap: 11, fd: 1.5 },
];
// as in Market: the keys are written in reading order, so the shot was being cut at the wrong instant.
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
export const hCam = (t: number) => {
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
  const c = hCam(t), cam = camera as THREE.PerspectiveCamera;
  cam.position.set(...c.p); cam.up.set(0, 1, 0); cam.lookAt(...c.l); cam.near = 0.05; cam.far = 6000; cam.fov = c.f; cam.updateProjectionMatrix();
  console.log('LIVEHOME t=' + t.toFixed(2) + ' p=' + c.p.map((v) => v.toFixed(2)).join(',') + ' l=' + c.l.map((v) => v.toFixed(2)).join(',') + ' f=' + c.f.toFixed(1) + ' dad=' + DAD.map((v) => v.toFixed(2)).join(','));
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

export const HomeScene: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  React.useEffect(() => {
    console.log('COMMITTED frame ' + frame);
    requestAnimationFrame(() => console.log('FIRST RAF AFTER COMMIT frame ' + frame));
    setTimeout(() => console.log('500ms AFTER COMMIT frame ' + frame), 500);
    const cv = document.querySelector('canvas');
    if (cv) {
      cv.addEventListener('webglcontextlost', () => console.log('WEBGL CONTEXT LOST frame ' + frame), false);
      console.log('CANVAS ' + cv.width + 'x' + cv.height + ' frame ' + frame);
    }
  }, [frame]);
  setFrame(frame);
  setLook('locked', false);
  const c = hCam(t), sd = sunDir();
  const camV = new THREE.Vector3(...c.p), lookV = new THREE.Vector3(...c.l);
  const dist = camV.distanceTo(lookV);
  const look = lookV.clone().sub(camV).normalize().multiplyScalar(Math.min(dist, 40)).add(camV);
  const sDist = 300, halfView = Math.tan(((c.f * Math.PI) / 180) / 2) * Math.min(dist, 60);
  const sc = clamp(halfView * 1.7 + 3, 4, 60);

  // his father turns the announcement over in his hands, then sets it down (line 26)
  const fatherRead = clamp((t - vo(26)) / 0.8);
  const morning = t >= vo(27);
  const homeActors: Actor[] = [
    { id: 'kael_4', pos: KAEL, facing: 1, ground: true, spec: { ...HERO_KAEL, headDY: (HERO_KAEL.headDY ?? 0) + 0.8 * Math.sin(t * 2.1), headRot: 0.16 - 0.1 * fatherRead } },
    { id: 'dad_4', pos: DAD, facing: 1, ground: true, s: 1.14, spec: { ...FATHER_SPEC, headDY: (FATHER_SPEC.headDY ?? 0) + 0.6 * Math.sin(t * 1.8 + 1), look: 0.25 + 0.35 * fatherRead } },
    { id: 'mom_4', pos: MOM, facing: -1, ground: true, s: 1.06, spec: { ...MOTHER_SPEC, headDY: (MOTHER_SPEC.headDY ?? 0) + 0.6 * Math.sin(t * 1.9 + 2) } },
  ];
  const marketActors: Actor[] = [
    { id: 'kael_4m', pos: KAEL_M, facing: 1, ground: true, spec: { ...HERO_KAEL, headDY: (HERO_KAEL.headDY ?? 0) + 0.8 * Math.sin(t * 2.1), look: 0.3 } },
    { id: 'dad_4m', pos: DAD_M, facing: 1, ground: true, s: 1.14, spec: { ...FATHER_SPEC, headDY: (FATHER_SPEC.headDY ?? 0) + 0.6 * Math.sin(t * 1.8 + 1), look: 0.35 } },
    { id: 'mom_4m', pos: MOM_M, facing: -1, ground: true, s: 1.06, spec: { ...MOTHER_SPEC, headDY: (MOTHER_SPEC.headDY ?? 0) + 0.6 * Math.sin(t * 1.9 + 2) } },
  ];
  const actors: Actor[] = morning ? marketActors : homeActors;
  console.log('ACTORS t=' + t.toFixed(2) + ' ' + actors.map((a) => a.id + '@' + a.pos.map((v) => v.toFixed(2)).join(',')).join(' | '));
  // the probe reads the anchors once per render, so register both halves of the scene: home and market
  setProbeAnchors([...homeActors, ...marketActors].map((a) => ({ name: a.id, pos: a.pos as number[] })));

  const card: CardLight[] = [{ dir: sd, col: VPAL.sun, i: VPAL.sunI * 1.12, rim: 0 }];
  // the card lights follow the half of the scene that is on screen: anchored at the home mark while the market half
  // was mounted, every market card was lit from 60 m away, which is where this composition died.
  setCardLights(card, { amb: VPAL.amb, ambI: VPAL.ambI, at: actors[0].pos, level: 1.3 / VPAL.exp });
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
      {/* the two halves of this scene are two places: only the one on screen is mounted. With both in the scene the
          software renderer dies at frame capture, the same family of failure as mounting the market half too early. */}
      {!morning && <HomeYard t={t} cam={c.p} />}
      {/* The market half of scene 4 is only on screen after line 27. Mounting it always is what crashed the
          headless renderer with "target-closed" at every frame of this composition, including the home half. */}
      {morning && <MarketTableSet t={t} cam={c.p} />}
      {actors.map((a) => <Char key={a.id} a={a} cam={c.p} />)}
      {actors.map((a) => (
        <mesh key={'c' + a.id} position={[a.pos[0], a.pos[1] + 0.012, a.pos[2]]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
          <planeGeometry args={[0.62 * (a.s ?? 1), 0.34 * (a.s ?? 1)]} />
          <meshBasicMaterial map={blobTex()} color="#1A0E38" transparent opacity={0.6} depthWrite={false} />
        </mesh>
      ))}
      <FitBoxes boxes={morning ? [TABLE_BOX, cardBox(DAD_M, 1.14, 31, 434)] : [BENCH_BOX]} />
      <LightPost fd={c.fd} ap={c.ap} bloom={0.16} expo={VPAL.exp} metal={1.0} />
    </>
  );
};

export const HomeVideo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#10141c' }}>
      <ThreeCanvas width={1080} height={1920} dpr={1} gl={{ antialias: false, preserveDrawingBuffer: true }} camera={{ fov: 40, position: [0, 2, 6] }} shadows>
        <Probe cam={hCam} dur={SDUR} name="s4" />
        <HomeScene t={frame / HFPS} frame={frame} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
