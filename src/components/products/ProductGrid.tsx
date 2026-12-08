import { ShowcaseCard } from "@/components/products/ShowcaseCard";
import type { Product } from "@/types/retail";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
      {products.map((product) => (
        <ShowcaseCard key={product.id} product={product} showAisle />
      ))}
    </div>
  );
}
