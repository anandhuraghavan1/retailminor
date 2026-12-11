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

  return {
    isLoggedIn: false,
    categories,
    recommended,
    trending,
    combos: offers.combos,
    purchaseHistory: [] as typeof products,
  };
}
