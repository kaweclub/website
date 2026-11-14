"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * Light / dark theme, following the visitor's device setting until they choose otherwise
 * (their choice is remembered). Sets `class="dark"` on <html> before the page paints, so there's
 * no flash of the wrong theme. The dark palette is in app/globals.css.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </NextThemesProvider>
  );
}
