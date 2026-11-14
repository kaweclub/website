import { Check } from "lucide-react";
import { BookStack } from "@/components/brand/BookStack";
import { ButtonLink } from "@/components/common/ButtonLink";
import { Container } from "@/components/common/Container";
import { Eyebrow } from "@/components/common/Eyebrow";
import { SectionTitle } from "@/components/common/SectionTitle";
import { Reveal } from "@/components/motion/Reveal";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import type { CallToActionContent } from "@/types/content";

/** Fine dashed guide lines that run past the card edges and fade out at both ends. */
function FrameLines() {
  const horizontal =
    "absolute -inset-x-12 h-px bg-[linear-gradient(to_right,rgba(107,103,135,0.35)_50%,transparent_0)] bg-size-[10px_1px] mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]";
  const vertical =
    "absolute -inset-y-12 w-px bg-[linear-gradient(to_bottom,rgba(107,103,135,0.35)_50%,transparent_0)] bg-size-[1px_10px] mask-[linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden sm:block">
      <span className={`${horizontal} top-0`} />
      <span className={`${horizontal} bottom-0`} />
      <span className={`${vertical} left-0`} />
      <span className={`${vertical} right-0`} />
    </div>
  );
}

/**
 * The closing invitation: a card whose border glows Osun-to-Adire towards the pointer,
 * framed by dashed guide lines, with a shelf of brand-coloured books.
 */
export function CallToAction({ content }: { content: CallToActionContent }) {
  return (
    <section className="overflow-x-clip">
      <Container className="py-24 sm:py-28">
        <Reveal>
          <div className="relative">
            <FrameLines />
            <div className="group relative rounded-[36px] border border-line bg-white">
              <GlowingEffect disabled={false} glow spread={44} proximity={80} inactiveZone={0.01} borderWidth={2} movementDuration={1.5} />
              <div className="relative grid items-center gap-12 px-6 py-12 sm:px-12 sm:py-14 md:grid-cols-[1.3fr_1fr] md:gap-8 md:px-16 md:py-16">
                <div>
                  <Eyebrow>{content.eyebrow}</Eyebrow>
                  <SectionTitle className="mt-3">{content.title}</SectionTitle>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-2">{content.body}</p>
                  <ul className="mt-6 space-y-2.5">
                    {content.perks.map((perk) => (
                      <li key={perk} className="flex items-center gap-3 text-[15px] font-medium text-night">
                        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-osun-soft text-osun-deep dark:text-osun-bright">
                          <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {perk}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <ButtonLink href={content.primary.href} arrow="forward">
                      {content.primary.label}
                    </ButtonLink>
                    <ButtonLink href={content.secondary.href} variant="secondary">
                      {content.secondary.label}
                    </ButtonLink>
                  </div>
                </div>
                <BookStack titles={content.books} className="md:justify-self-end md:pr-6" />
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
