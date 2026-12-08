export interface HomeCategory {
  name: string;
  emoji: string;
  image?: string;
  query: string;
  productIds: string[];
}

export interface TrendingEntry {
  productId: string;
  label: "Trending" | "Bestseller" | "Special Offer";
}

export interface Combo {
  id: string;
  name: string;
  productIds: string[];
}

export interface HomeContent {
  isLoggedIn: boolean;
  categories: HomeCategory[];
  recommendedIds: string[];
  popularIds: string[];
  trending: TrendingEntry[];
  combos: Combo[];
  purchaseHistoryIds: string[];
}
