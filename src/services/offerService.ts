import {
  extractArray,
  fetchBackend,
  type BackendOffer,
} from "@/lib/backendApi";
import { getProductsFromDb } from "@/lib/productsDb";
import type { Product } from "@/types/retail";

export interface OfferCombo {
  id: string;
  name: string;
  title: string;
  subtitle: string;
  savePercent: number;
  products: Product[];
}

export async function getOffers() {
  const [offersPayload, products] = await Promise.all([
    fetchBackend<unknown>("/offers"),
    getProductsFromDb(),
  ]);

  const activeOffers = extractArray<BackendOffer>(offersPayload, [
    "offers",
    "data",
  ]).filter((o) => o.status === "Active");

  const combos: OfferCombo[] = activeOffers
    .map((offer, idx) => {
      const matchedProducts = (offer.productIds ?? [])
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p));

      return {
        id: String(offer.id || offer._id || `offer-${idx}`),
        name: offer.title,
        title: offer.title,
        subtitle:
          offer.description ||
          (offer.code ? `Use code ${offer.code}` : "Active store offer"),
        savePercent: Number(offer.discountPercent ?? 10),
        products: matchedProducts,
      };
    })
    .filter((combo) => combo.products.length > 0);

  const off = (p: Product) =>
    1 - p.price / (p.originalPrice && p.originalPrice > 0 ? p.originalPrice : p.price);

  const discounts = products
    .filter((p) => off(p) > 0)
    .sort((a, b) => off(b) - off(a));

  return { combos, discounts, activeOffers };
}
