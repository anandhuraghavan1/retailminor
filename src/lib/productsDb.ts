import {
  extractArray,
  fetchBackend,
  mapBackendProduct,
  type BackendOffer,
  type BackendProduct,
} from "@/lib/backendApi";
import type { Product } from "@/types/retail";

export async function getProductsFromDb(): Promise<Product[]> {
  const [payload, offersPayload] = await Promise.all([
    fetchBackend<unknown>("/products"),
    fetchBackend<unknown>("/offers"),
  ]);
  if (!payload) return [];

  const activeOffers = extractArray<BackendOffer>(offersPayload, [
    "offers",
    "data",
  ]).filter((o) => o.status === "Active");

  const offerProductMap = new Map<string, string>();
  for (const offer of activeOffers) {
    const label = offer.discountPercent
      ? `${offer.discountPercent}% OFF`
      : "On offer";
    for (const pid of offer.productIds ?? []) {
      offerProductMap.set(String(pid), label);
    }
  }

  const rawProducts = extractArray<BackendProduct>(payload, ["products", "data"]);
  return rawProducts
    .filter((p) => p.visible === true && p.status === "Active")
    .map((raw) => {
      const id = String(raw.id || raw._id || raw.sku || raw.barcode);
      return mapBackendProduct(raw, offerProductMap.get(id));
    });
}

export async function getProductByIdFromDb(id: string): Promise<Product | null> {
  const products = await getProductsFromDb();
  return (
    products.find(
      (p) =>
        p.id === id ||
        p.barcode === id ||
        p.id.toLowerCase() === id.toLowerCase()
    ) ?? null
  );
}
