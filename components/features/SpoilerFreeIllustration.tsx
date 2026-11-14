"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLoop } from "./useLoop";

const CHAPTERS = 8;

/** A chapter strip: discussion is readable up to where you are, blurred and locked beyond. You move from Ch 3 to Ch 4. */
export function SpoilerFreeIllustration() {
  const ref = useRef<HTMLDivElement>(null);
  const step = useLoop(ref, { steps: 4, intervalMs: 1300 });
  const at = step < 2 ? 2 : 3; // zero-based chapter index

  return (
    <div ref={ref} className="flex h-full items-center px-4 sm:px-8">
      <div className="grid w-full grid-cols-8 gap-1.5 sm:gap-2.5">
        {Array.from({ length: CHAPTERS }).map((_, i) => {
          const unlocked = i <= at;
          return (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className="relative h-16 w-full overflow-hidden rounded-lg border border-line bg-white p-1.5 sm:p-2">
                <div className={cn("space-y-1.5 transition-[filter,opacity] duration-500", unlocked ? "opacity-100 blur-0" : "opacity-60 blur-[3px]")}>
                  <div className="h-1.5 w-full rounded-full bg-ink-3/30" />
                  <div className="h-1.5 w-3/4 rounded-full bg-ink-3/30" />
                  <div className="h-1.5 w-1/2 rounded-full bg-ink-3/30" />
                </div>
                <Lock
                  className={cn(
                    "absolute inset-0 m-auto size-3.5 text-ink-3 transition-opacity duration-500",
                    unlocked ? "opacity-0" : "opacity-100",
                  )}
                />
              </div>
              <span className={cn("text-[10px] font-semibold sm:text-xs", unlocked ? "text-night" : "text-ink-3")}>Ch {i + 1}</span>
              <div className="h-5">
                {i === at && (
                  <motion.span
                    layoutId="spoiler-you"
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    className="block rounded-full bg-osun px-2 py-0.5 text-[10px] font-semibold text-paper"
                  >
                    You
                  </motion.span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
