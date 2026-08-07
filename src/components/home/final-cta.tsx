import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeCopy } from "@/lib/copy/home";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function FinalCta() {
  const { finalCta } = homeCopy;

  return (
    <section className="bg-brand-green py-20">
      <div className="mx-auto max-w-[1240px] px-6 text-center">
        <Reveal>
          <h2 className="text-[1.75rem] font-bold tracking-[-0.015em] text-white sm:text-[2rem]">
            {finalCta.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15.5px] text-white/80">
            {finalCta.body}
          </p>
          <Link
            href="/contact"
            className={cn(buttonVariants({ variant: "onDark" }), "mt-8")}
          >
            {finalCta.cta}
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
