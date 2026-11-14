import { cubeColors } from "@/lib/brand";
import { cn } from "@/lib/utils";

/** Grid spacing in px. Beams sit exactly on grid lines (multiples of this). */
const CELL = 64;

type Beam = { axis: "x" | "y"; line: number; duration: number; delay: number; tone: "osun" | "mist" };

// Fixed (not random) so the server and browser render the same thing.
const BEAMS: readonly Beam[] = [
  { axis: "x", line: 2, duration: 7, delay: 0, tone: "osun" },
  { axis: "x", line: 5, duration: 9, delay: 2.5, tone: "mist" },
  { axis: "x", line: 8, duration: 8, delay: 5, tone: "osun" },
  { axis: "x", line: 11, duration: 10, delay: 1.2, tone: "mist" },
  { axis: "y", line: 3, duration: 8, delay: 1.5, tone: "mist" },
  { axis: "y", line: 7, duration: 7, delay: 4, tone: "osun" },
  { axis: "y", line: 12, duration: 9, delay: 0.6, tone: "mist" },
  { axis: "y", line: 16, duration: 8, delay: 3.2, tone: "osun" },
  { axis: "y", line: 19, duration: 10, delay: 6, tone: "mist" },
];

const TONES = {
  osun: { color: "#F08A5D", glow: "rgba(240,138,93,0.7)" },
  mist: { color: "#AFBCEB", glow: "rgba(175,188,235,0.6)" },
} as const;

/**
 * Indigo grid with beams of light gliding along its lines. Pure CSS: no JavaScript or WebGL,
 * so it shows the moment the page loads. Used behind the hero as the fallback for the 3D cubes.
 * Beams stop for visitors who prefer reduced motion.
 */
export function GridBeam({ className, paused = false }: { className?: string; paused?: boolean }) {
  return (
    <div
      aria-hidden="true"
      data-paused={paused || undefined}
      className={cn("grid-beam absolute inset-0 overflow-hidden [container-type:size]", className)}
      style={{ backgroundColor: cubeColors.background }}
    >
      {/* Grid lines, fading towards the edges */}
      <div
        className="absolute inset-0 mask-[radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(175,188,235,0.13) 1px, transparent 1px), linear-gradient(to bottom, rgba(175,188,235,0.13) 1px, transparent 1px)",
          backgroundSize: `${CELL}px ${CELL}px`,
        }}
      />
      {/* Beams */}
      {BEAMS.map((b, i) => {
        const tone = TONES[b.tone];
        const horizontal = b.axis === "x";
        return (
          <span
            key={i}
            className="grid-beam-ray absolute"
            style={{
              ...(horizontal
                ? { top: b.line * CELL, left: 0, width: 140, height: 1, background: `linear-gradient(to right, transparent, ${tone.color})` }
                : { left: b.line * CELL, top: 0, height: 140, width: 1, background: `linear-gradient(to bottom, transparent, ${tone.color})` }),
              boxShadow: `0 0 8px 1px ${tone.glow}`,
              animation: `${horizontal ? "grid-beam-x" : "grid-beam-y"} ${b.duration}s linear ${b.delay}s infinite both`,
            }}
          />
        );
      })}
    </div>
  );
}
