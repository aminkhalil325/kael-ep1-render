// Camera probe. Sweeps every 0.25 s of camera keys inside ONE rendered frame and checks the shot's subject:
//   1. occlusion: a raycast from the lens to the subject must reach it (first hit at the subject, not a wall)
//   2. framing: the subject projected to screen space must sit inside the safe area and be tall enough to read
// The subject is the registered person closest to the shot's sight line, because in these scenes the look point is a
// focus target, not the subject. Mount it inside a scene canvas and render one still with inputProps { probe: true }.
import React from 'react';
import { useThree } from '@react-three/fiber';
import { getInputProps } from 'remotion';
import * as THREE from 'three';

type Cam = { p: number[]; l: number[]; f: number };
export type Anchor = { name: string; pos: number[] };

let ANCHORS: Anchor[] = [];
/** each scene registers where its people are on the frame it is drawing */
export const setProbeAnchors = (a: Anchor[]) => { ANCHORS = a; };

const occluders = (h: any) => {
  const o: any = h.object;
  if (o.visible === false) return false;
  if (o.isPoints || o.isSprite || o.isLine) return false;
  let n: any = o;
  while (n) { if (n.isPoints || n.isSprite || n.isLine) return false; n = n.parent; }
  return true;
};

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
      const view = new THREE.Vector3(c.l[0], c.l[1], c.l[2]).sub(from).normalize();
      // the subject: the registered person closest to this shot's sight line
      let best: { a: Anchor; perp: number } | null = null;
      for (const a of ANCHORS) {
        const v = new THREE.Vector3(a.pos[0], a.pos[1] + 1.0, a.pos[2]).sub(from);
        const along = v.dot(view);
        if (along <= 0.2) continue;
        const perp = v.clone().sub(view.clone().multiplyScalar(along)).length();
        if (!best || perp < best.perp) best = { a, perp };
      }
      const subj = best && best.perp < 2.5 ? best.a : null;
      let occ = 'nosubject', hit: string | null = null, hitD: number | null = null;
      let anchor: number[] | null = null, hFrac: number | null = null, framing = 'nosubject';
      let dA = 0;
      if (subj) {
        const target = new THREE.Vector3(subj.pos[0], subj.pos[1] + 1.0, subj.pos[2]);
        dA = target.distanceTo(from);
        const dirA = target.clone().sub(from).normalize();
        const rayA = new THREE.Raycaster(from, dirA, 0.02, dA + 4);
        const f = rayA.intersectObjects(scene.children, true).filter(occluders)[0];
        hit = f ? (f.object.name || f.object.type) : null;
        hitD = f ? +f.distance.toFixed(2) : null;
        occ = !f ? 'open' : f.distance < dA - 0.45 ? 'blocked' : 'clear';
        const ndc = target.clone().project(cam3);
        anchor = [+((ndc.x + 1) / 2).toFixed(3), +((1 - ndc.y) / 2).toFixed(3)];
        hFrac = +(1.9 / (2 * Math.max(dA, 0.01) * Math.tan((c.f * Math.PI) / 360))).toFixed(3);
        framing = ndc.z >= 1 ? 'behind'
          : anchor[0] < 0.08 || anchor[0] > 0.92 || anchor[1] < 0.08 || anchor[1] > 0.92 ? 'offframe'
          : hFrac < 0.12 ? 'tiny' : 'ok';
      }
      rows.push({ t: +t.toFixed(2), subj: subj ? subj.name : null, d: +dA.toFixed(2), hit, hitD, occ, anchor, h: hFrac, framing });
    }
    console.log('PROBE ' + name + ' ' + JSON.stringify(rows));
  }, []);
  return null;
};
