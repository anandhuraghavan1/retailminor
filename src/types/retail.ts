export type ProductCategory =
  | "Fresh Produce"
  | "Dairy & Bakery"
  | "Beverages"
  | "Pantry & Grains"
  | "Snacks & Confectionery"
  | "Household & Care";

export interface Product {
  id: string;
  sku?: string;
  name: string;
  barcode: string;
  category: ProductCategory;
  subcategory?: string;
  price: number;
  originalPrice?: number;
  offerLabel?: string;
  unit: string;
  weightGrams: number;
  weightToleranceGrams?: number;
  stock: number;
  reservedStock?: number;
  reorderThreshold: number;
  forecastDailyDemand: number;
  aisle: string;
  brand: string;
  description: string;
  origin: string;
  rating: number;
  emoji: string;
  /** Optional photo path under /public, e.g. /images/milk.jpg */
  image?: string;
  accentBg: string;
  frequentlyBoughtWith: string[];
  tags: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  scannedAt: string;
  source: "web" | "smart-basket-scanner";
}

export interface RecommendationResult {
  product: Product;
  reason: string;
  confidenceScore: number;
  bundleDiscountPercent: number;
  triggerProductName?: string;
}

export interface ForecastPoint {
  day: string;
  actual: number | null;
  forecast: number;
  lowerBound: number;
  upperBound: number;
}

export interface CLVSegment {
  id: string;
  segment: string;
  clusterCode: string;
  customers: number;
  avgClv: number;
  avgBasketValue: number;
  churnRisk: "Low" | "Moderate" | "High";
  recommendedOffer: string;
  color: string;
}

export interface SmartBasketTelemetry {
  deviceId: string;
  firmware: string;
  esp32Status: "Online" | "Syncing";
  batteryPercent: number;
  loadCellConnected: boolean;
  scannerReady: boolean;
  wifiRssi: number;
  lastHeartbeat: string;
}

export interface CheckoutReceipt {
  receiptId: string;
  gatePassToken: string;
  timestamp: string;
  paymentMethod: "UPI" | "Card";
  upiOrCardMasked: string;
  items: {
    id: string;
    name: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }[];
  subtotal: number;
  bundleSavings: number;
  gstAmount: number;
  grandTotal: number;
  verifiedWeightGrams: number;
}
