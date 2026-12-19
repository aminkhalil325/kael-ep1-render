// ID pass: the same scene graph, the same camera keys and the same frame numbers, rendered with every object in a
// flat unique colour on black, at whatever scale the caller renders at (270x480 for the checks). It is not a second
// scene: it mounts inside the same ThreeCanvas as the beauty render and only swaps materials for the frame.
//
// Every frame it logs one line, `IDMAP {json}`, mapping each colour to the object path it came from, so a checker can
// read a pass frame and say exactly which object owns a pixel. tools/idpass.mjs collects those lines.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

// Every object gets its own colour, not a colour from a short palette: red is pinned at 1 so an ID pixel can never be
// confused with black, and the index lives in green and blue, which gives 65,535 distinct objects.
const idColour = (i: number) => (1 << 16) | (((i >> 8) & 0xff) << 8) | (i & 0xff);

const pathOf = (o: THREE.Object3D): string => {
  const parts: string[] = [];
  for (let k: THREE.Object3D | null = o; k; k = k.parent) parts.push(k.name || k.type);
  return parts.reverse().join('/');
};

export const IdPass: React.FC<{ frame?: number }> = ({ frame }) => {
  const cache = useMemo(() => new Map<string, THREE.MeshBasicMaterial>(), []);
  useFrame(({ scene, gl, camera }) => {
    scene.background = new THREE.Color(0x000000);
    scene.fog = null;
    let i = 0;
    const map: Record<string, string> = {};
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      const key = pathOf(o);
      let mat = cache.get(key);
      if (!mat) {
        const col = idColour(++i);
        mat = new THREE.MeshBasicMaterial({ color: col, toneMapped: false, fog: false });
        cache.set(key, mat);
        map['#' + col.toString(16).padStart(6, '0')] = key;
      }
      m.material = mat;
      m.castShadow = false; m.receiveShadow = false;
    });
    const r = gl as THREE.WebGLRenderer;
    r.shadowMap.enabled = false;
    // draw the pass last, straight to the screen, with the grade off, so nothing tints the flat colours
    r.toneMapping = THREE.NoToneMapping;
    r.setRenderTarget(null);
    r.render(scene, camera);
    console.log('IDMAP ' + JSON.stringify({ frame: frame ?? -1, map }));
  }, 100);
  return null;
};
