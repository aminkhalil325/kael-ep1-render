// Episode 1, scene 3 composition: the square, the sealed announcement, three students (lines 15-24).
// Camera: starts on the wax seal, pulls back to the board, finds the two students showing off, then Kael at the
// back of the line, then up to the king's plaque. One continuous move, no cut inside the scene.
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
import { SquareFloor, SquareWall, NoticeBoard, KingPlaque, Lantern, Crowd } from './square';
import { timingOf, sceneByN, sceneDur } from './episode/timeline';
import { Probe, setProbeAnchors } from './probe';
import { fitSubject, boxAt } from './fit';
import { FitBoxes } from './fitboxes';

export const SFPS = 30;
export const SDUR = sceneDur(3);

const g = (x: number, z: number) => vGround(x, z);
const KAEL: V3 = [1.05, g(1.05, -1.9), -1.9];
const CLERK: V3 = [2.95, g(2.95, -6.1), -6.1];
const ICE: V3 = [1.85, g(1.85, -4.5), -4.5];
const FIRE: V3 = [0.35, g(0.35, -4.1), -4.1];
const BOARD: V3 = [-2.1, g(-2.1, -6.6), -6.6];
const PLAQUE: V3 = [2.4, g(2.4, -6.9), -6.9];
const LANT: V3 = [0.4, g(0.4, -3.4), -3.4];

// ---------- the cast of this scene, in the locked look (costume changes only) ----------
const ICE_STUDENT: CharSpec = {
  ...HERO_KAEL, coat: '#9CC7DB', trousers: '#3A4A5A', accent: '#DDEAF2', hairCol: '#E8F2F8',
  eyes: 'dot', mouth: 'line', brow: 0.1, look: 0.4,
};
const FIRE_STUDENT: CharSpec = {
  ...HERO_KAEL, coat: '#D2683A', trousers: '#4A2A22', accent: '#F0B060', hairCol: '#8A2E1E',
  eyes: 'arc', mouth: 'smirk', brow: -0.25, look: 0.2,
};
const CLERK_SPEC: CharSpec = {
  ...HERO_KAEL, coat: '#5A5A4A', trousers: '#3A3A30', accent: '#C9A23A', hairCol: '#6A6258',
  eyes: 'half', mouth: 'line', brow: 0.15, look: 0.3,
};

const EP = sceneByN(3).start;     // follows whichever window is active (plan 30 s, take 51.75 s)
const vo = (n: number) => Math.max(0, (timingOf(n)?.start ?? EP) - EP);
const SLEN = sceneByN(3).end - sceneByN(3).start;

// ---------- camera keys ----------
// The board with the seal is the subject of the opening shot: its own box, fitted, with the bearing kept.
const BOARD_BOX = boxAt(BOARD, [0.95, 2.35, 0.22]);
const BOARD_A = fitSubject({ box: BOARD_BOX, fov: 40, from: [-1.80, 1.62, -3.55] });
const BOARD_B = fitSubject({ box: BOARD_BOX, fov: 47, from: [-2.02, 1.58, -4.50] });
const BOARD_C = fitSubject({ box: BOARD_BOX, fov: 50, from: [-1.30, 1.52, -4.70] });
const BOARD_D = fitSubject({ box: BOARD_BOX, fov: 50, from: [-1.28, 1.50, -4.66] });

