// Episode 1, scene 6 (lines 35-38): the road to the city. Kael travels among the other kingdoms' caravans:
// ice in crates, fire in glass lanterns, and the academy on its hill growing ahead with three towers.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3 } from './cues';
import { tm } from './tex3';
import { VPAL, vGround, dirtTex, stoneTex, woodTex, plasterTex, VSky, FarHills, Dust, Smoke } from './village';

// ---------------------------------------------------------------- the road: a worn track with cart ruts
export const RoadGround: React.FC = () => {
  const dirt = tm('rddirt', dirtTex(), { rough: 0.96, color: '#C7A173' });
  const rut = tm('rdrut', null, { color: '#9C7A54', rough: 0.98 });
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} material={dirt} receiveShadow><planeGeometry args={[300, 300]} /></mesh>
      {[-0.85, 0.85].map((x, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.006, -60]} material={rut} receiveShadow>
          <planeGeometry args={[0.42, 240]} />
        </mesh>
      ))}
    </group>
  );
};

// ---------------------------------------------------------------- a crate of ice: pale wood, banded, frost at the seams
export const IceCrate: React.FC<{ p: V3; yaw?: number }> = ({ p, yaw = 0 }) => {
  const wood = tm('icwood', woodTex(), { rough: 0.85, color: '#B6A382' });
  const band = tm('icband', null, { color: '#6E7378', rough: 0.5, metal: 0.5 });
  const frost = tm('icfrost', null, { color: '#DCEAF2', rough: 0.4, transparent: true, opacity: 0.55 });
  return (
    <group position={p} rotation={[0, yaw, 0]}>
      <mesh material={wood} position={[0, 0.34, 0]} castShadow receiveShadow><boxGeometry args={[0.78, 0.68, 0.6]} /></mesh>
      {[-0.22, 0.22].map((x, i) => (
        <mesh key={i} material={band} position={[x, 0.34, 0]}><boxGeometry args={[0.05, 0.7, 0.62]} /></mesh>
      ))}
      <mesh material={frost} position={[0, 0.69, 0]}><boxGeometry args={[0.8, 0.03, 0.62]} /></mesh>
    </group>
  );
};

// ---------------------------------------------------------------- a lantern in a glass case, hanging off a pole
export const LanternPost: React.FC<{ p: V3; lit?: number }> = ({ p, lit = 1 }) => {
  const wood = tm('lpwood', woodTex(), { rough: 0.85 });
  const iron = tm('lpiron', null, { color: '#2A2622', rough: 0.6, metal: 0.5 });
  return (
    <group position={p}>
      <mesh material={wood} position={[0, 1.1, 0]} castShadow><cylinderGeometry args={[0.06, 0.075, 2.2, 8]} /></mesh>
      <mesh material={wood} position={[0.28, 2.14, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.04, 0.04, 0.6, 6]} /></mesh>
      <mesh material={iron} position={[0.54, 1.86, 0]}><boxGeometry args={[0.03, 0.5, 0.03]} /></mesh>
      {/* the case was a closed iron box with the lit pane inside it, which is why the lantern rendered as a black
          block in daylight: the glow was sealed in. The case is now four corner bars and two caps, so the pane is
          visible through it, and there is a halo around the flame so it reads at a distance. */}
      <mesh material={iron} position={[0.42, 1.58, 0]}><boxGeometry args={[0.035, 0.34, 0.035]} /></mesh>
      <mesh material={iron} position={[0.66, 1.58, 0]}><boxGeometry args={[0.035, 0.34, 0.035]} /></mesh>
      <mesh material={iron} position={[0.54, 1.58, -0.12]}><boxGeometry args={[0.035, 0.34, 0.035]} /></mesh>
      <mesh material={iron} position={[0.54, 1.58, 0.12]}><boxGeometry args={[0.035, 0.34, 0.035]} /></mesh>
      <mesh material={iron} position={[0.54, 1.76, 0]}><boxGeometry args={[0.26, 0.04, 0.26]} /></mesh>
      <mesh material={iron} position={[0.54, 1.41, 0]}><boxGeometry args={[0.26, 0.04, 0.26]} /></mesh>
      <mesh position={[0.54, 1.58, 0]}><boxGeometry args={[0.17, 0.28, 0.17]} /><meshBasicMaterial color="#FFE7B0" transparent opacity={0.95 * lit} /></mesh>
      <mesh position={[0.54, 1.58, 0]}><sphereGeometry args={[0.34, 12, 10]} /><meshBasicMaterial color="#FFB25A" transparent opacity={0.22 * lit} depthWrite={false} /></mesh>
      <pointLight position={[0.54, 1.58, 0]} intensity={2.4 * lit} distance={7} color="#FFB25A" />
    </group>
  );
};

