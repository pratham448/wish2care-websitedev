import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal, SectionHeading } from "@/components/ui/reveal";
import { entities } from "@/lib/entities/data";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Services | Wish2Care",
  description:
    "Explore the full Wish2Care healthcare ecosystem: hospital, polyclinic, wellness, SAFE, workplace health, diagnostics, pharmacy, emergency support, insurance, and KAVACH.",
};

export default function ServicesPage() {
  const flagship = entities.filter((entity) => entity.tier === "flagship");
  const supporting = entities.filter((entity) => entity.tier === "supporting");

  return (
    <SiteShell>
      <PageHero
        eyebrow="Our Services"
        title="The full Wish2Care ecosystem, in one place."
        body="Four flagship pillars and a supporting set of services designed to work together. Pick a path below to go deeper."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Our Services" },
        ]}
      />

      <section className="bg-brand-cream py-20">
        <div className="mx-auto max-w-[1240px] px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Flagship"
              title="Core pillars of care"
            />
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {flagship.map((entity, index) => (
              <Reveal key={entity.slug} delay={index * 0.05}>
                <Link
                  href={`/${entity.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-brand-line bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(62,26,83,0.10)]"
                >
                  <span className="mb-3 inline-flex w-fit rounded-full bg-brand-purple-tint px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-purple">
                    Flagship
                  </span>
                  <h2 className="text-xl font-semibold text-brand-ink">
                    {entity.name}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-grey">
                    {entity.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green">
                    Explore {entity.name}
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1240px] px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Supporting services"
              title="The rest of the connected roof"
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {supporting.map((entity, index) => (
              <Reveal key={entity.slug} delay={index * 0.04}>
                <Link
                  href={`/${entity.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-brand-line bg-brand-cream/40 p-5 transition-all hover:bg-white hover:shadow-sm"
                >
                  <h2 className="text-lg font-semibold text-brand-ink">
                    {entity.name}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-grey">
                    {entity.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green">
                    Learn more
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.12}>
            <div className="mt-10 text-center">
              <Link href="/contact" className={cn(buttonVariants())}>
                Enquire about a service
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}
