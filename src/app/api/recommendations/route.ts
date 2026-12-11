import { NextRequest, NextResponse } from "next/server";
import {
  extractArray,
  fetchBackend,
  type BackendRecommendationRule,
} from "@/lib/backendApi";
import { getProductsFromDb } from "@/lib/productsDb";
import { getCartRecommendations } from "@/lib/recommendations";
import type { CartItem, RecommendationResult } from "@/types/retail";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const itemIds: { id: string; quantity?: number }[] = Array.isArray(body?.items)
      ? body.items
      : [];

    const [products, rulesPayload] = await Promise.all([
      getProductsFromDb(),
      fetchBackend<unknown>("/recommendations"),
    ]);

    const rules = extractArray<BackendRecommendationRule>(rulesPayload, [
      "recommendations",
      "rules",
      "data",
    ]).filter((rule) => !rule.status || rule.status === "Active");

    const inCartIds = new Set(itemIds.map((entry) => entry.id));
    const recommendations: RecommendationResult[] = [];

    for (const rule of rules) {
      const triggerId = rule.triggerProductId;
      const targetId = rule.recommendedProductId || rule.targetProductId;
      if (!targetId || inCartIds.has(targetId)) continue;
      if (triggerId && inCartIds.size > 0 && !inCartIds.has(triggerId)) continue;

      const targetProduct = products.find((p) => p.id === targetId);
      if (!targetProduct) continue;

      recommendations.push({
        product: targetProduct,
        reason: rule.reason || "Recommended pairing from store analytics",
        confidenceScore: Number(rule.confidenceScore ?? rule.confidence ?? 0.8),
        bundleDiscountPercent: Number(rule.bundleDiscountPercent ?? 8),
      });
    }

    if (recommendations.length > 0) {
      return NextResponse.json({ recommendations: recommendations.slice(0, 4) });
    }

    const cartItems: CartItem[] = itemIds.flatMap((entry) => {
      const product = products.find((p) => p.id === entry.id);
      if (!product) return [];
      return [
        {
          product,
          quantity: entry.quantity ?? 1,
          scannedAt: new Date().toISOString(),
          source: "web" as const,
        },
      ];
    });

    return NextResponse.json({
      recommendations: getCartRecommendations(cartItems, 4),
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid recommendation request payload." },
      { status: 400 }
    );
  }
}
