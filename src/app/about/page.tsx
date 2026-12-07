import { Cpu, Database, LineChart, Layers, Users } from "lucide-react";
import { TEAM_MEMBERS } from "@/data/analytics";

const ARCHITECTURE_LAYERS = [
  {
    title: "IoT Smart Shopping Basket",
    stack: "ESP32 · C/C++ Firmware · Barcode Scanner · Weight Sensor · TFT",
    icon: Cpu,
    description:
      "Captures product barcodes on shelf pickup, verifies weight delta via HX711 load cell to eliminate shrinkage, and syncs live cart totals with the self-payment module.",
  },
  {
    title: "Storefront & Manager UI",
    stack: "Next.js App Router · React · Tailwind CSS",
    icon: Layers,
    description:
      "Delivers the customer supermarket e-commerce storefront, real-time Smart Basket simulator, UPI/Card self-checkout, and executive analytics dashboard.",
  },
  {
    title: "Backend & Transaction Store",
    stack: "Node.js · Express.js · MongoDB · Next.js Route Handlers",
    icon: Database,
    description:
      "Handles SKU lookup, real-time inventory updates, transaction logging, exit gate-pass generation, and automatic reorder alert triggers.",
  },
  {
    title: "AI & Data Mining Engine",
    stack: "Python · ARIMA · Prophet · K-Means Clustering · CLV",
    icon: LineChart,
    description:
      "Forecasts SKU demand curves, extracts cart association rules for live recommendations, and segments shoppers by Customer Lifetime Value.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <section className="rounded-3xl bg-white p-8 shadow-xs ring-1 ring-slate-200 space-y-4">
        <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800 ring-1 ring-emerald-200">
          Project Overview
        </span>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          RETAILMINER – Smart Basket with Intelligent Recommendation and Trend
          Analytics
        </h1>
        <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
          Modern supermarkets often face long checkout queues and inventory
          challenges such as stockouts and overstocking. RetailMiner addresses
          both through an integrated IoT, AI, and Data Mining platform: an
          ESP32-powered Smart Shopping Basket with barcode scanning, load-cell
          weight verification, and UPI/Card self-payment paired with an
          intelligent recommendation engine, ARIMA/Prophet demand forecasting,
          automatic reorder alerts, and Python-based Customer Lifetime Value
          (CLV) analytics.
        </p>
      </section>

      <section className="space-y-5">
        <h2 className="text-xl font-extrabold text-slate-900">
          System Architecture Pillars
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {ARCHITECTURE_LAYERS.map((layer) => {
            const Icon = layer.icon;
            return (
              <div
                key={layer.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {layer.title}
                    </h3>
                    <p className="font-mono text-[11px] text-emerald-700">
                      {layer.stack}
                    </p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">
                  {layer.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-emerald-700" />
          <h2 className="text-xl font-extrabold text-slate-900">
            Group Members
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.regNo}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
            >
              <span className="inline-block rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-bold text-slate-700">
                {member.regNo}
              </span>
              <h3 className="mt-3 text-base font-extrabold text-slate-900">
                {member.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
