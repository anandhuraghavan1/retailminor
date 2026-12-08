import Link from "next/link";
import { BasketConnection } from "@/components/basket/BasketConnection";

/** Banner of the connect-basket page. */
export function SmartBasketSection() {
  return (
    <section className="mx-auto max-w-[1520px] px-4 pt-4 lg:pt-6">
      <div className="rounded-[10px] bg-forest px-6 py-8 sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:py-10">
        <div>
        <h1 className="max-w-lg text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
          Your everyday shopping, made smarter.
        </h1>
        <p className="mt-3 max-w-md leading-relaxed text-white/75">
          Connect your smart basket, scan as you shop and pay directly from the basket.
        </p>
        </div>
        <div className="mt-7 w-full max-w-xl lg:mt-0">
          <BasketConnection />
          <Link href="/products" className="mt-3 inline-flex min-h-11 items-center text-[15px] font-medium text-white underline decoration-white/40 underline-offset-[6px] hover:decoration-white">
            Explore products
          </Link>
        </div>
      </div>
    </section>
  );
}
