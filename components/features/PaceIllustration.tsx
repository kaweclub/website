"use client";

import { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MemberAvatar } from "@/components/mockups/MemberAvatar";
import { easeOut } from "@/components/motion/easing";
import type { MockupContent } from "@/types/content";
import { useLoop } from "./useLoop";

/** Readers progress at different speeds, then the club groups them by the chapter they're on. */
export function PaceIllustration({ readers }: { readers: MockupContent["readers"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const step = useLoop(ref, { steps: 6, intervalMs: 1000 });
  const reading = step >= 1;
  const grouped = step >= 3;

  // "Ch 3 · 1", "Ch 4 · 2", … in chapter order.
  const groups = Object.entries(
    readers.reduce<Record<number, number>>((acc, r) => ({ ...acc, [r.chapter]: (acc[r.chapter] ?? 0) + 1 }), {}),
  ).sort(([a], [b]) => Number(a) - Number(b));

  return (
    <div ref={ref} className="flex h-full flex-col justify-center gap-2.5 px-5">
      {readers.map((r, i) => (
        <div key={r.name} className="flex items-center gap-2.5">
          <MemberAvatar tone={r.avatar} initial={r.name[0]} />
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-white">
            <motion.div
              className="h-full rounded-full bg-adire"
              animate={{ width: reading ? `${r.progress}%` : "0%" }}
              transition={{ duration: 1.1, ease: easeOut, delay: reading ? i * 0.12 : 0 }}
            />
          </div>
          <span className="w-9 text-right text-[11px] font-semibold text-ink-2">Ch {r.chapter}</span>
        </div>
      ))}
      <div className="flex h-6 justify-center gap-1.5">
        <AnimatePresence>
          {grouped &&
            groups.map(([chapter, count], i) => (
              <motion.span
                key={chapter}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-full bg-adire-soft px-2.5 py-1 text-[10px] font-semibold text-adire dark:text-adire-mist"
              >
                Ch {chapter} · {count}
              </motion.span>
            ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
