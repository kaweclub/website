import { FaAndroid, FaApple } from "react-icons/fa6";
import { CubesBackground } from "@/components/brand/CubesBackground";
import { ButtonLink } from "@/components/common/ButtonLink";
import { Container } from "@/components/common/Container";
import { CountdownPhone } from "@/components/mockups/CountdownPhone";
import { Float } from "@/components/motion/Float";
import { Badge } from "@/components/ui/badge";
import type { HeroContent, MockupContent } from "@/types/content";

function LaunchBadge({ children }: { children: React.ReactNode }) {
  return (
    <Badge
      variant="outline"
      className="h-auto gap-2 rounded-full border-cream/20 bg-cream/10 px-3 py-1 text-[13px] font-medium text-cream backdrop-blur-sm"
    >
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full rounded-full bg-osun opacity-60 motion-safe:animate-ping" />
        <span className="relative inline-flex size-2 rounded-full bg-osun" />
      </span>
      {children}
      <span className="flex items-center gap-1 text-adire-mist" aria-hidden="true">
        <FaApple />
        <FaAndroid />
      </span>
    </Badge>
  );
}

/**
 * The first screen, over the interactive 3D cube field (moving the pointer sends waves across it).
 * The text has no entrance animation, so it shows the moment the page arrives, before any
 * JavaScript loads; the indigo background colour is in the HTML and the cubes fade in on top.
 */
export function Hero({ content, mockup }: { content: HeroContent; mockup: MockupContent }) {
  return (
    <section id={content.id} className="relative isolate overflow-hidden text-cream">
      <CubesBackground className="-z-10" />
      {/* Darkens behind the text so it stays readable over bright wave crests. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(16,26,69,0.88),rgba(16,26,69,0.55)_60%,rgba(16,26,69,0.2))] md:bg-[linear-gradient(to_right,rgba(16,26,69,0.92)_0%,rgba(16,26,69,0.7)_45%,rgba(16,26,69,0.15)_100%)]"
      />
      {/* Top padding clears the fixed navbar, which floats over the hero. */}
      <Container className="grid items-center gap-14 pb-20 pt-32 md:grid-cols-[1.1fr_1fr] md:pb-24 md:pt-36">
        <div>
          <LaunchBadge>{content.badge}</LaunchBadge>
          <h1 className="mt-6 text-[44px] font-bold leading-[1.02] tracking-[-0.035em] sm:text-[64px] md:text-[52px] lg:text-[64px]">
            {content.headline.lead}
            <br />
            <span className="text-osun-bright">{content.headline.highlight}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-adire-mist">{content.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={content.primary.href} variant="accent" arrow="forward">
              {content.primary.label}
            </ButtonLink>
            <ButtonLink href={content.secondary.href} variant="ghostInverse">
              {content.secondary.label}
            </ButtonLink>
          </div>
          <p className="mt-4 text-sm text-adire-mist/80">{content.note}</p>
        </div>
        <div className="flex justify-center md:justify-end">
          <Float>
            <CountdownPhone data={mockup} />
          </Float>
        </div>
      </Container>
    </section>
  );
}
