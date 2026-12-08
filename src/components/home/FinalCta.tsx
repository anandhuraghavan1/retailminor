import Link from "next/link";
import { BasketArt } from "@/components/common/BasketArt";

export function FinalCta() {
  return (
    <section className="bg-forest text-white">
      <div className="mx-auto flex max-w-[1520px] items-center justify-between gap-10 px-4 py-16">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Ready for a Smarter Shopping Experience?</h2>
          <p className="mt-4 text-white/70">Connect your basket, discover your favourites and enjoy a seamless supermarket experience.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/connect-basket" className="rounded-[3px] bg-cream px-7 py-4 text-center font-bold text-ink">Connect your basket</Link>
            <Link href="/products" className="rounded-[3px] border border-white/30 px-7 py-4 text-center font-semibold">Explore products</Link>
          </div>
        </div>
        <BasketArt className="hidden w-72 rounded-3xl bg-sage/30 p-4 lg:block" />
      </div>
    </section>
  );
}
