// Collision, staging and motion check for the sample shot, run over every frame rather than by eye on one still.
// It imports the same maths the renderer uses (src/sample/shot.mjs), so the numbers here are the shot's numbers.
//
//   node tools/sample_check.mjs            -> human summary + out/sample_check.json
//
// What it measures, per frame:
//   * the coin's height against the ground it is over (it must never sink)
//   * the coin against both bodies (it must not pass through either, except while it is still in the guard's hand)
//   * the camera against both bodies and the ground (it must not enter a person or the floor)
//   * the guard's arm and leg angles and the coin's speed, so "it moves" is a number and not an opinion
import fs from 'node:fs';
import { FPS, DUR, coinAt, guardPose, sellerPose, camAt, GROUND, GUARD, SELLER, guardFeet, sellerFeet, T_THROW } from '../src/sample/shot.mjs';

const frames = Math.round(DUR * FPS);
const rows = [];
const problems = [];
const push = (f, kind, detail) => problems.push({ frame: f, kind, detail });

const dist2 = (a, b) => Math.hypot(a[0] - b[0], a[2] - b[2]);

for (let f = 0; f < frames; f++) {
    const t = f / FPS;
    const coin = coinAt(t);
    const cam = camAt(t);
    const g = guardFeet(), s = sellerFeet();
    const gPose = guardPose(t), sPose = sellerPose(t);

    const groundUnderCoin = GROUND(coin.p[0], coin.p[2]);
    const coinClearance = coin.p[1] - groundUnderCoin;

    const dGuard = dist2(coin.p, g), dSeller = dist2(coin.p, s);
    const inGuard = dGuard < GUARD.r && coin.p[1] > g[1] && coin.p[1] < g[1] + GUARD.h;
    const inSeller = dSeller < SELLER.r && coin.p[1] > s[1] && coin.p[1] < s[1] + SELLER.h;

    const camDGuard = dist2(cam.p, g), camDSeller = dist2(cam.p, s);
    const camInGuard = camDGuard < GUARD.r + 0.25 && cam.p[1] < g[1] + GUARD.h;
    const camInSeller = camDSeller < SELLER.r + 0.25 && cam.p[1] < s[1] + SELLER.h;
    const camAboveGround = cam.p[1] - GROUND(cam.p[0], cam.p[2]);

    const people = dist2(g, s) - (GUARD.r + SELLER.r);

    rows.push({ f, t: +t.toFixed(3), coinY: +coin.p[1].toFixed(3), coinClear: +coinClearance.toFixed(3), dGuard: +dGuard.toFixed(3), dSeller: +dSeller.toFixed(3), camDGuard: +camDGuard.toFixed(2), camDSeller: +camDSeller.toFixed(2), camAboveGround: +camAboveGround.toFixed(2), armR: +gPose.armR.toFixed(3), legL: +gPose.legL.toFixed(3), sLean: +sPose.lean.toFixed(3), phase: coin.phase });

    if (coinClearance < -0.005) push(f, 'coin below ground', `${coinClearance.toFixed(3)} m`);
    if (inGuard && t > T_THROW + 0.02) push(f, 'coin inside the guard', `${dGuard.toFixed(2)} m from his axis`);
    if (inSeller) push(f, 'coin inside the seller', `${dSeller.toFixed(2)} m from his axis`);
    if (camInGuard) push(f, 'camera inside the guard', `${camDGuard.toFixed(2)} m`);
    if (camInSeller) push(f, 'camera inside the seller', `${camDSeller.toFixed(2)} m`);
    if (camAboveGround < 0.35) push(f, 'camera at ground level', `${camAboveGround.toFixed(2)} m above it`);
    if (people < 0.35) push(f, 'the two figures overlap', `clearance ${people.toFixed(2)} m`);
}

// motion: the biggest single-frame change in each channel, and how much of the shot is actually still
const maxJump = (key) => rows.slice(1).reduce((m, r, i) => Math.max(m, Math.abs(r[key] - rows[i][key])), 0);
const coinSpeeds = rows.slice(1).map((r, i) => Math.hypot(r.coinY - rows[i].coinY, 0));
const armRange = Math.max(...rows.map((r) => r.armR)) - Math.min(...rows.map((r) => r.armR));
const unchanged = (i) => i > 0 && Math.abs(rows[i].armR - rows[i - 1].armR) < 1e-4 && Math.abs(rows[i].sLean - rows[i - 1].sLean) < 1e-4 && Math.abs(rows[i].coinY - rows[i - 1].coinY) < 1e-4 && Math.abs(rows[i].legL - rows[i - 1].legL) < 1e-4;
const stillFrames = rows.filter((r, i) => unchanged(i)).length;
let longestStill = 0, run = 0;
for (let i = 1; i < rows.length; i++) { run = unchanged(i) ? run + 1 : 0; longestStill = Math.max(longestStill, run); }

const summary = {
    frames,
    seconds: DUR,
    peopleClearanceM: +(dist2(guardFeet(), sellerFeet()) - (GUARD.r + SELLER.r)).toFixed(2),
    coinLowestClearanceM: Math.min(...rows.map((r) => r.coinClear)),
    coinHighestPointM: Math.max(...rows.map((r) => r.coinY)),
    guardArmSwingRad: +armRange.toFixed(2),
    guardLegSwingRad: +maxJump('legL').toFixed(3),
    sellerLeanMaxRad: Math.max(...rows.map((r) => r.sLean)),
    minCamToPersonM: +Math.min(...rows.map((r) => Math.min(r.camDGuard, r.camDSeller))).toFixed(2),
    minCamAboveGroundM: +Math.min(...rows.map((r) => r.camAboveGround)).toFixed(2),
    framesWhereNothingChanges: stillFrames,
    longestStillRunFrames: longestStill,
    problems: problems.length,
};

fs.mkdirSync('out', { recursive: true });
fs.writeFileSync('out/sample_check.json', JSON.stringify({ summary, problems, rows }, null, 1));
console.log(JSON.stringify(summary, null, 1));
if (problems.length) {
    console.log('\nPROBLEMS');
    for (const p of problems.slice(0, 40)) console.log(`  frame ${p.frame} (${(p.frame / FPS).toFixed(2)} s): ${p.kind} - ${p.detail}`);
    if (problems.length > 40) console.log(`  ... and ${problems.length - 40} more`);
    process.exitCode = 1;
} else {
    console.log('\nNo collisions: the coin stays above the ground and out of both bodies, the camera stays out of both bodies and above the floor, and the two figures never overlap.');
}
