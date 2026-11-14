"use client";

/*
 * Resizable Navbar, from Aceternity UI (https://ui.aceternity.com/components/resizable-navbar).
 * A full-width bar that shrinks into a floating frosted pill once the page scrolls.
 *
 * Kawe changes (marked `Kawe:`):
 * - framer-motion instead of `motion` (same API), so the site ships one copy of the library.
 * - Scroll state is shared through context (`useNavbarScrolled`) so any child can restyle itself.
 * - Brand colours and a `tone` for sitting over a dark hero.
 * - Sizes tuned so five links, the logo and the CTA never overlap.
 * - The original mobile menu, toggle, logo and button were removed: the site keeps its own
 *   accessible slide-out menu (components/layout/MobileMenu.tsx).
 */

import React, { createContext, useContext, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { cn } from "@/lib/utils";

/** Pixels scrolled before the bar turns into the floating pill. */
const SCROLL_THRESHOLD = 100;

const spring = { type: "spring", stiffness: 200, damping: 50 } as const;

const pillShadow =
  "0 0 24px rgba(21, 18, 46, 0.08), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(21, 18, 46, 0.06), 0 16px 68px rgba(21, 18, 46, 0.08), 0 1px 0 rgba(255, 255, 255, 0.4) inset";

// Kawe: share the scrolled state so children (links, logo, buttons) can change colour with it.
const NavbarScrolledContext = createContext(false);

/** True once the page has scrolled far enough for the navbar to become a floating pill. */
export const useNavbarScrolled = () => useContext(NavbarScrolledContext);

interface NavbarProps {
  children: React.ReactNode;
  className?: string;
}

export const Navbar = ({ children, className }: NavbarProps) => {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > SCROLL_THRESHOLD);
  });

  return (
    <NavbarScrolledContext.Provider value={scrolled}>
      <div className={cn("fixed inset-x-0 top-0 z-40 w-full", className)}>{children}</div>
    </NavbarScrolledContext.Provider>
  );
};

/** Desktop bar (1024px and up). */
export const NavBody = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const scrolled = useNavbarScrolled();
  return (
    <motion.div
      animate={{
        backdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
        boxShadow: scrolled ? pillShadow : "none",
        width: scrolled ? "60%" : "100%",
        y: scrolled ? 16 : 0,
      }}
      transition={spring}
      // Kawe: wide enough for five links + logo + theme toggle + CTA without overlap.
      style={{ minWidth: "960px" }}
      className={cn(
        "relative z-[60] mx-auto hidden w-full max-w-6xl flex-row items-center justify-between self-start rounded-full bg-transparent px-5 py-3 lg:flex",
        scrolled && "bg-cotton/95 dark:bg-white/95",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

interface NavItemsProps {
  items: readonly { name: string; link: string }[];
  className?: string;
  /** Kawe: "light" for text over a dark background (e.g. the hero before scrolling). */
  tone?: "light" | "dark";
  onItemClick?: () => void;
}

/** Centred links with a highlight that slides between them on hover. */
export const NavItems = ({ items, className, tone = "dark", onItemClick }: NavItemsProps) => {
  const [hovered, setHovered] = useState<number | null>(null);
  const light = tone === "light";

  return (
    <div
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "pointer-events-none absolute inset-0 hidden flex-1 flex-row items-center justify-center gap-1 text-sm font-medium lg:flex",
        className,
      )}
    >
      {items.map((item, idx) => (
        <a
          onMouseEnter={() => setHovered(idx)}
          onFocus={() => setHovered(idx)}
          onBlur={() => setHovered(null)}
          onClick={onItemClick}
          className={cn(
            "pointer-events-auto relative rounded-full px-4 py-2 transition-colors duration-200 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-osun",
            light ? "text-adire-mist hover:text-cream" : "text-ink-2 hover:text-night",
          )}
          key={item.link}
          href={item.link}
        >
          {hovered === idx && (
            <motion.div
              layoutId="navbar-hovered"
              className={cn("absolute inset-0 h-full w-full rounded-full", light ? "bg-cream/10" : "bg-adire-soft")}
            />
          )}
          <span className="relative z-20">{item.name}</span>
        </a>
      ))}
    </div>
  );
};

/** Mobile bar (below 1024px). Shrinks into a floating pill on scroll, like the desktop bar. */
export const MobileNav = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const scrolled = useNavbarScrolled();
  return (
    <motion.div
      animate={{
        backdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
        boxShadow: scrolled ? pillShadow : "none",
        width: scrolled ? "94%" : "100%",
        paddingLeft: scrolled ? "14px" : "20px",
        paddingRight: scrolled ? "6px" : "16px",
        y: scrolled ? 10 : 0,
      }}
      transition={spring}
      className={cn(
        "relative z-50 mx-auto flex w-full flex-row items-center justify-between rounded-full bg-transparent py-2.5 lg:hidden",
        scrolled && "bg-cotton/95 dark:bg-white/95",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};
