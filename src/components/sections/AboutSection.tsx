import Link from "next/link";
import { ArrowRight, Compass, Layers3, ShieldCheck } from "lucide-react";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";

const PILLARS = [
  {
    icon: Compass,
    title: "Understand Before Building",
    description:
      "Every engagement starts with your team's actual workflow, bottlenecks, and goals—never a rigid one-size-fits-all template.",
  },
  {
    icon: Layers3,
    title: "Systems That Talk to Each Other",
    description:
      "We connect websites, Teksynk CRM, messaging channels, and automation layers so data flows once and serves every department.",
  },
  {
    icon: ShieldCheck,
    title: "Built for Long-Term Clarity",
    description:
      "Clean architecture, transparent communication, and dependable post-launch support ensure your technology scales calmly.",
  },
];

export function AboutSection() {
  return (
    <section className="relative bg-secondary/45 py-20 sm:py-24 lg:py-28 border-b border-border/80">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          <FadeIn className="lg:col-span-5">
            <SectionHeader
              eyebrow="About TEKSYNK"
              title="More than technology. A partner in your growth."
            />
            <p className="mt-6 text-base leading-[1.75] text-body">
              Growing businesses rarely suffer from a lack of software—they suffer from disconnected tools, slow manual processes, and vendors who disappear after launch.
            </p>
            <p className="mt-4 text-base leading-[1.75] text-body">
              Based in Silvassa and serving organizations across India, TEKSYNK approaches every website, custom application, CRM implementation, and automation workflow as a practical business investment designed to create clarity and momentum.
            </p>
            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-primary-hover"
              >
                Read our story &amp; approach
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>

          <StaggerGroup className="lg:col-span-7 grid gap-5">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title}>
                  <div className="group flex flex-col gap-4 rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:border-border-strong hover:shadow-[0_20px_50px_-30px_rgba(16,24,40,0.16)] sm:flex-row sm:items-start sm:p-7">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="font-display text-lg font-bold text-navy">
                          {pillar.title}
                        </h3>
                        <span className="font-display text-xs font-semibold text-muted">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-[1.7] text-body sm:text-[0.95rem]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
