// Scene 4, the morning half: his father's tools laid out for sale on a cloth on a market table, the way his document
// has it, with the market behind him. Placed far from the yard so one scene can hold both places and cut between them.
import React from 'react';
import * as THREE from 'three';
import { V3 } from './cues';
import { tm } from './tex3';
import { VPAL, vGround, woodTex, stoneTex, dirtTex, VSky, FarHills, Dust } from './village';
import { Stall, Sacks } from './market';

export const MARKET_AT: V3 = [60, 0, 0];

// a trestle table with a cloth over it, and the tools arranged on the cloth
export const TrestleTable: React.FC<{ p: V3 }> = ({ p }) => {
  const wood = tm('mttwood', woodTex(), { rough: 0.84 });
  const cloth = tm('mttcloth', null, { color: '#C9B79A', rough: 0.96, side: THREE.DoubleSide });
  const iron = tm('mttiron', null, { color: '#5A5A60', rough: 0.5, metal: 0.6 });
  const handle = tm('mtthandle', woodTex(), { rough: 0.85, color: '#8A6E52' });
  return (
    <group position={p}>
      <mesh material={wood} position={[0, 0.82, 0]} castShadow receiveShadow><boxGeometry args={[1.9, 0.1, 0.8]} /></mesh>
      {[[-0.82, -0.3], [0.82, -0.3], [-0.82, 0.3], [0.82, 0.3]].map(([x, z], i) => (
        <mesh key={i} material={wood} position={[x, 0.41, z]} castShadow><boxGeometry args={[0.08, 0.82, 0.08]} /></mesh>
      ))}
      {/* the cloth, hanging a little over the front edge */}
      <mesh material={cloth} position={[0, 0.885, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[1.7, 0.72]} />
      </mesh>
      <mesh material={cloth} position={[0, 0.75, 0.38]} receiveShadow><planeGeometry args={[1.7, 0.28]} /></mesh>
      {/* the tools: a hammer, four chisels, a mallet, each with a wooden handle toward the front */}
      <group position={[-0.42, 0.9, 0]} rotation={[0, 0.12, 0]}>
        <mesh material={iron} position={[0, 0.035, 0]} castShadow><boxGeometry args={[0.16, 0.07, 0.09]} /></mesh>
        <mesh material={handle} position={[0.2, 0.03, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.02, 0.02, 0.3, 8]} /></mesh>
      </group>
      {[-0.05, 0.12, 0.3, 0.46].map((x, i) => (
        <group key={i} position={[x, 0.9, 0.04 * (i % 2 ? 1 : -1)]} rotation={[0, -0.06 + i * 0.03, 0]}>
          <mesh material={iron} position={[0, 0.02, 0]} castShadow><boxGeometry args={[0.03, 0.03, 0.18]} /></mesh>
          <mesh material={handle} position={[0, 0.02, 0.16]} castShadow><cylinderGeometry args={[0.014, 0.014, 0.16, 8]} /></mesh>
        </group>
      ))}
      <group position={[0.6, 0.9, -0.06]} rotation={[0, 0.3, 0]}>
        <mesh material={handle} position={[0, 0.03, 0]} castShadow><boxGeometry args={[0.12, 0.06, 0.12]} /></mesh>
        <mesh material={handle} position={[0, 0.03, 0.14]} castShadow><cylinderGeometry args={[0.016, 0.016, 0.18, 8]} /></mesh>
      </group>
    </group>
  );
};

// INSTRUMENT: every piece of the market half logs its entry and its exit as it renders. A piece that prints its entry
// and never its exit is the one that hangs the renderer, named in one run instead of by removing pieces one at a time.
const TRACE = true; // set false to silence; the browser bundle does not inline custom env vars, so this is a constant
const step = <P,>(name: string, C: React.FC<P>, props: P): React.ReactElement => {
  if (!TRACE) return React.createElement(C, props as any);
  console.log('ENTER ' + name);
  const el = (C as any)(props) as React.ReactElement;
  console.log('EXIT ' + name);
  return el;
};

export const MarketTableSet: React.FC<{ t: number; cam: V3 }> = ({ t, cam }) => {
  console.log('ENTER MarketTableSet');
  const out = (
    <group position={MARKET_AT}>
      {step('VSky', VSky as any, { t, cam })}
      {step('FarHills', FarHills as any, {})}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={tm('mtdirt', dirtTex(), { rough: 0.96, color: '#C69A6A' })}>
        <planeGeometry args={[60, 60]} />
      </mesh>
      {step('TrestleTable', TrestleTable as any, { p: [0, vGround(0, 0), 0] })}
      {step('Stall A', Stall as any, { p: [-3.0, 0, -3.4], yaw: Math.PI / 2 - 0.1, cloth: '#B8442F' })}
      {step('Stall B', Stall as any, { p: [3.2, 0, -3.8], yaw: -Math.PI / 2 + 0.08, cloth: '#9C4A3A' })}
      {step('Sacks', Sacks as any, { p: [-1.9, 0, -2.2], n: 4, seed: 3 })}
      {step('Dust', Dust as any, { t })}
    </group>
  );
  console.log('EXIT MarketTableSet');
  return out;
};
