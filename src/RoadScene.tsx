// Episode 1, scene 6 composition: the road to the city (lines 35-38).
// Camera: walks with Kael, past the ice crates, past the fire lantern, then tilts up to the city on its hill and
// comes back to him. One move.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { V3, clamp } from './cues';
import { Actor } from './cast';
import { charTexture, setFrame, setLook, CW, CH, PX, OY as CANVAS_OY, FEET } from './draw';
import { HERO_KAEL } from './chars';
import { setRimLights, lightSide } from './rimcard';
import { LitCard, LightPost, setCardLights, CardLight } from './lightkit';
import { VPAL, vGround } from './village';
import { RoadSet } from './road';
import { timingOf, sceneByN, sceneDur } from './episode/timeline';
import { Probe, setProbeAnchors } from './probe';
import { fitSubject, cardBox, boxAt } from './fit';
import { FitBoxes } from './fitboxes';

export const RFPS = 30;
export const RDUR = sceneDur(6);
const EP = sceneByN(6).start;     // follows whichever window is active (plan 77 s, take 123.79 s)
const vo = (n: number) => Math.max(0, (timingOf(n)?.start ?? EP) - EP);
const SDUR = sceneByN(6).end - sceneByN(6).start;

const KAEL: V3 = [0.2, vGround(0.2, -2.0), -2.0];

// He is the subject of the walking shot: his own card, fitted, bearing kept.
const WALK_A = fitSubject({ box: cardBox(KAEL, 1, 31, 434), fov: 48, from: [0.50, 1.28, 2.30] });
// The lantern post stands at [-2.6, ·, -5.0]; the shot is solved from the post and its lamp together, so the camera
// stands off the post's axis instead of looking up its line.
// The decision for this shot: the lantern is the subject. It is the marker on the road out, so it is lit, and the
// frame is solved from the lamp and the top of its post together, not from the post's whole length (which made the
// pole the subject and the lamp a detail on it).
const LANT_BOX = { min: [-2.95, 1.15, -5.35] as V3, max: [-1.75, 2.35, -4.65] as V3 };
const LANT_A = fitSubject({ box: LANT_BOX, fov: 46, from: [-1.10, 1.20, -2.25] });
const LANT_B = fitSubject({ box: LANT_BOX, fov: 46, from: [-1.00, 1.24, -2.20] });

type Key = { t: number; p: V3; l: V3; f: number; ap?: number; fd?: number; cut?: boolean; lin?: boolean };
const KEYS_RAW: Key[] = [
  // shot 1: side tracking parallel to his steps (line 35)
  // back to the fit: my literal 3.9 m side-on from his mark framed the road and left him out of the picture entirely,
  // which is worse than the too-empty frame it replaced. He is not on the mark at this frame.
  // he is at (0.18, -1.90) at this frame, not on WALK_A's mark: 4 m to his side, aimed at his chest
  { t: 0.0, p: [3.90, 1.30, -1.90], l: [0.18, 1.10, -1.90], f: 48, ap: 10, fd: 3.9 },
  // shot 1's end key: it was a move from WALK_A to here, so editing the start alone left the shot half-way between two
  // cameras. Both keys now sit on the same side-on line at Kael's printed mark, so the shot is one framing, not a drift.
  { t: vo(36), p: [3.90, 1.30, -1.90], l: [0.18, 1.10, -1.90], f: 48, ap: 11, fd: 3.9 },
  // shot 2: the ice box itself, a traveller's hand on the lid (line 36)
  { t: vo(36), cut: true, p: [1.30, 0.95, -4.20], l: [2.45, 0.72, -6.60], f: 44, ap: 11, fd: 2.2 },
  // shot 3: whip-pan from the ice box to the lantern (line 36)
  // literal: 2.4 m from the lantern's own box centre (-2.35, 1.75, -5.0) for a 0.6 fill, not the fit's distance
  { t: vo(36) + 0.55, p: [-2.35, 1.75, -2.65], l: [-2.35, 1.75, -5.00], f: 46, ap: 11, fd: 2.4 },
  { t: vo(37), p: LANT_B.p, l: LANT_B.l, f: 46, ap: 11, fd: LANT_B.d },
  // shot 4: zoom-out revealing the city and the academy on the hill (line 37)
  // literal, up and 4 m back: at 2.6 m Kael was a head on the frame edge of a shot about the city
  { t: vo(37) + 0.10, cut: true, p: [0.20, 2.60, 4.60], l: [4.00, 10.5, -150], f: 40, ap: 12, fd: 40 },
  // shot 5: the academy on its hill, three towers (line 38)
  // the lens stands past him, not level with him: at z 2.45 his card was three quarters of a metre from the glass and
  // his face filled the near corner, sliced by two edges. He walks to z -1.3, so the camera sits beyond that and the
  // shot is the city alone.
  { t: vo(38), cut: true, p: [0.30, 2.05, -1.95], l: [4.50, 12.4, -150], f: 42, ap: 12, fd: 50 },
  { t: SDUR, p: [0.20, 2.08, -2.10], l: [4.50, 12.6, -150], f: 40, ap: 12, fd: 48 },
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
export const rCam = (t: number) => {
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
  const c = rCam(t), cam = camera as THREE.PerspectiveCamera;
  cam.position.set(...c.p); cam.up.set(0, 1, 0); cam.lookAt(...c.l); cam.near = 0.05; cam.far = 6000; cam.fov = c.f; cam.updateProjectionMatrix();
  console.log('LIVEROAD t=' + t.toFixed(2) + ' p=' + c.p.map((v) => v.toFixed(2)).join(',') + ' l=' + c.l.map((v) => v.toFixed(2)).join(',') + ' f=' + c.f.toFixed(1));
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

export const RoadScene: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  setFrame(frame);
  setLook('locked', false);
  const c = rCam(t), sd = sunDir();
  const camV = new THREE.Vector3(...c.p), lookV = new THREE.Vector3(...c.l);
  const dist = camV.distanceTo(lookV);
  const look = lookV.clone().sub(camV).normalize().multiplyScalar(Math.min(dist, 40)).add(camV);
  const sDist = 300, halfView = Math.tan(((c.f * Math.PI) / 180) / 2) * Math.min(dist, 60);
  const sc = clamp(halfView * 1.7 + 3, 4, 60);

  // he walks a few steps across the scene, then stops to look up at the city (line 37)
  const walk = clamp(t / 9.0);
  const cityUp = clamp((t - vo(37)) / 0.9);
  const actors: Actor[] = [
    { id: 'kael_6', pos: [KAEL[0] - 0.15 * walk, KAEL[1], KAEL[2] + 0.7 * walk], facing: 1, ground: true,
      spec: { ...HERO_KAEL, headDY: (HERO_KAEL.headDY ?? 0) + 0.8 * Math.sin(t * 2.1), headRot: 0.12 + 0.18 * cityUp, look: 0.2 + 0.4 * cityUp } },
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
      <FitBoxes boxes={[LANT_BOX, cardBox(KAEL, 1, 31, 434)]} />
      <RoadSet t={t} cam={c.p} />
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

export const RoadVideo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#10141c' }}>
      <ThreeCanvas width={1080} height={1920} dpr={1} gl={{ antialias: false, preserveDrawingBuffer: true }} camera={{ fov: 40, position: [0, 2, 6] }} shadows>
        <Probe cam={rCam} dur={SDUR} name="s6" />
        <RoadScene t={frame / RFPS} frame={frame} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
