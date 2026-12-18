import { build } from 'esbuild';
import fs from 'node:fs'; import path from 'node:path';
const root='/downloads/work/project';
const load=async(e)=>{const r=await build({entryPoints:[path.join(root,e)],bundle:true,write:false,format:'esm',platform:'node',logLevel:'silent',external:['react','react-dom','three','@remotion/three','@react-three/fiber','remotion','three/examples/*']});const t=path.join(root,'out/.h_'+path.basename(e).replace(/[^a-z0-9]/gi,'_')+'.mjs');fs.mkdirSync(path.dirname(t),{recursive:true});fs.writeFileSync(t,r.outputFiles[0].text);return import('file://'+t+'?v='+Date.now());};
const C=await load('src/cast.ts'), S1=await load('src/kael/s1.ts'), T=await load('src/episode/timeline.ts'), VB=await load('src/VillageSceneB.tsx');
for (const t of [0.5, T.timingOf(6).start+0.5, T.timingOf(6).start+2]) {
  const cam=VB.vbCam(t).p; const a=S1.castS1(t, cam).find(x=>x.id==='mom_1');
  if(!a){console.log(t,'no mom');continue;}
  const hl=C.handWorld(a,cam,'L'), hr=C.handWorld(a,cam,'R');
  const mid=[(hl[0]+hr[0])/2,(hl[1]+hr[1])/2,(hl[2]+hr[2])/2];
  console.log(t.toFixed(2),'handL',hl.map(v=>v.toFixed(2)).join(','),'handR',hr.map(v=>v.toFixed(2)).join(','),'mid',mid.map(v=>v.toFixed(2)).join(','));
}
