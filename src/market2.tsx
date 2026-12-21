// Scene 2, the market as a place rather than a row of props. Built for the lens we actually shoot on:
// a portrait frame at 32 degrees, 5.7 m to the character, which holds about 1.8 m of width at his distance and
// about 4.5 m at twenty metres. So everything here is placed in three planes, near, middle and far, and every
// piece is sized to read from where it sits: a stall two metres away would fill the frame, a stall eight metres
// away has to be twice as wide and twice as tall to read at all.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3 } from './cues';
import { tm } from './tex3';
import { dirtTex, woodTex, plasterTex, stoneTex } from './village';
import { ct } from './tex2';

// ---------------------------------------------------------------- awning cloth: a weave with stripes, not one flat colour
const clothTex = (base: string, stripe: string) => ct('m2cloth' + base + stripe, 256, 256, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4; i++) { g.fillStyle = stripe; g.fillRect(i * 64, 0, 26, 256); }
  // weave: a fine grid of light and dark threads, and wear
  for (let y = 0; y < 256; y += 3) { g.fillStyle = 'rgba(0,0,0,0.10)'; g.fillRect(0, y, 256, 1); }
  for (let x = 0; x < 256; x += 3) { g.fillStyle = 'rgba(255,255,255,0.06)'; g.fillRect(x, 0, 1, 256); }
  for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? 'rgba(0,0,0,0.10)' : 'rgba(255,240,220,0.10)'; g.fillRect(r() * 256, r() * 256, 2 + r() * 3, 1 + r() * 2); }
}, { repeat: [2, 1] });

// ---------------------------------------------------------------- ground: dirt, not one flat colour
export const MarketGround: React.FC<{ z0: number; z1: number; half: number }> = ({ z0, z1, half }) => {
  const mat = tm('m2dirt', dirtTex(), { rough: 0.97 });
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(half * 2, Math.abs(z1 - z0), 40, 60);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position as THREE.BufferAttribute;
    const mid = (z0 + z1) / 2;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i) + mid;
      // the lane is trodden flat, the edges are rutted and lumpy
      const edge = Math.min(1, Math.max(0, (Math.abs(x - 1.55) - 1.1) / 2.2));
      const h = edge * (0.06 * Math.sin(x * 1.7 + z * 0.4) + 0.05 * Math.cos(z * 0.9) + 0.03 * Math.sin(x * 3.1));
      pos.setY(i, h - 0.01);
      pos.setZ(i, pos.getZ(i));
    }
    g.computeVertexNormals();
    return g;
  }, [half, z0, z1]);
  return <mesh geometry={geo} position={[0, 0, (z0 + z1) / 2]} material={mat} receiveShadow />;
};

