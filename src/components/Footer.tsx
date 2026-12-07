import Link from "next/link";
import { ShoppingBasket } from "lucide-react";
import { TEAM_MEMBERS } from "@/data/analytics";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-700 text-white">
                <ShoppingBasket className="h-4 w-4" />
              </div>
              <span className="text-base font-extrabold text-slate-900">
                Retail<span className="text-emerald-700">Miner</span>
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Smart Basket with Intelligent Recommendation and Trend Analytics.
              Queue-free supermarket shopping powered by ESP32 IoT telemetry,
              real-time UPI/Card self-checkout, and ML demand forecasting.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Platform Modules
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/" className="hover:text-emerald-700">
                  Supermarket E-Commerce Storefront
                </Link>
              </li>
              <li>
                <Link href="/smart-basket" className="hover:text-emerald-700">
                  IoT Smart Basket & Self-Checkout
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-emerald-700">
                  Manager Trend & CLV Dashboard
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-emerald-700">
                  System Architecture & Team
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Project Team
            </h3>
            <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
              {TEAM_MEMBERS.map((member) => (
                <li
                  key={member.regNo}
                  className="flex items-center justify-between rounded-md bg-slate-50 px-2.5 py-1.5"
                >
                  <span className="font-semibold text-slate-800">{member.name}</span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {member.regNo}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} RetailMiner Smart Supermarket System.
          </p>
          <p>Next.js · Tailwind CSS · ESP32 IoT · ARIMA / Prophet · CLV Analytics</p>
        </div>
      </div>
    </footer>
  );
}
