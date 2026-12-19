// The fit's own subject boxes, drawn as wireframes in the scene so the renderer projects them with the camera it is
// actually using. This is the instrument that settled the Gate question: if a box does not hug what it is supposed to
// bound, the framing is wrong for a measurable reason and not a matter of taste.
import React from 'react';
import * as THREE from 'three';
import type { Box } from './fit';

export const SHOW_FIT_BOXES = false; // the pass is over: the instrument comes off for the eight pictures

export const FitBoxes: React.FC<{ boxes: Box[]; on?: boolean }> = ({ boxes, on = SHOW_FIT_BOXES }) => {
  if (!on) return null;
  return (
    <>
      {boxes.map((b, i) => {
        const w = b.max[0] - b.min[0], h = b.max[1] - b.min[1], d = b.max[2] - b.min[2];
        return (
          <lineSegments
            key={'fitbox' + i}
            position={[(b.min[0] + b.max[0]) / 2, (b.min[1] + b.max[1]) / 2, (b.min[2] + b.max[2]) / 2]}
            geometry={new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d))}
            renderOrder={9}
          >
            <lineBasicMaterial color={i === 0 ? '#00FF88' : '#FF00CC'} depthTest={false} transparent />
          </lineSegments>
        );
      })}
    </>
  );
};
