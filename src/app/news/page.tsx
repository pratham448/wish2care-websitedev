import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal, SectionHeading } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";
import { homeCopy } from "@/lib/copy/home";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "News Corner | Wish2Care",
  description:
    "News, press mentions, SAFE updates, and community moments from across the Wish2Care ecosystem.",
};

export default function NewsPage() {
  const { news } = homeCopy;

  return (
    <SiteShell>
      <PageHero
        eyebrow="News Corner"
        title="What’s new across Wish2Care."
        body="A living archive for press mentions, SAFE drives, service launches, and community updates. Placeholder headlines remain until Wish2Care supplies live content."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "News" },
        ]}
      />

      <section className="bg-brand-cream py-20">
        <div className="mx-auto max-w-[1240px] px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Latest"
              title="Updates ready for real headlines"
            />
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {news.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-brand-line bg-white shadow-sm">
                  <div className="flex h-40 items-end bg-linear-to-br from-brand-purple/90 to-brand-green/80 p-4">
                    <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-brand-purple">
                      {item.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-medium text-brand-grey-soft">
                      {item.date}
                    </p>
                    <h2 className="mt-2 text-[15px] font-semibold leading-snug text-brand-ink">
                      {item.title}
                    </h2>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.12}>
            <div className="mt-10 text-center">
              <Link href="/contact" className={cn(buttonVariants())}>
                Share a media enquiry
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}
