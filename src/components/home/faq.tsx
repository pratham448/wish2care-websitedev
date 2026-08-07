"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { homeCopy } from "@/lib/copy/home";
import { Reveal, SectionHeading } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function Faq() {
  const { faq } = homeCopy;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[840px] px-6">
        <Reveal>
          <SectionHeading eyebrow={faq.eyebrow} title={faq.title} />
        </Reveal>

        <div className="mt-10 space-y-3">
          {faq.items.map((item, index) => {
            const open = openIndex === index;
            return (
              <Reveal key={item.q} delay={index * 0.04}>
                <div className="rounded-2xl border border-brand-line bg-brand-cream/40">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-2 rounded-2xl"
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? null : index)}
                  >
                    <span className="text-[15px] font-semibold text-brand-ink">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        "size-5 shrink-0 text-brand-purple transition-transform duration-200",
                        open && "rotate-180"
                      )}
                      aria-hidden
                    />
                  </button>
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows] duration-200",
                      open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-brand-grey">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