type Key = { t: number; p: V3; l: V3; f: number; ap?: number; fd?: number; cut?: boolean; lin?: boolean };
const KEYS_RAW: Key[] = [
  // shot 1: macro push-in on the wax seal (line 15)
  { t: 0.0, lin: true, p: BOARD_A.p, l: BOARD_A.l, f: 40, ap: 10, fd: BOARD_A.d },
  { t: vo(16), p: BOARD_B.p, l: BOARD_B.l, f: 44, ap: 10, fd: BOARD_B.d },
  // shot 2: tilt across the three marks (line 16)
  { t: vo(16), cut: true, p: BOARD_C.p, l: BOARD_C.l, f: 50, ap: 10, fd: BOARD_C.d },
  { t: vo(18), p: BOARD_D.p, l: BOARD_D.l, f: 50, ap: 10, fd: BOARD_D.d },
  // shot 3: the clerk reads the line out to the square (line 17)
  { t: vo(17), cut: true, p: [-0.40, 1.55, -4.40], l: [-1.60, 1.60, -6.50], f: 46, ap: 11, fd: 2.8 },
  // shot 4: the ice child reading the map (line 18: "a child of ice read the map quickly").
  // It used to be a 1.7 m lens on his finger with his head on the left edge, half of it outside the frame. The
  // line is about him, so he stays whole: the lens steps back to 2.4 m, sits left of Kael so he is behind it,
  // and aims between the head and the map so the face and the page are both in. The fire child is cropped at
  // the left - line 18 is not about her.
  { t: vo(18), cut: true, p: [-0.10, 1.60, -2.55], l: [1.45, 1.15, -4.45], f: 50, ap: 11, fd: 2.6 },
  { t: vo(19), p: [-0.02, 1.57, -2.70], l: [1.47, 1.14, -4.45], f: 48, ap: 11, fd: 2.9 },
  // shot 5: twelve degree orbit round the lit lantern (line 19)
  // the lantern shot had the lens 1.2 m from the glass at 1.0 m high, so the frame was the lamp and a flat orange
  // ground behind it: no wall, no hand, nothing that says what the object is. It now stands back at 2.5 m and looks
  // down over the lantern to the square's wall and the fire student behind it, and it ends on line 19 instead of
  // running on across line 20, which is about Kael stepping up to the notice and the clerk pointing at its last line.
  // the lens stands to Kael's left, not beside him: at x -0.55 he was a metre and a half to the right of it and his
  // coat filled a third of the frame out of focus. Aiming lower puts the lantern above the caption band instead of
  // under it, so the caption is not written across the blown highlight.
  // The lantern stands 0.7 m from the fire student's card, so every lens near the lamp was inside a character and the
  // frame was a coat or a capsule. The shot's idea changes rather than its angle: it is now the two students and the
  // lamp they are showing off - solved from her card and the lamp's box together, from the far left of the square,
  // with Kael out of frame. Lines 18-19 are about the two of them, not about the lantern on its own.
  { t: vo(19), cut: true, p: [-4.48, 1.39, -0.10], l: [-0.03, 0.57, -3.59], f: 40, ap: 11, fd: 5.7 },
  { t: vo(20) - 0.05, p: [-4.35, 1.38, -0.28], l: [-0.03, 0.56, -3.59], f: 40, ap: 11, fd: 5.6 },
  // line 20: he steps up to the notice, over his shoulder to the board and the clerk
  // first pass: the student standing at the right had his head on the right edge (a 160-220 px face, cut).
  // measured off the still: the face centre sits ~600 px right of frame centre at about 5.5 m, so the aim
  // moves 0.48 m along the lens's own right vector and everything at that edge comes in. Kael stays whole on
  // the left third, which is where a shoulder shot wants him. The still then had Kael's own head on the LEFT
  // edge, so the lens opens from 46 to 52 degrees: both heads come inside with margin and neither is cut.
  { t: vo(20), cut: true, p: [2.22, 2.55, 1.79], l: [0.67, 1.15, -4.71], f: 52, ap: 11, fd: 5.5 },
  { t: vo(21) - 0.05, p: [2.15, 2.52, 1.64], l: [0.67, 1.12, -4.71], f: 52, ap: 11, fd: 5.3 },
  // shot 6: the clerk's finger on the test line (line 21)
  { t: vo(21), cut: true, p: [-1.15, 1.45, -5.20], l: [-1.90, 1.35, -6.60], f: 42, ap: 11, fd: 1.3 },
  // shot 7: the king's portrait above the guard badge (line 22)
  { t: vo(22), cut: true, p: [1.20, 1.85, -3.60], l: [2.40, 2.10, -6.90], f: 44, ap: 11, fd: 3.0 },
  // shot 8: the tournament notice under it (line 23)
  // 4.0 m on the same aim, from the painted ink rather than a scene distance: at 2.9 m the head was on the frame edge.
  // from the right of the plaque, not through the clerk who stands between it and the old camera
  // the plaque is the subject: 5.8 m out from the right so the plaque is whole and the clerk (2.95, -6.10) sits beside it
  { t: vo(23), cut: true, p: [7.00, 1.60, -3.40], l: [2.40, 1.30, -6.90], f: 44, ap: 11, fd: 5.8 },
  // shot 9: the guard badge itself, the winner joins the guard (line 24)
  { t: vo(24), cut: true, p: [1.70, 1.15, -4.40], l: [2.40, 0.70, -6.90], f: 42, ap: 12, fd: 2.0 },
  // the crowd's small reactions, which his scene notes ask for
  // literal, 2 m to the right: Kael stood between this camera and the crowd it was meant to see
  { t: vo(24) + 2.6, cut: true, p: [3.60, 1.45, -2.60], l: [-0.40, 1.15, -0.90], f: 48, ap: 12, fd: 3.4 },
  { t: SLEN, p: [1.70, 1.44, -2.44], l: [-0.35, 1.14, -0.95], f: 47, ap: 12, fd: 3.2 },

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

const KEYS: Key[] = withMove(KEYS_RAW, SLEN);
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
export const sCam = (t: number) => {
  const p: V3 = [herm(t, (k) => k.p[0]), herm(t, (k) => k.p[1]), herm(t, (k) => k.p[2])];
  const l: V3 = [herm(t, (k) => k.l[0]), herm(t, (k) => k.l[1]), herm(t, (k) => k.l[2])];
  return { p, l, f: herm(t, (k) => k.f), ap: herm(t, (k) => k.ap ?? 10), fd: herm(t, (k) => k.fd ?? 4) };
};

const sunDir = (): V3 => [Math.sin(VPAL.az) * Math.cos(VPAL.elev), Math.sin(VPAL.elev), Math.cos(VPAL.az) * Math.cos(VPAL.elev)];
const sunTarget = new THREE.Object3D();

const Setup: React.FC<{ t: number }> = ({ t }) => {
  const { gl, scene, camera } = useThree();
  gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = VPAL.exp;
  gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
  React.useMemo(() => { const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; }, [gl, scene]);
  scene.environmentIntensity = 0.15;
  const c = sCam(t), cam = camera as THREE.PerspectiveCamera;
  cam.position.set(...c.p); cam.up.set(0, 1, 0); cam.lookAt(...c.l); cam.near = 0.05; cam.far = 6000; cam.fov = c.f; cam.updateProjectionMatrix();
  console.log('LIVESQ t=' + t.toFixed(2) + ' p=' + c.p.map((v) => v.toFixed(2)).join(',') + ' l=' + c.l.map((v) => v.toFixed(2)).join(',') + ' f=' + c.f.toFixed(1));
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
  const c = document.createElement('canvas'); c.width = c.height = 128; const gr0 = c.getContext('2d')!;
  const gr = gr0.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(0,0,0,0.85)'); gr.addColorStop(0.45, 'rgba(0,0,0,0.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  gr0.fillStyle = gr; gr0.fillRect(0, 0, 128, 128); BLOB = new THREE.CanvasTexture(c); return BLOB;
};

// scene-local seconds -> episode seconds, so beats sit on the VO lines that carry them

export const SquareScene: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  setFrame(frame);
  setLook('locked', false);
  const c = sCam(t), sd = sunDir();
  const camV = new THREE.Vector3(...c.p), lookV = new THREE.Vector3(...c.l);
  const dist = camV.distanceTo(lookV);
  const look = lookV.clone().sub(camV).normalize().multiplyScalar(Math.min(dist, 40)).add(camV);
  const sDist = 300, halfView = Math.tan(((c.f * Math.PI) / 180) / 2) * Math.min(dist, 60);
  const sc = clamp(halfView * 1.7 + 3, 4, 60);

  // the lantern catches on line 19, without being touched
  const litAt = vo(19);
  const lanternLit = clamp((t - litAt) / 0.5);
  // Kael steps in on line 20 and stops at the back of the line
  const stepIn = clamp((t - vo(20)) / 1.6);

  const actors: Actor[] = [
    { id: 'kael_3', pos: [KAEL[0] - 0.5 + 0.5 * stepIn, KAEL[1], KAEL[2] - 0.55 * stepIn], facing: -1, ground: true,
      spec: { ...HERO_KAEL, headDY: (HERO_KAEL.headDY ?? 0) + 0.8 * Math.sin(t * 2.1), look: 0.45 } },
    { id: 'clerk_3', pos: CLERK, facing: -1, ground: true, s: 1.04, spec: { ...CLERK_SPEC, headDY: (CLERK_SPEC.headDY ?? 0) + 0.6 * Math.sin(t * 1.8 + 1) } },
    { id: 'ice_3', pos: ICE, facing: 1, ground: true, s: 1.0, spec: { ...ICE_STUDENT, headDY: (ICE_STUDENT.headDY ?? 0) + 0.7 * Math.sin(t * 2.3 + 2), headRot: 0.22 } },
    { id: 'fire_3', pos: FIRE, facing: 1, ground: true, s: 1.02, spec: { ...FIRE_STUDENT, headDY: (FIRE_STUDENT.headDY ?? 0) + 0.7 * Math.sin(t * 2.0 + 3) } },
  ];
  console.log('ACTORS t=' + t.toFixed(2) + ' ' + actors.map((a) => a.id + '@' + a.pos.map((v) => v.toFixed(2)).join(',')).join(' | '));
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
      <FarHills />
      <FitBoxes boxes={[BOARD_BOX]} />
      <SquareFloor />
      <SquareWall p={[0, g(0, -8.2), -8.2]} />
      <NoticeBoard p={BOARD} yaw={0.12} />
      <KingPlaque p={PLAQUE} yaw={-0.14} />
      <Lantern p={LANT} lit={lanternLit} />
      <Crowd p={[-0.6, 0, -0.6]} n={9} seed={3} />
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

export const SquareVideo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#10141c' }}>
      <ThreeCanvas width={1080} height={1920} dpr={1} gl={{ antialias: false, preserveDrawingBuffer: true }} camera={{ fov: 40, position: [0, 2, 6] }} shadows>
        <Probe cam={sCam} dur={SLEN} name="s3" />
        <SquareScene t={frame / SFPS} frame={frame} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
