import { DigitalSection } from "@/components/home/digital-section";
import { FinalCta } from "@/components/home/final-cta";
import { HomeHero } from "@/components/home/hero";
import { IndividualProductsSection, BusinessProductsSection } from "@/components/home/product-sections";
import { InsuranceFinder } from "@/components/home/insurance-finder";
import { InstitutionalPreview } from "@/components/home/institutional-preview";
import { InvestorsPreview } from "@/components/home/investors-preview";
import { LocationSection } from "@/components/home/location-section";
import { NewsPreview } from "@/components/home/news-preview";
import { QuickAccess } from "@/components/home/quick-access";

export default function Home() {
  return (
    <>
      <HomeHero />
      <QuickAccess />
      <InsuranceFinder />
      <IndividualProductsSection />
      <BusinessProductsSection />
      <DigitalSection />
      <LocationSection />
      <InstitutionalPreview />
      <InvestorsPreview />
      <NewsPreview />
      <FinalCta />
    </>
  );
}
