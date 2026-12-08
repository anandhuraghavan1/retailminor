import Link from "next/link";
import { asset } from "@/utils/asset";
import { ArrowRight, ReceiptIndianRupee, ScanBarcode, Zap } from "lucide-react";

// Photo: pexels.com/photo/4173326 by Gustavo Fring (Pexels license).
const PHOTO = asset("/images/hero/shopper");
const WIDTHS = [800, 1280, 1920, 2400];

const FEATURES = [
  { icon: ScanBarcode, label: "Scan as you shop" },
  { icon: ReceiptIndianRupee, label: "Live billing" },
  { icon: Zap, label: "Instant checkout" },
];

/**
 * Below 1024px: photo above the copy (edge to edge on phones).
 * From 1024px: photo left, copy right, 620px tall. The photo takes 7/12 from 1280px.
 */
export function HeroSection() {
  return (
    <section className="mx-auto max-w-[1520px] sm:px-4 sm:pt-4 lg:pt-6">
      <div className="grid overflow-hidden bg-forest sm:rounded-[10px] lg:h-[620px] lg:grid-cols-2 xl:grid-cols-[7fr_5fr]">
        <div className="relative aspect-[4/3] sm:aspect-auto sm:h-[420px] lg:h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${PHOTO}-1280.jpg`}
            srcSet={WIDTHS.map((w) => `${PHOTO}-${w}.jpg ${w}w`).join(", ")}
            sizes="(min-width: 1024px) 930px, 115vw"
            width={2400}
            height={1600}
            alt="A shopper holding a basket while choosing products at a supermarket freezer"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[18%_40%]"
          />
        </div>

        <div className="flex flex-col justify-between gap-8 px-5 pt-9 text-cream sm:px-10 lg:px-10 lg:pt-14 xl:px-14 xl:pt-20">
          <div className="animate-rise">
            <p className="text-xs font-semibold tracking-[0.18em] text-sage">A BETTER WAY TO SHOP</p>
            <h1 className="mt-5 text-[2.5rem] font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-[2.75rem] xl:text-[3.25rem]">
              Your everyday shopping, <br className="hidden xl:block" />
              made smarter.
            </h1>
            <p className="mt-5 max-w-md leading-relaxed text-cream/75">
              Scan as you shop, discover products you&apos;ll love and pay directly from your smart basket. Less waiting, more convenience.
            </p>
            <div className="mt-8 flex flex-col gap-x-8 gap-y-3 sm:flex-row sm:items-center">
              <Link href="/connect-basket" className="inline-flex h-12 items-center justify-center rounded-[3px] bg-cream px-7 text-[15px] font-semibold text-forest transition-colors hover:bg-white">
                Connect Your Basket
              </Link>
              <Link href="/products" className="group inline-flex min-h-11 items-center justify-center gap-2 text-[15px] font-medium">
                <span className="underline-offset-[6px] group-hover:underline">Explore Products</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <ul className="grid grid-cols-3 divide-x divide-cream/15 border-t border-cream/15">
            {FEATURES.map(({ icon: Icon, label }) => (
              <li key={label} className="flex flex-col gap-2 px-3 py-5 text-xs font-medium first:pl-0 last:pr-0">
                <Icon className="h-4 w-4 text-sage" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
