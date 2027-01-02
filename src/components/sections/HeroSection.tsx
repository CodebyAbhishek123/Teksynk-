"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { HeroEcosystemVisual } from "@/components/sections/HeroEcosystemVisual";
import { TEKSYNK_EASE } from "@/components/motion/MotionPrimitives";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border/80 bg-white pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
      {/* Subtle architectural background layers */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-65 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_15%,black,transparent_80%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.08),transparent_68%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial left column */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: TEKSYNK_EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-semibold text-navy shadow-xs"
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Software, CRM &amp; Connected Automation
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: TEKSYNK_EASE }}
              className="mt-7 font-display text-[2.5rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-navy sm:text-[3.4rem] lg:text-[3.65rem] xl:text-[4rem]"
            >
              Technology that moves your{" "}
              <span className="text-primary">business forward.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: TEKSYNK_EASE }}
              className="mt-6 max-w-xl text-base leading-[1.72] text-body sm:text-[1.125rem]"
            >
              We build digital experiences, intelligent software and connected business systems that help businesses simplify operations, automate workflows and grow.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: TEKSYNK_EASE }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <ButtonLink href="/solutions" variant="primary" size="lg">
                Explore Our Solutions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline" size="lg">
                Start a Project
              </ButtonLink>
            </motion.div>

            {/* Clean capability bar — no fake vanity metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.36, ease: TEKSYNK_EASE }}
              className="mt-12 grid max-w-lg grid-cols-1 gap-5 border-t border-border pt-7 sm:grid-cols-3 sm:gap-4"
            >
              <div>
                <p className="font-display text-sm font-bold text-navy">Business-First</p>
                <p className="mt-1 text-xs leading-snug text-body">
                  Built around real operational workflows
                </p>
              </div>
              <div>
                <p className="font-display text-sm font-bold text-navy">Connected Stack</p>
                <p className="mt-1 text-xs leading-snug text-body">
                  Web, CRM, APIs &amp; automation aligned
                </p>
              </div>
              <div>
                <p className="font-display text-sm font-bold text-navy">End-to-End</p>
                <p className="mt-1 text-xs leading-snug text-body">
                  From discovery through ongoing support
                </p>
              </div>
            </motion.div>
          </div>

          {/* Abstract 3D-inspired ecosystem visual */}
          <div className="lg:col-span-6 xl:col-span-6">
            <HeroEcosystemVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
