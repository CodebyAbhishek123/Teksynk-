"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

export const TEKSYNK_EASE = [0.22, 1, 0.36, 1] as const;

interface FadeInProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  viewportOnce?: boolean;
}

/**
 * Framer Motion entrance primitive.
 * Rule: Never pair this element with a GSAP tween targeting the same DOM node.
 */
export function FadeIn({
  children,
  delay = 0,
  y = 22,
  duration = 0.6,
  viewportOnce = true,
  className,
  ...props
}: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: viewportOnce, amount: 0.16 }}
      transition={{ duration, delay, ease: TEKSYNK_EASE }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  stagger?: number;
  delayChildren?: number;
}

export function StaggerGroup({
  children,
  stagger = 0.07,
  delayChildren = 0.05,
  className,
  ...props
}: StaggerGroupProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  y?: number;
}

export function StaggerItem({
  children,
  y = 20,
  className,
  ...props
}: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: TEKSYNK_EASE },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
