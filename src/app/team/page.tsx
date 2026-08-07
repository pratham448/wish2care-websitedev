import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal, SectionHeading } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { homeCopy } from "@/lib/copy/home";

export const metadata: Metadata = {
  title: "Our Team | Wish2Care",
  description:
    "Meet the leadership and entity leads behind the Wish2Care healthcare ecosystem.",
};

const entityLeads = [
  { name: "[Name]", role: "Hospital Lead" },
  { name: "[Name]", role: "Polyclinic Lead" },
  { name: "[Name]", role: "Wellness Lead" },
  { name: "[Name]", role: "SAFE Programme Lead" },
  { name: "[Name]", role: "Occupational Health Lead" },
  { name: "[Name]", role: "Diagnostics Lead" },
];

export default function TeamPage() {
  const { leadership } = homeCopy;

  return (
    <SiteShell>
      <PageHero
        eyebrow="Our Team"
        title="Led by people who treat care like family business."
        body="Hierarchy here is shown through prominence, not an org chart. The CEO comes first, then entity leads, then the broader teams behind each part of Wish2Care."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Our Team" },
        ]}
      />

      <section className="bg-brand-cream py-20">
        <div className="mx-auto max-w-[1240px] px-6">
          <Reveal>
            <div className="rounded-[28px] border border-brand-line bg-white p-6 sm:p-10">
              <div className="flex flex-col gap-6 md:flex-row md:items-start">
                <div className="flex size-28 shrink-0 items-center justify-center rounded-full bg-brand-purple-tint text-sm font-bold text-brand-purple ring-4 ring-brand-cream">
                  PHOTO
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.09em] text-brand-green">
                    A message from our CEO
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-brand-ink">
                    {leadership.ceo.name}
                  </h2>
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
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1240px] px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Entity leads"
              title="Leaders across the ecosystem"
              body="Names and photos stay bracketed until Wish2Care confirms the final roster."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {entityLeads.map((lead, index) => (
              <Reveal key={`${lead.role}-${index}`} delay={index * 0.04}>
                <article className="rounded-2xl border border-brand-line bg-brand-cream/40 p-5">
                  <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-white text-xs font-bold text-brand-purple ring-1 ring-brand-line">
                    PHOTO
                  </div>
                  <h3 className="font-semibold text-brand-ink">{lead.name}</h3>
                  <p className="mt-1 text-sm text-brand-green">{lead.role}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="mt-10 text-center">
              <Link href="/hospital" className={cn(buttonVariants({ variant: "secondary" }))}>
                View hospital doctor panel
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}
