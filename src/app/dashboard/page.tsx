"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  BarChart3,
  CheckCircle2,
  Database,
  PackageSearch,
  Receipt,
  RefreshCw,
  Send,
  ShoppingBasket,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  CATEGORY_TREND_METRICS,
  CLV_SEGMENTS,
  DEMAND_FORECAST_SERIES,
} from "@/services/analyticsService";
import { PRODUCTS } from "@/services/productService";
import type { CheckoutReceipt } from "@/types/retail";

export default function ManagerDashboardPage() {
  const [products, setProducts] = useState(PRODUCTS);
  const [forecastSeries, setForecastSeries] = useState(DEMAND_FORECAST_SERIES);
  const [categoryTrends, setCategoryTrends] = useState(CATEGORY_TREND_METRICS);
  const [clvSegments, setClvSegments] = useState(CLV_SEGMENTS);
  const [filterAlertsOnly, setFilterAlertsOnly] = useState(false);
  const [reorderedIds, setReorderedIds] = useState<string[]>([]);
  const [sentPromos, setSentPromos] = useState<string[]>([]);
  const [dbConnected, setDbConnected] = useState<boolean | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [liveKpis, setLiveKpis] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    activeBaskets: 0,
    upiSharePercent: 68,
  });
  const [recentTransactions, setRecentTransactions] = useState<CheckoutReceipt[]>([]);

  const loadAnalytics = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/analytics", { cache: "no-store" });
      const data = res.ok ? await res.json() : null;
      if (!data) return;
      if (typeof data.dbConnected === "boolean") setDbConnected(data.dbConnected);
      if (Array.isArray(data.products)) setProducts(data.products);
      if (Array.isArray(data.forecastSeries)) setForecastSeries(data.forecastSeries);
      if (Array.isArray(data.categoryTrends)) setCategoryTrends(data.categoryTrends);
      if (Array.isArray(data.clvSegments)) setClvSegments(data.clvSegments);
      if (Array.isArray(data.reorderedProductIds)) setReorderedIds(data.reorderedProductIds);
      if (Array.isArray(data.sentPromoIds)) setSentPromos(data.sentPromoIds);
      if (data.liveKpis) setLiveKpis(data.liveKpis);
      if (Array.isArray(data.recentTransactions)) {
        setRecentTransactions(data.recentTransactions);
      }
    } catch {
      setDbConnected(false);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  const handleReorder = async (id: string, name: string, quantity: number) => {
    setReorderedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    try {
      await fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reorder", productId: id, productName: name, quantity }),
      });
    } catch {
      // Keep optimistic state if offline
    }
  };

  const handleSendPromo = async (segmentId: string) => {
    setSentPromos((prev) => (prev.includes(segmentId) ? prev : [...prev, segmentId]));
    try {
      await fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "send_promo", segmentId }),
      });
    } catch {
      // Keep optimistic state if offline
    }
  };

  const inventoryRows = useMemo(() => {
    return products.filter((p) =>
      filterAlertsOnly ? p.stock <= p.reorderThreshold : true
    ).map((p) => {
      const isLow = p.stock <= p.reorderThreshold;
      const daysCover = Number(
        (p.stock / Math.max(1, p.forecastDailyDemand)).toFixed(1)
      );
      const suggestedQty = Math.max(25, p.forecastDailyDemand * 4 - p.stock);
      return { ...p, isLow, daysCover, suggestedQty };
    });
  }, [products, filterAlertsOnly]);

  const lowStockCount = products.filter(
    (p) => p.stock <= p.reorderThreshold
  ).length;

  // Compute SVG polyline coordinates for the 14-day ARIMA/Prophet forecast chart
  const chartWidth = 760;
  const chartHeight = 230;
  const padX = 42;
  const padY = 24;
  const maxVal = 440;
  const minVal = 120;

  const toX = (idx: number) =>
    padX +
    (idx / Math.max(1, forecastSeries.length - 1)) * (chartWidth - padX * 2);
  const toY = (val: number) =>
    chartHeight -
    padY -
    ((val - minVal) / (maxVal - minVal)) * (chartHeight - padY * 2);

  const forecastLine = forecastSeries.map(
    (pt, idx) => `${toX(idx)},${toY(pt.forecast)}`
  ).join(" ");

  const actualPoints = forecastSeries.filter(
    (pt) => pt.actual !== null
  );
  const actualLine = actualPoints
    .map((pt, idx) => `${toX(idx)},${toY(pt.actual as number)}`)
    .join(" ");

  const confidenceBand = [
    ...forecastSeries.map(
      (pt, idx) => `${toX(idx)},${toY(pt.upperBound)}`
    ),
    ...[...forecastSeries]
      .reverse()
      .map(
        (pt, revIdx) =>
          `${toX(forecastSeries.length - 1 - revIdx)},${toY(
            pt.lowerBound
          )}`
      ),
  ].join(" ");

  return (
    <div className="mx-auto max-w-[1520px] px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
            <BarChart3 className="h-3.5 w-3.5" />
            Store Operations & ML Intelligence
          </span>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Manager Analytics & Inventory Dashboard
          </h1>
          <p className="text-sm text-slate-500">
            ARIMA / Prophet demand forecasts, automatic stockout prevention, and
            Python CLV customer clustering.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ${
              dbConnected
                ? "bg-emerald-50 text-emerald-800 ring-emerald-200"
                : "bg-amber-50 text-amber-800 ring-amber-200"
            }`}
          >
            <Database className="h-3.5 w-3.5" />
            {dbConnected === null
              ? "Connecting DB..."
              : dbConnected
              ? "MongoDB Connected"
              : "Offline Fallback"}
          </span>
          <button
            type="button"
            onClick={loadAnalytics}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Store Checkout Revenue
          </p>
          <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums">
            ₹{(142860 + liveKpis.totalRevenue).toLocaleString("en-IN")}
          </p>
          <p className="mt-1 text-xs font-semibold text-emerald-700">
            {liveKpis.totalOrders} live MongoDB receipt(s) · ₹
            {liveKpis.totalRevenue.toLocaleString("en-IN")}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Active Smart Baskets
          </p>
          <p className="mt-2 flex items-center gap-2 text-2xl font-extrabold text-slate-900 tabular-nums">
            <ShoppingBasket className="h-5 w-5 text-emerald-700" />
            {liveKpis.activeBaskets} Live
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Linked carts synced via MongoDB
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Self-Checkout Adoption
          </p>
          <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums">
            84.6%
          </p>
          <p className="mt-1 text-xs font-semibold text-emerald-700">
            UPI {liveKpis.upiSharePercent}% · Card {100 - liveKpis.upiSharePercent}%
          </p>
        </div>

        <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5 shadow-2xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-rose-800">
            Automatic Reorder Alerts
          </p>
          <p className="mt-2 flex items-center gap-2 text-2xl font-extrabold text-rose-900 tabular-nums">
            <AlertCircle className="h-5 w-5 text-rose-600" />
            {Math.max(0, lowStockCount - reorderedIds.length)} Active
          </p>
          <p className="mt-1 text-xs text-rose-700">
            {reorderedIds.length} purchase order(s) dispatched today
          </p>
        </div>
      </div>

      {/* ARIMA / Prophet Demand Forecast Chart */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-emerald-700" />
              <h2 className="text-lg font-extrabold text-slate-900">
                14-Day Store Demand Forecast (ARIMA + Prophet Ensemble)
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Historical daily unit velocity vs. next 7-day predicted demand with
              95% confidence interval
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 font-semibold text-slate-700">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-900" />
              Actual Units
            </span>
            <span className="flex items-center gap-1.5 font-semibold text-emerald-700">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
              Forecasted Demand
            </span>
            <span className="flex items-center gap-1.5 text-slate-500">
              <span className="h-2.5 w-4 rounded-xs bg-emerald-200/70" />
              95% CI Band
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="w-full min-w-[620px]"
            role="img"
            aria-label="14-day ARIMA and Prophet demand forecast chart"
          >
            {[150, 225, 300, 375].map((tick) => (
              <g key={tick}>
                <line
                  x1={padX}
                  x2={chartWidth - padX}
                  y1={toY(tick)}
                  y2={toY(tick)}
                  stroke="#e2e8f0"
                  strokeDasharray="4 4"
                />
                <text
                  x={8}
                  y={toY(tick) + 4}
                  fontSize="10"
                  fill="#64748b"
                  fontFamily="monospace"
                >
                  {tick}
                </text>
              </g>
            ))}

            <polygon points={confidenceBand} fill="rgba(16, 185, 129, 0.14)" />

            <polyline
              fill="none"
              stroke="#059669"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              points={forecastLine}
            />

            <polyline
              fill="none"
              stroke="#0f172a"
              strokeWidth="3"
              points={actualLine}
            />

            {forecastSeries.map((pt, idx) => (
              <g key={pt.day}>
                <circle
                  cx={toX(idx)}
                  cy={toY(pt.forecast)}
                  r="3.5"
                  fill="#059669"
                />
                {pt.actual !== null && (
                  <circle
                    cx={toX(idx)}
                    cy={toY(pt.actual)}
                    r="4"
                    fill="#0f172a"
                  />
                )}
                <text
                  x={toX(idx)}
                  y={chartHeight - 4}
                  textAnchor="middle"
                  fontSize="10"
                  fill={pt.day === "Today" ? "#047857" : "#64748b"}
                  fontWeight={pt.day === "Today" ? "700" : "400"}
                >
                  {pt.day}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categoryTrends.map((metric) => (
            <div
              key={metric.category}
              className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-900">
                  {metric.category}
                </span>
                <span className="font-bold text-emerald-700">
                  {metric.weeklyGrowth}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-600">
                Top Driver: <strong>{metric.topDriver}</strong>
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Peak: {metric.peakWindow} · Acc {metric.arimaConfidence}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Inventory & Reorder Alerts */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <PackageSearch className="h-5 w-5 text-emerald-700" />
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Inventory Health & Automatic Reorder Queue
              </h2>
              <p className="text-xs text-slate-500">
                Prevents stockouts and overstocking using predicted daily
                run-rates
              </p>
            </div>
          </div>

          <div className="flex rounded-xl border border-slate-200 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setFilterAlertsOnly(false)}
              className={`rounded-lg px-3 py-1.5 ${
                !filterAlertsOnly
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              All SKUs ({products.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterAlertsOnly(true)}
              className={`rounded-lg px-3 py-1.5 ${
                filterAlertsOnly
                  ? "bg-rose-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              Reorder Alerts ({lowStockCount})
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
              <tr>
                <th className="py-3 pr-4">Product</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">On Hand</th>
                <th className="py-3 px-3">Threshold</th>
                <th className="py-3 px-3">Forecast/Day</th>
                <th className="py-3 px-3">Days Cover</th>
                <th className="py-3 pl-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {inventoryRows.map((row) => {
                const ordered = reorderedIds.includes(row.id);
                return (
                  <tr key={row.id} className="hover:bg-slate-50/80">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl">{row.emoji}</span>
                        <div>
                          <p className="font-bold text-slate-900">{row.name}</p>
                          <p className="font-mono text-[10px] text-slate-400">
                            {row.barcode}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-slate-600">{row.category}</td>
                    <td className="py-3 px-3 font-bold tabular-nums text-slate-900">
                      {row.stock}
                    </td>
                    <td className="py-3 px-3 tabular-nums text-slate-500">
                      {row.reorderThreshold}
                    </td>
                    <td className="py-3 px-3 tabular-nums text-slate-700">
                      {row.forecastDailyDemand} units
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          row.isLow
                            ? "bg-rose-100 text-rose-800"
                            : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
                        {row.daysCover}d
                      </span>
                    </td>
                    <td className="py-3 pl-3 text-right">
                      {ordered ? (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          PO Sent (+{row.suggestedQty})
                        </span>
                      ) : row.isLow ? (
                        <button
                          type="button"
                          onClick={() =>
                            handleReorder(row.id, row.name, row.suggestedQty)
                          }
                          className="rounded-lg bg-rose-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-rose-700"
                        >
                          Auto-Reorder +{row.suggestedQty}
                        </button>
                      ) : (
                        <span className="text-[11px] font-medium text-slate-400">
                          Optimal
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Customer Lifetime Value (CLV) & Clustering */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-4">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-emerald-700" />
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Customer Lifetime Value (CLV) & K-Means Segments
            </h2>
            <p className="text-xs text-slate-500">
              Python-based RFM + CLV scoring for targeted smart-basket offers
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {clvSegments.map((seg) => {
            const sent = sentPromos.includes(seg.id);
            return (
              <div
                key={seg.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 p-4 space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${seg.color}`}
                    />
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        seg.churnRisk === "Low"
                          ? "bg-emerald-50 text-emerald-800"
                          : seg.churnRisk === "Moderate"
                          ? "bg-amber-50 text-amber-800"
                          : "bg-rose-50 text-rose-800"
                      }`}
                    >
                      {seg.churnRisk} Churn Risk
                    </span>
                  </div>

                  <h3 className="mt-2 text-sm font-extrabold text-slate-900">
                    {seg.segment}
                  </h3>
                  <p className="font-mono text-[11px] text-slate-500">
                    {seg.clusterCode}
                  </p>

                  <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-2.5 text-xs">
                    <div>
                      <p className="text-[10px] text-slate-500">Avg CLV</p>
                      <p className="font-bold text-slate-900 tabular-nums">
                        ₹{seg.avgClv.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500">Customers</p>
                      <p className="font-bold text-slate-900 tabular-nums">
                        {seg.customers}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">Offer:</span>{" "}
                    {seg.recommendedOffer}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={sent}
                  onClick={() =>
                    handleSendPromo(seg.id)
                  }
                  className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
                    sent
                      ? "bg-emerald-50 text-emerald-800"
                      : "bg-slate-900 text-white hover:bg-emerald-800"
                  }`}
                >
                  {sent ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Promo Pushed to Baskets
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      Push Personalized Offer
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {recentTransactions.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-4">
          <div className="flex items-center gap-2">
            <Receipt className="h-5 w-5 text-emerald-700" />
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Recent Self-Checkout Transactions
              </h2>
              <p className="text-xs text-slate-500">
                Latest receipts persisted to MongoDB from Smart Basket checkouts
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-2.5 pr-4">Receipt ID</th>
                  <th className="py-2.5 px-3">Gate Pass</th>
                  <th className="py-2.5 px-3">Method</th>
                  <th className="py-2.5 px-3">Items</th>
                  <th className="py-2.5 pl-3 text-right">Grand Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentTransactions.map((tx) => (
                  <tr key={tx.receiptId} className="hover:bg-slate-50/80">
                    <td className="py-2.5 pr-4 font-mono font-semibold text-slate-900">
                      {tx.receiptId}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-emerald-700">
                      {tx.gatePassToken}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">
                      {tx.paymentMethod} ({tx.upiOrCardMasked})
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">
                      {tx.items.reduce((sum, item) => sum + item.quantity, 0)} units
                    </td>
                    <td className="py-2.5 pl-3 text-right font-bold tabular-nums text-slate-900">
                      ₹{tx.grandTotal.toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
