// node tools/cue_sheet.mjs  -> writes SOUND_CUE_SHEET.md from src/episode/sound.ts
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '..');
const r = await build({ entryPoints: [path.join(root, 'src/episode/sound.ts')], bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent' });
const m = await import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].text).toString('base64'));
const S = m.CUE_CHANGES;
const FPS = 30;
const rows = S.map((c, i) => {
  const prev = i === 0 ? 0 : S[i - 1].at;
  return `| ${c.id} | ${c.frame} | ${c.at.toFixed(2)} s | ${(c.at - prev).toFixed(1)} s | ${c.scene} | ${c.kind} | ${c.change} |`;
});
const md = `# Sound cue sheet

Generated from src/episode/sound.ts by tools/cue_sheet.mjs. One change every ten to twelve seconds, twelve across the
episode, which is the reference's five to six cues a minute at this length. Every time is snapped to a line start, so no
change lands mid-word.

The voiceover stays the only thing carrying the story. Each cue is a thing the ear notices: a theme enters, an
instrument drops, an effect lands.

| id | frame | time | since previous | scene | kind | what changes |
|---|---|---|---|---|---|---|
${rows.join('\n')}

## What does not exist yet

The slots are named; the stems are not authored. \`REQUIRED_FILES\` lists them and the mix cannot be rendered until they
exist. Ambience and effects can be synthesised procedurally (wind, crowd, stone friction, a bucket rope), but the four
theme variants are music and cannot be faked by a filter chain: they need to be composed or licensed.
`;
fs.writeFileSync(path.join(root, 'SOUND_CUE_SHEET.md'), md);
console.log(md);
