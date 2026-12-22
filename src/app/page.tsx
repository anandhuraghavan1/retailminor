import { CategorySection } from "@/components/home/CategorySection";
import { DiscountedProducts } from "@/components/home/DiscountedProducts";
import { FinalCta } from "@/components/home/FinalCta";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeHighlights } from "@/components/home/HomeHighlights";
import { HowItWorks } from "@/components/home/HowItWorks";
import { RecommendedProducts } from "@/components/home/RecommendedProducts";
import { ShopAgainSection } from "@/components/home/ShopAgainSection";
import { TrendingProducts } from "@/components/home/TrendingProducts";
import { WhyRetailMiner } from "@/components/home/WhyRetailMiner";
import { FrequentlyBoughtTogether } from "@/components/recommendations/FrequentlyBoughtTogether";
import { getHomeData } from "@/services/homeService";

export default async function HomePage() {
  const data = await getHomeData();

  return (
    <>
      {/* Top of the page follows the ELISA layout: hero, highlight cards, discounted products. */}
      <HeroSection categories={data.categories} />
      <HomeHighlights />
      <DiscountedProducts products={data.discounted} />

      <div className="space-y-16 pt-16 lg:space-y-24 lg:pt-24">
        <CategorySection categories={data.categories} />
        <RecommendedProducts products={data.recommended} personalized={data.isLoggedIn} />
        <TrendingProducts items={data.trending} />
        <FrequentlyBoughtTogether combos={data.combos} />
        <ShopAgainSection products={data.purchaseHistory} />
        <HowItWorks />
        <WhyRetailMiner />
        <FinalCta />
      </div>
    </>
  );
}
