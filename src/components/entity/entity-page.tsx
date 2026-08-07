import Link from "next/link";
import { ArrowRight, Check, MapPin, Clock3 } from "lucide-react";
import { groupDoctorsByDepartment } from "@/lib/entities/doctors";
import type { EntityPageData } from "@/lib/entities/types";
import { buttonVariants } from "@/components/ui/button";
import { Reveal, SectionHeading } from "@/components/ui/reveal";
import { EntityFaq } from "@/components/entity/entity-faq";
import { cn } from "@/lib/utils";

type EntityPageProps = {
  entity: EntityPageData;
};

export function EntityPage({ entity }: EntityPageProps) {
  const enquiryHref = `/contact?category=${encodeURIComponent(entity.enquiryCategory)}`;
  const doctorGroups = entity.doctors
    ? groupDoctorsByDepartment(entity.doctors)
    : [];

  return (
    <>
      <section className="relative overflow-hidden bg-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(800px 420px at 90% 0%, rgba(98,42,127,0.10), transparent 60%), radial-gradient(640px 360px at 0% 100%, rgba(6,112,104,0.08), transparent 55%)",
          }}
        />
        <div className="relative mx-auto max-w-[1240px] px-6 py-14 lg:py-20">
          <Reveal>
            <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-brand-grey-soft">
              <Link href="/" className="hover:text-brand-purple">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-brand-ink">{entity.name}</span>
            </nav>
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.09em] text-brand-green">
              <span className="inline-block h-0.5 w-5 rounded-full bg-brand-green" />
              {entity.eyebrow}
              {entity.tier === "flagship" ? (
                <span className="rounded-full bg-brand-purple-tint px-2 py-0.5 text-[10px] font-bold text-brand-purple">
                  Flagship
                </span>
              ) : null}
            </p>
            <h1 className="max-w-3xl text-[2.25rem] font-bold leading-[1.15] tracking-[-0.02em] text-brand-ink sm:text-[2.75rem]">
              {entity.headline}
            </h1>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-brand-grey">
              {entity.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={enquiryHref} className={cn(buttonVariants())}>
                {entity.cta.label}
                <ArrowRight className="size-3.5" aria-hidden />
              </Link>
              <Link
                href="#overview"
                className={cn(buttonVariants({ variant: "secondary" }))}
              >
                Read overview
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {entity.stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.05}>
                <div className="rounded-2xl border border-brand-line bg-brand-cream/70 px-4 py-5">
                  <p className="text-2xl font-bold text-brand-purple">{stat.value}</p>
                  <p className="mt-1 text-sm text-brand-grey">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="overview" className="scroll-mt-24 bg-brand-cream py-20">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Overview"
                title={`What ${entity.name} covers`}
              />
              <div className="mt-6 space-y-4">
                {entity.overview.map((paragraph) => (
                  <p key={paragraph} className="text-[15.5px] leading-relaxed text-brand-grey">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="rounded-[28px] border border-brand-line bg-white p-6 shadow-sm sm:p-8">
                <h3 className="text-lg font-semibold text-brand-ink">Who it is for</h3>
                <ul className="mt-5 space-y-4">
                  {entity.whoFor.map((item) => (
                    <li key={item.title} className="rounded-2xl bg-brand-cream/80 p-4">
                      <p className="font-semibold text-brand-ink">{item.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-brand-grey">
                        {item.text}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {entity.deepSections?.length ? (
        <section className="bg-white py-20">
          <div className="mx-auto max-w-[1240px] px-6">
            <Reveal>
              <SectionHeading
                eyebrow="Programme depth"
                title={`How ${entity.name} is organised`}
                body="Built with clear blocks so any part can grow into its own destination later."
              />
            </Reveal>
            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {entity.deepSections.map((section, index) => (
                <Reveal key={section.id} delay={index * 0.05}>
                  <article
                    id={section.id}
                    className="h-full rounded-2xl border border-brand-line bg-brand-cream/50 p-6"
                  >
                    <h3 className="text-lg font-semibold text-brand-ink">
                      {section.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-brand-grey">
                      {section.body}
                    </p>
                    {section.bullets?.length ? (
                      <ul className="mt-4 space-y-2">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-sm text-brand-ink"
                          >
                            <Check className="mt-0.5 size-4 shrink-0 text-brand-green" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1240px] px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Services"
              title="Departments and service areas"
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {entity.departments.map((department, index) => (
              <Reveal key={department.name} delay={index * 0.03}>
                <article className="h-full rounded-2xl border border-brand-line bg-brand-cream/40 p-5 transition-all hover:bg-white hover:shadow-sm">
                  <h3 className="text-[15px] font-semibold text-brand-ink">
                    {department.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-grey">
                    {department.summary}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-cream py-20">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <Reveal className="lg:col-span-1">
              <SectionHeading
                align="left"
                eyebrow="On site"
                title="Facilities and practical details"
              />
            </Reveal>
            <Reveal delay={0.05} className="lg:col-span-2">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-brand-line bg-white p-6">
                  <h3 className="font-semibold text-brand-ink">Facilities</h3>
                  <ul className="mt-4 space-y-3">
                    {entity.facilities.map((item) => (
                      <li key={item} className="flex gap-2 text-sm text-brand-grey">
                        <Check className="mt-0.5 size-4 shrink-0 text-brand-green" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-4">
                  <div className="rounded-2xl border border-brand-line bg-white p-6">
                    <h3 className="font-semibold text-brand-ink">Location & timings</h3>
                    <div className="mt-4 space-y-3 text-sm text-brand-grey">
                      <p className="flex gap-2">
                        <MapPin className="mt-0.5 size-4 shrink-0 text-brand-purple" />
                        <span>
                          <strong className="text-brand-ink">{entity.location.centre}</strong>
                          <br />
                          {entity.location.address}
                        </span>
                      </p>
                      <p className="flex gap-2">
                        <Clock3 className="mt-0.5 size-4 shrink-0 text-brand-purple" />
                        {entity.location.timings}
                      </p>
                      {entity.location.notes ? (
                        <p className="rounded-xl bg-brand-cream px-3 py-2 text-xs text-brand-grey-soft">
                          {entity.location.notes}
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-brand-line bg-white p-6">
                    <h3 className="font-semibold text-brand-ink">Standards</h3>
                    <ul className="mt-4 space-y-2">
                      {entity.accreditation.map((item) => (
                        <li key={item} className="text-sm text-brand-grey">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {doctorGroups.length ? (
        <section className="bg-white py-20">
          <div className="mx-auto max-w-[1240px] px-6">
            <Reveal>
              <SectionHeading
                eyebrow="Doctor panel"
                title="Consultants by department"
                body="Sourced from the Wish2Care Doctor Panel Master List. Photos can be added as assets are supplied."
              />
            </Reveal>
            <div className="mt-12 space-y-8">
              {doctorGroups.map((group, index) => (
                <Reveal key={group.department} delay={index * 0.03}>
                  <div>
                    <h3 className="mb-4 text-lg font-semibold text-brand-purple">
                      {group.department}
                    </h3>
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      {group.members.map((doctor) => (
                        <article
                          key={doctor.name}
                          className="rounded-2xl border border-brand-line bg-brand-cream/40 p-5"
                        >
                          <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-brand-purple-tint text-xs font-bold text-brand-purple">
                            {doctor.name
                              .replace("Dr. ", "")
                              .split(" ")
                              .slice(0, 2)
                              .map((part) => part[0])
                              .join("")}
                          </div>
                          <h4 className="font-semibold text-brand-ink">{doctor.name}</h4>
                          <p className="mt-1 text-sm font-medium text-brand-green">
                            {doctor.role}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-brand-grey">
                            {doctor.qualifications}
                          </p>
                          <p className="mt-2 text-xs text-brand-grey-soft">
                            Experience: {doctor.experience}
                          </p>
                        </article>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <EntityFaq items={entity.faqs} />

      <section className="bg-brand-cream py-16">
        <div className="mx-auto max-w-[1240px] px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Connected care"
              title="Continue through the ecosystem"
            />
          </Reveal>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {entity.crossLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-brand-line bg-white px-4 py-2 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-purple/30 hover:text-brand-purple"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-purple py-16">
        <div className="mx-auto max-w-[1240px] px-6 text-center">
          <Reveal>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              {entity.cta.title}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/75">{entity.cta.body}</p>
            <Link
              href={enquiryHref}
              className={cn(buttonVariants({ variant: "onDark" }), "mt-7")}
            >
              {entity.cta.label}
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
