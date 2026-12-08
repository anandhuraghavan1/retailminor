import { PRODUCTS } from "@/services/productService";
import { PAIR_REASONS, STARTER_PRODUCT_IDS } from "@/services/recommendationService";
import { CartItem, Product, RecommendationResult } from "@/types/retail";

/**
 * Generates intelligent product recommendations using cart co-occurrence rules
 * and fallback trending items when the basket is empty.
 */
export function getCartRecommendations(
  cartItems: CartItem[],
  limit = 4
): RecommendationResult[] {
  const inCartIds = new Set(cartItems.map((item) => item.product.id));

  if (cartItems.length === 0) {
    return PRODUCTS.filter((p) =>
      STARTER_PRODUCT_IDS.includes(p.id)
    )
      .slice(0, limit)
      .map((product, index) => ({
        product,
        reason: "Top trending Smart Basket pick in your store today",
        confidenceScore: Number((0.91 - index * 0.03).toFixed(2)),
        bundleDiscountPercent: product.originalPrice ? 10 : 5,
      }));
  }

  const scored = new Map<string, RecommendationResult>();

  for (const item of cartItems) {
    for (const targetId of item.product.frequentlyBoughtWith) {
      if (inCartIds.has(targetId)) continue;
      const targetProduct = PRODUCTS.find((p) => p.id === targetId);
      if (!targetProduct) continue;

      const pairKey = `${item.product.id}->${targetId}`;
      const reverseKey = `${targetId}->${item.product.id}`;
      const rule = PAIR_REASONS[pairKey] || PAIR_REASONS[reverseKey];

      const candidate: RecommendationResult = {
        product: targetProduct,
        reason:
          rule?.reason ??
          `Frequently scanned together with ${item.product.name}`,
        confidenceScore: rule?.confidence ?? 0.72,
        bundleDiscountPercent: rule?.discount ?? 8,
        triggerProductName: item.product.name,
      };

      const existing = scored.get(targetId);
      if (!existing || candidate.confidenceScore > existing.confidenceScore) {
        scored.set(targetId, candidate);
      }
    }
  }

  const results = Array.from(scored.values()).sort(
    (a, b) => b.confidenceScore - a.confidenceScore
  );

  if (results.length < limit) {
    const usedIds = new Set([...inCartIds, ...results.map((r) => r.product.id)]);
    const extras: Product[] = PRODUCTS.filter((p) => !usedIds.has(p.id)).slice(
      0,
      limit - results.length
    );

    for (const extra of extras) {
      results.push({
        product: extra,
        reason: "Popular CLV Champion offer tailored to your cart",
        confidenceScore: 0.65,
        bundleDiscountPercent: 5,
      });
    }
  }

  return results.slice(0, limit);
}

export function calculateBillSummary(cartItems: CartItem[]) {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const mrpTotal = cartItems.reduce(
    (sum, item) =>
      sum + (item.product.originalPrice ?? item.product.price) * item.quantity,
    0
  );
  const catalogSavings = Math.max(0, mrpTotal - subtotal);
  // Extra 5% smart-basket bundle discount when >= 3 distinct items are scanned
  const smartBundleDiscount =
    cartItems.length >= 3 ? Math.round(subtotal * 0.05) : 0;
  const taxableAmount = Math.max(0, subtotal - smartBundleDiscount);
  const gstAmount = Math.round(taxableAmount * 0.05);
  const grandTotal = taxableAmount + gstAmount;
  const expectedWeightGrams = cartItems.reduce(
    (sum, item) => sum + item.product.weightGrams * item.quantity,
    0
  );
  const totalUnits = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return {
    subtotal,
    catalogSavings,
    smartBundleDiscount,
    totalSavings: catalogSavings + smartBundleDiscount,
    gstAmount,
    grandTotal,
    expectedWeightGrams,
    totalUnits,
  };
}
