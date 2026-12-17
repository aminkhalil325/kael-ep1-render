// Episode 1, scene 3 (30-51 s, lines 15-24): the square where the sealed announcement is read.
// Same locked look and the same morning light as the village: the palette comes from VPAL, so nothing here
// invents a second look. Pieces only for now; the camera keys and the cast live in SquareScene.tsx.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3 } from './cues';
import { tm } from './tex3';
import { VPAL, vGround, stoneTex, woodTex, plasterTex, dirtTex, VSky, FarHills, Dust } from './village';

// ---------------------------------------------------------------- the square floor: packed dirt with a stone apron
export const SquareFloor: React.FC = () => {
  const dirt = tm('sqdirt', dirtTex(), { rough: 0.96, color: '#C69A6A' });
  const cob = tm('sqcob', stoneTex(), { rough: 0.9, color: '#B7A38C' });
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} material={dirt} receiveShadow>
        <planeGeometry args={[120, 120]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 2.2]} material={cob} receiveShadow>
        <planeGeometry args={[22, 9]} />
      </mesh>
    </group>
  );
};

// ---------------------------------------------------------------- the wall the notice hangs on, with the gate arch behind
export const SquareWall: React.FC<{ p: V3 }> = ({ p }) => {
  const plaster = tm('sqplaster', plasterTex(), { rough: 0.95 });
  const stone = tm('sqstone', stoneTex(), { rough: 0.9 });
  const wood = tm('sqwood', woodTex(), { rough: 0.85 });
  return (
    <group position={p}>
      {/* wall left and right of the arch */}
      {[-6.2, 6.2].map((x, i) => (
        <mesh key={i} material={plaster} position={[x, 2.3, 0]} castShadow receiveShadow>
          <boxGeometry args={[7.4, 4.6, 0.7]} />
        </mesh>
      ))}
      {/* the arch: two piers and a lintel */}
      {[-2.5, 2.5].map((x, i) => (
        <mesh key={'p' + i} material={stone} position={[x, 2.0, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.1, 4.0, 0.9]} />
        </mesh>
      ))}
      <mesh material={stone} position={[0, 4.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[6.1, 1.1, 0.95]} />
      </mesh>
      {/* the gate itself, shut, dark wood with iron bands */}
      <mesh material={wood} position={[0, 1.9, -0.1]} castShadow receiveShadow>
        <boxGeometry args={[4.4, 3.8, 0.16]} />
      </mesh>
      {[0.9, 2.0, 3.1].map((y, i) => (
        <mesh key={'b' + i} material={stone} position={[0, y, -0.02]}>
          <boxGeometry args={[4.5, 0.12, 0.06]} />
        </mesh>
      ))}
      {/* a worn step across the front of the wall */}
      <mesh material={stone} position={[0, 0.11, 0.75]} receiveShadow>
        <boxGeometry args={[19, 0.22, 1.1]} />
      </mesh>
    </group>
  );
};

// ---------------------------------------------------------------- the notice board: three marks, a wax seal, a king's plaque
// the three kingdom marks, drawn into one canvas so the poster reads at any distance
const posterTex = () => {
  const W = 512, H = 720;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d')!;
  g.fillStyle = '#E8DCC0'; g.fillRect(0, 0, W, H);
  // parchment grain
  for (let i = 0; i < 2600; i++) {
    g.fillStyle = `rgba(120,96,64,${0.03 + Math.random() * 0.05})`;
    g.fillRect(Math.random() * W, Math.random() * H, 2 + Math.random() * 4, 1 + Math.random() * 2);
  }
  // the gate glyph at the top
  g.strokeStyle = '#3A2418'; g.lineWidth = 9; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(196, 176); g.lineTo(196, 96); g.quadraticCurveTo(256, 44, 316, 96); g.lineTo(316, 176); g.stroke();
  g.beginPath(); g.moveTo(214, 176); g.lineTo(214, 120); g.quadraticCurveTo(256, 88, 298, 120); g.lineTo(298, 176); g.stroke();
  // the three marks: earth (mountain), ice (diamond), fire (flame)
  const mark = (cx: number, kind: 'earth' | 'ice' | 'fire') => {
    g.lineWidth = 7; g.strokeStyle = '#2A1A10'; g.fillStyle = '#2A1A10';
    if (kind === 'earth') { g.beginPath(); g.moveTo(cx - 34, 300); g.lineTo(cx, 250); g.lineTo(cx + 34, 300); g.closePath(); g.fill(); }
    if (kind === 'ice') { g.beginPath(); g.moveTo(cx, 244); g.lineTo(cx + 30, 276); g.lineTo(cx, 308); g.lineTo(cx - 30, 276); g.closePath(); g.fill(); }
    if (kind === 'fire') { g.beginPath(); g.moveTo(cx, 240); g.bezierCurveTo(cx + 30, 268, cx + 22, 296, cx, 306); g.bezierCurveTo(cx - 22, 296, cx - 30, 268, cx, 240); g.fill(); }
  };
  mark(160, 'earth'); mark(256, 'ice'); mark(352, 'fire');
  // ruled lines standing in for the wording (the wording is on screen as captions, not painted in the set)
  g.strokeStyle = 'rgba(58,36,24,0.55)'; g.lineWidth = 6;
  for (let i = 0; i < 9; i++) { const y = 360 + i * 34; const w = 300 - (i % 3) * 40; g.beginPath(); g.moveTo(256 - w / 2, y); g.lineTo(256 + w / 2, y); g.stroke(); }
  // the royal wax seal, bottom right
  g.fillStyle = '#9B2C2C'; g.beginPath(); g.arc(384, 636, 46, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#7A1F1F'; g.beginPath(); g.arc(384, 636, 30, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#D9B25A'; g.lineWidth = 4; g.beginPath(); g.arc(384, 636, 38, 0, Math.PI * 2); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};

export const NoticeBoard: React.FC<{ p: V3; yaw: number }> = ({ p, yaw }) => {
  const wood = tm('nbwood', woodTex(), { rough: 0.85 });
  const poster = useMemo(() => new THREE.MeshStandardMaterial({ map: posterTex(), roughness: 0.95 }), []);
  return (
    <group position={p} rotation={[0, yaw, 0]}>
      {/* frame */}
      {[-0.95, 0.95].map((x, i) => (
        <mesh key={i} material={wood} position={[x, 1.35, 0]} castShadow><boxGeometry args={[0.14, 2.9, 0.14]} /></mesh>
      ))}
      <mesh material={wood} position={[0, 2.85, 0]} castShadow><boxGeometry args={[2.1, 0.16, 0.16]} /></mesh>
      <mesh material={wood} position={[0, 0.12, 0]} castShadow><boxGeometry args={[2.1, 0.2, 0.5]} /></mesh>
      {/* the board face and the poster on it */}
      <mesh material={wood} position={[0, 1.45, -0.02]} receiveShadow><boxGeometry args={[1.9, 2.6, 0.08]} /></mesh>
      <mesh material={poster} position={[0, 1.5, 0.035]}><planeGeometry args={[1.32, 1.86]} /></mesh>
    </group>
  );
};

// the king's portrait plaque: a dark stone slab, a gold frame, a crown, and a silhouette with a lit rim
export const KingPlaque: React.FC<{ p: V3; yaw: number }> = ({ p, yaw }) => {
  const stone = tm('kpslab', stoneTex(), { rough: 0.7 });
  const gold = tm('kpgold', null, { color: '#C9A23A', rough: 0.35, metal: 0.7 });
  return (
    <group position={p} rotation={[0, yaw, 0]}>
      <mesh material={gold} position={[0, 1.5, 0]} castShadow><boxGeometry args={[1.5, 1.9, 0.1]} /></mesh>
      <mesh material={stone} position={[0, 1.5, 0.07]}><boxGeometry args={[1.32, 1.72, 0.06]} /></mesh>
      {/* crown */}
      <mesh material={gold} position={[0, 2.28, 0.1]} castShadow><boxGeometry args={[0.62, 0.12, 0.1]} /></mesh>
      {[-0.24, 0, 0.24].map((x, i) => (
        <mesh key={i} material={gold} position={[x, 2.38, 0.1]}><coneGeometry args={[0.06, 0.16, 8]} /></mesh>
      ))}
      {/* the figure: shoulders and head, in profile-light, no face detail (he is only a picture here) */}
      <mesh material={stone} position={[0, 1.05, 0.11]}><boxGeometry args={[0.86, 0.5, 0.04]} /></mesh>
      <mesh material={stone} position={[0, 1.45, 0.11]}><sphereGeometry args={[0.21, 16, 14]} /></mesh>
      {/* the guard badge below the portrait */}
      <mesh material={gold} position={[0, 0.62, 0.1]} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.24, 0.24, 0.05]} /></mesh>
    </group>
  );
};

// a lantern the fire student lights without touching: glass, iron, and a flame that only exists once lit
export const Lantern: React.FC<{ p: V3; lit: number }> = ({ p, lit }) => {
  const iron = tm('ltiron', null, { color: '#2A2622', rough: 0.6, metal: 0.5 });
  const glass = tm('ltglass', null, { color: '#F4E3B0', rough: 0.2, transparent: true, opacity: 0.35 });
  return (
    <group position={p}>
      <mesh material={iron} position={[0, 0.06, 0]} castShadow><cylinderGeometry args={[0.13, 0.15, 0.12, 12]} /></mesh>
      <mesh material={glass} position={[0, 0.28, 0]}><cylinderGeometry args={[0.11, 0.11, 0.34, 12]} /></mesh>
      <mesh material={iron} position={[0, 0.47, 0]}><cylinderGeometry args={[0.14, 0.12, 0.06, 12]} /></mesh>
      <mesh material={iron} position={[0, 0.56, 0]}><torusGeometry args={[0.06, 0.015, 8, 12]} /></mesh>
      {lit > 0.01 && (
        <>
          <pointLight position={[0, 0.3, 0]} intensity={2.2 * lit} distance={4.5} color="#FFC069" />
          <mesh position={[0, 0.3, 0]} scale={[1, 1.25, 1]}>
            <sphereGeometry args={[0.055 * (0.7 + 0.3 * lit), 10, 10]} />
            <meshBasicMaterial color="#FFD27A" transparent opacity={0.9 * lit} />
          </mesh>
        </>
      )}
    </group>
  );
};

// ---------------------------------------------------------------- the crowd: simple standing figures, quiet and still
export const Crowd: React.FC<{ p: V3; n?: number; seed?: number }> = ({ p, n = 9, seed = 3 }) => {
  const cols = ['#8E6B4A', '#6E7A66', '#7A5A48', '#8A7A5E', '#5F6B78'];
  const list = useMemo(() => {
    const out: { x: number; z: number; s: number; c: string; r: number }[] = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + seed;
      out.push({
        x: Math.cos(a) * (2.6 + ((i * 37 + seed) % 9) * 0.34),
        z: Math.sin(a) * (1.9 + ((i * 17 + seed) % 7) * 0.3),
        s: 0.92 + ((i * 13 + seed) % 5) * 0.03,
        c: cols[(i + seed) % cols.length],
        r: ((i * 29 + seed) % 20) * 0.03,
      });
    }
    return out;
  }, [n, seed]);
  return (
    <group position={p}>
      {list.map((f, i) => (
        <group key={i} position={[f.x, 0, f.z]} rotation={[0, f.r, 0]} scale={[f.s, f.s, f.s]}>
          <mesh castShadow position={[0, 0.62, 0]}><capsuleGeometry args={[0.19, 0.55, 6, 10]} /><meshStandardMaterial color={f.c} roughness={0.95} /></mesh>
          <mesh castShadow position={[0, 1.14, 0]}><sphereGeometry args={[0.16, 14, 12]} /><meshStandardMaterial color="#D8B48E" roughness={0.9} /></mesh>
        </group>
      ))}
    </group>
  );
};

// ---------------------------------------------------------------- the whole square, in the village's light
export const SquareSet: React.FC<{ t: number; cam: V3; lanternLit?: number }> = ({ t, cam, lanternLit = 0 }) => (
  <>
    <VSky t={t} cam={cam} />
    <SquareFloor />
    <FarHills />
    <SquareWall p={[0, vGround(0, -8), -8]} />
    <NoticeBoard p={[-2.1, vGround(-2.1, -6.6), -6.6]} yaw={0.12} />
    <KingPlaque p={[2.4, vGround(2.4, -6.9), -6.9]} yaw={-0.14} />
    <Lantern p={[0.4, vGround(0.4, -3.4), -3.4]} lit={lanternLit} />
    <Crowd p={[-0.4, 0, -1.2]} n={9} seed={3} />
    <Dust t={t} />
  </>
);
