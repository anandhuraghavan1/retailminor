import type { HomeContent } from "@/types/home";

export const HOME_CONTENT: HomeContent = {
  isLoggedIn: true,
  categories: [
    { name: "Fruits", emoji: "🍎", query: "group=Fruits", productIds: ["rm-104"] },
    { name: "Vegetables", emoji: "🥦", query: "group=Vegetables", productIds: ["rm-106", "rm-107"] },
    { name: "Dairy & Eggs", emoji: "🥛", query: "group=Dairy%20%26%20Eggs", productIds: ["rm-101", "rm-103"] },
    { name: "Rice & Grains", emoji: "🌾", query: "group=Rice%20%26%20Grains", productIds: ["rm-109", "rm-113", "rm-115", "rm-119"] },
    { name: "Snacks", emoji: "🍿", query: "group=Snacks", productIds: ["rm-112", "rm-114", "rm-121"] },
    { name: "Beverages", emoji: "🧃", query: "group=Beverages", productIds: ["rm-105", "rm-111", "rm-120"] },
    { name: "Bakery", emoji: "🥐", query: "group=Bakery", productIds: ["rm-102"] },
    { name: "Household Essentials", emoji: "🧽", query: "group=Household%20Essentials", productIds: ["rm-116"] },
  ],
  recommendedIds: ["rm-105", "rm-110", "rm-106", "rm-112", "rm-108"],
  popularIds: ["rm-101", "rm-104", "rm-102", "rm-115", "rm-107"],
  trending: [
    { productId: "rm-101", label: "Bestseller" },
    { productId: "rm-104", label: "Trending" },
    { productId: "rm-115", label: "Bestseller" },
    { productId: "rm-114", label: "Trending" },
    { productId: "rm-111", label: "Trending" },
    { productId: "rm-108", label: "Special Offer" },
    { productId: "rm-103", label: "Bestseller" },
    { productId: "rm-110", label: "Special Offer" },
  ],
  combos: [
    { id: "breakfast", name: "Bread, Butter and Jam", productIds: ["rm-102", "rm-103", "rm-117"] },
    { id: "pasta", name: "Pasta and Pasta Sauce", productIds: ["rm-113", "rm-118"] },
    { id: "cereal", name: "Milk and Breakfast Cereal", productIds: ["rm-101", "rm-119"] },
    { id: "tea", name: "Tea and Biscuits", productIds: ["rm-120", "rm-121"] },
  ],
  purchaseHistoryIds: ["rm-101", "rm-102", "rm-109", "rm-116"],
};
