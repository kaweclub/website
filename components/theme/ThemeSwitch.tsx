"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { layoutCopy } from "@/content/layout";
import { cn } from "@/lib/utils";
import { THEMES } from "./themes";

/** A three-way Light / Dark / System switch, for the mobile menu. */
export function ThemeSwitch({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  // The saved choice is only known in the browser; until then no option shows as selected.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className={className}>
      <p id="theme-switch-label" className="text-sm font-semibold">
        {layoutCopy.theme.label}
      </p>
      <div role="radiogroup" aria-labelledby="theme-switch-label" className="mt-3 grid grid-cols-3 gap-1 rounded-full border border-line bg-white p-1">
        {THEMES.map((t) => {
          const selected = mounted && (theme ?? "system") === t.value;
          return (
            <button
              key={t.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setTheme(t.value)}
              className={cn(
                "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full text-sm font-medium transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-osun",
                selected ? "bg-adire text-cream" : "text-ink-2 hover:text-night",
              )}
            >
              <t.icon className="size-4" aria-hidden="true" />
              {t.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
