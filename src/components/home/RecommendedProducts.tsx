import { Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ShowcaseCard } from "@/components/products/ShowcaseCard";
import type { Product } from "@/types/retail";

export function RecommendedProducts({ products, personalized }: { products: Product[]; personalized: boolean }) {
  if (products.length === 0) return null;
  return (
    <section className="reveal mx-auto max-w-[1520px] px-4">
      <SectionHeading
        title={personalized ? "Picked Just for You" : "Popular Right Now"}
        text={personalized ? "Intelligent recommendations inspired by your shopping preferences." : "Favourites that shoppers in this store love."}
        icon={<Sparkles className="h-6 w-6 text-gold" />}
      />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-[repeat(auto-fill,minmax(170px,1fr))]">
        {products.map((product) => (
          <ShowcaseCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
