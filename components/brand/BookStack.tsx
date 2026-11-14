"use client";

import { motion } from "framer-motion";
import { easeOut } from "@/components/motion/easing";
import { cn } from "@/lib/utils";
import { Mark } from "./Mark";

const BOOKS = [
  // Upright, upright, then one leaning on the others. Heights in px.
  { color: "bg-adire", text: "text-cream", height: 248, width: 62, mark: true },
  { color: "bg-osun", text: "text-paper", height: 214, width: 54 },
  { color: "bg-midnight", text: "text-cream", height: 232, width: 58, leaning: true },
] as const;

/**
 * Decorative shelf of three books in the brand colours. They rise in when scrolled into view,
 * and the leaning book straightens when the parent `group` is hovered, as if being picked up.
 */
export function BookStack({ titles, className }: { titles: readonly [string, string, string]; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative flex h-72 items-end justify-center", className)}>
      <div className="relative flex items-end gap-1.5">
        {BOOKS.map((book, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.15 + i * 0.12 }}
            className="relative"
          >
            {/* The tilt lives on its own wrapper: framer-motion's entrance animation owns the outer transform. */}
            <div
              className={cn(
                "leaning" in book &&
                  // Leans left onto its neighbour (pivoting on the shelf); straightens a little on hover, as if being picked up.
                  "ml-12 origin-bottom-left -rotate-14 transition-[rotate] duration-500 ease-out group-hover:-rotate-6 motion-reduce:transition-none",
              )}
            >
            <div
              className={cn(
                "relative flex flex-col items-center justify-between overflow-hidden rounded-md py-4 dark:ring-1 dark:ring-cream/15 shadow-[inset_-6px_0_0_rgba(0,0,0,0.12),0_18px_30px_-18px_rgba(21,18,46,0.6)]",
                book.color,
                book.text,
              )}
              style={{ height: book.height, width: book.width }}
            >
              {/* Spine bands */}
              <span className="h-1 w-3/5 rounded-full bg-current opacity-30" />
              <span className="text-[11px] font-semibold tracking-wide [writing-mode:vertical-rl]">{titles[i]}</span>
              {"mark" in book ? <Mark size={26} tone="adire" /> : <span className="h-1 w-3/5 rounded-full bg-current opacity-30" />}
            </div>
            </div>
          </motion.div>
        ))}
      </div>
      {/* Shelf */}
      <div className="absolute bottom-0 left-1/2 h-2 w-64 -translate-x-1/2 translate-y-full rounded-full bg-line" />
    </div>
  );
}
