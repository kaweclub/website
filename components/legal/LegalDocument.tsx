import { Mail } from "lucide-react";
import { GridBeam } from "@/components/brand/GridBeam";
import { ButtonLink } from "@/components/common/ButtonLink";
import { Container } from "@/components/common/Container";
import { Eyebrow } from "@/components/common/Eyebrow";
import { SectionTitle } from "@/components/common/SectionTitle";
import { Reveal } from "@/components/motion/Reveal";
import { FeatureGridPattern } from "@/components/ui/feature-grid-pattern";
import { layoutCopy } from "@/content/layout";
import type { LegalDocumentContent } from "@/types/content";
import { LegalToc } from "./LegalToc";

// Styles the plain tags used in content/privacy.tsx (and any future policy pages).
const prose =
  "space-y-3 leading-relaxed text-ink-2 [&_a]:font-medium [&_a]:text-adire [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-adire-deep dark:[&_a]:text-adire-mist dark:[&_a:hover]:text-cream [&_li]:pl-1 [&_strong]:text-night [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ul]:marker:text-osun";

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/**
 * Renders a policy page (privacy notice, terms, …) from content, in the site's style:
 * a dark grid-beam header, a sticky contents list, numbered ruled sections and a contact card.
 * Use with `<PageShell darkHero>` so the navbar sits light over the header.
 */
export function LegalDocument({ doc }: { doc: LegalDocumentContent }) {
  const sections = doc.sections.map((s) => ({ ...s, id: slug(s.title) }));

  return (
    <>
      {/* Header band */}
      <section className="relative isolate overflow-hidden text-cream">
        <GridBeam className="-z-10" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(16,26,69,0.9),rgba(16,26,69,0.55)_60%,rgba(16,26,69,0.25))]"
        />
        <Container className="pb-16 pt-36 sm:pb-20 sm:pt-40">
          <Eyebrow tone="inverse">{doc.eyebrow}</Eyebrow>
          <SectionTitle as="h1" size="page" className="mt-3 max-w-2xl sm:text-[56px]">
            {doc.title}
          </SectionTitle>
          <p className="mt-4 text-sm text-adire-mist/80">
            {layoutCopy.legal.updated} {doc.lastUpdated}
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-adire-mist">{doc.intro}</p>
        </Container>
      </section>

      {/* Body */}
      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[220px_1fr] lg:gap-16">
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <LegalToc label={layoutCopy.legal.toc} items={sections.map(({ id, title }) => ({ id, title }))} />
          </div>
        </aside>

        <div className="max-w-3xl">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="border-t border-line py-10 first:border-t-0 first:pt-0">
              <p className="text-sm font-semibold tabular-nums tracking-widest text-osun-deep dark:text-osun-bright">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="relative mt-2 text-2xl font-semibold tracking-tight">{s.title}</h2>
              <div className={`mt-4 ${prose}`}>{s.body}</div>
            </section>
          ))}

          {doc.contact && (
            <Reveal className="mt-6">
              <div className="relative overflow-hidden rounded-[28px] border border-line bg-linear-to-b from-white to-cotton px-6 py-8 sm:px-10">
                <FeatureGridPattern />
                <div className="relative z-10">
                  <span className="grid size-10 place-items-center rounded-2xl bg-adire-soft text-adire dark:text-adire-mist">
                    <Mail className="size-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 text-xl font-semibold tracking-tight">{doc.contact.title}</h2>
                  <p className="mt-2 max-w-lg leading-relaxed text-ink-2">{doc.contact.body}</p>
                  <ButtonLink href={doc.contact.action.href} arrow="forward" className="mt-6">
                    {doc.contact.action.label}
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </Container>
    </>
  );
}
