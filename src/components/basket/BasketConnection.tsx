"use client";

import Link from "next/link";
import { useState } from "react";
import { QrCode } from "lucide-react";
import { CameraScannerModal } from "@/components/basket/CameraScannerModal";
import { useBasket } from "@/context/BasketContext";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/utils/formatCurrency";

/** Connect form when disconnected, live summary when connected. */
export function BasketConnection() {
  const { basketId, connectByQrOrId, disconnect } = useBasket();
  const { billSummary } = useCart();
  const [id, setId] = useState("");
  const [connecting, setConnecting] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  if (basketId) {
    return (
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-white">
        <p className="flex items-center gap-2 font-semibold">
          <span className="animate-pulse-soft h-2.5 w-2.5 rounded-full bg-sage" /> Connected
        </p>
        {[
          ["Basket ID", basketId],
          ["Items", String(billSummary.totalUnits)],
          ["Current Bill", formatCurrency(billSummary.grandTotal)],
        ].map(([label, value]) => (
          <p key={label}>
            <span className="block text-xs text-white/60">{label}</span>
            <span key={value} className="animate-rise inline-block text-xl font-bold tabular-nums">{value}</span>
          </p>
        ))}
        <Link href="/smart-basket" className="rounded-[3px] bg-cream px-6 py-3 text-sm font-bold text-ink">View my basket</Link>
        <button type="button" onClick={disconnect} className="min-h-11 text-sm text-white/70 underline">Disconnect</button>
      </div>
    );
  }

  return (
    <>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (!id.trim()) return;
          setConnecting(true);
          await connectByQrOrId(id.trim());
          setConnecting(false);
        }}
        className="w-full max-w-xl"
      >
        <p className="mb-3 flex items-center gap-2 text-sm text-white/70">
          <span className="h-2.5 w-2.5 rounded-full bg-white/40" /> No basket connected
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => setQrModalOpen(true)}
            className="flex min-h-12 items-center justify-center gap-2 rounded-[3px] border border-white/30 px-4 text-sm font-semibold text-white hover:bg-white/10"
            aria-label="Scan basket QR code"
          >
            <QrCode className="h-5 w-5" /> <span className="sm:hidden">Scan QR</span>
          </button>
          <input value={id} onChange={(e) => setId(e.target.value)} required aria-label="Basket ID" placeholder="Enter Basket ID (e.g. BSK-104)" className="min-h-12 min-w-0 flex-1 rounded-[3px] bg-white px-5 text-sm text-ink outline-none focus:ring-2 focus:ring-gold" />
          <button disabled={connecting} className="min-h-12 rounded-[3px] bg-cream px-6 text-sm font-bold text-ink disabled:opacity-60">
            {connecting ? "Connecting..." : "Connect now"}
          </button>
        </div>
      </form>

      <CameraScannerModal
        open={qrModalOpen}
        mode="qr"
        onDetected={async (code) => {
          setId(code);
          setConnecting(true);
          await connectByQrOrId(code);
          setConnecting(false);
        }}
        onClose={() => setQrModalOpen(false)}
      />
    </>
  );
}
