import { PRODUCTS } from "@/mock";
import { getHomeData } from "@/services/homeService";

export async function getOffers() {
  const { combos } = await getHomeData();
  const off = (p: (typeof PRODUCTS)[number]) => 1 - p.price / (p.originalPrice ?? p.price);
  return { combos, discounts: PRODUCTS.filter((p) => off(p) > 0).sort((a, b) => off(b) - off(a)) };
}
