// The sample shot: the coin throw from scene 2, rebuilt as one shot that actually moves.
//
// Why this shot: it is the one Amin named. "Even when he throws the coin nothing happens, the coin just appears on the
// ground as a shape." Here the guard winds up, his arm swings, his legs step, the coin leaves his hand, flies on an arc,
// bounces twice and settles, and the seller bends down for it. Every one of those is a function of time in
// src/sample/shot.mjs, which is also what tools/sample_check.mjs measures for collisions.
import React from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { V3, clamp } from './cues';
import { Actor } from './cast';
import { charTexture, setFrame, setLook, CW, CH, PX, OY as CANVAS_OY, FEET, CharSpec } from './draw';
import { LitCard, LightPost, setCardLights, CardLight } from './lightkit';
import { setRimLights, lightSide } from './rimcard';
import { Figure3D } from './Figure3D';
import { MarketSet } from './market';
import { VPAL, vGround, VSky, Dust } from './village';
// plain ESM maths shared with tools/sample_check.mjs, so the check measures the numbers the renderer draws
import { camAt, coinAt, guardPose, sellerPose, guardFeet, sellerFeet, DUR, FPS } from './sample/shot.mjs';

const GUARD_SPEC: CharSpec = {
    coat: '#8E2A22', trousers: '#3A3038', accent: '#C9A24A', outfit: 'uniform', boots: true,
    hairStyle: 'slick', hairCol: '#2A2226', eyes: 'half', mouth: 'line', brow: 0.3, headRot: -0.08, headDY: -2,
    armL: 0.3, armR: 0.3, legL: 0.05, legR: -0.05, bendL: 20, bendR: 20, headShape: 'egg', headTilt: 0.02, bodyShape: 'barrel',
};
const SELLER_SPEC: CharSpec = {
    coat: '#6E7A66', trousers: '#4A4038', accent: '#D8C6A2', outfit: 'overalls', boots: false,
    hairStyle: 'side', hairCol: '#2E2620', eyes: 'dot', mouth: 'line', brow: 0.05, headRot: 0.06, headDY: 2,
    armL: 0.3, armR: 0.3, legL: 0.05, legR: -0.05, bendL: 20, bendR: 20, headShape: 'squircle', headTilt: -0.03, bodyShape: 'barrel',
};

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

let BLOB: THREE.Texture | null = null;
const blobTex = () => {
    if (BLOB) return BLOB;
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!;
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(0,0,0,0.9)'); gr.addColorStop(0.45, 'rgba(0,0,0,0.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128); BLOB = new THREE.CanvasTexture(c); return BLOB;
};

const Char: React.FC<{ a: Actor; cam: V3 }> = ({ a, cam }) => {
    const s = a.s ?? 1;
    const side = lightSide(a.pos, cam, 1.4 * s);
    const tex = charTexture(side ? { ...a.spec, shadeSide: (side > 0 ? -1 : 1) as 1 | -1 } : a.spec);
    const w = (CW / PX) * s, h = (CH / PX) * s;
    const feet = ((CH - FEET) / PX) * s;
    return <LitCard id={a.id} tex={tex} base={a.pos} w={w} h={h} yOff={-feet} pivot={1.0 * s} roll={a.roll ?? 0} cam={cam} shadow={false} texPx={[CW, CH]} tilt={0} />;
};

const CoinMesh: React.FC<{ t: number }> = ({ t }) => {
    const c = coinAt(t);
    const brass = React.useMemo(() => new THREE.MeshStandardMaterial({ color: '#C9A24A', roughness: 0.28, metalness: 0.9 }), []);
    return (
        <mesh material={brass} position={[c.p[0], c.p[1], c.p[2]]} rotation={[Math.PI / 2, c.spin, 0]} castShadow>
            <cylinderGeometry args={[0.045, 0.045, 0.008, 20]} />
        </mesh>
    );
};

