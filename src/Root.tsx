import React from 'react';
import { Composition } from 'remotion';
import { Video } from './Video';
import { VillageVideo, VFPS, VDUR } from './VillageScene';
import { MarketVideo, MFPS, MDUR } from './MarketScene';
import { FPS, DURATION } from './cues';
import { VillageVideoB, VBFPS, VBDUR } from './VillageSceneB';
import { SquareVideo, SFPS, SDUR } from './SquareScene';
import { HomeVideo, HFPS, HDUR } from './HomeScene';
import { StoneVideo, KFPS, KDUR } from './StoneScene';
import { RoadVideo, RFPS, RDUR } from './RoadScene';
import { GateVideo, TestVideo, GFPS, GDUR, TDUR } from './GateScenes';
import { Episode, EPISODE_DURATION } from './episode/Episode';
// 1080x1920 at 30 fps: change these here if brand.json asks for another format
export const Root: React.FC = () => (
  <>
    <Composition id="Film" component={Video} durationInFrames={Math.round(DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Village" component={VillageVideo} durationInFrames={Math.round(VDUR * VFPS)} fps={VFPS} width={1080} height={1920} />
    <Composition id="Square" component={SquareVideo} durationInFrames={Math.round(SDUR * SFPS)} fps={SFPS} width={1080} height={1920} />
    <Composition id="Home" component={HomeVideo} durationInFrames={Math.round(HDUR * HFPS)} fps={HFPS} width={1080} height={1920} />
    <Composition id="Stone" component={StoneVideo} durationInFrames={Math.round(KDUR * KFPS)} fps={KFPS} width={1080} height={1920} />
    <Composition id="Road" component={RoadVideo} durationInFrames={Math.round(RDUR * RFPS)} fps={RFPS} width={1080} height={1920} />
    <Composition id="Gate" component={GateVideo} durationInFrames={Math.round(GDUR * GFPS)} fps={GFPS} width={1080} height={1920} />
    <Composition id="Test" component={TestVideo} durationInFrames={Math.round(TDUR * GFPS)} fps={GFPS} width={1080} height={1920} />
    <Composition id="Episode" component={Episode} durationInFrames={EPISODE_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="VillageB" component={VillageVideoB} durationInFrames={Math.round(VBDUR * VBFPS)} fps={VBFPS} width={1080} height={1920} />
    <Composition id="Market" component={MarketVideo} durationInFrames={Math.round(MDUR * MFPS)} fps={MFPS} width={1080} height={1920} />
  </>
);
