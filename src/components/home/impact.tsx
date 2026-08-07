"use client";

import { homeCopy } from "@/lib/copy/home";
import { Reveal, SectionHeading } from "@/components/ui/reveal";

export function Impact() {
  const { impact } = homeCopy;

  return (
    <section className="relative overflow-hidden bg-brand-purple py-20 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(700px 400px at 10% 20%, rgba(255,255,255,0.12), transparent 60%), radial-gradient(600px 360px at 90% 80%, rgba(6,112,104,0.35), transparent 55%)",
        }}
      />
      <div className="relative mx-auto max-w-[1240px] px-6">
        <Reveal>
          <SectionHeading
            eyebrow={impact.eyebrow}
            title={impact.title}
            body={impact.note}
            light
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {impact.stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.05}>
              <div className="rounded-2xl border border-white/15 bg-white/8 px-5 py-7 text-center backdrop-blur-sm">
                <p className="text-3xl font-bold tracking-tight sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-white/70">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
