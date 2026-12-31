import type { Metadata } from "next";
import { ArrowRight, Clock, Info } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HRMS_PLANNED_MODULES } from "@/data/products";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Teksynk HRMS (Planned Product)",
  description:
    "Teksynk HRMS is a planned product in the TEKSYNK roadmap focused on attendance, leave policies, employee self-service, and payroll-readiness workflows.",
};

export default function TeksynkHrmsPage() {
  return (
    <>
      <PageHero
        eyebrow="Planned Product · Roadmap"
        title="Teksynk HRMS"
        description="Teksynk HRMS is currently in planning—not yet launched. We are sharing our directional vision transparently so interested businesses can follow progress or share early requirements."
        actions={
          <>
            <ButtonLink href="/contact?service=Teksynk+HRMS+Updates" variant="primary" size="lg">
              Register Interest for Updates
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/products/teksynk-crm" variant="outline" size="lg">
              Explore Teksynk CRM (Available)
            </ButtonLink>
          </>
        }
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeIn>
            <div className="mb-14 flex items-start gap-4 rounded-3xl border border-blue-200 bg-primary-soft/60 p-6 sm:p-8">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="text-sm leading-relaxed text-navy">
                <p className="font-display font-bold">
                  Transparency Note: Planned Roadmap Item
                </p>
                <p className="mt-1 text-body">
                  The modules outlined below represent our planned product direction for Teksynk HRMS. Final scope, feature availability, and release timelines are subject to change as development progresses.
                </p>
              </div>
            </div>
          </FadeIn>

          <SectionHeader
            eyebrow="Planned Vision"
            title="Designed to simplify everyday people operations."
            description="Our goal for Teksynk HRMS is to bring the same practical clarity to HR workflows that Teksynk CRM brings to sales teams."
          />

          <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-2">
            {HRMS_PLANNED_MODULES.map((mod) => (
              <StaggerItem key={mod.title}>
                <article className="h-full rounded-3xl border border-dashed border-border-strong bg-secondary/45 p-7 sm:p-8">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1 text-xs font-semibold text-body">
                    <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    {mod.status}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-navy">
                    {mod.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.72] text-body">
                    {mod.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
