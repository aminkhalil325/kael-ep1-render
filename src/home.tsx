// Episode 1, scene 4 (51-65 s, lines 25-29): the price of the trip. Kael comes home with the announcement; his father
// reads it and looks at his tools; in the morning the tools are out for sale and his mother has packed a food bag.
// Same locked look and light as the village; the palette is VPAL, nothing new is invented here.
import React from 'react';
import * as THREE from 'three';
import { V3 } from './cues';
import { tm } from './tex3';
import { VPAL, vGround, plasterTex, woodTex, stoneTex, dirtTex, VSky, FarHills, Dust } from './village';

// ---------------------------------------------------------------- the house wall, its door and its window
export const HomeWall: React.FC<{ p: V3 }> = ({ p }) => {
  const plaster = tm('hmplaster', plasterTex(), { rough: 0.95, color: '#C69A6A' });
  const wood = tm('hmwood', woodTex(), { rough: 0.85 });
  const stone = tm('hmstone', stoneTex(), { rough: 0.9 });
  return (
    <group position={p}>
      <mesh material={plaster} position={[0, 2.1, 0]} castShadow receiveShadow><boxGeometry args={[9.4, 4.2, 0.6]} /></mesh>
      {/* door: a warm blue, the same blue as the village doors, so the two places read as one world */}
      <mesh material={tm('hmdoor', woodTex(), { rough: 0.8, color: '#4E6E86' })} position={[-0.5, 1.05, 0.34]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 2.1, 0.1]} />
      </mesh>
      <mesh material={stone} position={[-0.5, 2.16, 0.34]}><boxGeometry args={[1.5, 0.16, 0.16]} /></mesh>
      {/* window with a shutter */}
      <mesh material={wood} position={[1.9, 1.75, 0.33]} castShadow><boxGeometry args={[1.1, 0.9, 0.08]} /></mesh>
      <mesh material={tm('hmglass', null, { color: '#2A2A32', rough: 0.35 })} position={[1.9, 1.75, 0.37]}><planeGeometry args={[0.92, 0.72]} /></mesh>
      {/* a step and a swept threshold */}
      <mesh material={stone} position={[-0.5, 0.09, 0.75]} receiveShadow><boxGeometry args={[2.2, 0.18, 0.9]} /></mesh>
    </group>
  );
};

// ---------------------------------------------------------------- his father's bench: a work top, legs, and the tools
export const WorkBench: React.FC<{ p: V3; yaw: number }> = ({ p, yaw }) => {
  const wood = tm('wbwood', woodTex(), { rough: 0.82 });
  return (
    <group position={p} rotation={[0, yaw, 0]}>
      <mesh material={wood} position={[0, 0.86, 0]} castShadow receiveShadow><boxGeometry args={[2.2, 0.12, 0.85]} /></mesh>
      {[[-0.95, -0.32], [0.95, -0.32], [-0.95, 0.32], [0.95, 0.32]].map(([x, z], i) => (
        <mesh key={i} material={wood} position={[x, 0.42, z]} castShadow><boxGeometry args={[0.1, 0.86, 0.1]} /></mesh>
      ))}
      {/* a shelf underneath with stock */}
      <mesh material={wood} position={[0, 0.28, 0]} castShadow receiveShadow><boxGeometry args={[2.0, 0.06, 0.7]} /></mesh>
      {[-0.6, -0.2, 0.3].map((x, i) => (
        <mesh key={'s' + i} material={tm('wbstone' + i, stoneTex(), { rough: 0.9, color: '#B0A292' })} position={[x, 0.4, 0.05]} castShadow>
          <boxGeometry args={[0.26, 0.2, 0.26]} />
        </mesh>
      ))}
    </group>
  );
};

