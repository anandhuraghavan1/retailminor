import mongoose, { Schema, type Model } from "mongoose";

export interface LiveCartItemEntry {
  id: string;
  quantity: number;
  scannedAt: string;
  source: "web" | "smart-basket-scanner";
}

export interface LiveCartDocument {
  cartKey: string;
  basketId?: string;
  userEmail?: string;
  items: LiveCartItemEntry[];
}

const LiveCartItemSchema = new Schema<LiveCartItemEntry>(
  {
    id: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    scannedAt: { type: String, required: true },
    source: {
      type: String,
      enum: ["web", "smart-basket-scanner"],
      default: "smart-basket-scanner",
    },
  },
  { _id: false }
);

const LiveCartSchema = new Schema<LiveCartDocument>(
  {
    cartKey: { type: String, required: true, unique: true, index: true },
    basketId: { type: String },
    userEmail: { type: String },
    items: { type: [LiveCartItemSchema], default: [] },
  },
  { timestamps: true }
);

export const LiveCartModel: Model<LiveCartDocument> =
  mongoose.models.LiveCart ||
  mongoose.model<LiveCartDocument>("LiveCart", LiveCartSchema);
