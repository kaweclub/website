"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { layoutCopy } from "@/content/layout";
import { cn } from "@/lib/utils";
import { THEMES } from "./themes";

/**
 * shadcn's mode toggle: a sun/moon button opening a Light / Dark / System menu.
 * `tone` colours the button for a light or dark background (e.g. over the hero).
 */
export function ModeToggle({ tone = "dark", className }: { tone?: "light" | "dark"; className?: string }) {
  const { theme, setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-lg"
            className={cn(
              "relative size-11 rounded-full transition-colors",
              tone === "light" ? "text-cream hover:bg-cream/10 hover:text-cream" : "text-night hover:bg-muted",
              className,
            )}
          />
        }
      >
        {/* The icon follows the applied theme via CSS, so it's right before JavaScript loads. */}
        <Sun className="size-5 dark:hidden" aria-hidden="true" />
        <Moon className="hidden size-5 dark:block" aria-hidden="true" />
        <span className="sr-only">{layoutCopy.theme.toggle}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="w-40 rounded-xl border border-line bg-cotton p-1.5 ring-0 shadow-[0_16px_40px_-16px_rgba(21,18,46,0.35)]">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-2 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">
            {layoutCopy.theme.label}
          </DropdownMenuLabel>
          <DropdownMenuRadioGroup value={theme ?? "system"} onValueChange={(v) => setTheme(String(v))}>
            {THEMES.map((t) => (
              <DropdownMenuRadioItem key={t.value} value={t.value} closeOnClick className="min-h-10 gap-2.5 rounded-lg px-2 text-sm text-night">
                <t.icon className="size-4 text-ink-3" aria-hidden="true" />
                {t.label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
