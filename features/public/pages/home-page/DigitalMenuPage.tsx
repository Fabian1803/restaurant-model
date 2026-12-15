import {
  HeroSection,
  HowItWorksSection,
  MenuCatalogSection,
  PromoBannerSection,
} from "./components";

export function DigitalMenuPage() {
  return (
    <div className="pb-24">
      <HeroSection />
      <PromoBannerSection />
      <MenuCatalogSection />
      <HowItWorksSection />
    </div>
  );
}