// ---------------------------------------------------------------- the tools laid out for sale, on a cloth on the ground
export const ToolsForSale: React.FC<{ p: V3; spread?: number }> = ({ p, spread = 1 }) => {
  const cloth = tm('tscloth', null, { color: '#B9A88E', rough: 0.96, side: THREE.DoubleSide });
  const iron = tm('tsiron', null, { color: '#5A5A60', rough: 0.5, metal: 0.6 });
  const wood = tm('tswood', woodTex(), { rough: 0.85 });
  const items = [
    { x: -0.34, z: 0.06, w: 0.06, h: 0.05, d: 0.44, kind: 'chisel' },
    { x: -0.12, z: 0.02, w: 0.07, h: 0.05, d: 0.36, kind: 'chisel' },
    { x: 0.12, z: 0.08, w: 0.1, h: 0.07, d: 0.3, kind: 'mallet' },
    { x: 0.36, z: 0.02, w: 0.05, h: 0.04, d: 0.4, kind: 'chisel' },
  ];
  return (
    <group position={p} scale={[spread, 1, spread]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0]} material={cloth} receiveShadow>
        <planeGeometry args={[1.5, 0.95]} />
      </mesh>
      {items.map((it, i) => (
        <group key={i} position={[it.x, 0.02, it.z]} rotation={[0, (i % 2 ? 0.12 : -0.08), 0]}>
          <mesh material={iron} position={[0, it.h / 2, 0]} castShadow receiveShadow><boxGeometry args={[it.w, it.h, it.d * 0.62]} /></mesh>
          {it.kind === 'mallet'
            ? <mesh material={wood} position={[0, it.h / 2, -it.d * 0.4]} castShadow><boxGeometry args={[0.16, 0.11, 0.16]} /></mesh>
            : <mesh material={wood} position={[0, it.h / 2, -it.d * 0.42]} castShadow><cylinderGeometry args={[it.w * 0.7, it.w * 0.7, 0.2, 10]} /></mesh>}
        </group>
      ))}
    </group>
  );
};

// ---------------------------------------------------------------- the food bag his mother ties, and a stool
export const FoodBag: React.FC<{ p: V3; tie?: number }> = ({ p, tie = 1 }) => {
  const cloth = tm('fbbag', null, { color: '#D8C6A2', rough: 0.95 });
  return (
    <group position={p} scale={[1, 0.85 + 0.15 * tie, 1]}>
      <mesh material={cloth} position={[0, 0.2, 0]} castShadow receiveShadow><capsuleGeometry args={[0.17, 0.24, 6, 12]} /></mesh>
      <mesh material={tm('fbstring', null, { color: '#7A6A52', rough: 0.9 })} position={[0, 0.38, 0]}><torusGeometry args={[0.1, 0.014, 8, 14]} /></mesh>
    </group>
  );
};

export const Stool: React.FC<{ p: V3 }> = ({ p }) => {
  const wood = tm('stwood', woodTex(), { rough: 0.85 });
  return (
    <group position={p}>
      <mesh material={wood} position={[0, 0.42, 0]} castShadow receiveShadow><cylinderGeometry args={[0.22, 0.22, 0.06, 12]} /></mesh>
      {[0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2;
        return <mesh key={i} material={wood} position={[Math.cos(a) * 0.14, 0.21, Math.sin(a) * 0.14]} rotation={[Math.cos(a) * 0.1, 0, Math.sin(a) * 0.1]} castShadow>
          <cylinderGeometry args={[0.028, 0.028, 0.42, 8]} /></mesh>;
      })}
    </group>
  );
};

// ---------------------------------------------------------------- the yard
export const HomeYard: React.FC<{ t: number; cam: V3 }> = ({ t, cam }) => (
  <>
    <VSky t={t} cam={cam} />
    <FarHills />
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={tm('hydirt', dirtTex(), { rough: 0.96, color: '#C69A6A' })}>
      <planeGeometry args={[80, 80]} />
    </mesh>
    <HomeWall p={[0, vGround(0, -3), -3]} />
    <WorkBench p={[-1.7, vGround(-1.7, -2.4), -2.4]} yaw={0.06} />
    <ToolsForSale p={[-1.1, vGround(-1.1, -1.5), -1.5]} />
    <FoodBag p={[1.85, vGround(1.85, -1.7), -1.7]} />
    <Stool p={[1.35, vGround(1.35, -2.3), -2.3]} />
    <Dust t={t} />
  </>
);
