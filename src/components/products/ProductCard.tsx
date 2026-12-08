"use client";

import React from "react";
import Link from "next/link";
import { Plus, ScanBarcode, Star } from "lucide-react";
import { Product } from "@/types/retail";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, items } = useCart();
  const inCartQty =
    items.find((i) => i.product.id === product.id)?.quantity ?? 0;
  const isLowStock = product.stock <= product.reorderThreshold;

  return (
    <div className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-2">
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
            {product.category}
          </span>
          {product.offerLabel ? (
            <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
              {product.offerLabel}
            </span>
          ) : isLowStock ? (
            <span className="rounded-md bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-800">
              Low Stock ({product.stock})
            </span>
          ) : null}
        </div>

        <Link
          href={`/product/${product.id}`}
          className={`mt-3 flex h-32 items-center justify-center rounded-xl transition group-hover:scale-[1.02] ${product.accentBg}`}
        >
          <span className="text-6xl select-none" role="img" aria-label={product.name}>
            {product.emoji}
          </span>
        </Link>

        <div className="mt-3.5">
          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span>{product.brand}</span>
            <span className="inline-flex items-center gap-0.5 font-semibold text-slate-700">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              {product.rating}
            </span>
          </div>

          <Link
            href={`/product/${product.id}`}
            className="mt-1 block text-sm font-bold text-slate-900 hover:text-emerald-700 line-clamp-1"
          >
            {product.name}
          </Link>

          <p className="mt-0.5 text-xs text-slate-500">
            {product.unit} · {product.weightGrams}g · {product.aisle}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-extrabold text-slate-900 tabular-nums">
              ₹{product.price}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-slate-400 line-through tabular-nums">
                ₹{product.originalPrice}
              </span>
            )}
          </div>
          <p className="flex items-center gap-1 font-mono text-[10px] text-slate-400">
            <ScanBarcode className="h-3 w-3" />
            {product.barcode}
          </p>
        </div>

        <button
          type="button"
          onClick={() => addItem(product, 1, "web")}
          className="inline-flex items-center gap-1 rounded-xl bg-emerald-700 px-3 py-2 text-xs font-bold text-white shadow-2xs transition hover:bg-emerald-800 active:scale-95"
        >
          <Plus className="h-3.5 w-3.5" />
          {inCartQty > 0 ? `In Basket (${inCartQty})` : "Add"}
        </button>
      </div>
    </div>
  );
}
