import Link from "next/link";
import { MoveRight, Play, ReceiptIndianRupee, ScanBarcode, Zap } from "lucide-react";
import { asset } from "@/utils/asset";

const CARDS = [
  { title: "Scan as You Shop", text: "Scan each item as it goes in your basket and see it added instantly.", href: "/connect-basket", icon: ScanBarcode },
  { title: "Live Billing", text: "Your bill updates with every item, with offers applied as you shop.", href: "/smart-basket", icon: ReceiptIndianRupee },
  { title: "Instant Checkout", text: "Pay from your basket and walk out. No queues at the counter.", href: "/how-it-works", icon: Zap },
];

/** White panel under the hero: a "how it works" video card and three feature cards, as in the ELISA design. */
export function HomeHighlights() {
  return (
    <section className="mx-auto max-w-[1520px] bg-white">
      <div className="grid gap-4 px-5 py-10 sm:grid-cols-2 sm:px-14 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <Link
          href="/how-it-works"
          className="group relative min-h-[210px] overflow-hidden rounded-2xl border border-line bg-gradient-to-r from-[#f8e4e4] via-[#fdf3f2] to-[#f3d9da]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/hero/shopper-800.jpg")}
            alt=""
            className="absolute inset-y-0 left-0 h-full w-3/5 object-cover object-[18%_40%] [mask-image:linear-gradient(to_right,black_65%,transparent)]"
          />
          <span className="absolute right-7 top-1/2 flex h-20 w-20 -translate-y-1/2 items-center justify-center rounded-full bg-[#a06e6c]/25 transition group-hover:scale-110">
            <span className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#a8807e] text-white">
              <Play className="ml-0.5 h-6 w-6 fill-white" />
            </span>
          </span>
          <span className="sr-only">See how RetailMiner works</span>
        </Link>

        {CARDS.map(({ title, text, href, icon: Icon }, i) => (
          <Link
            key={title}
            href={href}
            className={`group flex flex-col rounded-2xl border p-3.5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(107,31,36,0.08)] ${
              i === 0 ? "border-blush bg-blush" : "border-line bg-white"
            }`}
          >
            <span className="flex h-[52px] w-[52px] items-center justify-center rounded-lg border border-[#b7a6a7] text-forest">
              <Icon className="h-6 w-6" strokeWidth={1.3} />
            </span>
            <h3 className="mt-3.5 font-display text-[22px] font-normal">{title}</h3>
            <p className="mb-3.5 mt-1 text-[11px] leading-relaxed text-muted">{text}</p>
            <span
              className={`mt-auto flex h-5 w-9 items-center justify-center self-end rounded-full border pt-px transition ${
                i === 0 ? "border-forest bg-forest text-white" : "border-ink group-hover:border-forest group-hover:bg-forest group-hover:text-white"
              }`}
            >
              <MoveRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
