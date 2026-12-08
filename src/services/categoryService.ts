import { HOME_CONTENT, PRODUCTS } from "@/mock";

export async function getCategories() {
  return HOME_CONTENT.categories.map((category) => {
    const products = PRODUCTS.filter((p) => category.productIds.includes(p.id));
    const aisles = Array.from(new Set(products.map((p) => p.aisle.split(" · ")[0])));
    return { ...category, count: products.length, aisles: aisles.join(", ") };
  });
}
