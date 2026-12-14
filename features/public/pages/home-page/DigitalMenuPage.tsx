"use client";

import { useMemo } from "react";
import { useMenuStore } from "@/features/public/context/menu-store";
import {
  HeroSection,
  HowItWorksSection,
  MenuCatalogSection,
  PromoBannerSection,
} from "./components";

export function DigitalMenuPage() {
  const { shiftContent } = useMenuStore();

  const promoItem = useMemo(
    () =>
      shiftContent.items.find(
        (item) => item.id === shiftContent.promoBanner.itemId
      ),
    [shiftContent]
  );

  return (
    <div className="pb-24">
      <HeroSection promoItem={promoItem} />
      <PromoBannerSection />
      <MenuCatalogSection />
      <HowItWorksSection />
    </div>
  );
}
