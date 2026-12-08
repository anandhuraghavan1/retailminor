"use client";

import Link from "next/link";
import { ListChecks, Trash2 } from "lucide-react";
import { ProductVisual } from "@/components/common/ProductVisual";
import { useBasket } from "@/context/BasketContext";
import { useCart } from "@/context/CartContext";
import { PRODUCTS } from "@/services/productService";
import { formatCurrency } from "@/utils/formatCurrency";

export default function ShoppingListPage() {
  const { savedIds, removeFromList, clearList } = useBasket();
  const { items } = useCart();
  const products = PRODUCTS.filter((p) => savedIds.includes(p.id));
  const inBasket = new Set(items.map((i) => i.product.id));

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <div className="flex items-end justify-between gap-3">
        <h1 className="text-3xl font-extrabold">Shopping List</h1>
        {products.length > 0 && (
          <button type="button" onClick={clearList} className="min-h-11 text-sm font-semibold text-muted underline">
            Clear list
          </button>
        )}
      </div>

      {products.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-line bg-white px-4 py-14 text-center">
          <ListChecks className="mx-auto h-8 w-8 text-forest" />
          <p className="mt-3 font-semibold">Your list is empty</p>
          <p className="mt-1 text-sm text-muted">Save products and they will appear here for your next visit.</p>
          <Link href="/products" className="mt-5 inline-block rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white">
            Explore Products
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-6 divide-y divide-line rounded-2xl border border-line bg-white">
            {products.map((p) => (
              <li key={p.id} className="flex items-center gap-3 p-3">
                <ProductVisual image={p.image} emoji={p.emoji} alt={p.name} className="h-16 w-16 shrink-0 rounded-xl text-[10px]" />
                <div className="min-w-0 flex-1">
                  <Link href={`/product/${p.id}`} className="block text-sm font-bold hover:text-forest">{p.name}</Link>
                  <p className="text-xs text-muted">{p.unit} · {p.aisle}</p>
                  {inBasket.has(p.id) && <p className="text-xs font-semibold text-forest">In your basket</p>}
                </div>
                <p className="font-extrabold">{formatCurrency(p.price)}</p>
                <button type="button" onClick={() => removeFromList(p.id)} aria-label={`Remove ${p.name}`} className="flex h-11 w-11 items-center justify-center rounded-full text-muted hover:bg-cream hover:text-ink">
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex justify-between font-extrabold">
            <span>Estimated total ({products.length})</span>
            <span>{formatCurrency(products.reduce((sum, p) => sum + p.price, 0))}</span>
          </p>
        </>
      )}
    </section>
  );
}
