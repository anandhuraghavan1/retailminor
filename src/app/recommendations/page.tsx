"use client";

import { PageShell } from "@/components/common/PageHeader";
import { ShowcaseCard } from "@/components/products/ShowcaseCard";
import { useCart } from "@/context/CartContext";

export default function RecommendationsPage() {
  const { items, recommendations } = useCart();

  return (
    <PageShell title="Recommendations" text={items.length > 0 ? "Based on what is in your basket." : "Popular in this store."}>
      {recommendations.length === 0 ? (
        <p className="text-muted">No recommendations yet.</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {recommendations.map(({ product }) => (
            <ShowcaseCard key={product.id} product={product} showAisle />
          ))}
        </div>
      )}
    </PageShell>
  );
}
