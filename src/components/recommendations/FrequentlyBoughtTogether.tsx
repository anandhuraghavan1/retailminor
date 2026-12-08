"use client";

import { SectionHeading } from "@/components/common/SectionHeading";
import { useBasket } from "@/context/BasketContext";
import type { Product } from "@/types/retail";
import { formatCurrency } from "@/utils/formatCurrency";

export function FrequentlyBoughtTogether({ combos }: { combos: { id: string; name: string; products: Product[] }[] }) {
  const { saveToList } = useBasket();
  if (combos.length === 0) return null;

  return (
    <section className="reveal mx-auto max-w-[1520px] px-4">
      <SectionHeading title="Better Together" text="Combinations shoppers often pick up in one trip." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {combos.map((combo) => (
          <article key={combo.id} className="flex flex-col rounded-2xl border border-line bg-white p-5">
            <p aria-hidden className="flex justify-center gap-2 rounded-xl bg-cream py-6 text-4xl">
              {combo.products.map((p) => <span key={p.id}>{p.emoji}</span>)}
            </p>
            <h3 className="mt-4 font-bold">{combo.name}</h3>
            <ul className="mb-4 mt-2 space-y-1 text-sm text-muted">
              {combo.products.map((p) => (
                <li key={p.id} className="flex justify-between gap-2">
                  <span className="truncate">{p.name}</span>
                  <span>{formatCurrency(p.price)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-auto flex justify-between border-t border-line pt-3 font-extrabold">
              <span>Together</span>
              <span>{formatCurrency(combo.products.reduce((sum, p) => sum + p.price, 0))}</span>
            </p>
            <button type="button" onClick={() => saveToList(combo.products.map((p) => p.id), combo.name)} className="mt-3 min-h-11 rounded-[3px] bg-forest text-sm font-semibold text-white transition hover:bg-ink">
              Save combo to list
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
