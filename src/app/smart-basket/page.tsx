"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  BatteryCharging,
  CheckCircle2,
  Cpu,
  Minus,
  Plus,
  Radio,
  Scale,
  ScanBarcode,
  ShieldCheck,
  Sparkles,
  Trash2,
  Wifi,
} from "lucide-react";
import { PRODUCTS } from "@/services/productService";
import { useCart } from "@/context/CartContext";
import { SelfCheckoutModal } from "@/components/checkout/SelfCheckoutModal";

export default function SmartBasketPage() {
  const {
    items,
    scanBarcode,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    billSummary,
    recommendations,
    telemetry,
    weightMismatchGrams,
    setWeightMismatchGrams,
    measuredWeightGrams,
    isWeightVerified,
  } = useCart();

  const [barcodeInput, setBarcodeInput] = useState("");
  const [scanLog, setScanLog] = useState<string[]>([
    "ESP32-S3 booted · HX711 Load Cell calibrated (0.0g tare)",
    "GM65 Barcode Scanner UART ready · Connected to RetailMiner Node API",
  ]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const appendLog = (entry: string) => {
    const time = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    setScanLog((prev) => [`[${time}] ${entry}`, ...prev.slice(0, 7)]);
  };

  const handleScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!barcodeInput.trim()) return;
    const res = scanBarcode(barcodeInput);
    appendLog(res.message);
    if (res.ok) setBarcodeInput("");
  };

  const handleQuickChipScan = (barcode: string) => {
    const res = scanBarcode(barcode);
    appendLog(res.message);
  };

  return (
    <div className="mx-auto max-w-[1520px] px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header & ESP32 Telemetry */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl bg-slate-900 p-6 text-white sm:flex-row sm:items-center sm:p-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
            <Radio className="h-3.5 w-3.5 animate-pulse-soft" />
            Live IoT Smart Basket Terminal
          </div>
          <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Smart Shopping Basket Display
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Simulates the ESP32 microcontroller + barcode scanner + HX711 weight
            sensor + instant UPI/Card self-payment module.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs sm:min-w-72">
          <div className="rounded-xl bg-white/10 p-3">
            <p className="flex items-center gap-1.5 text-slate-300">
              <Cpu className="h-3.5 w-3.5 text-emerald-300" />
              Unit ID
            </p>
            <p className="mt-1 font-mono font-bold text-white">
              {telemetry.deviceId}
            </p>
          </div>
          <div className="rounded-xl bg-white/10 p-3">
            <p className="flex items-center gap-1.5 text-slate-300">
              <BatteryCharging className="h-3.5 w-3.5 text-emerald-300" />
              Battery
            </p>
            <p className="mt-1 font-bold text-white">
              {telemetry.batteryPercent}% · {telemetry.firmware}
            </p>
          </div>
          <div className="rounded-xl bg-white/10 p-3">
            <p className="flex items-center gap-1.5 text-slate-300">
              <Wifi className="h-3.5 w-3.5 text-emerald-300" />
              Wi-Fi RSSI
            </p>
            <p className="mt-1 font-bold text-emerald-300">
              {telemetry.wifiRssi} dBm ({telemetry.esp32Status})
            </p>
          </div>
          <div className="rounded-xl bg-white/10 p-3">
            <p className="flex items-center gap-1.5 text-slate-300">
              <Scale className="h-3.5 w-3.5 text-emerald-300" />
              HX711 Sensor
            </p>
            <p className="mt-1 font-bold text-emerald-300">
              {telemetry.loadCellConnected ? "Calibrated" : "Offline"}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Barcode Scanner + Weight Sensor + Live Scanned List */}
        <div className="lg:col-span-7 space-y-6">
          {/* Barcode Scanner Simulator */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ScanBarcode className="h-5 w-5 text-emerald-700" />
                <h2 className="text-base font-bold text-slate-900">
                  Barcode Scanner Input
                </h2>
              </div>
              <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
                UART · 9600 baud
              </span>
            </div>

            <form onSubmit={handleScanSubmit} className="flex gap-2.5">
              <input
                type="text"
                value={barcodeInput}
                onChange={(e) => setBarcodeInput(e.target.value)}
                placeholder="Scan or enter EAN-13 barcode or SKU (e.g. 8901432001014 or rm-101)"
                className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2.5 font-mono text-xs text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              />
              <button
                type="submit"
                className="rounded-xl bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-800"
              >
                Scan Item
              </button>
            </form>

            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Tap any shelf product to simulate barcode scan:
              </p>
              <div className="flex flex-wrap gap-2">
                {PRODUCTS.slice(0, 8).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleQuickChipScan(p.barcode)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-emerald-400 hover:bg-emerald-50"
                  >
                    <span>{p.emoji}</span>
                    <span>{p.name.split(" ").slice(0, 2).join(" ")}</span>
                    <span className="font-mono text-[10px] text-slate-400">
                      ₹{p.price}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Load Cell Weight Verification Card */}
          <div
            className={`rounded-2xl border p-5 transition ${
              isWeightVerified
                ? "border-emerald-200 bg-emerald-50/50"
                : "border-rose-300 bg-rose-50"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                {isWeightVerified ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-rose-600" />
                )}
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Load-Cell Weight Verification (Anti-Shrinkage Guard)
                  </h3>
                  <p className="text-xs text-slate-600">
                    Expected:{" "}
                    <strong>{billSummary.expectedWeightGrams}g</strong> ·
                    Measured Sensor: <strong>{measuredWeightGrams}g</strong>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setWeightMismatchGrams(320);
                    appendLog(
                      "ALERT: Unscanned item detected (+320g weight delta)"
                    );
                  }}
                  className="rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                >
                  Simulate Unscanned Item
                </button>
                {!isWeightVerified && (
                  <button
                    type="button"
                    onClick={() => {
                      setWeightMismatchGrams(0);
                      appendLog("HX711 Load Cell re-verified and matched.");
                    }}
                    className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    Resolve Weight
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Live Basket Item List */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">
                Scanned Items ({billSummary.totalUnits})
              </h2>
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    appendLog("Basket cleared for next shopping session.");
                  }}
                  className="text-xs font-semibold text-rose-600 hover:underline"
                >
                  Clear Basket
                </button>
              )}
            </div>

            {items.length === 0 ? (
              <p className="rounded-xl bg-slate-50 py-8 text-center text-xs text-slate-500">
                No items scanned yet. Use the barcode input or quick-tap chips
                above to start scanning.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {items.map(({ product, quantity, source }) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{product.emoji}</span>
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {product.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          ₹{product.price} each ·{" "}
                          {product.weightGrams * quantity}g ·{" "}
                          <span className="font-mono text-[10px]">
                            {source === "smart-basket-scanner"
                              ? "ESP32 Scan"
                              : "Web Added"}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100"
                        aria-label="Decrease"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100"
                        aria-label="Increase"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-16 text-right text-sm font-bold text-slate-900 tabular-nums">
                        ₹{product.price * quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        aria-label="Delete"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ESP32 Serial / MQTT Telemetry Log */}
          <div className="rounded-2xl bg-slate-950 p-4 font-mono text-[11px] text-emerald-300">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              ESP32 Firmware Event Log
            </p>
            <div className="space-y-1">
              {scanLog.map((line, idx) => (
                <p key={idx} className="truncate">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Real-Time Bill + Self-Payment + AI Recommendations */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-slate-900">
                Real-Time Basket Bill
              </h2>
              <ShieldCheck className="h-5 w-5 text-emerald-700" />
            </div>

            <div className="space-y-2.5 text-sm text-slate-600">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-semibold text-slate-900 tabular-nums">
                  ₹{billSummary.subtotal}
                </span>
              </div>
              <div className="flex justify-between text-emerald-700">
                <span>Catalog & Bundle Discounts</span>
                <span className="font-semibold tabular-nums">
                  -₹{billSummary.totalSavings}
                </span>
              </div>
              <div className="flex justify-between">
                <span>GST (5%)</span>
                <span className="tabular-nums">₹{billSummary.gstAmount}</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-3 text-lg font-extrabold text-slate-900">
                <span>Total Payable</span>
                <span className="tabular-nums">₹{billSummary.grandTotal}</span>
              </div>
            </div>

            <button
              type="button"
              disabled={items.length === 0}
              onClick={() => setCheckoutOpen(true)}
              className="w-full rounded-xl bg-emerald-700 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-45"
            >
              Self-Checkout via UPI / Card
            </button>

            <p className="text-center text-[11px] text-slate-500">
              Skip the counter queue · Generates instant Exit Gate Pass QR
            </p>
          </div>

          {/* Recommendations on Smart Basket Display */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5 space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-600" />
              <h3 className="text-sm font-bold text-slate-900">
                Smart Basket Companion Suggestions
              </h3>
            </div>
            <div className="space-y-2.5">
              {recommendations.map((rec) => (
                <div
                  key={rec.product.id}
                  className="flex items-center justify-between gap-3 rounded-xl bg-white p-3 ring-1 ring-amber-200/70"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-2xl">{rec.product.emoji}</span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-slate-900">
                        {rec.product.name}
                      </p>
                      <p className="truncate text-[11px] text-slate-500">
                        {rec.reason}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      addItem(rec.product, 1, "smart-basket-scanner");
                      appendLog(
                        `Added recommended item ${rec.product.name} (₹${rec.product.price})`
                      );
                    }}
                    className="shrink-0 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    + ₹{rec.product.price}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <SelfCheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </div>
  );
}