// ---------------------------------------------------------------- a stall with a cloth awning, at any height and tilt
export const AStall: React.FC<{
  p: V3; yaw: number; w?: number; d?: number; cloth?: string; h?: number; tilt?: number; roll?: number; goods?: number;
}> = ({ p, yaw, w = 2.6, d = 1.6, cloth = '#C8553D', h = 2.2, tilt = 0.08, roll = 0, goods = 3 }) => {
  const beam = tm('m2beam', woodTex(), { rough: 0.85 });
  const clothM = tm('m2cloth' + cloth, null, { color: cloth, rough: 0.94, side: THREE.DoubleSide });
  const counter = tm('m2counter', woodTex(), { rough: 0.8 });
  const crateM = tm('m2crate', woodTex(), { rough: 0.9 });
  const clothTop = tm('m2ct' + cloth, clothTex(cloth, '#8E2F20'), { rough: 0.98, side: THREE.FrontSide });
  const clothUnder = tm('m2cu' + cloth, null, { color: '#3A1A14', rough: 1, side: THREE.BackSide });
  const canopy = useMemo(() => {
    const g = new THREE.PlaneGeometry(w + 0.35, d + 0.45, 12, 8);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const u = (pos.getX(i) / (w + 0.35)) + 0.5, v = (pos.getZ(i) / (d + 0.45)) + 0.5;
      // the sag: lowest in the middle of each panel, held at the poles
      pos.setY(i, -0.16 * Math.sin(Math.PI * Math.min(1, Math.max(0, u))) * Math.sin(Math.PI * Math.min(1, Math.max(0, v))));
    }
    g.computeVertexNormals();
    return g;
  }, [w, d]);
  return (
    <group position={p} rotation={[0, yaw, 0]}>
      {[[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]].map(([x, z], i) => (
        <mesh key={i} material={beam} position={[x, h / 2, z]} castShadow><boxGeometry args={[0.09, h, 0.09]} /></mesh>
      ))}
      {/* the awning: cloth that sags between its poles, striped, with its own dark underside */}
      <group position={[0, h - 0.04, 0]} rotation={[tilt, roll, 0]}>
        <mesh geometry={canopy} material={clothTop} castShadow receiveShadow />
        <mesh geometry={canopy} material={clothUnder} position={[0, -0.014, 0]} />
        <mesh material={clothTop} position={[0, -0.17, (d + 0.45) / 2]} rotation={[0.42, 0, 0]} castShadow><planeGeometry args={[w + 0.35, 0.28, 8, 1]} /></mesh>
      </group>
      {/* the front poles that hold it: visible, so the cloth is not floating */}
      {[-(w / 2 + 0.1), w / 2 + 0.1].map((x) => (
        <mesh key={'fp' + x} material={beam} position={[x, (h - 0.1) / 2, (d + 0.45) / 2]} castShadow><cylinderGeometry args={[0.045, 0.05, h - 0.1, 8]} /></mesh>
      ))}
      <mesh material={counter} position={[0, 0.86, d * 0.18]} castShadow receiveShadow><boxGeometry args={[w * 0.96, 0.09, d * 0.72]} /></mesh>
      <mesh material={crateM} position={[0, 0.44, d * 0.18]} castShadow><boxGeometry args={[w * 0.9, 0.8, d * 0.62]} /></mesh>
      {goods > 0 && <Baskets n={goods} w={w} z={d * 0.18} />}
      {goods > 1 && <Jars n={2} w={w} />}
    </group>
  );
};

