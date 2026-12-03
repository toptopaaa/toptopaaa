import type { ReactNode } from "react";
import { SectionScroll } from "@/components/section-scroll";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function SiteLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <SiteHeader />
      <SectionScroll />
      <main id="main" tabIndex={-1} className="overflow-x-clip focus:outline-none">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
