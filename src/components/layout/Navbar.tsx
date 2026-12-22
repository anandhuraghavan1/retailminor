"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Bell, Heart, ScanBarcode, Search, ShoppingBasket, User } from "lucide-react";
import { CameraScannerModal } from "@/components/basket/CameraScannerModal";
import { useBasket } from "@/context/BasketContext";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/hooks/useAuth";

const NOTIFICATIONS = [
  {
    id: "n1",
    title: "Smart Basket Synced",
    detail: "Weight verification active for your current session.",
    time: "Just now",
  },
  {
    id: "n2",
    title: "Fresh Produce Deal",
    detail: "10% off on organic fruits in Aisle A1.",
    time: "15m ago",
  },
];

const PRIMARY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Store" },
  { href: "/offers", label: "Sale" },
  { href: "/about", label: "About" },
];

function CountBadge({ count }: { count: number }) {
  return (
    <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-forest px-1 text-[9px] font-semibold leading-none text-white ring-2 ring-white">
      {count}
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { billSummary, scanBarcode, setDrawerOpen } = useCart();
  const { savedIds, notify } = useBasket();
  const { isAuthenticated, user, openAuthModal } = useAuth();
  const [notifOpen, setNotifOpen] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1520px] items-center justify-between gap-3 px-3 sm:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c26b74] text-white transition group-hover:scale-105">
            <ShoppingBasket className="h-[18px] w-[18px]" />
          </span>
          <span className="font-display text-[22px] leading-none sm:text-[26px] tracking-wide max-[370px]:hidden">RetailMiner</span>
        </Link>

        {/* Plain text links with an underline on the active page (MobileNavbar handles phones) */}
        <nav className="hidden items-center gap-10 text-sm md:flex lg:gap-14">
          {PRIMARY_LINKS.map(({ href, label }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`relative py-1 transition-colors hover:text-forest ${
                  active ? "text-forest after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:bg-forest" : "text-ink"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <form action="/products" className="hidden items-center gap-2 rounded-full bg-[#f1efef] px-4 py-2 xl:flex">
            <Search className="h-3.5 w-3.5 text-ink" />
            <input name="q" type="search" placeholder="Search" aria-label="Search products" className="w-36 bg-transparent text-[13px] outline-none placeholder:text-muted" />
          </form>

          <button
            type="button"
            onClick={() => setScannerOpen(true)}
            aria-label="Webcam Barcode Reader"
            title="Webcam Barcode Reader"
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-blush hover:text-forest"
          >
            <ScanBarcode className="h-[18px] w-[18px]" />
          </button>

          <Link
            href="/shopping-list"
            aria-label="Wishlist"
            title="Wishlist"
            className={`relative hidden h-10 w-10 items-center justify-center rounded-full transition hover:bg-blush hover:text-forest sm:flex ${
              pathname.startsWith("/shopping-list") ? "bg-blush text-forest" : "text-ink"
            }`}
          >
            <Heart className="h-[18px] w-[18px]" />
            {savedIds.length > 0 && <CountBadge count={savedIds.length} />}
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((v) => !v)}
              aria-label="Notifications"
              title="Notifications"
              className={`relative flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-blush hover:text-forest ${
                notifOpen ? "bg-blush text-forest" : "text-ink"
              }`}
            >
              <Bell className="h-[18px] w-[18px]" />
              <CountBadge count={NOTIFICATIONS.length} />
            </button>

            {notifOpen && (
              <div className="fixed inset-x-3 top-[4.75rem] z-50 rounded-2xl border border-line bg-white p-3 shadow-xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-3 sm:w-72">
                <div className="mb-2 flex items-center justify-between border-b border-line pb-2">
                  <span className="text-xs font-semibold text-ink">Notifications</span>
                  <button type="button" onClick={() => setNotifOpen(false)} className="text-[11px] font-medium text-muted hover:text-forest">
                    Close
                  </button>
                </div>
                <div className="space-y-2">
                  {NOTIFICATIONS.map((item) => (
                    <div key={item.id} className="rounded-xl bg-blush p-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-ink">{item.title}</p>
                        <span className="text-[10px] text-muted">{item.time}</span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-muted">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {isAuthenticated ? (
            <Link
              href="/profile"
              aria-label={`Profile (${user?.name ?? "Signed in"})`}
              title={`Signed in as ${user?.name ?? user?.email ?? "Shopper"}`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white transition hover:-translate-y-0.5"
            >
              <User className="h-[18px] w-[18px]" />
              <span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full bg-[#c26b74] ring-2 ring-white" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => openAuthModal("login")}
              aria-label="Sign in"
              title="Sign in or Register"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white transition hover:-translate-y-0.5"
            >
              <User className="h-[18px] w-[18px]" />
            </button>
          )}

          <Link
            href="/smart-basket"
            aria-label="Basket"
            title="Basket"
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-forest text-white transition hover:-translate-y-0.5"
          >
            <ShoppingBasket className="h-[18px] w-[18px]" />
            <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-[1.5px] border-forest bg-white px-1 text-[10px] font-semibold text-forest">
              {billSummary.totalUnits}
            </span>
          </Link>
        </div>
      </div>

      <CameraScannerModal
        open={scannerOpen}
        mode="barcode"
        onDetected={async (code) => {
          const res = await scanBarcode(code);
          notify(res.message);
          if (res.ok) setDrawerOpen(true);
        }}
        onClose={() => setScannerOpen(false)}
      />
    </header>
  );
}
