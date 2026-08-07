"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, HeartPulse, School, Shield } from "lucide-react";
import { homeCopy } from "@/lib/copy/home";
import { buttonVariants } from "@/components/ui/button";
import { HeroVisual } from "@/components/home/hero-visual";
import { cn } from "@/lib/utils";

const pathIcons = {
  family: HeartPulse,
  school: School,
  employer: Shield,
} as const;

export function Hero() {
  const { hero } = homeCopy;
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: "easeOut" as const },
        };

  return (
    <section className="relative overflow-hidden bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 500px at 82% 8%, rgba(98,42,127,0.09), transparent 60%), radial-gradient(700px 420px at 100% 90%, rgba(6,112,104,0.08), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70 [background-image:radial-gradient(rgba(98,42,127,0.10)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:linear-gradient(120deg,#000_0%,transparent_40%)]"
      />

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-6 py-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:py-20">
        <div>
          <motion.p
            className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.09em] text-brand-green"
            {...fadeUp(0)}
          >
            <span className="inline-block h-0.5 w-5 rounded-full bg-brand-green" />
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            className="max-w-[18ch] text-[2.35rem] font-bold leading-[1.14] tracking-[-0.02em] text-brand-ink sm:max-w-[20ch] sm:text-[2.75rem] lg:text-[3rem]"
            {...fadeUp(0.05)}
          >
            {hero.headlineLead}{" "}
            <span className="text-brand-purple">{hero.headlineAccent}</span>{" "}
            {hero.headlineTrail}
          </motion.h1>

          <motion.p
            className="mt-5 max-w-[34rem] text-base leading-relaxed text-brand-grey sm:text-[16.5px]"
            {...fadeUp(0.1)}
          >
            {hero.subhead}
          </motion.p>

          <motion.div
            className="mt-8 grid grid-cols-1 gap-3 min-[420px]:grid-cols-3"
            {...fadeUp(0.15)}
          >
            {hero.paths.map((path) => {
              const Icon = pathIcons[path.id as keyof typeof pathIcons];
              return (
                <Link
                  key={path.id}
                  href={path.href}
                  className={cn(
                    buttonVariants({ variant: "soft", size: "path" }),
                    "group h-full min-h-[104px] justify-between border-brand-line px-4 py-4 hover:border-brand-purple/30 focus-visible:ring-brand-purple"
                  )}
                >
                  <span className="mb-3 flex size-9 items-center justify-center rounded-xl bg-brand-purple-tint text-brand-purple transition-colors group-hover:bg-brand-purple group-hover:text-white">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <span className="block w-full">
                    <span className="block text-sm font-semibold leading-tight text-brand-ink">
                      {path.label}
                    </span>
                    <span className="mt-1 block text-[12px] font-medium leading-snug text-brand-grey-soft">
                      {path.description}
                    </span>
                  </span>
                </Link>
              );
            })}
          </motion.div>

          <motion.div className="mt-5" {...fadeUp(0.2)}>
            <Link
              href={hero.secondaryCta.href}
              className={cn(buttonVariants({ variant: "ghost" }), "px-0")}
            >
              {hero.secondaryCta.label}
              <ArrowDown className="size-4" aria-hidden />
            </Link>
          </motion.div>

          <motion.ul
            className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12.5px] text-brand-grey-soft"
            {...fadeUp(0.25)}
          >
            {hero.trustLine.map((item, index) => (
              <li key={item} className="inline-flex items-center gap-3">
                {index > 0 ? (
                  <span className="text-brand-line" aria-hidden>
                    ·
                  </span>
                ) : null}
                <span className="font-medium text-brand-grey">
                  <span className="font-semibold text-brand-ink">
                    {item.split(" ")[0]}
                  </span>{" "}
                  {item.split(" ").slice(1).join(" ")}
                </span>
              </li>
            ))}
          </motion.ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
