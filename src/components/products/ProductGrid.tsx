import { ShowcaseCard } from "@/components/products/ShowcaseCard";
import type { Product } from "@/types/retail";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-[repeat(auto-fill,minmax(170px,1fr))]">
      {products.map((product) => (
        <ShowcaseCard key={product.id} product={product} showAisle />
      ))}
    </div>
  );
}
