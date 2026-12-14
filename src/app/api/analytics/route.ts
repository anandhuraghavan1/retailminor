import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { AnalyticsSnapshotModel } from "@/models/Analytics";
import { LiveCartModel } from "@/models/LiveCart";
import { ProductModel } from "@/models/Product";
import { PurchaseOrderModel } from "@/models/PurchaseOrder";
import { ReceiptModel } from "@/models/Receipt";
import {
  CATEGORY_TREND_METRICS,
  CLV_SEGMENTS,
  DEMAND_FORECAST_SERIES,
} from "@/services/analyticsService";
import { PRODUCTS } from "@/services/productService";

function buildReorderAlerts(products: typeof PRODUCTS) {
  return products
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
}

export async function GET() {
  try {
    await connectToDatabase();

    // Seed products & analytics snapshot if empty
    const productCount = await ProductModel.countDocuments();
    if (productCount === 0) {
      await ProductModel.insertMany(PRODUCTS, { ordered: false });
    }

    let snapshot = await AnalyticsSnapshotModel.findOne({ key: "default" }).lean();
    if (!snapshot) {
      snapshot = await AnalyticsSnapshotModel.create({
        key: "default",
        forecastSeries: DEMAND_FORECAST_SERIES,
        categoryTrends: CATEGORY_TREND_METRICS,
        clvSegments: CLV_SEGMENTS,
        sentPromoIds: [],
      });
    }

    const [products, purchaseOrders, receipts, activeBaskets] = await Promise.all([
      ProductModel.find({}).lean(),
      PurchaseOrderModel.find({}).sort({ createdAt: -1 }).lean(),
      ReceiptModel.find({}).sort({ createdAt: -1 }).limit(20).lean(),
      LiveCartModel.countDocuments({ "items.0": { $exists: true } }),
    ]);

    const totalRevenue = receipts.reduce((sum, r) => sum + (r.grandTotal || 0), 0);
    const totalOrders = receipts.length;
    const upiCount = receipts.filter((r) => r.paymentMethod === "UPI").length;
    const upiSharePercent =
      totalOrders > 0 ? Math.round((upiCount / totalOrders) * 100) : 68;

    return NextResponse.json({
      dbConnected: true,
      products,
      forecastSeries: snapshot.forecastSeries,
      categoryTrends: snapshot.categoryTrends,
      clvSegments: snapshot.clvSegments,
      reorderAlerts: buildReorderAlerts(products),
      reorderedProductIds: purchaseOrders.map((po) => po.productId),
      sentPromoIds: snapshot.sentPromoIds ?? [],
      liveKpis: {
        totalRevenue,
        totalOrders,
        activeBaskets,
        upiSharePercent,
      },
      recentTransactions: receipts.slice(0, 5),
    });
  } catch (error) {
    console.warn("MongoDB unavailable in /api/analytics, using fallback:", error);
    return NextResponse.json({
      dbConnected: false,
      products: PRODUCTS,
      forecastSeries: DEMAND_FORECAST_SERIES,
      categoryTrends: CATEGORY_TREND_METRICS,
      clvSegments: CLV_SEGMENTS,
      reorderAlerts: buildReorderAlerts(PRODUCTS),
      reorderedProductIds: [],
      sentPromoIds: [],
      liveKpis: {
        totalRevenue: 0,
        totalOrders: 0,
        activeBaskets: 0,
        upiSharePercent: 68,
      },
      recentTransactions: [],
    });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    await connectToDatabase();

    if (body?.action === "reorder" && typeof body.productId === "string") {
      const qty = Math.max(1, Number(body.quantity) || 25);
      await PurchaseOrderModel.create({
        productId: body.productId,
        productName: String(body.productName || body.productId),
        quantity: qty,
        status: "dispatched",
        dispatchedAt: new Date().toISOString(),
      });

      await ProductModel.updateOne(
        { id: body.productId },
        { $inc: { stock: qty } }
      );

      return NextResponse.json({ ok: true });
    }

    if (body?.action === "send_promo" && typeof body.segmentId === "string") {
      await AnalyticsSnapshotModel.updateOne(
        { key: "default" },
        { $addToSet: { sentPromoIds: body.segmentId } },
        { upsert: true }
      );

      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Unsupported analytics action." }, { status: 400 });
  } catch (error) {
    console.warn("Failed to persist analytics action to MongoDB:", error);
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
