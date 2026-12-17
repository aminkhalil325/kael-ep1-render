// Placeholder for a scene whose set is not built yet. It renders a flat card, never a fake shot:
// if the episode is rendered while a stub is still here, the gap is obvious instead of quietly wrong.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { sceneByN } from './timeline';

export const SceneStub: React.FC<{ n: number; t: number }> = ({ n }) => {
  const s = sceneByN(n);
  return (
    <AbsoluteFill style={{ backgroundColor: '#10141c', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', color: '#8fa0b8', fontFamily: 'monospace' }}>
        <div style={{ fontSize: 40, letterSpacing: 2 }}>SCENE {s.n}</div>
        <div style={{ fontSize: 26, marginTop: 10 }}>{s.titleEn}</div>
        <div style={{ fontSize: 20, marginTop: 18, color: '#5b6a80' }}>set not built yet</div>
      </div>
    </AbsoluteFill>
  );
};
