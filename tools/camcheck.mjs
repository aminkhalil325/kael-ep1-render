// Camera check against FILM_CRAFT.md §3: lens height and tilt are one decision, so project the horizon for every key
// and flag the frames where the horizon lands on the middle of the picture with the subject floating above it.
// Also states each move in the eye's units: how far the lens travels and through how many degrees it turns.
import fs from 'node:fs';
const m = await import('/tmp/tl_fin.mjs');
const { SCENES, TIMED_LINES } = m;
const H = 1920, W = 1080;
const L = (n) => TIMED_LINES.find((l) => l.n === n).start;
const files = { 1: 'src/VillageSceneB.tsx', 2: 'src/MarketScene.tsx', 3: 'src/SquareScene.tsx', 4: 'src/HomeScene.tsx', 5: 'src/StoneScene.tsx', 6: 'src/RoadScene.tsx', 7: 'src/GateScenes.tsx', 8: 'src/GateScenes.tsx' };

function keysOf(scene) {
  const src = fs.readFileSync(files[scene.n], 'utf8');
  let block = src;
  if (scene.n === 7) block = src.split('const KEYS7: Key[] = [')[1].split('\n];')[0];
  else if (scene.n === 8) block = src.split('const KEYS8: Key[] = [')[1].split('\n];')[0];
  else block = src.split('const KEYS: Key[] = [')[1].split('\n];')[0];
  const out = [];
  for (const k of block.matchAll(/\{ t: ([^,]+),([^}]*)\}/g)) {
    const expr = k[1].trim(), rest = k[2];
    let t = null;
    if (/^vo\((\d+)\)$/.test(expr)) t = L(+expr.match(/\((\d+)\)/)[1]) - scene.start;
    else if (/^vo(\d)?\((\d+)\) \+ ([\d.]+)$/.test(expr)) { const g = expr.match(/vo\d?\((\d+)\) \+ ([\d.]+)/); t = L(+g[1]) - scene.start + +g[2]; }
    else if (/^\(vo\((\d+)\) \+ vo\((\d+)\)\) \/ 2$/.test(expr)) { const g = expr.match(/vo\((\d+)\) \+ vo\((\d+)\)/); t = (L(+g[1]) + L(+g[2])) / 2 - scene.start; }
    else if (/^\(([\d.]+) \+ vo7\((\d+)\)\) \/ 2$/.test(expr)) { const g = expr.match(/\(([\d.]+) \+ vo7\((\d+)\)\)/); t = (+g[1] + L(+g[2]) - scene.start) / 2; }
    else if (/^vo7\((\d+)\)$/.test(expr)) t = L(+expr.match(/\((\d+)\)/)[1]) - scene.start;
    else if (/^SDUR7$/.test(expr)) t = SCENES[6].end - SCENES[6].start;
    else if (/^SDUR8$/.test(expr)) t = SCENES[7].end - SCENES[7].start;
    else if (/^(SDUR|SLEN)$/.test(expr)) t = scene.end - scene.start;
    else if (!isNaN(parseFloat(expr))) t = parseFloat(expr);
    if (t === null) continue;
    const p = (rest.match(/p: \[([-\d.,\s]+)\]/) || [])[1];
    const l = (rest.match(/l: \[([-\d.,\s]+)\]/) || [])[1];
    const f = parseFloat((rest.match(/f: ([-\d.]+)/) || [])[1]);
    if (!p || !l || isNaN(f)) continue;
    const P = p.split(',').map(Number), Lk = l.split(',').map(Number);
    out.push({ t, p: P, l: Lk, f, cut: /cut: true/.test(rest) });
  }
  return out.sort((a, b) => a.t - b.t);
}

let flagged = 0, total = 0;
for (const s of SCENES) {
  const ks = keysOf(s);
  let shot = 1;
  for (let i = 0; i < ks.length; i++) {
    const k = ks[i];
    const dy = k.l[1] - k.p[1];
    const dxz = Math.hypot(k.l[0] - k.p[0], k.l[2] - k.p[2]);
    const pitch = Math.atan2(dy, dxz) * 180 / Math.PI;
    const fy = (H / 2) / Math.tan((k.f * Math.PI / 180) / 2);
    const horizon = H / 2 + fy * Math.tan(pitch * Math.PI / 180);   // y in pixels of the horizon line
    const centreOff = Math.abs(horizon - H / 2) / H;
    total++;
    const bad = centreOff < 0.10;   // horizon within a tenth of the frame middle: subject will float above it
    if (bad) flagged++;
    // move stated in the eye's units, to the next key of the same shot
    const nk = ks[i + 1];
    let moveTxt = '';
    if (nk && !nk.cut) {
      const dist = Math.hypot(nk.p[0] - k.p[0], nk.p[1] - k.p[1], nk.p[2] - k.p[2]);
      const yaw = Math.acos(Math.max(-1, Math.min(1, ((nk.l[0] - nk.p[0]) * (k.l[0] - k.p[0]) + (nk.l[2] - nk.p[2]) * (k.l[2] - k.p[2])) /
        (Math.hypot(nk.l[0] - nk.p[0], nk.l[2] - nk.p[2]) * Math.hypot(k.l[0] - k.p[0], k.l[2] - k.p[2]) + 1e-9)))) * 180 / Math.PI;
      moveTxt = `moves ${dist.toFixed(2)} m / ${yaw.toFixed(1)} deg over ${(nk.t - k.t).toFixed(2)} s`;
    }
    if (bad || i === 0 || k.cut) console.log(`s${s.n} shot ${shot} t=${k.t.toFixed(2)} lens ${k.p[1].toFixed(2)} m pitch ${pitch.toFixed(1)} deg horizon ${(horizon / H * 100).toFixed(0)}% ${bad ? '<< HORIZON ON MIDDLE' : ''} ${moveTxt}`);
    if (ks[i + 1] && ks[i + 1].cut) shot++;
  }
}
console.log(`\nkeys checked ${total}, horizon-on-middle ${flagged}`);
