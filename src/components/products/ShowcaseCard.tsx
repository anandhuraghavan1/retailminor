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
    <article className="group relative flex h-full w-full flex-col rounded-xl border border-line bg-white p-2 transition hover:shadow-md">
      {label && <span className="absolute left-3 top-3 z-10 rounded-full bg-gold px-1.5 py-0.5 text-[9px] font-bold">{label}</span>}
      <Link href={`/product/${product.id}`}>
        <ProductVisual image={product.image} emoji={product.emoji} alt={product.name} className="h-20 w-full rounded-lg text-base sm:h-24" />
        <p className="mt-1.5 text-[10px] text-muted">{product.brand}</p>
        <h3 className="line-clamp-2 min-h-7 text-xs font-bold leading-tight">{product.name}</h3>
      </Link>
      <p className="mt-0.5 text-[10px] text-muted">{product.unit}{showAisle ? ` · ${product.aisle}` : ""}</p>
      <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5">
        <span className="text-sm font-extrabold">{formatCurrency(product.price)}</span>
        {discount > 0 && (
          <>
            <s className="text-[10px] text-muted">{formatCurrency(product.originalPrice!)}</s>
            <span className="text-[10px] font-bold text-forest">{discount}% off</span>
          </>
        )}
      </p>
      <p className={`mb-1.5 mt-0.5 text-[10px] font-medium ${product.stock > product.reorderThreshold ? "text-forest" : "text-amber-700"}`}>
        {product.stock === 0 ? "Out of stock" : product.stock > product.reorderThreshold ? "In stock" : `Only ${product.stock} left`}
      </p>
      <button type="button" onClick={() => saveToList([product.id], product.name)} disabled={saved} className="mt-auto flex h-7 items-center justify-center gap-1 rounded-[3px] border border-forest text-[11px] font-semibold text-forest transition hover:bg-forest hover:text-white disabled:border-line disabled:text-muted disabled:hover:bg-transparent">
        {saved ? <BookmarkCheck className="h-3 w-3" /> : <Bookmark className="h-3 w-3" />}
        {saved ? "Saved" : "Save to list"}
      </button>
    </article>
  );
}
