import mongoose, { Schema, type Model } from "mongoose";
import type { CheckoutReceipt } from "@/types/retail";

const ReceiptItemSchema = new Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    quantity: { type: Number, required: true },
    unitPrice: { type: Number, required: true },
    lineTotal: { type: Number, required: true },
  },
  { _id: false }
);

const ReceiptSchema = new Schema<CheckoutReceipt>(
  {
    receiptId: { type: String, required: true, unique: true, index: true },
    gatePassToken: { type: String, required: true },
    timestamp: { type: String, required: true },
    paymentMethod: { type: String, enum: ["UPI", "Card"], required: true },
    upiOrCardMasked: { type: String, required: true },
    items: { type: [ReceiptItemSchema], required: true },
    subtotal: { type: Number, required: true },
    bundleSavings: { type: Number, required: true },
    gstAmount: { type: Number, required: true },
    grandTotal: { type: Number, required: true },
    verifiedWeightGrams: { type: Number, required: true },
  },
  { timestamps: true }
);

export const ReceiptModel: Model<CheckoutReceipt> =
  mongoose.models.Receipt ||
  mongoose.model<CheckoutReceipt>("Receipt", ReceiptSchema);
