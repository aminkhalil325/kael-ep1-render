// Episode 1, scene 1: the Earth-kingdom village. A dirt lane between mud-brick and stone houses, a stone well, a
// workshop shed. Five dressing layers: at the lens (bucket rim, gravel), the lane with Kael, the houses and the well,
// the far hills and oven smoke, and the sky. Everything is a function of t.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, rnd } from './cues';
import { skyMaterial, makeGrass, rng, fbm2 } from './nature';
import { ct } from './tex2';
import { tm } from './tex3';

// ---------------------------------------------------------------- palette (warm morning, clay country)
export const VPAL = {
  sun: '#FFE6BC', sunI: 3.6, hemiTop: '#7E9BE8', hemiBot: '#6A5468', hemi: 0.62,
  zen: '#3E74C8', hor: '#F0DCC0', fog: '#DCC9AE', elev: 0.5, az: 0.9, exp: 1.75,
  fogNear: 55, fogFar: 430, cover: 0.22, belly: '#D8C6B4', cloud: '#FBF4EA',
  amb: '#C8D2FF', ambI: 0.40, ground: '#B98A5E',
};
export const vGround = (x: number, z: number) => 0.06 * Math.sin(x * 0.42) + 0.05 * Math.cos(z * 0.31) - 0.02;

// ---------------------------------------------------------------- textures
export const dirtTex = () => ct('vdirt', 1024, 1024, (g, r) => {
  g.fillStyle = '#B98A5E'; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 70; i++) { const x = r() * 1024, y = r() * 1024, rr = 70 + r() * 220; const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, r() < 0.5 ? 'rgba(120,78,44,0.20)' : 'rgba(240,214,170,0.20)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  for (let i = 0; i < 26; i++) { // cart ruts and footpaths
    const y0 = r() * 1024; g.strokeStyle = 'rgba(96,64,38,0.22)'; g.lineWidth = 6 + r() * 10;
    g.beginPath(); for (let x = 0; x <= 1024; x += 24) g.lineTo(x, y0 + Math.sin(x * 0.012 + y0) * 22); g.stroke();
  }
  for (let i = 0; i < 52000; i++) { g.fillStyle = ['rgba(86,60,36,0.32)', 'rgba(246,226,192,0.40)', 'rgba(150,110,72,0.30)', 'rgba(70,70,78,0.22)'][i % 4]; g.fillRect(r() * 1024, r() * 1024, 1 + r() * 2, 1 + r() * 2); }
  for (let i = 0; i < 2600; i++) { g.fillStyle = r() < 0.5 ? 'rgba(240,228,210,0.35)' : 'rgba(110,96,86,0.3)'; g.beginPath(); g.ellipse(r() * 1024, r() * 1024, 1 + r() * 2.2, 0.8 + r() * 1.6, r() * 3, 0, 7); g.fill(); }  // gravel
}, { repeat: [1, 1] });
export const plasterTex = () => ct('vplaster', 1024, 1024, (g, r) => {
  g.fillStyle = '#C69A6A'; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 90; i++) { const x = r() * 1024, y = r() * 1024, rr = 40 + r() * 170; const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, r() < 0.55 ? 'rgba(150,106,64,0.22)' : 'rgba(238,214,178,0.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  // straw flecks in the mud render
  for (let i = 0; i < 2600; i++) { g.strokeStyle = r() < 0.6 ? 'rgba(210,186,140,0.5)' : 'rgba(120,90,58,0.4)'; g.lineWidth = 1.2; const x = r() * 1024, y = r() * 1024, a = r() * 3, L = 4 + r() * 12; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); }
  // hairline cracks
  for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(96,66,40,0.28)'; g.lineWidth = 1.6; let x = r() * 1024, y = r() * 1024; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 60; y += (r() - 0.5) * 60; g.lineTo(x, y); } g.stroke(); }
}, { repeat: [1, 1] });
export const stoneTex = () => ct('vstone', 512, 512, (g, r) => {
  g.fillStyle = '#9A8F82'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? 'rgba(70,62,54,0.25)' : 'rgba(226,220,206,0.28)'; g.beginPath(); g.arc(r() * 512, r() * 512, 1 + r() * 4, 0, 7); g.fill(); }
  for (let i = 0; i < 30; i++) { g.strokeStyle = 'rgba(60,52,44,0.3)'; g.lineWidth = 1.4; let x = r() * 512, y = r() * 512; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (r() - 0.5) * 40; y += (r() - 0.5) * 40; g.lineTo(x, y); } g.stroke(); }
}, { repeat: [1, 1] });
export const woodTex = () => ct('vwood', 512, 512, (g, r) => {
  g.fillStyle = '#6B4A30'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 120; i++) { g.strokeStyle = r() < 0.5 ? 'rgba(48,30,18,0.35)' : 'rgba(150,112,72,0.35)'; g.lineWidth = 1 + r() * 3; const y = r() * 512; g.beginPath(); for (let x = 0; x <= 512; x += 16) g.lineTo(x, y + Math.sin(x * 0.03 + y) * 4); g.stroke(); }
}, { repeat: [1, 1] });

