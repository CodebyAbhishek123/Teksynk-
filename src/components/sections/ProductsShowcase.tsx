import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { CRM_MODULES } from "@/data/products";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import { CrmDashboardMockup } from "@/components/sections/CrmDashboardMockup";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { ScrollParallax } from "@/components/motion/ScrollReveal";

export function ProductsShowcase() {
  return (
    <section
      id="products"
      className="relative overflow-hidden border-y border-border bg-secondary/50 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Our Products"
            title="Purpose-built software from the TEKSYNK ecosystem."
            description="Teksynk CRM is ready to help growing sales teams organize every lead and follow-up. Alongside it, we are thoughtfully planning Teksynk HRMS."
          />
          <Link
            href="/products"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy transition hover:text-primary"
          >
            View product suite
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Featured Product: Teksynk CRM */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <FadeIn className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Featured Product · Available
            </span>
            <h3 className="mt-5 font-display text-3xl font-bold tracking-[-0.025em] text-navy sm:text-4xl">
              Teksynk CRM
            </h3>
            <p className="mt-4 text-base leading-[1.7] text-body">
              A focused customer relationship platform designed for real sales teams—keeping lead capture, pipeline visibility, communication, follow-ups, reporting, and integrations cleanly under one roof.
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {CRM_MODULES.map((mod) => (
                <li
                  key={mod.id}
                  className="flex items-center gap-2 text-sm font-medium text-navy"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {mod.title}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/products/teksynk-crm" variant="primary">
                Explore Teksynk CRM
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/contact?service=Teksynk+CRM+Demo" variant="outline">
                Request a Demo
              </ButtonLink>
            </div>
          </FadeIn>

          <div className="lg:col-span-7">
            <ScrollParallax yOffset={22}>
              <CrmDashboardMockup />
            </ScrollParallax>
          </div>
        </div>

        {/* Secondary Product: Teksynk HRMS (Planned — honestly presented) */}
        <FadeIn className="mt-12">
          <div className="rounded-3xl border border-dashed border-border-strong bg-white p-7 sm:p-9">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold text-body">
                  <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Planned Product · Roadmap
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-navy">
                  Teksynk HRMS
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-body sm:text-[0.95rem]">
                  Currently in planning—Teksynk HRMS is envisioned as a clean people-operations platform focused on attendance visibility, leave workflows, employee self-service, and payroll readiness.
                </p>
              </div>
              <div className="shrink-0">
                <ButtonLink href="/products/teksynk-hrms" variant="outline">
                  View Planned Roadmap
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
