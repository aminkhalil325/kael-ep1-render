// The sample shot's whole motion, as pure maths so the renderer and the collision check read the same numbers.
// Nothing here imports React or three: tools/sample_check.mjs runs this file directly.
//
// The shot: a caravan guard throws a coin down at a seller's feet. The guard winds up, the arm swings, the coin
// leaves his hand, travels on a real arc, hits the ground, bounces twice, rolls and settles. The seller bends for it.
// Every limb angle below is a function of time, so the legs move when he steps and the arm moves when he throws.

export const FPS = 30;
export const DUR = 3.0;                 // seconds; 90 frames
export const T_THROW = 0.55;            // the arm starts its wind-up at 0.25 and the coin leaves at 0.55
export const T_LAND = 1.40;             // the coin's first contact with the ground
export const T_BEND = 1.75;             // the seller starts down for it
export const T_SETTLE = 2.60;           // the coin is at rest

export const GROUND = (x, z) => 0.06 * Math.sin(x * 0.42) + 0.05 * Math.cos(z * 0.31) - 0.02;

// where the two stand, and how big their bodies are for the collision test
export const GUARD = { x: 1.15, z: -8.40, r: 0.34, h: 2.35 };
export const SELLER = { x: -0.55, z: -8.00, r: 0.34, h: 2.30 };

export const guardFeet = () => [GUARD.x, GROUND(GUARD.x, GUARD.z), GUARD.z];
export const sellerFeet = () => [SELLER.x, GROUND(SELLER.x, SELLER.z), SELLER.z];

// the hand the coin leaves from: right hand, in front of the shoulder, at the top of the throw
export const HAND_AT_THROW = [GUARD.x - 0.42, GROUND(GUARD.x, GUARD.z) + 1.62, GUARD.z + 0.30];
// where it lands: in front of the seller's feet, a little to his right
export const LAND_AT = [SELLER.x + 0.52, GROUND(SELLER.x + 0.52, SELLER.z + 0.10) + 0.045, SELLER.z + 0.10];

const clamp01 = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
const lerp = (a, b, u) => a + (b - a) * u;

// ---------------------------------------------------------------- the coin
// One function of time: before the throw it sits in his hand, in flight it is a parabola, after the landing it
// bounces with a decaying amplitude and then rests. No frame is authored by hand.
export const coinAt = (t) => {
    const [x0, y0, z0] = HAND_AT_THROW, [x1, y1, z1] = LAND_AT;
    if (t <= T_THROW) return { p: [x0, y0, z0], spin: 0, resting: true, phase: 'hand' };
    if (t < T_LAND) {
        const u = (t - T_THROW) / (T_LAND - T_THROW);
        const arc = 0.62 * 4 * u * (1 - u);           // 62 cm of rise at the top of the arc
        return {
            p: [lerp(x0, x1, u), lerp(y0, y1, u) + arc, lerp(z0, z1, u)],
            spin: 9.0 * Math.PI * (t - T_THROW),      // it turns over as it flies
            resting: false,
            phase: 'flight',
        };
    }
    const v = t - T_LAND;
    const decay = Math.exp(-3.4 * v);
    const bounce = Math.max(0, Math.abs(Math.sin(v * 8.2)) * 0.20 * decay);   // two visible bounces, then rest
    const roll = 0.10 * (1 - Math.exp(-2.0 * v));                             // it rolls on a little after landing
    return {
        p: [x1 + roll * 0.85, y1 + bounce, z1 + roll * 0.35],
        spin: 9.0 * Math.PI * (T_LAND - T_THROW) + 14.0 * v,
        resting: v > (T_SETTLE - T_LAND),
        phase: v > (T_SETTLE - T_LAND) ? 'rest' : 'bounce',
    };
};

