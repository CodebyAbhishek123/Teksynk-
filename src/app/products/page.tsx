import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { CrmDashboardMockup } from "@/components/sections/CrmDashboardMockup";
import { ButtonLink } from "@/components/ui/Button";
import { PRODUCTS_OVERVIEW } from "@/data/products";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore the TEKSYNK product ecosystem featuring Teksynk CRM (available) and Teksynk HRMS (planned roadmap product).",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product Ecosystem"
        title="Focused software built for real business workflows."
        description="Alongside custom client engineering, TEKSYNK develops proprietary software products—starting with Teksynk CRM and transparently sharing our roadmap for Teksynk HRMS."
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-2">
            {PRODUCTS_OVERVIEW.map((product) => {
              const isActive = product.statusTone === "active";
              return (
                <FadeIn key={product.slug}>
                  <article
                    className={cn(
                      "flex h-full flex-col justify-between rounded-[2rem] border p-8 sm:p-10",
                      isActive
                        ? "border-primary/30 bg-white shadow-[0_24px_65px_-34px_rgba(37,99,235,0.25)]"
                        : "border-dashed border-border-strong bg-secondary/50"
                    )}
                  >
                    <div>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold",
                          isActive
                            ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                            : "border border-border bg-white text-body"
                        )}
                      >
                        {isActive ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        ) : (
                          <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        )}
                        {product.status}
                      </span>

                      <h2 className="mt-5 font-display text-3xl font-bold text-navy">
                        {product.name}
                      </h2>
                      <p className="mt-2 text-base font-medium text-primary">
                        {product.tagline}
                      </p>
                      <p className="mt-4 text-sm leading-[1.72] text-body sm:text-[0.95rem]">
                        {product.description}
                      </p>

                      <ul className="mt-6 space-y-2.5">
                        {product.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-sm font-medium text-navy"
                          >
                            <CheckCircle2
                              className={cn(
                                "h-4 w-4 shrink-0",
                                isActive ? "text-primary" : "text-muted"
                              )}
                              aria-hidden="true"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-6 border-t border-border">
                      <ButtonLink
                        href={product.href}
                        variant={isActive ? "primary" : "outline"}
                      >
                        {isActive ? "Explore Teksynk CRM" : "View Planned Roadmap"}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </ButtonLink>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>

          {/* Interactive CRM preview */}
          <div className="mt-16">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Featured Showcase
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                  Inside Teksynk CRM
                </h2>
              </div>
              <a
                href="https://tekmeet.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-body transition hover:text-primary"
              >
                Also explore TekMeet (Digital Cards &amp; Scheduling)
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <CrmDashboardMockup />
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
