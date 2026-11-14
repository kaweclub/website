"use client";

import { motion } from "framer-motion";
import { BookMarked, Flame, Library, Plus } from "lucide-react";
import { easeOut } from "@/components/motion/easing";
import { Progress } from "@/components/ui/progress";
import type { MockupContent } from "@/types/content";
import { PhoneFrame } from "./PhoneFrame";

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

/** The personal reading tracker: current book, stats and a week of reading. Bars grow in when it scrolls into view. */
export function TrackerPhone({ data }: { data: MockupContent }) {
  const { tracker, club } = data;
  const progress = Math.round((tracker.chaptersRead / tracker.totalChapters) * 100);
  const longest = Math.max(...tracker.week);

  const stats = [
    { icon: Flame, value: `${tracker.streakDays} days`, label: "Streak" },
    { icon: BookMarked, value: `${tracker.chaptersThisWeek}`, label: "Chapters this week" },
    { icon: Library, value: `${tracker.booksThisYear}`, label: "Books this year" },
  ];

  return (
    <PhoneFrame
      label={`Kawe app: reading tracker showing ${club.book} at chapter ${tracker.chaptersRead} of ${tracker.totalChapters} and a ${tracker.streakDays}-day streak`}
    >
      <div className="space-y-3 px-3 pb-4 pt-1">
        <p className="px-1 text-[15px] font-semibold">Your reading</p>

        <div className="rounded-3xl border border-line bg-white p-4">
          <p className="text-[9px] font-semibold tracking-widest text-ink-3">NOW READING</p>
          <p className="mt-0.5 text-[15px] font-semibold">{club.book}</p>
          <Progress
            value={progress}
            aria-label="Book progress"
            className="mt-3 *:data-[slot=progress-track]:h-1.5 *:data-[slot=progress-track]:bg-adire-soft **:data-[slot=progress-indicator]:rounded-full **:data-[slot=progress-indicator]:bg-adire"
          />
          <p className="mt-2 text-[10px] text-ink-2">
            Chapter {tracker.chaptersRead} of {tracker.totalChapters} · {progress}%
          </p>
          <div className="mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-adire py-2 text-[11px] font-semibold text-cream">
            <Plus className="size-3.5" strokeWidth={3} />
            Log a chapter
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-white p-2.5">
              <s.icon className="size-3.5 text-osun" />
              <p className="mt-1.5 text-[13px] font-bold leading-none">{s.value}</p>
              <p className="mt-1 text-[8px] leading-tight text-ink-3">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-white p-3">
          <p className="text-[9px] font-semibold tracking-widest text-ink-3">THIS WEEK</p>
          <div className="mt-2 flex h-16 items-end justify-between gap-1.5">
            {tracker.week.map((minutes, i) => (
              <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <motion.div
                  className={i === tracker.week.length - 1 ? "w-full rounded-md bg-osun" : "w-full rounded-md bg-adire-soft"}
                  style={{ height: `${(minutes / longest) * 100}%`, originY: 1 }}
                  initial={{ scaleY: 0.15 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.6, ease: easeOut, delay: 0.2 + i * 0.06 }}
                />
                <span className="text-[8px] text-ink-3">{DAYS[i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
