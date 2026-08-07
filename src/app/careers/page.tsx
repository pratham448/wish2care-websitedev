import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal, SectionHeading } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Careers | Wish2Care",
  description:
    "Explore open roles across the Wish2Care healthcare ecosystem.",
};

const roles = [
  {
    title: "[Open role title]",
    team: "Clinical / Hospital",
    type: "Full time",
    location: "[Location]",
  },
  {
    title: "[Open role title]",
    team: "SAFE / Community",
    type: "Full time",
    location: "[Location]",
  },
  {
    title: "[Open role title]",
    team: "Operations",
    type: "Full time",
    location: "[Location]",
  },
];

export default function CareersPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Careers"
        title="Build care that stays with people."
        body="Wish2Care is looking for people who want clinical quality, community rooted work, and an ecosystem mindset. Open roles below stay bracketed until hiring needs are confirmed."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Careers" },
        ]}
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1240px] px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Open roles"
              title="Current opportunities"
              body="Replace placeholders with live roles, JD links, and locations when Wish2Care is ready to hire publicly."
            />
          </Reveal>
          <div className="mt-12 space-y-3">
            {roles.map((role, index) => (
              <Reveal key={`${role.title}-${index}`} delay={index * 0.04}>
                <article className="flex flex-col gap-4 rounded-2xl border border-brand-line bg-brand-cream/40 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-brand-ink">
                      {role.title}
                    </h2>
                    <p className="mt-1 text-sm text-brand-grey">
                      {role.team} · {role.type} · {role.location}
                    </p>
                  </div>
                  <Link
                    href="/contact?category=hospital&audience=individual"
                    className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
                  >
                    Enquire about roles
                    <ArrowRight className="size-3.5" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
