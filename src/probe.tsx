// Camera probe. Sweeps every camera key time inside ONE rendered frame and raycasts from the lens to that shot's
// look point, so a lens buried inside geometry, or a subject hidden behind a wall, fails a check instead of turning
// up later as a brown still. Mount it inside a scene canvas and render a single still with inputProps { probe: true }.
// The result comes out on the browser console as one "PROBE <scene> <json>" line, which tools/probe.mjs collects.
import React from 'react';
import { useThree } from '@react-three/fiber';
import { getInputProps } from 'remotion';
import * as THREE from 'three';

type Cam = { p: number[]; l: number[]; f: number };

export const Probe: React.FC<{ cam: (t: number) => Cam; dur: number; name: string; step?: number }> = ({ cam, dur, name, step = 0.25 }) => {
  const { scene, camera } = useThree();
  const ran = React.useRef(false);
  React.useEffect(() => {
    const props: any = getInputProps();
    if (!props || !props.probe || ran.current) return;
    ran.current = true;
    const cam3 = camera as THREE.PerspectiveCamera;
    const rows: any[] = [];
    for (let t = 0; t <= dur + 1e-6; t += step) {
      const c = cam(t);
      cam3.position.set(c.p[0], c.p[1], c.p[2]);
      cam3.up.set(0, 1, 0);
      cam3.lookAt(c.l[0], c.l[1], c.l[2]);
      cam3.fov = c.f;
      cam3.updateProjectionMatrix();
      cam3.updateMatrixWorld(true);
      scene.updateMatrixWorld(true);
      const from = new THREE.Vector3().setFromMatrixPosition(cam3.matrixWorld);
      const dir = new THREE.Vector3(c.l[0], c.l[1], c.l[2]).sub(from);
      const dist = dir.length();
      dir.normalize();
      const ray = new THREE.Raycaster(from, dir, 0.02, dist + 8);
      // dust and other particle clouds are not occluders: ignore Points, Sprites and Lines
      const hits = ray.intersectObjects(scene.children, true).filter((h) => {
        const o: any = h.object; if (o.visible === false) return false;
        if (o.isPoints || o.isSprite || o.isLine) return false;
        let n: any = o; while (n) { if (n.isPoints || n.isSprite || n.isLine) return false; n = n.parent; }
        return true;
      });
      const first = hits[0];
      // framing: where the shot's look point (its subject anchor) lands on screen, and how tall a person
      // standing there would appear. A lens aimed past the set shows up here as off-frame or tiny.
      const ndc = new THREE.Vector3(c.l[0], c.l[1], c.l[2]).project(cam3);
      const ax = +((ndc.x + 1) / 2).toFixed(3), ay = +((1 - ndc.y) / 2).toFixed(3);
      const behind = ndc.z >= 1;
      const hFrac = +(1.9 / (2 * Math.max(dist, 0.01) * Math.tan((c.f * Math.PI) / 360))).toFixed(3);
      const framing = behind ? 'behind' : ax < 0.08 || ax > 0.92 || ay < 0.08 || ay > 0.92 ? 'offframe' : hFrac < 0.12 ? 'tiny' : 'ok';
      rows.push({
        anchor: [ax, ay],
        h: hFrac,
        framing,
        t: +t.toFixed(2),
        dist: +dist.toFixed(2),
        hit: first ? (first.object.name || first.object.type) : null,
        d: first ? +first.distance.toFixed(2) : null,
        verdict: !first ? 'open' : first.distance < 0.35 ? 'buried' : first.distance < dist - 0.4 ? 'blocked' : 'clear',
      });
    }
    console.log('PROBE ' + name + ' ' + JSON.stringify(rows));
  }, []);
  return null;
};
