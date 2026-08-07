import { HeartPulse, School, Briefcase } from "lucide-react";
import { homeCopy } from "@/lib/copy/home";
import { Reveal, SectionHeading } from "@/components/ui/reveal";

const icons = [HeartPulse, School, Briefcase];

export function Challenges() {
  const { challenges } = homeCopy;

  return (
    <section className="bg-brand-cream py-20">
      <div className="mx-auto max-w-[1240px] px-6">
        <Reveal>
          <SectionHeading
            eyebrow={challenges.eyebrow}
            title={challenges.title}
            body={challenges.body}
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {challenges.points.map((point, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={point.title} delay={index * 0.06}>
                <article className="h-full rounded-2xl border border-brand-line bg-white p-6 shadow-sm">
                  <span className="mb-4 flex size-11 items-center justify-center rounded-xl bg-brand-purple-tint text-brand-purple">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="text-lg font-semibold text-brand-ink">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-grey">
                    {point.text}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
