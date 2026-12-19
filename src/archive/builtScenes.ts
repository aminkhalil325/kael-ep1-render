// ARCHIVED 19 Dec 2026. Superseded by the BUILT table itself in src/episode/Episode.tsx.
// Kept for future videos; do not import this into episode 1.
export const builtScenes = (built: Record<number, unknown>) => Object.keys(built).map(Number).sort((a, b) => a - b);
