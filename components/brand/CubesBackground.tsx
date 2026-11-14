"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { cubeColors } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { GridBeam } from "./GridBeam";

// three.js is large, so it's only downloaded when this background is about to be seen.
const BackgroundCubesGrid = dynamic(
  () => import("@/components/ui/background-cubes-grid").then((m) => m.BackgroundCubesGrid),
  { ssr: false },
);

const FADE_MS = 900;

/**
 * The 3D perspective cube field in Kawe colours, over a CSS grid-beam fallback.
 * Fills its nearest positioned parent.
 *
 * - The grid beam is in the HTML, so it shows instantly and stays if WebGL is unavailable.
 * - The cubes load when the section nears the viewport, fade in over the grid once their
 *   first frame is drawn, then the grid is removed. Rendering pauses whenever it's off screen.
 */
export function CubesBackground({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  // Starts true so the server-rendered grid beam animates before (or without) JavaScript.
  const [visible, setVisible] = useState(true);
  const [compact, setCompact] = useState(false);
  const [cubesReady, setCubesReady] = useState(false);
  const [gridGone, setGridGone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setCompact(window.matchMedia("(max-width: 767px)").matches);
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setMounted(true);
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Once the cubes have fully faded in, drop the grid so its beams stop running underneath.
  useEffect(() => {
    if (!cubesReady) return;
    const timer = setTimeout(() => setGridGone(true), FADE_MS + 100);
    return () => clearTimeout(timer);
  }, [cubesReady]);

  return (
    <div ref={ref} aria-hidden="true" className={cn("absolute inset-0", className)} style={{ backgroundColor: cubeColors.background }}>
      {!gridGone && <GridBeam paused={cubesReady || !visible} />}
      {mounted && (
        <div className="absolute inset-0 transition-opacity ease-out" style={{ opacity: cubesReady ? 1 : 0, transitionDuration: `${FADE_MS}ms` }}>
          <BackgroundCubesGrid
            variant="perspective"
            paused={!visible}
            onReady={() => setCubesReady(true)}
            backgroundColor={cubeColors.background}
            baseColor={cubeColors.base}
            waveColor={cubeColors.wave}
            // Fewer cubes on phones keeps the frame rate smooth.
            gridSize={compact ? 30 : 44}
          />
        </div>
      )}
    </div>
  );
}
