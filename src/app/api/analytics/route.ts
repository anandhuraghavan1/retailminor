import { NextResponse } from "next/server";
import {
  CATEGORY_TREND_METRICS,
  CLV_SEGMENTS,
  DEMAND_FORECAST_SERIES,
} from "@/services/analyticsService";
import { PRODUCTS } from "@/services/productService";

export async function GET() {
  const reorderAlerts = PRODUCTS.filter(
    (p) => p.stock <= p.reorderThreshold
  ).map((p) => ({
    id: p.id,
    name: p.name,
    category: p.category,
    stock: p.stock,
    reorderThreshold: p.reorderThreshold,
    forecastDailyDemand: p.forecastDailyDemand,
    daysUntilStockout: Math.max(
      0.5,
      Number((p.stock / Math.max(1, p.forecastDailyDemand)).toFixed(1))
    ),
    recommendedOrderQty: Math.max(25, p.forecastDailyDemand * 4 - p.stock),
  }));

  return NextResponse.json({
    forecastSeries: DEMAND_FORECAST_SERIES,
    categoryTrends: CATEGORY_TREND_METRICS,
    clvSegments: CLV_SEGMENTS,
    reorderAlerts,
  });
}
