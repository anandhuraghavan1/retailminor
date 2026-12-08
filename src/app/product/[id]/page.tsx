"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  PackageCheck,
  Plus,
  Scale,
  ScanBarcode,
  Sparkles,
  Star,
} from "lucide-react";
import { PRODUCTS } from "@/services/productService";
import { useCart } from "@/context/CartContext";
import { ProductCard } from "@/components/products/ProductCard";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const product = PRODUCTS.find((p) => p.id === params.id);
  const { addItem, items } = useCart();

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Product Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          The requested SKU could not be located in the RetailMiner catalog.
        </p>
        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Storefront
        </Link>
      </div>
    );
  }

  const related = PRODUCTS.filter((p) =>
    product.frequentlyBoughtWith.includes(p.id)
  );
  const inCartQty =
    items.find((i) => i.product.id === product.id)?.quantity ?? 0;
  const daysCoverage = Math.max(
    1,
    Math.round(product.stock / Math.max(1, product.forecastDailyDemand))
  );

  return (
    <div className="mx-auto max-w-[1520px] px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-emerald-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Storefront
      </Link>

      <div className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs lg:grid-cols-12 lg:p-10">
        <div className="lg:col-span-5">
          <div
            className={`flex h-80 items-center justify-center rounded-2xl ${product.accentBg}`}
          >
            <span className="text-9xl select-none">{product.emoji}</span>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
                {product.category}
              </span>
              {product.offerLabel && (
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                  {product.offerLabel}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {product.rating} Store Rating
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-extrabold text-slate-900">
              {product.name}
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-500">
              {product.brand} · Origin: {product.origin}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-slate-600">
            {product.description}
          </p>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-slate-900 tabular-nums">
              ₹{product.price}
            </span>
            {product.originalPrice && (
              <span className="text-base text-slate-400 line-through tabular-nums">
                ₹{product.originalPrice}
              </span>
            )}
            <span className="text-xs font-medium text-slate-500">
              / {product.unit}
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200/70">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-slate-500">
                <ScanBarcode className="h-3.5 w-3.5 text-emerald-700" />
                EAN-13 Barcode
              </p>
              <p className="mt-1 font-mono text-xs font-bold text-slate-900">
                {product.barcode}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200/70">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-slate-500">
                <Scale className="h-3.5 w-3.5 text-emerald-700" />
                Load Cell Weight
              </p>
              <p className="mt-1 text-xs font-bold text-slate-900">
                {product.weightGrams} grams
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200/70">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-slate-500">
                <MapPin className="h-3.5 w-3.5 text-emerald-700" />
                Aisle Location
              </p>
              <p className="mt-1 text-xs font-bold text-slate-900">
                {product.aisle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-emerald-50/70 px-4 py-3 text-xs text-emerald-900 ring-1 ring-emerald-200">
            <div className="flex items-center gap-2">
              <PackageCheck className="h-4 w-4 text-emerald-700" />
              <span>
                In Stock: <strong>{product.stock} units</strong> · Forecasted{" "}
                <strong>{product.forecastDailyDemand}/day</strong> (~
                {daysCoverage} days stock cover)
              </span>
            </div>
            {product.stock <= product.reorderThreshold && (
              <span className="rounded-md bg-rose-100 px-2 py-0.5 font-bold text-rose-800">
                Auto-Reorder Triggered
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => addItem(product, 1, "web")}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-800"
            >
              <Plus className="h-4 w-4" />
              {inCartQty > 0
                ? `Add Another (${inCartQty} in Basket)`
                : "Add to Smart Basket"}
            </button>
            <Link
              href="/smart-basket"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              <ScanBarcode className="h-4 w-4" />
              Simulate Barcode Scan
            </Link>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-amber-600" />
            <h2 className="text-xl font-extrabold text-slate-900">
              Frequently Scanned Together
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
