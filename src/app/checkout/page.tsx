"use client";

import Link from "next/link";
import { useState } from "react";
import { SelfCheckoutModal } from "@/components/checkout/SelfCheckoutModal";
import { PageShell, panel, primaryButton } from "@/components/common/PageHeader";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/utils/formatCurrency";

export default function CheckoutPage() {
  const { items, billSummary, isWeightVerified } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <PageShell title="Checkout" text="Check your bill, then pay by UPI or card." narrow>
      {items.length === 0 ? (
        <div className={`${panel} px-4 py-14 text-center`}>
          <p className="mb-5 font-semibold">Your basket is empty</p>
          <Link href="/smart-basket" className={primaryButton}>Open smart basket</Link>
        </div>
      ) : (
        <>
          <ul className={`${panel} divide-y divide-line`}>
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="flex justify-between gap-4 px-5 py-3 text-sm">
                <span>{product.name} × {quantity}</span>
                <span className="font-semibold">{formatCurrency(product.price * quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-1.5 text-sm">
            {[["Subtotal", billSummary.subtotal], ["Basket discount", -billSummary.smartBundleDiscount], ["GST", billSummary.gstAmount]].map(([label, value]) => (
              <div key={label} className="flex justify-between text-muted"><dt>{label}</dt><dd>{formatCurrency(value as number)}</dd></div>
            ))}
            <div className="flex justify-between border-t border-line pt-2 text-lg font-extrabold"><dt>Total</dt><dd>{formatCurrency(billSummary.grandTotal)}</dd></div>
          </dl>
          {!isWeightVerified && <p role="alert" className="mt-4 text-sm font-semibold text-red-700">Weight mismatch. Check your basket before paying.</p>}
          <button type="button" onClick={() => setOpen(true)} className={`${primaryButton} mt-6 w-full`}>Pay {formatCurrency(billSummary.grandTotal)}</button>
        </>
      )}
      <SelfCheckoutModal open={open} onClose={() => setOpen(false)} />
    </PageShell>
  );
}
