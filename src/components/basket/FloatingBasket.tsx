"use client";

import Link from "next/link";
import { useBasket } from "@/context/BasketContext";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/utils/formatCurrency";

export function FloatingBasket() {
  const { basketId } = useBasket();
  const { billSummary } = useCart();
  if (!basketId) return null;

  return (
    <div className="animate-rise fixed inset-x-3 bottom-19 z-30 flex items-center justify-between rounded-2xl bg-forest p-3 pl-4 text-white shadow-lg lg:inset-x-auto lg:bottom-6 lg:right-6 lg:w-80">
      <p className="text-sm">
        {billSummary.totalUnits} items ·{" "}
        <span key={billSummary.grandTotal} className="animate-rise inline-block font-bold tabular-nums">
          {formatCurrency(billSummary.grandTotal)}
        </span>
      </p>
      <Link href="/smart-basket" className="rounded-[3px] bg-cream px-4 py-2.5 text-sm font-bold text-ink">
        View basket
      </Link>
    </div>
  );
}
