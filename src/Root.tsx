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
import { GateVideo, GFPS, GDUR, TestVideo, TDUR } from './GateScenes';
import { Episode, EPISODE_DURATION } from './episode/Episode';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { VillageSceneB as VillageScene1, VBFPS as S1FPS, VBDUR as S1DUR } from './VillageSceneB';
import { castS1, bucketS1, bucketStateS1 } from './kael/s1';
import { S1Captions } from './kael/captions';
import { Probe } from './probe';
import { vbCam } from './VillageSceneB';
import { SitCard, SITCARD_W, SITCARD_H } from './SitCard';
import { SampleCoinVideo, SAMPLE_FPS, SAMPLE_DUR } from './SampleCoin';
import { Compare } from './Compare';
import { CoinBendVideo, BEND_FPS, BEND_DUR } from './CoinBend';

// Scene 1 built from a cast table: the shipped acting pattern, real contact on the bucket, the camera keys as data.
const Scene1Video: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#10141c' }}>
      <ThreeCanvas width={1080} height={1920} dpr={1} gl={{ antialias: false, preserveDrawingBuffer: true }} camera={{ fov: 40, position: [0, 2, 6] }} shadows>
        <Probe cam={vbCam} dur={S1DUR} name="s1" />
        <VillageScene1 t={frame / S1FPS} frame={frame} cast={castS1} bucketAt={bucketS1} bucketState={bucketStateS1} />
      </ThreeCanvas>
      <S1Captions t={frame / S1FPS} />
    </AbsoluteFill>
  );
};
// 1080x1920 at 30 fps: change these here if brand.json asks for another format
export const Root: React.FC = () => (
  <>
    <Composition id="CoinBend" component={CoinBendVideo} durationInFrames={Math.round(BEND_DUR * BEND_FPS)} fps={BEND_FPS} width={1080} height={1920} />
    <Composition id="Compare" component={Compare} durationInFrames={1} fps={30} width={1600} height={900} />
    <Composition id="Film" component={Video} durationInFrames={Math.round(DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Village" component={VillageVideo} durationInFrames={Math.round(VDUR * VFPS)} fps={VFPS} width={1080} height={1920} />
    <Composition id="Square" component={SquareVideo} durationInFrames={Math.round(SDUR * SFPS)} fps={SFPS} width={1080} height={1920} />
    <Composition id="Home" component={HomeVideo} durationInFrames={Math.round(HDUR * HFPS)} fps={HFPS} width={1080} height={1920} />
    <Composition id="Stone" component={StoneVideo} durationInFrames={Math.round(KDUR * KFPS)} fps={KFPS} width={1080} height={1920} />
    <Composition id="Road" component={RoadVideo} durationInFrames={Math.round(RDUR * RFPS)} fps={RFPS} width={1080} height={1920} />
    <Composition id="Gate" component={GateVideo} durationInFrames={Math.round(GDUR * GFPS)} fps={GFPS} width={1080} height={1920} />
    {/* scene 8 had no composition of its own, which is why the ending had no stills: it is the test scene, and the
        film's last fourteen seconds were only ever seen inside the whole Episode render. */}
    <Composition id="Scene8" component={TestVideo} durationInFrames={Math.round(TDUR * GFPS)} fps={GFPS} width={1080} height={1920} />
    <Composition id="Episode" component={Episode} durationInFrames={EPISODE_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="VillageB" component={VillageVideoB} durationInFrames={Math.round(VBDUR * VBFPS)} fps={VBFPS} width={1080} height={1920} />
    <Composition id="Market" component={MarketVideo} durationInFrames={Math.round(MDUR * MFPS)} fps={MFPS} width={1080} height={1920} />
    <Composition id="SitCard" component={SitCard} durationInFrames={1} fps={30} width={SITCARD_W} height={SITCARD_H} />
    <Composition id="SampleCoin" component={SampleCoinVideo} durationInFrames={Math.round(SAMPLE_DUR * SAMPLE_FPS)} fps={SAMPLE_FPS} width={1080} height={1920} />
    <Composition id="Scene1" component={Scene1Video} durationInFrames={Math.round(S1DUR * S1FPS)} fps={S1FPS} width={1080} height={1920} />
  </>
);
