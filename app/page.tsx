import { PageShell } from "@/components/layout/PageShell";
import { AppTour } from "@/components/sections/AppTour";
import { CallToAction } from "@/components/sections/CallToAction";
import { Faq } from "@/components/sections/Faq";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { TheName } from "@/components/sections/TheName";
import { home } from "@/content/home";
import { mockup } from "@/content/mockups";

export default function HomePage() {
  return (
    <PageShell darkHero>
      <Hero content={home.hero} mockup={mockup} />
      <HowItWorks content={home.howItWorks} mockup={mockup} />
      <AppTour content={home.appTour} mockup={mockup} />
      <Features content={home.features} mockup={mockup} />
      <TheName content={home.theName} />
      <Faq content={home.faq} />
      <CallToAction content={home.callToAction} />
    </PageShell>
  );
}
