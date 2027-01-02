"use client";

import { motion } from "framer-motion";
import {
  Activity,
  BarChart3,
  Bot,
  Cable,
  CheckCircle2,
  MessageSquare,
  Users,
  Workflow,
} from "lucide-react";
import { TEKSYNK_EASE } from "@/components/motion/MotionPrimitives";

/**
 * Original abstract 3D-inspired connected business ecosystem visual.
 * - Mobile (< sm): clean flex/grid stack so cards never overlap.
 * - Tablet/Desktop (sm+): layered isometric floating ecosystem with animated SVG conduits.
 */
export function HeroEcosystemVisual() {
  return (
    <div
      className="relative mx-auto w-full max-w-[580px] select-none"
      aria-hidden="true"
    >
      {/* Ambient soft radial depth glow */}
      <div className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-[radial-gradient(circle_at_35%_25%,rgba(37,99,235,0.16),transparent_58%),radial-gradient(circle_at_80%_75%,rgba(16,24,40,0.08),transparent_52%)] blur-2xl sm:-inset-6" />

      {/* Outer stage */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.18, ease: TEKSYNK_EASE }}
        className="relative flex w-full flex-col gap-3 rounded-[2rem] border border-border bg-gradient-to-br from-white via-[#F7FAFF] to-[#EEF4FF] p-4 shadow-[0_32px_90px_-36px_rgba(16,24,40,0.22)] sm:block sm:aspect-[1/1.02] sm:p-7"
      >
        {/* Inner dot matrix */}
        <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-dot-subtle opacity-65 [mask-image:radial-gradient(circle_at_50%_50%,black_30%,transparent_88%)]" />

        {/* Animated SVG connection conduits (desktop/tablet orbital layout only) */}
        <svg
          className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
          viewBox="0 0 560 560"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="conduit-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.12" />
              <stop offset="50%" stopColor="#2563EB" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#101828" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          <ellipse
            cx="280"
            cy="275"
            rx="196"
            ry="132"
            stroke="#CBD5E1"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="4 6"
            transform="rotate(-14 280 275)"
          />
          <ellipse
            cx="280"
            cy="275"
            rx="145"
            ry="94"
            stroke="#2563EB"
            strokeOpacity="0.16"
            strokeWidth="1"
            transform="rotate(12 280 275)"
          />

          <path
            d="M280 268 C220 230, 175 180, 142 136"
            stroke="url(#conduit-grad)"
            strokeWidth="1.5"
          />
          <path
            d="M280 268 C345 225, 395 190, 428 148"
            stroke="url(#conduit-grad)"
            strokeWidth="1.5"
          />
          <path
            d="M280 268 C215 315, 170 365, 134 416"
            stroke="url(#conduit-grad)"
            strokeWidth="1.5"
          />
          <path
            d="M280 268 C355 320, 405 362, 434 414"
            stroke="url(#conduit-grad)"
            strokeWidth="1.5"
          />

          <motion.circle
            r="3.5"
            fill="#2563EB"
            animate={{ cx: [142, 280, 428], cy: [136, 268, 148], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle
            r="3"
            fill="#101828"
            animate={{ cx: [434, 280, 134], cy: [414, 268, 416], opacity: [0.25, 0.9, 0.25] }}
            transition={{ duration: 5.2, delay: 1.1, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>

        {/* Central TEKSYNK System Hub */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-20 mx-auto w-full rounded-2xl border border-white/80 bg-white/95 p-4 shadow-[0_20px_50px_-24px_rgba(16,24,40,0.22)] backdrop-blur-md sm:mt-[28%] sm:max-w-[270px] sm:p-5 sm:shadow-[0_28px_65px_-24px_rgba(16,24,40,0.28)]"
        >
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-white shadow-sm">
                <Activity className="h-4 w-4 text-blue-400" />
              </div>
              <div>
                <p className="font-display text-xs font-bold tracking-wide text-navy">
                  TEKSYNK CORE
                </p>
                <p className="text-[11px] text-muted">Connected Ecosystem</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Synced
            </span>
          </div>

          <div className="mt-3.5 space-y-2.5">
            <div className="flex items-center justify-between rounded-xl bg-secondary px-3 py-2">
              <span className="flex items-center gap-2 text-xs font-medium text-navy">
                <Users className="h-3.5 w-3.5 text-primary" />
                CRM Pipeline
              </span>
              <span className="text-[11px] font-semibold text-primary">Active</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-secondary px-3 py-2">
              <span className="flex items-center gap-2 text-xs font-medium text-navy">
                <Workflow className="h-3.5 w-3.5 text-primary" />
                Automation Flows
              </span>
              <span className="text-[11px] font-semibold text-emerald-600">Live</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-secondary px-3 py-2">
              <span className="flex items-center gap-2 text-xs font-medium text-navy">
                <Cable className="h-3.5 w-3.5 text-primary" />
                API &amp; Webhooks
              </span>
              <span className="text-[11px] font-semibold text-body">Connected</span>
            </div>
          </div>
        </motion.div>

        {/* Mobile clean 2x2 grid wrapper (unwraps on sm+ via sm:contents) */}
        <div className="relative z-10 grid grid-cols-2 gap-3 sm:contents">
          {/* Web & Commerce */}
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 4.8, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col justify-between rounded-2xl border border-border bg-white/95 p-3.5 shadow-[0_14px_32px_-20px_rgba(16,24,40,0.18)] backdrop-blur-sm sm:absolute sm:top-7 sm:left-7 sm:z-10 sm:w-[190px] sm:shadow-[0_18px_40px_-20px_rgba(16,24,40,0.2)]"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                <BarChart3 className="h-3.5 w-3.5" />
              </span>
              <span className="text-[11px] font-semibold text-navy leading-tight">
                Web &amp; Commerce
              </span>
            </div>
            <div className="mt-3 flex h-7 items-end gap-1.5 sm:h-8">
              <span className="h-3 w-full rounded-sm bg-blue-100" />
              <span className="h-5 w-full rounded-sm bg-blue-200" />
              <span className="h-4 w-full rounded-sm bg-blue-300" />
              <span className="h-6 w-full rounded-sm bg-primary/80 sm:h-7" />
              <span className="h-7 w-full rounded-sm bg-primary sm:h-8" />
            </div>
            <p className="mt-2 text-[10px] font-medium text-muted">Lead capture synced</p>
          </motion.div>

          {/* AI & n8n Flows */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 5.4, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col justify-between rounded-2xl border border-navy bg-navy p-3.5 text-white shadow-[0_16px_36px_-20px_rgba(16,24,40,0.45)] sm:absolute sm:top-9 sm:right-7 sm:z-10 sm:w-[180px] sm:shadow-[0_20px_45px_-20px_rgba(16,24,40,0.45)]"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-blue-300">
                <Bot className="h-3.5 w-3.5" />
              </span>
              <span className="text-[11px] font-semibold text-white leading-tight">
                AI &amp; n8n Flows
              </span>
            </div>
            <div className="mt-3 space-y-1.5 text-[10px] text-slate-300">
              <p className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-400" />
                Auto-route inquiry
              </p>
              <p className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-400" />
                Draft follow-up
              </p>
            </div>
          </motion.div>

          {/* Communication */}
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 5.1, delay: 0.2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col justify-between rounded-2xl border border-border bg-white/95 p-3.5 shadow-[0_14px_32px_-20px_rgba(16,24,40,0.16)] backdrop-blur-sm sm:absolute sm:bottom-8 sm:left-7 sm:z-10 sm:w-[188px] sm:shadow-[0_18px_40px_-20px_rgba(16,24,40,0.18)]"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <MessageSquare className="h-3.5 w-3.5" />
              </span>
              <span className="text-[11px] font-semibold text-navy leading-tight">
                Communication
              </span>
            </div>
            <p className="mt-2.5 rounded-lg bg-secondary px-2.5 py-1.5 text-[10px] leading-snug text-body">
              WhatsApp &amp; email updates logged automatically.
            </p>
          </motion.div>

          {/* Custom Systems */}
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 4.9, delay: 1.0, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col justify-between rounded-2xl border border-border bg-white/95 p-3.5 shadow-[0_14px_32px_-20px_rgba(16,24,40,0.18)] backdrop-blur-sm sm:absolute sm:right-7 sm:bottom-9 sm:z-10 sm:w-[182px] sm:shadow-[0_18px_40px_-20px_rgba(16,24,40,0.2)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-navy leading-tight">
                Custom Systems
              </span>
              <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
            </div>
            <div className="mt-2.5 space-y-1.5">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                <div className="h-full w-4/5 rounded-full bg-primary" />
              </div>
              <div className="h-1.5 w-3/4 overflow-hidden rounded-full bg-secondary">
                <div className="h-full w-3/5 rounded-full bg-navy/70" />
              </div>
            </div>
            <p className="mt-2 text-[10px] text-muted">Role-based web apps</p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
