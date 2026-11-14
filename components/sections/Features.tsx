import { BookOpen, EyeOff, MessageCircle, Users, type LucideIcon } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";
import { ConversationIllustration } from "@/components/features/ConversationIllustration";
import { PaceIllustration } from "@/components/features/PaceIllustration";
import { SpoilerFreeIllustration } from "@/components/features/SpoilerFreeIllustration";
import { TrackerIllustration } from "@/components/features/TrackerIllustration";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { cn } from "@/lib/utils";
import type { Feature, FeatureIcon, FeaturesContent, MockupContent } from "@/types/content";

// Every key in `FeatureIcon` needs an icon and an illustration, or TypeScript will complain.
const ICONS: Record<FeatureIcon, LucideIcon> = {
  "spoiler-free": EyeOff,
  tracker: BookOpen,
  clubs: Users,
  conversation: MessageCircle,
};

const ILLUSTRATIONS: Record<FeatureIcon, (mockup: MockupContent) => React.ReactNode> = {
  "spoiler-free": () => <SpoilerFreeIllustration />,
  tracker: () => <TrackerIllustration />,
  clubs: (m) => <PaceIllustration readers={m.readers} />,
  conversation: (m) => <ConversationIllustration thoughts={m.thoughts} discussion={m.discussion} />,
};

/** Bento rhythm on wide screens: wide, narrow / narrow, wide. Repeats if more features are added. */
const WIDE = [true, false, false, true];

function BentoCard({ feature, mockup, wide }: { feature: Feature; mockup: MockupContent; wide: boolean }) {
  const Icon = ICONS[feature.icon];
  return (
    <div className="group flex h-full flex-col rounded-3xl border border-line bg-white p-2 transition-shadow duration-300 hover:shadow-[0_20px_40px_-24px_rgba(21,18,46,0.35)]">
      {/* Illustration panel (decorative; the text below says what it shows) */}
      <div aria-hidden="true" className={cn("relative h-56 overflow-hidden rounded-2xl bg-cotton", wide && "md:h-60")}>
        {ILLUSTRATIONS[feature.icon](mockup)}
      </div>
      <div className="px-5 pb-5 pt-5">
        <h3 className="flex items-center gap-2.5 text-lg font-semibold">
          <span className="grid size-8 place-items-center rounded-xl bg-adire-soft text-adire transition-colors dark:text-adire-mist group-hover:bg-adire group-hover:text-cream">
            <Icon className="size-4" aria-hidden="true" />
          </span>
          {feature.title}
        </h3>
        <p className="mt-2 leading-relaxed text-ink-2">{feature.body}</p>
      </div>
    </div>
  );
}

/** "Why Kawe": a bento grid where each feature has its own small looping scene. */
export function Features({ content, mockup }: { content: FeaturesContent; mockup: MockupContent }) {
  return (
    <Container as="section" id={content.id} className="py-20">
      <Reveal>
        <SectionTitle className="max-w-2xl">{content.title}</SectionTitle>
      </Reveal>
      <Stagger className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {content.items.map((f, i) => {
          const wide = WIDE[i % WIDE.length];
          return (
            <StaggerItem key={f.title} className={cn(wide && "md:col-span-2")}>
              <BentoCard feature={f} mockup={mockup} wide={wide} />
            </StaggerItem>
          );
        })}
      </Stagger>
    </Container>
  );
}
