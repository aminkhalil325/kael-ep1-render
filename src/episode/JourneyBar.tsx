// The document asks for a fixed visual progress element for the distance from the village to the academy:
// an editing element, not a thing in the world. One thin line, drawn as the episode runs.
import React from 'react';
import { EPISODE_FRAMES } from './timeline';

export const JourneyBar: React.FC<{ frame: number }> = ({ frame }) => {
  const u = Math.min(1, Math.max(0, frame / (EPISODE_FRAMES - 1)));
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 6, backgroundColor: 'rgba(0,0,0,0.35)' }}>
      <div style={{ width: `${u * 100}%`, height: '100%', backgroundColor: 'rgba(255,214,120,0.9)' }} />
    </div>
  );
};
