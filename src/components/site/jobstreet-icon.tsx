import type { SVGProps } from "react";

// Jobstreet mark: a navy disc with a dotted arrow pointing right.
// Each entry is [x, radius, rows], rows being the dot positions above/below the centre line.
const columns: [number, number, number[]][] = [
  [5, 2, [-1, 0, 1]],
  [22, 3, [-1, 0, 1]],
  [40, 4, [-1, 0, 1]],
  [61, 5, [-1, 0, 1]],
  [83, 6, [-1, 0, 1]],
  [110, 8, [-1, 0, 1]],
  [140, 9, [-3, -2, -1, 0, 1, 2, 3]],
  [170, 10, [-2, -1, 0, 1, 2]],
  [203, 11, [-1, 0, 1]],
  [237, 12, [0]],
];

export function JobstreetIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 280 280" aria-hidden="true" {...props}>
      <circle cx="140" cy="140" r="140" fill="#1B3D8F" />
      <g fill="#fff">
        {columns.flatMap(([x, r, rows]) =>
          rows.map((row) => <circle key={`${x}-${row}`} cx={x + 20} cy={140 + row * 32} r={r} />),
        )}
      </g>
    </svg>
  );
}
