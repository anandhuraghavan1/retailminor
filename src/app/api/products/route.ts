import { NextRequest, NextResponse } from "next/server";
import { getProductsFromDb } from "@/lib/productsDb";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const query = searchParams.get("q")?.trim().toLowerCase();
  const barcode = searchParams.get("barcode")?.trim();

  const products = await getProductsFromDb();

  if (barcode) {
    const matched = products.find(
      (p) =>
        p.barcode === barcode || p.id.toLowerCase() === barcode.toLowerCase()
    );
    if (!matched) {
      return NextResponse.json(
        { error: "No product matched that barcode or SKU." },
        { status: 404 }
      );
    }
    return NextResponse.json({ product: matched });
  }

  const filtered = products.filter((product) => {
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
