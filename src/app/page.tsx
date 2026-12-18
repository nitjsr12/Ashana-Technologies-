import { Hero } from "@/components/home/hero";
import { HomeMotion } from "@/components/motion/home-motion";
import { TrustValue } from "@/components/home/trust-value";
import { ServicesPreview } from "@/components/home/services-preview";
import { FeaturedPortfolio } from "@/components/home/featured-portfolio";
import { WhyAshanaSection } from "@/components/home/why-ashana-section";
import { TechStackSection } from "@/components/home/tech-stack-section";
import { ProcessSection } from "@/components/home/process-section";
import { FreeToolsPreview } from "@/components/home/free-tools-preview";
import { PricingPreview } from "@/components/home/pricing-preview";
import { FaqsSection } from "@/components/home/faqs-section";
import { FinalCta } from "@/components/home/final-cta";

export default function HomePage() {
  return (
    <HomeMotion>
      <Hero />
      <TrustValue />
      <ServicesPreview />
      <FeaturedPortfolio />
      <WhyAshanaSection />
      <TechStackSection />
      <ProcessSection />
      <FreeToolsPreview />
      <PricingPreview />
      <FaqsSection />
      <FinalCta />
    </HomeMotion>
  );
}