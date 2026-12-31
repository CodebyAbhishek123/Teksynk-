import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesBento } from "@/components/sections/ServicesBento";
import { ProductsShowcase } from "@/components/sections/ProductsShowcase";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { TechnologySection } from "@/components/sections/TechnologySection";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "TEKSYNK — Technology that moves your business forward",
  description:
    "We build digital experiences, intelligent software, Teksynk CRM, and connected automation systems that help businesses simplify operations and grow.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesBento />
      <ProductsShowcase />
      <SolutionsSection />
      <IndustriesSection />
      <TechnologySection />
      <ProcessTimeline />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
