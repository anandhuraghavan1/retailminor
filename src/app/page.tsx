import { CategorySection } from "@/components/home/CategorySection";
import { FinalCta } from "@/components/home/FinalCta";
import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { OffersSection } from "@/components/home/OffersSection";
import { RecommendedProducts } from "@/components/home/RecommendedProducts";
import { ShopAgainSection } from "@/components/home/ShopAgainSection";
import { TrendingProducts } from "@/components/home/TrendingProducts";
import { WhyRetailMiner } from "@/components/home/WhyRetailMiner";
import { FrequentlyBoughtTogether } from "@/components/recommendations/FrequentlyBoughtTogether";
import { getHomeData } from "@/services/homeService";

export default async function HomePage() {
  const data = await getHomeData();

  return (
    <div className="space-y-16 lg:space-y-24">
      <HeroSection />
      <CategorySection categories={data.categories} />
      <RecommendedProducts products={data.recommended} personalized={data.isLoggedIn} />
      <OffersSection />
      <TrendingProducts items={data.trending} />
      <FrequentlyBoughtTogether combos={data.combos} />
      <ShopAgainSection products={data.purchaseHistory} />
      <HowItWorks />
      <WhyRetailMiner />
      <FinalCta />
    </div>
  );
}
