import { homeCopy } from "@/lib/copy/home";
import { Reveal, SectionHeading } from "@/components/ui/reveal";

export function HowItWorks() {
  const { howItWorks } = homeCopy;

  return (
    <section className="bg-brand-cream py-20">
      <div className="mx-auto max-w-[1240px] px-6">
        <Reveal>
          <SectionHeading
            eyebrow={howItWorks.eyebrow}
            title={howItWorks.title}
          />
        </Reveal>

        <ol className="relative mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div
            aria-hidden
            className="pointer-events-none absolute left-[12%] right-[12%] top-10 hidden h-px bg-brand-line xl:block"
          />
          {howItWorks.steps.map((step, index) => (
            <Reveal key={step.step} delay={index * 0.06}>
              <li className="relative h-full rounded-2xl border border-brand-line bg-white p-6 shadow-sm">
                <span className="mb-4 inline-flex size-12 items-center justify-center rounded-full bg-brand-purple text-sm font-bold text-white shadow-[0_8px_20px_rgba(98,42,127,0.25)]">
                  {step.step}
                </span>
                <h3 className="text-lg font-semibold text-brand-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-grey">
                  {step.text}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
