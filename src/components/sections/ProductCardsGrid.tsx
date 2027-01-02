"use client";

import { useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarClock,
  Database,
  MessageSquare,
  Users,
} from "lucide-react";
import { PRODUCTS_OVERVIEW } from "@/data/products";
import { ButtonLink } from "@/components/ui/Button";
import { TEKSYNK_EASE } from "@/components/motion/MotionPrimitives";

const CARD_META: Record<
  string,
  { icon: typeof Database; summary: string }
> = {
  "teksynk-crm": {
    icon: Database,
    summary:
      "Our sales and customer workflow platform for managing leads, follow-ups, communication and connected sales processes.",
  },
  "teksynk-hrms": {
    icon: Users,
    summary:
      "Our HR and workforce management platform for attendance tracking, leave policies, employee self-service and payroll readiness.",
  },
  tekchat: {
    icon: MessageSquare,
    summary:
      "WhatsApp Business API, campaigns, bots and delivery reporting in one connected communication workspace.",
  },
  tekmeet: {
    icon: CalendarClock,
    summary:
      "A simple meeting experience for teams and customers to connect, share and move work forward.",
  },
};

function InteractiveProductCard({
  product,
  index,
  headingAs: Heading = "h3",
}: {
  product: (typeof PRODUCTS_OVERVIEW)[number];
  index: number;
  headingAs?: "h2" | "h3";
}) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const meta = CARD_META[product.slug];
  const Icon = meta?.icon ?? Database;
  const summary = meta?.summary ?? product.description;

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: TEKSYNK_EASE }}
      whileHover={{ y: -8 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setSpot((prev) => ({ ...prev, active: true }))}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white p-6 transition-[border-color,box-shadow] duration-300 hover:border-primary/45 hover:shadow-[0_28px_65px_-28px_rgba(37,99,235,0.28)] sm:p-7"
    >
      {/* Top accent line that sweeps across on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-primary via-blue-400 to-navy transition-transform duration-300 ease-out group-hover:scale-x-100"
      />

      {/* Cursor-following subtle radial glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${spot.x}px ${spot.y}px, rgba(37, 99, 235, 0.09), transparent 70%)`,
        }}
      />

      <div className="relative flex h-full flex-col">
        <div className="flex items-center justify-between gap-2">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary text-primary transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:border-primary group-hover:bg-primary group-hover:text-white group-hover:shadow-[0_10px_24px_-10px_rgba(37,99,235,0.65)]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="inline-flex items-center rounded-full border border-blue-100 bg-[#EFF6FF] px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.07em] text-primary whitespace-nowrap transition-colors duration-300 group-hover:border-primary/25 group-hover:bg-blue-100/80">
            Current Product
          </span>
        </div>

        <Heading className="mt-6 font-display text-xl font-bold text-navy transition-colors duration-200 group-hover:text-primary">
          {product.name}
        </Heading>
        <p className="mt-3 text-sm leading-[1.68] text-body">
          {summary}
        </p>

        <div className="mt-auto pt-7">
          <ButtonLink
            href={product.href}
            variant="primary"
            size="sm"
            className="h-10 px-4 text-[13px] transition-all duration-200 group-hover:shadow-[0_12px_26px_-10px_rgba(37,99,235,0.6)]"
          >
            Explore {product.name}
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </ButtonLink>
        </div>
      </div>
    </motion.article>
  );
}

export function ProductCardsGrid({
  headingAs = "h3",
  className,
}: {
  headingAs?: "h2" | "h3";
  className?: string;
}) {
  return (
    <div className={className ?? "grid gap-6 sm:grid-cols-2 lg:grid-cols-4"}>
      {PRODUCTS_OVERVIEW.map((product, index) => (
        <InteractiveProductCard
          key={product.slug}
          product={product}
          index={index}
          headingAs={headingAs}
        />
      ))}
    </div>
  );
}