const SampleScene: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
    setFrame(frame);
    setLook('locked', false);
    const c = camAt(t);
    const sd = sunDir();
    const camV = new THREE.Vector3(...c.p), lookV = new THREE.Vector3(...c.l);
    const dist = camV.distanceTo(lookV);
    const look = lookV.clone().sub(camV).normalize().multiplyScalar(Math.min(dist, 40)).add(camV);
    const sDist = 300, halfView = Math.tan(((c.f * Math.PI) / 180) / 2) * Math.min(dist, 60);
    const sc = clamp(halfView * 1.7 + 3, 4, 60);
    const card: CardLight[] = [{ dir: sd, col: VPAL.sun, i: VPAL.sunI * 1.12, rim: 0 }];
    const gf = guardFeet(), sf = sellerFeet();
    setCardLights(card, { amb: VPAL.amb, ambI: VPAL.ambI, at: gf as V3, level: 1.3 / VPAL.exp });
    setRimLights([{ dir: sd, col: VPAL.sun, s: VPAL.sunI * 0.15, shadow: false }]);

    const g = guardPose(t), s = sellerPose(t);
    const actors: Actor[] = [
        {
            id: 'guard_sample', pos: gf as V3, facing: -1, ground: true, spec: {
                ...GUARD_SPEC,
                armR: g.armR, armL: g.armL, legL: 0.05 + g.legL, legR: -0.05 + g.legR, bendR: g.bendR,
                lean: g.lean, headRot: g.head, headDY: (GUARD_SPEC.headDY ?? 0) + 0.6 * Math.sin(t * 2.1),
            },
        },
        {
            id: 'seller_sample', pos: sf as V3, facing: 1, ground: true, spec: {
                ...SELLER_SPEC,
                armR: s.armR, armL: s.armL, lean: s.lean, bodyY: s.bodyY, legBend: s.legBend,
                headRot: s.head, brow: s.brow, headDY: (SELLER_SPEC.headDY ?? 0) + 0.6 * Math.sin(t * 2.1 + 1.2),
            },
        },
    ];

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
            <VSky t={t} cam={c.p} />
            <MarketSet t={t} />
            <CoinMesh t={t} />
            {/* the figures are geometry now: a sphere head, a cylinder body and stick limbs, so the shadow is the
                figure's own shadow and the silhouette changes when he moves */}
            <Figure3D
                position={gf as [number, number, number]} facing={1}
                spec={{ skin: '#F6E3CE', coat: GUARD_SPEC.coat, trousers: GUARD_SPEC.trousers, accent: GUARD_SPEC.accent, hair: GUARD_SPEC.hairCol, vest: '#F2E6D2', scarf: '#C9A24A', armL: g.armL, armR: g.armR, legL: 0.05 + g.legL, legR: -0.05 + g.legR, headRot: g.head }}
                brow={0.45} mouth="line" look={0.4} />
            <Figure3D
                position={sf as [number, number, number]} facing={1}
                spec={{ skin: '#F6E3CE', coat: SELLER_SPEC.coat, trousers: SELLER_SPEC.trousers, accent: SELLER_SPEC.accent, hair: SELLER_SPEC.hairCol, vest: '#D8C6A2', armL: s.armL, armR: s.armR, legL: 0.05, legR: -0.05, headRot: s.head }}
                brow={s.brow} mouth="line" look={0.4} />
            <Dust t={t} />
            <LightPost fd={c.f} ap={11} bloom={0.16} expo={VPAL.exp} metal={1.0} />
        </>
    );
};

export const SampleCoinVideo: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill style={{ backgroundColor: '#10141c' }}>
            <ThreeCanvas width={1080} height={1920} dpr={1} gl={{ antialias: false, preserveDrawingBuffer: true }} camera={{ fov: 40, position: [0, 2, 6] }} shadows>
                <SampleScene t={frame / FPS} frame={frame} />
            </ThreeCanvas>
        </AbsoluteFill>
    );
};
export const SAMPLE_FPS = FPS;
export const SAMPLE_DUR = DUR;
