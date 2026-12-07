"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Cpu,
  ScanBarcode,
  Search,
  Sparkles,
  Tag,
  Zap,
} from "lucide-react";
import { PRODUCT_CATEGORIES, PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { useCart } from "@/context/CartContext";

export default function HomePage() {
  const {
    items,
    billSummary,
    recommendations,
    addItem,
    scanBarcode,
    setDrawerOpen,
  } = useCart();

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [quickBarcode, setQuickBarcode] = useState("");
  const [scanFeedback, setScanFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catOk =
        selectedCategory === "All" || p.category === selectedCategory;
      const queryOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.barcode.includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return catOk && queryOk;
    });
  }, [selectedCategory, searchQuery]);

  const handleQuickScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickBarcode.trim()) return;
    const res = scanBarcode(quickBarcode);
    setScanFeedback({ ok: res.ok, message: res.message });
    if (res.ok) setQuickBarcode("");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-900 p-6 text-white shadow-xl sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-200 ring-1 ring-white/15">
              <Cpu className="h-3.5 w-3.5 text-emerald-300" />
              <span>ESP32 Smart Basket · Zero Checkout Queues</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Shop Smarter with{" "}
              <span className="text-emerald-300">RetailMiner</span>
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-emerald-100/90 sm:text-base">
              Scan groceries directly into your IoT-enabled Smart Basket, unlock
              real-time AI product pairings, verify load-cell weight, and pay
              instantly via UPI or Card without waiting at billing counters.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/smart-basket"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-emerald-300"
              >
                <ScanBarcode className="h-4 w-4" />
                Launch Smart Basket Simulator
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20"
              >
                <BarChart3 className="h-4 w-4" />
                Manager Trend Analytics
              </Link>
            </div>
          </div>

          {/* Interactive Quick Barcode Scan & Live Basket Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white/10 p-5 backdrop-blur-md ring-1 ring-white/20 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                  Instant Barcode Scan
                </span>
                <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200">
                  RM-BSK-042 Ready
                </span>
              </div>

              <form onSubmit={handleQuickScan} className="flex gap-2">
                <input
                  type="text"
                  value={quickBarcode}
                  onChange={(e) => setQuickBarcode(e.target.value)}
                  placeholder="Enter barcode (e.g. 8901432001014)"
                  className="flex-1 rounded-xl border border-white/20 bg-slate-950/50 px-3.5 py-2.5 font-mono text-xs text-white placeholder:text-slate-400 outline-none focus:border-emerald-400"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-amber-300"
                >
                  Scan
                </button>
              </form>

              <div className="flex flex-wrap gap-1.5 text-[11px]">
                <span className="text-emerald-200/80">Try SKUs:</span>
                {["8901432001014", "8901432001021", "8901432001052"].map(
                  (code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => {
                        const res = scanBarcode(code);
                        setScanFeedback({ ok: res.ok, message: res.message });
                      }}
                      className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-emerald-100 hover:bg-white/20"
                    >
                      {code}
                    </button>
                  )
                )}
              </div>

              {scanFeedback && (
                <div
                  className={`rounded-xl px-3 py-2 text-xs font-medium ${
                    scanFeedback.ok
                      ? "bg-emerald-500/25 text-emerald-100 ring-1 ring-emerald-400/40"
                      : "bg-rose-500/25 text-rose-100 ring-1 ring-rose-400/40"
                  }`}
                >
                  {scanFeedback.message}
                </div>
              )}

              <div className="flex items-center justify-between border-t border-white/15 pt-3 text-xs">
                <div>
                  <p className="text-emerald-200/80">Current Basket</p>
                  <p className="text-base font-bold text-white tabular-nums">
                    {billSummary.totalUnits} items · ₹{billSummary.grandTotal}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex items-center gap-1 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-slate-900 hover:bg-emerald-100"
                >
                  View Basket
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Bundle Offer Progress Banner */}
      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/80 px-5 py-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white">
            <Zap className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-emerald-950">
              {items.length >= 3
                ? "Extra 5% Smart-Basket Bundle Discount Unlocked!"
                : `Scan ${3 - items.length} more unique ${
                    3 - items.length === 1 ? "item" : "items"
                  } to unlock an extra 5% Smart Bundle Discount`}
            </p>
            <p className="text-xs text-emerald-800">
              Active CLV & Co-Occurrence Promotion · Automatic instant savings at
              self-checkout
            </p>
          </div>
        </div>
        {items.length >= 3 && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-700 px-3 py-1 text-xs font-bold text-white">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Active (-₹{billSummary.smartBundleDiscount})
          </span>
        )}
      </section>

      {/* Intelligent Recommendation Strip */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                {items.length > 0
                  ? "Intelligent Basket Recommendations"
                  : "Trending Smart-Basket Picks"}
              </h2>
              <p className="text-xs text-slate-500">
                {items.length > 0
                  ? "Real-time association mining based on items currently in your basket"
                  : "High-velocity supermarket favorites mined from recent purchase history"}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900 ring-1 ring-amber-200">
            <Tag className="h-3.5 w-3.5" />
            Personalised Offers
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {recommendations.map((rec) => (
            <div
              key={rec.product.id}
              className="flex flex-col justify-between rounded-2xl border border-amber-200/80 bg-gradient-to-b from-amber-50/50 to-white p-4 shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="rounded-md bg-amber-100 px-2 py-0.5 font-bold text-amber-900">
                    {Math.round(rec.confidenceScore * 100)}% Match
                  </span>
                  <span className="font-semibold text-emerald-700">
                    +{rec.bundleDiscountPercent}% Bundle Off
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-3">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl ${rec.product.accentBg}`}
                  >
                    {rec.product.emoji}
                  </div>
                  <div className="min-w-0">
                    <Link
                      href={`/product/${rec.product.id}`}
                      className="block truncate text-sm font-bold text-slate-900 hover:text-emerald-700"
                    >
                      {rec.product.name}
                    </Link>
                    <p className="text-xs text-slate-500">
                      ₹{rec.product.price} · {rec.product.unit}
                    </p>
                  </div>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  {rec.reason}
                </p>
              </div>

              <button
                type="button"
                onClick={() => addItem(rec.product, 1, "web")}
                className="mt-3 w-full rounded-xl bg-slate-900 py-2 text-xs font-semibold text-white transition hover:bg-emerald-800"
              >
                + Add Recommended Item
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Catalog Filter & Search */}
      <section className="space-y-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Supermarket Aisle Catalog
            </h2>
            <p className="text-xs text-slate-500">
              Showing {filteredProducts.length} of {PRODUCTS.length} verified
              in-store SKUs
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products, brand, or EAN barcode..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {PRODUCT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-emerald-700 text-white shadow-2xs"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center">
            <p className="text-sm font-semibold text-slate-800">
              No products match &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-3 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
