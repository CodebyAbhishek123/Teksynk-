import { ArrowRight, Mail, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/MotionPrimitives";

export function FinalCtaSection() {
  return (
    <section className="bg-white px-5 pb-20 sm:px-8 sm:pb-24 lg:px-10 lg:pb-28">
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <div className="relative overflow-hidden rounded-[2.25rem] bg-navy px-7 py-14 text-white sm:px-12 sm:py-20 lg:px-16">
            <div
              className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-primary/35 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-blue-400/15 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
                  Start a Conversation
                </p>
                <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
                  Let&apos;s build what comes next.
                </h2>
                <p className="mt-5 max-w-xl text-base leading-[1.7] text-slate-300">
                  Whether you need a high-trust corporate website, custom software, Teksynk CRM, or connected workflow automation, our team is ready to map the right path forward.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <ButtonLink href="/contact" variant="primary" size="lg">
                    Start a Project
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                  <ButtonLink
                    href="/products/teksynk-crm"
                    variant="outline"
                    size="lg"
                    className="border-white/20 bg-white/8 text-white hover:bg-white/15 hover:border-white/35"
                  >
                    Explore Teksynk CRM
                  </ButtonLink>
                </div>
              </div>

              <div className="lg:col-span-5 lg:justify-self-end">
                <div className="rounded-3xl border border-white/12 bg-white/6 p-6 backdrop-blur-sm sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
                    Direct Contact
                  </p>
                  <div className="mt-5 space-y-4">
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="flex items-center gap-3 text-sm font-medium text-white transition hover:text-blue-300"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                        <Mail className="h-4 w-4 text-blue-300" aria-hidden="true" />
                      </span>
                      {SITE_CONFIG.email}
                    </a>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="flex items-center gap-3 text-sm font-medium text-white transition hover:text-blue-300"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                        <Phone className="h-4 w-4 text-blue-300" aria-hidden="true" />
                      </span>
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                  <p className="mt-5 border-t border-white/10 pt-4 text-xs text-slate-400">
                    {SITE_CONFIG.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
