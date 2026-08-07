import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeCopy } from "@/lib/copy/home";
import { Reveal, SectionHeading } from "@/components/ui/reveal";

export function News() {
  const { news } = homeCopy;

  return (
    <section className="bg-brand-cream py-20">
      <div className="mx-auto max-w-[1240px] px-6">
        <Reveal>
          <SectionHeading eyebrow={news.eyebrow} title={news.title} />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {news.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-brand-line bg-white shadow-sm">
                <div className="flex h-36 items-end bg-linear-to-br from-brand-purple/90 to-brand-green/80 p-4">
                  <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-brand-purple">
                    {item.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-brand-grey-soft">
                    {item.date}
                  </p>
                  <h3 className="mt-2 text-[15px] font-semibold leading-snug text-brand-ink">
                    {item.title}
                  </h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-8 text-center">
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green hover:text-brand-green-dark"
            >
              {news.cta}
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
