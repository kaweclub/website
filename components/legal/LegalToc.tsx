"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * "On this page" contents list for policy pages. Highlights the section being read with the
 * same Osun accent bar used in the feature lists.
 */
export function LegalToc({ label, items }: { label: string; items: readonly { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    // The section being read is the last one whose top has passed just below the navbar.
    // At the very bottom of the page, the last section wins (it may be too short to get there).
    const LINE = 140;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!items.length) return;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) return setActive(items[items.length - 1].id);
      let current = items[0].id;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= LINE) current = item.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return (
    <nav aria-label={label}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">{label}</p>
      <ul className="mt-4 space-y-1 border-l border-line">
        {items.map((item) => {
          const current = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={current ? "location" : undefined}
                className={cn(
                  "relative -ml-px flex min-h-9 items-center border-l-2 py-1 pl-4 text-sm transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-osun",
                  current ? "border-osun font-semibold text-night" : "border-transparent text-ink-2 hover:border-line hover:text-night",
                )}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
