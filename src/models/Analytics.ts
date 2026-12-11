import mongoose, { Schema, type Model } from "mongoose";
import type { CLVSegment, ForecastPoint } from "@/types/retail";

export interface CategoryTrendMetric {
  category: string;
  weeklyGrowth: string;
  arimaConfidence: string;
  peakWindow: string;
  topDriver: string;
}

export interface IAnalyticsSnapshot {
  key: string;
  forecastSeries: ForecastPoint[];
  categoryTrends: CategoryTrendMetric[];
  clvSegments: CLVSegment[];
  sentPromoIds: string[];
}

const ForecastPointSchema = new Schema<ForecastPoint>(
  {
    day: { type: String, required: true },
    actual: { type: Number, default: null },
    forecast: { type: Number, required: true },
    lowerBound: { type: Number, required: true },
    upperBound: { type: Number, required: true },
  },
  { _id: false }
);

const CategoryTrendSchema = new Schema<CategoryTrendMetric>(
  {
    category: { type: String, required: true },
    weeklyGrowth: { type: String, required: true },
    arimaConfidence: { type: String, required: true },
    peakWindow: { type: String, required: true },
    topDriver: { type: String, required: true },
  },
  { _id: false }
);

const CLVSegmentSchema = new Schema<CLVSegment>(
  {
    id: { type: String, required: true },
    segment: { type: String, required: true },
    clusterCode: { type: String, required: true },
    customers: { type: Number, required: true },
    avgClv: { type: Number, required: true },
    avgBasketValue: { type: Number, required: true },
    churnRisk: {
      type: String,
      enum: ["Low", "Moderate", "High"],
      required: true,
    },
    recommendedOffer: { type: String, required: true },
    color: { type: String, required: true },
  },
  { _id: false }
);

const AnalyticsSnapshotSchema = new Schema<IAnalyticsSnapshot>(
  {
    key: { type: String, required: true, unique: true, default: "default" },
    forecastSeries: { type: [ForecastPointSchema], default: [] },
    categoryTrends: { type: [CategoryTrendSchema], default: [] },
    clvSegments: { type: [CLVSegmentSchema], default: [] },
    sentPromoIds: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const AnalyticsSnapshotModel: Model<IAnalyticsSnapshot> =
  mongoose.models.AnalyticsSnapshot ||
  mongoose.model<IAnalyticsSnapshot>(
    "AnalyticsSnapshot",
    AnalyticsSnapshotSchema
  );
