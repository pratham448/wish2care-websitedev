import type { ReactNode } from "react";
import { UtilityBar } from "@/components/layout/utility-bar";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <UtilityBar />
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
