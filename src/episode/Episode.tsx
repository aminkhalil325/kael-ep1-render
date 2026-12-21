// The episode as one timeline. Each scene keeps its own composition (so a scene can still be rendered and
// reviewed on its own); this file only decides which scene is on screen at an episode frame, and lays the
// captions, the journey bar and the sound on top of it.
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, getInputProps } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { VillageSceneB as VillageScene, VBFPS as VFPS, VBDUR as VDUR } from '../VillageSceneB';
import { MarketScene, MFPS, MDUR } from '../MarketScene';
import { SquareScene, SFPS, SDUR } from '../SquareScene';
import { HomeScene, HFPS, HDUR } from '../HomeScene';
import { StoneScene, KFPS, KDUR } from '../StoneScene';
import { RoadScene, RFPS, RDUR } from '../RoadScene';
import { GateScene, TestScene, GFPS, GDUR, TDUR } from '../GateScenes';
import { SceneStub } from './SceneStub';
import { castS1, bucketS1, bucketStateS1 } from '../kael/s1';
import { IdPass } from '../idpass';
import { Captions } from './Captions';
import { JourneyBar } from './JourneyBar';
import { EPISODE_FRAMES, FPS, SCENES, sceneAtFrame, sceneByN, localFrame } from './timeline';
import { BEDS, CUES } from './sound';

type SceneComp = React.FC<{ t: number; frame: number }>;

// Scenes whose set is built and audited. A scene missing here renders its stub, never a stand-in shot.
export const BUILT: Record<number, { comp: SceneComp; fps: number; dur: number }> = {
  1: { comp: VillageScene, fps: VFPS, dur: VDUR },
  2: { comp: MarketScene, fps: MFPS, dur: MDUR },
  3: { comp: SquareScene, fps: SFPS, dur: SDUR },
  4: { comp: HomeScene, fps: HFPS, dur: HDUR },
  5: { comp: StoneScene, fps: KFPS, dur: KDUR },
  6: { comp: RoadScene, fps: RFPS, dur: RDUR },
  7: { comp: GateScene, fps: GFPS, dur: GDUR },
  8: { comp: TestScene, fps: GFPS, dur: TDUR },
};


// The recorded voiceover, one file per scene, each starting on its scene's first frame and cut at the scene's end.
// Mounted with --props '{"withVo":true}'. Music and effects mount separately with '{"withSound":true}' once the stems
// exist; until then the render carries the voice alone.
const Vo: React.FC = () => (
  <>
    {SCENES.map((s) => (
      <Sequence key={'vo' + s.n} from={s.first} durationInFrames={Math.round((s.end - s.start) * FPS)} layout="none">
        <Audio src={staticFile(`audio/vo/s0${s.n}.wav`)} volume={1} />
      </Sequence>
    ))}
  </>
);

// Sound is mounted only when the stems exist (render with --props '{"withSound":true}' once they do).
const Sound: React.FC = () => (
  <>
    {BEDS.map((b) => {
      const s = sceneByN(b.scene);
      const dur = Math.round((s.end - s.start) * FPS);
      const fadeInF = Math.max(1, Math.round(b.fadeIn * FPS));
      const fadeOutF = Math.max(1, Math.round(b.fadeOut * FPS));
      return (
        <Sequence key={b.id} from={s.first} durationInFrames={dur} layout="none">
          <Audio
            src={staticFile(b.slot)}
            volume={(f) => {
              const up = Math.min(1, f / fadeInF);
              const down = Math.min(1, (dur - f) / fadeOutF);
              return b.gain * Math.min(up, down);
            }}
          />
        </Sequence>
      );
    })}
    {CUES.map((c) => (
      <Sequence key={c.id} from={Math.round(c.at * FPS)} layout="none">
        <Audio src={staticFile(c.slot)} volume={c.gain} />
      </Sequence>
    ))}
  </>
);

export const Episode: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const scene = sceneAtFrame(frame);
  const lf = localFrame(frame);
  const built = BUILT[scene.n];
  const props = getInputProps() as { withSound?: boolean; withVo?: boolean; noCaptions?: boolean; idPass?: boolean };

  return (
    <AbsoluteFill style={{ backgroundColor: '#10141c' }}>
      {built ? (
        <ThreeCanvas width={1080} height={1920} dpr={1} gl={{ antialias: false, preserveDrawingBuffer: true }}
          camera={{ fov: 40, position: [0, 2, 6] }} shadows>
          {/* Scene 1 is the only scene whose acting comes from a cast table (src/kael/s1.ts) plus the bucket's
              contact state. The standalone composition passed those three props and the Episode did not, so the film
              rendered the older internal actor list and the acting path never ran in the thing we ship. */}
          {scene.n === 1
              ? <built.comp t={lf / built.fps} frame={lf} {...({ cast: castS1, bucketAt: bucketS1, bucketState: bucketStateS1 } as Record<string, unknown>)} />
              : <built.comp t={lf / built.fps} frame={lf} />}
          {props.idPass && <IdPass frame={frame} />}
        </ThreeCanvas>
      ) : (
        <SceneStub n={scene.n} t={t} />
      )}
      {!props.noCaptions && !props.idPass && <Captions t={t} />}
      {!props.idPass && <JourneyBar frame={frame} />}
      {props.withVo && <Vo />}
      {props.withSound && <Sound />}
    </AbsoluteFill>
  );
};

export const EPISODE_DURATION = EPISODE_FRAMES;
