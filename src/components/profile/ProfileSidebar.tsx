"use client";

import Link from "next/link";
import { ChevronRight, CircleHelp, ListChecks, LogOut, Receipt, ShieldCheck, ShoppingBasket, Sparkles, Tag, User } from "lucide-react";
import { useBasket } from "@/context/BasketContext";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/hooks/useAuth";
import { formatCurrency } from "@/utils/formatCurrency";
import { formatDate } from "@/utils/formatDate";

interface Trip {
  id: string;
  date: string;
  total: number;
  emojis: string[];
}

const MENU = [
  { href: "/shopping-list", icon: ListChecks, label: "Shopping list", text: "Plan your next visit" },
  { href: "/orders", icon: Receipt, label: "Purchase history", text: "Receipts from past trips" },
  { href: "/recommendations", icon: Sparkles, label: "Recommendations", text: "Picked from your basket" },
  { href: "/offers", icon: Tag, label: "Offers", text: "Discounts and combos" },
  { href: "/support", icon: CircleHelp, label: "Help centre", text: "Answers and support" },
  { href: "/privacy-policy", icon: ShieldCheck, label: "Privacy", text: "What this site stores" },
];

export function ProfileOverview({ trips }: { trips: Trip[] }) {
  const { basketId, savedIds } = useBasket();
  const { billSummary } = useCart();
  const { user, logout } = useAuth();
  const stats = [
    ["Items in basket", String(billSummary.totalUnits)],
    ["Current bill", formatCurrency(billSummary.grandTotal)],
    ["Saved to list", String(savedIds.length)],
    ["Past trips", String(trips.length)],
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <header className="overflow-hidden rounded-[10px] bg-forest text-white">
        <div className="flex flex-wrap items-center gap-5 p-6 sm:p-8">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cream text-forest">
            <User className="h-7 w-7" />
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-extrabold sm:text-3xl">
              Hello, {user?.name || "Shopper"}
            </h1>
            <p className="mt-1 text-sm text-white/70">
              {user?.email ? `${user.email} · ` : ""}
              {basketId ? `Basket ${basketId} is connected` : "No smart basket connected yet."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link href={basketId ? "/smart-basket" : "/connect-basket"} className="inline-flex h-11 items-center justify-center gap-2 rounded-[3px] bg-cream px-5 text-sm font-semibold text-forest hover:bg-white">
              <ShoppingBasket className="h-4 w-4" />
              {basketId ? "View my basket" : "Connect basket"}
            </Link>
            <button
              type="button"
              onClick={() => logout()}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-[3px] border border-white/30 px-4 text-sm font-semibold text-white hover:bg-white/10"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-px border-t border-white/15 bg-white/15 sm:grid-cols-4">
          {stats.map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse bg-forest px-6 py-4 sm:px-8">
              <dt className="text-xs text-white/65">{label}</dt>
              <dd className="text-2xl font-extrabold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {MENU.map(({ href, icon: Icon, label, text }) => (
          <li key={href}>
            <Link href={href} className="group flex items-center gap-4 rounded-[10px] border border-line bg-white p-4 transition-colors hover:border-forest">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-sage/30 text-forest">
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-bold">{label}</span>
                <span className="block text-sm text-muted">{text}</span>
              </span>
              <ChevronRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>

      {trips.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 text-xl font-bold">Recent trips</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {trips.slice(0, 2).map((trip) => (
              <li key={trip.id}>
                <Link href={`/orders/${trip.id}`} className="flex items-center justify-between gap-4 rounded-[10px] border border-line bg-white p-5 hover:border-forest">
                  <span>
                    <span className="block font-semibold">{formatDate(trip.date)}</span>
                    <span aria-hidden className="mt-2 block text-2xl">{trip.emojis.join(" ")}</span>
                  </span>
                  <span className="text-lg font-extrabold">{formatCurrency(trip.total)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
