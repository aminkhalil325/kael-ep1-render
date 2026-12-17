// Episode 1, scene 5 (65-77 s, lines 30-34): the yard where a small stone moves for the first time.
// Only dust and small stones in episode 1 (the document's rule): nothing here is bigger than a fist, and nothing flies.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3 } from './cues';
import { tm } from './tex3';
import { VPAL, vGround, stoneTex, dirtTex, plasterTex, woodTex, VSky, FarHills, Dust, Barrels } from './village';

// a pile of small stones, the kind his father's trade leaves behind
export const StoneHeap: React.FC<{ p: V3; n?: number; seed?: number }> = ({ p, n = 14, seed = 5 }) => {
  const stone = tm('yhstone', stoneTex(), { rough: 0.92, color: '#B3A493' });
  const list = useMemo(() => {
    const out: { x: number; y: number; z: number; s: number; r: number }[] = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + seed;
      const rad = 0.15 + ((i * 41 + seed) % 11) * 0.055;
      const h = Math.floor(i / 5) * 0.11;
      out.push({
        x: Math.cos(a) * rad, y: 0.06 + h + ((i * 13) % 5) * 0.012, z: Math.sin(a) * rad * 0.8,
        s: 0.075 + ((i * 7 + seed) % 5) * 0.012, r: ((i * 29) % 17) * 0.37,
      });
    }
    return out;
  }, [n, seed]);
  return (
    <group position={p}>
      {list.map((s, i) => (
        <mesh key={i} material={stone} position={[s.x, s.y, s.z]} rotation={[s.r, s.r * 0.7, s.r * 0.4]} scale={[s.s, s.s * 0.82, s.s]} castShadow receiveShadow>
          <dodecahedronGeometry args={[1, 0]} />
        </mesh>
      ))}
    </group>
  );
};

// the one stone that moves: it travels a short distance toward Kael's open hand and stops, then a second one follows
export const MovingStone: React.FC<{ p: V3; from: V3; u: number; hop?: number }> = ({ p, from, u, hop = 0 }) => {
  const stone = tm('yhstone', stoneTex(), { rough: 0.92, color: '#B3A493' });
  const k = Math.min(1, Math.max(0, u));
  const x = from[0] + (p[0] - from[0]) * k;
  const z = from[2] + (p[2] - from[2]) * k;
  const y = from[1] + (p[1] - from[1]) * k + Math.sin(k * Math.PI) * hop;
  return (
    <mesh material={stone} position={[x, y, z]} rotation={[k * 1.2, k * 0.8, k * 0.5]} scale={[0.09, 0.075, 0.09]} castShadow receiveShadow>
      <dodecahedronGeometry args={[1, 0]} />
    </mesh>
  );
};

// a low wall round the yard, and the house behind it
export const YardWall: React.FC<{ p: V3; len?: number }> = ({ p, len = 10 }) => {
  const stone = tm('ywwall', stoneTex(), { rough: 0.92, color: '#B7A38C' });
  const plaster = tm('ywplaster', plasterTex(), { rough: 0.95, color: '#C69A6A' });
  const wood = tm('ywwood', woodTex(), { rough: 0.85, color: '#4E6E86' });
  return (
    <group position={p}>
      <mesh material={plaster} position={[0, 2.0, -4.5]} castShadow receiveShadow><boxGeometry args={[len, 4.0, 0.6]} /></mesh>
      <mesh material={wood} position={[-1.2, 1.0, -4.16]} castShadow receiveShadow><boxGeometry args={[1.1, 2.0, 0.1]} /></mesh>
      <mesh material={stone} position={[0, 0.42, 1.6]} castShadow receiveShadow><boxGeometry args={[len, 0.84, 0.36]} /></mesh>
      <mesh material={stone} position={[0, 0.9, 1.6]} castShadow><boxGeometry args={[len, 0.1, 0.44]} /></mesh>
    </group>
  );
};

export const YardSet: React.FC<{ t: number; cam: V3 }> = ({ t, cam }) => (
  <>
    <VSky t={t} cam={cam} />
    <FarHills />
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={tm('yydirt', dirtTex(), { rough: 0.96, color: '#C9A277' })}>
      <planeGeometry args={[80, 80]} />
    </mesh>
    <YardWall p={[0, vGround(0, 0), 0]} len={11} />
    <Barrels p={[3.0, vGround(3.0, -2.4), -2.4]} />
    <Dust t={t} />
  </>
);
