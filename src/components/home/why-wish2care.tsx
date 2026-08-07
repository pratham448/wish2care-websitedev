import { CheckCircle2, Link2, MapPinned, MessagesSquare } from "lucide-react";
import { homeCopy } from "@/lib/copy/home";
import { Reveal, SectionHeading } from "@/components/ui/reveal";

const icons = [CheckCircle2, Link2, MapPinned, MessagesSquare];

export function WhyWish2Care() {
  const { why } = homeCopy;

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[1240px] px-6">
        <Reveal>
          <SectionHeading
            eyebrow={why.eyebrow}
            title={why.title}
            body={why.body}
          />
        </Reveal>

        <div className="mt-12 grid gap-0 border-y border-brand-line md:grid-cols-2 lg:grid-cols-4">
          {why.pillars.map((pillar, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={pillar.title} delay={index * 0.05}>
                <article className="h-full border-brand-line px-6 py-8 md:border-r md:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(4n)]:border-r-0">
                  <span className="mb-4 flex size-11 items-center justify-center rounded-xl bg-brand-green-tint text-brand-green">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="text-[15px] font-semibold text-brand-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-brand-grey">
                    {pillar.text}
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
