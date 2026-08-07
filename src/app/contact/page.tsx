import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import { ContactForm } from "@/components/contact/contact-form";
import { Reveal, SectionHeading } from "@/components/ui/reveal";
import { entities } from "@/lib/entities/data";

export const metadata: Metadata = {
  title: "Contact & Enquiry | Wish2Care",
  description:
    "One enquiry form for the Wish2Care ecosystem. Choose your audience and the service area you need.",
};

type PageProps = {
  searchParams: Promise<{ category?: string; audience?: string }>;
};

export default async function ContactPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const categories = entities.map((entity) => ({
    value: entity.enquiryCategory,
    label: entity.name,
  }));

  return (
    <SiteShell>
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[840px] px-6">
          <Reveal>
            <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-brand-grey-soft">
              <Link href="/" className="hover:text-brand-purple">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-brand-ink">Contact</span>
            </nav>
            <SectionHeading
              align="left"
              eyebrow="Contact / Enquiry"
              title="One form. The right team."
              body="Tell us whether you are a family, school, or employer, and which part of Wish2Care you need. We route from there."
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-10 rounded-[28px] border border-brand-line bg-brand-cream/50 p-6 sm:p-8">
              <ContactForm
                categories={categories}
                initialCategory={params.category}
                initialAudience={params.audience}
              />
            </div>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}
