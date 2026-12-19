// ARCHIVED 19 Dec 2026. Superseded by SquareScene, which composes the floor and the wall directly so each shot can
// place them. Kept for future videos; do not import this into episode 1.
import React from 'react';
import { V3 } from '../cues';
import { VSky, FarHills, Dust, vGround } from '../village';
import { SquareFloor, SquareWall, NoticeBoard, KingPlaque, Lantern, Crowd } from '../square';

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
