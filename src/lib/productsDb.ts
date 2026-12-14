import {
  extractArray,
  fetchBackend,
  mapBackendProduct,
  type BackendOffer,
  type BackendProduct,
} from "@/lib/backendApi";
import { connectToDatabase } from "@/lib/mongodb";
import { ProductModel } from "@/models/Product";
import { PRODUCTS } from "@/services/productService";
import type { Product, ProductCategory } from "@/types/retail";

const VALID_CATEGORIES = new Set<ProductCategory>([
  "Fresh Produce",
  "Dairy & Bakery",
  "Beverages",
  "Pantry & Grains",
  "Snacks & Confectionery",
  "Household & Care",
]);

function normalizeMongoProduct(raw: Record<string, unknown>): Product {
  const rawCategory = String(raw.category ?? "Pantry & Grains");
  const category: ProductCategory = VALID_CATEGORIES.has(rawCategory as ProductCategory)
    ? (rawCategory as ProductCategory)
    : "Pantry & Grains";

  const id = String(raw.id || raw._id || raw.sku || raw.barcode || "");
  const barcode = String(raw.barcode || id);
  const weightGrams = Number(raw.weightGrams ?? raw.weight ?? 250) || 250;

  return {
    id,
    sku: raw.sku ? String(raw.sku) : undefined,
    name: String(raw.name || "Store Product"),
    barcode,
    category,
    subcategory: raw.subcategory ? String(raw.subcategory) : undefined,
    price: Number(raw.price ?? 0),
    originalPrice: raw.originalPrice ? Number(raw.originalPrice) : undefined,
    offerLabel: raw.offerLabel ? String(raw.offerLabel) : undefined,
    unit: String(raw.unit || `${weightGrams}g`),
    weightGrams,
    weightToleranceGrams: raw.weightToleranceGrams
      ? Number(raw.weightToleranceGrams)
      : undefined,
    stock: Number(raw.stock ?? 20),
    reservedStock: raw.reservedStock ? Number(raw.reservedStock) : undefined,
    reorderThreshold: Number(raw.reorderThreshold ?? 10),
    forecastDailyDemand: Number(raw.forecastDailyDemand ?? 5),
    aisle: String(raw.aisle || "Aisle 1"),
    brand: String(raw.brand || "RetailMiner"),
    description: String(raw.description || "Fresh store item"),
    origin: String(raw.origin || "Local Store"),
    rating: Number(raw.rating ?? 4.5),
    emoji: String(raw.emoji || "🛒"),
    image: raw.image ? String(raw.image) : undefined,
    accentBg: String(raw.accentBg || "bg-emerald-50"),
    frequentlyBoughtWith: Array.isArray(raw.frequentlyBoughtWith)
      ? raw.frequentlyBoughtWith.map(String)
      : [],
    tags: Array.isArray(raw.tags) ? raw.tags.map(String) : [],
  };
}

export async function getProductsFromDb(): Promise<Product[]> {
  try {
    await connectToDatabase();
    const docs = await ProductModel.find({}).lean();
    if (docs.length > 0) {
      return docs.map((doc) =>
        normalizeMongoProduct(doc as unknown as Record<string, unknown>)
      );
    }
  } catch (error) {
    console.warn("MongoDB unavailable in getProductsFromDb:", error);
  }

  const [payload, offersPayload] = await Promise.all([
    fetchBackend<unknown>("/products"),
    fetchBackend<unknown>("/offers"),
  ]);

  if (payload) {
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
    const mapped = rawProducts
      .filter((p) => p.visible === true && p.status === "Active")
      .map((raw) => {
        const id = String(raw.id || raw._id || raw.sku || raw.barcode);
        return mapBackendProduct(raw, offerProductMap.get(id));
      });
    if (mapped.length > 0) return mapped;
  }

  return PRODUCTS;
}

export async function getProductByIdFromDb(id: string): Promise<Product | null> {
  try {
    await connectToDatabase();
    const doc = await ProductModel.findOne({
      $or: [{ id }, { barcode: id }, { sku: id }],
    }).lean();
    if (doc) {
      return normalizeMongoProduct(doc as unknown as Record<string, unknown>);
    }
  } catch {
    // Fallback to full list below
  }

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
