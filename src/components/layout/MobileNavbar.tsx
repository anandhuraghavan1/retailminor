"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, ShoppingBasket, Store, User } from "lucide-react";

const ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/products", label: "Shop", icon: Store },
  { href: "/smart-basket", label: "Basket", icon: ShoppingBasket },
  { href: "/shopping-list", label: "Wishlist", icon: Heart },
  { href: "/profile", label: "Profile", icon: User },
];

export function MobileNavbar() {
  const pathname = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-5 border-t border-line bg-white sm:hidden">
      {ITEMS.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href} className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium ${pathname === href ? "text-forest" : "text-muted"}`}>
          <Icon className="h-5 w-5" />
          {label}
        </Link>
      ))}
    </nav>
  );
}
