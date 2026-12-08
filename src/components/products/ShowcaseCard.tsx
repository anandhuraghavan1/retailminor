"use client";

import Link from "next/link";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { ProductVisual } from "@/components/common/ProductVisual";
import { useBasket } from "@/context/BasketContext";
import type { Product } from "@/types/retail";
import { formatCurrency } from "@/utils/formatCurrency";

/** Homepage product card. Billing items are added by the physical basket, so there is no Add to Cart. */
export function ShowcaseCard({ product, label, showAisle }: { product: Product; label?: string; showAisle?: boolean }) {
  const { savedIds, saveToList } = useBasket();
  const saved = savedIds.includes(product.id);
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-white p-3 transition hover:shadow-lg">
      {label && <span className="absolute left-5 top-5 z-10 rounded-full bg-gold px-2.5 py-1 text-[11px] font-bold">{label}</span>}
      <Link href={`/product/${product.id}`}>
        <ProductVisual image={product.image} emoji={product.emoji} alt={product.name} className="aspect-square rounded-xl text-xl" />
        <p className="mt-3 text-xs text-muted">{product.brand}</p>
        <h3 className="line-clamp-2 min-h-10 text-sm font-bold">{product.name}</h3>
      </Link>
      <p className="mt-1 text-xs text-muted">{product.unit}</p>
      {showAisle && <p className="mt-0.5 text-xs font-medium">{product.aisle}</p>}
      <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
        <span className="text-lg font-extrabold">{formatCurrency(product.price)}</span>
        {discount > 0 && (
          <>
            <s className="text-xs text-muted">{formatCurrency(product.originalPrice!)}</s>
            <span className="text-xs font-bold text-forest">{discount}% off</span>
          </>
        )}
      </p>
      <p className={`mb-3 mt-1 text-xs font-medium ${product.stock > product.reorderThreshold ? "text-forest" : "text-amber-700"}`}>
        {product.stock === 0 ? "Out of stock" : product.stock > product.reorderThreshold ? "In stock" : `Only ${product.stock} left`}
      </p>
      <button type="button" onClick={() => saveToList([product.id], product.name)} disabled={saved} className="mt-auto flex min-h-11 items-center justify-center gap-1.5 rounded-[3px] border border-forest text-xs font-semibold text-forest transition hover:bg-forest hover:text-white disabled:border-line disabled:text-muted disabled:hover:bg-transparent">
        {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
        {saved ? "Saved" : "Save to list"}
      </button>
    </article>
  );
}
