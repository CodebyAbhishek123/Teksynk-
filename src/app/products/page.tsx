import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { CrmDashboardMockup } from "@/components/sections/CrmDashboardMockup";
import { ProductsHeroAnimation } from "@/components/sections/ProductsHeroAnimation";
import { ProductCardsGrid } from "@/components/sections/ProductCardsGrid";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore TEKSYNK's 4 products: Teksynk CRM, Teksynk HRMS, TekChat (WhatsApp Business automation), and TekMeet (digital cards & meeting scheduling).",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product Ecosystem"
        title="Four focused products built for real business workflows."
        description="Explore TEKSYNK's product suite: complete sales automation with Teksynk CRM, people & payroll simplified with Teksynk HRMS, WhatsApp Business automation with TekChat, and simplified scheduling with TekMeet."
        aside={<ProductsHeroAnimation />}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Interactive 4-column product cards */}
          <ProductCardsGrid headingAs="h2" />

          {/* Interactive CRM preview */}
          <div className="mt-20">
            <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Featured Showcase
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                  Inside Teksynk CRM
                </h2>
              </div>
              <p className="text-xs text-muted">
                Switch tabs below to inspect each core module.
              </p>
            </div>
            <CrmDashboardMockup />
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