// ---------------------------------------------------------------- sky
export const VSky: React.FC<{ t: number; cam: V3 }> = ({ t, cam }) => {
  const sd: V3 = [Math.sin(VPAL.az) * Math.cos(VPAL.elev), Math.sin(VPAL.elev), Math.cos(VPAL.az) * Math.cos(VPAL.elev)];
  const mat = useMemo(() => skyMaterial({ zen: VPAL.zen, hor: VPAL.hor, sun: sd, sunCol: VPAL.sun, cover: VPAL.cover, belly: VPAL.belly, base: 1.1, thick: 1.0, scale: 0.9, off: [3.1, 1.7] }), []);
  (mat.uniforms.uOff.value as THREE.Vector2).set(3.1 + t * 0.004, 1.7);
  return <mesh position={cam} material={mat} renderOrder={-10} frustumCulled={false}><sphereGeometry args={[2500, 32, 16]} /></mesh>;
};

// ---------------------------------------------------------------- the ground: a dirt lane, gravel, sparse dry grass
export const VLand: React.FC = () => {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(220, 220, 110, 110); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position as THREE.BufferAttribute, col = new Float32Array(p.count * 3), c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i); p.setY(i, vGround(x, z));
      const lane = 1 - Math.min(1, Math.abs(x) / 3.4);                       // the packed lane down the middle
      c.setRGB(1, 1, 1).lerp(new THREE.Color('#E8D2B0'), lane * 0.5);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
  }, []);
  const mat = useMemo(() => { const tx = dirtTex().clone(); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(40, 40); tx.needsUpdate = true; const m = new THREE.MeshStandardMaterial({ map: tx, bumpMap: tx, bumpScale: 1.8, vertexColors: true, roughness: 0.96 }); m.name = 'dirt'; return m; }, []);
  return <mesh geometry={geo} material={mat} receiveShadow />;
};
export const VGrass: React.FC = () => {
  const im = useMemo(() => {
    const m = makeGrass({ n: 9000, seed: 21, tuft: [5, 0.3], yAt: vGround, h: [0.15, 0.5], w: [0.015, 0.03], hue: [0.11, 0.17], sat: [0.3, 0.5], lig: [0.4, 0.58], dry: 0.7, bend: 0.4, shadow: true,
      place: (r) => { const x = (r() - 0.5) * 60, z = (r() - 0.5) * 60; if (Math.abs(x) < 2.2) return null; if (r() > 0.35 + 0.4 * fbm2(x * 0.2, z * 0.2)) return null; return [x, z]; },
      hScale: () => 0.8 });
    m.name = 'drygrass'; return m;
  }, []);
  return <primitive object={im} />;
};

