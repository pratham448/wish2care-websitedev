import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  body: string;
  crumbs?: { label: string; href?: string }[];
};

export function PageHero({ eyebrow, title, body, crumbs }: PageHeroProps) {
  return (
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
          {crumbs?.length ? (
            <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-brand-grey-soft">
              {crumbs.map((crumb, index) => (
                <span key={`${crumb.label}-${index}`}>
                  {index > 0 ? <span className="mx-2">/</span> : null}
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-brand-purple">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-brand-ink">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
          ) : null}
          <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.09em] text-brand-green">
            <span className="inline-block h-0.5 w-5 rounded-full bg-brand-green" />
            {eyebrow}
          </p>
          <h1 className="max-w-3xl text-[2.25rem] font-bold leading-[1.15] tracking-[-0.02em] text-brand-ink sm:text-[2.75rem]">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-brand-grey">
            {body}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
