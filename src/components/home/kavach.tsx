import Link from "next/link";
import { ArrowRight, Check, Smartphone } from "lucide-react";
import { homeCopy } from "@/lib/copy/home";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function Kavach() {
  const { kavach } = homeCopy;

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.09em] text-brand-green">
              <span className="inline-block h-0.5 w-5 rounded-full bg-brand-green" />
              {kavach.eyebrow}
            </p>
            <h2 className="text-[1.75rem] font-bold tracking-[-0.015em] text-brand-ink sm:text-[2rem]">
              {kavach.title}
            </h2>
            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-brand-grey">
              {kavach.body}
            </p>
            <ul className="mt-6 space-y-3">
              {kavach.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 text-sm text-brand-ink"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-green-tint text-brand-green">
                    <Check className="size-3" aria-hidden />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/kavach" className={cn(buttonVariants())}>
                {kavach.cta}
                <ArrowRight className="size-3.5" aria-hidden />
              </Link>
              <Link
                href="#ecosystem"
                className={cn(buttonVariants({ variant: "ghost" }), "px-2")}
              >
                {kavach.secondary}
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-4 rounded-[32px] bg-linear-to-br from-brand-purple/15 to-brand-green/15 blur-2xl" />
              <div className="relative overflow-hidden rounded-[28px] border border-brand-line bg-brand-ink p-6 text-white shadow-[0_24px_60px_rgba(62,26,83,0.2)]">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-white/10">
                      <Smartphone className="size-5" aria-hidden />
                    </span>
                    <div>
                      <p className="text-sm font-semibold">KAVACH</p>
                      <p className="text-xs text-white/60">Digital health app</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-brand-green/20 px-2.5 py-1 text-[11px] font-semibold text-brand-green-tint">
                    App preview
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    { label: "Daily wellness check", value: "On track" },
                    { label: "Workplace programme", value: "Active" },
                    { label: "Next screening window", value: "This month" },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between rounded-2xl bg-white/8 px-4 py-3 ring-1 ring-white/10"
                    >
                      <span className="text-sm text-white/80">{row.label}</span>
                      <span className="text-xs font-semibold text-brand-green-tint">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-[12px] leading-relaxed text-white/55">
                  Promoted here as a downloadable app. Clinical care stays with Wish2Care centres and teams.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
