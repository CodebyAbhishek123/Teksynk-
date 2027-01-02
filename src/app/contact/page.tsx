import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactHeroAnimation } from "@/components/sections/ContactHeroAnimation";
import { SITE_CONFIG } from "@/data/site";
import { SERVICE_OPTIONS, type ContactFormValues } from "@/lib/validation";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a conversation with TEKSYNK. Contact our team in Silvassa by email, phone, WhatsApp, or project inquiry form.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const requestedService = params.service as ContactFormValues["service"] | undefined;
  const defaultService =
    requestedService && SERVICE_OPTIONS.includes(requestedService)
      ? requestedService
      : "General Inquiry";

  return (
    <>
      <PageHero
        eyebrow="Contact TEKSYNK"
        title="Let's talk about what your business needs next."
        description="Whether you are planning a new website, custom software, a Teksynk CRM rollout, or workflow automation, reach out and our team will respond during business hours."
        aside={<ContactHeroAnimation />}
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Verified company contact details */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-3xl border border-border bg-secondary/55 p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Direct Channels
                </p>
                <div className="mt-6 space-y-5 text-sm">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-start gap-3.5 group"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-border text-primary transition group-hover:bg-primary group-hover:text-white">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-muted">Email</p>
                      <p className="mt-0.5 font-semibold text-navy group-hover:text-primary transition">
                        {SITE_CONFIG.email}
                      </p>
                    </div>
                  </a>

                  <a href={SITE_CONFIG.phoneHref} className="flex items-start gap-3.5 group">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-border text-primary transition group-hover:bg-primary group-hover:text-white">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-muted">Phone</p>
                      <p className="mt-0.5 font-semibold text-navy group-hover:text-primary transition">
                        {SITE_CONFIG.phone}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-border text-primary">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-muted">Office Address</p>
                      <p className="mt-0.5 font-medium leading-relaxed text-navy">
                        {SITE_CONFIG.address.formatted}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-border text-primary">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-muted">Business Hours</p>
                      <p className="mt-0.5 font-medium text-navy">{SITE_CONFIG.hours}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 border-t border-border pt-6">
                  <a
                    href={SITE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold text-navy transition hover:border-primary/40 hover:text-primary"
                  >
                    Message on WhatsApp
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>

            {/* Validated contact form */}
            <div className="lg:col-span-8">
              <ContactForm defaultService={defaultService} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
