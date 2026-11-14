"use client";

import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/common/ButtonLink";
import { MobileNav, NavBody, NavItems, Navbar, useNavbarScrolled } from "@/components/ui/resizable-navbar";
import { routes, site } from "@/config/site";
import { layoutCopy } from "@/content/layout";
import { ModeToggle } from "@/components/theme/ModeToggle";
import { MobileMenu } from "./MobileMenu";

const navItems = site.navLinks.map((l) => ({ name: l.label, link: l.href }));

/** Logo, links and CTA. Reads the scroll state, so it must sit inside <Navbar>. */
function HeaderContent({ overDark }: { overDark: boolean }) {
  const scrolled = useNavbarScrolled();
  // Light text only while the transparent bar sits over a dark hero.
  const tone = overDark && !scrolled ? "light" : "dark";

  const logo = (
    <a
      href={routes.home}
      aria-label={layoutCopy.homeLabel}
      className="relative z-20 inline-flex min-h-11 items-center rounded-lg focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-osun"
    >
      <Logo size={28} tone={tone === "light" ? "adire" : "light"} />
    </a>
  );

  const cta = (
    <ButtonLink href={site.waitlistUrl} variant={tone === "light" ? "compactAccent" : "compact"} className="relative z-20">
      {layoutCopy.waitlistCta}
    </ButtonLink>
  );

  return (
    <>
      <NavBody>
        {logo}
        <NavItems items={navItems} tone={tone} />
        <div className="relative z-20 flex items-center gap-1.5">
          <ModeToggle tone={tone} />
          {cta}
        </div>
      </NavBody>

      <MobileNav>
        {logo}
        <div className="flex items-center gap-1">
          {cta}
          <MobileMenu links={site.navLinks} tone={tone} />
        </div>
      </MobileNav>
    </>
  );
}

/**
 * Skip link plus the floating, resizable navbar. `overDark` is for pages that start with a dark
 * hero: the bar is transparent with light text at the top, then turns into a cotton pill on scroll.
 */
export function SiteHeader({ overDark = false }: { overDark?: boolean }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2"
      >
        {layoutCopy.skipLink}
      </a>
      <header>
        <Navbar>
          <nav aria-label="Main">
            <HeaderContent overDark={overDark} />
          </nav>
        </Navbar>
      </header>
    </>
  );
}
