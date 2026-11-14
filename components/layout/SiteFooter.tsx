import { Mail } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/common/Container";
import { CurrentYear } from "@/components/common/CurrentYear";
import { SocialLinks } from "@/components/common/SocialLinks";
import { routes, site } from "@/config/site";
import { layoutCopy } from "@/content/layout";

// The page sections, plus the privacy notice.
const footerLinks = [...site.navLinks, { href: routes.privacy, label: layoutCopy.footer.privacy }];

const linkStyle =
  "rounded-md underline-offset-4 transition-colors hover:text-adire hover:underline dark:hover:text-adire-mist focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-osun";

/** Dashed divider that fades out at both ends (matches the call-to-action frame lines). */
function DashedDivider() {
  return (
    <div
      aria-hidden="true"
      className="h-px w-full bg-[linear-gradient(to_right,rgba(107,103,135,0.35)_50%,transparent_0)] bg-size-[10px_1px] mask-[linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]"
    />
  );
}

/** Centred footer: logo and tagline, a row of links, a dashed divider, then copyright and socials. */
export function SiteFooter() {
  const copy = layoutCopy.footer;
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col items-center pb-10 pt-16 text-center">
        <a
          href={routes.home}
          aria-label={layoutCopy.homeLabel}
          className="inline-flex min-h-11 items-center rounded-lg focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-osun"
        >
          <Logo size={36} />
        </a>
        <p className="mt-4 text-base text-ink-2">{site.tagline}</p>
        <a href={`mailto:${site.supportEmail}`} className={`mt-2 inline-flex min-h-11 items-center gap-2 text-sm text-ink-3 ${linkStyle}`}>
          <Mail className="size-4" aria-hidden="true" />
          {site.supportEmail}
        </a>

        <nav aria-label={copy.navLabel} className="mt-6">
          <ul className="flex flex-col items-center gap-1 text-[15px] font-medium text-ink-2 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={`-mx-2 inline-flex min-h-11 min-w-11 items-center justify-center px-2 ${linkStyle}`}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <Container>
        <DashedDivider />
      </Container>

      <Container className="flex flex-col-reverse items-center gap-5 py-8 sm:flex-row sm:justify-between">
        <p className="text-sm text-ink-3">
          © <CurrentYear /> {site.name}. {copy.rights}
        </p>
        <SocialLinks />
      </Container>
    </footer>
  );
}
