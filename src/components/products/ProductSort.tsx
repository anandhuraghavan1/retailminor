import type { Product } from "@/types/retail";

const discount = (p: Product) => (p.originalPrice ? 1 - p.price / p.originalPrice : 0);

export const SORTS = {
  popular: { label: "Popularity", compare: (a: Product, b: Product) => b.forecastDailyDemand - a.forecastDailyDemand },
  priceAsc: { label: "Price: low to high", compare: (a: Product, b: Product) => a.price - b.price },
  priceDesc: { label: "Price: high to low", compare: (a: Product, b: Product) => b.price - a.price },
  discount: { label: "Discount", compare: (a: Product, b: Product) => discount(b) - discount(a) },
};

export type SortKey = keyof typeof SORTS;

export function ProductSort({ value, onChange }: { value: SortKey; onChange: (value: SortKey) => void }) {
  return (
    <select aria-label="Sort products" value={value} onChange={(e) => onChange(e.target.value as SortKey)} className="h-11 min-w-0 rounded-[3px] border border-line bg-white px-3 text-sm">
      {Object.entries(SORTS).map(([key, sort]) => (
        <option key={key} value={key}>{sort.label}</option>
      ))}
    </select>
  );
}
