import { SectionHeading } from "@/components/common/SectionHeading";
import { ShowcaseCard } from "@/components/products/ShowcaseCard";
import type { TrendingEntry } from "@/types/home";
import type { Product } from "@/types/retail";

export function TrendingProducts({ items }: { items: { product: Product; label: TrendingEntry["label"] }[] }) {
  if (items.length === 0) return null;
  return (
    <section className="reveal mx-auto max-w-[1520px] px-4">
      <SectionHeading title="Trending in Your Supermarket" text="Discover what shoppers are loving right now." href="/products" linkLabel="View All Products" />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-[repeat(auto-fill,minmax(170px,1fr))]">
        {items.map(({ product, label }) => (
          <ShowcaseCard key={product.id} product={product} label={label} />
        ))}
      </div>
    </section>
  );
}
