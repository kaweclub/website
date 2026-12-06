"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Lock } from "lucide-react";
import type { MockupContent } from "@/types/content";
import { PhoneFrame } from "./PhoneFrame";

const TYPE_SPEED_MS = 35;

/**
 * Writing private thoughts after a chapter. The note types itself out when the
 * phone scrolls into view (shown in full straight away for reduced motion).
 */
export function WritePhone({ data }: { data: MockupContent }) {
  const { chapter, draft } = data;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  // Starts with the full note ("Saved"), so the HTML, link previews and crawlers never see an
  // empty, stuck-looking draft. The first time the phone scrolls into view it clears and types.
  const [typed, setTyped] = useState(draft.length);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    setTyped(0);
    const timer = setInterval(() => {
      setTyped((n) => {
        if (n >= draft.length) {
          clearInterval(timer);
          return n;
        }
        return n + 1;
      });
    }, TYPE_SPEED_MS);
    return () => clearInterval(timer);
  }, [inView, reduceMotion, draft.length]);

  const shown = reduceMotion ? draft : draft.slice(0, typed);
  const done = shown.length === draft.length;

  return (
    <PhoneFrame label={`Kawe app: writing private thoughts on chapter ${chapter.number}, hidden from the club until the reveal`}>
      <div ref={ref} className="space-y-3 px-3 pb-4 pt-1">
        <div className="px-1">
          <p className="text-[9px] font-semibold tracking-widest text-ink-3">CHAPTER {chapter.number}</p>
          <p className="text-[15px] font-semibold">{chapter.title}</p>
        </div>

        <div className="rounded-3xl border border-line bg-white p-4">
          <p className="text-[11px] font-semibold">Your thoughts</p>
          <p className="mt-2 min-h-[110px] text-[12px] leading-relaxed text-night">
            {shown}
            {!done && <span className="ml-px inline-block h-3.5 w-px translate-y-0.5 bg-adire motion-safe:animate-pulse" />}
          </p>
          <div className="mt-2 flex items-center justify-between border-t border-line pt-2 text-[9px] text-ink-3">
            <span>{shown.length} characters</span>
            <span>{done ? "Saved" : "Saving…"}</span>
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-2xl bg-adire-soft px-3 py-2.5 text-[10px] text-adire">
          <Lock className="mt-px size-3 shrink-0" />
          Only you can see this until the club’s reveal.
        </div>

        <div className="rounded-xl bg-adire py-2.5 text-center text-[11px] font-semibold text-cream">Save my thoughts</div>
      </div>
    </PhoneFrame>
  );
}
