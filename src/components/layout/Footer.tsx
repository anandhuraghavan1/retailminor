import Link from "next/link";
import { ShoppingBasket } from "lucide-react";
import { FOOTER_NAV } from "@/constants/navigation";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white pb-36 lg:pb-0">
      <div className="mx-auto grid max-w-[1520px] grid-cols-2 gap-8 px-4 py-14 md:grid-cols-4 lg:grid-cols-7">
        <div className="col-span-2">
          <p className="flex items-center gap-2 font-display text-lg font-extrabold">
            <ShoppingBasket className="h-6 w-6 text-forest" /> RetailMiner
          </p>
          <p className="mt-3 max-w-xs text-sm text-muted">
            A smart in-store shopping companion: connect your basket, scan as you shop and pay without the queue.
          </p>
        </div>
        {FOOTER_NAV.map((column) => (
          <div key={column.title}>
            <h3 className="text-sm font-bold">{column.title}</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {column.links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="hover:text-forest">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-[1520px] flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-5 text-xs text-muted">
        <p>© {new Date().getFullYear()} RetailMiner. All rights reserved.</p>
        <div className="flex gap-2">
          {["UPI", "Visa", "Mastercard", "RuPay"].map((method) => (
            <span key={method} className="rounded-md border border-line px-2.5 py-1 font-semibold">{method}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
