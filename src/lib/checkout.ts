import { calculateBillSummary } from "@/lib/recommendations";
import { PRODUCTS } from "@/services/productService";
import type { CartItem, CheckoutReceipt } from "@/types/retail";

export interface CheckoutRequest {
  items?: { id: string; quantity: number }[];
  paymentMethod?: string;
  paymentIdentifier?: string;
}

/** Simulated payment. Runs in the browser on the static site and in /api/checkout on a server. */
export function createReceipt(body: CheckoutRequest): { receipt: CheckoutReceipt } | { error: string } {
  const rawItems = Array.isArray(body?.items) ? body.items : [];
  const paymentMethod: "UPI" | "Card" = body?.paymentMethod === "Card" ? "Card" : "UPI";
  const paymentIdentifier =
    (typeof body?.paymentIdentifier === "string" && body.paymentIdentifier.trim()) ||
    (paymentMethod === "UPI" ? "shopper@okaxis" : "•••• 4829");

  if (rawItems.length === 0) return { error: "Cannot complete self-checkout with an empty basket." };

  const cartItems: CartItem[] = [];
  for (const entry of rawItems) {
    const product = PRODUCTS.find((p) => p.id === entry.id);
    if (!product) continue;
    cartItems.push({
      product,
      quantity: Math.max(1, Number(entry.quantity) || 1),
      scannedAt: new Date().toISOString(),
      source: "smart-basket-scanner",
    });
  }
  if (cartItems.length === 0) return { error: "No valid catalog items in checkout payload." };

  const summary = calculateBillSummary(cartItems);

  return {
    receipt: {
      receiptId: `RM-INV-${Math.floor(100000 + Math.random() * 900000)}`,
      gatePassToken: `EXIT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      timestamp: new Date().toISOString(),
      paymentMethod,
      upiOrCardMasked: paymentIdentifier,
      items: cartItems.map((item) => ({
        id: item.product.id,
        name: item.product.name,
        quantity: item.quantity,
        unitPrice: item.product.price,
        lineTotal: item.product.price * item.quantity,
      })),
      subtotal: summary.subtotal,
      bundleSavings: summary.totalSavings,
      gstAmount: summary.gstAmount,
      grandTotal: summary.grandTotal,
      verifiedWeightGrams: summary.expectedWeightGrams,
    },
  };
}
