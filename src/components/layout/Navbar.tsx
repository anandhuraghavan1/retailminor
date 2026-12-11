"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, ListChecks, Search, ShoppingBasket, User, X } from "lucide-react";
import { MAIN_NAV } from "@/constants/navigation";
import { useBasket } from "@/context/BasketContext";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/hooks/useAuth";

const iconButton = "relative flex h-11 w-11 items-center justify-center rounded-full hover:bg-cream";
const badge = "absolute right-0.5 top-0.5 min-w-4 rounded-full bg-gold px-1 text-center text-[10px] font-bold text-ink";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { billSummary, setDrawerOpen } = useCart();
  const { savedIds, basketId } = useBasket();
  const { isAuthenticated, user, openAuthModal } = useAuth();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/products?q=${encodeURIComponent(query.trim())}`);
    setSearchOpen(false);
  };

  return (
    <>
      <div className="bg-forest px-4 py-2 text-center text-xs text-white">
        Smarter shopping starts here. Scan, shop and skip the queue.{" "}
        <Link href="/how-it-works" className="inline-flex items-center gap-1 font-semibold text-gold hover:underline">
          How it works <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="mx-auto flex h-16 max-w-[1520px] items-center gap-4 px-4">
          <Link href="/" className="flex items-center gap-2 font-display text-lg font-extrabold">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest text-white">
              <ShoppingBasket className="h-5 w-5" />
            </span>
            RetailMiner
          </Link>
          <nav className="hidden flex-1 justify-center gap-6 text-sm font-medium lg:flex">
            {MAIN_NAV.map((link) => (
              <Link key={link.href} href={link.href} className={`whitespace-nowrap hover:text-forest ${pathname === link.href ? "text-forest underline underline-offset-8" : "text-muted"}`}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <button type="button" onClick={() => setSearchOpen((v) => !v)} className={iconButton} aria-label="Search products">
              {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
            </button>
            {isAuthenticated ? (
              <Link
                href="/profile"
                className={`${iconButton} max-sm:hidden`}
                aria-label={`Profile (${user?.name ?? "Signed in"})`}
                title={`Signed in as ${user?.name ?? user?.email}`}
              >
                <User className="h-5 w-5" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-emerald-500" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => openAuthModal("login")}
                className={`${iconButton} max-sm:hidden`}
                aria-label="Sign in"
                title="Sign in or create account"
              >
                <User className="h-5 w-5" />
              </button>
            )}
            <Link href="/shopping-list" className={iconButton} aria-label="Shopping list">
              <ListChecks className="h-5 w-5" />
              {savedIds.length > 0 && <span className={badge}>{savedIds.length}</span>}
            </Link>
            <button type="button" onClick={() => setDrawerOpen(true)} className={iconButton} aria-label="Smart basket">
              <ShoppingBasket className="h-5 w-5" />
              <span className={badge}>{billSummary.totalUnits}</span>
            </button>
            <Link href="/connect-basket" className="ml-2 hidden whitespace-nowrap rounded-[3px] bg-forest px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink sm:block">
              {basketId ? "Basket connected" : "Connect basket"}
            </Link>
          </div>
        </div>
        {searchOpen && (
          <form onSubmit={search} className="mx-auto flex max-w-[1520px] gap-2 px-4 pb-3">
            <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products, brands or barcodes" className="min-w-0 flex-1 rounded-[3px] border border-line bg-cream px-5 py-3 text-sm outline-none focus:border-forest" />
            <button className="rounded-[3px] bg-forest px-5 text-sm font-semibold text-white">Search</button>
          </form>
        )}
      </header>
    </>
  );
}