// ---------------------------------------------------------------- the guard
// A wind-up back to -0.18, a fast swing to 1.0 in 0.12 s, then a hold and a slow relax. His legs take one step
// forward as he throws, and his head turns to follow the coin down.
export const guardPose = (t) => {
    const a = t < T_THROW - 0.30 ? 0
        : t < T_THROW ? -0.18 * ease((t - (T_THROW - 0.30)) / 0.30)
            : -0.18 + 1.18 * (1 - (1 - clamp01((t - T_THROW) / 0.12)) ** 3);
    const relax = t < T_THROW + 0.55 ? 1 : 1 - ease((t - (T_THROW + 0.55)) / 0.55);
    const armR = lerp(0.30, 1.22, a * relax);          // the throwing arm
    const armL = lerp(0.30, 0.62, clamp01((t - 0.10) / 0.40));   // the other arm counterbalances
    const step = clamp01((t - 0.08) / 0.52);
    const swing = Math.sin(Math.PI * step);
    const legL = 0.24 * swing, legR = -0.24 * swing;
    const head = t < T_THROW ? -0.06 : lerp(-0.06, 0.34, clamp01((t - T_THROW) / 0.55));  // follows the coin down
    const lean = 0.02 + 0.10 * swing;
    return { armR, armL, legL, legR, head, lean, bendR: 20 + 26 * a * relax };
};

// ---------------------------------------------------------------- the seller
// He is still until the coin lands, then he bends from the waist, drops his weight and reaches down with the
// near hand. Nothing about him moves before the coin lands.
export const sellerPose = (t) => {
    const b = ease((t - T_BEND) / 0.45);
    const reach = ease((t - (T_BEND + 0.15)) / 0.50);
    return {
        lean: 0.04 + 0.58 * b,
        bodyY: -0.16 * b,
        legBend: 22 * b,
        armR: lerp(0.30, 1.30, reach),
        armL: lerp(0.30, 0.55, b),
        head: 0.06 + 0.30 * b,
        brow: 0.05 + 0.45 * b,
    };
};

// ---------------------------------------------------------------- the camera, as keys (data, not code paths)
// Shot 1 is a locked wide on the guard with the coin leaving frame; shot 2 cuts in at 1.30 s, inside the coin's
// flight, and holds on the landing and the bend. The cut is inside the event, not between events.
export const CAM = [
    // ONE locked camera for the whole shot, as asked: the drawings change and nothing else does, so what you are
    // looking at is the pose change, the weight shift, the contact and the coin, not the camera. 5.8 m back at f45
    // holds both figures (1.7 m apart) with the coin's whole arc inside the frame.
    { t: 0.0, p: [0.30, 1.35, -2.40], l: [0.30, 1.05, -8.20], f: 45 },
    { t: DUR, p: [0.30, 1.35, -2.40], l: [0.30, 1.05, -8.20], f: 45 },
];

const herm = (keys, t, get) => {
    let s0 = 0;
    for (let i = 0; i < keys.length; i++) if (keys[i].cut && t >= keys[i].t) s0 = i;
    if (t <= keys[s0].t) return get(keys[s0]);
    let e2 = keys.length - 1;
    for (let k = s0 + 1; k < keys.length; k++) if (keys[k].cut) { e2 = k; break; }
    let i = s0; while (i < e2 - 1 && t > keys[i + 1].t) i++;
    const a = keys[i], b = keys[Math.min(i + 1, e2)];
    if (b.t === a.t) return get(b);
    const u = clamp01((t - a.t) / (b.t - a.t)), e = u * u * (3 - 2 * u);
    return get(a) + (get(b) - get(a)) * e;
};

export const camAt = (t) => ({
    p: [herm(CAM, t, (k) => k.p[0]), herm(CAM, t, (k) => k.p[1]), herm(CAM, t, (k) => k.p[2])],
    l: [herm(CAM, t, (k) => k.l[0]), herm(CAM, t, (k) => k.l[1]), herm(CAM, t, (k) => k.l[2])],
    f: herm(CAM, t, (k) => k.f),
});
