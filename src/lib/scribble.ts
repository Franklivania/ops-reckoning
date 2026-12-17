/** Small seeded generator, so a scribble looks the same on every build. */
export function seeded(seed: number) {
  let s = (seed * 2654435761) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * One continuous pen stroke that fills a 100 x 100 box with slanted hatching.
 * Drawn with non-scaling strokes, so it stretches to any size without getting fat.
 */
export function scribble(seed: number, strokes = 20, slant = 12) {
  const r = seeded(seed);
  const step = 102 / strokes;
  let d = '';
  for (let i = 0; i <= strokes; i++) {
    const x = i * step;
    const top = [x + slant / 2 + r() * step * 0.7, r() * 5 - 2];
    const low = [x - slant / 2 + r() * step * 0.7, 97 + r() * 5];
    const bend = (r() - 0.5) * 2.5;
    d += i ? `L${top.map((n) => n.toFixed(1)).join(' ')}` : `M${top.map((n) => n.toFixed(1)).join(' ')}`;
    d += `Q${((top[0] + low[0]) / 2 + bend).toFixed(1)} 50 ${low.map((n) => n.toFixed(1)).join(' ')}`;
  }
  return d;
}

/** Ink speed lines: thin wedges aimed at a centre point. */
export function speedLines(seed: number, cx: number, cy: number, count: number, inner: number, outer: number) {
  const r = seeded(seed);
  let d = '';
  for (let i = 0; i < count; i++) {
    const a = ((i + r() * 0.8) / count) * Math.PI * 2;
    const w = 0.004 + r() * 0.02;
    const start = inner * (0.8 + r() * 0.7);
    const p = (angle: number, dist: number) => `${(cx + Math.cos(angle) * dist).toFixed(1)} ${(cy + Math.sin(angle) * dist).toFixed(1)}`;
    d += `M${p(a, start)}L${p(a - w, outer)}L${p(a + w, outer)}Z`;
  }
  return d;
}
