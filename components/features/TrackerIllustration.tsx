"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLoop } from "./useLoop";

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

/** A streak counter that ticks up as the week's days fill in, holds, then starts a new week. */
export function TrackerIllustration() {
  const ref = useRef<HTMLDivElement>(null);
  const step = useLoop(ref, { steps: 12, intervalMs: 450, finalStep: 7 });
  const filled = Math.min(step, DAYS.length);

  return (
    <div ref={ref} className="flex h-full flex-col items-center justify-center gap-4">
      <div className="flex items-center gap-2">
        <motion.span
          animate={filled === DAYS.length ? { scale: [1, 1.25, 1] } : { scale: 1 }}
          transition={{ duration: 0.5 }}
          className="grid size-10 place-items-center rounded-full bg-osun-soft text-osun"
        >
          <Flame className="size-5" />
        </motion.span>
        <p className="text-3xl font-bold tabular-nums tracking-tight">{filled}</p>
        <p className="text-sm font-medium text-ink-2">day streak</p>
      </div>
      <div className="flex gap-1.5">
        {DAYS.map((d, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <span className={cn("size-7 rounded-full border transition-colors duration-300", i < filled ? "border-osun bg-osun" : "border-line bg-white")} />
            <span className="text-[10px] text-ink-3">{d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
