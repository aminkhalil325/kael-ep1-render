// Episode 1, scene 2: the Earth-kingdom market (lines 8-14). A narrow dirt market with wooden stalls, flour
// sacks, a brass scale, a stone road down the middle, and the Fire caravan coming in under red banners.
// Pieces only for now: the camera keys and the cast go in next, once the set renders clean.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3 } from './cues';
import { tm } from './tex3';
import { dirtTex, stoneTex, woodTex, plasterTex } from './village';

// ---------------------------------------------------------------- a stall: four posts, a cloth roof, a counter, goods
export const Stall: React.FC<{ p: V3; yaw: number; w?: number; d?: number; cloth?: string }> = ({ p, yaw, w = 2.6, d = 1.6, cloth = '#C8553D' }) => {
  const beam = tm('mkbeam', woodTex(), { rough: 0.85 });
  const clothM = tm('mkcloth' + cloth, null, { color: cloth, rough: 0.92, side: THREE.DoubleSide });
  const counter = tm('mkcounter', woodTex(), { rough: 0.8 });
  const goods = [tm('mkgoods1', null, { color: '#B08A4E', rough: 0.85 }), tm('mkgoods2', null, { color: '#7E5236', rough: 0.85 }), tm('mkgoods3', null, { color: '#6A7444', rough: 0.85 })];
  return (
    <group position={p} rotation={[0, yaw, 0]}>
      {[[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]].map(([x, z], i) => (
        <mesh key={i} material={beam} position={[x, 1.1, z]} castShadow><boxGeometry args={[0.1, 2.2, 0.1]} /></mesh>
      ))}
      <mesh material={clothM} position={[0, 2.15, 0]} rotation={[-0.06, 0, 0]} castShadow receiveShadow><planeGeometry args={[w + 0.5, d + 0.5]} /></mesh>
      <mesh material={counter} position={[0, 0.85, 0.1]} castShadow receiveShadow><boxGeometry args={[w, 0.1, d * 0.8]} /></mesh>
      {[-w * 0.28, 0, w * 0.28].map((x, i) => (
        <mesh key={'g' + i} material={goods[i]} position={[x, 0.96, 0.12]} scale={[1, 0.55, 0.8]} castShadow receiveShadow><sphereGeometry args={[0.17, 12, 10]} /></mesh>
      ))}
      {[-w * 0.14, w * 0.14].map((x, i) => (
        <mesh key={'b' + i} material={counter} position={[x, 1.0, -0.16]} castShadow><cylinderGeometry args={[0.15, 0.12, 0.14, 12, 1, true]} /></mesh>
      ))}
      <mesh material={counter} position={[0, 0.42, -d * 0.3]} castShadow><boxGeometry args={[w * 0.8, 0.84, 0.1]} /></mesh>
    </group>
  );
};

// ---------------------------------------------------------------- flour sacks stacked against a wall or a stall
export const Sacks: React.FC<{ p: V3; n?: number; seed?: number }> = ({ p, n = 5, seed = 1 }) => {
  const sack = tm('mksack', null, { color: '#D8C6A2', rough: 0.95 });
  const list = useMemo(() => {
    const out: [number, number, number, number][] = [];
    for (let i = 0; i < n; i++) out.push([(i % 3) * 0.52 - 0.5, Math.floor(i / 3) * 0.44, ((i * 37 + seed * 13) % 17) * 0.02, 0.9 + ((i * 7 + seed) % 5) * 0.05]);
    return out;
  }, [n, seed]);
  return (
    <group position={p}>
      {list.map(([x, y, r, s], i) => (
        <mesh key={i} material={sack} position={[x, 0.22 + y, 0]} rotation={[0, r, 0.04 * (i % 2 ? 1 : -1)]} scale={[s, s, s * 0.9]} castShadow receiveShadow>
          <capsuleGeometry args={[0.2, 0.24, 6, 12]} />
        </mesh>
      ))}
    </group>
  );
};

// ---------------------------------------------------------------- a brass scale on a stone block
export const Scale: React.FC<{ p: V3 }> = ({ p }) => {
  const brass = tm('mkbrass', null, { color: '#B08A3E', rough: 0.35, metal: 0.85 });
  const stone = tm('mkstone', stoneTex(), { rough: 0.92 });
  return (
    <group position={p}>
      <mesh material={stone} position={[0, 0.26, 0]} castShadow receiveShadow><boxGeometry args={[0.7, 0.52, 0.7]} /></mesh>
      <mesh material={brass} position={[0, 0.56, 0]} castShadow><cylinderGeometry args={[0.05, 0.05, 0.1, 10]} /></mesh>
      <mesh material={brass} position={[0, 0.62, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.015, 0.015, 0.9, 8]} /></mesh>
      {[-0.42, 0.42].map((x) => (
        <group key={x} position={[x, 0.52, 0]}>
          <mesh material={brass} castShadow><cylinderGeometry args={[0.16, 0.16, 0.02, 14]} /></mesh>
          <mesh material={brass} position={[0, 0.12, 0]}><cylinderGeometry args={[0.005, 0.005, 0.24, 4]} /></mesh>
        </group>
      ))}
    </group>
  );
};

