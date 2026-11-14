"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, BookOpen, Check, Lock, MessageCircle, Play } from "lucide-react";
import { MemberAvatar } from "@/components/mockups/MemberAvatar";
import { easeOut } from "@/components/motion/easing";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { WalkthroughContent } from "@/types/content";

const READING = 0;
const WRITING = 1;
const COUNTDOWN = 2;
const REVEALED = 3;
const COUNTDOWN_FROM = 3;

/** How far each sample member is through the chapter during the "reading" stage. */
const READ_PROGRESS = [100, 70, 100, 45];

type Member = WalkthroughContent["members"][number];

function MemberCard({ member, index, stage, labels }: { member: Member; index: number; stage: number; labels: WalkthroughContent["labels"] }) {
  // During writing, the last member is still typing so the stage feels alive.
  const stillWriting = stage === WRITING && index === 3;

  return (
    <div className="rounded-2xl border border-line bg-white p-3">
      <div className="flex items-center gap-2">
        <MemberAvatar tone={member.avatar} initial={member.name[0]} />
        <span className="text-xs font-semibold">{member.name}</span>
        {stage >= WRITING && !stillWriting && stage !== REVEALED && <Check className="ml-auto size-3.5 text-adire dark:text-adire-mist" aria-hidden="true" />}
      </div>

      <div className="mt-2.5 min-h-13">
        <AnimatePresence mode="wait" initial={false}>
          {stage === READING && (
            <motion.div key="reading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className="flex items-center gap-1.5 text-[11px] text-ink-2">
                <BookOpen className="size-3" aria-hidden="true" />
                {READ_PROGRESS[index] === 100 ? "Finished Ch 4" : "Reading Ch 4"}
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-adire-soft">
                <motion.div
                  className="h-full rounded-full bg-adire"
                  initial={{ width: "0%" }}
                  animate={{ width: `${READ_PROGRESS[index]}%` }}
                  transition={{ duration: 0.9, ease: easeOut, delay: index * 0.1 }}
                />
              </div>
            </motion.div>
          )}

          {(stage === WRITING || stage === COUNTDOWN) && (
            <motion.div key="hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {stillWriting ? (
                <p className="text-[11px] text-ink-3">{labels.writing}</p>
              ) : (
                <>
                  <div className="space-y-1.5 blur-[3px]" aria-hidden="true">
                    <div className="h-2 w-full rounded bg-ink-3/25" />
                    <div className="h-2 w-3/4 rounded bg-ink-3/25" />
                  </div>
                  <p className="mt-2 flex items-center gap-1 text-[10px] text-ink-3">
                    <Lock className="size-2.5" aria-hidden="true" />
                    {labels.hidden}
                  </p>
                </>
              )}
            </motion.div>
          )}

          {stage === REVEALED && (
            <motion.p
              key="revealed"
              className="text-[12px] leading-snug text-night"
              initial={{ opacity: 0, filter: "blur(6px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: easeOut, delay: index * 0.12 }}
            >
              {member.thought}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/** "See the Blind Reveal in action": a four-stage interactive demo in a dialog. */
export function BlindRevealDialog({ content }: { content: WalkthroughContent }) {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState(READING);
  const [count, setCount] = useState(COUNTDOWN_FROM);
  const { labels, stages, members } = content;
  const last = stages.length - 1;

  function goTo(next: number) {
    setCount(COUNTDOWN_FROM);
    setStage(Math.min(last, Math.max(READING, next)));
  }

  // The countdown stage ticks down once a second…
  useEffect(() => {
    if (stage !== COUNTDOWN) return;
    const timer = setInterval(() => setCount((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [stage]);

  // …then moves on to the reveal by itself.
  useEffect(() => {
    if (stage === COUNTDOWN && count <= 0) setStage(REVEALED);
  }, [stage, count]);

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (next) goTo(READING);
  }

  const current = stages[stage];

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            size="xl"
            className="group border-line bg-white text-night hover:border-adire hover:bg-white dark:hover:border-adire-mist"
          />
        }
      >
        <span className="grid size-6 place-items-center rounded-full bg-osun text-cream transition-transform group-hover:scale-110">
          <Play className="size-3 fill-current" aria-hidden="true" />
        </span>
        {content.trigger}
      </DialogTrigger>

      <DialogContent className="gap-0 rounded-3xl border border-line bg-cotton p-6 ring-0 sm:max-w-lg">
        <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-osun-deep dark:text-osun-bright">
          Step {stage + 1} of {stages.length}
        </p>
        <DialogTitle className="mt-2 text-[22px] font-bold leading-tight tracking-tight">{content.title}</DialogTitle>

        {/* Stage text is announced to screen readers as it changes. */}
        <div aria-live="polite" className="mt-4">
          <p className="text-base font-semibold">{current.title}</p>
          <DialogDescription className="mt-1 text-[15px] leading-relaxed text-ink-2">{current.body}</DialogDescription>
        </div>

        <div className="relative mt-5">
          <div className="grid grid-cols-2 gap-2.5">
            {members.map((m, i) => (
              <MemberCard key={m.name} member={m} index={i} stage={stage} labels={labels} />
            ))}
          </div>

          <AnimatePresence>
            {stage === COUNTDOWN && (
              <motion.div
                className="absolute inset-0 grid place-items-center rounded-2xl bg-cotton/70 backdrop-blur-[2px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="text-center">
                  <p className="text-xs font-semibold text-ink-2">{labels.countdown}</p>
                  <AnimatePresence mode="popLayout">
                    <motion.p
                      key={count}
                      className="text-6xl font-bold tracking-tight text-osun"
                      initial={{ opacity: 0, scale: 1.4 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                      transition={{ duration: 0.35, ease: easeOut }}
                    >
                      {Math.max(count, 1)}
                      {/* Never shows 0: the reveal takes over as the count runs out. */}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-3 h-6">
          {stage === REVEALED && (
            <motion.p
              className="inline-flex items-center gap-1.5 rounded-full bg-adire-soft px-3 py-1 text-xs font-semibold text-adire dark:text-adire-mist"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <MessageCircle className="size-3.5" aria-hidden="true" />
              {labels.chatOpen}
            </motion.p>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="flex gap-1.5" aria-hidden="true">
            {stages.map((_, i) => (
              <span key={i} className={cn("h-1.5 rounded-full transition-all", i === stage ? "w-6 bg-adire" : "w-1.5 bg-line")} />
            ))}
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              className="h-11 px-4 text-[15px] font-semibold hover:bg-muted"
              disabled={stage === READING}
              onClick={() => goTo(stage - 1)}
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              {labels.back}
            </Button>
            {stage === last ? (
              <Button size="xl" className="h-11 hover:bg-adire-deep" onClick={() => setOpen(false)}>
                {labels.done}
              </Button>
            ) : (
              <Button size="xl" className="h-11 hover:bg-adire-deep" onClick={() => goTo(stage + 1)}>
                {labels.next}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
