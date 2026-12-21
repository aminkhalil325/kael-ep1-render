// The figure, built so that its front outline is the card's own drawing.
//
// The rule: the card already reads as a guard, and its silhouette is the drawing - the coat hem, the shoulders, the
// collar, the sleeve, the boot. So the body is lofted from the card's own profile in src/draw.ts, and the clothes are
// painted on that surface. Every number below is a pixel coordinate of the drawing at the card's own 220 px per metre,
// with y measured up from the soles (FEET = 432 in card space):
//
//   body outline   bodyPath 'barrel': shoulders (92,190)-(164,190), sides through (78|178, 250), hem (88|168, 304)
//   head           headPath 'egg' at (128,112) radius 80 px: 160 px tall on a 400 px figure, 40 % of the height
//   arms           limb() from (90,220) and (166,220), length 80, 9.5 px stroke, hands at the bezier's end
//   legs           hips (117,300) and (139,300), 128 px to the soles, 7 px stroke
//
// Nothing here comes from human anatomy: a real skeleton on a two-and-a-half-head drawing is what produced the barrel
// with balls on it. The only addition to the drawing is a neck, which the card does not draw and the guard needs.
import React from 'react';
import * as THREE from 'three';

export type FigureSpec = {
    skin: string;
    coat: string;
    trousers: string;
    accent?: string;
    hair?: string;
    vest?: string;
    scarf?: string;
    bootCol?: string;
    armL: number; armR: number; legL: number; legR: number;
    lean?: number; headRot?: number; crouch?: number; armPitch?: number;
    height?: number;
};

const PPM = 220;                 // the card's own pixels per metre
const SOLES = 432;               // FEET, the card-space y of the soles
const CX = (x: number) => (x - 128) / PPM;
const CY = (y: number) => (SOLES - y) / PPM;
const CARD_H = CY(32);           // crown to soles: 400 px = 1.818 m
const NECK = 0.018;              // a short neck: the card sets the head straight into the collar

type P3 = [number, number, number];

// a lofted tube: rings perpendicular to the spine, elliptical (depth scales z), with flat fans at the ends
const tubeGeo = (pts: P3[], radii: number[], depth = 1, seg = 20) => {
    const pos: number[] = [], uv: number[] = [], idx: number[] = [];
    const n = pts.length;
    for (let i = 0; i < n; i++) {
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
        let tx = b[0] - a[0], ty = b[1] - a[1], tz = b[2] - a[2];
        const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
        // two axes across the spine: one in the xy plane, one along z
        let sx = ty, sy = -tx; const sl = Math.hypot(sx, sy) || 1; sx /= sl; sy /= sl;
        const ux = sy * tz, uy = -sx * tz, uz = sx * sy - sy * sx + 0; // z cross s
        const vx = sy * 0 - 0 * (-tx), vy = 0, vz = 0;
        void ux; void uy; void uz; void vx; void vy; void vz;
        for (let j = 0; j <= seg; j++) {
            const ang = (j / seg) * Math.PI * 2, c = Math.cos(ang), s = Math.sin(ang), r = radii[i];
            pos.push(pts[i][0] + sx * c * r, pts[i][1] + sy * c * r, pts[i][2] + s * r * depth);
            uv.push(j / seg, i / (n - 1));
        }
    }
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) {
        const a = i * (seg + 1) + j, b = a + 1, c = a + seg + 1, d = c + 1;
        idx.push(a, c, b, b, c, d);
    }
    // flat caps
    for (const [ri, flip] of [[0, true], [n - 1, false]] as [number, boolean][]) {
        const base = pos.length / 3;
        pos.push(pts[ri][0], pts[ri][1], pts[ri][2]);
        uv.push(0.5, ri / (n - 1));
        for (let j = 0; j < seg; j++) {
            const a = ri * (seg + 1) + j, b = a + 1;
            if (flip) idx.push(base, b, a); else idx.push(base, a, b);
        }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    return g;
};

