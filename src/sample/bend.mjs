// The coin-bend shot: one guard, alone, in the market, bending for a coin at his feet and standing up with it.
// All motion is pure maths here so the renderer and the collision check read the same numbers. No React, no three.
export const FPS = 30;
export const DUR = 3.0;                 // 90 frames
export const GROUND = (x, z) => 0.06 * Math.sin(x * 0.42) + 0.05 * Math.cos(z * 0.31) - 0.02;

export const GUARD = { x: 1.85, z: -8.05 };   // in the lane beside the right-hand stall, with the sacks behind the camera   // beside the right-hand stall and the sacks, so the market is behind him
export const guardFeet = () => [GUARD.x, GROUND(GUARD.x, GUARD.z), GUARD.z];

// the figure's own scale, from Figure3D: the card's 1.818 m over the built height
export const S = 1.8185 / (1.4536 + 0.018 + 0.364 * 1.19);
const HIP = 0.600, HAND_BODY = 0.604;    // card-space heights: the hip line, and where the hand hangs

export const T_SEE = 0.35;              // he looks down at it
export const T_DOWN = 1.05;             // the squat is at its lowest
export const T_GRAB = 1.40;             // the hand closes on it
export const T_UP = 2.05;               // he is rising
export const T_STAND = 2.55;            // standing, coin in hand

const clamp01 = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
const lerp = (a, b, u) => a + (b - a) * u;

// the squat: the hips drop and the knees come forward, so his hand reaches the ground. The card's arms are short,
// which is why this is a squat and not a waist bend.
// the weight: a body going down under its own weight is slow at the top and quick at the bottom, because the
// muscles hold it until the last of the way, then gravity has it. A symmetric ease reads like a lift.
const fall = (x) => { const u = clamp01(x); return Math.pow(u, 1.8); };
export const pose = (t) => {
    const down = fall((t - T_SEE) / (T_DOWN - T_SEE));
    const up = ease((t - T_UP) / (T_STAND - T_UP));
    // the arms lead the body: the hand starts for the coin while he is still on his way down
    const reach = ease((t - T_SEE) / (T_DOWN - T_SEE) * 1.35) * (1 - up);
    // the settle: after he arrives he drops another 4 cm and holds it, and the rise starts slowly
    const settle = t < T_DOWN ? 0 : t < T_GRAB + 0.22 ? ease((t - T_DOWN) / (T_GRAB + 0.22 - T_DOWN)) : 1;
    const b = down * (1 - up);
    // the weight arriving: he keeps going down a little after the descent ends, and holds there
    const weight = 0.05 * settle * (1 - up);
    return {
        crouch: 0.26 * b + weight,               // the hips travel down as far as the hand needs, no further
        lean: 0.10 + 0.20 * b + weight * 0.40,   // the torso stays nearer upright: the legs carry the drop
        head: -0.06 - 0.34 * b + 0.40 * up,      // the head follows the coin, it does not lead the fall
        armPitch: -0.30 * reach,      // the arm swings forward from the shoulder as he reaches
        armR: 0.26 + 0.18 * reach,
        armL: 0.30 + 0.09 * reach,
        legL: 0.05 + 0.10 * b,
        legR: -0.05 - 0.10 * b,
    };
};

// the coin: on the crate at his feet, at the height his hand actually reaches, then in his hand as he stands.
// The card's arms are short, so the action is moved to the character rather than the character stretched to the ground.
export const CRATE = [1.52, 0, -8.02];   // at his left, at the height his hand actually reaches
export const COIN_GROUND = [1.56, 0.345, -8.01];

export const handAt = (t) => {
    const p = pose(t);
    const y = GROUND(GUARD.x, GUARD.z) + (HAND_BODY - p.crouch) * S;
    return [GUARD.x - 0.17 * S, y, GUARD.z + 0.33];
};

export const coinAt = (t) => {
    if (t < T_GRAB) return { p: COIN_GROUND, spin: 0, held: false };
    const u = ease((t - T_GRAB) / 0.14), h = handAt(t);
    return { p: [lerp(COIN_GROUND[0], h[0], u), lerp(COIN_GROUND[1], h[1], u), lerp(COIN_GROUND[2], h[2], u)], spin: 0.6 * (t - T_GRAB), held: true };
};

// the camera: low and off his shoulder, so the market is behind him and the coin is between his feet
export const CAM = [
    { t: 0.0, p: [1.54, 1.32, -2.35], l: [1.54, 1.05, -8.05], f: 32 },
    { t: DUR, p: [1.54, 1.32, -2.35], l: [1.54, 1.05, -8.05], f: 32 },
];
const herm = (keys, t, get) => {
    if (t <= keys[0].t) return get(keys[0]);
    let i = 0; while (i < keys.length - 2 && t > keys[i + 1].t) i++;
    const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
    if (b.t === a.t) return get(b);
    const u = clamp01((t - a.t) / (b.t - a.t)), e = u * u * (3 - 2 * u);
    return get(a) + (get(b) - get(a)) * e;
};
export const camAt = (t) => ({
    p: [herm(CAM, t, (k) => k.p[0]), herm(CAM, t, (k) => k.p[1]), herm(CAM, t, (k) => k.p[2])],
    l: [herm(CAM, t, (k) => k.l[0]), herm(CAM, t, (k) => k.l[1]), herm(CAM, t, (k) => k.l[2])],
    f: herm(CAM, t, (k) => k.f),
});
