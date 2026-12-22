import { getCategories } from "@/services/categoryService";
import { getOffers } from "@/services/offerService";
import { getProductsFromDb } from "@/lib/productsDb";

export async function getHomeData() {
  const [categories, products, offers] = await Promise.all([
    getCategories(),
    getProductsFromDb(),
    getOffers(),
  ]);

  const recommended = products.slice(0, 8);
  const trending = products.slice(0, 4).map((product) => ({
    product,
    label: (product.offerLabel ? "Special Offer" : "Trending") as
      | "Trending"
      | "Bestseller"
      | "Special Offer",
  }));

  // Biggest discounts first; falls back to the first products when nothing is on offer.
  const discountOf = (p: (typeof products)[number]) => (p.originalPrice && p.originalPrice > p.price ? 1 - p.price / p.originalPrice : 0);
  const onOffer = products.filter((p) => discountOf(p) > 0).sort((a, b) => discountOf(b) - discountOf(a));
  const discounted = (onOffer.length ? onOffer : products).slice(0, 4);

  return {
    isLoggedIn: false,
    discounted,
    categories,
    recommended,
    trending,
    combos: offers.combos,
    purchaseHistory: [] as typeof products,
  };
}
