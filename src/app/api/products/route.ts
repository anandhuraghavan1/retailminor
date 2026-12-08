import { NextRequest, NextResponse } from "next/server";
import { PRODUCTS, findProductByBarcode } from "@/services/productService";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const query = searchParams.get("q")?.trim().toLowerCase();
  const barcode = searchParams.get("barcode");

  if (barcode) {
    const matched = findProductByBarcode(barcode);
    if (!matched) {
      return NextResponse.json(
        { error: "No product matched that barcode or SKU." },
        { status: 404 }
      );
    }
    return NextResponse.json({ product: matched });
  }

  const filtered = PRODUCTS.filter((product) => {
    const matchesCategory =
      !category || category === "All" || product.category === category;
    const matchesQuery =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query) ||
      product.barcode.includes(query) ||
      product.tags.some((t) => t.toLowerCase().includes(query));

    return matchesCategory && matchesQuery;
  });

  return NextResponse.json({
    count: filtered.length,
    products: filtered,
  });
}