// ---------------------------------------------------------------- a caravan cart with a red banner on a pole
export const Cart: React.FC<{ p: V3; yaw: number; t: number; bannerCol?: string }> = ({ p, yaw, t, bannerCol = '#B3261E' }) => {
  const beam = tm('mkcart', woodTex(), { rough: 0.85 });
  const iron = tm('mkiron', null, { color: '#4A4640', rough: 0.6, metal: 0.5 });
  const banner = tm('mkbanner' + bannerCol, null, { color: bannerCol, rough: 0.9, side: THREE.DoubleSide });
  const gold = tm('mkgold', null, { color: '#C9A24A', rough: 0.4, metal: 0.6 });
  const sway = Math.sin(t * 2.2) * 0.05;
  return (
    <group position={p} rotation={[0, yaw, 0]}>
      <mesh material={beam} position={[0, 0.95, 0]} castShadow receiveShadow><boxGeometry args={[2.4, 0.18, 1.3]} /></mesh>
      {[-1, 1].map((k) => (
        <group key={k} position={[k * 0.9, 0.95, 0.72]}>
          <mesh material={beam} position={[0, 0.35, 0]} castShadow><boxGeometry args={[2.2, 0.1, 0.1]} /></mesh>
          {[-0.7, 0, 0.7].map((z, i) => <mesh key={i} material={beam} position={[0, 0.35, z]} castShadow><boxGeometry args={[0.07, 0.7, 0.07]} /></mesh>)}
        </group>
      ))}
      {[-0.85, 0.85].map((x) => (
        <group key={'w' + x} position={[x, 0.42, 0]}>
          <mesh material={beam} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.42, 0.42, 0.12, 16]} /></mesh>
          <mesh material={iron} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.42, 0.03, 6, 18]} /></mesh>
          {Array.from({ length: 6 }, (_, i) => <mesh key={i} material={beam} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, (i / 6) * Math.PI * 2]}><boxGeometry args={[0.05, 0.78, 0.05]} /></mesh>)}
        </group>
      ))}
      <mesh material={beam} position={[0, 1.35, -0.6]} castShadow><boxGeometry args={[0.09, 2.7, 0.09]} /></mesh>
      <mesh material={banner} position={[0.55, 2.2, -0.6]} rotation={[0, sway, 0]} castShadow><planeGeometry args={[1.0, 1.2]} /></mesh>
      <mesh material={gold} position={[0.55, 2.2, -0.57]} rotation={[0, sway, 0]}><ringGeometry args={[0.16, 0.22, 16]} /></mesh>
    </group>
  );
};

// ---------------------------------------------------------------- a low stone kerb down the road, so the road reads
export const Kerb: React.FC<{ z0: number; z1: number; x: number }> = ({ z0, z1, x }) => {
  const stone = tm('mkkerb', stoneTex(), { rough: 0.94 });
  const n = Math.round((z1 - z0) / 1.1);
  return (
    <group>
      {Array.from({ length: n }, (_, i) => (
        <mesh key={i} material={stone} position={[x, 0.12, z0 + i * 1.1]} rotation={[0, (i % 3) * 0.03, 0]} castShadow receiveShadow><boxGeometry args={[0.5, 0.24, 1.0]} /></mesh>
      ))}
    </group>
  );
};

// ---------------------------------------------------------------- the dropped coin, and the vendor who bends for it
export const Coin: React.FC<{ p: V3 }> = ({ p }) => {
  const brass = tm('mkcoin', null, { color: '#C9A24A', rough: 0.28, metal: 0.9 });
  return <mesh material={brass} position={[p[0], p[1] + 0.012, p[2]]} rotation={[-Math.PI / 2, 0, 0.4]} castShadow><cylinderGeometry args={[0.045, 0.045, 0.008, 18]} /></mesh>;
};

// ---------------------------------------------------------------- the set: a market street, stalls on both sides
export const MarketSet: React.FC<{ t: number }> = ({ t }) => (
  <>
    <Stall p={[-4.15, 0, -2.35]} yaw={Math.PI / 2 - 0.1} cloth="#C8553D" />
    <Stall p={[-3.5, 0, -6.0]} yaw={Math.PI / 2 + 0.06} cloth="#B8442F" />
    <Stall p={[-3.3, 0, -10.5]} yaw={Math.PI / 2 - 0.14} cloth="#C8553D" />
    <Stall p={[3.6, 0, -4.0]} yaw={-Math.PI / 2 + 0.08} cloth="#9C4A3A" />
    <Stall p={[3.5, 0, -8.5]} yaw={-Math.PI / 2 - 0.06} cloth="#C8553D" />
    <Sacks p={[-2.2, 0, -0.6]} n={5} seed={2} />
    <Sacks p={[2.3, 0, -7.0]} n={4} seed={5} />
    <Scale p={[-2.4, 0, -4.2]} />
    <Kerb z0={-14} z1={2} x={-1.5} />
    <Kerb z0={-14} z1={2} x={1.5} />
    <Cart p={[1.2, 0, -13.5]} yaw={0.05} t={t} />
    <Coin p={[-1.15, 0, -4.55]} />
  </>
);
