import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeCopy } from "@/lib/copy/home";
import { buttonVariants } from "@/components/ui/button";
import { Reveal, SectionHeading } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function Leadership() {
  const { leadership } = homeCopy;

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[1240px] px-6">
        <Reveal>
          <SectionHeading
            eyebrow={leadership.eyebrow}
            title={leadership.title}
            body={leadership.body}
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mx-auto mt-12 max-w-4xl rounded-[28px] border border-brand-line bg-brand-cream/60 p-6 sm:p-8 md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-start">
              <div className="flex size-24 shrink-0 items-center justify-center rounded-full bg-brand-purple-tint text-sm font-bold text-brand-purple ring-4 ring-white">
                PHOTO
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.09em] text-brand-green">
                  A note from our CEO
                </p>
                <h3 className="mt-2 text-2xl font-bold text-brand-ink">
                  {leadership.ceo.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-brand-grey">
                  {leadership.ceo.role}
                </p>
                <blockquote className="mt-5 text-[15.5px] leading-relaxed text-brand-ink">
                  “{leadership.ceo.quote}”
                </blockquote>
                <p className="mt-3 text-xs italic text-brand-grey-soft">
                  {leadership.ceo.quoteNote}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-8 text-center">
            <Link
              href="/team"
              className={cn(buttonVariants({ variant: "secondary" }))}
            >
              {leadership.cta}
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
