import { NextRequest, NextResponse } from "next/server";
import { createReceipt } from "@/lib/checkout";

export async function POST(request: NextRequest) {
  try {
    const result = createReceipt(await request.json());
    return NextResponse.json(result, { status: "error" in result ? 400 : 200 });
  } catch {
    return NextResponse.json({ error: "Failed to process self-checkout payment." }, { status: 400 });
  }
}
