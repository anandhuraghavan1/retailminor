export interface Filters {
  category: string;
  brand: string;
  maxPrice: number | null;
  inStock: boolean;
  onOffer: boolean;
}

export const NO_FILTERS: Filters = { category: "All", brand: "All", maxPrice: null, inStock: false, onOffer: false };

interface Props {
  filters: Filters;
  onChange: (patch: Partial<Filters>) => void;
  categories: readonly string[];
  brands: string[];
  priceLimit: number;
}

const field = "mt-2 h-11 w-full rounded-[3px] border border-line bg-white px-3 text-sm";

export function ProductFilters({ filters, onChange, categories, brands, priceLimit }: Props) {
  return (
    <div className="space-y-6">
      <fieldset>
        <legend className="text-sm font-bold">Category</legend>
        {categories.map((category) => (
          <label key={category} className="flex min-h-9 cursor-pointer items-center gap-2.5 text-sm">
            <input type="radio" name="category" checked={filters.category === category} onChange={() => onChange({ category })} className="accent-forest" />
            {category === "All" ? "All categories" : category}
          </label>
        ))}
      </fieldset>

      <label className="block text-sm font-bold">
        Brand
        <select value={filters.brand} onChange={(e) => onChange({ brand: e.target.value })} className={`${field} font-normal`}>
          <option value="All">All brands</option>
          {brands.map((brand) => (
            <option key={brand}>{brand}</option>
          ))}
        </select>
      </label>

      <label className="block text-sm font-bold">
        Price up to ₹{filters.maxPrice ?? priceLimit}
        <input type="range" min={0} max={priceLimit} step={10} value={filters.maxPrice ?? priceLimit} onChange={(e) => onChange({ maxPrice: Number(e.target.value) >= priceLimit ? null : Number(e.target.value) })} className="mt-3 w-full accent-forest" />
      </label>

      <div>
        {([["inStock", "In stock"], ["onOffer", "On offer"]] as const).map(([key, label]) => (
          <label key={key} className="flex min-h-9 cursor-pointer items-center gap-2.5 text-sm">
            <input type="checkbox" checked={filters[key]} onChange={(e) => onChange({ [key]: e.target.checked })} className="accent-forest" />
            {label}
          </label>
        ))}
      </div>
    </div>
  );
}