// ---------------------------------------------------------------- a mud-brick house: stone footing, plaster walls, timber
// lintels, a dark door recess, a shuttered window, a flat roof with parapet and beam ends, pots and a ladder
export const MudHouse: React.FC<{ p: V3; yaw: number; w: number; d: number; h: number; door?: boolean; win?: boolean; ladder?: boolean; tint?: string; doorCol?: string }> = ({ p, yaw, w, d, h, door = true, win = true, ladder = false, tint = '#C69A6A', doorCol = '#3A2418' }) => {
  const wall = useMemo(() => { const tx = plasterTex().clone(); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(Math.max(1, w / 2.4), Math.max(1, h / 2.4)); tx.needsUpdate = true; const m = new THREE.MeshStandardMaterial({ map: tx, bumpMap: tx, bumpScale: 2.4, roughness: 0.95, color: tint }); m.name = 'plaster' + tint; return m; }, [w, h, tint]);
  const foot = useMemo(() => { const tx = stoneTex().clone(); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(w / 1.6, 1); tx.needsUpdate = true; return tm('vfoot', tx, { rough: 0.92 }); }, [w]);
  const beam = tm('vbeam', woodTex(), { rough: 0.85 });
  const dark = tm('vdoor' + doorCol, null, { color: doorCol, rough: 0.85 });
  const pot = tm('vpot', null, { color: '#8A5A38', rough: 0.8 });
  return (
    <group position={p} rotation={[0, yaw, 0]}>
      <mesh material={foot} position={[0, 0.28, 0]} castShadow receiveShadow><boxGeometry args={[w + 0.12, 0.56, d + 0.12]} /></mesh>
      <mesh material={wall} position={[0, h / 2 + 0.2, 0]} castShadow receiveShadow><boxGeometry args={[w, h, d]} /></mesh>
      <mesh material={wall} position={[0, h + 0.45, 0]} castShadow receiveShadow><boxGeometry args={[w + 0.1, 0.5, d + 0.1]} /></mesh>   {/* parapet band */}
      {Array.from({ length: Math.max(3, Math.round(w / 0.9)) }, (_, i) => {
        const x = -w / 2 + (i + 0.5) * (w / Math.max(3, Math.round(w / 0.9)));
        return <mesh key={'b' + i} material={beam} position={[x, h + 0.5, d / 2 + 0.04]} castShadow><boxGeometry args={[0.12, 0.12, 0.5]} /></mesh>;
      })}
      {door && (
        <group position={[-w * 0.18, 0.2, d / 2 + 0.02]}>
          <mesh material={dark} position={[0, 1.0, 0]}><boxGeometry args={[1.0, 2.0, 0.1]} /></mesh>
          <mesh material={beam} position={[0, 2.08, 0.02]} castShadow><boxGeometry args={[1.35, 0.16, 0.24]} /></mesh>
          {[-0.62, 0.62].map((k) => <mesh key={k} material={beam} position={[k, 1.04, 0.02]} castShadow><boxGeometry args={[0.14, 2.08, 0.18]} /></mesh>)}
        </group>
      )}
      {win && (
        <group position={[w * 0.22, h * 0.62, d / 2 + 0.02]}>
          <mesh material={dark}><boxGeometry args={[0.62, 0.72, 0.08]} /></mesh>
          <mesh material={beam} position={[0, -0.42, 0.04]} castShadow><boxGeometry args={[0.86, 0.1, 0.16]} /></mesh>
        </group>
      )}
      <group position={[w * 0.12, h * 0.58, -d / 2 - 0.02]} rotation={[0, Math.PI, 0]}>
        <mesh material={dark}><boxGeometry args={[0.56, 0.66, 0.08]} /></mesh>
        <mesh material={beam} position={[0, -0.4, 0.03]} castShadow><boxGeometry args={[0.78, 0.08, 0.14]} /></mesh>
      </group>
      <group position={[-w / 2 - 0.02, h * 0.55, d * 0.1]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh material={dark}><boxGeometry args={[0.5, 0.6, 0.08]} /></mesh>
        <mesh material={beam} position={[0, -0.36, 0.03]} castShadow><boxGeometry args={[0.7, 0.08, 0.14]} /></mesh>
      </group>
      {ladder && (
        <group position={[w * 0.42, 0, d / 2 + 0.1]} rotation={[0, 0, 0.12]}>
          {[-0.24, 0.24].map((k) => <mesh key={k} material={beam} position={[k, h * 0.5, 0]} castShadow><boxGeometry args={[0.08, h, 0.08]} /></mesh>)}
          {Array.from({ length: 6 }, (_, i) => <mesh key={'r' + i} material={beam} position={[0, 0.4 + i * (h / 6.5), 0]} castShadow><boxGeometry args={[0.5, 0.06, 0.06]} /></mesh>)}
        </group>
      )}
      <mesh material={pot} position={[w * 0.36, 0.5, d / 2 + 0.45]} castShadow><cylinderGeometry args={[0.22, 0.16, 0.42, 14]} /></mesh>
      <mesh material={pot} position={[w * 0.36 + 0.5, 0.42, d / 2 + 0.5]} castShadow><cylinderGeometry args={[0.18, 0.13, 0.3, 14]} /></mesh>
    </group>
  );
};

// ---------------------------------------------------------------- the stone well: a ring of cut stones, two posts, a
// crossbar, a rope and a bucket resting on the rim
export const Well: React.FC<{ p: V3; t: number }> = ({ p, t }) => {
  const stone = useMemo(() => { const tx = stoneTex().clone(); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(3, 1); tx.needsUpdate = true; return tm('vwell', tx, { rough: 0.9 }); }, []);
  const beam = tm('vwellbeam', woodTex(), { rough: 0.85 });
  const rope = tm('vrope', null, { color: '#C9B48A', rough: 0.95 });
  const sway = Math.sin(t * 1.2) * 0.05;
  return (
    <group position={p}>
      <mesh material={stone} position={[0, 0.45, 0]} castShadow receiveShadow><cylinderGeometry args={[0.78, 0.85, 0.9, 20, 1, true]} /></mesh>
      <mesh material={stone} position={[0, 0.9, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow receiveShadow><torusGeometry args={[0.8, 0.09, 8, 22]} /></mesh>
      <mesh material={stone} position={[0, 0.45, 0]} castShadow receiveShadow><cylinderGeometry args={[0.79, 0.86, 0.12, 20, 1, true]} /></mesh>
      <mesh material={stone} position={[0, 0.72, 0]} castShadow receiveShadow><cylinderGeometry args={[0.78, 0.81, 0.1, 20, 1, true]} /></mesh>
      <mesh material={tm('vwater', null, { color: '#16303A', rough: 0.1, metal: 0.3 })} position={[0, 0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.78, 22]} /></mesh>
      {[-0.72, 0.72].map((k) => <mesh key={k} material={beam} position={[k, 1.5, 0]} castShadow><boxGeometry args={[0.14, 1.9, 0.14]} /></mesh>)}
      <mesh material={beam} position={[0, 2.35, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.07, 0.07, 1.7, 10]} /></mesh>
      <mesh material={rope} position={[0.25 + sway * 0.2, 1.95, 0]} castShadow><cylinderGeometry args={[0.02, 0.02, 0.95, 6]} /></mesh>
      <mesh material={beam} position={[0.25 + sway * 0.2, 1.42, 0]} rotation={[sway, 0, sway]} castShadow><cylinderGeometry args={[0.17, 0.14, 0.3, 14]} /></mesh>
    </group>
  );
};

// ---------------------------------------------------------------- the workshop: four posts, a shed roof, a stone block
// with a short hammer on it, and a tool rack
export const Workshop: React.FC<{ p: V3; yaw: number }> = ({ p, yaw }) => {
  const beam = tm('vwsbeam', woodTex(), { rough: 0.85 });
  const stone = tm('vwstone', stoneTex(), { rough: 0.92 });
  const iron = tm('vwiron', null, { color: '#4A4A50', rough: 0.5, metal: 0.7 });
  const roofM = tm('vwroof', null, { color: '#7A6248', rough: 0.9, side: THREE.DoubleSide });
  return (
    <group position={p} rotation={[0, yaw, 0]}>
      {[[-1.5, -1.2], [1.5, -1.2], [-1.5, 1.2], [1.5, 1.2]].map(([x, z], i) => <mesh key={i} material={beam} position={[x, 1.15, z]} castShadow><boxGeometry args={[0.14, 2.3, 0.14]} /></mesh>)}
      <mesh material={roofM} position={[0, 2.45, 0]} rotation={[-0.12, 0, 0]} castShadow receiveShadow><boxGeometry args={[3.6, 0.12, 3.0]} /></mesh>
      <mesh material={beam} position={[0, 2.3, -1.2]} castShadow><boxGeometry args={[3.2, 0.14, 0.14]} /></mesh>
      <mesh material={stone} position={[0.2, 0.42, 0.2]} rotation={[0, 0.2, 0]} castShadow receiveShadow><boxGeometry args={[1.2, 0.84, 0.9]} /></mesh>
      <mesh material={iron} position={[0.35, 0.95, 0.25]} rotation={[0, 0.5, 0.35]} castShadow><boxGeometry args={[0.5, 0.06, 0.07]} /></mesh>
      <mesh material={beam} position={[0.62, 0.95, 0.32]} rotation={[0, 0.5, 0.35]} castShadow><boxGeometry args={[0.24, 0.06, 0.06]} /></mesh>
      {/* the tool rack hung at 1.55 m, which is chest height on a man: it crossed Kael's eyes for the whole of shot
          1.8 (the rack stands 1.5 m from that lens, between it and his face). A rack is hung at head height or above,
          so it moves to 2.05 m with shorter pegs, and nothing on it now sits below 1.70 m, which clears the top of a
          standing head at that distance for the whole of the shot. */}
      <mesh material={beam} position={[-1.5, 2.05, 0]} castShadow><boxGeometry args={[0.1, 0.1, 2.2]} /></mesh>
      {[-0.6, -0.2, 0.2, 0.6].map((k, i) => <mesh key={'t' + i} material={iron} position={[-1.5, 1.85 - i * 0.02, k]} rotation={[0, 0, 0.2]} castShadow><boxGeometry args={[0.05, 0.3, 0.05]} /></mesh>)}
    </group>
  );
};

// ---------------------------------------------------------------- dust in the sunbeam, and oven smoke behind
export const Dust: React.FC<{ t: number }> = ({ t }) => {
  const pts = useMemo(() => {
    const r = rng(5), pos = new Float32Array(260 * 3);
    for (let i = 0; i < 260; i++) { pos[i * 3] = (r() - 0.5) * 14; pos[i * 3 + 1] = 0.2 + r() * 2.6; pos[i * 3 + 2] = (r() - 0.5) * 14; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); return g;
  }, []);
  const mat = useMemo(() => new THREE.PointsMaterial({ color: '#FFF0D2', size: 0.018, transparent: true, opacity: 0.35, depthWrite: false }), []);
  pts.rotateY(Math.sin(t * 0.05) * 0.02);
  return <points geometry={pts} material={mat} />;
};

// ---------------------------------------------------------------- the far layer: a hill ridge and the roofs of the quarter
// behind the lane, so no shot looks at bare ground to the horizon
export const FarHills: React.FC = () => {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(400, 160, 90, 30); g.rotateX(-Math.PI / 2); g.translate(0, 0, -110);
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      const h = 6 + 9 * fbm2(x * 0.012, z * 0.02) + 4 * fbm2(x * 0.05 + 3, z * 0.04);
      p.setY(i, Math.max(0, h * Math.min(1, Math.max(0, (-z - 62) / 40))));
    }
    g.computeVertexNormals(); return g;
  }, []);
  const mat = useMemo(() => { const tx = dirtTex().clone(); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(18, 8); tx.needsUpdate = true; const m = new THREE.MeshStandardMaterial({ map: tx, bumpMap: tx, bumpScale: 3, roughness: 1, color: '#B08A62' }); m.name = 'farhills'; return m; }, []);
  return <mesh geometry={geo} material={mat} receiveShadow />;
};
export const FarRoofs: React.FC<{ t: number }> = ({ t }) => {
  const wall = tm('vfarwall', plasterTex(), { rough: 0.95 });
  const beam = tm('vfarbeam', woodTex(), { rough: 0.9 });
  const rows: [number, number, number, number, number][] = [
    [-14, -30, 7, 4.4, 3.2], [-3, -34, 8, 5.0, 3.6], [8, -31, 6.5, 4.0, 3.0], [18, -37, 9, 5.4, 3.8],
    [-22, -40, 8, 5.0, 3.4], [2, -46, 10, 5.6, 4.0], [24, -48, 8, 4.8, 3.4], [-8, -52, 9, 5.2, 3.8],
  ];
  return (
    <group>
      {rows.map(([x, z, w, h, d], i) => (
        <group key={i} position={[x, vGround(x, z), z]} rotation={[0, (i % 3 - 1) * 0.18, 0]}>
          <mesh material={wall} position={[0, h / 2, 0]} castShadow receiveShadow><boxGeometry args={[w, h, d]} /></mesh>
          <mesh material={beam} position={[0, h + 0.12, 0]} castShadow><boxGeometry args={[w + 0.3, 0.24, d + 0.3]} /></mesh>
          <mesh material={wall} position={[w * 0.3, h * 0.55, d / 2 + 0.02]}><boxGeometry args={[0.7, 0.8, 0.08]} /></mesh>
        </group>
      ))}
    </group>
  );
};
// oven smoke: soft sprites rising behind the roofs
export const Smoke: React.FC<{ t: number }> = ({ t }) => {
  const tex = useMemo(() => ct('vsmoke', 128, 128, (g) => {
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(240,232,222,0.55)'); gr.addColorStop(0.5, 'rgba(232,222,210,0.22)'); gr.addColorStop(1, 'rgba(232,222,210,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  }), []);
  const cols: [number, number, number][] = [[-6, -30, 0], [10, -38, 2.2], [-18, -44, 4.1]];
  return (
    <group>
      {cols.map(([x, z, ph], i) => Array.from({ length: 4 }, (_, k) => {
        const u = ((t * 0.09 + ph + k * 0.25) % 1);
        const y = 3.2 + u * 5.5, s = 1.6 + u * 3.4;
        return <mesh key={i + '-' + k} position={[x + Math.sin(u * 3 + i) * 0.7, vGround(x, z) + y, z]} renderOrder={3}>
          <planeGeometry args={[s, s]} />
          <meshBasicMaterial map={tex} transparent opacity={0.35 * (1 - u)} depthWrite={false} />
        </mesh>;
      }))}
    </group>
  );
};

// ---------------------------------------------------------------- at the lens: a tipped bucket and two stones, so the
// nearest layer is never bare ground (the skill's "something at the lens" rule)
export const LensProps: React.FC<{ t: number }> = ({ t }) => {
  const beam = tm('vlbeam', woodTex(), { rough: 0.85 });
  const iron = tm('vliron', null, { color: '#55505A', rough: 0.55, metal: 0.6 });
  const stone = tm('vlstone', stoneTex(), { rough: 0.94 });
  return (
    <group position={[-1.18, vGround(-1.18, 1.55), 1.55]}>
      <group position={[0, 0.2, 0]} rotation={[0.15, 0.5, 1.35]}>
        <mesh material={beam} castShadow receiveShadow><cylinderGeometry args={[0.21, 0.17, 0.32, 16, 1, true]} /></mesh>
        <mesh material={beam} position={[0, -0.16, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><circleGeometry args={[0.17, 16]} /></mesh>
        <mesh material={iron} position={[0, 0.13, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><torusGeometry args={[0.21, 0.018, 6, 18]} /></mesh>
        <mesh material={iron} position={[0, -0.1, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.19, 0.014, 6, 18]} /></mesh>
      </group>
      <mesh material={stone} position={[0.34, 0.09, 0.22]} rotation={[0.3, 0.7, 0.2]} castShadow receiveShadow><icosahedronGeometry args={[0.13, 1]} /></mesh>
      <mesh material={stone} position={[0.16, 0.06, 0.46]} rotation={[0.1, 1.9, 0.4]} castShadow receiveShadow><icosahedronGeometry args={[0.085, 1]} /></mesh>
    </group>
  );
};

// ---------------------------------------------------------------- barrels by the workshop
export const Barrels: React.FC<{ p: V3 }> = ({ p }) => {
  const wood = tm('vbarrel', woodTex(), { rough: 0.85 });
  const iron = tm('vbariron', null, { color: '#4E4A46', rough: 0.6, metal: 0.5 });
  return (
    <group position={p}>
      {[[0, 0, 0.34, 0.44], [0.62, 0.3, 0.28, 0.38]].map(([x, z, r, h], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh material={wood} position={[0, h / 2, 0]} castShadow receiveShadow><cylinderGeometry args={[r, r * 0.92, h, 16]} /></mesh>
          {[0.22, 0.62].map((k) => <mesh key={k} material={iron} position={[0, h * k, 0]}><torusGeometry args={[r * 0.99, 0.018, 6, 16]} /></mesh>)}
        </group>
      ))}
    </group>
  );
};
// ---------------------------------------------------------------- a line of washing between two houses
export const ClothLine: React.FC<{ p: V3; t: number }> = ({ p, t }) => {
  const cloth = tm('vcloth', null, { color: '#E8DCC8', rough: 0.9, side: THREE.DoubleSide });
  const blue = tm('vcloth2', null, { color: '#8FA6C8', rough: 0.9, side: THREE.DoubleSide });
  const rope = tm('vropeline', null, { color: '#C9B48A', rough: 0.95 });
  const items: [number, number, number, boolean][] = [[-0.9, 2.1, 0.5, false], [-0.2, 2.05, 0.42, true], [0.55, 2.12, 0.55, false]];
  return (
    <group position={p}>
      <mesh material={rope} position={[0, 2.15, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.012, 0.012, 3.0, 5]} /></mesh>
      {items.map(([x, y, h, isBlue], i) => {
        const sway = Math.sin(t * 1.6 + i * 1.3) * 0.05;
        return <mesh key={i} material={isBlue ? blue : cloth} position={[x, y - h / 2, 0.02]} rotation={[sway, 0, sway * 0.6]} castShadow><planeGeometry args={[0.42, h]} /></mesh>;
      })}
    </group>
  );
};

// ---------------------------------------------------------------- a cloth awning on two poles, and a stack of pots
export const Awning: React.FC<{ p: V3 }> = ({ p }) => {
  const beam = tm('vawbeam', woodTex(), { rough: 0.85 });
  const cloth = tm('vawcloth', null, { color: '#D9C6A8', rough: 0.92, side: THREE.DoubleSide });
  return (
    <group position={p}>
      {[-0.9, 0.9].map((z) => <mesh key={z} material={beam} position={[0.55, 1.05, z]} castShadow><boxGeometry args={[0.09, 2.1, 0.09]} /></mesh>)}
      <mesh material={cloth} position={[0.3, 2.0, 0]} rotation={[0, 0, 0.22]} castShadow receiveShadow><planeGeometry args={[1.5, 2.0]} /></mesh>
      <mesh material={beam} position={[0.5, 1.86, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.03, 0.03, 2.0, 6]} /></mesh>
    </group>
  );
};
export const Pots: React.FC<{ p: V3 }> = ({ p }) => {
  const pot = tm('vpots', null, { color: '#8A5A38', rough: 0.8 });
  const pot2 = tm('vpots2', null, { color: '#A5714A', rough: 0.8 });
  return (
    <group position={p}>
      <mesh material={pot} position={[0, 0.22, 0]} castShadow receiveShadow><cylinderGeometry args={[0.24, 0.17, 0.44, 14]} /></mesh>
      <mesh material={pot2} position={[0.42, 0.16, 0.16]} castShadow receiveShadow><cylinderGeometry args={[0.18, 0.13, 0.32, 14]} /></mesh>
      <mesh material={pot} position={[0.2, 0.55, 0.06]} castShadow receiveShadow><cylinderGeometry args={[0.15, 0.11, 0.26, 14]} /></mesh>
    </group>
  );
};

// ---------------------------------------------------------------- the set
export const VillageSet: React.FC<{ t: number; cam: V3 }> = ({ t, cam }) => (
  <>
    <VSky t={t} cam={cam} />
    <VLand />
    <VGrass />
    <Dust t={t} />
    <LensProps t={t} />
    {/* the lane runs along z; facades face it on both sides, staggered so the street reads */}
    <FarHills />
    <FarRoofs t={t} />
    <Smoke t={t} />
    <MudHouse p={[-5.2, 0, 1.0]} yaw={Math.PI / 2 - 0.08} w={5.0} d={3.6} h={3.0} ladder tint="#A9744A" doorCol="#23406E" />
    <MudHouse p={[5.3, 0, -1.0]} yaw={-Math.PI / 2 + 0.1} w={5.6} d={3.8} h={3.3} tint="#C79A68" doorCol="#23406E" />
    <MudHouse p={[-5.4, 0, -8.5]} yaw={Math.PI / 2 - 0.12} w={4.6} d={3.4} h={2.8} tint="#F0E3CD" doorCol="#23406E" />
    <MudHouse p={[5.6, 0, -10.5]} yaw={-Math.PI / 2 + 0.06} w={5.0} d={3.6} h={3.2} door={false} tint="#B07E52" />
    <MudHouse p={[-5.6, 0, -17.5]} yaw={Math.PI / 2 + 0.1} w={4.4} d={3.2} h={2.6} tint="#CE9E70" />
    <MudHouse p={[5.4, 0, -20.0]} yaw={-Math.PI / 2 - 0.08} w={4.8} d={3.4} h={3.0} tint="#B8875A" />
    <Well p={[3.3, vGround(3.3, -4.2), -4.2]} t={t} />
    <Workshop p={[-3.2, vGround(-3.2, -13.5), -13.5]} yaw={1.1} />
    <Barrels p={[-2.6, vGround(-2.6, -11.2), -11.2]} />
    <Awning p={[-3.05, vGround(-3.05, -7.2), -7.2]} />
    <Pots p={[-3.9, vGround(-3.9, -9.4), -9.4]} />
    <ClothLine p={[-4.4, 0, -6.4]} t={t} />
  </>
);
