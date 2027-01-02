"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarCheck,
  Mail,
  MessageSquare,
  Phone,
  Rocket,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { TEKSYNK_EASE } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

const STEPS = [
  {
    step: "01",
    title: "Share Your Brief",
    detail: "Send your goals via the form, email, or WhatsApp.",
    icon: MessageSquare,
  },
  {
    step: "02",
    title: "Discovery Call",
    detail: "Align on your workflows, integrations, and priorities.",
    icon: CalendarCheck,
  },
  {
    step: "03",
    title: "Clear Roadmap",
    detail: "Receive a structured plan, scope, and timeline.",
    icon: Rocket,
  },
] as const;

export function ContactHeroAnimation() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STEPS.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div
      className="relative mx-auto w-full max-w-[460px]"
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
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-border bg-secondary/60 px-5 py-3">
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"
              aria-hidden="true"
            />
            <span className="font-display text-xs font-bold tracking-wide text-navy">
              Fast Response Workflow
            </span>
          </div>
          <span className="text-[11px] font-medium text-muted">
            Mon – Sat · IST
          </span>
        </div>

        {/* Animated 3-step cards */}
        <div className="relative space-y-3 bg-gradient-to-br from-white via-[#F7FAFF] to-[#EEF4FF] p-5 sm:p-6">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            const isActive = idx === activeIndex;

            return (
              <motion.button
                key={item.step}
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                aria-pressed={isActive}
                initial={{ opacity: 0, x: 14 }}
                animate={{
                  opacity: 1,
                  x: isActive ? 4 : 0,
                }}
                transition={{
                  duration: 0.3,
                  delay: idx * 0.05,
                  ease: TEKSYNK_EASE,
                }}
                className={cn(
                  "group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 cursor-pointer",
                  isActive
                    ? "border-primary bg-navy text-white shadow-[0_18px_40px_-20px_rgba(16,24,40,0.42)]"
                    : "border-border bg-white/95 text-navy shadow-xs hover:border-primary/40"
                )}
              >
                {/* Animated active left indicator bar */}
                {isActive && (
                  <motion.span
                    layoutId="contact-step-bar"
                    className="absolute top-2 bottom-2 left-0 w-1 rounded-r-full bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                  />
                )}

                <span
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors",
                    isActive
                      ? "bg-primary text-white"
                      : "bg-primary-soft text-primary group-hover:bg-primary group-hover:text-white"
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className={cn(
                        "font-display text-sm font-bold",
                        isActive ? "text-white" : "text-navy"
                      )}
                    >
                      {item.title}
                    </p>
                    <span
                      className={cn(
                        "font-display text-[11px] font-bold",
                        isActive ? "text-blue-300" : "text-muted"
                      )}
                    >
                      {item.step}
                    </span>
                  </div>
                  <p
                    className={cn(
                      "mt-0.5 text-xs leading-relaxed",
                      isActive ? "text-slate-300" : "text-body"
                    )}
                  >
                    {item.detail}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Quick direct connect links */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-white px-5 py-3.5 text-xs">
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-1.5 font-semibold text-navy transition hover:text-primary"
            >
              <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Email
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-navy transition hover:text-primary"
            >
              <Phone className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Call
            </a>
          </div>
          <a
            href={SITE_CONFIG.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-700 transition hover:bg-emerald-100"
          >
            WhatsApp
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
