/*
 * Square-grid card decoration, adapted from Aceternity UI's free
 * "Features Section With Card Gradient" (https://ui.aceternity.com/components/feature-sections-free).
 *
 * Kawe changes:
 * - Fixed square positions instead of Math.random() on every render, which made the server and
 *   browser draw different patterns (a hydration mismatch) and reshuffled on each re-render.
 * - Adire-tinted lines and squares to suit the cream palette.
 */

import { useId } from "react";
import { cn } from "@/lib/utils";

/** Highlighted cells as [column, row] in grid units. */
const DEFAULT_SQUARES: readonly (readonly [number, number])[] = [
  [8, 1],
  [10, 2],
  [7, 3],
  [9, 4],
  [11, 5],
  [8, 6],
];

/**
 * A faint square grid with a few filled cells, fading out downwards and towards the sides.
 * Place inside a `relative overflow-hidden` card; content above it needs `relative z-10`.
 */
export function FeatureGridPattern({
  size = 24,
  squares = DEFAULT_SQUARES,
  className,
}: {
  size?: number;
  squares?: readonly (readonly [number, number])[];
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute left-1/2 top-0 -ml-20 -mt-2 h-full w-full mask-[linear-gradient(white,transparent)]",
        className,
      )}
    >
      <div className="absolute inset-0 bg-linear-to-r from-adire-soft/40 to-adire-mist/30 mask-[radial-gradient(farthest-side_at_top,white,transparent)]">
        <GridPattern size={size} squares={squares} className="absolute inset-0 h-full w-full fill-adire/[0.06] stroke-adire/10" />
      </div>
    </div>
  );
}

function GridPattern({
  size,
  squares,
  className,
}: {
  size: number;
  squares: readonly (readonly [number, number])[];
  className?: string;
}) {
  const patternId = `grid-${useId().replace(/:/g, "")}`;
  const x = -12;
  const y = 4;
  return (
    <svg aria-hidden="true" className={className}>
      <defs>
        <pattern id={patternId} width={size} height={size} patternUnits="userSpaceOnUse" x={x} y={y}>
          <path d={`M.5 ${size}V.5H${size}`} fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${patternId})`} />
      <svg x={x} y={y} className="overflow-visible">
        {squares.map(([col, row]) => (
          <rect strokeWidth="0" key={`${col}-${row}`} width={size + 1} height={size + 1} x={col * size} y={row * size} />
        ))}
      </svg>
    </svg>
  );
}
