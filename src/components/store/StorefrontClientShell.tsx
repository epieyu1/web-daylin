"use client";

import { useCallback, useState } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { RunwayShowcaseHero } from "@/components/store/RunwayShowcaseHero";
import { InteractiveScrollShowcase } from "@/components/store/InteractiveScrollShowcase";
import { QuickLookModal } from "@/components/store/QuickLookModal";
import { useBag } from "@/components/store/BagContext";
import { RAIL_GARMENTS, type RailGarment } from "@/content/rail-data";

export function StorefrontClientShell() {
  const { addItem, buyNow } = useBag();
  const [quickLookGarment, setQuickLookGarment] = useState<RailGarment | null>(
    null
  );

  const handleStepQuickLook = useCallback((delta: number) => {
    setQuickLookGarment((curr) => {
      if (!curr) return null;
      const idx = RAIL_GARMENTS.findIndex((g) => g.id === curr.id);
      if (idx === -1) return curr;
      const nextIdx = (idx + delta + RAIL_GARMENTS.length) % RAIL_GARMENTS.length;
      return RAIL_GARMENTS[nextIdx];
    });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <SiteHeader />
      <main id="contenido" className="flex-1">
        <RunwayShowcaseHero />
        <InteractiveScrollShowcase onQuickLook={setQuickLookGarment} />
      </main>
      <SiteFooter />

      <QuickLookModal
        garment={quickLookGarment}
        onClose={() => setQuickLookGarment(null)}
        onAddToBag={(g, size) => addItem(g, size, 1)}
        onBuyNow={(g, size) => buyNow(g, size, 1)}
        onStepGarment={handleStepQuickLook}
      />
    </div>
  );
}
