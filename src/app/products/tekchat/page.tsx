import type { Metadata } from "next";
import {
  ArrowRight,
  Bot,
  CheckCheck,
  CheckCircle2,
  Megaphone,
  Plug,
} from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TEKCHAT_MODULES } from "@/data/products";
import { StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "TekChat — WhatsApp Business Automation",
  description:
    "TekChat powers WhatsApp Business automation with structured campaigns, automated bots, delivery tracking, and CRM workflow integrations.",
};

const ICON_MAP = {
  Megaphone,
  Bot,
  CheckCheck,
  Plug,
};

export default function TekChatPage() {
  return (
    <>
      <PageHero
        eyebrow="Available Product · Messaging"
        title="TekChat"
        description="WhatsApp Business automation built for responsive customer communication—combining broadcast campaigns, automated reply bots, delivery tracking, and direct CRM workflows."
        actions={
          <>
            <ButtonLink href="/contact?service=TekChat+Inquiry" variant="primary" size="lg">
              Request TekChat Access
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/products" variant="outline" size="lg">
              All Products
            </ButtonLink>
          </>
        }
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="Capabilities"
            title="Turn WhatsApp into a structured business channel."
            description="Reach customers faster, automate routine replies, and keep every update connected to your sales and operations tools."
          />

          <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-2">
            {TEKCHAT_MODULES.map((mod) => {
              const Icon = ICON_MAP[mod.icon];
              return (
                <StaggerItem key={mod.title}>
                  <article className="flex h-full flex-col rounded-3xl border border-border bg-white p-8 shadow-[0_14px_40px_-28px_rgba(16,24,40,0.14)]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="mt-5 font-display text-2xl font-bold text-navy">
                      {mod.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-[1.7] text-body">
                      {mod.description}
                    </p>
                    <ul className="mt-6 space-y-2 border-t border-border pt-4">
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
