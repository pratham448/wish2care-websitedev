"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "center",
  className,
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.09em]",
          align === "center" && "justify-center",
          light ? "text-[#b8ebe4]" : "text-brand-green"
        )}
      >
        <span
          className={cn(
            "inline-block h-0.5 w-5 rounded-full",
            light ? "bg-[#b8ebe4]" : "bg-brand-green"
          )}
        />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "text-[1.75rem] font-bold leading-tight tracking-[-0.015em] sm:text-[2rem]",
          light ? "text-white" : "text-brand-ink"
        )}
      >
        {title}
      </h2>
      {body ? (
        <p
          className={cn(
            "mt-3 text-[15.5px] leading-relaxed",
            light ? "text-white/75" : "text-brand-grey"
          )}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}