// the costume, painted in the body's own unwrapped space: u runs round (front at 0.25), v from the hem (0) to the collar (1)
const coatCache = new Map<string, THREE.CanvasTexture>();
const coatTex = (spec: FigureSpec) => {
    const key = [spec.coat, spec.vest, spec.accent, spec.scarf].join('|');
    const hit = coatCache.get(key); if (hit) return hit;
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const g = c.getContext('2d')!;
    g.fillStyle = spec.coat; g.fillRect(0, 0, 256, 256);
    if (spec.vest) {                       // the cream vest down the front, front = u 0.25
        const x0 = 44, w = 40;
        g.fillStyle = spec.vest; g.fillRect(x0, 34, w, 200);
        g.fillStyle = spec.accent ?? '#E8C860';
        for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(x0 + w / 2, 58 + i * 42, 7, 0, Math.PI * 2); g.fill(); }
        // the star, worn on the coat beside the vest
        g.save(); g.translate(102, 74); g.beginPath();
        for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 5 : 12; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
        g.closePath(); g.fill(); g.restore();
    }
    g.fillStyle = spec.accent ?? '#E8C860'; g.fillRect(0, 0, 256, 14);            // the collar's gold line
    g.fillStyle = '#2A2024'; g.fillRect(0, 200, 256, 26);                          // the belt, low on the coat
    g.fillStyle = spec.accent ?? '#E8C860'; g.fillRect(52, 202, 24, 22);           // the buckle, on the front
    g.fillStyle = 'rgba(0,0,0,0.26)'; g.fillRect(0, 238, 256, 18);                 // the hem's shadow
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping;
    coatCache.set(key, t);
    return t;
};

const mat = (col: string, rough = 0.75) => new THREE.MeshStandardMaterial({ color: col, roughness: rough });
const INK = new THREE.MeshBasicMaterial({ color: '#160C0E', side: THREE.BackSide });

// the card's limb(): a cubic from the joint, swung by ang (0 = down, + = out to that side), bent sideways
const limbSpine = (x: number, y: number, ang: number, len: number, bend: number, n = 9): P3[] => {
    const ex = x + Math.sin(ang) * len, ey = y + Math.cos(ang) * len;
    const nx = Math.cos(ang), ny = -Math.sin(ang), b2 = bend * 0.55;
    const c1x = x + (ex - x) / 3 + nx * bend, c1y = y + (ey - y) / 3 + ny * bend;
    const c2x = x + (ex - x) * 2 / 3 + nx * b2, c2y = y + (ey - y) * 2 / 3 + ny * b2;
    const out: P3[] = [];
    for (let i = 0; i <= n; i++) {
        const u = i / n, v = 1 - u;
        const px = v * v * v * x + 3 * v * v * u * c1x + 3 * v * u * u * c2x + u * u * u * ex;
        const py = v * v * v * y + 3 * v * v * u * c1y + 3 * v * u * u * c2y + u * u * u * ey;
        out.push([CX(px), CY(py), 0]);
    }
    return out;
};

