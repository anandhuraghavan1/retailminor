import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";

export async function GET() {
  try {
    const conn = await connectToDatabase();
    const db = conn.connection.db;
    if (!db) {
      return NextResponse.json(
        { status: "error", message: "Database handle unavailable." },
        { status: 500 }
      );
    }

    await db.admin().ping();
    const collections = await db.listCollections().toArray();

    return NextResponse.json({
      status: "connected",
      database: db.databaseName,
      collections: collections.map((c) => c.name),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown database error";
    return NextResponse.json(
      { status: "disconnected", error: message },
      { status: 500 }
    );
  }
}
