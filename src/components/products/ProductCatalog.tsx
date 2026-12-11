"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { type Filters, NO_FILTERS, ProductFilters } from "@/components/products/ProductFilters";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductSort, type SortKey, SORTS } from "@/components/products/ProductSort";
import type { Product } from "@/types/retail";

interface Props {
  products: Product[];
  categories: readonly string[];
  groups: { name: string; productIds: string[] }[];
}

export function ProductCatalog({ products, categories, groups }: Props) {
  const params = useSearchParams();
  const [groupName, setGroupName] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [sort, setSort] = useState<SortKey>("popular");
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    setQuery(params.get("q") ?? "");
    setGroupName(params.get("group"));
    setFilters({ ...NO_FILTERS, category: params.get("category") ?? "All" });
  }, [params]);

  const q = query.trim().toLowerCase();
  const group = groups.find((g) => g.name === groupName);
  const shown = products
    .filter(
      (p) =>
        (!group || group.productIds.includes(p.id)) &&
        (!q || [p.name, p.brand, p.barcode, ...p.tags].some((text) => text.toLowerCase().includes(q))) &&
        (filters.category === "All" || p.category === filters.category) &&
        (filters.brand === "All" || p.brand === filters.brand) &&
        (filters.maxPrice === null || p.price <= filters.maxPrice) &&
        (!filters.inStock || p.stock > 0) &&
        (!filters.onOffer || (p.originalPrice ?? 0) > p.price || Boolean(p.offerLabel))
    )
    .sort(SORTS[sort].compare);

  const reset = () => {
    setQuery("");
    setGroupName(null);
    setFilters(NO_FILTERS);
  };

  const panel = (
    <ProductFilters
      filters={filters}
      onChange={(patch) => {
        if (patch.category) setGroupName(null);
        setFilters((prev) => ({ ...prev, ...patch }));
      }}
      categories={categories}
      brands={Array.from(new Set(products.map((p) => p.brand))).sort()}
      priceLimit={Math.ceil(Math.max(0, ...products.map((p) => p.price)) / 10) * 10}
    />
  );

  return (
    <div className="mx-auto max-w-[1520px] px-4 py-8">
      <h1 className="text-3xl font-extrabold">Shop products</h1>
      <p className="mt-1 text-muted" aria-live="polite">
        {shown.length} {shown.length === 1 ? "product" : "products"}
        {group && ` in ${group.name}`}
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <div className="relative min-w-full flex-1 sm:min-w-0">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search products" placeholder="Search products, brands or barcodes" className="h-11 w-full rounded-[3px] border border-line bg-white pl-10 pr-3 text-sm outline-none focus:border-forest" />
        </div>
        <button type="button" onClick={() => setSheetOpen(true)} className="flex h-11 flex-1 items-center justify-center gap-2 rounded-[3px] border border-line bg-white px-4 text-sm font-semibold sm:flex-none lg:hidden">
          <SlidersHorizontal className="h-4 w-4" /> Filters
        </button>
        <ProductSort value={sort} onChange={setSort} />
      </div>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[230px_1fr]">
        <aside className="hidden lg:block">
          {panel}
          <button type="button" onClick={reset} className="mt-4 text-sm font-medium underline underline-offset-4">Clear filters</button>
        </aside>

        {shown.length > 0 ? (
          <ProductGrid products={shown} />
        ) : (
          <div className="rounded-[10px] border border-dashed border-line bg-white px-4 py-16 text-center">
            <p className="font-semibold">{products.length === 0 ? "No products yet" : "No products match your filters"}</p>
            {products.length > 0 && (
              <button type="button" onClick={reset} className="mt-4 h-11 rounded-[3px] bg-forest px-5 text-sm font-semibold text-white">Clear filters</button>
            )}
          </div>
        )}
      </div>

      {sheetOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end lg:hidden">
          <button type="button" aria-label="Close filters" onClick={() => setSheetOpen(false)} className="flex-1 bg-ink/50" />
          <div role="dialog" aria-label="Filters" className="animate-rise max-h-[80vh] overflow-y-auto rounded-t-[10px] bg-cream p-5">
            {panel}
            <div className="mt-5 flex gap-3">
              <button type="button" onClick={reset} className="h-12 flex-1 rounded-[3px] border border-line bg-white text-sm font-semibold">Clear</button>
              <button type="button" onClick={() => setSheetOpen(false)} className="h-12 flex-1 rounded-[3px] bg-forest text-sm font-semibold text-white">Show {shown.length}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
