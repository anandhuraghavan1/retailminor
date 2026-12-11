import mongoose, { Schema, type Model } from "mongoose";

export interface IPurchaseOrder {
  productId: string;
  productName: string;
  quantity: number;
  status: "dispatched" | "received";
  dispatchedAt: string;
}

const PurchaseOrderSchema = new Schema<IPurchaseOrder>(
  {
    productId: { type: String, required: true, index: true },
    productName: { type: String, required: true },
    quantity: { type: Number, required: true },
    status: {
      type: String,
      enum: ["dispatched", "received"],
      default: "dispatched",
    },
    dispatchedAt: { type: String, required: true },
  },
  { timestamps: true }
);

export const PurchaseOrderModel: Model<IPurchaseOrder> =
  mongoose.models.PurchaseOrder ||
  mongoose.model<IPurchaseOrder>("PurchaseOrder", PurchaseOrderSchema);
