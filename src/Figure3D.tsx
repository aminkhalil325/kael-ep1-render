// A figure built the way the reference builds one: a sphere head, a cylinder body and stick limbs, in real geometry
// rather than drawn on a flat card. The card was why the figure read as paper, why its shadow could only be a slab, and
// why its silhouette was the same from every angle.
//
// The face stays a drawing, but it is drawn onto the sphere as a texture, so it turns with the head instead of sitting
// on a billboard. Limbs are cylinders hinged at shoulder and hip, so an angle is a limb doing something.
import React from 'react';
import * as THREE from 'three';

export type FigureSpec = {
    skin: string;        // the head
    coat: string;        // the body
    trousers: string;    // the legs
    accent?: string;     // a belt or trim
    hair?: string;
    armL: number; armR: number; legL: number; legR: number;
    lean?: number; headRot?: number;
    height?: number;     // metres, soles to crown
};

// the face, drawn once per expression key and cached: eyes, brow, mouth, flat features on the sphere
const faceCache = new Map<string, THREE.CanvasTexture>();
const faceTex = (brow: number, mouth: 'line' | 'smile' | 'open', look: number) => {
    const key = `${brow}|${mouth}|${look}`;
    const hit = faceCache.get(key);
    if (hit) return hit;
    const c = document.createElement('canvas'); c.width = 512; c.height = 256;
    const g = c.getContext('2d')!;
    g.clearRect(0, 0, 512, 256);
    g.strokeStyle = '#241B22'; g.fillStyle = '#241B22'; g.lineCap = 'round';
    // the front of the sphere is the middle of the texture
    const cx = 256, ey = 132;
    // eyes
    for (const dx of [-34, 34]) {
        g.beginPath(); g.ellipse(cx + dx, ey, 11, 13, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(cx + dx + 3 + look * 4, ey - 4, 3.4, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#241B22';
    }
    // brows
    g.lineWidth = 7;
    for (const [dx, tilt] of [[-34, 1], [34, -1]] as [number, number][]) {
        g.beginPath(); g.moveTo(cx + dx - 15, ey - 28 + tilt * brow * 12);
        g.lineTo(cx + dx + 15, ey - 28 - tilt * brow * 12); g.stroke();
    }
    // mouth
    g.lineWidth = 6;
    if (mouth === 'line') { g.beginPath(); g.moveTo(cx - 17, 176); g.lineTo(cx + 17, 176); g.stroke(); }
    else if (mouth === 'smile') { g.beginPath(); g.arc(cx, 164, 20, 0.25 * Math.PI, 0.75 * Math.PI); g.stroke(); }
    else { g.beginPath(); g.ellipse(cx, 176, 14, 17, 0, 0, Math.PI * 2); g.fill(); }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    faceCache.set(key, t);
    return t;
};

const mat = (col: string, rough = 0.75) => new THREE.MeshStandardMaterial({ color: col, roughness: rough });

// a limb: a cylinder from its joint, swung by an angle (0 = straight down, + swings forward)
const Limb: React.FC<{ at: [number, number, number]; len: number; r: number; ang: number; col: string; side?: number }> = ({ at, len, r, ang, col, side = 1 }) => (
    <group position={at} rotation={[ang * 0.35, 0, -ang * side]}>
        <mesh position={[0, -len / 2, 0]} material={mat(col)} castShadow>
            <cylinderGeometry args={[r * 0.9, r, len, 10]} />
        </mesh>
        <mesh position={[0, -len, 0]} material={mat(col)} castShadow>
            <sphereGeometry args={[r * 1.25, 10, 8]} />
        </mesh>
    </group>
);

export const Figure3D: React.FC<{ spec: FigureSpec; brow?: number; mouth?: 'line' | 'smile' | 'open'; look?: number; position?: [number, number, number]; facing?: 1 | -1 }> = ({ spec, brow = 0.2, mouth = 'line', look = 0.4, position = [0, 0, 0], facing = 1 }) => {
    const H = spec.height ?? 2.15;
    // the reference's proportion: the head is about a fifth of the height, sitting on a body that is most of the rest
    const headR = H * 0.118;
    const bodyH = H * 0.46;
    const legH = H * 0.42;
    const shoulderY = legH + bodyH * 0.92;
    const hipY = legH;
    return (
        <group position={position} rotation={[0, facing === 1 ? 0 : Math.PI, 0]}>
            {/* legs */}
            <Limb at={[-0.11, hipY, 0]} len={legH} r={0.085} ang={spec.legL} col={spec.trousers} side={1} />
            <Limb at={[0.11, hipY, 0]} len={legH} r={0.085} ang={spec.legR} col={spec.trousers} side={1} />
            {/* the body: a cylinder with volume, not a card */}
            <mesh position={[0, legH + bodyH / 2, 0]} material={mat(spec.coat)} castShadow>
                <cylinderGeometry args={[0.175, 0.225, bodyH, 18]} />
            </mesh>
            {/* belt */}
            <mesh position={[0, legH + bodyH * 0.18, 0]} material={mat(spec.accent ?? '#3A3038')} castShadow>
                <cylinderGeometry args={[0.232, 0.232, 0.09, 18]} />
            </mesh>
            {/* arms */}
            <Limb at={[-0.245, shoulderY, 0]} len={H * 0.36} r={0.075} ang={spec.armL} col={spec.coat} side={-1} />
            <Limb at={[0.245, shoulderY, 0]} len={H * 0.36} r={0.075} ang={spec.armR} col={spec.coat} side={1} />
            {/* the head: a sphere, with the face drawn on it and turned with it */}
            <group position={[0, shoulderY + headR * 0.9, 0]} rotation={[0, spec.headRot ?? 0, 0]}>
                <mesh material={mat(spec.skin, 0.6)} castShadow>
                    <sphereGeometry args={[headR, 24, 18]} />
                </mesh>
                {/* the features are drawn flat on the sphere as small solids sitting on its surface, so they turn
                    with the head and survive every angle: two eyes, two brows, a mouth */}
                {spec.hair && (
                    <mesh position={[0, headR * 0.18, 0]} material={mat(spec.hair)} castShadow>
                        <sphereGeometry args={[headR * 1.01, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.38]} />
                    </mesh>
                )}
                {[-1, 1].map((sx) => (
                    <mesh key={'eye' + sx} position={[sx * headR * 0.34, headR * 0.06, headR * 0.96]}>
                        <sphereGeometry args={[headR * 0.115, 10, 8]} />
                        <meshBasicMaterial color="#241B22" />
                    </mesh>
                ))}
                {[-1, 1].map((sx) => (
                    <mesh key={'brow' + sx} position={[sx * headR * 0.34, headR * 0.30 - brow * headR * 0.10, headR * 0.93]} rotation={[0, 0, sx * brow * 0.35]}>
                        <boxGeometry args={[headR * 0.34, headR * 0.075, headR * 0.05]} />
                        <meshBasicMaterial color="#241B22" />
                    </mesh>
                ))}
                <mesh position={[0, -headR * 0.34, headR * 0.97]} rotation={[0, 0, mouth === 'smile' ? 0 : 0]}>
                    <boxGeometry args={[headR * (mouth === 'open' ? 0.22 : 0.38), headR * (mouth === 'open' ? 0.16 : 0.06), headR * 0.05]} />
                    <meshBasicMaterial color="#241B22" />
                </mesh>
            </group>
        </group>
    );
};
