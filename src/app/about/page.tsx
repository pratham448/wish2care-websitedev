import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal, SectionHeading } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Wish2Care",
  description:
    "Wish2Care is a connected healthcare ecosystem built to be your lifelong healthcare partner across prevention, clinics, hospital care, schools, and workplaces.",
};

const pillars = [
  {
    title: "Lifelong partnership",
    text: "Care should not reset every time life changes. Wish2Care is built to stay with families across stages.",
  },
  {
    title: "Clear categories",
    text: "Prevention, screening, diagnosis, treatment, emergency support, wellness, and insurance guidance stay distinct and honest.",
  },
  {
    title: "One connected ecosystem",
    text: "Hospital, polyclinic, wellness, SAFE, workplace health, and KAVACH are designed to work together.",
  },
];

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="About Wish2Care"
        title="One family of care. One mission that lasts."
        body="Wish2Care brings preventive, primary, emergency, and hospital based care together so no part of your family’s health journey feels disconnected from the rest."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
      />

      <section className="bg-brand-cream py-20">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="grid gap-10 lg:grid-cols-2">
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Our story"
                title="Built as a lifelong healthcare partner"
              />
              <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-brand-grey">
                <p>
                  Wish2Care exists because care is still too easy to fragment.
                  Families move between clinics. Schools need steadier student
                  health support. Employers often stop at compliance.
                </p>
                <p>
                  We built one ecosystem instead: hospital and polyclinic care,
                  wellness, SAFE school assessments, occupational health,
                  diagnostics, pharmacy, emergency support, insurance guidance,
                  and KAVACH as a digital companion.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="rounded-[28px] border border-brand-line bg-white p-6 sm:p-8">
                <h2 className="text-lg font-semibold text-brand-ink">Mission</h2>
                <p className="mt-3 text-sm leading-relaxed text-brand-grey">
                  To be a lifelong healthcare partner by connecting prevention,
                  treatment, and follow through under one clinical family.
                </p>
                <h2 className="mt-8 text-lg font-semibold text-brand-ink">Vision</h2>
                <p className="mt-3 text-sm leading-relaxed text-brand-grey">
                  A community where families, schools, and workplaces can access
                  clear, continuous care without starting over at every step.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1240px] px-6">
          <Reveal>
            <SectionHeading eyebrow="What guides us" title="How we show up" />
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.05}>
                <article className="h-full rounded-2xl border border-brand-line bg-brand-cream/50 p-6">
                  <h3 className="text-lg font-semibold text-brand-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-grey">
                    {pillar.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.12}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/team" className={cn(buttonVariants())}>
                Meet the team
                <ArrowRight className="size-3.5" />
              </Link>
              <Link
                href="/services"
                className={cn(buttonVariants({ variant: "secondary" }))}
              >
                Explore services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}
