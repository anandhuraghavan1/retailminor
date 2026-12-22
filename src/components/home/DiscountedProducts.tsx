import Link from "next/link";
import { ShoppingBasket } from "lucide-react";
import { ShowcaseCard } from "@/components/products/ShowcaseCard";
import type { Product } from "@/types/retail";

/** Sand panel with the biggest discounts: one large feature card and three regular ones. */
export function DiscountedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null;
  return (
    <section className="mx-auto max-w-[1520px] rounded-t-[22px] bg-cream px-5 pb-16 pt-12 sm:px-14">
      <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-[34px] leading-tight sm:text-[46px]">Discounted products</h2>
        <Link
          href="/offers"
          className="inline-flex items-center gap-2 rounded-full bg-forest px-[18px] py-2.5 text-xs text-white transition hover:bg-wine-dark"
        >
          Open Store <ShoppingBasket className="h-3.5 w-3.5" />
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product, i) => (
          <ShowcaseCard key={product.id} product={product} feature={i === 0} />
        ))}
      </div>
    </section>
  );
}
