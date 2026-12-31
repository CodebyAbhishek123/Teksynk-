"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQS } from "@/data/faqs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TEKSYNK_EASE } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="FAQ"
          title="Answers to common questions."
          description="Straightforward information about how we work, what is currently live, and how we support long-term growth."
          align="center"
        />

        <div className="mt-12 divide-y divide-border rounded-3xl border border-border bg-white overflow-hidden">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-trigger-${idx}`;

            return (
              <div key={item.question}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition-colors hover:bg-secondary/50 sm:px-8 sm:py-6 cursor-pointer"
                  >
                    <span className="font-display text-base font-bold text-navy sm:text-lg">
                      {item.question}
                    </span>
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-navy transition-all duration-200",
                        isOpen && "rotate-45 border-primary bg-primary text-white"
                      )}
                      aria-hidden="true"
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: TEKSYNK_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-[1.72] text-body sm:px-8 sm:pb-7 sm:text-[0.95rem]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
