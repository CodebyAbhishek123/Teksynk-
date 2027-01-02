"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarClock,
  MessageCircle,
  UserCog,
  Users,
} from "lucide-react";
import { PRODUCTS_OVERVIEW } from "@/data/products";
import { TEKSYNK_EASE } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

const ICON_MAP = {
  Users,
  UserCog,
  MessageCircle,
  CalendarClock,
};

export function ProductsHeroAnimation() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PRODUCTS_OVERVIEW.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [paused]);

  const activeProduct = PRODUCTS_OVERVIEW[activeIndex];

  return (
    <div
      className="relative mx-auto w-full max-w-[480px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Subtle radial glow */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle_at_50%_40%,rgba(37,99,235,0.16),transparent_68%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-[2rem] border border-border bg-white/95 shadow-[0_28px_75px_-34px_rgba(16,24,40,0.2)] backdrop-blur-sm">
        {/* Top chrome */}
        <div className="flex items-center justify-between border-b border-border bg-secondary/60 px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
            <span className="font-display text-xs font-bold tracking-wide text-navy">
              TEKSYNK Product Suite
            </span>
          </div>
          <span className="text-[11px] font-medium text-muted">
            0{activeIndex + 1} / 04
          </span>
        </div>

        {/* 2x2 connected product tiles */}
        <div className="relative bg-gradient-to-br from-white via-[#F7FAFF] to-[#EEF4FF] p-5 sm:p-6">
          {/* Subtle decorative center pulse ring */}
          <motion.div
            animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0.15, 0.45] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute top-1/2 left-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/30 bg-primary/10"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-2 gap-3.5">
            {PRODUCTS_OVERVIEW.map((product, idx) => {
              const Icon = ICON_MAP[product.icon];
              const isActive = idx === activeIndex;

              return (
                <motion.button
                  key={product.slug}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{
                    opacity: 1,
                    y: isActive ? -3 : 0,
                    scale: isActive ? 1.02 : 1,
                  }}
                  transition={{
                    duration: 0.3,
                    delay: idx * 0.04,
                    ease: TEKSYNK_EASE,
                  }}
                  className={cn(
                    "group flex flex-col items-start rounded-2xl border p-4 text-left transition-colors cursor-pointer sm:p-5",
                    isActive
                      ? "border-primary bg-navy text-white shadow-[0_18px_40px_-20px_rgba(16,24,40,0.45)]"
                      : "border-border bg-white/95 text-navy shadow-xs hover:border-primary/40"
                  )}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-xl transition-colors",
                        isActive
                          ? "bg-primary text-white"
                          : "bg-primary-soft text-primary group-hover:bg-primary group-hover:text-white"
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        isActive ? "bg-emerald-400" : "bg-emerald-500/70"
                      )}
                      aria-hidden="true"
                    />
                  </div>

                  <p
                    className={cn(
                      "mt-4 font-display text-sm font-bold sm:text-base",
                      isActive ? "text-white" : "text-navy"
                    )}
                  >
                    {product.name}
                  </p>
                  <p
                    className={cn(
                      "mt-1 text-[11px] leading-snug",
                      isActive ? "text-slate-300" : "text-body"
                    )}
                  >
                    {product.tagline}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Live spotlight footer */}
        <div className="border-t border-border bg-white px-5 py-4 sm:px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: TEKSYNK_EASE }}
              className="flex items-start justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                  {activeProduct.name} · Available
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-body">
                  {activeProduct.description}
                </p>
              </div>
              <Link
                href={activeProduct.href}
                aria-label={`Open ${activeProduct.name}`}
                className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-navy transition hover:border-primary hover:bg-primary hover:text-white"
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
