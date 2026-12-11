import {
  extractArray,
  fetchBackend,
  type BackendCategory,
} from "@/lib/backendApi";
import { getProductsFromDb } from "@/lib/productsDb";
import type { HomeCategory } from "@/types/home";

export interface CategoryCardItem extends HomeCategory {
  slug: string;
  description: string;
  count: number;
  aisles: string;
  image?: string;
}

export async function getCategories(): Promise<CategoryCardItem[]> {
  const [catPayload, products] = await Promise.all([
    fetchBackend<unknown>("/categories"),
    getProductsFromDb(),
  ]);

  const rawCategories = extractArray<BackendCategory>(catPayload, [
    "categories",
    "data",
  ])
    .filter((c) => c.visible === true)
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

  return rawCategories.map((cat) => {
    const matching = products.filter(
      (p) => p.category.toLowerCase() === cat.name.toLowerCase()
    );
    const aisles = Array.from(
      new Set(matching.map((p) => p.aisle.split(" · ")[0]).filter(Boolean))
    );
    const slug =
      cat.slug ||
      cat.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    return {
      name: cat.name,
      slug,
      emoji: matching[0]?.emoji || "🛒",
      query: cat.name,
      productIds: matching.map((p) => p.id),
      description: cat.description || `${matching.length} active items`,
      count: matching.length,
      aisles: cat.aisle || aisles.join(", ") || "Main Aisle",
      image: cat.image,
    };
  });
}
