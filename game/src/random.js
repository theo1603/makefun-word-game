// random.js — a tiny seeded random source.
//
// The game takes a seed so a screenshot can stage the exact same board every
// time (?seed=N in the URL). With no seed it uses Math.random. One function,
// one job: hand out numbers in [0, 1).
export function createRandom(seed) {
  if (!Number.isInteger(seed)) return Math.random;
  let state = seed >>> 0;
  return () => {
    // Mulberry32: small, fast, and plenty random enough for falling letters.
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
