import { Suspense } from "react";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { getCategories } from "@/services/categoryService";
import { getProductsFromDb } from "@/lib/productsDb";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const [groups, products] = await Promise.all([
    getCategories(),
    getProductsFromDb(),
  ]);

  const categories = ["All", ...groups.map((g) => g.name)];

  return (
    <Suspense>
      <ProductCatalog
        products={products}
        categories={categories}
        groups={groups}
      />
    </Suspense>
  );
}
