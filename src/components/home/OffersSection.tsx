import Link from "next/link";

const BANNERS = [
  { tag: "Fresh Picks", title: "Freshness Worth Shopping For", art: "🥑🍅🥬🍓", cta: "Explore offers", href: "/offers", style: "bg-forest text-white lg:col-span-7 lg:row-span-2 min-h-80" },
  { tag: "Everyday Essentials", title: "More Savings on Everyday Essentials", art: "🌾🫒🧴", cta: "See essentials", href: "/products", style: "bg-gold/30 lg:col-span-5" },
  { tag: "Smart Shopping", title: "Scan. Shop. Save.", art: "📱🧺", cta: "Get personal discounts", href: "/connect-basket", style: "bg-[#f3eedf] lg:col-span-5" },
];

export function OffersSection() {
  return (
    <section className="reveal mx-auto grid max-w-[1520px] gap-4 px-4 lg:grid-cols-12">
      {BANNERS.map((banner) => (
        <div key={banner.tag} className={`flex flex-col justify-between gap-6 rounded-3xl p-7 ${banner.style}`}>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest opacity-70">{banner.tag}</p>
            <h3 className="mt-2 max-w-sm text-2xl font-extrabold sm:text-3xl">{banner.title}</h3>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <Link href={banner.href} className="rounded-[3px] bg-white px-5 py-3 text-sm font-bold text-ink transition hover:bg-cream">{banner.cta}</Link>
            <span aria-hidden className="text-5xl">{banner.art}</span>
          </div>
        </div>
      ))}
    </section>
  );
}
