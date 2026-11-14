"use client";

/*
 * Sticky Scroll Reveal, adapted from Aceternity UI (https://ui.aceternity.com/components/sticky-scroll-reveal).
 * Text items scroll on the left while the matching visual stays pinned on the right.
 *
 * Kawe changes:
 * - Follows the normal page scroll. The original scrolled inside a fixed-height box, which traps
 *   the mouse wheel and touch scrolling.
 * - On screens under 1024px each visual sits under its text (the original hid visuals there).
 * - Text starts visible (the original started at opacity 0 until JavaScript ran).
 * - No hard-coded background colours or gradients: the visual panel takes `panelClassName`/`panel`.
 * - framer-motion instead of `motion` (same API), so the site ships one copy of the library.
 */

import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { cn } from "@/lib/utils";

export interface StickyScrollItem {
  /** Small label above the title, e.g. "01 · Tracker". */
  eyebrow?: string;
  title: string;
  description: string;
  /** The visual shown in the pinned panel while this item is active. */
  content: React.ReactNode;
}

export function StickyScroll({
  items,
  panel,
  className,
}: {
  items: readonly StickyScrollItem[];
  /** Wraps the pinned visual (e.g. a decorated card). Receives the active visual as children. */
  panel?: (children: React.ReactNode) => React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });

  // Pick the item whose share of the scroll range is closest to the current progress.
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const index = Math.min(items.length - 1, Math.max(0, Math.floor(latest * items.length)));
    setActive(index);
  });

  const wrap = panel ?? ((children: React.ReactNode) => children);

  return (
    <div ref={ref} className={cn("relative lg:grid lg:grid-cols-[1fr_auto] lg:gap-16", className)}>
      <div>
        {items.map((item, index) => (
          <div key={item.title} className="py-10 lg:flex lg:min-h-[78vh] lg:items-center lg:py-0">
            <motion.div
              initial={false}
              animate={{ opacity: active === index ? 1 : 0.35 }}
              transition={{ duration: 0.3 }}
              className="max-w-md max-lg:opacity-100!"
            >
              {item.eyebrow && <p className="text-sm font-semibold tracking-widest text-osun-deep uppercase">{item.eyebrow}</p>}
              <h3 className="mt-3 text-[26px] font-bold leading-tight tracking-tight sm:text-[32px]">{item.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-ink-2">{item.description}</p>
            </motion.div>
            {/* Under 1024px: the visual sits under its text. */}
            <div className="mt-8 lg:hidden">{wrap(item.content)}</div>
          </div>
        ))}
      </div>

      {/* 1024px and up: one pinned visual that swaps as you scroll. */}
      <div className="hidden lg:block">
        <div className="sticky top-[max(6rem,calc(50vh-22rem))]">
          {wrap(
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {items[active]?.content}
              </motion.div>
            </AnimatePresence>,
          )}
        </div>
      </div>
    </div>
  );
}
