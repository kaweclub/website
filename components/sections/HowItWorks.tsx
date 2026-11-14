import { Container } from "@/components/common/Container";
import { Eyebrow } from "@/components/common/Eyebrow";
import { SectionTitle } from "@/components/common/SectionTitle";
import { RevealPhone } from "@/components/mockups/RevealPhone";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { BlindRevealDialog } from "@/components/walkthrough/BlindRevealDialog";
import type { HowItWorksContent, MockupContent, Step } from "@/types/content";

/**
 * One step as a ruled row, adapted from Aceternity UI's free "Features Section With Hover Effects":
 * on hover a soft wash fades in, the accent bar grows and turns Osun, and the title nudges right.
 */
function StepRow({ step, number }: { step: Step; number: number }) {
  return (
    <div className="group/step relative py-7 pr-4">
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-white to-transparent opacity-0 transition duration-200 group-hover/step:opacity-100" />
      <p className="relative z-10 px-7 text-sm font-semibold tabular-nums tracking-widest text-osun-deep dark:text-osun-bright">
        {String(number).padStart(2, "0")}
      </p>
      <h3 className="relative z-10 mt-2 px-7 text-lg font-semibold">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 my-auto h-6 w-1 rounded-r-full bg-line transition-all duration-200 group-hover/step:h-8 group-hover/step:bg-osun"
        />
        <span className="inline-block transition-transform duration-200 group-hover/step:translate-x-2 motion-reduce:transition-none">
          {step.title}
        </span>
      </h3>
      <p className="relative z-10 mt-1.5 max-w-lg px-7 leading-relaxed text-ink-2">{step.body}</p>
    </div>
  );
}

export function HowItWorks({ content, mockup }: { content: HowItWorksContent; mockup: MockupContent }) {
  return (
    <section id={content.id} className="bg-cotton">
      <Container className="py-20">
        <Reveal>
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <SectionTitle className="mt-3 max-w-2xl">{content.title}</SectionTitle>
        </Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <Stagger as="ol" className="border-b border-line">
              {content.steps.map((step, i) => (
                <StaggerItem as="li" key={step.title} className="border-t border-line">
                  <StepRow step={step} number={i + 1} />
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal delay={0.2} className="mt-8">
              <BlindRevealDialog content={content.walkthrough} />
            </Reveal>
          </div>
          <Reveal delay={0.15} className="flex justify-center">
            <RevealPhone data={mockup} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
