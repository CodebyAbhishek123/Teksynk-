import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HRMS_PLANNED_MODULES } from "@/data/products";
import { StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Teksynk HRMS — People & Payroll, Simplified",
  description:
    "Teksynk HRMS simplifies people operations with attendance tracking, leave policies, employee self-service, and payroll-readiness workflows.",
};

export default function TeksynkHrmsPage() {
  return (
    <>
      <PageHero
        eyebrow="Available Product · People Operations"
        title="Teksynk HRMS"
        description="People & payroll, simplified. A focused workforce platform bringing clean workflows to attendance tracking, leave policies, employee self-service, and payroll readiness."
        actions={
          <>
            <ButtonLink href="/contact?service=Teksynk+HRMS+Updates" variant="primary" size="lg">
              Request a Walkthrough
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/products" variant="outline" size="lg">
              All Products
            </ButtonLink>
          </>
        }
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="Core Modules"
            title="Designed to simplify everyday people operations."
            description="Teksynk HRMS brings the same practical clarity to HR workflows that Teksynk CRM brings to sales teams."
          />

          <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-2">
            {HRMS_PLANNED_MODULES.map((mod) => (
              <StaggerItem key={mod.title}>
                <article className="h-full rounded-3xl border border-border bg-white p-7 shadow-[0_14px_40px_-28px_rgba(16,24,40,0.14)] sm:p-8">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {mod.status}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-navy">
                    {mod.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.72] text-body">
                    {mod.description}
                  </p>
                  <p className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-xs font-medium text-navy">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                    Built for growing teams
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
