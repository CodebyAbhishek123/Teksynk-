import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  QrCode,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TEKMEET_MODULES } from "@/data/products";
import { StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "TekMeet — Meetings, Made Simple",
  description:
    "TekMeet brings together digital business cards (with custom PVC/NFC options), embedded meeting scheduling, and field lead capture for B2B sales teams.",
};

const ICON_MAP = {
  CreditCard,
  CalendarClock,
  QrCode,
  Users,
};

export default function TekMeetPage() {
  return (
    <>
      <PageHero
        eyebrow="Available Product · Networking"
        title="TekMeet"
        description="Meetings, made simple. An all-in-one digital business card (with custom PVC/NFC options), embedded meeting scheduler, and field lead capture platform built for sales teams."
        actions={
          <>
            <ButtonLink href="https://tekmeet.in" variant="primary" size="lg" external>
              Visit tekmeet.in
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/contact?service=TekMeet+Inquiry" variant="outline" size="lg">
              Talk to Our Team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </>
        }
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="Capabilities"
            title="Modern networking and frictionless booking."
            description="Replace paper cards and back-and-forth scheduling with one fast, mobile-ready identity built for B2B conversations."
          />

          <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-2">
            {TEKMEET_MODULES.map((mod) => {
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
