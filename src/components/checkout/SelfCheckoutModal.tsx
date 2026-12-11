"use client";

import { BACKEND_API_URL, type BackendTransaction } from "@/lib/backendApi";
import { createReceipt } from "@/lib/checkout";
import React, { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  CreditCard,
  QrCode,
  Scale,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react";
import { useBasket } from "@/context/BasketContext";
import { useCart } from "@/context/CartContext";
import { CheckoutReceipt } from "@/types/retail";

interface SelfCheckoutModalProps {
  open: boolean;
  onClose: () => void;
}

export function SelfCheckoutModal({ open, onClose }: SelfCheckoutModalProps) {
  const { sessionId, disconnect } = useBasket();
  const {
    items,
    billSummary,
    clearCart,
    isWeightVerified,
    verificationStatus,
    measuredWeightGrams,
    setWeightMismatchGrams,
  } = useCart();

  const [method, setMethod] = useState<"UPI" | "Card">("UPI");
  const [identifier, setIdentifier] = useState("shopper@okaxis");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<CheckoutReceipt | null>(null);

  if (!open) return null;

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (verificationStatus !== "Verified" || !isWeightVerified) {
      setError(
        `Checkout blocked: verificationStatus is "${verificationStatus}". Please re-verify basket weight before payment.`
      );
      return;
    }

    setProcessing(true);
    setError(null);

    if (sessionId) {
      try {
        const res = await fetch(
          `${BACKEND_API_URL}/sessions/${encodeURIComponent(sessionId)}/checkout`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ paymentMethod: method }),
          }
        );
        const data = await res.json();
        if (!res.ok) {
          setError(data?.error || data?.message || "Session checkout failed.");
          setProcessing(false);
          return;
        }

        const tx: BackendTransaction = data.transaction ?? data;
        const receiptObj: CheckoutReceipt = {
          receiptId: tx.receiptId || tx.transactionId || tx.id || tx._id || `RM-INV-${Date.now()}`,
          gatePassToken: tx.gatePassToken || `EXIT-${sessionId.slice(-6).toUpperCase()}`,
          timestamp: tx.timestamp || tx.createdAt || new Date().toISOString(),
          paymentMethod: tx.paymentMethod || method,
          upiOrCardMasked: tx.upiOrCardMasked || identifier,
          items: (tx.items ?? items.map((i) => ({
            id: i.product.id,
            name: i.product.name,
            quantity: i.quantity,
            unitPrice: i.product.price,
            lineTotal: i.product.price * i.quantity,
          }))).map((line) => ({
            id: String(line.id || line.productId || ""),
            name: line.name,
            quantity: line.quantity,
            unitPrice: Number(line.unitPrice ?? line.price ?? 0),
            lineTotal: Number(line.lineTotal ?? (line.unitPrice ?? line.price ?? 0) * line.quantity),
          })),
          subtotal: Number(tx.subtotal ?? billSummary.subtotal),
          bundleSavings: Number(tx.bundleSavings ?? billSummary.totalSavings),
          gstAmount: Number(tx.gstAmount ?? billSummary.gstAmount),
          grandTotal: Number(tx.grandTotal ?? tx.totalAmount ?? billSummary.grandTotal),
          verifiedWeightGrams: Number(tx.verifiedWeightGrams ?? measuredWeightGrams),
        };

        setReceipt(receiptObj);
        clearCart();
        disconnect();
        setProcessing(false);
        return;
      } catch {
        setError("Could not reach Smart Basket checkout service.");
        setProcessing(false);
        return;
      }
    }

    const result = createReceipt({
      items: items.map((i) => ({ id: i.product.id, quantity: i.quantity })),
      paymentMethod: method,
      paymentIdentifier: identifier,
    });
    if ("error" in result) {
      setError(result.error);
    } else {
      setReceipt(result.receipt);
      clearCart();
    }
    setProcessing(false);
  };

  const handleClose = () => {
    setReceipt(null);
    setError(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-emerald-700" />
            <h2 className="text-lg font-bold text-slate-900">
              {receipt ? "Self-Checkout Complete" : "Smart Basket Self-Payment"}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {receipt ? (
          <div className="space-y-5 p-6">
            <div className="flex items-center gap-3 rounded-xl bg-emerald-50 p-4 text-emerald-900 ring-1 ring-emerald-200">
              <CheckCircle2 className="h-7 w-7 shrink-0 text-emerald-600" />
              <div>
                <p className="text-sm font-bold">
                  Payment Approved · ₹{receipt.grandTotal}
                </p>
                <p className="text-xs text-emerald-700">
                  Receipt {receipt.receiptId} via {receipt.paymentMethod} (
                  {receipt.upiOrCardMasked})
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
                <QrCode className="h-16 w-16 text-slate-900" />
              </div>
              <p className="mt-3 font-mono text-sm font-bold tracking-wider text-slate-900">
                {receipt.gatePassToken}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Scan this Digital Exit Gate Pass at the smart exit lane — no
                counter queue required.
              </p>
            </div>

            <div className="space-y-1.5 rounded-xl bg-slate-50 p-4 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Items Purchased</span>
                <span className="font-semibold text-slate-900">
                  {receipt.items.reduce((s, i) => s + i.quantity, 0)} units
                </span>
              </div>
              <div className="flex justify-between">
                <span>Verified Basket Weight</span>
                <span className="font-semibold text-slate-900">
                  {(receipt.verifiedWeightGrams / 1000).toFixed(2)} kg
                </span>
              </div>
              <div className="flex justify-between">
                <span>Smart Savings Applied</span>
                <span className="font-semibold text-emerald-700">
                  -₹{receipt.bundleSavings}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-1.5 text-sm font-bold text-slate-900">
                <span>Total Paid (incl. 5% GST)</span>
                <span>₹{receipt.grandTotal}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="w-full rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              Done & Return to Store
            </button>
          </div>
        ) : (
          <form onSubmit={handlePay} className="space-y-5 p-6">
            <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200/80">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Payable Amount
                </span>
                <span className="text-2xl font-extrabold text-slate-900 tabular-nums">
                  ₹{billSummary.grandTotal}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-slate-600">
                <span>
                  {billSummary.totalUnits} items · Savings ₹
                  {billSummary.totalSavings}
                </span>
                <span>GST ₹{billSummary.gstAmount}</span>
              </div>
            </div>

            <div
              className={`flex items-center justify-between rounded-xl p-3 text-xs ${
                isWeightVerified
                  ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                  : "bg-rose-50 text-rose-800 ring-1 ring-rose-200"
              }`}
            >
              <div className="flex items-center gap-2">
                {isWeightVerified ? (
                  <Scale className="h-4 w-4 text-emerald-600" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-rose-600" />
                )}
                <span>
                  Load Cell: <strong>{measuredWeightGrams}g</strong> vs Expected{" "}
                  <strong>{billSummary.expectedWeightGrams}g</strong>
                </span>
              </div>
              {!isWeightVerified && (
                <button
                  type="button"
                  onClick={() => setWeightMismatchGrams(0)}
                  className="rounded-md bg-white px-2 py-1 font-semibold text-rose-700 shadow-sm hover:bg-rose-100"
                >
                  Re-Calibrate
                </button>
              )}
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Select Payment Method
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMethod("UPI");
                    setIdentifier("shopper@okaxis");
                  }}
                  className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition ${
                    method === "UPI"
                      ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Smartphone className="h-4 w-4" />
                  UPI / QR Pay
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMethod("Card");
                    setIdentifier("4532 •••• •••• 4829");
                  }}
                  className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition ${
                    method === "Card"
                      ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <CreditCard className="h-4 w-4" />
                  Debit / Credit Card
                </button>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                {method === "UPI" ? "UPI ID / VPA" : "Card Number (Demo)"}
              </label>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={processing || items.length === 0}
              className="w-full rounded-xl bg-emerald-700 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {processing
                ? "Verifying & Processing..."
                : `Pay ₹${billSummary.grandTotal} & Generate Exit Pass`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
