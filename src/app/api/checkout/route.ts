import { NextRequest, NextResponse } from "next/server";
import { PRODUCTS } from "@/services/productService";
import { calculateBillSummary } from "@/lib/recommendations";
import { CartItem, CheckoutReceipt } from "@/types/retail";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const rawItems: { id: string; quantity: number }[] = Array.isArray(body?.items)
      ? body.items
      : [];
    const paymentMethod: "UPI" | "Card" =
      body?.paymentMethod === "Card" ? "Card" : "UPI";
    const paymentIdentifier =
      typeof body?.paymentIdentifier === "string" && body.paymentIdentifier.trim()
        ? body.paymentIdentifier.trim()
        : paymentMethod === "UPI"
        ? "shopper@okaxis"
        : "•••• 4829";

    if (rawItems.length === 0) {
      return NextResponse.json(
        { error: "Cannot complete self-checkout with an empty basket." },
        { status: 400 }
      );
    }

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

    if (cartItems.length === 0) {
      return NextResponse.json(
        { error: "No valid catalog items in checkout payload." },
        { status: 400 }
      );
    }

    const summary = calculateBillSummary(cartItems);
    const randomCode = Math.floor(100000 + Math.random() * 900000);
    const gateToken = `EXIT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    const receipt: CheckoutReceipt = {
      receiptId: `RM-INV-${randomCode}`,
      gatePassToken: gateToken,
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
    };

    return NextResponse.json({ receipt });
  } catch {
    return NextResponse.json(
      { error: "Failed to process self-checkout payment." },
      { status: 400 }
    );
  }
}
