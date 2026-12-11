import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { AnalyticsSnapshotModel } from "@/models/Analytics";
import { ProductModel } from "@/models/Product";
import { PurchaseOrderModel } from "@/models/PurchaseOrder";
import { ReceiptModel } from "@/models/Receipt";
import {
  CATEGORY_TREND_METRICS,
  CLV_SEGMENTS,
  DEMAND_FORECAST_SERIES,
} from "@/services/analyticsService";
import { PRODUCTS } from "@/services/productService";

async function ensureSeededData() {
  const snapshotExists = await AnalyticsSnapshotModel.exists({ key: "default" });

  if (!snapshotExists) {
    await AnalyticsSnapshotModel.create({
      key: "default",
      forecastSeries: DEMAND_FORECAST_SERIES,
      categoryTrends: CATEGORY_TREND_METRICS,
      clvSegments: CLV_SEGMENTS,
      sentPromoIds: [],
    });
  }
}

export async function GET() {
  try {
    await connectToDatabase();
    await ensureSeededData();

    const [products, snapshot, purchaseOrders, receiptAgg] = await Promise.all([
      ProductModel.find({}).lean(),
      AnalyticsSnapshotModel.findOne({ key: "default" }).lean(),
      PurchaseOrderModel.find({}).lean(),
      ReceiptModel.aggregate([
        {
          $group: {
            _id: null,
            totalReceipts: { $sum: 1 },
            totalRevenue: { $sum: "$grandTotal" },
          },
        },
      ]),
    ]);

    const reorderAlerts = products
      .filter((p) => p.stock <= p.reorderThreshold)
      .map((p) => ({
        id: p.id,
        name: p.name,
        category: p.category,
        stock: p.stock,
        reorderThreshold: p.reorderThreshold,
        forecastDailyDemand: p.forecastDailyDemand,
        daysUntilStockout: Math.max(
          0.5,
          Number((p.stock / Math.max(1, p.forecastDailyDemand)).toFixed(1))
        ),
        recommendedOrderQty: Math.max(25, p.forecastDailyDemand * 4 - p.stock),
      }));

    return NextResponse.json({
      source: "mongodb",
      products,
      forecastSeries: snapshot?.forecastSeries ?? DEMAND_FORECAST_SERIES,
      categoryTrends: snapshot?.categoryTrends ?? CATEGORY_TREND_METRICS,
      clvSegments: snapshot?.clvSegments ?? CLV_SEGMENTS,
      sentPromoIds: snapshot?.sentPromoIds ?? [],
      reorderedProductIds: purchaseOrders.map((po) => po.productId),
      reorderAlerts,
      receiptSummary: {
        totalReceipts: receiptAgg[0]?.totalReceipts ?? 0,
        totalRevenue: receiptAgg[0]?.totalRevenue ?? 0,
      },
    });
  } catch (error) {
    console.warn("MongoDB unavailable for analytics, using fallback:", error);

    const reorderAlerts = PRODUCTS.filter(
      (p) => p.stock <= p.reorderThreshold
    ).map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      stock: p.stock,
      reorderThreshold: p.reorderThreshold,
      forecastDailyDemand: p.forecastDailyDemand,
      daysUntilStockout: Math.max(
        0.5,
        Number((p.stock / Math.max(1, p.forecastDailyDemand)).toFixed(1))
      ),
      recommendedOrderQty: Math.max(25, p.forecastDailyDemand * 4 - p.stock),
    }));

    return NextResponse.json({
      source: "fallback",
      products: PRODUCTS,
      forecastSeries: DEMAND_FORECAST_SERIES,
      categoryTrends: CATEGORY_TREND_METRICS,
      clvSegments: CLV_SEGMENTS,
      sentPromoIds: [],
      reorderedProductIds: [],
      reorderAlerts,
      receiptSummary: { totalReceipts: 0, totalRevenue: 0 },
    });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    await connectToDatabase();
    await ensureSeededData();

    if (body?.action === "reorder") {
      const productId = String(body.productId || "");
      const productName = String(body.productName || "");
      const quantity = Math.max(1, Number(body.quantity) || 25);

      if (!productId || !productName) {
        return NextResponse.json(
          { error: "Missing productId or productName." },
          { status: 400 }
        );
      }

      const po = await PurchaseOrderModel.create({
        productId,
        productName,
        quantity,
        status: "dispatched",
        dispatchedAt: new Date().toISOString(),
      });

      return NextResponse.json({ ok: true, purchaseOrder: po }, { status: 201 });
    }

    if (body?.action === "send_promo") {
      const segmentId = String(body.segmentId || "");
      if (!segmentId) {
        return NextResponse.json(
          { error: "Missing segmentId." },
          { status: 400 }
        );
      }

      await AnalyticsSnapshotModel.updateOne(
        { key: "default" },
        { $addToSet: { sentPromoIds: segmentId } }
      );

      return NextResponse.json({ ok: true, segmentId }, { status: 200 });
    }

    return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to save dashboard action.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
