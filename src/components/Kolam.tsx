/** A pulli kolam: one dot per lesson. A finished lesson draws its loop, and neighbouring loops weave together. */
export function Kolam({ done, next, label }: { done: boolean[]; next: number; label: string }) {
  const rows = [2, 4, 4, 4, 4, 2];
  const gap = 60;
  const dots = rows.flatMap((n, r) => Array.from({ length: n }, (_, c) => ({ x: 130 + (c - (n - 1) / 2) * gap, y: 45 + r * gap })));
  const loop = (x: number, y: number) => {
    const a = 41, b = 13;
    return `M${x} ${y - a}C${x + b} ${y - a} ${x + a} ${y - b} ${x + a} ${y}S${x + b} ${y + a} ${x} ${y + a}S${x - a} ${y + b} ${x - a} ${y}S${x - b} ${y - a} ${x} ${y - a}Z`;
  };
  return (
    <svg className="kolam" viewBox="0 0 260 390" role="img" aria-label={label}>
      {dots.map((d, i) => done[i] && <path key={i} d={loop(d.x, d.y)} className="loop" pathLength={1} />)}
      {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={i === next ? 6 : 3.5} className={i === next ? "dot next" : "dot"} />)}
    </svg>
  );
}
