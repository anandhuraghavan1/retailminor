import mongoose, { Schema, type Model } from "mongoose";
import type { Product } from "@/types/retail";

const ProductSchema = new Schema<Product>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    barcode: { type: String, required: true, unique: true, index: true },
    category: {
      type: String,
      required: true,
      enum: [
        "Fresh Produce",
        "Dairy & Bakery",
        "Beverages",
        "Pantry & Grains",
        "Snacks & Confectionery",
        "Household & Care",
      ],
    },
    price: { type: Number, required: true },
    originalPrice: { type: Number },
    offerLabel: { type: String },
    unit: { type: String, required: true },
    weightGrams: { type: Number, required: true },
    stock: { type: Number, required: true },
    reorderThreshold: { type: Number, required: true },
    forecastDailyDemand: { type: Number, required: true },
    aisle: { type: String, required: true },
    brand: { type: String, required: true },
    description: { type: String, required: true },
    origin: { type: String, required: true },
    rating: { type: Number, required: true },
    emoji: { type: String, required: true },
    accentBg: { type: String, required: true },
    frequentlyBoughtWith: { type: [String], default: [] },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const ProductModel: Model<Product> =
  mongoose.models.Product || mongoose.model<Product>("Product", ProductSchema);
