// Deletes all demo data and leaves typed empty values, so the app still builds.
import { readdirSync, rmSync, writeFileSync } from "node:fs";

const dir = new URL("../src/mock/", import.meta.url);
for (const file of readdirSync(dir)) rmSync(new URL(file, dir), { recursive: true });

writeFileSync(
  new URL("index.ts", dir),
  `import type { CLVSegment, ForecastPoint, Product, SmartBasketTelemetry } from "@/types/retail";
import type { HomeContent } from "@/types/home";
import type { Order } from "@/types/order";

export const PRODUCTS: Product[] = [];
export const ORDERS: Order[] = [];
export const DEMAND_FORECAST_SERIES: ForecastPoint[] = [];
export const CATEGORY_TREND_METRICS: {
  category: string;
  weeklyGrowth: string;
  arimaConfidence: string;
  peakWindow: string;
  topDriver: string;
}[] = [];
export const CLV_SEGMENTS: CLVSegment[] = [];
export const PAIR_REASONS: Record<string, { reason: string; confidence: number; discount: number }> = {};
export const STARTER_PRODUCT_IDS: string[] = [];
export const TELEMETRY: SmartBasketTelemetry = {
  deviceId: "-",
  firmware: "-",
  esp32Status: "Syncing",
  batteryPercent: 0,
  loadCellConnected: false,
  scannerReady: false,
  wifiRssi: 0,
  lastHeartbeat: "-",
};
export const HOME_CONTENT: HomeContent = {
  isLoggedIn: false,
  categories: [],
  recommendedIds: [],
  popularIds: [],
  trending: [],
  combos: [],
  purchaseHistoryIds: [],
};
`
);
console.log("Demo data cleared.");
