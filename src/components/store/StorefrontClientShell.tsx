"use client";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { RunwayShowcaseHero } from "@/components/store/RunwayShowcaseHero";
import { InteractiveScrollShowcase } from "@/components/store/InteractiveScrollShowcase";

export function StorefrontClientShell() {
  return (
    <div className="flex min-h-screen flex-col bg-[#E9DFD6] text-[#0F0F0F]">
      <SiteHeader />
      <main id="contenido" className="flex-1">
        <RunwayShowcaseHero />
        <InteractiveScrollShowcase />
      </main>
      <SiteFooter />
    </div>
  );
}
