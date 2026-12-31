import type { ReactNode } from "react";
import { FadeIn } from "@/components/motion/MotionPrimitives";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  aside?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  aside,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-secondary/50 pt-16 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-primary/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className={aside ? "grid items-center gap-12 lg:grid-cols-12" : "max-w-3xl"}>
          <FadeIn className={aside ? "lg:col-span-7" : ""}>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
              {eyebrow}
            </p>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-navy sm:text-5xl lg:text-[3.5rem]">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-[1.7] text-body sm:text-lg">
              {description}
            </p>
            {actions && <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>}
          </FadeIn>

          {aside && (
            <FadeIn delay={0.12} className="lg:col-span-5">
              {aside}
            </FadeIn>
          )}
        </div>
      </div>
    </section>
  );
}
