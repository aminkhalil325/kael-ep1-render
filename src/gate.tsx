// Episode 1, scenes 7 and 8 (91-120 s): the academy gate and the first test in front of it.
// One set serves both scenes: the gate wall, the steps, the queue, and the tower the king watches from.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3 } from './cues';
import { tm } from './tex3';
import { VPAL, vGround, stoneTex, woodTex, plasterTex, VSky, FarHills, Dust } from './village';

// ---------------------------------------------------------------- the gate: two piers, a deep arch, iron-bound doors
export const GateWall: React.FC<{ p: V3 }> = ({ p }) => {
  const stone = tm('gtstone', stoneTex(), { rough: 0.88, color: '#C9BCA6' });
  const dark = tm('gtdark', stoneTex(), { rough: 0.9, color: '#9C8E78' });
  const iron = tm('gtiron', null, { color: '#3A3A3E', rough: 0.55, metal: 0.55 });
  const wood = tm('gtwood', woodTex(), { rough: 0.85, color: '#5A4030' });
  return (
    <group position={p}>
      {/* the two great piers */}
      {[-7.2, 7.2].map((x, i) => (
        <mesh key={i} material={stone} position={[x, 5.4, 0]} castShadow receiveShadow><boxGeometry args={[5.2, 10.8, 3.2]} /></mesh>
      ))}
      {/* the arch over the opening */}
      <mesh material={stone} position={[0, 8.6, 0]} castShadow receiveShadow><boxGeometry args={[9.4, 3.2, 3.2]} /></mesh>
      <mesh material={dark} position={[0, 6.9, 0.1]} castShadow><torusGeometry args={[4.2, 0.55, 10, 26, Math.PI]} /></mesh>
      {/* the doors, shut, with iron bands and a ring */}
      {[-2.1, 2.1].map((x, i) => (
        <mesh key={'d' + i} material={wood} position={[x, 3.2, 0.2]} castShadow receiveShadow><boxGeometry args={[4.1, 6.4, 0.24]} /></mesh>
      ))}
      {[1.2, 3.2, 5.2].map((y, i) => (
        <mesh key={'b' + i} material={iron} position={[0, y, 0.34]}><boxGeometry args={[8.2, 0.18, 0.06]} /></mesh>
      ))}
      <mesh material={iron} position={[0, 3.0, 0.4]}><torusGeometry args={[0.34, 0.07, 8, 16]} /></mesh>
      {/* the wall running off both sides */}
      {[-15.5, 15.5].map((x, i) => (
        <mesh key={'w' + i} material={stone} position={[x, 4.2, 0]} castShadow receiveShadow><boxGeometry args={[11, 8.4, 2.6]} /></mesh>
      ))}
    </group>
  );
};

// ---------------------------------------------------------------- the steps up to the gate
export const GateSteps: React.FC<{ p: V3 }> = ({ p }) => {
  const stone = tm('gsstone', stoneTex(), { rough: 0.9, color: '#BFB29C' });
  const steps = useMemo(() => [0, 1, 2, 3].map((i) => ({ y: 0.11 + i * 0.22, z: 1.5 - i * 0.55, d: 0.55 })), []);
  return (
    <group position={p}>
      {steps.map((s, i) => (
        <mesh key={i} material={stone} position={[0, s.y, s.z]} receiveShadow castShadow><boxGeometry args={[14 - i * 0.4, 0.22, s.d]} /></mesh>
      ))}
    </group>
  );
};

// ---------------------------------------------------------------- the tower above the gate, where the king stands
export const GateTower: React.FC<{ p: V3 }> = ({ p }) => {
  const stone = tm('gwtstone', stoneTex(), { rough: 0.88, color: '#C2B49E' });
  const glassM = tm('gwtglass', null, { color: '#9FC6D8', rough: 0.3, emissive: '#7FB6CE', emi: 0.2 });
  return (
    <group position={p}>
      <mesh material={stone} position={[0, 10.1, -1.4]} castShadow receiveShadow><cylinderGeometry args={[4.2, 5.0, 20.2, 14]} /></mesh>
      {/* a gallery and its parapet */}
      <mesh material={stone} position={[0, 20.4, -1.4]} castShadow><cylinderGeometry args={[5.2, 5.2, 0.5, 16]} /></mesh>
      <mesh material={stone} position={[0, 21.0, -1.4]}><cylinderGeometry args={[5.2, 5.2, 0.9, 16, 1, true]} /></mesh>
      <mesh material={glassM} position={[0, 24.8, -1.4]} castShadow><coneGeometry args={[5.0, 6.4, 14]} /></mesh>
    </group>
  );
};

// ---------------------------------------------------------------- the queue of students at the foot of the steps
export const Queue: React.FC<{ p: V3; n?: number }> = ({ p, n = 7 }) => {
  const cols = ['#8E6B4A', '#6E7A66', '#7A5A48', '#5F6B78', '#9CC7DB', '#D2683A'];
  return (
    <group position={p}>
      {Array.from({ length: n }, (_, i) => (
        <group key={i} position={[(i % 2 ? 0.55 : -0.35) + i * 0.1, 0, 3.6 + i * 1.15]} rotation={[0, 0.15 * (i % 3) - 0.15, 0]} scale={[0.97 + (i % 3) * 0.02, 0.97 + (i % 3) * 0.02, 0.97 + (i % 3) * 0.02]}>
          <mesh castShadow position={[0, 0.62, 0]}><capsuleGeometry args={[0.19, 0.55, 6, 10]} /><meshStandardMaterial color={cols[i % cols.length]} roughness={0.95} /></mesh>
          <mesh castShadow position={[0, 1.14, 0]}><sphereGeometry args={[0.16, 14, 12]} /><meshStandardMaterial color="#D8B48E" roughness={0.9} /></mesh>
        </group>
      ))}
    </group>
  );
};

export const GateSet: React.FC<{ t: number; cam: V3 }> = ({ t, cam }) => (
  <>
    <VSky t={t} cam={cam} />
    <FarHills />
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={tm('gtdirt', null, { color: '#C2A47C', rough: 0.97 })}>
      <planeGeometry args={[120, 120]} />
    </mesh>
    <GateWall p={[0, vGround(0, 0), 0]} />
    <GateTower p={[0, 0, -9.0]} />
    <GateSteps p={[0, vGround(0, 2.4), 2.4]} />
    <Queue p={[0.2, 0, 0]} n={7} />
    <Dust t={t} />
  </>
);
