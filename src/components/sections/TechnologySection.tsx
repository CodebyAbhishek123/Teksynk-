"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Server, Smartphone, Workflow } from "lucide-react";
import { TECHNOLOGY_CATEGORIES } from "@/data/technology";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TEKSYNK_EASE } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

const ICON_MAP = {
  Code2,
  Smartphone,
  Workflow,
  Server,
};

export function TechnologySection() {
  const [selectedId, setSelectedId] = useState(TECHNOLOGY_CATEGORIES[0].id);
  const activeCategory =
    TECHNOLOGY_CATEGORIES.find((cat) => cat.id === selectedId) ?? TECHNOLOGY_CATEGORIES[0];

  return (
    <section id="technology" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Technology"
          title="Proven technologies chosen for stability and scale."
          description="We standardize on modern, well-supported engineering stacks so your software remains fast, maintainable, and easy to integrate."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Category selector */}
          <div
            role="tablist"
            aria-label="Technology categories"
            className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {TECHNOLOGY_CATEGORIES.map((category) => {
              const Icon = ICON_MAP[category.icon];
              const active = category.id === selectedId;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(category.id)}
                  className={cn(
                    "group flex items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-200 cursor-pointer",
                    active
                      ? "border-primary/40 bg-secondary shadow-[0_14px_35px_-24px_rgba(37,99,235,0.45)]"
                      : "border-border bg-white hover:border-border-strong hover:bg-secondary/40"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors",
                      active
                        ? "bg-primary text-white"
                        : "bg-primary-soft text-primary group-hover:bg-primary group-hover:text-white"
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-navy">
                      {category.category}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-body">
                      {category.items.map((i) => i.name).join(" · ")}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active category visual panel */}
          <div className="lg:col-span-7">
            <div className="relative h-full overflow-hidden rounded-3xl border border-border bg-navy p-7 text-white sm:p-9">
              <div
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/25 blur-3xl"
                aria-hidden="true"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: TEKSYNK_EASE }}
                  className="relative"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-300">
                    Verified Stack
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                    {activeCategory.category}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                    {activeCategory.summary}
                  </p>

                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    {activeCategory.items.map((item, idx) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: idx * 0.04,
                          ease: TEKSYNK_EASE,
                        }}
                        className="rounded-2xl border border-white/12 bg-white/6 p-4 backdrop-blur-xs"
                      >
                        <p className="font-display text-sm font-bold text-white">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-300">{item.role}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
