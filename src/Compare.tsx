// The silhouette proof: the card's own drawing, the new figure from the front, and the new figure at three-quarter,
// at the same height on the same ground. If the outlines do not match, this image says so.
import React from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { AbsoluteFill } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { charTexture, CW, CH, PX, FEET, CharSpec } from './draw';
import { Figure3D } from './Figure3D';

const GUARD: CharSpec = {
    coat: '#8E2A22', trousers: '#3A3038', accent: '#C9A24A', outfit: 'uniform', boots: true,
    hairStyle: 'slick', hairCol: '#2A2226', eyes: 'half', mouth: 'line', brow: 0.3, headRot: -0.08, headDY: -2,
    armL: 0.3, armR: 0.3, legL: 0.05, legR: -0.05, bendL: 20, bendR: 20, headShape: 'egg', headTilt: 0.02, bodyShape: 'barrel',
};
const SPEC = {
    skin: '#F6E3CE', coat: '#8E2A22', trousers: '#3A3038', accent: '#C9A24A', hair: '#2A2226',
    vest: '#F2E6D2', scarf: '#C9A24A', bootCol: '#2B1E16',
    armL: 0.3, armR: 0.3, legL: 0.05, legR: -0.05, headRot: -0.08,
};

const Cam: React.FC<{ zoom: number }> = ({ zoom }) => {
    const { camera } = useThree();
    React.useMemo(() => {
        const c = camera as THREE.OrthographicCamera;
        c.position.set(0, 0.95, 8); c.lookAt(0, 0.95, 0); c.zoom = zoom; c.near = 0.1; c.far = 100;
        c.updateProjectionMatrix();
    }, [camera, zoom]);
    return null;
};

const Card: React.FC<{ x: number }> = ({ x }) => {
    const tex = React.useMemo(() => charTexture(GUARD), []);
    const w = CW / PX, h = CH / PX;
    const cx = (CW / 2 - 128) / PX;             // the drawing's centre is at x = 128 px, not the canvas centre
    const cy = -(CH - FEET) / PX + h / 2;       // the soles sit on y = 0
    return (
        <mesh position={[x + cx, cy, 0]}>
            <planeGeometry args={[w, h]} />
            <meshBasicMaterial map={tex} transparent toneMapped={false} />
        </mesh>
    );
};

const Scene: React.FC = () => (
    <>
        <color attach="background" args={['#EDE6DA']} />
        <ambientLight intensity={1.5} />
        <directionalLight position={[-3, 5, 4]} intensity={2.2} />
        <directionalLight position={[4, 2, -2]} intensity={0.5} />
        <Card x={-1.45} />
        <Figure3D spec={SPEC} position={[0, 0, 0]} />
        <group position={[1.45, 0, 0]} rotation={[0, -0.62, 0]}>
            <Figure3D spec={SPEC} />
        </group>
    </>
);

export const Compare: React.FC = () => (
    <AbsoluteFill style={{ backgroundColor: '#EDE6DA' }}>
        <ThreeCanvas width={1600} height={900} dpr={1} orthographic camera={{ zoom: 391, position: [0, 0.95, 8], near: 0.1, far: 100 }} gl={{ antialias: true, preserveDrawingBuffer: true }}>
            <Cam zoom={391} />
            <Scene />
        </ThreeCanvas>
    </AbsoluteFill>
);
