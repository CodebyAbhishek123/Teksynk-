import type { Metadata } from "next";
import { ArrowRight, Compass, Cpu, Handshake, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { TechnologySection } from "@/components/sections/TechnologySection";
import { ButtonLink } from "@/components/ui/Button";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about TEKSYNK—a business-first technology company in Silvassa building websites, custom software, Teksynk CRM, and connected automation systems.",
};

const VALUES = [
  {
    icon: Compass,
    title: "Business Clarity First",
    description:
      "We map operations before writing code. Technology only creates value when it removes friction for the people using it daily.",
  },
  {
    icon: Cpu,
    title: "Connected Engineering",
    description:
      "Websites, CRMs, APIs, WhatsApp workflows, and custom tools should work together cleanly instead of creating isolated data silos.",
  },
  {
    icon: ShieldCheck,
    title: "Honest Delivery",
    description:
      "We communicate realistic timelines, distinguish live capabilities from planned roadmap items, and avoid empty buzzwords.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnership",
    description:
      "Launching a platform is step one. We stay available to refine, integrate, and support your systems as your business evolves.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About TEKSYNK"
        title="More than technology. A partner in your growth."
        description="Based in Silvassa and serving businesses across India, TEKSYNK builds dependable digital experiences, custom software, CRM platforms, and connected automation tailored to real operational needs."
        actions={
          <>
            <ButtonLink href="/services" variant="primary">
              Explore Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Get in Touch
            </ButtonLink>
          </>
        }
        aside={
          <div className="rounded-3xl border border-border bg-white p-7 shadow-[0_24px_60px_-34px_rgba(16,24,40,0.16)]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Company Snapshot
            </p>
            <dl className="mt-5 space-y-4 text-sm">
              <div className="border-b border-border pb-3">
                <dt className="text-muted text-xs">Headquarters</dt>
                <dd className="mt-1 font-semibold text-navy">
                  {SITE_CONFIG.address.city}, {SITE_CONFIG.address.region}, {SITE_CONFIG.address.country}
                </dd>
              </div>
              <div className="border-b border-border pb-3">
                <dt className="text-muted text-xs">Core Focus</dt>
                <dd className="mt-1 font-semibold text-navy">
                  Websites, Custom Software, CRM, Automation &amp; AI Integrations
                </dd>
              </div>
              <div className="border-b border-border pb-3">
                <dt className="text-muted text-xs">Featured Product</dt>
                <dd className="mt-1 font-semibold text-navy">
                  Teksynk CRM (Available) · Teksynk HRMS (Planned)
                </dd>
              </div>
              <div>
                <dt className="text-muted text-xs">Direct Email</dt>
                <dd className="mt-1 font-semibold text-primary">
                  <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
                </dd>
              </div>
            </dl>
          </div>
        }
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Our Philosophy
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-navy sm:text-4xl">
                Built around how real teams work.
              </h2>
            </FadeIn>
            <FadeIn delay={0.1} className="lg:col-span-7 space-y-5 text-base leading-[1.75] text-body">
              <p>
                Too many organizations juggle disconnected spreadsheets, slow legacy portals, and chat threads that bury critical customer details. At TEKSYNK, we bridge the gap between strategy and execution—designing digital infrastructure that makes everyday operations simpler and more predictable.
              </p>
              <p>
                Whether we are creating a corporate website, tailoring an e-commerce checkout flow, implementing Teksynk CRM, or automating recurring handoffs with n8n and REST APIs, our goal stays the same: dependable systems your team actually enjoys using.
              </p>
            </FadeIn>
          </div>

          <StaggerGroup className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <StaggerItem key={val.title}>
                  <div className="h-full rounded-3xl border border-border bg-secondary/40 p-6 transition hover:bg-white hover:border-border-strong hover:shadow-[0_20px_50px_-32px_rgba(16,24,40,0.16)]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary border border-border">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-navy">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">
                      {val.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      <TechnologySection />
      <FinalCtaSection />
    </>
  );
}
