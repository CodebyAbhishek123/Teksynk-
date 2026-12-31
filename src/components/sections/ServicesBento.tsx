"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Cable,
  Globe,
  Layers,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import { motion } from "framer-motion";
import { SERVICES, type ServiceItem } from "@/data/services";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TEKSYNK_EASE } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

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

function ServiceCardVisual({ service }: { service: ServiceItem }) {
  switch (service.id) {
    case "website-development":
      return (
        <div className="mt-6 rounded-xl border border-border bg-secondary/80 p-3">
          <div className="flex items-center gap-1.5 border-b border-border/80 pb-2">
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-primary/60" />
            <span className="ml-2 h-2 w-24 rounded-full bg-slate-200" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="col-span-2 space-y-2">
              <div className="h-3 w-4/5 rounded bg-navy/15" />
              <div className="h-2 w-full rounded bg-slate-200" />
              <div className="h-2 w-2/3 rounded bg-slate-200" />
              <div className="mt-2 h-5 w-20 rounded-full bg-primary" />
            </div>
            <div className="rounded-lg bg-gradient-to-br from-blue-100 to-blue-50 border border-blue-200/60" />
          </div>
        </div>
      );
    case "custom-software":
      return (
        <div className="mt-6 space-y-2.5 rounded-xl border border-white/10 bg-white/5 p-3.5">
          {["Role-Based Portal", "REST API Layer", "Database Schema"].map((item, i) => (
            <div
              key={item}
              className="flex items-center justify-between rounded-lg bg-white/8 px-3 py-2 text-xs"
            >
              <span className="text-slate-200">{item}</span>
              <span className={cn("h-1.5 w-1.5 rounded-full", i === 0 ? "bg-emerald-400" : "bg-blue-400")} />
            </div>
          ))}
        </div>
      );
    case "ai-solutions":
      return (
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {["Inquiry Routing", "Smart Drafting", "Workflow Summaries", "Human Review"].map(
            (chip) => (
              <span
                key={chip}
                className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-blue-100"
              >
                {chip}
              </span>
            )
          )}
        </div>
      );
    default:
      return null;
  }
}

export function ServicesBento() {
  return (
    <section id="services" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Our Services"
            title="Capabilities designed to work together."
            description="From high-trust websites to custom software, CRM deployment, and practical AI automation—every service integrates into one cohesive ecosystem."
          />
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy transition hover:text-primary"
          >
            View all services
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon];
            const isDark = service.accentTheme === "navy";
            const isWide = service.bentoSpan === "wide";
            const isTall = service.bentoSpan === "tall";

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.52,
                  delay: Math.min(index * 0.05, 0.3),
                  ease: TEKSYNK_EASE,
                }}
                whileHover={{ y: -4 }}
                className={cn(
                  "group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-shadow duration-300 sm:p-7",
                  isDark
                    ? "border-navy bg-navy text-white hover:shadow-[0_28px_60px_-28px_rgba(16,24,40,0.45)]"
                    : "border-border bg-white text-navy hover:border-primary/35 hover:shadow-[0_24px_55px_-30px_rgba(37,99,235,0.22)]",
                  service.accentTheme === "sky" && "bg-gradient-to-br from-white to-secondary",
                  isWide && "md:col-span-2",
                  isTall && "lg:row-span-2"
                )}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={cn(
                        "flex h-11 w-11 items-center justify-center rounded-2xl transition-colors",
                        isDark
                          ? "bg-white/10 text-blue-300 group-hover:bg-primary group-hover:text-white"
                          : "bg-primary-soft text-primary group-hover:bg-primary group-hover:text-white"
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span
                      className={cn(
                        "font-display text-xs font-semibold tracking-wider",
                        isDark ? "text-slate-400" : "text-muted"
                      )}
                    >
                      {service.number}
                    </span>
                  </div>

                  <h3
                    className={cn(
                      "mt-6 font-display text-xl font-bold tracking-[-0.02em]",
                      isDark ? "text-white" : "text-navy"
                    )}
                  >
                    {service.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-2.5 text-sm leading-[1.68]",
                      isDark ? "text-slate-300" : "text-body"
                    )}
                  >
                    {service.tagline}
                  </p>

                  <ServiceCardVisual service={service} />
                </div>

                <div className="mt-7 flex items-center justify-between border-t pt-4 border-current/10">
                  <Link
                    href={`/services#${service.id}`}
                    className={cn(
                      "inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] transition-colors",
                      isDark
                        ? "text-blue-300 hover:text-white"
                        : "text-primary hover:text-navy"
                    )}
                  >
                    Explore service
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
