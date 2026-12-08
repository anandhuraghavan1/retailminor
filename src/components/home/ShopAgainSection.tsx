import { SectionHeading } from "@/components/common/SectionHeading";
import { ShowcaseCard } from "@/components/products/ShowcaseCard";
import type { Product } from "@/types/retail";

export function ShopAgainSection({ products }: { products: Product[] }) {
  if (products.length === 0) return null;
  return (
    <section className="reveal mx-auto max-w-[1520px] px-4">
      <SectionHeading title="Your Everyday Favourites" text="From your previous shopping trips." href="/orders" linkLabel="View Purchase History" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
        {products.map((product) => (
          <ShowcaseCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
