import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { HomeCategory } from "@/types/home";
import { asset } from "@/utils/asset";

// Photo: pexels.com/photo/4173326 by Gustavo Fring (Pexels license).
const PHOTO = asset("/images/hero/shopper");
const WIDTHS = [800, 1280, 1920, 2400];

/** ELISA-style hero: wine panel with the headline on the left, photo with a floating tag on the right. */
export function HeroSection({ categories = [] }: { categories?: HomeCategory[] }) {
  const chips = categories.slice(0, 4);

  return (
    <section className="mx-auto max-w-[1520px] bg-white px-3 pt-3 sm:px-3.5 sm:pt-3.5">
      <div className="grid gap-3.5 lg:grid-cols-2">
        <div className="flex flex-col justify-between rounded-[22px] bg-forest px-7 pb-12 pt-11 text-white sm:px-14 lg:min-h-[560px] lg:rounded-b-none lg:pb-[90px] lg:pt-16">
          <div className="animate-rise">
            <h1 className="text-[44px] leading-[1.03] sm:text-6xl xl:text-[80px]">
              Everyday Shopping
              <br />
              Made Smarter
            </h1>
            <Link
              href="/products"
              className="group mt-11 inline-flex w-max items-center gap-3.5 rounded-full bg-ink py-1.5 pl-1.5 pr-6 text-[13px] shadow-[-22px_0_0_-2px_rgba(255,255,255,0.08)] transition-all hover:gap-5"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
              </span>
              Open Store
            </Link>
          </div>

          <div className="mt-14 grid items-end gap-8 sm:grid-cols-2">
            <p className="text-[13px] font-light leading-[1.75] text-white/90">
              Scan as you shop, discover products you&apos;ll love and pay directly from your smart basket. Less waiting,
              more convenience.
            </p>
            {chips.length > 0 && (
              <div className="flex flex-wrap gap-2.5">
                {chips.map((c, i) => (
                  <Link
                    key={c.name}
                    href={`/products?${c.query}`}
                    className={`rounded-full border px-5 py-2 text-[13px] transition ${
                      i === 0 ? "border-white bg-white text-ink" : "border-white/60 text-white hover:border-white hover:bg-white/10"
                    }`}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="relative min-h-[420px] overflow-hidden rounded-[22px] bg-[#8e5f61] lg:min-h-[560px] lg:rounded-b-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${PHOTO}-1280.jpg`}
            srcSet={WIDTHS.map((w) => `${PHOTO}-${w}.jpg ${w}w`).join(", ")}
            sizes="(min-width: 1024px) 760px, 100vw"
            width={2400}
            height={1600}
            alt="A shopper holding a basket while choosing products at a supermarket freezer"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[18%_40%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#6b1f24]/35 via-transparent to-transparent" />

          <span className="absolute left-[58%] top-[30%] h-3.5 w-3.5 rounded-full border-[3px] border-black/60 bg-white after:absolute after:-inset-2 after:animate-ping after:rounded-full after:border after:border-white/70" />

          <Link
            href="/connect-basket"
            className="absolute bottom-[12%] left-[8%] w-[220px] rounded-[10px] bg-white px-4 py-3.5 text-ink shadow-[0_18px_40px_rgba(0,0,0,0.2)] transition hover:-translate-y-1"
          >
            <p className="text-[13px] font-medium">RetailMiner Smart Basket</p>
            <p className="mt-0.5 text-[11px] text-muted">
              Feature: <span className="font-medium text-ink">Scan &amp; Pay</span>
            </p>
            <div className="mt-2.5 flex items-center justify-between">
              <span className="text-[11px] text-muted">
                Queue time: <span className="text-[15px] font-semibold text-ink">0 min</span>
              </span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-white">
                <ArrowUpRight className="h-3 w-3" strokeWidth={2.4} />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
