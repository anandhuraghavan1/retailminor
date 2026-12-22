"use client";

import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import { ProductVisual } from "@/components/common/ProductVisual";
import { useBasket } from "@/context/BasketContext";
import type { Product } from "@/types/retail";
import { formatCurrency } from "@/utils/formatCurrency";

/**
 * Product card in the ELISA style: heart top-left, discount badge top-right, large picture,
 * name and price at the bottom. Billing items are added by the physical basket, so there is no Add to Cart.
 * `feature` makes the large blush card with a big "% OFF".
 */
export function ShowcaseCard({
  product,
  label,
  showAisle,
  feature,
}: {
  product: Product;
  label?: string;
  showAisle?: boolean;
  feature?: boolean;
}) {
  const { savedIds, saveToList } = useBasket();
  const saved = savedIds.includes(product.id);
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  return (
    <article
      className={`group relative flex h-full w-full flex-col rounded-2xl p-4 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(0,0,0,0.07)] ${
        feature ? "bg-[#ded5d4]" : "bg-white"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <button
          type="button"
          onClick={() => saveToList([product.id], product.name)}
          disabled={saved}
          aria-label={saved ? "Saved to your list" : "Save to list"}
          title={saved ? "Saved to your list" : "Save to list"}
          className="flex h-7 w-7 items-center justify-center transition active:scale-90"
        >
          <Heart className={`h-5 w-5 ${saved ? "fill-forest text-forest" : "text-ink"}`} strokeWidth={1.8} />
        </button>
        {feature && discount > 0 ? (
          <span className="font-display text-3xl leading-none">{discount}% OFF</span>
        ) : discount > 0 ? (
          <span className="rounded-full bg-forest px-2 py-0.5 text-[10px] font-medium text-white">{discount}%</span>
        ) : label ? (
          <span className="rounded-full bg-gold px-2 py-0.5 text-[10px] font-medium text-forest">{label}</span>
        ) : null}
      </div>

      <Link href={`/product/${product.id}`} className="flex flex-1 flex-col">
        <ProductVisual
          image={product.image}
          emoji={product.emoji}
          alt={product.name}
          className={`my-3 w-full rounded-xl !bg-transparent ${feature ? "h-40 text-3xl sm:h-48" : "h-28 text-xl sm:h-32"}`}
        />
        <div className="mt-auto flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10px] text-muted">{product.brand}{showAisle ? ` · ${product.aisle}` : ""}</p>
            <h3 className="line-clamp-2 text-[13px] font-normal leading-snug">{product.name}</h3>
            <p className="mt-1 text-[11px] text-muted">
              Price:{" "}
              {discount > 0 && <s className="mr-1">{formatCurrency(product.originalPrice!)}</s>}
              <span className="text-[13px] font-semibold text-ink">{formatCurrency(product.price)}</span>
            </p>
            <p className={`mt-0.5 text-[10px] ${product.stock > product.reorderThreshold ? "text-muted" : "text-amber-700"}`}>
              {product.unit} · {product.stock === 0 ? "Out of stock" : product.stock > product.reorderThreshold ? "In stock" : `Only ${product.stock} left`}
            </p>
          </div>
          <span
            aria-hidden
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-white transition group-hover:bg-forest"
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </Link>
    </article>
  );
}
