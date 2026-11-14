"use client";

import { useEffect, useState, type RefObject } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/**
 * Drives a looping illustration: steps 0 → `steps - 1` every `intervalMs` while the element is on
 * screen, then starts again. Paused off screen. For reduced motion it returns `finalStep` and never moves.
 */
export function useLoop(ref: RefObject<Element | null>, { steps, intervalMs, finalStep = steps - 1 }: { steps: number; intervalMs: number; finalStep?: number }) {
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const timer = setInterval(() => setStep((s) => (s + 1) % steps), intervalMs);
    return () => clearInterval(timer);
  }, [inView, reduced, steps, intervalMs]);

  return reduced ? finalStep : step;
}
