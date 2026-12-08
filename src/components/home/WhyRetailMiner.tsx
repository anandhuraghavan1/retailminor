import Link from "next/link";
import { Check } from "lucide-react";

const BENEFITS = [
  "Intelligent product recommendations",
  "Real-time shopping basket updates",
  "Automatic product verification",
  "Transparent billing",
  "Secure digital payments",
  "Reduced checkout waiting time",
];

export function WhyRetailMiner() {
  return (
    <section className="reveal mx-auto grid max-w-[1520px] items-center gap-10 px-4 lg:grid-cols-2">
      {/* Replace this block with a store photo, e.g. <img src="/images/store.jpg" /> */}
      <div aria-hidden className="flex min-h-80 items-center justify-center rounded-3xl bg-sage/30 text-7xl lg:min-h-[28rem]">
        🛒🥦🍞
      </div>
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Shopping, Reimagined.</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {BENEFITS.map((benefit) => (
            <li key={benefit} className="flex gap-3 text-sm font-medium">
              <Check className="h-5 w-5 shrink-0 text-forest" /> {benefit}
            </li>
          ))}
        </ul>
        <Link href="/how-it-works" className="mt-8 inline-block rounded-[3px] bg-forest px-7 py-4 text-sm font-semibold text-white hover:bg-ink">
          Discover how it works
        </Link>
      </div>
    </section>
  );
}
