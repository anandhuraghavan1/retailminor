"use client";

import { useState } from "react";
import { ShowcaseCard } from "@/components/products/ShowcaseCard";
import { FrequentlyBoughtTogether } from "@/components/recommendations/FrequentlyBoughtTogether";
import type { Product } from "@/types/retail";

const TABS = ["All", "Discounts", "Combos"] as const;

export function OfferTabs({ discounts, combos }: { discounts: Product[]; combos: { id: string; name: string; products: Product[] }[] }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");

  return (
    <>
      <div className="mb-6 flex gap-6 border-b border-line">
        {TABS.map((name) => (
          <button key={name} type="button" aria-pressed={tab === name} onClick={() => setTab(name)} className={`-mb-px min-h-11 border-b-2 text-sm font-semibold ${tab === name ? "border-forest text-forest" : "border-transparent text-muted"}`}>
            {name}
          </button>
        ))}
      </div>
      {discounts.length === 0 && combos.length === 0 && <p className="text-muted">No offers right now.</p>}
      {tab !== "Combos" && (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {discounts.map((product) => (
            <ShowcaseCard key={product.id} product={product} />
          ))}
        </div>
      )}
      {tab !== "Discounts" && (
        <div className="-mx-4 mt-12">
          <FrequentlyBoughtTogether combos={combos} />
        </div>
      )}
    </>
  );
}
