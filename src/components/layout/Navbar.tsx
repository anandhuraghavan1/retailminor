"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Bell, Heart, Home, Info, ScanBarcode, ShoppingBasket, Store, User } from "lucide-react";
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
  { href: "/", label: "Home", icon: Home },
  { href: "/products", label: "Shop", icon: Store },
];

export function Navbar() {
  const pathname = usePathname();
  const { billSummary, scanBarcode, setDrawerOpen } = useCart();
  const { savedIds, notify } = useBasket();
  const { isAuthenticated, user, openAuthModal } = useAuth();
  const [notifOpen, setNotifOpen] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);

  const iconOnlyLinks = [
    {
      href: "/smart-basket",
      label: "Basket",
      icon: ShoppingBasket,
      count: billSummary.totalUnits,
    },
    {
      href: "/shopping-list",
      label: "Wishlist",
      icon: Heart,
      count: savedIds.length,
    },
    { href: "/about", label: "About Us", icon: Info },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1520px] items-center justify-between gap-2 px-3 sm:gap-3 sm:px-4">
        <Link href="/" className="group flex shrink-0 items-center gap-2 font-display text-base font-extrabold tracking-tight sm:gap-2.5 sm:text-lg">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest text-white shadow-sm transition group-hover:scale-105 sm:h-9 sm:w-9">
            <ShoppingBasket className="h-4 w-4" />
          </span>
          <span className="max-[370px]:hidden">
            Retail<span className="text-forest">Miner</span>
          </span>
        </Link>

        {/* Center floating pill navigation for Home & Shop (desktop/tablet; MobileNavbar handles mobile) */}
        <nav className="hidden items-center gap-1 rounded-full border border-line/80 bg-cream/70 p-1 shadow-2xs md:flex">
          {PRIMARY_LINKS.map(({ href, label, icon: Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition sm:px-4 sm:text-sm ${
                  active
                    ? "bg-forest text-white shadow-xs"
                    : "text-muted hover:bg-white hover:text-ink"
                }`}
              >
                <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right icon-only action dock */}
        <div className="flex shrink-0 items-center gap-0.5 rounded-full border border-line/80 bg-white px-1 py-1 shadow-2xs sm:px-1.5">
          <button
            type="button"
            onClick={() => setScannerOpen(true)}
            aria-label="Webcam Barcode Reader"
            title="Webcam Barcode Reader"
            className="relative flex h-8 w-8 items-center justify-center rounded-full text-muted transition hover:bg-cream hover:text-forest sm:h-9 sm:w-9"
          >
            <ScanBarcode className="h-4 w-4" />
          </button>

          {iconOnlyLinks.map(({ href, label, icon: Icon, count }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-label={label}
                title={label}
                className={`relative flex h-8 w-8 items-center justify-center rounded-full transition sm:h-9 sm:w-9 ${
                  active
                    ? "bg-forest text-white shadow-xs"
                    : "text-muted hover:bg-cream hover:text-forest"
                }`}
              >
                <Icon className="h-4 w-4" />
                {typeof count === "number" && count > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] font-bold leading-none text-ink ring-2 ring-white">
                    {count}
                  </span>
                )}
              </Link>
            );
          })}

          {isAuthenticated ? (
            <Link
              href="/profile"
              aria-label={`Profile (${user?.name ?? "Signed in"})`}
              title={`Signed in as ${user?.name ?? user?.email ?? "Shopper"}`}
              className={`relative flex h-9 w-9 items-center justify-center rounded-full transition ${
                pathname.startsWith("/profile")
                  ? "bg-forest text-white shadow-xs"
                  : "text-muted hover:bg-cream hover:text-forest"
              }`}
            >
              <User className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => openAuthModal("login")}
              aria-label="Sign in"
              title="Sign in or Register"
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-muted transition hover:bg-cream hover:text-forest"
            >
              <User className="h-4 w-4" />
            </button>
          )}

          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((v) => !v)}
              aria-label="Notifications"
              title="Notifications"
              className={`relative flex h-8 w-8 items-center justify-center rounded-full transition sm:h-9 sm:w-9 ${
                notifOpen
                  ? "bg-forest text-white shadow-xs"
                  : "text-muted hover:bg-cream hover:text-forest"
              }`}
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] font-bold leading-none text-ink ring-2 ring-white">
                {NOTIFICATIONS.length}
              </span>
            </button>

            {notifOpen && (
              <div className="fixed inset-x-3 top-[4.25rem] z-50 rounded-2xl border border-line bg-white p-3 shadow-xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-3 sm:w-72">
                <div className="mb-2 flex items-center justify-between border-b border-line pb-2">
                  <span className="text-xs font-bold text-ink">Notifications</span>
                  <button
                    type="button"
                    onClick={() => setNotifOpen(false)}
                    className="text-[11px] font-medium text-muted hover:text-forest"
                  >
                    Close
                  </button>
                </div>
                <div className="space-y-2">
                  {NOTIFICATIONS.map((item) => (
                    <div key={item.id} className="rounded-xl bg-cream/60 p-2.5">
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
