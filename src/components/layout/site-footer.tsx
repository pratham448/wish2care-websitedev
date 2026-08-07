import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { homeCopy } from "@/lib/copy/home";

export function SiteFooter() {
  const { footer } = homeCopy;

  return (
    <footer className="bg-brand-ink text-white">
      <div className="mx-auto max-w-[1240px] px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_repeat(4,1fr)]">
          <div>
            <Link href="/" aria-label="Wish2Care home" className="inline-block">
              <Logo
                variant="full"
                className="brightness-0 invert"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              {footer.blurb}
            </p>
          </div>

          {footer.columns.map((column) => (
            <div key={column.title}>
              <h5 className="text-sm font-semibold text-white">{column.title}</h5>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-white/60 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[12.5px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Wish2Care. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Use
            </Link>
            <Link href="/sitemap" className="hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
