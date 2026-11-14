"use client";

import { Container } from "@/components/common/Container";
import { Eyebrow } from "@/components/common/Eyebrow";
import { SectionTitle } from "@/components/common/SectionTitle";
import { ClubsPhone } from "@/components/mockups/ClubsPhone";
import { TrackerPhone } from "@/components/mockups/TrackerPhone";
import { WritePhone } from "@/components/mockups/WritePhone";
import { Reveal } from "@/components/motion/Reveal";
import { FeatureGridPattern } from "@/components/ui/feature-grid-pattern";
import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";
import type { AppTourContent, MockupContent, TourScreen } from "@/types/content";

// Every key in `TourScreen` must have a phone, or TypeScript will complain.
const SCREENS: Record<TourScreen, React.ComponentType<{ data: MockupContent }>> = {
  tracker: TrackerPhone,
  clubs: ClubsPhone,
  write: WritePhone,
};

/** The card each phone sits on: cotton-to-white gradient with the Adire grid pattern. */
function PhonePanel({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex justify-center overflow-hidden rounded-[36px] border border-line bg-linear-to-b from-cotton to-white px-4 py-8 sm:px-10">
      <FeatureGridPattern />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * "Inside the app": a sticky-scroll tour. Each feature scrolls past on the left while its phone
 * screen stays pinned on the right and swaps to match. Under 1024px each phone sits under its text.
 */
export function AppTour({ content, mockup }: { content: AppTourContent; mockup: MockupContent }) {
  const items = content.slides.map((slide, i) => {
    const Screen = SCREENS[slide.screen];
    return {
      eyebrow: `${String(i + 1).padStart(2, "0")} · ${slide.label}`,
      title: slide.title,
      description: slide.body,
      content: <Screen data={mockup} />,
    };
  });

  return (
    <section id={content.id} className="border-y border-line bg-white">
      <Container className="py-20">
        <Reveal>
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <SectionTitle className="mt-3 max-w-2xl">{content.title}</SectionTitle>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-2">{content.intro}</p>
        </Reveal>
        <StickyScroll items={items} panel={(children) => <PhonePanel>{children}</PhonePanel>} className="mt-6 lg:mt-0" />
      </Container>
    </section>
  );
}
