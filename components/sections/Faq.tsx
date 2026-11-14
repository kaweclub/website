import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Eyebrow } from "@/components/common/Eyebrow";
import { SectionTitle } from "@/components/common/SectionTitle";
import { Reveal } from "@/components/motion/Reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { FaqContent } from "@/types/content";

/** FAQ structured data, so search engines can show the answers directly in results. */
function FaqSchema({ items }: { items: FaqContent["items"] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  return (
    <script
      type="application/ld+json"
      // The content is our own static text; escaping "<" keeps it from closing the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}

export function Faq({ content }: { content: FaqContent }) {
  return (
    <section id={content.id} className="border-y border-line bg-white">
      <Container className="grid gap-10 py-20 md:grid-cols-[1fr_1.5fr] md:gap-16">
        <FaqSchema items={content.items} />
        <Reveal>
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <SectionTitle className="mt-3">{content.title}</SectionTitle>
          <p className="mt-4 max-w-sm text-lg leading-relaxed text-ink-2">{content.intro}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion className="rounded-3xl border border-line bg-cotton px-6 sm:px-8">
            {content.items.map((item) => (
              <AccordionItem key={item.question} value={item.question} className="border-line">
                <AccordionTrigger className="min-h-14 items-center py-5 text-base font-semibold hover:text-adire hover:no-underline dark:hover:text-adire-mist **:data-[slot=accordion-trigger-icon]:size-5">
                  {item.question}
                </AccordionTrigger>
                {/* hiddenUntilFound keeps answers in the page for search engines and the browser's find-in-page. */}
                <AccordionContent hiddenUntilFound className="pb-5 text-[15px] leading-relaxed text-ink-2">
                  <p>{item.answer}</p>
                  {item.link && (
                    <a
                      href={item.link.href}
                      {...(/^https?:\/\//.test(item.link.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="mt-1 inline-flex min-h-11 items-center gap-1 font-semibold text-adire no-underline! dark:text-adire-mist hover:underline!"
                    >
                      {item.link.label}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </a>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </Container>
    </section>
  );
}
