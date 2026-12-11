import { NextRequest, NextResponse } from "next/server";
import { createReceipt } from "@/lib/checkout";
import { connectToDatabase } from "@/lib/mongodb";
import { ProductModel } from "@/models/Product";
import { ReceiptModel } from "@/models/Receipt";

export async function POST(request: NextRequest) {
  try {
    const result = createReceipt(await request.json());
    if ("error" in result) {
      return NextResponse.json(result, { status: 400 });
    }

    try {
      await connectToDatabase();
      await ReceiptModel.create(result.receipt);

      // Decrement stock in MongoDB for purchased items
      await Promise.all(
        result.receipt.items.map((item) =>
          ProductModel.updateOne(
            { id: item.id, stock: { $gte: item.quantity } },
            { $inc: { stock: -item.quantity } }
          )
        )
      );
    } catch (dbError) {
      console.warn("Could not persist receipt to MongoDB:", dbError);
    }

    return NextResponse.json(result, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Failed to process self-checkout payment." },
      { status: 400 }
    );
  }
}
