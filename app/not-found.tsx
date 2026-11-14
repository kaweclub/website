import { GridBeam } from "@/components/brand/GridBeam";
import { Mark } from "@/components/brand/Mark";
import { ButtonLink } from "@/components/common/ButtonLink";
import { Container } from "@/components/common/Container";
import { Eyebrow } from "@/components/common/Eyebrow";
import { SectionTitle } from "@/components/common/SectionTitle";
import { PageShell } from "@/components/layout/PageShell";
import { site } from "@/config/site";
import { notFound } from "@/content/not-found";

/** 404: a full-screen grid-beam band in the hero style, with a way home and quick links. */
export default function NotFound() {
  return (
    <PageShell darkHero>
      <section className="relative isolate overflow-hidden text-cream">
        <GridBeam className="-z-10" />
        {/* Darkens the centre so the text stays readable over the beams. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(16,26,69,0.92)_0%,rgba(16,26,69,0.7)_45%,rgba(16,26,69,0.2)_80%)]"
        />
        <Container narrow className="flex min-h-svh flex-col items-center justify-center pb-20 pt-32 text-center">
          <div className="relative flex h-32 items-center justify-center sm:h-44">
            {/* Large faint 404 behind the mark */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute select-none text-[120px] font-bold leading-none tracking-[-0.06em] text-cream/[0.07] sm:text-[180px]"
            >
              404
            </span>
            <Mark size={72} tone="adire" />
          </div>
          <Eyebrow tone="inverse" className="mt-4">
            {notFound.eyebrow}
          </Eyebrow>
          <SectionTitle as="h1" size="page" className="mt-3 text-balance sm:text-[56px]">
            {notFound.title}
          </SectionTitle>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-adire-mist">{notFound.body}</p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href={notFound.action.href} variant="accent" arrow="back">
              {notFound.action.label}
            </ButtonLink>
            <ButtonLink href={notFound.secondary.href} variant="ghostInverse">
              {notFound.secondary.label}
            </ButtonLink>
          </div>

          <nav aria-label={notFound.jumpLabel} className="mt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-adire-mist/70">{notFound.jumpLabel}</p>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {site.navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="inline-flex min-h-11 items-center rounded-full border border-cream/20 bg-cream/[0.06] px-4 text-sm font-medium text-cream backdrop-blur-sm transition-colors hover:border-cream/40 hover:bg-cream/15 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-osun"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>
    </PageShell>
  );
}
