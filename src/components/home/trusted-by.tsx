import { homeCopy } from "@/lib/copy/home";
import { Reveal } from "@/components/ui/reveal";

export function TrustedBy() {
  const { trustedBy } = homeCopy;

  return (
    <section className="border-y border-brand-line bg-white py-12">
      <div className="mx-auto max-w-[1240px] px-6">
        <Reveal>
          <p className="text-center text-xs font-bold uppercase tracking-[0.09em] text-brand-grey-soft">
            {trustedBy.eyebrow}
          </p>
          <p className="mt-2 text-center text-sm font-medium text-brand-ink">
            {trustedBy.title}
          </p>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {trustedBy.items.map((item) => (
              <li
                key={item}
                className="rounded-full border border-brand-line bg-brand-cream/70 px-4 py-2 text-[13px] font-semibold text-brand-ink"
              >
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
