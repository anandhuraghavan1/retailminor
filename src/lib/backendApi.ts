import type { Product, ProductCategory } from "@/types/retail";

export const BACKEND_API_URL =
  process.env.NEXT_PUBLIC_BACKEND_API_URL || "http://localhost:5000/api";

export interface BackendProduct {
  id?: string;
  _id?: string;
  sku?: string;
  barcode: string;
  name: string;
  brand?: string;
  category: string;
  subcategory?: string;
  mrp?: number;
  price: number;
  expectedWeightGrams?: number;
  weightToleranceGrams?: number;
  stock: number;
  reservedStock?: number;
  image?: string;
  visible?: boolean;
  status?: string;
  aisle?: string;
  description?: string;
  unit?: string;
  origin?: string;
  rating?: number;
  emoji?: string;
  accentBg?: string;
  frequentlyBoughtWith?: string[];
  tags?: string[];
  reorderThreshold?: number;
  forecastDailyDemand?: number;
}

export interface BackendCategory {
  id?: string;
  _id?: string;
  name: string;
  slug?: string;
  description?: string;
  image?: string;
  aisle?: string;
  displayOrder?: number;
  visible?: boolean;
}

export interface BackendOffer {
  id?: string;
  _id?: string;
  title: string;
  description?: string;
  code?: string;
  discountPercent?: number;
  discountAmount?: number;
  minSpend?: number;
  productIds?: string[];
  status?: string;
}

export interface BackendRecommendationRule {
  id?: string;
  _id?: string;
  triggerProductId?: string;
  recommendedProductId?: string;
  targetProductId?: string;
  reason?: string;
  confidence?: number;
  confidenceScore?: number;
  bundleDiscountPercent?: number;
  status?: string;
}

export interface BackendSmartBasket {
  id?: string;
  _id?: string;
  deviceId: string;
  qrCodePayload: string;
  availability?: string;
  activeSessionId?: string | null;
  sessionId?: string | null;
  status?: string;
  batteryPercent?: number;
}

export interface BackendSessionItem {
  productId?: string;
  id?: string;
  barcode?: string;
  name?: string;
  price?: number;
  quantity: number;
  expectedWeightGrams?: number;
  product?: BackendProduct;
}

export interface BackendSession {
  id?: string;
  _id?: string;
  sessionId?: string;
  deviceId?: string;
  customerId?: string;
  items: BackendSessionItem[];
  expectedTotalWeight: number;
  actualMeasuredWeight: number;
  verificationStatus: "Verified" | "Mismatch" | "Pending" | string;
  sessionStatus: "Active" | "Completed" | "Cancelled" | string;
}

export interface BackendTransaction {
  id?: string;
  _id?: string;
  transactionId?: string;
  receiptId?: string;
  gatePassToken?: string;
  sessionId?: string;
  customerId?: string;
  paymentMethod: "UPI" | "Card";
  upiOrCardMasked?: string;
  items: {
    id?: string;
    productId?: string;
    name: string;
    quantity: number;
    unitPrice?: number;
    price?: number;
    lineTotal?: number;
  }[];
  subtotal?: number;
  bundleSavings?: number;
  gstAmount?: number;
  grandTotal?: number;
  totalAmount?: number;
  verifiedWeightGrams?: number;
  createdAt?: string;
  timestamp?: string;
}

export interface BackendCustomer {
  id?: string;
  _id?: string;
  name?: string;
  email?: string;
  transactions?: BackendTransaction[];
  orders?: BackendTransaction[];
}

export async function fetchBackend<T>(
  path: string,
  init?: RequestInit
): Promise<T | null> {
  try {
    const res = await fetch(`${BACKEND_API_URL}${path}`, {
      ...init,
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers ?? {}),
      },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export function extractArray<T>(payload: unknown, keys: string[]): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === "object") {
    for (const key of keys) {
      const val = (payload as Record<string, unknown>)[key];
      if (Array.isArray(val)) return val as T[];
    }
  }
  return [];
}

export function mapBackendProduct(
  raw: BackendProduct,
  activeOfferLabel?: string
): Product {
  const id = String(raw.id || raw._id || raw.sku || raw.barcode);
  const mrp = typeof raw.mrp === "number" ? raw.mrp : raw.price;
  const offerLabel =
    mrp > raw.price
      ? `${Math.round(((mrp - raw.price) / mrp) * 100)}% OFF`
      : activeOfferLabel;
  const availableStock = Math.max(
    0,
    Number(raw.stock ?? 0) - Number(raw.reservedStock ?? 0)
  );

  return {
    id,
    sku: raw.sku,
    name: raw.name,
    barcode: raw.barcode,
    category: (raw.category || "Pantry & Grains") as ProductCategory,
    subcategory: raw.subcategory,
    price: Number(raw.price),
    originalPrice: mrp > raw.price ? Number(mrp) : undefined,
    offerLabel,
    unit: raw.unit || raw.subcategory || "1 unit",
    weightGrams: Number(raw.expectedWeightGrams ?? 0),
    weightToleranceGrams: Number(raw.weightToleranceGrams ?? 25),
    stock: availableStock,
    reservedStock: Number(raw.reservedStock ?? 0),
    reorderThreshold: Number(raw.reorderThreshold ?? 10),
    forecastDailyDemand: Number(raw.forecastDailyDemand ?? 5),
    aisle: raw.aisle || raw.subcategory || raw.category,
    brand: raw.brand || "RetailMiner",
    description:
      raw.description ||
      `${raw.brand ? `${raw.brand} ` : ""}${raw.name}${raw.subcategory ? ` · ${raw.subcategory}` : ""}`,
    origin: raw.origin || "Local Store",
    rating: Number(raw.rating ?? 4.6),
    emoji: raw.emoji || "🛒",
    accentBg: raw.accentBg || "bg-emerald-50",
    image: raw.image,
    frequentlyBoughtWith: raw.frequentlyBoughtWith ?? [],
    tags: [
      ...(raw.tags ?? []),
      ...(raw.sku ? [raw.sku] : []),
      ...(raw.subcategory ? [raw.subcategory] : []),
    ],
  };
}
