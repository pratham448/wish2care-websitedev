"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  HeartPulse,
  Laptop,
  School,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { homeCopy } from "@/lib/copy/home";
import { cn } from "@/lib/utils";

const nodeIcons = [
  Building2,
  Stethoscope,
  Sparkles,
  School,
  Laptop,
  HeartPulse,
] as const;

export function HeroVisual() {
  const { visual } = homeCopy.hero;
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="relative mx-auto w-full max-w-[520px] lg:max-w-none"
      {...(reduceMotion
        ? {}
        : {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5, delay: 0.12, ease: "easeOut" },
          })}
    >
      <div className="relative overflow-hidden rounded-[28px] border border-brand-line/80 bg-brand-cream shadow-[0_24px_60px_rgba(62,26,83,0.12)]">
        {/* Soft brand wash */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 80% at 0% 0%, rgba(98,42,127,0.16), transparent 55%), radial-gradient(90% 70% at 100% 100%, rgba(6,112,104,0.14), transparent 50%)",
          }}
        />

        {/* Decorative logo curves hint */}
        <svg
          aria-hidden
          className="pointer-events-none absolute -right-6 top-4 h-40 w-28 text-brand-purple/15"
          viewBox="0 0 80 140"
          fill="none"
        >
          <path
            d="M20 10c18 18 18 40 0 58s-18 40 0 58"
            stroke="currentColor"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M48 18c14 14 14 32 0 46s-14 32 0 46"
            stroke="currentColor"
            strokeWidth="14"
            strokeLinecap="round"
            className="text-brand-green/20"
          />
        </svg>

        <div className="relative p-6 sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand-green">
                Live overview
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-brand-ink sm:text-2xl">
                {visual.title}
              </h2>
              <p className="mt-2 max-w-[28ch] text-sm leading-relaxed text-brand-grey">
                {visual.subtitle}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-brand-green shadow-sm ring-1 ring-brand-line">
              <span className="size-1.5 rounded-full bg-brand-green" />
              Linked
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {visual.nodes.map((node, index) => {
              const Icon = nodeIcons[index % nodeIcons.length];
              const featured = index === 0 || index === 3;

              return (
                <motion.div
                  key={node.label}
                  className={cn(
                    "rounded-2xl border bg-white/90 p-3.5 shadow-sm backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md",
                    featured
                      ? "border-brand-purple/20 sm:col-span-1"
                      : "border-brand-line"
                  )}
                  {...(reduceMotion
                    ? {}
                    : {
                        initial: { opacity: 0, y: 10 },
                        animate: { opacity: 1, y: 0 },
                        transition: {
                          duration: 0.35,
                          delay: 0.2 + index * 0.05,
                          ease: "easeOut",
                        },
                      })}
                >
                  <span
                    className={cn(
                      "mb-2.5 flex size-9 items-center justify-center rounded-xl",
                      index % 2 === 0
                        ? "bg-brand-purple-tint text-brand-purple"
                        : "bg-brand-green-tint text-brand-green"
                    )}
                  >
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <p className="text-[13.5px] font-semibold leading-tight text-brand-ink">
                    {node.label}
                  </p>
                  <p className="mt-1 text-[11.5px] leading-snug text-brand-grey-soft">
                    {node.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-brand-line/80 bg-white/80 px-4 py-3 backdrop-blur-sm">
            <div>
              <p className="text-[12px] font-semibold text-brand-ink">
                One enquiry. Right team.
              </p>
              <p className="text-[11px] text-brand-grey-soft">
                Families, schools, and employers each get a clear path in.
              </p>
            </div>
            <div className="flex -space-x-2" aria-hidden>
              <span className="flex size-8 items-center justify-center rounded-full bg-brand-purple text-[10px] font-bold text-white ring-2 ring-white">
                F
              </span>
              <span className="flex size-8 items-center justify-center rounded-full bg-brand-green text-[10px] font-bold text-white ring-2 ring-white">
                S
              </span>
              <span className="flex size-8 items-center justify-center rounded-full bg-brand-purple-mid text-[10px] font-bold text-white ring-2 ring-white">
                E
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
