// Deterministic synthetic EEG-like signal, so server and client render the same paths.
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function signalPath(seed: number, width: number, baseline: number, amp: number, step = 4) {
  const r = rng(seed);
  const f1 = 0.02 + r() * 0.03;
  const f2 = 0.08 + r() * 0.06;
  const p1 = r() * Math.PI * 2;
  const p2 = r() * Math.PI * 2;
  let drift = 0;
  const pts: string[] = [];
  for (let x = 0; x <= width; x += step) {
    drift = drift * 0.85 + (r() - 0.5) * 0.9;
    const y =
      baseline +
      amp * (0.55 * Math.sin(x * f1 + p1) + 0.3 * Math.sin(x * f2 + p2) + 0.35 * drift);
    pts.push(`${x === 0 ? "M" : "L"}${x},${y.toFixed(1)}`);
  }
  return pts.join(" ");
}
