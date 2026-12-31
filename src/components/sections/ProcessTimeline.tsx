"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS } from "@/data/process";
import { SectionHeader } from "@/components/ui/SectionHeader";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * GSAP ScrollTrigger animated 7-step delivery timeline.
 * Strictly separated from Framer Motion (no Framer props inside the GSAP scope).
 */
export function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const lineFill = lineFillRef.current;
    if (!container || !lineFill) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      gsap.set(lineFill, { scaleY: 1 });
      gsap.set(container.querySelectorAll(".process-step-card"), { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineFill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 72%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );

      const cards = gsap.utils.toArray<HTMLElement>(".process-step-card");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      className="border-y border-border bg-secondary/45 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Our Process"
          title="Seven disciplined steps from idea to ongoing support."
          description="Clear structure reduces risk. Every project follows a transparent cadence so you always know what is being built and why."
        />

        <div ref={containerRef} className="relative mt-16 pl-9 sm:pl-14">
          {/* Background track */}
          <div
            className="absolute top-2 bottom-2 left-3.5 w-px bg-border sm:left-5"
            aria-hidden="true"
          />
          {/* GSAP scroll-driven progress line */}
          <div
            ref={lineFillRef}
            className="absolute top-2 bottom-2 left-3.5 w-px origin-top bg-primary sm:left-5"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="process-step-card relative rounded-3xl border border-border bg-white p-6 shadow-[0_12px_36px_-26px_rgba(16,24,40,0.16)] sm:p-8"
              >
                {/* Step node dot */}
                <span
                  className="absolute top-7 -left-[2.05rem] flex h-7 w-7 items-center justify-center rounded-full border-2 border-primary bg-white font-display text-[11px] font-bold text-primary shadow-xs sm:top-8 sm:-left-[3.1rem] sm:h-8 sm:w-8"
                  aria-hidden="true"
                >
                  {item.step}
                </span>

                <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-5">
                    <h3 className="font-display text-2xl font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-primary">
                      {item.tagline}
                    </p>
                  </div>

                  <div className="lg:col-span-7">
                    <p className="text-sm leading-[1.7] text-body sm:text-[0.95rem]">
                      {item.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.deliverables.map((del) => (
                        <span
                          key={del}
                          className="rounded-full border border-border bg-secondary px-3 py-1 text-[11px] font-medium text-navy"
                        >
                          {del}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
