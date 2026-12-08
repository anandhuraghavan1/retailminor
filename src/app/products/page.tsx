import { Suspense } from "react";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { getCategories } from "@/services/categoryService";
import { PRODUCT_CATEGORIES, PRODUCTS } from "@/services/productService";

export default async function ProductsPage() {
  const groups = await getCategories();

  return (
    <Suspense>
      <ProductCatalog products={PRODUCTS} categories={PRODUCT_CATEGORIES} groups={groups} />
    </Suspense>
  );
}
