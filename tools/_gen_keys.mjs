// propose extra face keys so no drawn character is frozen for more than 20 frames
import { build } from 'esbuild';
import fs from 'node:fs'; import path from 'node:path';
const root='/downloads/work/project';
const load=async(e)=>{const r=await build({entryPoints:[path.join(root,e)],bundle:true,write:false,format:'esm',platform:'node',logLevel:'silent',external:['react','react-dom','three','@remotion/three','@react-three/fiber','remotion','three/examples/*']});const t=path.join(root,'out/.g_'+path.basename(e).replace(/[^a-z0-9]/gi,'_')+'.mjs');fs.mkdirSync(path.dirname(t),{recursive:true});fs.writeFileSync(t,r.outputFiles[0].text);return import('file://'+t+'?v='+Date.now());};
const S1=await load('src/kael/s1.ts'), T=await load('src/episode/timeline.ts');
const FPS=30, sc=T.sceneByN(1), first=sc.first, last=sc.last, vo4=T.timingOf(4).start;
const well=(t)=>t>=vo4&&t<vo4+3.75;
const tracks={kael:S1.KAEL_TRACK, father:S1.FATHER_TRACK, mother:S1.MOTHER_TRACK};
const vis={kael:(t)=>true, father:(t)=>!well(t), mother:(t)=>!well(t)};
// shot windows where each character is on screen at all
const shots=[[0,T.timingOf(2).start,'none'],[T.timingOf(2).start,T.timingOf(3).start,'kael'],[T.timingOf(3).start,vo4,'kael'],[vo4,vo4+3.75,'kael'],[vo4+3.75,T.timingOf(5).start+0.9,'kael+father'],[T.timingOf(5).start+0.9,T.timingOf(6).start,'kael+mother'],[T.timingOf(6).start,T.timingOf(7).start,'mother'],[T.timingOf(7).start,sc.end,'kael']];
const palette=[{eyes:'half'},{brow:-0.32},{mouth:'smirk'},{eyes:'dot'},{brow:0.16},{mouth:'line'},{look:0.3},{eyes:'arc'},{brow:-0.1},{mouth:'o'}];
let pi=0;
for (const [a,b,who] of shots) {
  if (who==='none') continue;
  const chars=who.split('+');
  const fa=Math.round(a*FPS), fb=Math.round(b*FPS);
  const all=[];
  for(const c of chars) for(const [t] of tracks[c]) { const f=Math.round(t*FPS); if(f>=fa&&f<fb) all.push({f,c}); }
  all.sort((x,y)=>x.f-y.f);
  const need=[]; let prev=fa;
  for(const e of all){ if(e.f-prev>20){ need.push({from:prev,to:e.f,who:chars[0]}); } prev=e.f; }
  if(fb-prev>20) need.push({from:prev,to:fb,who:chars[0]});
  for(const g of need){
    const n=Math.ceil((g.to-g.from)/15);
    for(let i=1;i<=n;i++){ const f=Math.round(g.from+(g.to-g.from)*i/(n+1)); console.log(`${g.who}\tf${f}\t${(f/FPS).toFixed(3)}\t${JSON.stringify(palette[pi++%palette.length])}`); }
  }
}
