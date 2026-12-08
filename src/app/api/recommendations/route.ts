import { NextRequest, NextResponse } from "next/server";
import { PRODUCTS } from "@/services/productService";
import { getCartRecommendations } from "@/lib/recommendations";
import { CartItem } from "@/types/retail";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const itemIds: { id: string; quantity?: number }[] = Array.isArray(body?.items)
      ? body.items
      : [];

    const cartItems: CartItem[] = itemIds.flatMap((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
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

    const recommendations = getCartRecommendations(cartItems, 4);
    return NextResponse.json({ recommendations });
  } catch {
    return NextResponse.json(
      { error: "Invalid recommendation request payload." },
      { status: 400 }
    );
  }
}
