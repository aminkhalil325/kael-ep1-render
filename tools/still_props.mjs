import path from 'node:path'; import fs from 'node:fs';
import { bundle } from '@remotion/bundler'; import { selectComposition, renderStill } from '@remotion/renderer';
const root='/downloads/work/project'; const props=JSON.parse(process.env.P||'{}'); const out=process.env.OUT;
const bd=path.join(root,'out/bundle');
if(process.env.REUSE!=='1') await bundle({entryPoint:path.join(root,'src/index.ts'),outDir:bd});
const comp=await selectComposition({serveUrl:bd,id:process.env.ID||'SitCard',inputProps:props,chromiumOptions:{gl:'swangle'}});
await renderStill({serveUrl:bd,composition:comp,frame:Number(process.env.FRAME||0),output:out,imageFormat:'png',scale:1,inputProps:props,chromiumOptions:{gl:'swangle'},timeoutInMilliseconds:300000});
console.log('ok',out);
