import { Building, HeartHandshake, GraduationCap } from "lucide-react";
import { homeCopy } from "@/lib/copy/home";
import { Reveal, SectionHeading } from "@/components/ui/reveal";

const icons = [HeartHandshake, GraduationCap, Building];

export function Industries() {
  const { industries } = homeCopy;

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[1240px] px-6">
        <Reveal>
          <SectionHeading
            eyebrow={industries.eyebrow}
            title={industries.title}
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {industries.items.map((item, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={item.title} delay={index * 0.06}>
                <article className="group h-full overflow-hidden rounded-2xl border border-brand-line bg-brand-cream/50 p-7 transition-all hover:bg-white hover:shadow-[0_12px_32px_rgba(62,26,83,0.08)]">
                  <span className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-white text-brand-purple shadow-sm ring-1 ring-brand-line transition-colors group-hover:bg-brand-purple group-hover:text-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="text-lg font-semibold text-brand-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-grey">
                    {item.text}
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
