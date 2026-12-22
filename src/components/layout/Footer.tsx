import Link from "next/link";
import { ShoppingBasket } from "lucide-react";
import { FOOTER_NAV } from "@/constants/navigation";

export function Footer() {
  return (
    <footer className="mt-16 rounded-t-[22px] bg-ink pb-36 text-[#cfc7c7] lg:mt-24 lg:pb-0">
      <div className="mx-auto grid max-w-[1520px] grid-cols-2 gap-8 px-6 py-14 md:grid-cols-4 lg:grid-cols-7">
        <div className="col-span-2">
          <p className="flex items-center gap-2.5 font-display text-[28px] leading-none text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c26b74]">
              <ShoppingBasket className="h-[18px] w-[18px]" />
            </span>
            RetailMiner
          </p>
          <p className="mt-4 max-w-xs text-[13px] font-light leading-relaxed">
            A smart in-store shopping companion: connect your basket, scan as you shop and pay without the queue.
          </p>
        </div>
        {FOOTER_NAV.map((column) => (
          <div key={column.title}>
            <h3 className="text-sm font-medium text-white">{column.title}</h3>
            <ul className="mt-3 space-y-2 text-[13px]">
              {column.links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="transition-colors hover:text-[#e8c4c7]">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-[1520px] flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-5 text-xs">
        <p>© {new Date().getFullYear()} RetailMiner. All rights reserved.</p>
        <div className="flex gap-2">
          {["UPI", "Visa", "Mastercard", "RuPay"].map((method) => (
            <span key={method} className="rounded-full border border-white/20 px-3 py-1 font-medium">{method}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
