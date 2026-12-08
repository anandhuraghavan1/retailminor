import Link from "next/link";
import { ProductVisual } from "@/components/common/ProductVisual";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { HomeCategory } from "@/types/home";

export function CategorySection({ categories }: { categories: HomeCategory[] }) {
  if (categories.length === 0) return null;
  return (
    <section className="reveal mx-auto max-w-[1520px] px-4">
      <SectionHeading title="Explore Every Aisle" text="Discover everything you need for your everyday shopping." href="/categories" linkLabel="View All Categories" />
      <ul className="flex snap-x gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-8">
        {categories.map((category) => (
          <li key={category.name} className="w-32 shrink-0 snap-start lg:w-auto">
            <Link href={`/products?${category.query}`} className="group block text-center">
              <ProductVisual image={category.image} emoji={category.emoji} alt={category.name} className="aspect-square rounded-2xl border border-line !bg-white" />
              <span className="mt-2 block text-sm font-semibold group-hover:text-forest">{category.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
