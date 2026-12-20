// The coin-bend shot: one guard, alone, in the market, bending for a coin at his feet and standing up with it.
// The market is built first and the character is animated inside it; nothing here is a card.
import React from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { V3, clamp } from './cues';
import { Figure3D } from './Figure3D';
import { Stall, Sacks, Scale, Cart, Kerb, Coin } from './market';
import { VPAL, VSky, Dust } from './village';
import { LightPost } from './lightkit';
import { camAt, pose, coinAt, guardFeet, CRATE, DUR, FPS } from './sample/bend.mjs';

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

const BendScene: React.FC<{ t: number }> = ({ t }) => {
    const c = camAt(t);
    const sd = sunDir();
    const camV = new THREE.Vector3(...c.p), lookV = new THREE.Vector3(...c.l);
    const dist = camV.distanceTo(lookV);
    const look = lookV.clone().sub(camV).normalize().multiplyScalar(Math.min(dist, 40)).add(camV);
    const sDist = 300, halfView = Math.tan(((c.f * Math.PI) / 180) / 2) * Math.min(dist, 60);
    const sc = clamp(halfView * 1.7 + 3, 4, 60);
    const gf = guardFeet();
    const p = pose(t);
    const coin = coinAt(t);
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
            {/* the market, built for a portrait frame: a stall on each side of the lane, both of them close enough
                to read, goods on the counters, sacks and a cart in the middle distance, nothing in the near field */}
            <Stall p={[3.05, 0, -7.55]} yaw={-Math.PI / 2} w={2.6} d={1.5} cloth="#B8442F" />
            <Stall p={[0.28, 0, -9.95]} yaw={Math.PI / 2} w={2.4} d={1.4} cloth="#C8553D" />
            <Sacks p={[2.95, 0, -9.55]} n={5} seed={3} />
            <Scale p={[-0.15, 0, -8.25]} />
            <Cart p={[1.35, 0, -12.4]} yaw={0.08} t={t} />
            {/* the crate the coin sits on: at his left, at the height his hand reaches */}
            <group position={CRATE as [number, number, number]}>
                <mesh position={[0, 0.155, 0]} material={new THREE.MeshStandardMaterial({ color: '#8A6A44', roughness: 0.9 })} castShadow receiveShadow>
                    <boxGeometry args={[0.44, 0.31, 0.42]} />
                </mesh>
                <mesh position={[0, 0.325, 0]} material={new THREE.MeshStandardMaterial({ color: '#9C7A50', roughness: 0.85 })} castShadow>
                    <boxGeometry args={[0.48, 0.03, 0.46]} />
                </mesh>
            </group>
            <group position={coin.p as [number, number, number]} scale={1.35}>
                <Coin p={[0, 0, 0] as V3} />
            </group>
            <Figure3D
                position={gf as [number, number, number]} facing={1}
                spec={{
                    skin: '#F6E3CE', coat: '#8E2A22', trousers: '#3A3038', accent: '#C9A24A', hair: '#2A2226',
                    vest: '#F2E6D2', scarf: '#C9A24A', bootCol: '#2B1E16',
                    armL: p.armL, armR: p.armR, legL: p.legL, legR: p.legR, headRot: p.head, lean: p.lean, crouch: p.crouch,
                }}
                brow={0.45} mouth="line" />
            <Dust t={t} />
            <LightPost fd={c.f} ap={11} bloom={0.16} expo={VPAL.exp} metal={1.0} />
        </>
    );
};

export const CoinBendVideo: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill style={{ backgroundColor: '#10141c' }}>
            <ThreeCanvas width={1080} height={1920} dpr={1} gl={{ antialias: false, preserveDrawingBuffer: true }} camera={{ fov: 40, position: [0, 2, 6] }} shadows>
                <BendScene t={frame / FPS} />
            </ThreeCanvas>
        </AbsoluteFill>
    );
};
export const BEND_FPS = FPS;
export const BEND_DUR = DUR;
