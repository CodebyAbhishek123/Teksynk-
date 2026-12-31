"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollParallaxProps {
  children: ReactNode;
  yOffset?: number;
  className?: string;
}

/**
 * GSAP ScrollTrigger subtle vertical parallax wrapper.
 * Strictly isolated from Framer Motion (no Framer props on this node).
 * Automatically respects prefers-reduced-motion and cleans up via gsap.context.
 */
export function ScrollParallax({
  children,
  yOffset = 32,
  className,
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -yOffset * 0.45 },
        {
          y: yOffset * 0.55,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [yOffset]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
