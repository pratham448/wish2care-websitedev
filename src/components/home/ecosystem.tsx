import Link from "next/link";
import {
  Ambulance,
  ArrowRight,
  Building2,
  ClipboardPlus,
  HeartPulse,
  Pill,
  School,
  Shield,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { homeCopy } from "@/lib/copy/home";
import { Reveal, SectionHeading } from "@/components/ui/reveal";

const flagshipIcons = [Building2, Stethoscope, Sparkles, School];
const supportIcons = [
  HeartPulse,
  ClipboardPlus,
  Pill,
  Ambulance,
  Shield,
  Shield,
];

export function Ecosystem() {
  const { ecosystem } = homeCopy;

  return (
    <section id="ecosystem" className="scroll-mt-24 bg-brand-cream py-20">
      <div className="mx-auto max-w-[1240px] px-6">
        <Reveal>
          <SectionHeading
            eyebrow={ecosystem.eyebrow}
            title={ecosystem.title}
            body={ecosystem.body}
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {ecosystem.flagship.map((item, index) => {
            const Icon = flagshipIcons[index];
            return (
              <Reveal key={item.name} delay={index * 0.05}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col rounded-2xl border border-brand-line bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_12px_32px_rgba(62,26,83,0.10)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-2"
                >
                  <span className="mb-1 inline-flex w-fit rounded-full bg-brand-purple-tint px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-purple">
                    Flagship
                  </span>
                  <span className="mb-4 mt-3 flex size-12 items-center justify-center rounded-[13px] bg-brand-purple-tint text-brand-purple transition-colors group-hover:bg-brand-purple group-hover:text-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="text-lg font-semibold text-brand-ink">
                    {item.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-grey">
                    {item.text}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-green">
                    Explore {item.name.split(" ")[0]}
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {ecosystem.supporting.map((item, index) => {
            const Icon = supportIcons[index];
            return (
              <Reveal key={item.name} delay={0.1 + index * 0.03}>
                <Link
                  href={item.href}
                  className="group flex h-full min-h-[112px] flex-col items-start rounded-2xl border border-brand-line bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-brand-purple/25 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple"
                >
                  <span className="mb-3 flex size-9 items-center justify-center rounded-xl bg-brand-green-tint text-brand-green">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <h4 className="text-[13px] font-semibold leading-snug text-brand-ink">
                    {item.name}
                  </h4>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
