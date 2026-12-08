export const PAIR_REASONS: Record<string, { reason: string; confidence: number; discount: number }> = {
  "rm-101->rm-102": {
    reason: "86% of A2 Milk shoppers pair it with Whole Wheat Sourdough",
    confidence: 0.86,
    discount: 10,
  },
  "rm-101->rm-105": {
    reason: "Frequent morning basket rule: Milk + Nilgiri Filter Coffee",
    confidence: 0.81,
    discount: 8,
  },
  "rm-102->rm-103": {
    reason: "79% co-occurrence with Artisan Sourdough for breakfast",
    confidence: 0.79,
    discount: 10,
  },
  "rm-105->rm-112": {
    reason: "Trending evening pairing: Filter Coffee + 70% Dark Chocolate",
    confidence: 0.76,
    discount: 12,
  },
  "rm-108->rm-113": {
    reason: "Mediterranean dinner association: Olive Oil + Penne Rigate",
    confidence: 0.84,
    discount: 10,
  },
  "rm-113->rm-107": {
    reason: "82% of Pasta buyers also scan Vine-Ripened Roma Tomatoes",
    confidence: 0.82,
    discount: 8,
  },
  "rm-114->rm-111": {
    reason: "Snack & chill combo: Kettle Chips + Cold-Pressed Orange Juice",
    confidence: 0.77,
    discount: 10,
  },
};

export const STARTER_PRODUCT_IDS: string[] = ["rm-101", "rm-102", "rm-105", "rm-108"];
