import { PRODUCTS } from "@/mock";
import type { Product } from "@/types/retail";

export { PRODUCTS };

export const PRODUCT_CATEGORIES = [
  "All",
  "Fresh Produce",
  "Dairy & Bakery",
  "Beverages",
  "Pantry & Grains",
  "Snacks & Confectionery",
  "Household & Care",
] as const;

export function findProductByBarcode(barcode: string): Product | undefined {
  const code = barcode.trim();
  return PRODUCTS.find((p) => p.barcode === code || p.id.toLowerCase() === code.toLowerCase());
}