export const Figure3D: React.FC<{ spec: FigureSpec; brow?: number; mouth?: 'line' | 'smile' | 'open'; look?: number; position?: [number, number, number]; facing?: 1 | -1 }> = ({ spec, brow = 0.2, mouth = 'line', position = [0, 0, 0], facing = 1 }) => {
    const coat = coatTex(spec);
    const boot = spec.bootCol ?? '#2B1E16';
    const armLen = 80, armBend = 20;

    // the body's outline, sampled off the card's own path
    const bodyGeo = React.useMemo(() => {
        const rings: P3[] = [], radii: number[] = [];
        const side = (t: number): [number, number] => {      // the right side of the barrel, y down the page
            const v = 1 - t;
            return [v * v * 164 + 2 * t * v * 178 + t * t * 168, v * v * 190 + 2 * t * v * 250 + t * t * 304];
        };
        // hem first, so the spine runs upward and v = 0 is the hem, v = 1 the shoulder line
        for (let i = 12; i >= 0; i--) { const [x, y] = side(i / 12); rings.push([0, CY(y), 0]); radii.push(CX(x)); }
        // the shoulder arch above the top ring, closing toward the neck
        for (const [dy, k] of [[2, 0.82], [5, 0.6], [8, 0.34], [10, 0.08]] as [number, number][]) {
            rings.push([0, CY(190) + dy / PPM, 0]); radii.push(CX(164) * k);
        }
        return tubeGeo(rings, radii, 0.62, 26);
    }, []);

    const armGeo = (x: number, ang: number, bend: number) => {
        const sp = limbSpine(x, 220, ang, armLen, bend);
        const r = sp.map((_, i) => 0.036 - 0.006 * (i / (sp.length - 1)));
        return { geo: tubeGeo(sp, r, 0.92, 14), ink: tubeGeo(sp, r.map((v) => v * 1.22), 0.92, 14) };
    };
    const armL = React.useMemo(() => armGeo(90, -spec.armL, -armBend), [spec.armL]);
    const armR = React.useMemo(() => armGeo(166, spec.armR, armBend), [spec.armR]);
    const crouch = spec.crouch ?? 0;
    const hipBack = crouch * 0.42;                // the hips travel back as they drop, so the weight sits over the feet
    const leg = (hx: number, a: number) => {
        const fx = hx + Math.sin(a) * 128, fy = 300 + Math.cos(a) * 128;
        const hip = [CX(hx), CY(300), 0] as P3, ank = [CX(fx), CY(fy) + crouch, 0] as P3;
        const knee = [hip[0] * 0.5 + ank[0] * 0.5, (hip[1] + ank[1]) / 2, crouch * 0.55 + 0.01] as P3;
        const sp: P3[] = [];
        for (let i = 0; i <= 12; i++) {
            const u = i / 12, v = 1 - u;
            // a quadratic through the knee, so the leg bends where a leg bends
            sp.push([
                v * v * hip[0] + 2 * v * u * knee[0] + u * u * ank[0],
                v * v * hip[1] + 2 * v * u * knee[1] + u * u * ank[1],
                v * v * hip[2] + 2 * v * u * knee[2] + u * u * ank[2],
            ]);
        }
        const r = sp.map((_, i) => 0.038 - 0.010 * (i / 12));
        return { sp, geo: tubeGeo(sp, r, 0.92, 14), ink: tubeGeo(sp, r.map((v) => v * 1.22), 0.92, 14), ank };
    };
    const legLg = React.useMemo(() => leg(110, spec.legL), [spec.legL]);
    const legRg = React.useMemo(() => leg(146, spec.legR), [spec.legR]);

    const shY = CY(220);                          // the shoulder line in the drawing: the arm's pivot
    const hipY = CY(300);                         // the hip line in the drawing: where the coat stops and the legs start
    const headR = 80 / PPM;                       // 0.364 m: 40 % of the card's height, as drawn
    const headCy = CY(112) + NECK;
    const S = CARD_H / (headCy + headR * 1.19);   // the hair's crown, so the figure is exactly the card's height          // keep the figure the card's own height after the neck goes in
    const neckTop = headCy - headR * 0.72, neckBot = CY(190) - 0.02;

    return (
        <group position={[position[0], position[1] - crouch * S, position[2] - hipBack * S]} rotation={[0, facing === 1 ? 0 : Math.PI, 0]}>
            <group scale={[S, S, S]}>
                {/* legs, shaped from the hip to the boot */}
                <mesh geometry={legLg.ink} material={INK} />
                <mesh geometry={legRg.ink} material={INK} />
                <mesh geometry={legLg.geo} material={mat(spec.trousers)} castShadow />
                <mesh geometry={legRg.geo} material={mat(spec.trousers)} castShadow />
                {[legLg.ank, legRg.ank].map((a, i) => {
                    const out = i === 0 ? 0.30 : -0.30;    // turned out, as the card draws them
                    return (
                        <group key={'boot' + i} position={[a[0], crouch, hipBack]} rotation={[0, out * 0.7, 0]}>
                            <mesh position={[0, 0.115, 0]} material={mat(boot)} castShadow>
                                <cylinderGeometry args={[0.046, 0.050, 0.20, 14]} />
                            </mesh>
                            <mesh position={[0, 0.052, 0.045]} scale={[0.52, 0.46, 1.22]} material={mat(boot)} castShadow>
                                <sphereGeometry args={[0.088, 16, 12]} />
                            </mesh>
                            <mesh position={[0, 0.052, 0.045]} scale={[0.58, 0.54, 1.30]} material={INK}>
                                <sphereGeometry args={[0.088, 16, 12]} />
                            </mesh>
                            <mesh position={[0, 0.115, 0]} material={INK}>
                                <cylinderGeometry args={[0.054, 0.058, 0.20, 14]} />
                            </mesh>
                        </group>
                    );
                })}
                {/* the waist: everything above the hips turns about them */}
                <group position={[0, hipY, 0]} rotation={[spec.lean ?? 0, 0, 0]}>
                {/* the body: the card's own outline, lofted, with the costume painted on it */}
                <mesh geometry={bodyGeo} position={[0, -hipY, 0]} material={new THREE.MeshBasicMaterial({ color: '#160C0E', side: THREE.BackSide })} scale={[1.035, 1.0, 1.06]} />
                <mesh geometry={bodyGeo} position={[0, -hipY, 0]} material={new THREE.MeshStandardMaterial({ map: coat, roughness: 0.82 })} castShadow />
                {/* arms, hung from inside the shoulders, hands where the drawing puts them. The pitch swings them
                    forward from the shoulder, which is how he reaches for something in front of him */}
                <group position={[0, shY - hipY, 0]} rotation={[spec.armPitch ?? 0, 0, 0]}>
                <mesh geometry={armL.ink} position={[0, -shY, 0]} material={INK} />
                <mesh geometry={armR.ink} position={[0, -shY, 0]} material={INK} />
                <mesh geometry={armL.geo} position={[0, -shY, 0]} material={mat(spec.coat)} castShadow />
                <mesh geometry={armR.geo} position={[0, -shY, 0]} material={mat(spec.coat)} castShadow />
                </group>
                <group position={[0, shY - hipY, 0]} rotation={[spec.armPitch ?? 0, 0, 0]}>
                {[limbSpine(90, 220, -spec.armL, armLen, -armBend).slice(-1)[0], limbSpine(166, 220, spec.armR, armLen, armBend).slice(-1)[0]].map((h, i) => (
                    <mesh key={'hand' + i} position={[h[0], h[1] - shY, h[2]]} material={mat(spec.skin, 0.6)} castShadow>
                        <sphereGeometry args={[0.034, 12, 10]} />
                    </mesh>
                ))}
                </group>
                {/* the neck, which the drawing does not have and the guard needs */}
                <mesh position={[0, (neckTop + neckBot) / 2 - hipY, 0]} material={mat(spec.skin, 0.6)} castShadow>
                    <cylinderGeometry args={[headR * 0.30, headR * 0.36, neckTop - neckBot, 14]} />
                </mesh>
                {/* the head: the card's egg, sphere-built, with the face drawn on it */}
                <group position={[0, headCy - hipY, 0]} rotation={[0, spec.headRot ?? 0, 0]} scale={[1.02, 1.0, 0.92]}>
                    <mesh material={new THREE.MeshBasicMaterial({ color: '#160C0E', side: THREE.BackSide })} scale={1.04}><sphereGeometry args={[headR, 30, 22]} /></mesh>
                    <mesh material={mat(spec.skin, 0.6)} castShadow><sphereGeometry args={[headR, 30, 22]} /></mesh>
                    {spec.hair && (
                        <mesh position={[0, headR * 0.16, 0]} material={mat(spec.hair)} castShadow>
                            <sphereGeometry args={[headR * 1.03, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.40]} />
                        </mesh>
                    )}
                    {/* eyes: an almond with the lid cutting its top, so he looks tired rather than surprised */}
                    {[-1, 1].map((sx) => (
                        <group key={'eye' + sx} position={[sx * headR * 0.30, headR * 0.02, headR * 0.90]}>
                            <mesh scale={[1, 0.72, 0.42]}>
                                <sphereGeometry args={[headR * 0.155, 14, 10]} />
                                <meshBasicMaterial color="#241B22" />
                            </mesh>
                            <mesh position={[0, headR * 0.128, headR * 0.02]} scale={[1, 0.30, 0.5]}>
                                <sphereGeometry args={[headR * 0.165, 14, 10]} />
                                <meshStandardMaterial color={spec.skin} roughness={0.6} />
                            </mesh>
                            <mesh position={[0, headR * 0.055, headR * 0.05]} rotation={[0, 0, 0]}>
                                <boxGeometry args={[headR * 0.24, headR * 0.030, headR * 0.04]} />
                                <meshBasicMaterial color="#241B22" />
                            </mesh>
                        </group>
                    ))}
                    {/* brows: heavy, thick, angled down toward the nose, low over the eyes */}
                    {[-1, 1].map((sx) => (
                        <mesh key={'brow' + sx} position={[sx * headR * 0.30, headR * 0.20 - brow * headR * 0.06, headR * 0.895]} rotation={[0, 0, sx * 0.30]}>
                            <boxGeometry args={[headR * 0.34, headR * 0.085, headR * 0.045]} />
                            <meshBasicMaterial color="#241B22" />
                        </mesh>
                    ))}
                    {/* the nose: one short line off the centre */}
                    <mesh position={[0, -headR * 0.06, headR * 0.965]}>
                        <boxGeometry args={[headR * 0.042, headR * 0.26, headR * 0.03]} />
                        <meshBasicMaterial color="#6B5140" />
                    </mesh>
                    {/* the mouth: flat, and not smiling */}
                    <mesh position={[0, -headR * 0.32, headR * 0.92]}>
                        <boxGeometry args={[headR * (mouth === 'open' ? 0.16 : 0.30), headR * (mouth === 'open' ? 0.12 : 0.042), headR * 0.04]} />
                        <meshBasicMaterial color="#241B22" />
                    </mesh>
                </group>
                </group>
            </group>
        </group>
    );
};
