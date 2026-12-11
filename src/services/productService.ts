import type { Product } from "@/types/retail";

export const PRODUCTS: Product[] = [];

export function findProductByBarcode(barcode: string): Product | undefined {
  const code = barcode.trim();
  return PRODUCTS.find(
    (p) => p.barcode === code || p.id.toLowerCase() === code.toLowerCase()
  );
}