// ---------------------------------------------------------------- produce in baskets, at counter height
const Baskets: React.FC<{ n: number; w: number; z: number }> = ({ n, w, z }) => {
  const wick = tm('m2wicker', null, { color: '#A9865A', rough: 0.95 });
  const fruit = ['#B4552F', '#8C6A2E', '#6A7444', '#A03A28'];
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const x = (i - (n - 1) / 2) * (w * 0.62 / Math.max(1, n - 1 + 0.6));
        return (
          <group key={i} position={[x, 0.92, z]}>
            <mesh material={wick} castShadow receiveShadow><cylinderGeometry args={[0.17, 0.13, 0.13, 12, 1, true]} /></mesh>
            <mesh material={tm('m2fruit' + i, null, { color: fruit[i % fruit.length], rough: 0.85 })} position={[0, 0.07, 0]} castShadow>
              <sphereGeometry args={[0.145, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
            </mesh>
          </group>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- clay jars, glazed, on the counter
const Jars: React.FC<{ n: number; w: number }> = ({ n, w }) => {
  const clay = tm('m2clay', null, { color: '#8E4A32', rough: 0.55, metal: 0.15 });
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <mesh key={i} material={clay} position={[(i - (n - 1) / 2) * w * 0.34, 1.02, -0.22]} scale={[1, 1.15, 1]} castShadow>
          <sphereGeometry args={[0.11, 14, 10]} />
        </mesh>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- cloth hanging off a rail, so the middle plane has soft shapes
export const HangingCloth: React.FC<{ p: V3; w?: number; h?: number; color?: string; sway?: number }> = ({ p, w = 1.2, h = 1.5, color = '#D8C6A2', sway = 0 }) => {
  const m = tm('m2hang' + color, null, { color, rough: 0.95, side: THREE.DoubleSide });
  return (
    <group position={p} rotation={[0, sway, 0]}>
      <mesh material={m} position={[0, -h / 2, 0]} castShadow receiveShadow><planeGeometry args={[w, h, 6, 6]} /></mesh>
    </group>
  );
};

// ---------------------------------------------------------------- a rail with a carcass on it: a butcher's stall reads at distance
export const HangingMeat: React.FC<{ p: V3 }> = ({ p }) => {
  const iron = tm('m2iron', null, { color: '#3E3A36', rough: 0.6, metal: 0.4 });
  const meat = tm('m2meat', null, { color: '#6E2A24', rough: 0.7 });
  return (
    <group position={p}>
      <mesh material={iron} position={[0, 1.9, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.025, 0.025, 1.8, 8]} /></mesh>
      {[-0.55, 0, 0.55].map((x, i) => (
        <group key={i} position={[x, 1.62, 0]}>
          <mesh material={iron} position={[0, 0.14, 0]}><cylinderGeometry args={[0.006, 0.006, 0.28, 4]} /></mesh>
          <mesh material={meat} position={[0, -0.14, 0]} scale={[0.75, 1.25, 0.7]} castShadow><capsuleGeometry args={[0.11, 0.2, 4, 10]} /></mesh>
        </group>
      ))}
    </group>
  );
};

// ---------------------------------------------------------------- the far plane: a mud wall with a gate, and a well
export const FarWall: React.FC<{ z: number; x0: number; x1: number; h?: number; gate?: number }> = ({ z, x0, x1, h = 3.2, gate = 0 }) => {
  const mat = tm('m2plaster', plasterTex(), { rough: 0.96, color: '#B08A66' });
  const dark = tm('m2doorway', null, { color: '#2A1C14', rough: 1 });
  const banner = tm('m2wallbanner', null, { color: '#8E2F20', rough: 0.95, side: THREE.DoubleSide });
  const n = Math.max(2, Math.round((x1 - x0) / 2.4));
  const w = (x1 - x0) / n;
  return (
    <group>
      {Array.from({ length: n }, (_, i) => {
        const cx = x0 + w * (i + 0.5);
        const hh = h + ((i * 7) % 5) * 0.09;
        if (gate > 0 && Math.abs(cx - gate) < w * 0.9) return null;
        const door = i % 3 === 1;
        return (
          <group key={i}>
            <mesh material={mat} position={[cx, hh / 2, z]} rotation={[0, ((i % 3) - 1) * 0.02, 0]} castShadow receiveShadow>
              <boxGeometry args={[w * 0.99, hh, 0.5]} />
            </mesh>
            {/* a doorway, so the wall is a building and not a slab */}
            {door && (
              <>
                <mesh material={dark} position={[cx, 0.95, z + 0.26]}><boxGeometry args={[0.9, 1.9, 0.08]} /></mesh>
                <mesh material={mat} position={[cx, 2.02, z + 0.27]} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.72, 0.72, 0.1]} /></mesh>
              </>
            )}
            {/* and cloth hanging over it, so there is something to look at on the far plane */}
            {i % 2 === 0 && (
              <mesh material={banner} position={[cx + w * 0.28, hh - 0.75, z + 0.28]} rotation={[0, 0.05, 0.02]} castShadow><planeGeometry args={[0.55, 1.25]} /></mesh>
            )}
          </group>
        );
      })}
      {gate > 0 && (
        <group position={[gate, 0, z]}>
          <mesh material={mat} position={[0, h + 0.6, 0]} castShadow><boxGeometry args={[2.6, 1.2, 0.6]} /></mesh>
          {[-1.1, 1.1].map((x) => <mesh key={x} material={mat} position={[x, h / 2, 0]} castShadow><boxGeometry args={[0.5, h, 0.62]} /></mesh>)}
        </group>
      )}
    </group>
  );
};

export const Well: React.FC<{ p: V3 }> = ({ p }) => {
  const stone = tm('m2wellstone', stoneTex(), { rough: 0.95 });
  const beam = tm('m2wellbeam', woodTex(), { rough: 0.85 });
  return (
    <group position={p}>
      <mesh material={stone} position={[0, 0.42, 0]} castShadow receiveShadow><cylinderGeometry args={[0.62, 0.66, 0.84, 16, 1, true]} /></mesh>
      <mesh material={stone} position={[0, 0.86, 0]} castShadow><torusGeometry args={[0.62, 0.07, 8, 20]} /></mesh>
      {[-0.5, 0.5].map((x) => <mesh key={x} material={beam} position={[x, 1.35, 0]} castShadow><boxGeometry args={[0.09, 1.0, 0.09]} /></mesh>)}
      <mesh material={beam} position={[0, 1.85, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.05, 0.05, 1.1, 8]} /></mesh>
    </group>
  );
};

// ---------------------------------------------------------------- a person in the middle distance: robe, head, shoulders
export const Person: React.FC<{ p: V3; yaw?: number; robe?: string; skin?: string; h?: number; lean?: number; arm?: number }> = ({ p, yaw = 0, robe = '#4E4034', skin = '#B08A66', h = 1.7, lean = 0.06, arm = 0.7 }) => {
  const r = tm('m2robe' + robe, null, { color: robe, rough: 0.95 });
  const sk = tm('m2skin' + skin, null, { color: skin, rough: 0.8 });
  const s = h / 1.7;
  return (
    <group position={p} rotation={[0, yaw, 0]} scale={[s, s, s]}>
      {/* legs apart, so the stance reads as a person standing, not a post */}
      {[-1, 1].map((k) => (
        <mesh key={'leg' + k} material={r} position={[k * 0.1, 0.42, k * 0.03]} rotation={[0, 0, k * 0.09]} castShadow><cylinderGeometry args={[0.075, 0.06, 0.84, 8]} /></mesh>
      ))}
      {/* the body leans a little, as a person does when they are talking to someone */}
      <group rotation={[lean, 0, 0]}>
        <mesh material={r} position={[0, 1.06, 0]} castShadow receiveShadow><cylinderGeometry args={[0.19, 0.25, 0.9, 10]} /></mesh>
        <mesh material={r} position={[0, 1.45, 0]} scale={[1.0, 0.55, 0.8]} castShadow><sphereGeometry args={[0.2, 10, 8]} /></mesh>
        <mesh material={sk} position={[0, 1.6, 0.02]} castShadow><sphereGeometry args={[0.105, 12, 10]} /></mesh>
        <mesh material={r} position={[0, 1.64, -0.015]} scale={[1.06, 0.8, 1.06]} castShadow><sphereGeometry args={[0.118, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
        {/* one arm doing something: forward and up, the other hanging */}
        <mesh material={r} position={[0.21, 1.24, 0.1]} rotation={[arm, 0, -0.25]} castShadow><capsuleGeometry args={[0.052, 0.36, 4, 8]} /></mesh>
        <mesh material={r} position={[-0.21, 1.16, 0]} rotation={[0.1, 0, 0.16]} castShadow><capsuleGeometry args={[0.052, 0.4, 4, 8]} /></mesh>
      </group>
    </group>
  );
};

// ---------------------------------------------------------------- a low stone wall, for the middle plane's edges
export const LowWall: React.FC<{ x0: number; x1: number; z: number; h?: number }> = ({ x0, x1, z, h = 0.7 }) => {
  const stone = tm('m2lowstone', stoneTex(), { rough: 0.95 });
  const n = Math.max(2, Math.round((x1 - x0) / 0.9));
  const w = (x1 - x0) / n;
  return (
    <group>
      {Array.from({ length: n }, (_, i) => (
        <mesh key={i} material={stone} position={[x0 + w * (i + 0.5), h / 2 + 0.04 * (i % 2), z]} rotation={[0, ((i % 4) - 1.5) * 0.03, 0]} castShadow receiveShadow>
          <boxGeometry args={[w * 0.97, h + 0.06 * (i % 3), 0.34]} />
        </mesh>
      ))}
    </group>
  );
};
