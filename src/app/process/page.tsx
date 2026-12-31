import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Discover TEKSYNK's seven-step delivery process: Understand, Plan, Design, Develop, Integrate, Launch, and Support.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="How We Work"
        title="A clear, disciplined delivery process."
        description="Great software happens when business understanding and engineering rigor stay aligned from day one. Here is how every TEKSYNK project moves from initial conversation to long-term support."
        actions={
          <ButtonLink href="/contact" variant="primary" size="lg">
            Start With Discovery
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        }
      />

      <ProcessTimeline />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
