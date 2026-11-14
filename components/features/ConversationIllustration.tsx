"use client";

import { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MemberAvatar } from "@/components/mockups/MemberAvatar";
import { easeOut } from "@/components/motion/easing";
import { cn } from "@/lib/utils";
import type { MockupContent } from "@/types/content";
import { useLoop } from "./useLoop";

function TypingDots() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex w-fit gap-1 rounded-2xl bg-white px-3 py-2.5"
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="size-1.5 rounded-full bg-ink-3"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </motion.div>
  );
}

/** Thoughts come into focus together, then the conversation starts: typing, a reply, typing, a reply. */
export function ConversationIllustration({ thoughts, discussion }: Pick<MockupContent, "thoughts" | "discussion">) {
  const ref = useRef<HTMLDivElement>(null);
  const step = useLoop(ref, { steps: 10, intervalMs: 900 });
  const [first, second] = discussion;

  return (
    <div ref={ref} className="flex h-full flex-col justify-center gap-3 px-5 sm:px-8">
      <div className="grid grid-cols-2 gap-2.5">
        {thoughts.slice(0, 2).map((t, i) => {
          const shown = step >= 1 + i;
          return (
            <div
              key={t.author}
              className={cn(
                "rounded-2xl border border-line bg-white p-3 transition-[filter,opacity] duration-700",
                shown ? "opacity-100 blur-0" : "opacity-50 blur-[4px]",
              )}
            >
              <div className="flex items-center gap-2">
                <MemberAvatar tone={t.avatar} initial={t.author[0]} />
                <span className="text-[11px] font-semibold">{t.author}</span>
              </div>
              <p className="mt-1.5 line-clamp-2 text-[11px] leading-snug text-ink-2">{t.text}</p>
            </div>
          );
        })}
      </div>
      <div className="flex min-h-24 flex-col justify-end gap-2">
        <AnimatePresence mode="popLayout">
          {step === 3 && <TypingDots key="typing-1" />}
          {step >= 4 && first && (
            <motion.p
              key="first"
              layout
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: easeOut }}
              className="w-[85%] rounded-2xl bg-white px-3 py-2 text-[11px] text-ink-2 sm:w-[70%]"
            >
              {first.text}
            </motion.p>
          )}
          {step === 5 && <TypingDots key="typing-2" />}
          {step >= 6 && second && (
            <motion.p
              key="second"
              layout
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: easeOut }}
              className="ml-auto w-[80%] rounded-2xl bg-adire-soft px-3 py-2 text-[11px] text-night sm:w-[60%]"
            >
              {second.text}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
