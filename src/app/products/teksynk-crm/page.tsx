import type { Metadata } from "next";
import {
  ArrowRight,
  BarChart3,
  BellRing,
  CheckCircle2,
  Kanban,
  MessageSquare,
  Plug,
  UserPlus,
} from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { CrmDashboardMockup } from "@/components/sections/CrmDashboardMockup";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CRM_MODULES } from "@/data/products";
import { StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Teksynk CRM",
  description:
    "Teksynk CRM helps growing teams manage leads, sales pipelines, communication, follow-ups, reports, and integrations in one clear workspace.",
};

const ICON_MAP = {
  UserPlus,
  Kanban,
  MessageSquare,
  BellRing,
  BarChart3,
  Plug,
};

export default function TeksynkCrmPage() {
  return (
    <>
      <PageHero
        eyebrow="Featured Product · Available"
        title="Teksynk CRM"
        description="A practical, focused CRM platform designed to bring structure to lead management, sales pipelines, customer communication, follow-ups, reporting, and integrations."
        actions={
          <>
            <ButtonLink href="/contact?service=Teksynk+CRM+Demo" variant="primary" size="lg">
              Request a Walkthrough
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/products" variant="outline" size="lg">
              All Products
            </ButtonLink>
          </>
        }
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Product Preview
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                Interactive module walkthrough
              </h2>
            </div>
            <p className="text-xs text-muted">
              Switch tabs below to inspect each core module.
            </p>
          </div>
          <CrmDashboardMockup />
        </div>
      </section>

      <section className="border-t border-border bg-secondary/45 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="Core Modules"
            title="Everything your sales team needs—without the clutter."
            description="Every module in Teksynk CRM is built to keep leads moving forward and give leadership clear visibility."
          />

          <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CRM_MODULES.map((mod) => {
              const Icon = ICON_MAP[mod.icon];
              return (
                <StaggerItem key={mod.id}>
                  <article className="flex h-full flex-col rounded-3xl border border-border bg-white p-7 shadow-[0_14px_40px_-28px_rgba(16,24,40,0.14)]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-navy">
                      {mod.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.7] text-body">
                      {mod.description}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-border pt-4">
                      {mod.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2 text-xs font-medium text-navy"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
