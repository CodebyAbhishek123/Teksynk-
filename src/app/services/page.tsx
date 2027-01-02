import type { Metadata } from "next";
import {
  ArrowRight,
  Cable,
  CheckCircle2,
  Globe,
  Layers,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ServicesHeroAnimation } from "@/components/sections/ServicesHeroAnimation";
import { ButtonLink } from "@/components/ui/Button";
import { SERVICES } from "@/data/services";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore TEKSYNK services: website development, e-commerce, custom software, software customization, CRM solutions, business automation, integrations, and AI solutions.",
};

const ICON_MAP = {
  Globe,
  ShoppingBag,
  Layers,
  SlidersHorizontal,
  Users,
  Workflow,
  Cable,
  Sparkles,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Digital capabilities engineered around your business."
        description="Every engagement can stand alone or connect cleanly with your existing systems—giving you one dependable partner across web, software, CRM, automation, and AI integrations."
        actions={
          <ButtonLink href="/contact" variant="primary">
            Discuss Your Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        }
        aside={<ServicesHeroAnimation />}
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Quick jump pills */}
          <div className="mb-12 flex flex-wrap gap-2">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="rounded-full border border-border bg-secondary/70 px-4 py-2 text-xs font-semibold text-navy transition hover:border-primary/40 hover:bg-white hover:text-primary"
              >
                {service.number} · {service.title}
              </a>
            ))}
          </div>

          <div className="space-y-8">
            {SERVICES.map((service, idx) => {
              const Icon = ICON_MAP[service.icon];
              const isDark = service.accentTheme === "navy";

              return (
                <FadeIn key={service.id} delay={Math.min(idx * 0.03, 0.15)}>
                  <article
                    id={service.id}
                    className={cn(
                      "scroll-mt-28 rounded-[2rem] border p-7 sm:p-10 lg:p-12",
                      isDark
                        ? "border-navy bg-navy text-white"
                        : "border-border bg-white text-navy shadow-[0_18px_50px_-34px_rgba(16,24,40,0.14)]"
                    )}
                  >
                    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                      <div className="lg:col-span-6">
                        <div className="flex items-center gap-3">
                          <div
                            className={cn(
                              "flex h-12 w-12 items-center justify-center rounded-2xl",
                              isDark
                                ? "bg-white/10 text-blue-300"
                                : "bg-primary-soft text-primary"
                            )}
                          >
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <span
                            className={cn(
                              "font-display text-xs font-bold uppercase tracking-[0.16em]",
                              isDark ? "text-blue-300" : "text-primary"
                            )}
                          >
                            Service {service.number}
                          </span>
                        </div>

                        <h2
                          className={cn(
                            "mt-6 font-display text-3xl font-bold tracking-[-0.025em]",
                            isDark ? "text-white" : "text-navy"
                          )}
                        >
                          {service.title}
                        </h2>
                        <p
                          className={cn(
                            "mt-3 text-base leading-[1.72]",
                            isDark ? "text-slate-300" : "text-body"
                          )}
                        >
                          {service.description}
                        </p>

                        <p
                          className={cn(
                            "mt-6 rounded-2xl border px-4 py-3 text-sm font-medium",
                            isDark
                              ? "border-white/12 bg-white/6 text-blue-100"
                              : "border-border bg-secondary text-navy"
                          )}
                        >
                          <strong className="font-semibold">Outcome:</strong> {service.outcome}
                        </p>
                      </div>

                      <div className="lg:col-span-6 lg:pl-8">
                        <h3
                          className={cn(
                            "font-display text-xs font-bold uppercase tracking-[0.14em]",
                            isDark ? "text-slate-400" : "text-muted"
                          )}
                        >
                          Key Deliverables
                        </h3>
                        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                          {service.highlights.map((item) => (
                            <li
                              key={item}
                              className={cn(
                                "flex items-start gap-2.5 rounded-2xl border p-4 text-sm",
                                isDark
                                  ? "border-white/10 bg-white/5 text-slate-200"
                                  : "border-border bg-secondary/50 text-navy"
                              )}
                            >
                              <CheckCircle2
                                className={cn(
                                  "mt-0.5 h-4 w-4 shrink-0",
                                  isDark ? "text-blue-400" : "text-primary"
                                )}
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-7">
                          <ButtonLink
                            href={`/contact?service=${encodeURIComponent(service.title)}`}
                            variant={isDark ? "primary" : "navy"}
                          >
                            Inquire About {service.shortTitle}
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </ButtonLink>
                        </div>
                      </div>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
