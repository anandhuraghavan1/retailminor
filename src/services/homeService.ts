import { HOME_CONTENT, PRODUCTS } from "@/mock";
import type { Product } from "@/types/retail";

const byId = (id: string) => PRODUCTS.find((p) => p.id === id);
const pick = (ids: string[]) => ids.map(byId).filter((p): p is Product => Boolean(p));

/** Everything the homepage shows. Replace the body with API calls when live. */
export async function getHomeData() {
  const c = HOME_CONTENT;
  return {
    isLoggedIn: c.isLoggedIn,
    categories: c.categories,
    recommended: pick(c.isLoggedIn ? c.recommendedIds : c.popularIds),
    trending: c.trending.flatMap(({ productId, label }) => {
      const product = byId(productId);
      return product ? [{ product, label }] : [];
    }),
    combos: c.combos
      .map((combo) => ({ ...combo, products: pick(combo.productIds) }))
      .filter((combo) => combo.products.length > 1),
    purchaseHistory: c.isLoggedIn ? pick(c.purchaseHistoryIds) : [],
  };
}
