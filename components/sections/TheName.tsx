import { ArrowUpRight } from "lucide-react";
import { AdirePattern } from "@/components/brand/AdirePattern";
import { Mark } from "@/components/brand/Mark";
import { Container } from "@/components/common/Container";
import { Eyebrow } from "@/components/common/Eyebrow";
import { SectionTitle } from "@/components/common/SectionTitle";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { cn } from "@/lib/utils";
import type { GlossaryKey, GlossaryTerm, NamePillarVisual, TheNameContent } from "@/types/content";

const swatches: Record<GlossaryKey, string> = {
  adire: "bg-adire",
  osun: "bg-osun",
};

/** A word that shows a preview card on hover or focus, and links to further reading. */
function Term({ id, label, term }: { id: GlossaryKey; label: string; term: GlossaryTerm }) {
  return (
    <HoverCard>
      <HoverCardTrigger
        href={term.href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-cream underline decoration-osun-bright decoration-dotted decoration-2 underline-offset-4 hover:decoration-solid focus-visible:rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-osun"
      >
        {label}
      </HoverCardTrigger>
      <HoverCardContent side="top" className="w-72 rounded-2xl border border-line bg-cotton p-4 text-night ring-0 shadow-[0_20px_40px_-20px_rgba(21,18,46,0.45)]">
        <div className="flex items-start gap-3">
          <span className={cn("size-10 shrink-0 rounded-xl", swatches[id])} aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold">{term.title}</p>
            <p className="mt-1 text-[13px] leading-relaxed text-ink-2">{term.description}</p>
            <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-adire dark:text-adire-mist">
              {term.linkLabel}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}

/** The small visual above each pillar's heading. */
const VISUALS: Record<NamePillarVisual, React.ReactNode> = {
  phrase: (
    <span lang="yo" className="font-semibold tracking-tight text-cream">
      Kà iwé
    </span>
  ),
  mark: <Mark size={30} tone="adire" />,
  colours: (
    <span className="flex -space-x-1.5">
      <span className="size-7 rounded-full bg-adire-deep ring-2 ring-cream/60" />
      <span className="size-7 rounded-full bg-osun ring-2 ring-adire-deep" />
    </span>
  ),
};

type Pillar = TheNameContent["pillars"][number];

/**
 * One part of the brand story, in the style of Aceternity UI's free "Features Section With Hover
 * Effects" (dark version): on hover a soft wash fades in, the accent bar grows and turns Osun,
 * and the heading nudges right.
 */
function PillarColumn({ pillar, glossary }: { pillar: Pillar; glossary: TheNameContent["glossary"] }) {
  return (
    <div className="group/pillar relative h-full py-10">
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-cream/[0.06] to-transparent opacity-0 transition duration-200 group-hover/pillar:opacity-100" />
      {/* Decorative: the phrase is already in the section title, the mark and colours are described in the text. */}
      <div className="relative z-10 flex h-9 items-center px-8 text-2xl" aria-hidden="true">
        {VISUALS[pillar.visual]}
      </div>
      <h3 className="relative z-10 mt-5 px-8 text-lg font-semibold text-cream">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 my-auto h-6 w-1 rounded-r-full bg-cream/25 transition-all duration-200 group-hover/pillar:h-8 group-hover/pillar:bg-osun"
        />
        <span className="inline-block transition-transform duration-200 group-hover/pillar:translate-x-2 motion-reduce:transition-none">
          {pillar.heading}
        </span>
      </h3>
      <p className="relative z-10 mt-2 px-8 leading-relaxed text-adire-mist">
        {pillar.body.map((piece, i) => {
          if (typeof piece === "string") return piece;
          if ("yo" in piece)
            return (
              <span key={i} lang="yo">
                {piece.yo}
              </span>
            );
          return <Term key={i} id={piece.term} label={piece.label} term={glossary[piece.term]} />;
        })}
      </p>
    </div>
  );
}

export function TheName({ content }: { content: TheNameContent }) {
  return (
    <section id={content.id} className="relative overflow-hidden bg-adire text-cream">
      <AdirePattern className="absolute inset-0 h-full w-full opacity-70" />
      <div className="absolute inset-0 bg-linear-to-r from-adire via-adire/95 to-adire/60" aria-hidden="true" />
      <Container className="relative py-24">
        <Reveal>
          <Eyebrow tone="inverse">{content.eyebrow}</Eyebrow>
          <SectionTitle size="display" className="mt-3">
            “<span lang="yo">{content.title.phrase}</span>.” {content.title.meaning}
          </SectionTitle>
        </Reveal>
        <Stagger className="mt-12 grid border-y border-cream/15 lg:grid-cols-3">
          {content.pillars.map((pillar, i) => (
            <StaggerItem
              key={pillar.heading}
              className={cn(i > 0 && "border-t border-cream/15 lg:border-t-0", i < content.pillars.length - 1 && "lg:border-r lg:border-cream/15")}
            >
              <PillarColumn pillar={pillar} glossary={content.glossary} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
