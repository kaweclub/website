import { cn } from "@/lib/utils";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

interface PageShellProps {
  children: React.ReactNode;
  className?: string;
  /**
   * The page starts with a dark hero that runs up under the navbar (the home page).
   * Otherwise the content is pushed down to clear the fixed navbar.
   */
  darkHero?: boolean;
}

/** The frame every page sits in: header, main content, footer. */
export function PageShell({ children, className, darkHero = false }: PageShellProps) {
  return (
    <>
      <SiteHeader overDark={darkHero} />
      <main id="main" className={cn(!darkHero && "pt-20", className)}>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
