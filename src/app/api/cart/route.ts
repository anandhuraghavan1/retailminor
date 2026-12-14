import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { LiveCartModel, type LiveCartItemEntry } from "@/models/LiveCart";

export async function GET(request: NextRequest) {
  const key = new URL(request.url).searchParams.get("key")?.trim();
  if (!key) {
    return NextResponse.json({ items: [] });
  }

  try {
    await connectToDatabase();
    const doc = await LiveCartModel.findOne({ cartKey: key }).lean();
    return NextResponse.json({
      cartKey: key,
      items: doc?.items ?? [],
      persisted: true,
    });
  } catch (error) {
    console.warn("Could not load live cart from MongoDB:", error);
    return NextResponse.json({
      cartKey: key,
      items: [],
      persisted: false,
    });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const cartKey = typeof body?.cartKey === "string" ? body.cartKey.trim() : "";
    if (!cartKey) {
      return NextResponse.json(
        { error: "cartKey is required." },
        { status: 400 }
      );
    }

    const rawItems: LiveCartItemEntry[] = Array.isArray(body?.items)
      ? body.items
          .filter(
            (i: LiveCartItemEntry) =>
              i && typeof i.id === "string" && Number(i.quantity) > 0
          )
          .map((i: LiveCartItemEntry) => ({
            id: i.id,
            quantity: Math.max(1, Number(i.quantity)),
            scannedAt: i.scannedAt || new Date().toISOString(),
            source:
              i.source === "smart-basket-scanner"
                ? "smart-basket-scanner"
                : "web",
          }))
      : [];

    try {
      await connectToDatabase();
      await LiveCartModel.findOneAndUpdate(
        { cartKey },
        {
          $set: {
            cartKey,
            basketId:
              typeof body?.basketId === "string" ? body.basketId : undefined,
            userEmail:
              typeof body?.userEmail === "string" ? body.userEmail : undefined,
            items: rawItems,
          },
        },
        { upsert: true, new: true }
      );
      return NextResponse.json({ ok: true, persisted: true });
    } catch (dbError) {
      console.warn("Could not persist live cart to MongoDB:", dbError);
      return NextResponse.json({ ok: true, persisted: false });
    }
  } catch {
    return NextResponse.json(
      { error: "Invalid cart sync payload." },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const key = new URL(request.url).searchParams.get("key")?.trim();
  if (!key) {
    return NextResponse.json({ ok: true });
  }

  try {
    await connectToDatabase();
    await LiveCartModel.deleteOne({ cartKey: key });
  } catch (error) {
    console.warn("Could not clear live cart in MongoDB:", error);
  }
  return NextResponse.json({ ok: true });
}
