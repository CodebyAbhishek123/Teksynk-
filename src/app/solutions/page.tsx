import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Solutions & Industries",
  description:
    "See how TEKSYNK solves real operational challenges across sales operations, workflow automation, digital commerce, and custom internal systems.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Connected systems built around real business use cases."
        description="Every business has bottlenecks that slow teams down. Explore how TEKSYNK combines websites, custom software, Teksynk CRM, APIs, and automation to turn scattered processes into clear workflows."
        actions={
          <ButtonLink href="/contact" variant="primary" size="lg">
            Start a Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        }
      />

      <SolutionsSection />
      <IndustriesSection />
      <FinalCtaSection />
    </>
  );
}
