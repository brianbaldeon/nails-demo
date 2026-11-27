"use client";

import { motion, type HTMLMotionProps } from "motion/react";

/** Fade-in suave al hacer scroll. Se usa con moderación. */
export function FadeIn({
  delay = 0,
  y = 20,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    />
  );
}

export function SectionHeading({
  eyebrow,
  title,
  className = "",
  light = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <FadeIn className={`text-center ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2
        className={`mt-4 text-3xl leading-tight sm:text-4xl lg:text-5xl ${light ? "text-cream" : ""}`}
      >
        {title}
      </h2>
      <div className="mx-auto mt-6 h-px w-16 bg-champagne" />
    </FadeIn>
  );
}