// ---------------------------------------------------------------- the city on its hill: massed roofs, the academy's three towers
export const CityHill: React.FC<{ p: V3; t: number }> = ({ p, t }) => {
  const stone = tm('chstone', stoneTex(), { rough: 0.9, color: '#C4B39C' });
  const roof = tm('chroof', null, { color: '#8A6E52', rough: 0.9 });
  const glassM = tm('chglass', null, { color: '#9FC6D8', rough: 0.3, metal: 0.2, emissive: '#7FB6CE', emi: 0.25 });
  const houses = useMemo(() => {
    const out: { x: number; y: number; z: number; w: number; h: number; d: number }[] = [];
    for (let i = 0; i < 46; i++) {
      const a = (i * 2.399);
      const rad = 12 + ((i * 37) % 47) * 0.9;
      out.push({
        x: Math.cos(a) * rad, z: Math.sin(a) * rad * 0.55,
        y: 0, w: 2.2 + ((i * 13) % 7) * 0.6, h: 2.4 + ((i * 17) % 9) * 0.9, d: 2.0 + ((i * 7) % 5) * 0.5,
      });
    }
    return out;
  }, []);
  return (
    <group position={p}>
      {/* the hill */}
      <mesh material={stone} position={[0, -6, 0]} receiveShadow><cylinderGeometry args={[62, 78, 26, 40]} /></mesh>
      {/* the town */}
      {houses.map((h, i) => (
        <group key={i} position={[h.x, 7 + (i % 3) * 0.4, h.z]}>
          <mesh material={stone} position={[0, h.h / 2, 0]} castShadow receiveShadow><boxGeometry args={[h.w, h.h, h.d]} /></mesh>
          <mesh material={roof} position={[0, h.h + 0.35, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[h.w * 0.82, 0.9, 4]} /></mesh>
        </group>
      ))}
      {/* the academy: a long hall and three towers, the tallest in the middle */}
      <mesh material={stone} position={[0, 13.5, 0]} castShadow receiveShadow><boxGeometry args={[26, 9, 12]} /></mesh>
      {[[-9.5, 24], [0, 30], [9.5, 22]].map(([x, h], i) => (
        <group key={i} position={[x, 9, 0]}>
          <mesh material={stone} position={[0, h / 2, 0]} castShadow receiveShadow><cylinderGeometry args={[2.0, 2.5, h, 12]} /></mesh>
          <mesh material={glassM} position={[0, h + 0.9, 0]} castShadow><coneGeometry args={[2.4, 3.2, 12]} /></mesh>
        </group>
      ))}
      {/* a pale banner hanging down the hall's face */}
      <mesh material={tm('chbanner', null, { color: '#E8DCC0', rough: 0.95, side: THREE.DoubleSide })} position={[0, 13.0, 6.1]}>
        <planeGeometry args={[2.6, 6.4]} />
      </mesh>
      <Smoke t={t} />
    </group>
  );
};

export const RoadSet: React.FC<{ t: number; cam: V3 }> = ({ t, cam }) => (
  <>
    <VSky t={t} cam={cam} />
    <FarHills />
    <RoadGround />
    <CityHill p={[6, 0, -150]} t={t} />
    <IceCrate p={[2.4, vGround(2.4, -6.2), -6.2]} yaw={0.2} />
    <IceCrate p={[2.75, vGround(2.75, -7.0), -7.0]} yaw={-0.1} />
    <LanternPost p={[-2.6, vGround(-2.6, -5.0), -5.0]} />
    <Dust t={t} />
  </>
);
