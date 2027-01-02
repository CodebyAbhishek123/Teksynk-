"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  Cable,
  Globe,
  Layers,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { TEKSYNK_EASE } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

const ICON_MAP = {
  Globe,
  ShoppingBag,
  Layers,
  SlidersHorizontal,
  Users,
  Workflow,
  Cable,
  Sparkles,
};

/**
 * Balanced orbital positions (percentage coordinates inside a 100x100 stage)
 * for all 8 TEKSYNK services around the central hub at (50, 46).
 */
const NODE_POSITIONS = [
  { x: 50, y: 12 }, // 01 Website Development (top)
  { x: 78, y: 26 }, // 02 E-commerce (top-right)
  { x: 80, y: 50 }, // 03 Custom Software (right)
  { x: 75, y: 74 }, // 04 Software Customization (bottom-right)
  { x: 50, y: 85 }, // 05 CRM Solutions (bottom)
  { x: 25, y: 74 }, // 06 Business Automation (bottom-left)
  { x: 20, y: 50 }, // 07 Integrations (left)
  { x: 22, y: 26 }, // 08 AI Solutions (top-left)
] as const;

const HUB = { x: 50, y: 46 } as const;

export function ServicesHeroAnimation() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SERVICES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [paused]);

  const activeService = SERVICES[activeIndex];
  const ActiveIcon = ICON_MAP[activeService.icon];

  return (
    <div
      className="relative mx-auto w-full max-w-[500px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Subtle radial glow behind card */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle_at_50%_40%,rgba(37,99,235,0.16),transparent_68%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-[2rem] border border-border bg-white/95 shadow-[0_28px_75px_-34px_rgba(16,24,40,0.2)] backdrop-blur-sm">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-border bg-secondary/60 px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
            <span className="font-display text-xs font-bold tracking-wide text-navy">
              Connected Service Suite
            </span>
          </div>
          <span className="text-[11px] font-medium text-muted">
            {activeService.number} / 08
          </span>
        </div>

        {/* Interactive orbital constellation stage */}
        <div className="relative aspect-[5/4] w-full bg-gradient-to-br from-white via-[#F7FAFF] to-[#EEF4FF]">
          <div
            className="pointer-events-none absolute inset-0 bg-dot-subtle opacity-60 [mask-image:radial-gradient(circle_at_50%_48%,black_32%,transparent_88%)]"
            aria-hidden="true"
          />

          {/* SVG rings and connector lines */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            {/* Outer subtle guide ring */}
            <circle
              cx={HUB.x}
              cy={HUB.y}
              r="34"
              fill="none"
              stroke="#CBD5E1"
              strokeOpacity="0.55"
              strokeWidth="0.35"
              strokeDasharray="1.6 1.8"
            />
            {/* Inner subtle ring */}
            <circle
              cx={HUB.x}
              cy={HUB.y}
              r="18"
              fill="none"
              stroke="#2563EB"
              strokeOpacity="0.16"
              strokeWidth="0.35"
            />

            {/* Lines from hub to each service node */}
            {NODE_POSITIONS.map((pos, idx) => {
              const isActive = idx === activeIndex;
              return (
                <g key={SERVICES[idx].id}>
                  <line
                    x1={HUB.x}
                    y1={HUB.y}
                    x2={pos.x}
                    y2={pos.y}
                    stroke={isActive ? "#2563EB" : "#CBD5E1"}
                    strokeOpacity={isActive ? 0.9 : 0.6}
                    strokeWidth={isActive ? 0.75 : 0.35}
                    className="transition-all duration-300"
                  />
                  {isActive && (
                    <motion.circle
                      key={`pulse-${activeIndex}`}
                      r="1.35"
                      fill="#2563EB"
                      initial={{ cx: HUB.x, cy: HUB.y, opacity: 1 }}
                      animate={{ cx: pos.x, cy: pos.y, opacity: [0.4, 1, 0.2] }}
                      transition={{
                        duration: 1.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Central TEKSYNK Hub */}
          <div
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${HUB.x}%`, top: `${HUB.y}%` }}
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-16 w-16 flex-col items-center justify-center rounded-2xl bg-navy text-white shadow-[0_16px_36px_-14px_rgba(16,24,40,0.55)] ring-4 ring-white/80 sm:h-[72px] sm:w-[72px]"
            >
              <ActiveIcon className="h-5 w-5 text-blue-300 sm:h-6 sm:w-6" aria-hidden="true" />
              <span className="mt-1 font-display text-[9px] font-bold tracking-[0.1em] text-slate-200">
                TEKSYNK
              </span>
            </motion.div>
          </div>

          {/* 8 interactive service nodes */}
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon];
            const pos = NODE_POSITIONS[idx];
            const isActive = idx === activeIndex;

            return (
              <motion.button
                key={service.id}
                type="button"
                aria-label={`Preview ${service.title}`}
                aria-pressed={isActive}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{
                  opacity: 1,
                  scale: isActive ? 1.12 : 1,
                }}
                transition={{
                  opacity: { duration: 0.4, delay: idx * 0.05 },
                  scale: { duration: 0.28, ease: TEKSYNK_EASE },
                }}
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                className={cn(
                  "absolute z-20 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap sm:px-3 sm:py-1.5",
                  isActive
                    ? "border-primary bg-primary text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.65)]"
                    : "border-border bg-white/95 text-navy shadow-xs hover:border-primary/40 hover:text-primary"
                )}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">{service.shortTitle}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Bottom live spotlight card */}
        <div className="border-t border-border bg-white px-5 py-4 sm:px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: TEKSYNK_EASE }}
              className="flex items-start justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                  Service {activeService.number}
                </p>
                <h2 className="mt-0.5 truncate font-display text-base font-bold text-navy">
                  {activeService.title}
                </h2>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-body">
                  {activeService.tagline}
                </p>
              </div>
              <a
                href={`#${activeService.id}`}
                aria-label={`Jump to ${activeService.title}`}
                className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-navy transition hover:border-primary hover:bg-primary hover:text-white"
              >
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
