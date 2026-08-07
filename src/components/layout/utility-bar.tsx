import Link from "next/link";
import { Download, MapPin, Phone, Briefcase } from "lucide-react";
import { homeCopy } from "@/lib/copy/home";

export function UtilityBar() {
  const { utility } = homeCopy;

  return (
    <div className="bg-brand-purple-dark text-[12.5px] text-[#e7d9ef]">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-2 px-6 py-2">
        <div className="flex flex-wrap items-center gap-5">
          <a
            href="tel:"
            className="inline-flex items-center gap-1.5 opacity-90 transition-opacity hover:opacity-100 hover:text-white"
          >
            <Phone className="size-3.5" aria-hidden />
            <span>
              {utility.helplineLabel}: {utility.helplineValue}
            </span>
          </a>
          <span className="hidden opacity-35 sm:inline" aria-hidden>
            ·
          </span>
          <Link
            href="/contact#locations"
            className="inline-flex items-center gap-1.5 opacity-90 transition-opacity hover:opacity-100 hover:text-white"
          >
            <MapPin className="size-3.5" aria-hidden />
            {utility.locate}
          </Link>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/kavach"
            className="inline-flex items-center gap-1.5 opacity-90 transition-opacity hover:opacity-100 hover:text-white"
          >
            <Download className="size-3.5" aria-hidden />
            {utility.kavach}
          </Link>
          <Link
            href="/careers"
            className="inline-flex items-center gap-1.5 opacity-90 transition-opacity hover:opacity-100 hover:text-white"
          >
            <Briefcase className="size-3.5" aria-hidden />
            {utility.careers}
          </Link>
        </div>
      </div>
    </div>
  );
}
