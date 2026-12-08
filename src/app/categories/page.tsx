import Link from "next/link";
import { PageShell } from "@/components/common/PageHeader";
import { ProductVisual } from "@/components/common/ProductVisual";
import { getCategories } from "@/services/categoryService";

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <PageShell title="Categories" text="Find every aisle in the store.">
      {categories.length === 0 ? (
        <p className="text-muted">No categories yet.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {categories.map((category) => (
            <li key={category.name}>
              <Link href={`/products?${category.query}`} className="group block rounded-[10px] border border-line bg-white p-3 hover:border-forest">
                <ProductVisual image={category.image} emoji={category.emoji} alt={category.name} className="aspect-[4/3] rounded-[3px] text-xl" />
                <h2 className="mt-3 font-bold">{category.name}</h2>
                <p className="text-sm text-muted">{category.aisles} · {category.count} {category.count === 1 ? "product" : "products"}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}
