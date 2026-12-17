import { Config } from '@remotion/cli/config';

// ANGLE uses the real GPU through Direct3D, which is far faster for WebGL than software rendering.
// 'swangle' is software WebGL and always available (what a GitHub runner needs); override with GL=angle locally.
Config.setChromiumOpenGlRenderer((process.env.GL as 'angle' | 'swangle' | 'egl' | null) ?? 'swangle');
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setConcurrency(Number(process.env.CONCURRENCY ?? 2));
Config.setDelayRenderTimeoutInMilliseconds(120000);
