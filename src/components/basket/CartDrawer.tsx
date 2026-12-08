"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Minus,
  Plus,
  Scale,
  ScanBarcode,
  ShoppingBasket,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { SelfCheckoutModal } from "@/components/checkout/SelfCheckoutModal";

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    setDrawerOpen,
    updateQuantity,
    removeItem,
    addItem,
    billSummary,
    recommendations,
    isWeightVerified,
    measuredWeightGrams,
  } = useCart();

  const [checkoutOpen, setCheckoutOpen] = useState(false);

  if (!isDrawerOpen && !checkoutOpen) return null;

  return (
    <>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs">
          <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-white">
                  <ShoppingBasket className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Smart Shopping Basket
                  </h2>
                  <p className="text-xs text-slate-500">
                    Live ESP32 Sync · {billSummary.totalUnits} items
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close basket"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-5 py-2.5 text-xs">
              <div className="flex items-center gap-1.5 font-medium text-slate-700">
                <Scale className="h-3.5 w-3.5 text-emerald-600" />
                <span>
                  Load Cell: <strong>{measuredWeightGrams}g</strong>
                </span>
              </div>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  isWeightVerified
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-rose-100 text-rose-800"
                }`}
              >
                {isWeightVerified ? "Weight Verified" : "Mismatch Alert"}
              </span>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                    <ScanBarcode className="h-7 w-7" />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-slate-900">
                    Your Smart Basket is empty
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-slate-500">
                    Add groceries from the storefront or launch the Smart Basket
                    scanner to simulate real-time barcode scans.
                  </p>
                  <Link
                    href="/smart-basket"
                    onClick={() => setDrawerOpen(false)}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    Open Barcode Scanner
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 p-3"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-2xl ${product.accentBg}`}
                        >
                          {product.emoji}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {product.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            ₹{product.price} · {product.weightGrams * quantity}g
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          className="rounded-lg border border-slate-200 p-1 text-slate-600 hover:bg-slate-100"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          className="rounded-lg border border-slate-200 p-1 text-slate-600 hover:bg-slate-100"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          className="ml-1 rounded-lg p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6 rounded-2xl border border-amber-200/80 bg-amber-50/60 p-4">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900">
                  <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                  AI Basket Suggestions
                </div>
                <div className="mt-3 space-y-2.5">
                  {recommendations.slice(0, 3).map((rec) => (
                    <div
                      key={rec.product.id}
                      className="flex items-center justify-between gap-2 rounded-xl bg-white p-2.5 shadow-2xs ring-1 ring-amber-200/60"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-xl">{rec.product.emoji}</span>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-slate-900">
                            {rec.product.name}
                          </p>
                          <p className="truncate text-[11px] text-slate-500">
                            {Math.round(rec.confidenceScore * 100)}% match · ₹
                            {rec.product.price}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => addItem(rec.product, 1, "web")}
                        className="shrink-0 rounded-lg bg-emerald-700 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-emerald-800"
                      >
                        + Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {items.length > 0 && (
              <div className="border-t border-slate-200 bg-slate-50 p-5 space-y-3">
                <div className="space-y-1 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-slate-900 tabular-nums">
                      ₹{billSummary.subtotal}
                    </span>
                  </div>
                  {billSummary.totalSavings > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Offer & Smart Bundle Savings</span>
                      <span className="font-semibold tabular-nums">
                        -₹{billSummary.totalSavings}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>GST (5%)</span>
                    <span className="tabular-nums">₹{billSummary.gstAmount}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-extrabold text-slate-900">
                    <span>Live Total Bill</span>
                    <span className="tabular-nums">₹{billSummary.grandTotal}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href="/smart-basket"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                  >
                    <ScanBarcode className="h-3.5 w-3.5" />
                    IoT View
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      setCheckoutOpen(true);
                    }}
                    className="rounded-xl bg-emerald-700 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-800"
                  >
                    Self-Pay ₹{billSummary.grandTotal}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <SelfCheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </>
  );
}
