import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SOLUTIONS } from "@/data/solutions";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

export function SolutionsSection() {
  return (
    <section id="solutions" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Solutions"
            title="Real business problems. Connected technical solutions."
            description="We don't sell abstract features. Here is how TEKSYNK brings websites, software, CRM, and automation together around everyday operational bottlenecks."
          />
          <Link
            href="/solutions"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy transition hover:text-primary"
          >
            All solutions
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-2">
          {SOLUTIONS.map((item, idx) => (
            <StaggerItem key={item.id}>
              <article className="group flex h-full flex-col justify-between rounded-3xl border border-border bg-white p-7 transition-all duration-300 hover:border-primary/35 hover:shadow-[0_24px_60px_-32px_rgba(37,99,235,0.2)] sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full bg-primary-soft px-3.5 py-1 text-xs font-semibold text-primary">
                      {item.label}
                    </span>
                    <span className="font-display text-xs font-bold text-muted">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold leading-snug text-navy sm:text-[1.4rem]">
                    {item.title}
                  </h3>

                  <div className="mt-5 space-y-4 text-sm leading-[1.68]">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                        Challenge
                      </p>
                      <p className="mt-1 text-body">{item.challenge}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                        Approach
                      </p>
                      <p className="mt-1 text-navy/90">{item.solution}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 border-t border-border pt-5">
                  <div className="flex flex-wrap gap-2">
                    {item.systems.map((sys) => (
                      <span
                        key={sys}
                        className="rounded-full border border-border bg-secondary px-3 py-1 text-[11px] font-medium text-navy"
                      >
                        {sys}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 flex items-start gap-2 text-xs font-medium text-body">
                    <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                    {item.impact}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
